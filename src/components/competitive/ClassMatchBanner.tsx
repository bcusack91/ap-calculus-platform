'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Swords } from 'lucide-react'
import { POOL_MODE_LABELS, type PoolMode } from '@/lib/class-pool'

type OpenPool = { id: string; className: string; topicTitle: string; gameMode: PoolMode }

const POLL_MS = 10_000

/**
 * "Your class is playing" for students outside a live session: one Join button
 * per open class match. Checks every 10 s while the tab is visible, so it
 * appears soon after the teacher presses Start. Renders nothing otherwise.
 */
export default function ClassMatchBanner() {
  const { status } = useSession()
  const [pools, setPools] = useState<OpenPool[]>([])

  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    const run = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const r = await fetch('/api/competitive/class-pool/open', { cache: 'no-store' })
        const d = r.ok ? await r.json() : null
        if (active && Array.isArray(d?.pools)) setPools(d.pools)
      } catch { /* next check retries */ }
    }
    void run()
    const t = setInterval(run, POLL_MS)
    document.addEventListener('visibilitychange', run)
    return () => { active = false; clearInterval(t); document.removeEventListener('visibilitychange', run) }
  }, [status])

  if (pools.length === 0) return null
  return (
    <div className="mb-6 space-y-2" role="status" aria-label="Open class matches">
      {pools.map((p) => (
        <div key={p.id} className="flex flex-col gap-3 rounded-2xl border-2 border-accent bg-card px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-semibold text-accent">
              <Swords className="h-4 w-4" aria-hidden /> {p.className} is playing now
            </p>
            <p className="text-base font-bold text-foreground sm:text-lg">
              {p.topicTitle} · {POOL_MODE_LABELS[p.gameMode].short}
            </p>
          </div>
          <Link
            href={`/competitive/class/${p.id}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-accent px-6 py-2.5 font-bold text-white hover:bg-accent-hover"
          >
            Join the match
          </Link>
        </div>
      ))}
    </div>
  )
}
