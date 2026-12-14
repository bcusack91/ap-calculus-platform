'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarClock, Check } from 'lucide-react'

/**
 * The live competitive season (plan E6), from the server
 * (/api/seasons/current, src/lib/seasons). Replaces the hard-coded
 * SeasonalEvents list. Shows the season, days left, and for a signed-in
 * player their progress toward the season's nameplate reward, with an Equip
 * button once they own it. Renders nothing while loading or when no season
 * is live (unless `showNext`).
 */

interface SeasonStatus {
  id: string
  name: string
  tagline: string
  icon: string
  daysLeft: number
  reward: { id: string; name: string; icon: string; nameplateClass: string } | null
  minMatches: number
  matches?: number
  owned?: boolean
  equipped?: boolean
}

interface SeasonsResponse {
  active: SeasonStatus[]
  next: { id: string; name: string; icon: string; startsAt: string } | null
}

export default function SeasonBanner({ showNext = false, className = '' }: { showNext?: boolean; className?: string }) {
  const [data, setData] = useState<SeasonsResponse | null>(null)
  const [equipping, setEquipping] = useState(false)
  const [equippedNow, setEquippedNow] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/seasons/current', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: SeasonsResponse | null) => { if (!cancelled && d) setData(d) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  if (!data) return null
  const season = data.active[0]

  if (!season) {
    if (!showNext || !data.next) return null
    const days = Math.max(0, Math.ceil((new Date(data.next.startsAt).getTime() - Date.now()) / 86400000))
    return (
      <div className={`flex items-center gap-3 rounded-2xl border border-card-border bg-card p-4 shadow-sm ${className}`}>
        <span className="text-2xl" aria-hidden="true">{data.next.icon}</span>
        <p className="text-sm text-foreground">
          <span className="font-semibold">{data.next.name}</span> starts in {days} {days === 1 ? 'day' : 'days'}.
        </p>
      </div>
    )
  }

  const signedIn = typeof season.matches === 'number'
  const matches = season.matches ?? 0
  const pct = Math.min(100, Math.round((matches / season.minMatches) * 100))
  const earned = matches >= season.minMatches

  const equip = async () => {
    if (!season.reward || equipping) return
    setEquipping(true)
    try {
      const res = await fetch('/api/competitive/cosmetics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'equip', itemId: season.reward.id, slot: 'nameplate' }),
      })
      if (res.ok) setEquippedNow(true)
    } finally {
      setEquipping(false)
    }
  }

  return (
    <section
      aria-label={`${season.name}`}
      className={`overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm ${className}`}
    >
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-2xl" aria-hidden="true">
          {season.icon}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-bold text-foreground">{season.name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
              {season.daysLeft} {season.daysLeft === 1 ? 'day' : 'days'} left
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{season.tagline}</p>

          {season.reward && (
            <div className="mt-3">
              {season.owned ? (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-foreground">
                    You own <span className={season.reward.nameplateClass}>{season.reward.name}</span> <span aria-hidden="true">{season.reward.icon}</span>
                  </span>
                  {season.equipped || equippedNow ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Equipped
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={equip}
                      disabled={equipping}
                      className="rounded-lg border border-card-border px-3 py-1 text-xs font-semibold text-foreground hover:border-accent hover:text-accent disabled:opacity-60"
                    >
                      {equipping ? 'Equipping…' : 'Equip'}
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <p className="text-sm text-foreground">
                    Reward: the <span className={season.reward.nameplateClass}>{season.reward.name}</span> nameplate <span aria-hidden="true">{season.reward.icon}</span>
                    {signedIn
                      ? earned
                        ? ". You've qualified: it arrives when the season ends."
                        : `. Play ${season.minMatches} head-to-head matches this season to earn it.`
                      : `. Play ${season.minMatches} head-to-head matches this season to earn it.`}
                  </p>
                  {signedIn && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                        <div className="h-full rounded-full bg-brand-gradient transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                        {Math.min(matches, season.minMatches)}/{season.minMatches}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
        <Link
          href="/competitive"
          className="hidden shrink-0 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-4 py-2 text-sm font-bold text-white shadow-sm sm:inline-block"
        >
          Play
        </Link>
      </div>
    </section>
  )
}
