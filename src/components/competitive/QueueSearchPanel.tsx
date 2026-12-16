'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Search } from 'lucide-react'
import { GHOST_FALLBACK_AFTER_MS } from '@/lib/ghosts/run'

/**
 * W10: seconds in the public queue before the server starts a recorded run
 * (ghost, rated) or the AI Rival (unrated) on its own. Speed Race and
 * Accuracy Challenge only.
 */
export const SCRIPTED_FALLBACK_AFTER_SEC = GHOST_FALLBACK_AFTER_MS / 1000

/** Seconds in queue before we surface the "no opponent yet" fallback. */
export const QUEUE_FALLBACK_AFTER_SEC = 45

/**
 * Seconds after which callers should stop polling and leave the queue —
 * a shared ceiling so no page polls the matchmaking endpoint forever.
 */
export const QUEUE_POLL_TIMEOUT_SEC = 180

/**
 * Ticks a whole-second elapsed counter while `active` is true; resets to 0
 * when it flips back on. All setState happens inside the interval callback.
 */
export function useQueueElapsed(active: boolean): number {
  const [elapsed, setElapsed] = useState(0)
  // Reset synchronously when `active` flips (render-time adjustment pattern),
  // so a re-queue never flashes the previous search's elapsed time.
  const [prevActive, setPrevActive] = useState(active)
  if (active !== prevActive) {
    setPrevActive(active)
    setElapsed(0)
  }
  useEffect(() => {
    if (!active) return
    const start = Date.now()
    const i = setInterval(
      () => setElapsed(Math.max(0, Math.floor((Date.now() - start) / 1000))),
      1000
    )
    return () => clearInterval(i)
  }, [active])
  return active ? elapsed : 0
}

/**
 * Leave the public queue when the searching page goes away (tab closed, or
 * another page opened). The row used to stay for up to five minutes, and the
 * next players were matched with an empty chair. Class pools are not touched.
 */
export function useLeaveQueueOnExit(inQueue: boolean): void {
  const searching = useRef(inQueue)
  useEffect(() => { searching.current = inQueue }, [inQueue])
  useEffect(() => {
    const leave = () => {
      if (!searching.current) return
      void fetch('/api/competitive/queue', { method: 'DELETE', keepalive: true }).catch(() => {})
    }
    window.addEventListener('pagehide', leave)
    return () => { window.removeEventListener('pagehide', leave); leave() }
  }, [])
}

/**
 * Match page for a queue reply. The server can answer with a match in another
 * mode than the one picked (a game the student is still in), so its own
 * isTeamMatch wins over the selection.
 */
export function queueMatchPath(reply: { matchId?: unknown; isTeamMatch?: unknown }, selectedMode: string): string {
  const team = typeof reply.isTeamMatch === 'boolean' ? reply.isTeamMatch : selectedMode === 'TEAM_BATTLE'
  return `/competitive/${team ? 'team-match' : 'match'}/${String(reply.matchId)}`
}

/**
 * Queue position from a queue response: POST /api/competitive/queue returns
 * `queuePosition`, the polling GET returns `position`.
 */
export function queuePositionOf(status: { position?: unknown; queuePosition?: unknown } | null | undefined): number | undefined {
  const v = status?.queuePosition ?? status?.position
  return typeof v === 'number' ? v : undefined
}

export function formatElapsed(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

interface QueueSearchPanelProps {
  position?: number
  estimatedWait?: number
  onCancel: () => void
  /**
   * Extra actions rendered once the fallback threshold passes (e.g. a
   * "Play a practice bot" button). The hint text always appears.
   */
  fallback?: ReactNode
  /**
   * Seconds before the fallback surfaces. Defaults to
   * `QUEUE_FALLBACK_AFTER_SEC` (45). Pages queueing on slugs that rarely
   * match live (e.g. `multi:` composite topic mixes) can shorten this so
   * students aren't left waiting on a near-impossible pairing.
   */
  fallbackAfterSec?: number
  /**
   * W10: this queue falls back to a recorded run or the AI Rival after ~20 s
   * (the server does it; this only says so up front).
   */
  scriptedFallback?: boolean
}

/**
 * Shared "searching for opponent" state for every competitive queue page:
 * animated pulse, live elapsed time, and — after ~45s — an honest fallback
 * pointing at ways to play that don't need a concurrent opponent.
 */
export default function QueueSearchPanel({ position, estimatedWait, onCancel, fallback, fallbackAfterSec = QUEUE_FALLBACK_AFTER_SEC, scriptedFallback = false }: QueueSearchPanelProps) {
  const elapsed = useQueueElapsed(true)
  const showFallback = elapsed >= fallbackAfterSec

  return (
    <div className="text-center">
      <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-60" aria-hidden />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle">
          <Search className="h-6 w-6 animate-pulse text-accent" aria-hidden />
        </span>
      </div>
      <h3 className="mb-1 text-xl font-bold text-gray-900 dark:text-white">Searching for opponent…</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        <span className="font-mono tabular-nums">{formatElapsed(elapsed)}</span> elapsed
        {position !== undefined && <> · Queue position {position}</>}
        {estimatedWait !== undefined && <> · Est. wait ~{estimatedWait}s</>}
      </p>

      {scriptedFallback && !showFallback && (
        <p data-qa="scripted-fallback-hint" className="mx-auto mt-3 max-w-md text-xs text-muted-foreground">
          {elapsed < SCRIPTED_FALLBACK_AFTER_SEC ? (
            <>
              No one free in {SCRIPTED_FALLBACK_AFTER_SEC - elapsed}s? You&apos;ll play a recorded run by another
              student (rated), or your AI Rival (unrated) if there isn&apos;t one.
            </>
          ) : (
            <>Finding a recorded run or your AI Rival…</>
          )}
        </p>
      )}

      {showFallback && (
        <div className="mx-auto mt-4 max-w-md rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-700/50 dark:bg-amber-900/20 dark:text-amber-300">
          No opponent yet. Matchmaking depends on who&apos;s online right now. You can keep
          waiting, play a labelled practice bot (it doesn&apos;t change your rating), or send a
          challenge link a friend can play later.
        </div>
      )}
      {showFallback && fallback}

      <div className="mt-4">
        <button
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
