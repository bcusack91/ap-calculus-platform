'use client'

import { useEffect, type ReactNode } from 'react'
import { useSession } from 'next-auth/react'
import CourseStudyPlan from '@/components/CourseStudyPlan'
import { MCAT_DIAGNOSTIC_HREF, SIGNED_IN_HINT_KEY } from '@/lib/mcat-nav'
import { setBrowserHint, useBrowserHint } from '@/lib/use-browser-hint'

/**
 * Signed in, or (while the session check is still running) signed in on the
 * last visit: lets the MCAT home lead with the student's plan from the first
 * paint, without flashing the visitor pitch at a returning student.
 */
export function useSignedIn(): boolean {
  const { status } = useSession()
  const hint = useBrowserHint(SIGNED_IN_HINT_KEY)
  useEffect(() => {
    if (status === 'authenticated') setBrowserHint(SIGNED_IN_HINT_KEY, true)
    else if (status === 'unauthenticated') setBrowserHint(SIGNED_IN_HINT_KEY, false)
  }, [status])
  return status === 'authenticated' || (status === 'loading' && hint)
}

/**
 * The strip links to a group's anchor (/mcat#practice). The student's plan
 * above the groups loads after the browser has already jumped to the anchor
 * and pushes it down the page, so for the first few seconds the anchor is
 * brought back into view whenever the page's height changes. Stops as soon as
 * the student scrolls or touches the page.
 */
function KeepHashInView() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!target || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => target.scrollIntoView({ block: 'start' }))
    const stop = () => {
      observer.disconnect()
      window.clearTimeout(timer)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      window.removeEventListener('keydown', stop)
    }
    const timer = window.setTimeout(stop, 5000)
    observer.observe(document.body)
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('keydown', stop)
    return stop
  }, [])
  return null
}

/** Content for visitors (the pitch, what the exam covers): rendered on the server, dropped for a signed-in student. */
export function SignedOutOnly({ children }: { children: ReactNode }) {
  return useSignedIn() ? null : <>{children}</>
}

/**
 * The top of the MCAT home (/mcat). A visitor gets `visitor` (the intro and
 * hero, which end in "take the free diagnostic"). A signed-in student gets a
 * short heading and their own next step and study plan first (owner,
 * 2026-12-04: the plan sat under the marketing hero and above 14 tool cards).
 */
export function McatHubTop({ visitor }: { visitor: ReactNode }) {
  if (!useSignedIn()) return <>{visitor}</>
  return (
    <>
      <section className="container pb-6 pt-8 sm:pt-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">MCAT</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl dark:text-white">Your MCAT home</h1>
          <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-400">
            Do the step under “Start here”. Everything further down the page is there when you want it.
          </p>
        </div>
      </section>
      <CourseStudyPlan courseKey="mcat" courseSlug="mcat-prep" diagnosticHref={MCAT_DIAGNOSTIC_HREF} hideToolLinks />
      <KeepHashInView />
    </>
  )
}
