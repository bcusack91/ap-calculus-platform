'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import type { PartFrq } from '@/data/ap-physics-2-frq/part-frqs/types'
import { RichTextBlock } from '@/components/MCATDiagnosticVisuals'
import { PartBlocks, PartFigure } from '@/components/PartBlocks'
import StudyPlanNextUp from '@/components/StudyPlanNextUp'

const TYPE_LABEL: Record<PartFrq['type'], string> = {
  mr: 'Mathematical Routines',
  tbr: 'Translation Between Representations',
  lab: 'Experimental Design and Analysis',
  qqt: 'Qualitative/Quantitative Translation',
}

/**
 * The end-of-lesson free-response question. Three steps, the way a student
 * practices one for the exam: work every part on paper, open the scoring
 * guidelines and tick each point the paper earns, then save the score. A
 * saved question reopens as a review with its ticks and sample responses.
 */
export default function PartFrqRunner({
  topicSlug,
  topicTitle,
  topicHref,
  frq,
  repeat,
  initialTicks,
}: {
  topicSlug: string
  topicTitle: string
  topicHref: string
  frq: PartFrq
  /** This is the second question, shown on a repeat of the lesson. */
  repeat: boolean
  /** A scored sitting: opens straight on the review. */
  initialTicks: boolean[][] | null
}) {
  const [phase, setPhase] = useState<'work' | 'score' | 'saved'>(initialTicks ? 'saved' : 'work')
  const [ticks, setTicks] = useState<boolean[][]>(() => initialTicks ?? frq.parts.map((p) => p.rubric.map(() => false)))
  const [justSaved, setJustSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const startedAt = useRef(Date.now())
  const workedMs = useRef(0)
  const total = frq.parts.reduce((n, p) => n + p.rubric.length, 0)
  const earned = ticks.reduce((n, row) => n + row.filter(Boolean).length, 0)

  const openGuidelines = () => {
    workedMs.current = Date.now() - startedAt.current
    setPhase('score')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async () => {
    if (saving) return
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/part-frq/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, frqId: frq.id, earned: ticks.flat(), durationMs: workedMs.current }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.ticks) throw new Error(data?.error || 'Could not save your score')
      setTicks(data.ticks)
      setJustSaved(true)
      setPhase('saved')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save your score. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <Link href={topicHref} className="inline-flex items-center gap-1 text-sm text-gray-600 hover:underline dark:text-gray-300">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {topicTitle}
      </Link>
      <div className="mt-2 mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">
            {repeat ? 'Free-response question 2' : 'Free-response question'} · {TYPE_LABEL[frq.type]} · {total} points
          </p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{frq.title}</h1>
        </div>
        {phase !== 'work' && (
          <p className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-lg font-bold text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white" role="status">
            {phase === 'saved' && <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" aria-hidden />}
            {earned} of {total} points
          </p>
        )}
      </div>
      <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
        {phase === 'work'
          ? `Work it like the exam: on paper, every part, showing your work. Aim for about ${frq.minutes} minutes. A calculator and the equation sheet are allowed. When you finish, open the scoring guidelines.`
          : phase === 'score'
            ? 'Score your paper the way a reader would: tick a line only if your work clearly shows it. Each line is one point. Then save your score.'
            : justSaved
              ? 'Saved. Compare each sample response with your own work, especially on the lines you did not earn.'
              : 'You finished this question. Your score, the scoring guidelines and the sample responses stay here.'}
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-label="Scenario">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto dark:border-gray-700 dark:bg-gray-800">
            <PartBlocks blocks={frq.blocks} />
          </div>
        </section>

        <section aria-label="Parts" className="space-y-5">
          {frq.parts.map((part, pi) => {
            const got = ticks[pi].filter(Boolean).length
            return (
              <div key={pi} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="flex gap-2 text-gray-900 dark:text-white">
                  <span className="font-bold">{part.label}</span>
                  <RichTextBlock text={part.prompt} className="min-w-0 flex-1" />
                </div>
                {part.figure && (
                  <div className="mt-3">
                    <PartFigure figure={part.figure} />
                  </div>
                )}
                {phase !== 'work' && (
                  <>
                    <fieldset className="mt-4 rounded-xl border border-accent-light bg-accent-subtle p-3 dark:border-accent/40 dark:bg-accent-light/10">
                      <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">
                        Scoring guidelines · {got} of {part.rubric.length} {part.rubric.length === 1 ? 'point' : 'points'}
                      </legend>
                      <ul className="space-y-2">
                        {part.rubric.map((line, li) => (
                          <li key={li}>
                            <label className="flex items-start gap-2 text-sm text-gray-800 dark:text-gray-200">
                              <input
                                type="checkbox"
                                className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                                checked={ticks[pi][li]}
                                disabled={phase === 'saved'}
                                onChange={(e) => setTicks((t) => t.map((row, i) => (i === pi ? row.map((v, j) => (j === li ? e.target.checked : v)) : row)))}
                              />
                              <RichTextBlock text={line.description} className="min-w-0 flex-1" />
                            </label>
                          </li>
                        ))}
                      </ul>
                    </fieldset>
                    <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900/40">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Sample response</p>
                      <RichTextBlock text={part.sampleAnswer} className="prose prose-sm max-w-none text-gray-800 dark:prose-invert dark:text-gray-200" />
                      {part.sampleFigure && (
                        <div className="mt-3">
                          <PartFigure figure={part.sampleFigure} />
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}

          {phase === 'work' && (
            <button onClick={openGuidelines} className="rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover">
              I finished: show the scoring guidelines
            </button>
          )}
          {phase === 'score' && (
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={save} disabled={saving} className="rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover disabled:opacity-50">
                {saving ? 'Saving…' : `Save my score: ${earned} of ${total}`}
              </button>
              {error && <p className="text-sm text-red-700 dark:text-red-400" role="alert">{error}</p>}
            </div>
          )}
          {phase === 'saved' && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <StudyPlanNextUp
                topicSlug={topicSlug}
                completion="quiz"
                quizPassed
                fallback={({ hasPrimary }) => (
                  <Link
                    href={topicHref}
                    className={
                      hasPrimary
                        ? 'inline-block rounded-xl border-2 border-accent-light px-6 py-3 font-semibold text-accent-hover hover:bg-accent-subtle dark:border-accent-hover dark:text-accent-muted'
                        : 'inline-block rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover'
                    }
                  >
                    Back to the lesson
                  </Link>
                )}
              />
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
