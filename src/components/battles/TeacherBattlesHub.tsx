'use client'

/** /teacher/battles: every class battle the teacher is in, plus own-class battles. */
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Mail, Plus, Search, Swords, Trophy } from 'lucide-react'
import BattleBuilder, { builderPayload } from './BattleBuilder'
import type { BattleSummary } from '@/lib/battles/list'

const PHASE: Record<string, string> = {
  proposed: 'Proposed',
  declined: 'Declined',
  cancelled: 'Cancelled',
  scheduled: 'Scheduled',
  open: 'Open now',
  closed: 'Finished',
}

function when(b: BattleSummary): string {
  const f = (iso: string) => new Date(iso).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
  if (b.phase === 'open' && b.closesAt) return `Closes ${f(b.closesAt)}`
  if (b.phase === 'scheduled' && b.opensAt) return `Opens ${f(b.opensAt)}`
  if (b.phase === 'closed' && b.closesAt) return `Ended ${f(b.closesAt)}`
  return ''
}

function Row({ b }: { b: BattleSummary }) {
  return (
    <Link href={`/battles/${b.id}`} className="flex items-center gap-3 rounded-2xl border border-card-border bg-card p-4 shadow-sm hover:border-accent">
      <Swords className="h-5 w-5 shrink-0 text-accent" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-foreground">
          {b.myLabel} vs {b.otherLabel || 'another class'}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {b.courseName} · {b.questionCount} questions · {b.format === 'LIVE' ? 'Live' : 'Any time'}
          {b.ownClasses ? ' · your own classes' : ''} {when(b) ? `· ${when(b)}` : ''}
        </p>
      </div>
      {b.phase === 'closed' && b.myScore != null && b.otherScore != null ? (
        <span className="inline-flex items-center gap-1 text-sm font-bold tabular-nums text-foreground">
          {b.myScore > b.otherScore && <Trophy className="h-4 w-4 text-amber-500" aria-hidden />}
          {b.myScore.toFixed(1)} : {b.otherScore.toFixed(1)}
        </span>
      ) : (
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${b.waitingOnMe ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' : 'bg-accent-subtle text-accent'}`}>
          {b.waitingOnMe ? 'Your turn' : PHASE[b.phase] ?? b.phase}
        </span>
      )}
    </Link>
  )
}

export default function TeacherBattlesHub() {
  const router = useRouter()
  const [battles, setBattles] = useState<BattleSummary[] | null>(null)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    const res = await fetch('/api/battles', { cache: 'no-store' })
    if (res.status === 401) return router.push('/auth/signin?callbackUrl=/teacher/battles')
    const j = await res.json().catch(() => ({}))
    if (!res.ok) return setError(j.error ?? 'Could not load battles.')
    setBattles(j.battles ?? [])
  }, [router])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    void load()
  }, [load])

  const groups = {
    action: (battles ?? []).filter((b) => b.waitingOnMe),
    live: (battles ?? []).filter((b) => !b.waitingOnMe && (b.phase === 'open' || b.phase === 'scheduled' || b.phase === 'proposed')),
    done: (battles ?? []).filter((b) => b.phase === 'closed'),
    other: (battles ?? []).filter((b) => b.phase === 'declined' || b.phase === 'cancelled'),
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/teacher" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Teacher dashboard
      </Link>
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground sm:text-3xl">
          <Swords className="h-7 w-7 text-accent" aria-hidden /> Class battles
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Two classes play the same question set. The class score is the average best score times the share of the class that played, so class size does not decide it.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <button onClick={() => setCreating((c) => !c)} className="flex items-center gap-2 rounded-2xl border border-card-border bg-card p-4 text-left text-sm font-semibold text-foreground shadow-sm hover:border-accent">
          <Plus className="h-5 w-5 text-accent" aria-hidden /> Battle between your own classes
        </button>
        <Link href="/teacher/directory" className="flex items-center gap-2 rounded-2xl border border-card-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm hover:border-accent">
          <Search className="h-5 w-5 text-accent" aria-hidden /> Find a class at another school
        </Link>
        <Link href="/teacher/messages" className="flex items-center gap-2 rounded-2xl border border-card-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm hover:border-accent">
          <Mail className="h-5 w-5 text-accent" aria-hidden /> Messages
        </Link>
      </div>

      {creating && (
        <section className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-foreground">New battle between your classes</h2>
          <BattleBuilder
            mode="own"
            submitLabel="Start the battle"
            onCancel={() => setCreating(false)}
            onSubmit={async (v) => {
              const res = await fetch('/api/battles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(builderPayload(v)) })
              const j = await res.json().catch(() => ({}))
              if (!res.ok) return j.error ?? 'Could not start the battle.'
              router.push(`/battles/${j.battleId}`)
              return null
            }}
          />
        </section>
      )}

      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
      {battles === null && !error && <p className="text-sm text-muted-foreground">Loading...</p>}
      {battles?.length === 0 && (
        <p className="rounded-2xl border border-dashed border-card-border p-6 text-center text-sm text-muted-foreground">
          No battles yet. Start one between two of your classes, or find a class at another school.
        </p>
      )}
      {([
        ['Waiting for you', groups.action],
        ['Open, upcoming and proposed', groups.live],
        ['Finished', groups.done],
        ['Declined or cancelled', groups.other],
      ] as const).map(([title, list]) =>
        list.length ? (
          <section key={title} className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">{title}</h2>
            {list.map((b) => <Row key={b.id} b={b} />)}
          </section>
        ) : null,
      )}
    </div>
  )
}
