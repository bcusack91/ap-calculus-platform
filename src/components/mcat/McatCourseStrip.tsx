'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { ArrowRight } from 'lucide-react'
import { trackCustomEvent } from '@/lib/analytics'
import { MCAT_HOME_HREF, MCAT_NAV_GROUPS, MCAT_STUDENT_HINT_KEY, mcatGroupForPath, mcatGroupHref } from '@/lib/mcat-nav'
import { mcatPlanNext, type McatPlanSnapshot } from '@/lib/mcat-plan-next'
import { setBrowserHint } from '@/lib/use-browser-hint'

/** The plan is re-read at most this often while a student moves between MCAT pages. */
const PLAN_TTL_MS = 30_000
const PLAN_CACHE_KEY = 'sm-mcat-plan'

function cachedPlan(): McatPlanSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(PLAN_CACHE_KEY)
    if (!raw) return null
    const { at, plan } = JSON.parse(raw) as { at: number; plan: McatPlanSnapshot }
    return Date.now() - at < PLAN_TTL_MS ? plan : null
  } catch {
    return null
  }
}

function useMcatPlan(pathname: string): McatPlanSnapshot | null {
  const { status } = useSession()
  const [plan, setPlan] = useState<McatPlanSnapshot | null>(null)
  useEffect(() => {
    if (status !== 'authenticated') return
    let cancelled = false
    const hit = cachedPlan()
    const load: Promise<McatPlanSnapshot | null> = hit
      ? Promise.resolve(hit)
      : fetch('/api/mcat-diagnostic/plan-status')
          .then((r) => (r.ok ? (r.json() as Promise<McatPlanSnapshot>) : null))
          .then((d) => {
            if (!d) return null
            setBrowserHint(MCAT_STUDENT_HINT_KEY, !!d.hasDiagnostic)
            try {
              window.sessionStorage.setItem(PLAN_CACHE_KEY, JSON.stringify({ at: Date.now(), plan: d }))
            } catch {
              // Private mode: the plan is simply re-read on the next page.
            }
            return d
          })
    load
      .then((d) => {
        if (!cancelled && d) setPlan(d)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
    // Re-checked on each page change (a topic may just have been cleared); the cache keeps that cheap.
  }, [status, pathname])
  return status === 'authenticated' ? plan : null
}

/**
 * The MCAT strip under the navbar, on every MCAT page (owner, 2026-12-04:
 * from inside a lesson there was no way back to the plan). Left: MCAT home
 * and the four groups (src/lib/mcat-nav.ts), the current one marked. Right,
 * for a signed-in student: the next step in their study plan.
 */
export default function McatCourseStrip({ pathname }: { pathname: string }) {
  const plan = useMcatPlan(pathname)
  const active = mcatGroupForPath(pathname)
  const onHome = pathname === MCAT_HOME_HREF
  const next = plan ? mcatPlanNext(plan) : null
  // No "next" link to the page the student is already on.
  const showNext = !!next && next.href.split(/[?#]/)[0] !== pathname

  const link = (current: boolean) =>
    `whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
      current
        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
    }`

  const nextLink = (testId: string) => showNext && next && (
    <Link
      href={next.href}
      onClick={() => trackCustomEvent('mcat_nav', { item: 'next', kind: next.kind })}
      data-testid={testId}
      className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1"
    >
      <span className="font-normal text-emerald-100">{next.kind === 'take-diagnostic' ? 'Start:' : 'Next in your plan:'}</span>
      <span className="min-w-0 truncate sm:max-w-xs">{next.label}</span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </Link>
  )

  return (
    <nav aria-label="MCAT" data-testid="mcat-strip" className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="container flex h-11 items-center gap-1 overflow-x-auto">
        <Link
          href={MCAT_HOME_HREF}
          aria-current={onHome ? 'page' : undefined}
          onClick={() => trackCustomEvent('mcat_nav', { item: 'home' })}
          className={`${link(onHome)} font-bold`}
        >
          MCAT
        </Link>
        <span className="mx-1 h-4 w-px shrink-0 bg-gray-300 dark:bg-gray-700" aria-hidden />
        {MCAT_NAV_GROUPS.map((g) => (
          <Link
            key={g.id}
            href={mcatGroupHref(g.id)}
            aria-current={active === g.id ? 'true' : undefined}
            onClick={() => trackCustomEvent('mcat_nav', { item: g.id })}
            className={link(active === g.id)}
          >
            {g.title}
          </Link>
        ))}
        {/* Wide screens: the next step sits at the right end of the row. */}
        {showNext && <span className="ml-auto hidden shrink-0 sm:flex">{nextLink('mcat-strip-next')}</span>}
      </div>
      {/* Phones: its own full-width row, so the topic name is never cut off. */}
      {showNext && <div className="container flex pb-2 sm:hidden">{nextLink('mcat-strip-next-phone')}</div>}
    </nav>
  )
}
