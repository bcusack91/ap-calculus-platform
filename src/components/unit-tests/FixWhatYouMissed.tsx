'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, BookOpen, Check, Layers, RefreshCw, TriangleAlert, X } from 'lucide-react'
import QuestionFigure from '@/components/QuestionFigure'
import { RichText } from '@/components/unit-tests/RichText'
import { stemKey, type PracticeQuestion, type ReviewLesson, type ReviewTopicPlan, type TopicRecap } from '@/lib/unit-tests/review'

export type LoadedRecap = Omit<TopicRecap, 'lessons'> & { lessons: ReviewLesson[] }
export interface PracticeAnswer { topicSlug: string; stem: string; chosenIndex: number; correct: boolean }

export interface NextStep { label: string; note?: string; onClick?: () => void; href?: string; primary?: boolean }

const card = 'rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800'
const primaryBtn = 'rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-accent-hover'
const plainBtn = 'rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700'

/**
 * The short review after a unit test: for each missed topic a recap, the
 * questions the student missed, then new questions on it. It ends with two
 * ways on: more practice, or the full lessons and flashcards.
 */
export default function FixWhatYouMissed({
  topics,
  minutes,
  recaps,
  nameOf,
  nextSteps,
  onTopicDone,
  onBack,
}: {
  topics: ReviewTopicPlan[]
  minutes: number
  /** null while loading; a topic missing from it has no recap. */
  recaps: Record<string, LoadedRecap> | null
  nameOf: (topic: string) => string
  /** "Keep practicing" choices, best first. */
  nextSteps: NextStep[]
  onTopicDone: (topic: string, answers: PracticeAnswer[]) => void
  onBack: () => void
}) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState({ right: 0, total: 0 })
  const heading = useRef<HTMLHeadingElement>(null)
  const finished = index >= topics.length

  // Each step starts at its heading, for the eye and for a screen reader.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [index])

  const back = (
    <button type="button" onClick={onBack} className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:underline dark:text-blue-400">
      <ArrowLeft className="h-4 w-4" aria-hidden /> Back to my results
    </button>
  )

  if (finished) {
    return (
      <div className="mx-auto max-w-3xl">
        {back}
        <div className={`${card} sm:p-8`}>
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-black text-gray-900 outline-none sm:text-3xl dark:text-white">Review finished</h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            {score.total > 0
              ? `You got ${score.right} of ${score.total} practice questions right. What would you like to do next?`
              : 'What would you like to do next?'}
          </p>
        </div>

        <section className={`${card} mt-5`}>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Keep practicing</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {nextSteps.map((s) => {
              const cls = `${s.primary ? primaryBtn : plainBtn} block w-full text-left`
              const inner = (
                <>
                  <span className="block">{s.label}</span>
                  {s.note && <span className={`block text-xs font-normal ${s.primary ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}>{s.note}</span>}
                </>
              )
              return s.href
                ? <Link key={s.label} href={s.href} className={cls}>{inner}</Link>
                : <button key={s.label} type="button" onClick={s.onClick} className={cls}>{inner}</button>
            })}
          </div>
        </section>

        <LearnMore topics={topics.map((t) => t.topic)} recaps={recaps} nameOf={nameOf} />
      </div>
    )
  }

  const plan = topics[index]
  return (
    <div className="mx-auto max-w-3xl">
      {back}
      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Fix what you missed · topic {index + 1} of {topics.length}{index === 0 ? ` · about ${minutes} minutes in all` : ''}
      </p>
      <h1 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-black text-gray-900 outline-none sm:text-3xl dark:text-white">{nameOf(plan.topic)}</h1>
      <TopicReview
        key={plan.topic}
        plan={plan}
        recap={recaps ? recaps[plan.topic] ?? null : undefined}
        last={index === topics.length - 1}
        onDone={(answers) => {
          onTopicDone(plan.topic, answers)
          setScore((s) => ({ right: s.right + answers.filter((a) => a.correct).length, total: s.total + answers.length }))
          setIndex((i) => i + 1)
        }}
      />
    </div>
  )
}

/** The second way on: the full lesson and the flashcards for each topic. */
export function LearnMore({ topics, recaps, nameOf }: { topics: string[]; recaps: Record<string, LoadedRecap> | null; nameOf: (topic: string) => string }) {
  // Two topics can share a lesson: list it once, under the topic it teaches best.
  const listed = new Set<string>()
  const claim = (l: ReviewLesson | undefined) => (l && !listed.has(l.href) ? (listed.add(l.href), [l]) : [])
  const best = topics.map((t) => claim(recaps?.[t]?.lessons[0]))
  const rows = topics
    .map((t, i) => ({ topic: t, lessons: [...best[i], ...claim(recaps?.[t]?.lessons[1])] }))
    .filter((r) => r.lessons.length > 0)
  if (!rows.length) return null
  return (
    <section className={`${card} mt-5`}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white">Learn it more thoroughly</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">The full lessons teach each topic from the start. The flashcards help it stick.</p>
      <ul className="mt-3 divide-y divide-gray-200 dark:divide-gray-700">
        {rows.map(({ topic, lessons }) => (
          <li key={topic} className="py-3">
            <p className="font-semibold text-gray-900 dark:text-white">{nameOf(topic)}</p>
            {lessons.map((l) => (
              <div key={l.href} className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                <Link href={l.href} className="inline-flex items-center gap-1.5 text-blue-700 hover:underline dark:text-blue-400">
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden /> Full lesson: {l.title}
                </Link>
                {l.cards > 0 && (
                  <Link href={l.cardsHref} aria-label={`Flashcards: ${l.title}`} className="inline-flex items-center gap-1.5 text-blue-700 hover:underline dark:text-blue-400">
                    <Layers className="h-4 w-4 shrink-0" aria-hidden /> Flashcards ({l.cards})
                  </Link>
                )}
              </div>
            ))}
          </li>
        ))}
      </ul>
    </section>
  )
}

function TopicReview({ plan, recap, last, onDone }: { plan: ReviewTopicPlan; recap: LoadedRecap | null | undefined; last: boolean; onDone: (answers: PracticeAnswer[]) => void }) {
  const [showSolution, setShowSolution] = useState(false)
  const [chosen, setChosen] = useState<Record<number, number>>({})
  const answers: PracticeAnswer[] = plan.practice.flatMap((q, i) =>
    chosen[i] === undefined ? [] : [{ topicSlug: q.topicSlug, stem: stemKey(q.question), chosenIndex: chosen[i], correct: chosen[i] === q.correctAnswer }],
  )
  const left = plan.practice.length - answers.length

  return (
    <div className="mt-4 space-y-5">
      {recap === undefined && <p className={`${card} text-sm text-gray-600 dark:text-gray-400`}>Loading the recap…</p>}
      {recap && (
        <section className={card}>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">The key ideas</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-800 dark:text-gray-200">
            {recap.points.map((p, i) => <li key={i}><RichText text={p} /></li>)}
          </ul>
          <div className="mt-4 rounded-xl bg-gray-50 p-4 dark:bg-gray-900/50">
            <p className="text-sm font-bold text-gray-900 dark:text-white">Example</p>
            <p className="mt-1 text-gray-800 dark:text-gray-200"><RichText text={recap.example.problem} /></p>
            {showSolution ? (
              <p className="mt-3 text-gray-800 dark:text-gray-200"><RichText text={recap.example.solution} /></p>
            ) : (
              <button type="button" onClick={() => setShowSolution(true)} className="mt-3 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">Show the solution</button>
            )}
          </div>
          <p className="mt-4 flex gap-2 text-gray-800 dark:text-gray-200">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            <span><span className="font-semibold">Watch out: </span><RichText text={recap.watchOut} /></span>
          </p>
        </section>
      )}

      <section className={card}>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">What you missed</h2>
        <ul className="mt-3 space-y-5">
          {plan.missed.map(({ question: q, chosenIndex }, i) => (
            <li key={i} className="border-t border-gray-200 pt-4 first:border-0 first:pt-0 dark:border-gray-700">
              <QuestionFigure svg={q.figure} alt={q.figureAlt} size="sm" className="mb-3" />
              <RichText text={q.question} className="block font-medium text-gray-900 dark:text-white" />
              <p className="mt-2 text-sm text-rose-800 dark:text-rose-300">
                {chosenIndex === null ? 'You skipped this one.' : <>Your answer: <RichText text={q.options[chosenIndex]} /></>}
              </p>
              <p className="mt-1 text-sm font-semibold text-emerald-800 dark:text-emerald-300">Right answer: <RichText text={q.options[q.correctAnswer]} /></p>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300"><RichText text={q.explanation} /></p>
            </li>
          ))}
        </ul>
      </section>

      {plan.practice.length > 0 && (
        <section className={card}>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Now try {plan.practice.length === 1 ? 'this one' : 'these'}</h2>
          <ol className="mt-3 space-y-7">
            {plan.practice.map((q, i) => (
              <li key={stemKey(q.question)}>
                <Practice q={q} number={i + 1} chosen={chosen[i]} onChoose={(c) => setChosen((prev) => (prev[i] === undefined ? { ...prev, [i]: c } : prev))} />
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => onDone(answers)} className={left > 0 ? plainBtn : primaryBtn}>
          {left > 0 ? `Skip the rest and ${last ? 'finish' : 'go on'}` : last ? 'Finish review' : 'Next topic'}
        </button>
        {left > 0 && <p className="text-sm text-gray-600 dark:text-gray-400">{left} {left === 1 ? 'question' : 'questions'} left</p>}
      </div>
    </div>
  )
}

function Practice({ q, number, chosen, onChoose }: { q: PracticeQuestion; number: number; chosen: number | undefined; onChoose: (i: number) => void }) {
  const done = chosen !== undefined
  return (
    <div>
      {!q.isNew && (
        <p className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-400">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden /> You have seen this one before
        </p>
      )}
      <QuestionFigure svg={q.figure} alt={q.figureAlt} size="sm" className="mb-3" />
      <p className="font-medium text-gray-900 dark:text-white">{number}. <RichText text={q.question} /></p>
      <div className="mt-3 space-y-2">
        {q.options.map((opt, i) => {
          const right = done && i === q.correctAnswer
          const wrong = done && i === chosen && !right
          return (
            <button
              key={i}
              type="button"
              aria-pressed={chosen === i}
              // Not `disabled`: that would drop keyboard focus from the option just chosen.
              aria-disabled={done}
              onClick={() => { if (!done) onChoose(i) }}
              className={`flex w-full items-start gap-2 rounded-xl border px-4 py-3 text-left text-sm transition sm:text-base ${
                right
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-100'
                  : wrong
                    ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-100'
                    : `border-gray-200 bg-white text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 ${done ? '' : 'hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-gray-700'}`
              }`}
            >
              <span className="font-bold">{String.fromCharCode(65 + i)}.</span>
              <span className="min-w-0 flex-1"><RichText text={opt} /></span>
              {right && <Check className="mt-0.5 h-5 w-5 shrink-0" role="img" aria-label="Right answer" />}
              {wrong && <X className="mt-0.5 h-5 w-5 shrink-0" role="img" aria-label="Your answer, not right" />}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {done && (
          <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">{chosen === q.correctAnswer ? 'Right. ' : 'Not quite. '}</span>
            <RichText text={q.explanation} />
          </p>
        )}
      </div>
    </div>
  )
}
