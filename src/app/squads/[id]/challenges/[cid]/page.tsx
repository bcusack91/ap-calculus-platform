'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { ArrowLeft, ArrowRight, Check, Clock, Flame, Lightbulb, Swords, Trophy, X } from 'lucide-react'
import 'katex/dist/katex.min.css'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import { AnswerTile, MatchClock, QuestionCard, answerGridClass, useAnswerHotkeys, type AnswerState } from '@/components/competitive/arena/Arena'
import { MatchFigure, prefetchMatchFigures } from '@/components/competitive/MatchFigure'
import { isNameChangeResponse } from '@/components/NameChangeGate'
import { SquadAvatar } from '@/components/squads/squad-ui'
import { useActivitySurface } from '@/hooks/useActivitySurface'
import type { SquadChallengeView } from '@/lib/squad-challenges/types'

/**
 * A squad challenge (plan E5, W19): the poster's score is the bar to beat,
 * every member plays the same questions once, and the board ranks everyone.
 * Members only (the API 404s for anyone else). UNRATED.
 */

interface Question {
  question?: string
  prompt?: string
  options?: string[]
  answerIndex?: number
  correctAnswer?: number
  explanation?: string
  figureRef?: string
}

type Answer = { questionIndex: number; answerIndex: number; timeMs: number }

function RichText({ html, className, as = 'div' }: { html: string; className?: string; as?: 'div' | 'span' }) {
  // React 19: keep the __html object stable so the DOM is not rewritten on every render.
  const inner = useMemo(() => ({ __html: renderRichText(html) }), [html])
  return as === 'span' ? <span className={className} dangerouslySetInnerHTML={inner} /> : <div className={className} dangerouslySetInnerHTML={inner} />
}

function seconds(ms: number | null | undefined): string {
  return ms == null ? '' : `${(ms / 1000).toFixed(1)} s`
}

const card = 'rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800'

