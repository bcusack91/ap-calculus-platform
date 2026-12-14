'use client'

import { useState, useEffect }  from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { signUpUrl } from '@/lib/auth-redirect'
import { courseListBySection, getCourseHref, sectionAnchor } from '@/data/course-metadata'

interface CourseOption {
  slug: string
  name: string
  icon: string
  description: string
}

/** The one shared course list, with Test Prep first (the most-picked section). */
const COURSE_GROUPS = (() => {
  const groups = courseListBySection()
  return [...groups.filter((g) => g.section === 'Test Prep'), ...groups.filter((g) => g.section !== 'Test Prep')]
})()

export default function OnboardingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  // ONE screen (Plan F): pick a course and go straight to its diagnostic (or
  // first lesson). The goal step and the confirm screen were dropped, and the
  // avatar picker moved to the dashboard after the first study session, so a
  // new student is two screens from their first question.
  const [selectedCourse, setSelectedCourse] = useState<CourseOption | null>(null)
  const [saving, setSaving] = useState(false)
  // Until we know whether this account already finished (or skipped)
  // onboarding, show the spinner instead of flashing the wizard.
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(signUpUrl({ callbackUrl: '/onboarding', reason: 'generic' }))
      return
    }
    if (status !== 'authenticated') return
    // "Sign up with Google" now lands here by default, and so does an existing
    // user who clicks it — send anyone already onboarded to the dashboard.
    let cancelled = false
    fetch('/api/onboarding')
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (cancelled) return
        if (d?.hasCompletedOnboarding) router.replace('/dashboard')
        else setChecked(true)
      })
      .catch(() => {
        if (!cancelled) setChecked(true)
      })
    return () => {
      cancelled = true
    }
  }, [status, router])

  // "Skip for now" is remembered server-side so the dashboard stops sending
  // the user back here. The ?from=onboarding param stops the loop even if the
  // save itself fails.
  const handleSkip = async () => {
    setSaving(true)
    try {
      await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skipped: true }),
      })
    } catch {
      /* the query param below still breaks the loop */
    }
    router.push('/dashboard?from=onboarding')
  }

  const handleComplete = async (course: CourseOption) => {
    setSelectedCourse(course)
    setSaving(true)
    // The onboarding wizard IS the walkthrough — mark the dashboard tutorial
    // as seen (same localStorage key DashboardTutorial checks) so new users
    // don't get a second back-to-back walkthrough modal.
    localStorage.setItem('dashboard-tutorial-completed', 'true')
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseSlug: course.slug }),
      })
      const data = await res.json()
      if (res.ok && typeof data.destination === 'string' && data.destination.startsWith('/')) {
        router.push(data.destination)
      } else {
        router.push(getCourseHref(course.slug))
      }
    } catch {
      setSaving(false)
      router.push('/dashboard?from=onboarding')
    }
  }

  if (status !== 'authenticated' || !checked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container max-w-3xl py-10 px-4">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Welcome to StudyMondo, {session?.user?.name?.split(' ')[0] || 'there'}!
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
            Which course are you studying?
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            Pick one and you start right away, usually with a short diagnostic that builds your study plan. You can add other courses any time.
          </p>
        </div>
        <div className="space-y-8" aria-busy={saving}>
          {COURSE_GROUPS.map((group) => (
            <section key={group.section} aria-labelledby={`group-${sectionAnchor(group.section)}`}>
              <h2 id={`group-${sectionAnchor(group.section)}`} className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-3">
                {group.section}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {group.courses.map((course) => {
                  const picked = selectedCourse?.slug === course.slug
                  return (
                    <button
                      key={course.slug}
                      type="button"
                      onClick={() => handleComplete(course)}
                      disabled={saving}
                      className={`p-4 rounded-xl border-2 text-left transition-all hover:shadow-md disabled:cursor-wait ${
                        picked
                          ? 'border-accent bg-accent-subtle dark:bg-accent-light/20'
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-accent-muted disabled:opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl" aria-hidden>{course.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white text-sm">{course.name}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {picked && saving ? 'Setting up your start...' : course.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={handleSkip}
            disabled={saving}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-accent-hover disabled:opacity-50"
          >
            Just looking around? Skip for now →
          </button>
        </div>
      </div>
    </div>
  )
}
