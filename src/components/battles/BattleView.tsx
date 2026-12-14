'use client'

/**
 * /battles/[id]: the scoreboard for everyone allowed to see it, the play
 * button for students in either class, and the teacher's panel (accept,
 * change, decline, cancel; their own students' results; share card).
 * Only aggregate scores and anonymous labels cross classes.
 */
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { CalendarClock, Check, Copy, Crown, Loader2, Share2, Swords, Trophy, Users } from 'lucide-react'
import BattleBuilder, { builderPayload, type ClassOption } from './BattleBuilder'
import BattleGame, { type GameAttempt } from './BattleGame'
import type { BattleViewPayload } from '@/lib/battles/server'

function fmt(iso: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

const PHASE_TEXT: Record<string, string> = {
  proposed: 'Proposed',
  declined: 'Declined',
  cancelled: 'Cancelled',
  scheduled: 'Starts soon',
  open: 'Open now',
  closed: 'Final',
}

function Scoreboard({ battle }: { battle: BattleViewPayload }) {
  const sides = [...battle.sides].sort((a, b) => Number(b.isMine) - Number(a.isMine) || a.position - b.position)
  const showScores = battle.status === 'ACCEPTED'
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sides.map((s) => {
        const won = battle.phase === 'closed' && battle.winner === s.position
        return (
          <div
            key={s.position}
            className={`rounded-3xl border p-5 shadow-sm ${won ? 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/20' : 'border-card-border bg-card'}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-foreground">{s.label}</p>
                {s.isMine && <p className="text-xs font-semibold text-accent">Your class</p>}
              </div>
              {won && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                  <Trophy className="h-3.5 w-3.5" aria-hidden /> Winner
                </span>
              )}
            </div>
            {showScores ? (
              <>
                <p className="mt-3 text-4xl font-black tabular-nums text-foreground">{s.classScore.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">class score</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Played</dt>
                    <dd className="font-semibold text-foreground">
                      {s.participants} of {s.roster} ({Math.round(s.participation * 100)}%)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Average best score</dt>
                    <dd className="font-semibold text-foreground">{s.meanPercent.toFixed(0)}%</dd>
                  </div>
                </dl>
                {s.mvp && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">
                    <Crown className="h-3.5 w-3.5" aria-hidden /> MVP: {s.mvp.name} ({s.mvp.score}/{battle.questionCount})
                  </p>
                )}
              </>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">Scores appear once both teachers agree.</p>
            )}
          </div>
        )
      })}
    </div>
  )
}

function ShareBox({ battleId, title }: { battleId: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? `${window.location.origin}/battles/${battleId}` : `/battles/${battleId}`
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        // Cancelled: fall through to copy.
      }
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
      <h3 className="mb-1 text-base font-bold text-foreground">Share the result</h3>
      <p className="mb-3 text-sm text-muted-foreground">
        The card shows class labels and class scores only, never student names.
      </p>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => void share()} className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Share2 className="h-4 w-4" aria-hidden />} {copied ? 'Link copied' : 'Share'}
        </button>
        <a href={`/battles/${battleId}/opengraph-image`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-card-border px-4 py-2 text-sm font-semibold text-foreground hover:border-accent">
          <Copy className="h-4 w-4" aria-hidden /> Open the card image
        </a>
      </div>
    </div>
  )
}

function TeacherPanel({ battle, reload }: { battle: BattleViewPayload; reload: () => void }) {
  const t = battle.teacher!
  const [mode, setMode] = useState<'none' | 'accept' | 'edit'>('none')
  const [classes, setClasses] = useState<ClassOption[]>([])
  const mine = t.mySides[0]
  const [classroomId, setClassroomId] = useState(mine?.classroomId ?? '')
  const [label, setLabel] = useState(mine?.label ?? '')
  const [consent, setConsent] = useState(mine?.under13Consent ?? false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (mode === 'none') return
    fetch('/api/battles/classes').then((r) => (r.ok ? r.json() : { classes: [] })).then((j) => setClasses(j.classes ?? [])).catch(() => setClasses([]))
  }, [mode])

  const act = async (body: Record<string, unknown>): Promise<string | null> => {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`/api/battles/${battle.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(j.error ?? 'Something went wrong.')
        return j.error ?? 'Something went wrong.'
      }
      setMode('none')
      reload()
      return null
    } finally {
      setBusy(false)
    }
  }

  const chosen = classes.find((c) => c.id === classroomId)
  const needConsent = t.agreement.under13Present || !!chosen?.hasUnder13
  const waitingOther = t.otherSide && !t.otherSide.agreed

  return (
    <div className="space-y-4">
      {battle.status === 'PROPOSED' && (
        <div className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
          <h3 className="mb-1 text-base font-bold text-foreground">Proposal</h3>
          <p className="mb-3 text-sm text-muted-foreground">
            {t.canAccept
              ? 'Pick your class and accept, change the terms, or decline.'
              : waitingOther
                ? 'Waiting for the other teacher to accept or suggest changes.'
                : t.agreement.consentMissing.length
                  ? 'A student in one of the classes is under 13, so both teachers must tick the consent box.'
                  : 'Waiting for both teachers.'}
          </p>
          {t.agreement.consentMissing.length > 0 && (
            <p className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">
              Consent still needed from {t.agreement.consentMissing.some((p) => t.positions.includes(p)) ? 'you' : 'the other teacher'}.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {t.canAccept && (
              <button onClick={() => setMode(mode === 'accept' ? 'none' : 'accept')} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
                Accept
              </button>
            )}
            {t.canEdit && (
              <button onClick={() => setMode(mode === 'edit' ? 'none' : 'edit')} className="rounded-xl border border-card-border px-4 py-2 text-sm font-semibold text-foreground hover:border-accent">
                Change terms
              </button>
            )}
            {t.canDecline && (
              <button disabled={busy} onClick={() => void act({ action: 'decline' })} className="rounded-xl border border-card-border px-4 py-2 text-sm font-semibold text-red-700 hover:border-red-400 dark:text-red-400">
                Decline
              </button>
            )}
          </div>
          {mode === 'accept' && (
            <div className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your class</span>
                  <select className="w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground" value={classroomId} onChange={(e) => setClassroomId(e.target.value)}>
                    <option value="">Choose a class</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>{c.section ? `${c.name} · ${c.section}` : c.name} ({c.students})</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Label the other class sees</span>
                  <input className="w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground" maxLength={40} value={label} onChange={(e) => setLabel(e.target.value)} />
                </label>
              </div>
              {needConsent && (
                <label className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-200">
                  <input type="checkbox" className="mt-1" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  <span>At least one student in these classes is under 13. I agree to this battle for my class. Only class totals and anonymous labels cross classes.</span>
                </label>
              )}
              {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
              <button
                disabled={busy || !classroomId}
                onClick={() => void act({ action: 'accept', classroomId, label, under13Consent: consent })}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Accept the battle
              </button>
            </div>
          )}
          {mode === 'edit' && (
            <div className="mt-4">
              <BattleBuilder
                mode="edit"
                otherHasUnder13={t.agreement.under13Present}
                initial={{
                  courseSlug: battle.courseSlug,
                  topicSlugs: battle.topicSlugs,
                  questionCount: battle.questionCount,
                  format: battle.format as 'ASYNC' | 'LIVE',
                  windowDays: battle.windowDays,
                  liveMinutes: battle.liveMinutes,
                  startsAt: battle.startsAt,
                  classroomId: mine?.classroomId ?? '',
                  label: mine?.label ?? '',
                  under13Consent: mine?.under13Consent ?? false,
                }}
                submitLabel="Send the changes"
                onSubmit={(v) => act({ action: 'edit', ...builderPayload(v) })}
                onCancel={() => setMode('none')}
              />
            </div>
          )}
          {mode === 'none' && error && <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">{error}</p>}
        </div>
      )}

      {t.canCancel && (
        <div className="flex justify-end">
          <button
            disabled={busy}
            onClick={() => {
              if (window.confirm('Cancel this battle for both classes?')) void act({ action: 'cancel' })
            }}
            className="text-sm font-semibold text-red-700 hover:underline dark:text-red-400"
          >
            Cancel this battle
          </button>
        </div>
      )}

      {battle.status === 'ACCEPTED' &&
        t.mySides.map((s) => (
          <div key={s.position} className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
            <h3 className="mb-1 flex items-center gap-2 text-base font-bold text-foreground">
              <Users className="h-4 w-4 text-accent" aria-hidden /> {s.label}: your students
            </h3>
            <p className="mb-3 text-xs text-muted-foreground">Only you see names. The other class sees totals and anonymous labels.</p>
            {s.students.length === 0 ? (
              <p className="text-sm text-muted-foreground">No students yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-muted-foreground">
                      <th className="py-1 pr-3 font-semibold">Student</th>
                      <th className="py-1 pr-3 font-semibold">Best score</th>
                      <th className="py-1 pr-3 font-semibold">Attempts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.students.map((st) => (
                      <tr key={st.userId} className="border-t border-card-border">
                        <td className="py-1.5 pr-3 text-foreground">{st.name}</td>
                        <td className="py-1.5 pr-3 tabular-nums text-foreground">{st.bestScore == null ? 'Not played' : `${st.bestScore}/${battle.questionCount}`}</td>
                        <td className="py-1.5 pr-3 tabular-nums text-muted-foreground">{st.attempts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.questionStats.some((q) => q.answered > 0) && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Correct by question (best attempts)</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.questionStats.map((q) => (
                    <span
                      key={q.index}
                      title={`Question ${q.index + 1}: ${q.correctRate == null ? 'no answers yet' : `${q.correctRate}% correct`}`}
                      className={`rounded-lg px-2 py-1 text-xs font-semibold tabular-nums ${
                        q.correctRate == null ? 'bg-gray-100 text-gray-500 dark:bg-gray-800' : q.correctRate >= 70 ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : q.correctRate >= 40 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}
                    >
                      Q{q.index + 1} {q.correctRate == null ? '-' : `${q.correctRate}%`}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

      {t.questions && (
        <details className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
          <summary className="cursor-pointer text-base font-bold text-foreground">The question set</summary>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm text-foreground">
            {t.questions.map((q) => (
              <li key={q.index}>
                <p className="font-medium">{q.question}</p>
                <p className="text-muted-foreground">Answer: {q.options[q.correctAnswer]}</p>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  )
}

export default function BattleView({ battleId }: { battleId: string }) {
  const { status: sessionStatus } = useSession()
  const [battle, setBattle] = useState<BattleViewPayload | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [game, setGame] = useState<GameAttempt | null>(null)
  const [starting, setStarting] = useState(false)
  const [lastResult, setLastResult] = useState<{ score: number; total: number } | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/battles/${battleId}`, { cache: 'no-store' })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(j.error ?? 'Battle not found.')
        return
      }
      setBattle(j.battle)
      setError(null)
    } catch {
      setError('Could not load this battle.')
    }
  }, [battleId])

  useEffect(() => {
    if (sessionStatus !== 'loading') void load()
  }, [sessionStatus, load])

  // Live scoreboard while the window is open (not while playing).
  useEffect(() => {
    if (!battle || battle.phase !== 'open' || game) return
    const t = setInterval(() => void load(), 20_000)
    return () => clearInterval(t)
  }, [battle, game, load])

  const start = async () => {
    setStarting(true)
    setError(null)
    try {
      const res = await fetch(`/api/battles/${battleId}/attempt`, { method: 'POST' })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (j.code === 'NAME_CHANGE_REQUIRED') {
          setError('Choose a new display name in your profile before playing.')
        } else setError(j.error ?? 'Could not start.')
        return
      }
      setGame(j.attempt)
    } finally {
      setStarting(false)
    }
  }

  if (error && !battle) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-card-border bg-card p-8 text-center shadow-sm">
        <p className="mb-4 text-foreground">{error}</p>
        {sessionStatus === 'unauthenticated' ? (
          <Link href={`/auth/signin?callbackUrl=${encodeURIComponent(`/battles/${battleId}`)}`} className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
            Sign in
          </Link>
        ) : (
          <Link href="/dashboard" className="text-sm font-semibold text-accent hover:underline">Back to your dashboard</Link>
        )}
      </div>
    )
  }
  if (!battle) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" aria-label="Loading" />
      </div>
    )
  }

  const title = `${battle.courseName} class battle`
  if (game) {
    return (
      <BattleGame
        battleId={battle.id}
        attempt={game}
        title={title}
        onDone={(r) => {
          setGame(null)
          setLastResult({ score: r.score, total: r.total })
          void load()
        }}
      />
    )
  }

  const me = battle.me
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-accent">
          <Swords className="h-4 w-4" aria-hidden /> {battle.ownClasses ? 'Class vs class' : 'Class battle'} · {PHASE_TEXT[battle.phase] ?? battle.phase}
        </p>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <span>{battle.questionCount} questions</span>
          <span aria-hidden>·</span>
          <span>{battle.format === 'LIVE' ? 'Live' : 'Play any time'}</span>
          {battle.opensAt && battle.closesAt && (
            <>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <CalendarClock className="h-4 w-4" aria-hidden /> {fmt(battle.opensAt)} to {fmt(battle.closesAt)}
              </span>
            </>
          )}
        </p>
      </header>

      {me && (
        <div className="rounded-3xl border border-accent-light bg-accent-subtle p-5">
          {lastResult && (
            <p className="mb-2 text-lg font-bold text-foreground">
              You scored {lastResult.score}/{lastResult.total}.
            </p>
          )}
          <p className="text-sm text-foreground">
            {me.bestScore != null ? `Your best: ${me.bestScore}/${battle.questionCount}. ` : ''}
            Attempts used: {me.attemptsUsed} of {me.maxAttempts}. Your best score counts, and so does how many classmates play.
          </p>
          {me.canPlay ? (
            <button onClick={() => void start()} disabled={starting} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-bold text-white hover:bg-accent-hover disabled:opacity-60">
              {starting ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Swords className="h-5 w-5" aria-hidden />}
              {me.inProgress ? 'Continue' : me.attemptsUsed > 0 ? 'Play again' : 'Play now'}
            </button>
          ) : (
            me.blockedReason && <p className="mt-2 text-sm font-semibold text-muted-foreground">{me.blockedReason}</p>
          )}
          {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">{error}</p>}
        </div>
      )}

      <Scoreboard battle={battle} />

      {battle.status === 'ACCEPTED' && (
        <p className="text-xs text-muted-foreground">
          Class score = the average of each player&apos;s best score, times the share of the class that played. A small class can win.
          Students from the other class are shown only as anonymous numbers.
        </p>
      )}

      {battle.viewer === 'teacher' && battle.teacher && <TeacherPanel battle={battle} reload={() => void load()} />}

      {battle.viewer === 'teacher' && battle.phase === 'closed' && <ShareBox battleId={battle.id} title={title} />}

      {battle.viewer === 'none' && (
        <div className="rounded-3xl border border-card-border bg-card p-5 text-center shadow-sm">
          <p className="mb-3 text-sm text-muted-foreground">Class battles on Study Mondo: two classes, one question set, and a fair score for any class size.</p>
          {sessionStatus === 'unauthenticated' && (
            <Link href={`/auth/signin?callbackUrl=${encodeURIComponent(`/battles/${battle.id}`)}`} className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
              Sign in to play
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