export default function SquadChallengePage() {
  const { id: squadId, cid } = useParams<{ id: string; cid: string }>()
  const { status: sessionStatus } = useSession()
  const [view, setView] = useState<SquadChallengeView | null>(null)
  const [missing, setMissing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [starting, setStarting] = useState(false)
  const [lastResult, setLastResult] = useState<{ score: number; total: number; opened: boolean } | null>(null)

  // Play state
  const [phase, setPhase] = useState<'view' | 'playing' | 'submitting'>('view')
  const [questions, setQuestions] = useState<Question[]>([])
  const [timeLimit, setTimeLimit] = useState(0)
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [awaitingNext, setAwaitingNext] = useState(false)
  const [liveScore, setLiveScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const answersRef = useRef<Answer[]>([])
  const startRef = useRef(0)
  const questionStartRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const submittedRef = useRef(false)

  useEffect(() => {
    preloadKatex()
  }, [])

  // Squad-challenge time is competitive practice for the active-time tracker.
  useActivitySurface(phase === 'playing' ? { surface: 'COMPETITIVE' } : null)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/squads/${squadId}/challenges/${cid}`, { cache: 'no-store' })
      if (res.ok) {
        const d = (await res.json()) as { challenge: SquadChallengeView }
        setView(d.challenge)
        return
      }
    } catch {
      /* fall through */
    }
    setMissing(true)
  }, [squadId, cid])

  useEffect(() => {
    if (sessionStatus === 'authenticated') void load()
  }, [sessionStatus, load])

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current)
    },
    [],
  )

  const submit = useCallback(async () => {
    if (submittedRef.current) return
    submittedRef.current = true
    if (timerRef.current) clearInterval(timerRef.current)
    setPhase('submitting')
    try {
      const res = await fetch(`/api/squads/${squadId}/challenges/${cid}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: answersRef.current, totalTime: Date.now() - startRef.current }),
      })
      if (await isNameChangeResponse(res)) {
        setError('Choose a new display name, then try again.')
      } else {
        const d = await res.json().catch(() => ({}))
        if (res.ok) setLastResult({ score: d.score, total: d.total, opened: !!d.opened })
        else setError(d.error || 'Could not save your answers.')
      }
    } catch {
      setError('Could not save your answers. Check your connection.')
    }
    await load()
    setPhase('view')
  }, [squadId, cid, load])

  const start = useCallback(async () => {
    if (starting) return
    setStarting(true)
    setError(null)
    try {
      const res = await fetch(`/api/squads/${squadId}/challenges/${cid}/start`, { method: 'POST' })
      if (await isNameChangeResponse(res)) {
        setError('Choose a new display name before playing.')
        return
      }
      const d = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(d.error || 'Could not start the challenge.')
        await load()
        return
      }
      const qs = (Array.isArray(d.questions) ? d.questions : []) as Question[]
      prefetchMatchFigures(qs)
      const limit = Number(d.timeLimit) || 300
      const remaining = Math.max(0, Number(d.remaining ?? limit))
      setQuestions(qs)
      setTimeLimit(limit)
      setCurrent(0)
      setSelected(null)
      setShowFeedback(false)
      setAwaitingNext(false)
      setLiveScore(0)
      setStreak(0)
      answersRef.current = []
      submittedRef.current = false
      // A resumed play keeps the server's clock.
      startRef.current = Date.now() - (limit - remaining) * 1000
      questionStartRef.current = Date.now()
      setTimeRemaining(remaining)
      setPhase('playing')
      timerRef.current = setInterval(() => {
        const left = Math.max(0, limit - Math.floor((Date.now() - startRef.current) / 1000))
        setTimeRemaining(left)
        if (left <= 0) void submit()
      }, 250)
    } catch {
      setError('Could not start the challenge.')
    } finally {
      setStarting(false)
    }
  }, [starting, squadId, cid, load, submit])

  const advance = useCallback(() => {
    setShowFeedback(false)
    setAwaitingNext(false)
    setSelected(null)
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1)
      questionStartRef.current = Date.now()
    } else {
      void submit()
    }
  }, [current, questions.length, submit])

  const answer = useCallback(
    (idx: number) => {
      if (selected !== null || phase !== 'playing') return
      const q = questions[current]
      if (!q) return
      setSelected(idx)
      const correct = idx === (q.answerIndex ?? q.correctAnswer ?? -1)
      if (correct) setLiveScore((s) => s + 1)
      setStreak((s) => (correct ? s + 1 : 0))
      answersRef.current = [...answersRef.current, { questionIndex: current, answerIndex: idx, timeMs: Date.now() - questionStartRef.current }]
      setShowFeedback(true)
      if (!correct && q.explanation) {
        setAwaitingNext(true)
        return
      }
      setTimeout(advance, 800)
    },
    [selected, phase, questions, current, advance],
  )

  const optionCount = phase === 'playing' ? questions[current]?.options?.length ?? 0 : 0
  useAnswerHotkeys(phase === 'playing' && selected === null, optionCount, answer)

  if (sessionStatus === 'unauthenticated') {
    return (
      <div className="container max-w-xl py-16 text-center">
        <p className="mb-6 text-gray-700 dark:text-gray-300">Sign in to play your squad&apos;s challenge.</p>
        <Link
          href={`/auth/signin?callbackUrl=${encodeURIComponent(`/squads/${squadId}/challenges/${cid}`)}`}
          className="inline-block rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover"
        >
          Sign in
        </Link>
      </div>
    )
  }

  if (missing) {
    return (
      <div className="container max-w-xl py-16 text-center">
        <p className="mb-6 text-gray-700 dark:text-gray-300">This challenge doesn&apos;t exist, or you&apos;re not in this squad.</p>
        <Link href="/squads" className="font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
          Back to your squads
        </Link>
      </div>
    )
  }

  // === PLAYING ===
  if (phase === 'playing' && questions[current]) {
    const q = questions[current]
    const correctIdx = q.answerIndex ?? q.correctAnswer ?? -1
    const progress = (current / questions.length) * 100
    return (
      <div className="min-h-screen bg-gray-50 px-3 pb-8 dark:bg-gray-950 sm:px-4">
        <div className="mx-auto max-w-2xl">
          <div className="sticky top-16 z-20 -mx-3 mb-4 px-3 pt-2 sm:mx-0 sm:px-0">
            <div className="rounded-2xl border border-card-border bg-card/95 p-3 shadow-sm backdrop-blur sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground">{view?.subject ?? 'Squad challenge'}</p>
                  <p className="text-xs font-semibold text-muted-foreground">
                    Squad challenge · Q{current + 1}/{questions.length}
                    {view?.bar && !view.isPoster ? ` · ${view.bar.score} to beat` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {streak >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-sm font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                      <Flame className="h-3.5 w-3.5" aria-hidden /> {streak}
                    </span>
                  )}
                  <span className="text-right">
                    <span className="block text-2xl font-black tabular-nums text-accent">{liveScore}</span>
                    <span className="block text-[11px] font-semibold text-muted-foreground">correct</span>
                  </span>
                  <MatchClock remaining={timeRemaining} total={timeLimit} />
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div className="h-full rounded-full bg-brand-gradient transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          <QuestionCard questionIndex={current} counter={`Question ${current + 1} of ${questions.length}`}>
            <MatchFigure figureRef={q.figureRef} />
            <RichText
              html={q.question || q.prompt || ''}
              className="overflow-x-auto text-lg font-semibold leading-relaxed text-foreground sm:text-xl"
            />
            <div className={`mt-5 grid gap-2.5 sm:gap-3 ${answerGridClass(q.options)}`}>
              {q.options?.map((opt, i) => {
                const state: AnswerState =
                  showFeedback && i === correctIdx ? 'correct' : showFeedback && selected === i ? 'incorrect' : selected === i ? 'selected' : 'idle'
                return (
                  <AnswerTile key={i} index={i} letter={String.fromCharCode(65 + i)} state={state} onClick={() => answer(i)} disabled={selected !== null}>
                    <RichText as="span" html={opt} />
                  </AnswerTile>
                )
              })}
            </div>
            {awaitingNext && q.explanation && (
              <div className="mt-5 rounded-2xl bg-accent-subtle p-4 ring-1 ring-accent-light">
                <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <Lightbulb className="h-4 w-4" aria-hidden /> Explanation
                </p>
                <RichText html={q.explanation} className="overflow-x-auto text-sm leading-relaxed text-foreground" />
                <button
                  onClick={advance}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-2.5 font-semibold text-white hover:from-accent-hover hover:to-accent-secondary-hover"
                >
                  {current + 1 < questions.length ? 'Next question' : 'Finish and submit'}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            )}
          </QuestionCard>
        </div>
      </div>
    )
  }

  if (phase === 'submitting' || !view) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-accent" />
          {phase === 'submitting' && <p className="text-muted-foreground">Saving your answers...</p>}
        </div>
      </div>
    )
  }

  // === VIEW: lobby, board, review ===
  const you = view.board.find((r) => r.isYou)
  const pendingPoster = view.phase === 'pending' && view.isPoster
  const resultLine = (() => {
    if (!you || you.status !== 'finished' || you.score == null) return null
    if (view.isPoster) {
      return lastResult?.opened
        ? `You scored ${you.score}/${view.questionCount}. Your squad has been told: now they try to beat it.`
        : `You set the bar: ${you.score}/${view.questionCount}.`
    }
    if (!view.bar) return `You scored ${you.score}/${view.questionCount}.`
    return you.beatBar
      ? `You beat ${view.bar.name}: ${you.score} to ${view.bar.score}!`
      : `You scored ${you.score}/${view.questionCount}. ${view.bar.name} set the bar at ${view.bar.score}.`
  })()

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container max-w-3xl py-8 sm:py-12">
        <Link
          href={`/squads/${squadId}`}
          className="mb-4 inline-flex items-center gap-1 text-sm text-gray-600 hover:text-accent dark:text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> {view.squadName}
        </Link>

        <div className="mb-6">
          <p className="flex items-center gap-1.5 text-sm font-medium text-accent dark:text-accent-muted">
            <Swords className="h-4 w-4" aria-hidden /> Squad challenge
          </p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{view.subject}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-gray-600 dark:text-gray-400">
            <span>{view.isPoster ? 'Posted by you' : `Posted by ${view.posterName}`}</span>
            <span>{view.questionCount} questions</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {Math.max(1, Math.round(view.timeLimit / 60))} min
            </span>
            <span>
              {view.phase === 'closed' ? 'Closed' : `Open until ${new Date(view.expiresAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}`}
            </span>
          </p>
        </div>

        {error && (
          <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300">
            {error}
          </p>
        )}

        {resultLine && (
          <p role="status" className="mb-4 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-subtle p-3 text-sm font-medium text-gray-900 dark:text-gray-100">
            <Trophy className="h-4 w-4 shrink-0 text-accent" aria-hidden /> {resultLine}
          </p>
        )}

        {/* Bar to beat + play */}
        <section className={`${card} mb-6`} aria-labelledby="bar-title">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 id="bar-title" className="text-sm font-medium text-gray-600 dark:text-gray-400">Score to beat</h2>
              {view.bar ? (
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {view.bar.score}/{view.questionCount}
                  <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                    {view.bar.name}
                    {view.bar.timeMs != null ? ` · ${seconds(view.bar.timeMs)}` : ''}
                  </span>
                </p>
              ) : (
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {pendingPoster ? 'Play your round first. Your score becomes the bar for your squad.' : 'Not set yet.'}
                </p>
              )}
            </div>
            {view.canPlay ? (
              <button
                onClick={start}
                disabled={starting}
                className="rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-3 font-bold text-white shadow-md hover:from-accent-hover hover:to-accent-secondary-hover disabled:opacity-60"
              >
                {starting ? 'Loading...' : view.yourStatus === 'playing' ? 'Resume my round' : pendingPoster ? 'Play my round' : 'Play'}
              </button>
            ) : view.yourStatus !== 'finished' && view.cantPlayReason ? (
              <p className="text-sm text-gray-600 dark:text-gray-400">{view.cantPlayReason}</p>
            ) : null}
          </div>
          {view.canPlay && (
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              One try. The clock starts when you press Play and keeps running if you leave. Practice only: your rating does not change.
            </p>
          )}
        </section>

        {/* Board */}
        <section className={`${card} mb-6`} aria-labelledby="cboard-title">
          <h2 id="cboard-title" className="mb-1 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
            <Trophy className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden /> Board
          </h2>
          <p className="mb-3 text-xs text-gray-500 dark:text-gray-400">
            Highest score first; on a tie, the faster time. {view.played} of {view.memberCount} members have played.
          </p>
          {view.board.length === 0 ? (
            <p className="text-sm text-gray-600 dark:text-gray-400">Nobody has played yet.</p>
          ) : (
            <ol className="divide-y divide-gray-100 dark:divide-gray-700">
              {view.board.map((r, i) => (
                <li key={`${r.name}-${i}`} className={`flex items-center gap-3 py-3 ${r.isYou ? 'font-semibold' : ''}`}>
                  <span className="w-6 text-center text-sm font-semibold text-gray-500 dark:text-gray-400">{r.rank ?? '-'}</span>
                  <SquadAvatar name={r.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-gray-900 dark:text-white">
                      {r.name}
                      {r.isPoster && (
                        <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                          Set the bar
                        </span>
                      )}
                      {r.beatBar && (
                        <span className="ml-2 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                          Beat it
                        </span>
                      )}
                    </p>
                    <p className="text-xs font-normal text-gray-500 dark:text-gray-400">
                      {r.status === 'finished' ? seconds(r.timeMs) : r.status === 'playing' ? 'Playing now' : 'Ran out of time'}
                    </p>
                  </div>
                  <span className="text-lg font-bold tabular-nums text-gray-900 dark:text-white">
                    {r.status === 'finished' && r.score != null ? `${r.score}/${view.questionCount}` : ''}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* Review (only after you finished) */}
        {view.review && (
          <section className={`${card} mb-6`} aria-labelledby="review-title">
            <h2 id="review-title" className="mb-3 font-semibold text-gray-900 dark:text-white">Your answers</h2>
            <ol className="space-y-4">
              {view.review.map((item, i) => (
                <li key={i} className="border-b border-gray-100 pb-4 last:border-0 dark:border-gray-700">
                  <div className="mb-2 flex items-start gap-2">
                    {item.correct ? (
                      <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" aria-label="Correct" />
                    ) : (
                      <X className="mt-1 h-4 w-4 shrink-0 text-red-600" aria-label={item.yourIndex == null ? 'Not answered' : 'Incorrect'} />
                    )}
                    <div className="min-w-0 flex-1">
                      <MatchFigure figureRef={item.figureRef} size="sm" className="mb-2" />
                      <RichText html={item.question} className="overflow-x-auto text-sm font-medium text-gray-900 dark:text-white" />
                    </div>
                  </div>
                  <ul className="ml-6 space-y-1 text-sm">
                    {item.options.map((opt, j) => (
                      <li
                        key={j}
                        className={
                          j === item.correctIndex
                            ? 'text-green-700 dark:text-green-400'
                            : j === item.yourIndex
                              ? 'text-red-700 line-through dark:text-red-400'
                              : 'text-gray-600 dark:text-gray-400'
                        }
                      >
                        {String.fromCharCode(65 + j)}. <RichText as="span" html={opt} />
                      </li>
                    ))}
                  </ul>
                  {!item.correct && item.explanation && (
                    <RichText html={item.explanation} className="ml-6 mt-2 overflow-x-auto text-xs leading-relaxed text-gray-600 dark:text-gray-400" />
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  )
}
