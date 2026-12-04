'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { clearGuestLesson, forgetGuestLesson, hasGuestLesson, readGuestLesson } from '@/lib/video-lesson-guest'
import { PART_NOUN } from '@/lib/video-lesson-core'

/**
 * On a signed-in student's lesson page: if this browser still holds progress
 * from their free guest module (src/lib/video-lesson-guest.ts), send it to
 * the account once, then reload so the page shows it (the next module
 * unlocked). While that runs, `children` (the page the server rendered
 * without that progress, often "Module 2 is locked") are replaced by a short
 * notice. A failed import leaves the browser copy for the next visit.
 */
export default function GuestProgressImport({ lessonId, children }: { lessonId: string; children: ReactNode }) {
  const [importing, setImporting] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (started.current || !hasGuestLesson(lessonId)) return
    started.current = true
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImporting(true)
    const stored = readGuestLesson(lessonId)
    const clips = Object.fromEntries(
      Object.entries(stored).map(([clipId, c]) => [
        clipId,
        {
          ...(c.ranges?.length ? { ranges: c.ranges } : {}),
          ...(c.cardsDone ? { cardsDone: true } : {}),
          ...(c.answered
            ? { answers: Object.fromEntries(Object.entries(c.answered).map(([k, a]) => [k, { attempts: a.attempts ?? 1, first: a.first, last: a.last }])) }
            : {}),
        },
      ]),
    )
    fetch(`/api/video-lessons/${encodeURIComponent(lessonId)}/guest-import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clips }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        clearGuestLesson(lessonId)
        forgetGuestLesson()
        window.location.reload()
      })
      .catch(() => setImporting(false))
  }, [lessonId])

  if (!importing) return <>{children}</>
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900" role="status">
          <Loader2 className="mx-auto mb-3 h-8 w-8 animate-spin text-accent" aria-hidden />
          <p className="font-semibold text-gray-900 dark:text-white">Saving your {PART_NOUN} 1 progress to your account…</p>
        </div>
      </div>
    </div>
  )
}
