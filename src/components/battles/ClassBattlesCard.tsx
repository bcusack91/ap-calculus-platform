'use client'

/**
 * Student dashboard card: class battles open now, starting soon, or just
 * finished for the student's classes. Renders nothing when there are none.
 * For W5 to place on /dashboard (next to SquadSummaryCard).
 */
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Swords, Trophy } from 'lucide-react'
import type { BattleSummary } from '@/lib/battles/list'

export default function ClassBattlesCard({ className = '' }: { className?: string }) {
  const [battles, setBattles] = useState<BattleSummary[]>([])

  useEffect(() => {
    fetch('/api/battles?as=student', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { battles: [] }))
      .then((j) => setBattles((j.battles ?? []).filter((b: BattleSummary) => b.phase !== 'proposed')))
      .catch(() => setBattles([]))
  }, [])

  if (battles.length === 0) return null
  return (
    <section className={`rounded-3xl border border-card-border bg-card p-5 shadow-sm ${className}`}>
      <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-foreground">
        <Swords className="h-5 w-5 text-accent" aria-hidden /> Class battles
      </h2>
      <div className="space-y-2">
        {battles.slice(0, 3).map((b) => (
          <Link key={b.id} href={`/battles/${b.id}`} className="flex items-center gap-3 rounded-2xl border border-card-border p-3 hover:border-accent">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">Your class vs {b.otherLabel}</p>
              <p className="truncate text-xs text-muted-foreground">
                {b.courseName} · {b.phase === 'open' ? `Play by ${new Date(b.closesAt!).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}` : b.phase === 'scheduled' ? `Starts ${new Date(b.opensAt!).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })}` : 'Finished'}
              </p>
            </div>
            {b.phase === 'open' ? (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">Play</span>
            ) : b.phase === 'closed' && b.myScore != null && b.otherScore != null ? (
              <span className="inline-flex items-center gap-1 text-sm font-bold tabular-nums text-foreground">
                {b.myScore > b.otherScore && <Trophy className="h-4 w-4 text-amber-500" aria-hidden />}
                {b.myScore.toFixed(1)} : {b.otherScore.toFixed(1)}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  )
}
