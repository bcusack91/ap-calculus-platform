'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, Send } from 'lucide-react'
import { AnswerTile, useAnswerHotkeys } from '@/components/competitive/arena/Arena'
import { CompetitiveRichText } from '@/components/competitive/CompetitiveRichText'
import { AUTO_SUBMIT_LEAD_SECONDS } from '@/lib/passage-submit'

interface SheetQuestion {
  question?: string
  prompt?: string
  options?: string[]
}

type Saved = { answers: (number | null)[]; flags: boolean[]; current: number }

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

/**
 * Passage mode answering, like the real exam: move between the passage's
 * questions in any order, change answers, mark questions to come back to,
 * then hand everything in once. Nothing is marked right or wrong until the
 * match is over. The sheet hands itself in just before the clock runs out.
 */
export function PassageAnswerSheet({
  matchId,
  questions,
  remainingSeconds,
  submitted,
  opponentName,
  onSubmitted,
}: {
  matchId: string
  questions: SheetQuestion[]
  /** Seconds left on the match clock, or null before the clock starts. */
  remainingSeconds: number | null
  /** The server already holds this player's sheet. */
  submitted: boolean
  opponentName: string
  onSubmitted: () => void
}) {
  const total = questions.length
  const storageKey = `passage-sheet:${matchId}`
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null))
  const [flags, setFlags] = useState<boolean[]>(() => Array(total).fill(false))
  const [current, setCurrent] = useState(0)
  const [confirming, setConfirming] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const restored = useRef(false)
  const answersRef = useRef(answers)
  answersRef.current = answers

  // A reload must not lose the sheet: it lives in this tab until it is handed in.
  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = sessionStorage.getItem(storageKey)
      if (!raw) return
      const saved = JSON.parse(raw) as Saved
      if (Array.isArray(saved.answers) && saved.answers.length === total) {
        setAnswers(saved.answers.map((a) => (typeof a === 'number' ? a : null)))
        if (Array.isArray(saved.flags) && saved.flags.length === total) setFlags(saved.flags.map(Boolean))
        if (Number.isInteger(saved.current) && saved.current >= 0 && saved.current < total) setCurrent(saved.current)
      }
    } catch {
      /* private window or blocked storage: the sheet still works for this visit */
    }
  }, [storageKey, total])

  useEffect(() => {
    if (!restored.current) return
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ answers, flags, current } satisfies Saved))
    } catch {
      /* ignore */
    }
  }, [answers, flags, current, storageKey])

  const done = submitted || sent
  const answered = answers.filter((a) => a !== null).length
  const blanks = total - answered

  const submit = useCallback(async () => {
    if (sending || sent) return
    setSending(true)
    setError('')
    try {
      const res = await fetch(`/api/competitive/match/${matchId}/submit-passage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: answersRef.current }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not hand in your answers.')
      setSent(true)
      setConfirming(false)
      try {
        sessionStorage.removeItem(storageKey)
      } catch {
        /* ignore */
      }
      onSubmitted()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not hand in your answers.')
    } finally {
      setSending(false)
    }
  }, [matchId, onSubmitted, sending, sent, storageKey])

  // Hand the sheet in a few seconds before the clock ends, so it always counts.
  const autoFired = useRef(false)
  useEffect(() => {
    if (done || autoFired.current || remainingSeconds === null) return
    if (remainingSeconds <= AUTO_SUBMIT_LEAD_SECONDS) {
      autoFired.current = true
      void submit()
    }
  }, [remainingSeconds, done, submit])

  const pick = useCallback(
    (optionIndex: number) => {
      if (done || sending) return
      setAnswers((prev) => prev.map((a, i) => (i === current ? (a === optionIndex ? null : optionIndex) : a)))
    },
    [current, done, sending],
  )
  useAnswerHotkeys(!done && !confirming, questions[current]?.options?.length ?? 4, pick)

  if (done) {
    return (
      <div data-qa="passage-submitted" className="rounded-3xl border border-card-border bg-card p-8 text-center shadow-sm sm:p-12">
        <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-green-600 dark:text-green-400" aria-hidden="true" />
        <h2 className="mb-1 text-2xl font-bold text-foreground">Answers handed in</h2>
        <p className="text-muted-foreground">
          Waiting for {opponentName} to hand in, or for the clock to run out. Results and explanations appear as soon as the match ends.
        </p>
      </div>
    )
  }

  const q = questions[current]
  const stem = q?.prompt || q?.question || ''

  return (
    <div data-qa="passage-sheet" className="rounded-3xl border border-card-border bg-card p-5 shadow-sm sm:p-6">
      {/* Navigator: every question, in any order */}
      <nav aria-label="Questions" className="mb-4 flex flex-wrap items-center gap-2">
        {questions.map((_, i) => {
          const isCurrent = i === current
          const has = answers[i] !== null
          return (
            <button
              key={i}
              type="button"
              data-qa={`sheet-nav-${i + 1}`}
              aria-label={`Question ${i + 1}, ${has ? 'answered' : 'not answered'}${flags[i] ? ', marked for review' : ''}`}
              aria-current={isCurrent ? 'true' : undefined}
              onClick={() => setCurrent(i)}
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl border-2 text-sm font-bold transition-colors ${
                isCurrent ? 'border-accent ring-2 ring-accent/30' : 'border-card-border hover:border-accent-muted'
              } ${has ? 'bg-accent text-white' : 'bg-card text-foreground'}`}
            >
              {i + 1}
              {flags[i] && <Flag className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 fill-amber-400 text-amber-600" aria-hidden="true" />}
            </button>
          )
        })}
        <span className="ml-auto text-xs font-medium text-muted-foreground" aria-live="polite">
          {answered} of {total} answered
        </span>
      </nav>

      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Question {current + 1} of {total}</p>
        <button
          type="button"
          onClick={() => setFlags((prev) => prev.map((f, i) => (i === current ? !f : f)))}
          aria-pressed={flags[current]}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            flags[current]
              ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
              : 'border-card-border text-muted-foreground hover:border-accent-muted'
          }`}
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" /> {flags[current] ? 'Marked for review' : 'Mark for review'}
        </button>
      </div>

      <div data-qa="question-stem" className="overflow-x-auto text-lg font-semibold leading-relaxed text-foreground">
        <CompetitiveRichText text={stem} inline={false} />
      </div>

      <div className="mt-5 grid gap-3" role="radiogroup" aria-label={`Answers to question ${current + 1}`}>
        {(q?.options ?? []).map((option, i) => (
          <AnswerTile key={`${current}-${i}`} index={i} letter={LETTERS[i] ?? String(i + 1)} state={answers[current] === i ? 'selected' : 'idle'} disabled={sending} onClick={() => pick(i)}>
            <CompetitiveRichText text={option} inline />
          </AnswerTile>
        ))}
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {error}
        </div>
      )}

      {confirming ? (
        <div data-qa="sheet-confirm" className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-900/20">
          <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
            {blanks > 0
              ? `${blanks} question${blanks === 1 ? ' is' : 's are'} blank. A blank counts as wrong.`
              : 'All questions are answered.'}{' '}
            You cannot change your answers after you hand them in.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={() => setConfirming(false)} disabled={sending} className="rounded-xl border border-card-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-accent-muted">
              Keep working
            </button>
            <button type="button" data-qa="sheet-submit-confirm" onClick={() => void submit()} disabled={sending} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-5 py-2 text-sm font-semibold text-white shadow disabled:opacity-60">
              <Send className="h-4 w-4" aria-hidden="true" /> {sending ? 'Handing in…' : 'Hand in answers'}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button type="button" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="inline-flex items-center gap-1.5 rounded-xl border border-card-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-accent-muted disabled:opacity-40">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
            </button>
            <button type="button" data-qa="sheet-next" onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))} disabled={current === total - 1} className="inline-flex items-center gap-1.5 rounded-xl border border-card-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-accent-muted disabled:opacity-40">
              Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <button type="button" data-qa="sheet-submit" onClick={() => setConfirming(true)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-5 py-2 text-sm font-semibold text-white shadow">
            <Send className="h-4 w-4" aria-hidden="true" /> Hand in answers
          </button>
        </div>
      )}
    </div>
  )
}
