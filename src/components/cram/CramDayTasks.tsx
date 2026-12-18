'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Check, ArrowRight, Target } from 'lucide-react'

/**
 * A cram day's "Do these on Study Mondo" block: linked unit tests that tick
 * themselves when the signed-in student has passed them.
 *
 * It reads the same record the unit-tests page reads (/api/unit-tests/history)
 * and checks again whenever the student comes back to this tab, so finishing a
 * test and returning shows the tick without a reload. A passed test is also
 * written to the page's checklist store so the progress bar counts it.
 * Signed out, the links still work and a line explains what signing in adds.
 */

export interface CramUnitTask {
  unitId: string
  /** "Unit 1 test: Limits and Continuity" */
  label: string
  href: string
}

interface Props {
  courseSlug: string
  passPercent: number
  tasks: CramUnitTask[]
  lessons: { href: string; label: string }[]
}

const EVENT = 'cram-checklist-change'

export default function CramDayTasks({ courseSlug, passPercent, tasks, lessons }: Props) {
  const pathname = usePathname()
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  const [best, setBest] = useState<Record<string, number>>({})

  const load = useCallback(() => {
    fetch(`/api/unit-tests/history?courseSlug=${encodeURIComponent(courseSlug)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: { viewer: string | null; taken: { unitId: string; percentage: number }[] }) => {
        setSignedIn(Boolean(data.viewer))
        const top: Record<string, number> = {}
        for (const t of data.taken ?? []) top[t.unitId] = Math.max(top[t.unitId] ?? 0, t.percentage)
        setBest(top)
      })
      .catch(() => setSignedIn((s) => s ?? false))
  }, [courseSlug])

  useEffect(() => {
    load()
    const onVisible = () => document.visibilityState === 'visible' && load()
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', load)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', load)
    }
  }, [load])

  const keyFor = (unitId: string) => `cram:${pathname}:task:${unitId}`

  // Mirror passes into the checklist store so the progress bar counts them.
  useEffect(() => {
    if (signedIn !== true) return
    let changed = false
    for (const t of tasks) {
      const passed = (best[t.unitId] ?? -1) >= passPercent
      try {
        const k = `cram:${pathname}:task:${t.unitId}`
        const had = window.localStorage.getItem(k) === '1'
        if (passed && !had) {
          window.localStorage.setItem(k, '1')
          changed = true
        } else if (!passed && had) {
          window.localStorage.removeItem(k)
          changed = true
        }
      } catch {
        // Storage refused: the ticks below still show, only the bar misses them.
      }
    }
    if (changed) window.dispatchEvent(new Event(EVENT))
  }, [best, signedIn, tasks, passPercent, pathname])

  return (
    <section className="not-prose my-6 rounded-2xl border-2 border-accent-muted bg-accent-subtle/60 p-4 sm:p-5 dark:border-accent-light/40 dark:bg-accent-light/10">
      <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
        <Target className="h-5 w-5 text-accent" aria-hidden />
        Prove it: pass these today
      </h3>
      <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
        Each box ticks itself when you score {passPercent}% or better. You can retake a test; a new version comes up each time.
      </p>

      <ul className="mt-3 space-y-2">
        {tasks.map((t) => {
          const score = best[t.unitId]
          const passed = score !== undefined && score >= passPercent
          return (
            <li key={t.unitId}>
              <Link
                href={t.href}
                data-cram-item={keyFor(t.unitId)}
                className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5 transition hover:border-accent hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-gray-700 dark:bg-gray-800"
              >
                <span
                  aria-hidden
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                    passed ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-900'
                  }`}
                >
                  {passed && <Check className="h-4 w-4" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-gray-900 dark:text-white">{t.label}</span>
                  <span className="block text-xs text-gray-600 dark:text-gray-400">
                    {passed
                      ? `Passed. Your best score is ${score}%.`
                      : score !== undefined
                        ? `Your best score is ${score}%. You need ${passPercent}%.`
                        : 'Not taken yet.'}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent group-hover:text-accent-hover">
                  {passed ? 'Retake' : score !== undefined ? 'Try again' : 'Start'}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      {signedIn === false && (
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
          <Link href={`/auth/signin?callbackUrl=${encodeURIComponent(pathname)}`} className="font-semibold text-accent hover:underline">
            Sign in
          </Link>{' '}
          and these boxes tick themselves as you pass each test.
        </p>
      )}

      {lessons.length > 0 && (
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
          <span className="font-semibold text-gray-900 dark:text-white">Shaky on something? Review first: </span>
          {lessons.map((l, i) => (
            <span key={l.href}>
              {i > 0 && ' · '}
              <Link href={l.href} className="font-medium text-accent hover:underline">
                {l.label}
              </Link>
            </span>
          ))}
        </p>
      )}
    </section>
  )
}
