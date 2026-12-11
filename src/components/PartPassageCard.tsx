'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'

type Status = { kind?: 'passage' | 'frq'; state: 'none' | 'locked' | 'ready' | 'done'; title?: string; questions?: number; points?: number; minutes?: number; repeat?: boolean; href?: string }

/**
 * Shown on the exit-quiz pass screen when the part has a practice passage
 * (MCAT) or a free-response question (AP) waiting: the last step of the part, ahead of the move to the next topic.
 * Renders nothing when there is no passage or it is already finished.
 */
export default function PartPassageCard({ topicSlug }: { topicSlug: string }) {
  const [status, setStatus] = useState<Status | null>(null)
  useEffect(() => {
    let live = true
    fetch(`/api/part-passage/status?topicSlug=${encodeURIComponent(topicSlug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && setStatus(d))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [topicSlug])

  if (!status || status.state !== 'ready' || !status.href) return null
  const frq = status.kind === 'frq'
  return (
    <div className="mx-auto mb-5 max-w-xl rounded-2xl border-2 border-accent-light bg-accent-subtle p-5 text-left dark:border-accent/50 dark:bg-accent-light/10">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">
        <FileText className="h-4 w-4" aria-hidden />
        {frq
          ? status.repeat ? 'Last step: a new free-response question' : 'Last step: free-response question'
          : status.repeat ? 'Last step: a new practice passage' : 'Last step: practice passage'}
      </p>
      <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">{status.title}</p>
      <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
        {frq
          ? `One exam-style free-response question on this lesson, worth ${status.points} points. About ${status.minutes} minutes on paper, then you score it with the guidelines.`
          : `One exam-style passage with ${status.questions} questions on everything in this part. About 10 minutes.`}
      </p>
      <Link
        href={status.href}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover"
      >
        {frq ? 'Start the question' : 'Start the passage'} <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  )
}
