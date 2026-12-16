'use client'

import { use, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import 'katex/dist/katex.min.css'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import {
  useChaosNow,
  PowerUpBar,
  InkSplatOverlay,
  DarkOverlay,
  StormOverlay,
  FrostOverlay,
  TimeWarpOverlay,
  ChaosToasts,
  type ChaosToast,
} from '@/components/ChaosMode'
import { activeEffects, POWER_UPS, type ActiveEffect, type PowerUpId } from '@/lib/chaos-powerups'
import { ingestEffects } from '@/lib/chaos-arrival'
import type { LobbyInventoryItem } from '@/lib/lobby-chaos'
import { isFreeForAll, resultHeadline, type RankedPlayer, type TeamTotal } from '@/lib/lobby-standings'

interface PlayQuestion {
  id: number | string
  question: string
  options: string[]
  topicSlug?: string
}

interface LobbyChaosState {
  intensity: string
  inventory: LobbyInventoryItem[]
  effects: ActiveEffect[]
  shield?: boolean
  reflect?: boolean
  doubleNext?: boolean
  fiftyFifty?: { questionIndex: number; eliminated: number[] }
}

interface PlayState {
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED'
  serverNow?: number
  endsAt?: string
  durationSec?: number
  gameMode?: string
  format?: string | null
  numTeams?: number
  chaos?: LobbyChaosState | null
  questions?: PlayQuestion[]
  // Everyone's score, ranked, so a player can see where they stand without
  // leaving the match. Team totals are empty in a free-for-all.
  standings?: RankedPlayer[]
  teamTotals?: TeamTotal[]
  myProgress?: {
    score: number
    questionsAnswered: number
    questionsCorrect: number
    lastQuestionIndex: number
    team: number | null
  } | null
}

const TEAM_COLORS = ['Team 1', 'Team 2', 'Team 3', 'Team 4', 'Team 5', 'Team 6', 'Team 7', 'Team 8']

const TEAM_TINTS = [
  'bg-rose-50 border-rose-200 text-rose-900',
  'bg-sky-50 border-sky-200 text-sky-900',
  'bg-emerald-50 border-emerald-200 text-emerald-900',
  'bg-amber-50 border-amber-200 text-amber-900',
  'bg-violet-50 border-violet-200 text-violet-900',
  'bg-orange-50 border-orange-200 text-orange-900',
  'bg-teal-50 border-teal-200 text-teal-900',
  'bg-pink-50 border-pink-200 text-pink-900',
]

/**
 * Live standings. Team games lead with the team totals (that is what wins);
 * a free-for-all is one ranked list. `limit` keeps the in-match panel short —
 * the top few plus the caller's own row if they are further down.
 */
function Standings({
  ffa,
  standings,
  teamTotals,
  limit,
  final,
}: {
  ffa: boolean
  standings: RankedPlayer[]
  teamTotals: TeamTotal[]
  limit?: number
  final?: boolean
}) {
  const me = standings.find((p) => p.isMe)
  const shown = limit ? standings.slice(0, limit) : standings
  const meHidden = !!me && !shown.some((p) => p.isMe)
  const rows = meHidden && me ? [...shown, me] : shown
  return (
    <div className="text-left">
      {!ffa && teamTotals.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-3 sm:grid-cols-3">
          {teamTotals.map((t) => (
            <div
              key={t.team}
              className={`rounded-lg border px-3 py-2 ${TEAM_TINTS[t.team % TEAM_TINTS.length]} ${t.isMine ? 'ring-2 ring-indigo-500' : ''}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-bold">
                  {TEAM_COLORS[t.team] ?? `Team ${t.team + 1}`}
                  {t.isMine && <span className="ml-1 text-[10px] font-semibold uppercase tracking-wide opacity-70">you</span>}
                </span>
                <span className="text-lg font-bold tabular-nums">{t.score}</span>
              </div>
              <div className="text-[11px] opacity-70">{t.players} players · {t.answered} answered</div>
            </div>
          ))}
        </div>
      )}
      {rows.length > 0 && (
        <ul className="divide-y rounded-lg border border-gray-200 bg-white">
          {rows.map((p) => (
            <li
              key={p.id}
              className={`flex items-center justify-between px-3 py-1.5 text-sm ${p.isMe ? 'bg-indigo-50 font-semibold' : ''}`}
            >
              <span className="min-w-0 truncate">
                <span className="mr-2 font-mono text-gray-600 dark:text-gray-400">#{p.rank}</span>
                {final && p.rank === 1 && <span className="mr-1">🏆</span>}
                {p.name}
                {p.isMe && <span className="ml-1 text-xs font-normal text-indigo-600">(you)</span>}
                {!ffa && p.team !== null && (
                  <span className="ml-2 text-xs font-normal text-gray-500">{TEAM_COLORS[p.team] ?? `Team ${p.team + 1}`}</span>
                )}
              </span>
              <span className="ml-3 shrink-0 font-mono">
                <span className="font-bold">{p.score}</span>
                <span className="ml-2 text-xs text-gray-500">{p.questionsCorrect}/{p.questionsAnswered}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function ClassMatchPlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { status: authStatus } = useSession()

  const [state, setState] = useState<PlayState | null>(null)
  const [error, setError] = useState<string | null>(null)
  // Re-render trigger only: renderRichText shows raw TeX until the lazily
  // loaded KaTeX module resolves (tables and bold render at once).
  const [, setKatexReady] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswer: number; scoreDelta?: number } | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [score, setScore] = useState(0)
  const [questionsCorrect, setQuestionsCorrect] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [chaos, setChaos] = useState<LobbyChaosState | null>(null)
  const [toasts, setToasts] = useState<ChaosToast[]>([])
  const [firing, setFiring] = useState(false)

  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Once the question bank is loaded, later polls ask for the light payload
  // (standings + chaos, no questions) — a 30-player room polling every few
  // seconds should not re-download 200 questions each time.
  const haveQuestions = useRef(false)
  const pollTick = useRef(0)
  // This device's clock minus the server's. A laptop a few minutes fast used
  // to see "time up" in a running match, and a slow one kept playing past the end.
  const clockSkew = useRef(0)
  // Where this player is in the bank is read from the server once, on arrival.
  const resumed = useRef(false)
  // Every effect id ever received, so re-polling the same attack neither
  // restarts it nor re-toasts it every two seconds.
  const seenEffects = useRef<Set<string>>(new Set())
  // Effects as this screen runs them: attacks timed from when they ARRIVED
  // here (see chaos-arrival.ts), and kept until that local window ends even
  // after the server stops listing them. The ref is the source of truth for
  // async callbacks; the state drives rendering.
  const heldEffects = useRef<ActiveEffect[]>([])
  const [liveEffects, setLiveEffects] = useState<ActiveEffect[]>([])
  // Slippery Answers: the shuffled display order while it is active.
  const [slipOrder, setSlipOrder] = useState<number[] | null>(null)

  /** Take in a server snapshot of this player's effects (poll or response). */
  const absorbEffects = useCallback((incoming: ActiveEffect[] | undefined) => {
    const { effects, fresh } = ingestEffects(heldEffects.current, incoming, Date.now(), seenEffects.current)
    heldEffects.current = effects
    setLiveEffects(effects)
    // Tell the victim who hit them — ActiveEffect.from carries the attacker's
    // display name. Self items (Time Warp) are announced by the use handler.
    const attacks = fresh.filter((e) => POWER_UPS[e.type].kind === 'attack')
    if (attacks.length) {
      setToasts((prev) => [
        ...prev,
        ...attacks.map((e) => ({ id: e.id, text: `${e.from} hit you with ${POWER_UPS[e.type].name}!` })),
      ])
    }
  }, [])

  // Auth gate
  useEffect(() => {
    if (authStatus === 'unauthenticated') {
      router.push(`/auth/signin?callbackUrl=/teacher/lobby/${id}/play`)
    }
  }, [authStatus, router, id])

  // Preload KaTeX once
  useEffect(() => {
    preloadKatex().then(() => setKatexReady(true))
  }, [])

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/play${haveQuestions.current ? '?light=1' : ''}`)
      const json = await res.json()
      if (!res.ok) {
        setError(json.error || 'Failed to load match')
        return
      }
      setError(null)
      if (typeof json.serverNow === 'number') clockSkew.current = Date.now() - json.serverNow
      if (Array.isArray(json.questions)) haveQuestions.current = true
      setState((prev) => ({ ...json, questions: json.questions ?? prev?.questions }))
      if (json.chaos) {
        setChaos(json.chaos)
        absorbEffects(json.chaos.effects)
      }
      if (json.myProgress) {
        setScore(json.myProgress.score)
        setQuestionsCorrect(json.myProgress.questionsCorrect)
        setQuestionsAnswered(json.myProgress.questionsAnswered)
        // Resume where they left off after a reload. Once only: a poll landing
        // during question 1's feedback used to move the page on by itself, and
        // the feedback timer then skipped question 2.
        if (!resumed.current) {
          resumed.current = true
          setQuestionIndex(json.myProgress.lastQuestionIndex)
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
    }
  }, [id, absorbEffects])

  useEffect(() => {
    if (authStatus !== 'authenticated') return
    void load()
    // Poll while waiting and during the match: standings update live, and in
    // Chaos Mode this GET is how an incoming attack reaches its victim, so
    // chaos polls every 2s and everything else every 4s (light payload).
    const t = setInterval(() => {
      pollTick.current += 1
      setState(s => {
        const chaosPace = !s || s.status !== 'IN_PROGRESS' || s.gameMode === 'CHAOS'
        if (chaosPace || pollTick.current % 2 === 0) void load()
        return s
      })
    }, 2000)
    return () => clearInterval(t)
  }, [authStatus, load])

  // Local clock tick for the timer display
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now() - clockSkew.current), 250)
    return () => clearInterval(t)
  }, [])

  const remainingMs = useMemo(() => {
    if (!state?.endsAt) return null
    return Math.max(0, new Date(state.endsAt).getTime() - now)
  }, [state?.endsAt, now])

  const expired = remainingMs !== null && remainingMs <= 0

  // When time expires, mark match closed locally so we show end screen
  useEffect(() => {
    if (expired && state?.status === 'IN_PROGRESS') {
      // Trigger a refresh so server-side state catches up too
      void load()
    }
  }, [expired, state?.status, load])

  // Ticks only while an effect is running, so overlays animate without
  // re-rendering the page the rest of the time.
  const chaosNow = useChaosNow(liveEffects)
  const live = activeEffects(liveEffects, chaosNow)
  const flipActive = live.some((e) => e.type === 'screen-flip')
  // Earthquake and the Chaos Storm super both shake the game area (as in 1v1).
  const shakeActive = live.some((e) => e.type === 'earthquake' || e.type === 'chaos-storm')
  const slipperyActive = live.some((e) => e.type === 'slippery')

  const currentQuestion: PlayQuestion | null = useMemo(() => {
    const qs = state?.questions ?? []
    return qs[questionIndex] ?? null
  }, [state?.questions, questionIndex])

  // Slippery Answers: re-shuffle the DISPLAYED option order every 800ms while
  // active. Presentation only: answers are always sent by original index.
  const optionCount = currentQuestion?.options.length ?? 0
  useEffect(() => {
    if (!slipperyActive || optionCount < 2) return
    const shuffle = () => {
      const order = Array.from({ length: optionCount }, (_, i) => i)
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[order[i], order[j]] = [order[j], order[i]]
      }
      setSlipOrder(order)
    }
    const first = setTimeout(shuffle, 0)
    const t = setInterval(shuffle, 800)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [slipperyActive, optionCount])
  const displayOrder = slipperyActive && slipOrder?.length === optionCount ? slipOrder : null

  async function submitAnswer(chosen: number) {
    if (submitting || feedback || expired || !currentQuestion) return
    // Freeze blocks answering outright — dimming the buttons is not enough,
    // since a keyboard user can still reach them.
    if (activeEffects(heldEffects.current, Date.now()).some(
      (e) => e.type === 'freeze' || e.type === 'chaos-storm'
    )) return
    setSubmitting(true)
    setSelected(chosen)
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionIndex, selectedIndex: chosen }),
      })
      const json = await res.json()
      if (!res.ok) {
        if (json?.expired) {
          setFeedback({ correct: false, correctAnswer: -1 })
          return
        }
        if (res.status === 409 && typeof json?.questionIndex === 'number') {
          setQuestionIndex(json.questionIndex)
          setSelected(null)
          return
        }
        throw new Error(json.error || 'Submission failed')
      }
      setFeedback({
        correct: !!json.correct,
        correctAnswer: Number(json.correctAnswer),
        scoreDelta: typeof json.scoreDelta === 'number' ? json.scoreDelta : (json.correct ? 100 : -50),
      })
      setScore(json.score)
      setQuestionsAnswered(json.questionsAnswered)
      setQuestionsCorrect(json.questionsCorrect)
      if (json.powerUps) {
        setChaos((c) => (c ? { ...c, ...json.powerUps } : c))
        absorbEffects(json.powerUps.effects)
      }
      if (json.droppedPowerUp) {
        const def = POWER_UPS[json.droppedPowerUp as PowerUpId]
        setToasts((prev) => [
          ...prev,
          { id: `drop-${Date.now()}`, text: `You found ${def.icon} ${def.name}!` },
        ])
      }
      // Auto-advance after a brief pause so the student sees the feedback color
      advanceTimer.current = setTimeout(() => {
        setSelected(null)
        setFeedback(null)
        setQuestionIndex(questionIndex + 1)
      }, 900)
    } catch (e) {
      // Say so on screen: a silent failure looked like a frozen question.
      console.error('Lobby answer failed:', e)
      setToasts((prev) => [...prev, { id: `ans-${Date.now()}`, text: 'That answer did not go through. Try again.' }])
      setSelected(null)
    } finally {
      setSubmitting(false)
    }
  }

  async function firePowerUp(powerUpId: PowerUpId) {
    if (firing || expired) return
    setFiring(true)
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/powerup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ powerUpId, questionIndex }),
      })
      const json = await res.json()
      if (json.powerUps) {
        setChaos((c) => (c ? { ...c, ...json.powerUps } : c))
        absorbEffects(json.powerUps.effects)
      }
      if (!res.ok || json.ok === false) {
        setToasts((prev) => [
          ...prev,
          { id: `err-${Date.now()}`, text: json.error || 'That did not land' },
        ])
        return
      }
      const def = POWER_UPS[powerUpId]
      const blurb =
        json.scope === 'team'
          ? `${def.icon} ${def.name} hit all ${json.targets} of them!`
          : json.scope === 'self'
            ? `${def.icon} ${def.name} ready`
            : `${def.icon} ${def.name} sent!`
      const extra = json.blocked ? ` (${json.blocked} blocked)` : json.reflected ? ' (reflected back!)' : ''
      setToasts((prev) => [...prev, { id: `use-${Date.now()}`, text: blurb + extra }])
    } catch {
      setToasts((prev) => [...prev, { id: `err-${Date.now()}`, text: 'That did not land' }])
    } finally {
      setFiring(false)
    }
  }

  // Toasts are transient; drop each one a few seconds after it appears.
  useEffect(() => {
    if (toasts.length === 0) return
    const t = setTimeout(() => setToasts((prev) => prev.slice(1)), 3200)
    return () => clearTimeout(t)
  }, [toasts])

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
    }
  }, [])

  if (authStatus === 'loading' || !state) {
    return (
      <div className="p-8 text-gray-600">
        <p>{error || 'Loading match…'}</p>
        {error && (
          <button onClick={() => router.push(`/teacher/lobby/${id}`)} className="mt-3 font-semibold text-indigo-700 underline">
            Back to lobby
          </button>
        )}
      </div>
    )
  }

  // Pre-game: lobby still OPEN
  if (state.status === 'OPEN') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-indigo-50 text-gray-900">
        <div className="rounded-lg bg-white p-8 shadow text-center max-w-md">
          <div className="text-5xl mb-3">⏳</div>
          <h1 className="text-2xl font-bold mb-2">Waiting for the host…</h1>
          <p className="text-gray-600 mb-4">
            The match hasn&apos;t started yet. Once the host hits &ldquo;Start match&rdquo;, the timer
            will begin and questions will appear here.
          </p>
          <button
            onClick={() => router.push(`/teacher/lobby/${id}`)}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
          >
            Back to lobby
          </button>
        </div>
      </div>
    )
  }

  const ffa = isFreeForAll(state)
  const standings = state.standings ?? []
  const totals = state.teamTotals ?? []

  // Post-game
  if (state.status === 'CLOSED' || expired) {
    const accuracy =
      questionsAnswered > 0 ? Math.round((questionsCorrect / questionsAnswered) * 100) : 0
    const mine = standings.find((p) => p.isMe)
    const headline = resultHeadline({ ffa, ranked: standings, teams: totals, myTeam: state.myProgress?.team })
    return (
      <div className="min-h-screen flex items-center justify-center bg-indigo-50 p-4 text-gray-900">
        <div className="rounded-lg bg-white p-8 shadow text-center w-full max-w-lg">
          <div className="text-5xl mb-3">🏁</div>
          <h1 className="text-2xl font-bold mb-1">{headline}</h1>
          {ffa && mine && (
            <p className="text-sm text-gray-500 mb-4">
              You finished <strong>#{mine.rank}</strong> of {standings.length}
            </p>
          )}
          {!ffa && state.myProgress?.team !== null && state.myProgress?.team !== undefined && (
            <p className="text-sm text-gray-500 mb-4">
              You played for <strong>{TEAM_COLORS[state.myProgress.team] ?? `Team ${state.myProgress.team + 1}`}</strong>
            </p>
          )}
          <div className="grid grid-cols-3 gap-3 my-4">
            <div className="rounded bg-indigo-50 p-3">
              <div className="text-2xl font-bold text-indigo-700">{score}</div>
              <div className="text-xs text-gray-600">Score</div>
            </div>
            <div className="rounded bg-emerald-50 p-3">
              <div className="text-2xl font-bold text-emerald-700">{questionsCorrect}</div>
              <div className="text-xs text-gray-600">Correct</div>
            </div>
            <div className="rounded bg-amber-50 p-3">
              <div className="text-2xl font-bold text-amber-700">{accuracy}%</div>
              <div className="text-xs text-gray-600">Accuracy</div>
            </div>
          </div>
          {standings.length > 0 && (
            <div className="my-4">
              <h2 className="mb-2 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                {ffa ? 'Final leaderboard' : 'Final scores'}
              </h2>
              <Standings ffa={ffa} standings={standings} teamTotals={totals} final />
            </div>
          )}
          <button
            onClick={() => router.push(`/teacher/lobby/${id}`)}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Back to lobby
          </button>
        </div>
      </div>
    )
  }

  // IN_PROGRESS — render the question
  // Chaos: an attack is "live" while its window is open, timed from when it
  // reached this screen (liveEffects), so polling delay cannot eat it.
  const frozen = live.some((e) => e.type === 'freeze' || e.type === 'chaos-storm')
  const eliminated =
    chaos?.fiftyFifty?.questionIndex === questionIndex ? chaos.fiftyFifty.eliminated : []

  const totalSec = remainingMs !== null ? Math.max(0, Math.ceil(remainingMs / 1000)) : 0
  const mm = Math.floor(totalSec / 60).toString().padStart(2, '0')
  const ss = (totalSec % 60).toString().padStart(2, '0')
  const timerColor =
    totalSec <= 30 ? 'text-rose-600' : totalSec <= 60 ? 'text-amber-600' : 'text-gray-900'

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-4 sm:p-6 text-gray-900">
      <ChaosToasts toasts={toasts} />
      {chaos && (
        <PowerUpBar
          inventory={chaos.inventory.map((i) => i.id)}
          scopes={chaos.inventory.map((i) => i.scope)}
          shield={chaos.shield}
          reflect={chaos.reflect}
          doubleNext={chaos.doubleNext}
          disabled={firing || expired || frozen}
          onUse={firePowerUp}
        />
      )}
      {/* The game area is the overlays' positioning box (as in 1v1). They used
          to sit on an unpositioned page and anchored to the top of the
          document, so a scrolled-down player saw little of a Blackout. Flip
          and shake move this box; the power-up bar and toasts are fixed. */}
      <div
        className={`relative max-w-2xl mx-auto transition-transform duration-500 motion-reduce:transition-none ${flipActive ? 'rotate-180' : ''} ${shakeActive ? 'chaos-shake' : ''}`}
      >
        {live.map((e) =>
          e.type === 'ink-splat' ? <InkSplatOverlay key={e.id} effect={e} now={chaosNow} /> :
          e.type === 'blackout' ? <DarkOverlay key={e.id} effect={e} now={chaosNow} /> :
          e.type === 'chaos-storm' ? <StormOverlay key={e.id} effect={e} now={chaosNow} /> :
          e.type === 'freeze' ? <FrostOverlay key={e.id} effect={e} now={chaosNow} /> :
          e.type === 'fog' ? <DarkOverlay key={e.id} effect={e} now={chaosNow} intensity={0.35} /> :
          e.type === 'time-warp' ? <TimeWarpOverlay key={e.id} effect={e} now={chaosNow} /> :
          null
        )}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Question <strong>{questionIndex + 1}</strong> · Score{' '}
            <strong className="text-indigo-700">{score}</strong> · Correct{' '}
            <strong>{questionsCorrect}</strong>
          </div>
          <div className={`text-2xl font-mono font-bold ${timerColor}`}>
            {mm}:{ss}
          </div>
        </div>

        {!currentQuestion ? (
          <div className="rounded-lg bg-white p-8 shadow text-center">
            <div className="text-3xl mb-2">🎉</div>
            <p className="text-gray-700">
              You&apos;ve answered every question in the bank. Keep this page open until the timer
              runs out.
            </p>
          </div>
        ) : (
          <div className="rounded-lg bg-white p-5 sm:p-7 shadow relative">
            {feedback && typeof feedback.scoreDelta === 'number' && (
              <div
                className={
                  'absolute top-3 right-3 rounded-full px-3 py-1 text-sm font-bold ' +
                  (feedback.scoreDelta >= 0
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700')
                }
              >
                {feedback.scoreDelta >= 0 ? `+${feedback.scoreDelta}` : feedback.scoreDelta}
              </div>
            )}
            <div
              className="text-lg sm:text-xl text-gray-900 mb-5"
              dangerouslySetInnerHTML={{
                __html: renderRichText(currentQuestion.question),
              }}
            />
            <div className="grid gap-2">
              {(displayOrder ?? currentQuestion.options.map((_, i) => i)).map((i) => {
                const opt = currentQuestion.options[i]
                const isSelected = selected === i
                const isCorrect = feedback && i === feedback.correctAnswer
                const isWrongPick = feedback && isSelected && !feedback.correct
                let btnClass = 'border-gray-300 bg-white hover:border-indigo-400'
                if (feedback) {
                  if (isCorrect) btnClass = 'border-emerald-500 bg-emerald-50'
                  else if (isWrongPick) btnClass = 'border-rose-500 bg-rose-50'
                  else btnClass = 'border-gray-200 bg-gray-50 opacity-70'
                } else if (isSelected) {
                  btnClass = 'border-indigo-500 bg-indigo-50'
                }
                // 50/50 struck this option out for this question only.
                const struck = eliminated.includes(i)
                if (struck && !feedback) btnClass = 'border-gray-200 bg-gray-100 opacity-40 line-through'
                return (
                  <button
                    key={i}
                    disabled={submitting || !!feedback || expired || frozen || struck}
                    onClick={() => submitAnswer(i)}
                    className={`w-full text-left rounded-lg border-2 px-4 py-3 transition-colors ${btnClass} disabled:cursor-not-allowed`}
                  >
                    <span
                      className="text-gray-900"
                      dangerouslySetInnerHTML={{
                        __html: renderRichText(opt),
                      }}
                    />
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {standings.length > 1 && (
          <div className="mt-4">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {ffa ? 'Leaderboard' : 'Standings'}
            </h2>
            <Standings ffa={ffa} standings={standings} teamTotals={totals} limit={5} />
          </div>
        )}

        <div className="mt-3 text-xs text-gray-500 text-center">
          Questions are continuously fed until the timer runs out.
          <span className="text-emerald-700 font-medium"> +100</span> for correct,
          <span className="text-rose-700 font-medium"> −50</span> for wrong, so don&apos;t guess.
        </div>
      </div>
    </div>
  )
}
