'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Bot } from 'lucide-react'

/**
 * "Play your AI Rival" (plan E10): the student's persistent, openly-AI
 * opponent on this course ladder, with the week's head-to-head. Unrated.
 * Only Speed Race and Accuracy Challenge have Rivals.
 */
interface RivalInfo {
  name: string
  label: string
  personality: string
  recordLine: string
}

export function rivalModeSupported(mode: string | null | undefined): boolean {
  return mode === 'SPEED_RACE' || mode === 'ACCURACY_CHALLENGE'
}

export default function RivalButton({ topicSlug, gameMode, className = '' }: { topicSlug: string | null; gameMode: string; className?: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const [info, setInfo] = useState<RivalInfo | null>(null)
  const [starting, setStarting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supported = rivalModeSupported(gameMode)

  useEffect(() => {
    if (!topicSlug || !supported) return
    let cancelled = false
    fetch(`/api/competitive/rival?topicSlug=${encodeURIComponent(topicSlug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setInfo(d?.rival ?? null)
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [topicSlug, supported])

  if (!topicSlug || !supported) return null

  const start = async () => {
    setStarting(true)
    setError(null)
    try {
      const res = await fetch('/api/competitive/rival', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, gameMode }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.matchId) {
        const from = pathname?.startsWith('/competitive/') ? pathname.split('/').filter(Boolean).pop() : null
        router.push(`/competitive/match/${data.matchId}${from ? `?from=${encodeURIComponent(from)}` : ''}`)
        return
      }
      setError(typeof data.error === 'string' ? data.error : 'Could not start the match. Try again.')
    } catch {
      setError('Could not start the match. Try again.')
    }
    setStarting(false)
  }

  return (
    <div className={className}>
      <button
        onClick={start}
        disabled={starting}
        className="flex w-full items-start gap-3 rounded-xl border border-card-border bg-card p-3 text-left transition-colors hover:border-accent hover:bg-accent-subtle disabled:cursor-wait disabled:opacity-60"
      >
        <Bot className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-foreground">
            Play your AI Rival{info ? `: ${info.name}` : ''}
          </span>
          <span className="block text-xs text-muted-foreground">
            {info ? `${info.recordLine}. ` : ''}An AI that plays like a student just below your level. Unrated; wins count for streaks, XP and quests.
          </span>
        </span>
      </button>
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
