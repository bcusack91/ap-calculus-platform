'use client'

import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { escapeCurrencyMath } from '@/lib/escape-currency-math'
import { remarkSoftBreaks } from '@/lib/remark-soft-breaks'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import { formatFlashcardContent } from '@/lib/format-flashcard-content'
import { clozeRevealOrder, detectCloze } from '@/lib/cloze-utils'
import { ClozeText } from '@/components/cloze-text'

// GFM for pipe tables in card text. singleTilde off: cards write
// approximations like "~70%", which single-tilde strikethrough would eat.
const CARD_REMARK_PLUGINS = [remarkMath, [remarkGfm, { singleTilde: false }], remarkSoftBreaks] as NonNullable<Parameters<typeof ReactMarkdown>[0]['remarkPlugins']>

type Rating = 'again' | 'hard' | 'good' | 'easy'

interface ClozeFlashcardProps {
  front: string
  back: string
  hint?: string
  topicTitle: string
  onRate: (rating: Rating) => void
  intervals?: { again: string; hard: string; good: string; easy: string }
  reviewing: boolean
}

// Same rating keys as FlashcardStudySession.
const RATING_KEYS: Partial<Record<string, Rating>> = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' }

export function ClozeFlashcard({ front, back, hint, topicTitle, onRate, reviewing, intervals }: ClozeFlashcardProps) {
  // Multi-blank cards reveal one deletion group at a time so the student
  // recalls each blank before seeing it. `revealedSteps` counts groups shown
  // so far; the rating stays per CARD (one SRS row per card), so the buttons
  // only appear once every group is out.
  const [revealedSteps, setRevealedSteps] = useState(0)
  const [showHint, setShowHint] = useState(false)

  // Per-card state must reset when the parent swaps in the next card. The
  // review page renders this component in the same position for every card, so
  // React keeps the instance and its state — without this, advancing from one
  // cloze card to the next opens the next one already revealed.
  const [prevFront, setPrevFront] = useState(front)
  if (prevFront !== front) {
    setPrevFront(front)
    setRevealedSteps(0)
    setShowHint(false)
  }

  const clozeData = detectCloze(front)
  const order = clozeRevealOrder(clozeData.parts)
  // The underscore "Fill in the blank" form parses to no deletions; it still
  // needs one step to expose the explanation.
  const totalSteps = Math.max(1, order.length)
  const isMultiStep = totalSteps > 1
  const isRevealed = revealedSteps >= totalSteps
  const revealedIndexes = new Set(order.slice(0, revealedSteps))
  const activeIndex = order[revealedSteps]

  const revealNext = () => setRevealedSteps((n) => Math.min(n + 1, totalSteps))

  // Keyboard: Space/Enter reveals the next blank; 1–4 rate once everything is
  // shown. Events aimed at a focused control are left to it — a Space on the
  // focused Show button already clicks it natively, so handling it here too
  // would reveal two blanks per press. Auto-repeat is ignored so holding
  // Space can't blow through every blank.
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target
      if (
        target instanceof HTMLElement &&
        target.closest('button, a, input, textarea, select, [contenteditable="true"]')
      ) {
        return
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (isRevealed) return
        e.preventDefault()
        setRevealedSteps((n) => Math.min(n + 1, totalSteps))
        return
      }
      const rating = RATING_KEYS[e.key]
      if (rating && isRevealed && !reviewing) onRate(rating)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isRevealed, reviewing, onRate, totalSteps])

  if (!clozeData.isCloze) {
    // Not a cloze card, shouldn't happen
    return null
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Cloze Card */}
      <div className="mb-8">
        <div className="border-2 border-accent-muted rounded-xl p-10 bg-gradient-to-br from-accent-subtle to-blue-50 dark:from-accent-light/20 dark:to-blue-900/20 min-h-[350px] flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="text-sm text-accent-dark font-semibold">COMPLETE THE SENTENCE</div>
            {isMultiStep && (
              <div
                className="text-xs font-semibold text-muted-foreground tabular-nums whitespace-nowrap"
                aria-live="polite"
              >
                {revealedSteps} of {totalSteps} revealed
              </div>
            )}
          </div>

          {/* ClozeText renders revealed deletions through the math pipeline —
              deletions may hold LaTeX */}
          <div className="text-xl text-foreground leading-relaxed">
            <ClozeText
              text={front}
              revealed={isRevealed}
              revealedIndexes={revealedIndexes}
              activeIndex={activeIndex}
            />
          </div>

          {!isRevealed && (
            <div className="mt-8 text-center">
              <button
                onClick={revealNext}
                className="px-6 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-hover transition-colors"
              >
                {isMultiStep && revealedSteps < totalSteps - 1 ? `Show Blank ${revealedSteps + 1}` : 'Show Answer'}
              </button>
              <div className="hidden sm:block mt-3 text-xs text-muted-foreground">
                Space or Enter to reveal · 1–4 to rate
              </div>
            </div>
          )}

          {isRevealed && (
            <div className="mt-8 p-4 bg-card border border-green-300 dark:border-green-700 rounded-lg">
              <div className="text-sm text-green-900 dark:text-green-300 font-semibold mb-2">EXPLANATION</div>
              <div className="text-sm prose dark:prose-invert prose-green max-w-none text-foreground">
                <ReactMarkdown remarkPlugins={CARD_REMARK_PLUGINS} rehypePlugins={[rehypeKatex]}>
                  {escapeCurrencyMath(formatFlashcardContent(back))}
                </ReactMarkdown>
              </div>
            </div>
          )}

          <div className="mt-4 text-sm text-muted-foreground text-center">
            <span className="font-semibold">Topic:</span> {topicTitle}
          </div>
        </div>
      </div>

      {/* Hint */}
      {hint && !isRevealed && (
        <div className="mb-6">
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              className="text-sm text-accent-dark hover:underline font-semibold"
            >
              💡 Show Hint
            </button>
          ) : (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950/40 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="text-sm text-yellow-900 dark:text-yellow-200 font-semibold mb-2">💡 HINT</div>
              <div className="text-sm prose dark:prose-invert prose-yellow max-w-none text-foreground">
                <ReactMarkdown remarkPlugins={CARD_REMARK_PLUGINS} rehypePlugins={[rehypeKatex]}>
                  {escapeCurrencyMath(formatFlashcardContent(hint))}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rating Buttons - Show after reveal. Times = the real schedule each
          rating would produce for this card (grow as the card matures). */}
      {isRevealed && (
        <div className="grid grid-cols-4 gap-3">
          {([
            { key: 'again', label: 'Again', time: intervals?.again ?? '1m', cls: 'bg-red-100 hover:bg-red-200 border-red-300 text-red-900 dark:bg-red-950/50 dark:hover:bg-red-900/60 dark:border-red-700 dark:text-red-200' },
            { key: 'hard', label: 'Hard', time: intervals?.hard ?? '3m', cls: 'bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-900 dark:bg-orange-950/50 dark:hover:bg-orange-900/60 dark:border-orange-700 dark:text-orange-200' },
            { key: 'good', label: 'Good', time: intervals?.good ?? '5m', cls: 'bg-green-100 hover:bg-green-200 border-green-300 text-green-900 dark:bg-green-950/50 dark:hover:bg-green-900/60 dark:border-green-700 dark:text-green-200' },
            { key: 'easy', label: 'Easy', time: intervals?.easy ?? '1d', cls: 'bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-900 dark:bg-blue-950/50 dark:hover:bg-blue-900/60 dark:border-blue-700 dark:text-blue-200' },
          ] as const).map((b) => (
            <button
              key={b.key}
              onClick={() => onRate(b.key)}
              disabled={reviewing}
              className={`px-4 py-6 rounded-lg border-2 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${b.cls}`}
            >
              <div className="text-sm mb-1">{b.label}</div>
              <div className="text-xs opacity-75">{b.time}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
