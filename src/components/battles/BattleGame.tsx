'use client'

/**
 * A student's run through a battle's question set, reusing the async
 * challenge arena (QuestionCard, AnswerTile, MatchClock). Answers are checked
 * by the server one at a time (/api/battles/[id]/attempt/answer), so the set's
 * answers never sit in the browser before the student answers.
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Lightbulb, Loader2 } from 'lucide-react'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import { AnswerTile, MatchClock, QuestionCard, answerGridClass, useAnswerHotkeys, type AnswerState } from '@/components/competitive/arena/Arena'
import { MatchFigure, prefetchMatchFigures } from '@/components/competitive/MatchFigure'
import 'katex/dist/katex.min.css'

export interface GameQuestion {
  index: number
  question: string
  options: string[]
  difficulty?: string
  figureRef?: string
}

export interface GameAttempt {
  attemptId: string
  questions: GameQuestion[]
  answers: { q: number; a: number; c: boolean }[]
  score: number
  deadline: string
  completed: boolean
}

/** Stable {__html} objects so React 19 does not rewrite the DOM each render. */
const Rich = memo(function Rich({ text, className, as = 'div' }: { text: string; className?: string; as?: 'div' | 'span' }) {
  const html = useMemo(() => ({ __html: renderRichText(text) }), [text])
  return as === 'span' ? <span className={className} dangerouslySetInnerHTML={html} /> : <div className={className} dangerouslySetInnerHTML={html} />
})

export default function BattleGame({
  battleId,
  attempt,
  title,
  onDone,
}: {
  battleId: string
  attempt: GameAttempt
  title: string
  onDone: (result: { score: number; answered: number; total: number }) => void
}) {
  const total = attempt.questions.length
  const answeredSet = useMemo(() => new Set(attempt.answers.map((a) => a.q)), [attempt.answers])
  const firstOpen = attempt.questions.findIndex((q) => !answeredSet.has(q.index))
  const [current, setCurrent] = useState(firstOpen === -1 ? total : firstOpen)
  const [score, setScore] = useState(attempt.score)
  const [answered, setAnswered] = useState(attempt.answers.length)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswer: number; explanation: string | null } | null>(null)
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.round((new Date(attempt.deadline).getTime() - Date.now()) / 1000)))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const totalSecondsRef = useRef(Math.max(1, Math.round((new Date(attempt.deadline).getTime() - Date.now()) / 1000)))
  const finishedRef = useRef(false)

  useEffect(() => {
    preloadKatex()
    prefetchMatchFigures(attempt.questions)
  }, [attempt.questions])

  const finish = useCallback(async (finalScore: number, finalAnswered: number) => {
    if (finishedRef.current) return
    finishedRef.current = true
    try {
      await fetch(`/api/battles/${battleId}/attempt/finish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attemptId: attempt.attemptId }),
      })
    } catch {
      // The attempt still counts: answers are saved as they are given.
    }
    onDone({ score: finalScore, answered: finalAnswered, total })
  }, [battleId, attempt.attemptId, onDone, total])

  // Countdown: time up submits what was answered.
  const scoreRef = useRef(score)
  const answeredRef = useRef(answered)
  useEffect(() => { scoreRef.current = score }, [score])
  useEffect(() => { answeredRef.current = answered }, [answered])
  useEffect(() => {
    const t = setInterval(() => {
      const left = Math.max(0, Math.round((new Date(attempt.deadline).getTime() - Date.now()) / 1000))
      setRemaining(left)
      if (left <= 0) {
        clearInterval(t)
        void finish(scoreRef.current, answeredRef.current)
      }
    }, 500)
    return () => clearInterval(t)
  }, [attempt.deadline, finish])

  useEffect(() => {
    if (current >= total) void finish(score, answered)
  }, [current, total, score, answered, finish])

  const advance = useCallback(() => {
    setFeedback(null)
    setSelected(null)
    setCurrent((c) => {
      let n = c + 1
      while (n < total && answeredSet.has(attempt.questions[n].index)) n++
      return n
    })
  }, [answeredSet, attempt.questions, total])

  const pick = useCallback(async (i: number) => {
    if (selected !== null || busy || current >= total) return
    setSelected(i)
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`/api/battles/${battleId}/attempt/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attemptId: attempt.attemptId, questionIndex: attempt.questions[current].index, answerIndex: i }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (j.code === 'TIME_UP' || j.code === 'FINISHED') return void finish(scoreRef.current, answeredRef.current)
        setError(j.error ?? 'Could not save that answer. Try again.')
        setSelected(null)
        return
      }
      setScore(j.score)
      setAnswered(j.answered)
      setFeedback({ correct: j.correct, correctAnswer: j.correctAnswer, explanation: j.explanation })
      if (j.correct || !j.explanation) setTimeout(advance, 800)
    } catch {
      setError('Could not save that answer. Check your connection and try again.')
      setSelected(null)
    } finally {
      setBusy(false)
    }
  }, [selected, busy, current, total, battleId, attempt.attemptId, attempt.questions, advance, finish])

  const q = current < total ? attempt.questions[current] : null
  useAnswerHotkeys(!!q && selected === null && !busy, q?.options.length ?? 0, pick)

  if (!q) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" aria-label="Saving your score" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="sticky top-16 z-20 mb-4 pt-2">
        <div className="rounded-2xl border border-card-border bg-card/95 p-3 shadow-sm backdrop-blur sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-foreground">{title}</p>
              <p className="text-xs font-semibold text-muted-foreground">Class battle · Q{current + 1}/{total}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-right">
                <span className="block text-2xl font-black tabular-nums text-accent">{score}</span>
                <span className="block text-[11px] font-semibold text-muted-foreground">correct</span>
              </span>
              <MatchClock remaining={remaining} total={totalSecondsRef.current} />
            </div>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div className="h-full rounded-full bg-brand-gradient transition-all duration-300" style={{ width: `${(answered / total) * 100}%` }} />
          </div>
        </div>
      </div>

      <QuestionCard questionIndex={current} difficulty={q.difficulty} counter={`Question ${current + 1} of ${total}`}>
        <MatchFigure figureRef={q.figureRef} />
        <Rich text={q.question} className="overflow-x-auto text-lg font-semibold leading-relaxed text-foreground sm:text-xl" />
        <div className={`mt-5 grid gap-2.5 sm:gap-3 ${answerGridClass(q.options)}`}>
          {q.options.map((opt, i) => {
            const state: AnswerState = feedback
              ? i === feedback.correctAnswer
                ? 'correct'
                : i === selected
                  ? 'incorrect'
                  : 'idle'
              : i === selected
                ? 'selected'
                : 'idle'
            return (
              <AnswerTile key={i} index={i} letter={String.fromCharCode(65 + i)} state={state} disabled={selected !== null} onClick={() => void pick(i)}>
                <Rich as="span" text={opt} />
              </AnswerTile>
            )
          })}
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-400">{error}</p>}
        {feedback && !feedback.correct && feedback.explanation && (
          <div className="mt-5 rounded-2xl bg-accent-subtle p-4 ring-1 ring-accent-light">
            <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              <Lightbulb className="h-4 w-4" aria-hidden /> Explanation
            </p>
            <Rich text={feedback.explanation} className="overflow-x-auto text-sm leading-relaxed text-foreground" />
            <button onClick={advance} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover">
              {current + 1 < total ? 'Next question' : 'Finish'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </QuestionCard>
    </div>
  )
}
