'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { trackSignUp } from '@/lib/analytics'
import { pendingJoinUrl } from '@/lib/pending-join'
import { authContextCopy, parseAuthReason, safeCallbackUrl, signInUrl } from '@/lib/auth-redirect'

/** Teacher accounts are for adults; the birth year still drives COPPA handling for everyone. */
const TEACHER_MIN_AGE = 18

/**
 * Where a new teacher lands: the teacher dashboard (its Getting started
 * checklist is the next step), unless they were already headed to a teacher page.
 */
function teacherDestination(callback: string): string {
  return callback.startsWith('/teacher') ? callback : '/teacher'
}

function SignUpForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const safeCallback = safeCallbackUrl(searchParams?.get('callbackUrl')) ?? '/'
  // Why the visitor is here (e.g. reason=diagnostic&label=AP Calculus AB from
  // a diagnostic's sign-up wall) — drives the contextual heading below and is
  // carried over to the sign-in link.
  const reason = parseAuthReason(searchParams?.get('reason'))
  const label = searchParams?.get('label') ?? null
  const context = authContextCopy('signup', reason, label)

  // "I'm a teacher" (also opened by /for-teachers via ?role=teacher): one form
  // that creates the account AND turns on teacher features, with no avatar
  // step, then lands on the teacher dashboard.
  const [teacherMode, setTeacherMode] = useState(searchParams?.get('role') === 'teacher')
  const [attestTeacher, setAttestTeacher] = useState(false)
  // An existing account activates teacher features on /for-teachers.
  const signInHref = teacherMode
    ? signInUrl({ callbackUrl: '/for-teachers' })
    : signInUrl({ callbackUrl: safeCallback, reason, label })

  // With no explicit callback, honor a pending class-join intent (persisted as
  // a cookie by /join-class) so a student who scanned a teacher's QR code and
  // had to create an account still lands back in the join flow. Resolved at
  // click time — cookies aren't readable during prerender. Returns null when
  // there is neither, so callers can pick their own default (onboarding).
  const resolveDestination = () => {
    if (safeCallback !== '/') return safeCallback
    return pendingJoinUrl()
  }

  // One screen. The avatar picker moved to the dashboard, after the first
  // study session (Plan F): sign-up to first question is two screens.
  const step: number = 1
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [birthYear, setBirthYear] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleContinue = async () => {
    setError('')

    if (step === 1) {
      if (!name.trim()) {
        setError('Full name is required')
        return
      }

      if (!email.trim()) {
        setError('Email is required')
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        setError('Please enter a valid email address')
        return
      }

      const yr = Number(birthYear)
      const thisYear = new Date().getFullYear()
      if (!birthYear || !Number.isFinite(yr) || yr < 1900 || yr > thisYear) {
        setError('Please enter your birth year')
        return
      }
      if (teacherMode && thisYear - yr < TEACHER_MIN_AGE) {
        setError(`Teacher accounts are for educators ${TEACHER_MIN_AGE} or older. Students can switch to a student account above.`)
        return
      }

      if (!password) {
        setError('Password is required')
        return
      }

      if (!confirmPassword) {
        setError('Please confirm your password')
        return
      }

      // Validation for step 1
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return
      }

      if (password.length < 8) {
        setError('Password must be at least 8 characters')
        return
      }

      if (teacherMode && !attestTeacher) {
        setError('Please confirm you are a teacher or educator.')
        return
      }

      await createAccount()
    }
  }

  const createAccount = async () => {
    setError('')
    setIsLoading(true)

    try {
      // Create account
      const signupResponse = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          name,
          birthYear,
        }),
      })

      const signupData = await signupResponse.json()

      if (!signupResponse.ok) {
        setError(signupData.error || 'Failed to create account')
        setIsLoading(false)
        return
      }

      // Apply child-directed treatment immediately (the API also sets this
      // cookie server-side; setting it here covers the current page session).
      if (new Date().getFullYear() - Number(birthYear) < 13) {
        document.cookie = `mondo_u13=1; max-age=${60 * 60 * 24 * 365}; path=/; samesite=lax`
      }

      // Auto-login after signup
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Account created but login failed. Please sign in manually.')
        setIsLoading(false)
        return
      }

      trackSignUp('credentials')

      if (teacherMode) {
        // Turn on teacher features in the same flow (same endpoint and
        // attestation as /for-teachers), then sign in again so the session
        // carries the TEACHER role the /teacher pages check.
        const activate = await fetch('/api/teacher/activate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ attest: true }),
        }).catch(() => null)
        if (!activate?.ok) {
          // The account exists; /for-teachers explains and retries activation.
          router.push('/for-teachers')
          router.refresh()
          return
        }
        await signIn('credentials', { email, password, redirect: false })
        router.push(teacherDestination(safeCallback))
        router.refresh()
        return
      }

      // If the user was heading somewhere specific (callbackUrl or a pending
      // class-join), honor it; otherwise send new users through the guided
      // onboarding wizard (course pick + first topic) instead of dropping
      // them back on the homepage.
      router.push(resolveDestination() ?? '/onboarding')
      router.refresh()
    } catch {
      setError('An error occurred during sign up')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-accent-subtle to-blue-50 dark:from-gray-900 dark:to-gray-800 px-4 py-12">
      <div className="max-w-2xl w-full space-y-8 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1
            className={`${context || teacherMode ? 'text-2xl sm:text-3xl' : 'text-4xl'} font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent`}
          >
            {teacherMode ? 'Create your free teacher account' : (context?.heading ?? 'Create Account')}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {teacherMode
              ? 'Teacher tools are free. Next you create a class and get a join code for your students.'
              : (context?.subheading ?? 'Next you pick a course and start with your first question.')}
          </p>
          {step === 1 && (context || teacherMode) && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <Link href={signInHref} className="text-accent hover:text-accent-hover font-semibold">
                Sign in
              </Link>
            </p>
          )}

          {step === 1 && (
            <div role="radiogroup" aria-label="Account type" className="mt-4 inline-flex rounded-xl bg-gray-100 dark:bg-gray-700 p-1">
              {([
                { teacher: false, label: 'I’m a student' },
                { teacher: true, label: 'I’m a teacher' },
              ] as const).map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={teacherMode === opt.teacher}
                  onClick={() => { setTeacherMode(opt.teacher); setError('') }}
                  className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                    teacherMode === opt.teacher
                      ? 'bg-white dark:bg-gray-800 text-accent shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

        </div>

        <form noValidate onSubmit={(e) => { e.preventDefault(); handleContinue() }} className="mt-8 space-y-6">
          {step === 1 ? (
            // Step 1: Account Details
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="birthYear" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Birth Year
                </label>
                <input
                  id="birthYear"
                  name="birthYear"
                  type="number"
                  inputMode="numeric"
                  min={1900}
                  max={new Date().getFullYear()}
                  required
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="e.g. 2012"
                />
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Helps us keep younger learners safe (limits ads & tracking for under-13s).
                </p>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="••••••••"
                />
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Minimum 8 characters
                </p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="••••••••"
                />
              </div>

              {teacherMode && (
                <label className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attestTeacher}
                    onChange={(e) => setAttestTeacher(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-accent"
                  />
                  <span>I confirm I’m a teacher or educator.</span>
                </label>
              )}
            </div>
          ) : null}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-accent to-accent-secondary text-white font-bold rounded-lg hover:from-accent-hover hover:to-accent-secondary-hover transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading
                ? 'Creating account...'
                : teacherMode
                ? 'Create teacher account'
                : 'Create account'}
            </button>
          </div>

          {step === 1 && (
            <div className="text-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white dark:bg-gray-800 text-gray-500">or</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  trackSignUp('google')
                  // Google creates the account in one hop, so with nowhere
                  // specific to go a new user lands in the onboarding wizard
                  // (course pick → diagnostic), not on the homepage. A teacher
                  // lands on /for-teachers, where one click turns on teacher
                  // features for the new account.
                  signIn('google', {
                    callbackUrl: teacherMode ? '/for-teachers#activate' : (resolveDestination() ?? '/onboarding'),
                  })
                }}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all font-medium text-gray-700 dark:text-gray-300"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </button>
              <p className="text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <Link
                  href={signInHref}
                  className="text-accent hover:text-accent-hover font-semibold"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <SignUpForm />
    </Suspense>
  )
}
