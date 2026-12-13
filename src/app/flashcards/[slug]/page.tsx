'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import { escapeCurrencyMath } from '@/lib/escape-currency-math'
import { remarkSoftBreaks } from '@/lib/remark-soft-breaks'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { formatFlashcardContent } from '@/lib/format-flashcard-content'
import { detectCloze } from '@/lib/cloze-utils'
import { ClozeText } from '@/components/cloze-text'
import { InArticleAd } from '@/components/ad-banner'
import { FLASHCARD_UNLOCK_RULE, topicFlashcardReviewHref } from '@/lib/flashcard-links'

// GFM for pipe tables in card text. singleTilde off: cards write
// approximations like "~70%", which single-tilde strikethrough would eat.
const CARD_REMARK_PLUGINS = [remarkMath, [remarkGfm, { singleTilde: false }], remarkSoftBreaks] as NonNullable<Parameters<typeof ReactMarkdown>[0]['remarkPlugins']>

interface Flashcard {
  id: string
  front: string
  back: string
  hint?: string
}

interface Topic {
  id: string
  title: string
  slug: string
  category: {
    name: string
    slug: string
    course: {
      name: string
      slug: string
    }
  }
  flashcards: Flashcard[]
}

/**
 * BROWSE-only flip-through of every card in a topic. It cannot rate cards and
 * ignores unlock state, study mode and daily limits, so every "study" link on
 * the site goes to the rated session (topicFlashcardReviewHref) instead; this
 * page points there with a "Study these cards" button.
 */
export default function FlashcardStudyPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const [topic, setTopic] = useState<Topic | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // How many of this topic's cards are already in the student's deck (active
  // study mode). null = signed out / unknown — the note is simply omitted.
  const [unlockedCount, setUnlockedCount] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/flashcards/review?topicSlug=${encodeURIComponent(slug)}&tzOffset=${new Date().getTimezoneOffset()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => {
        const n = Number(body?.stats?.filteredTotal)
        if (!cancelled && Number.isFinite(n)) setUnlockedCount(n)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [slug])

  useEffect(() => {
    async function loadTopic() {
      try {
        const response = await fetch(`/api/flashcards/${slug}`)
        if (!response.ok) {
          throw new Error('Failed to load flashcards')
        }
        const data = await response.json()
        setTopic(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    loadTopic()
  }, [slug])

  const handleNext = () => {
    if (topic && currentIndex < topic.flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setIsFlipped(false)
      setShowHint(false)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFlipped(false)
      setShowHint(false)
    }
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  // Keyboard shortcuts: Space = flip, ArrowLeft = prev, ArrowRight = next
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault()
        setIsFlipped((prev) => !prev)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentIndex((prev) => {
          if (prev > 0) {
            setIsFlipped(false)
            setShowHint(false)
            return prev - 1
          }
          return prev
        })
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (topic) {
          setCurrentIndex((prev) => {
            if (prev < topic.flashcards.length - 1) {
              setIsFlipped(false)
              setShowHint(false)
              return prev + 1
            }
            return prev
          })
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [topic])

  if (loading) {
    return (
      <div className="container py-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg">Loading flashcards...</p>
        </div>
      </div>
    )
  }

  if (error || !topic) {
    return (
      <div className="container py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Flashcards Not Found</h1>
          <p className="text-muted-foreground mb-6">{error || 'The requested flashcards could not be found.'}</p>
          <Link href="/flashcards" className="text-accent hover:underline">
            ← Back to Flashcards
          </Link>
        </div>
      </div>
    )
  }

  if (topic.flashcards.length === 0) {
    return (
      <div className="container py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
          <p className="text-muted-foreground mb-6">No flashcards available for this topic yet.</p>
          <Link href="/flashcards" className="text-accent hover:underline">
            ← Back to Flashcards
          </Link>
        </div>
      </div>
    )
  }

  const currentCard = topic.flashcards[currentIndex]
  const isClozeCard = detectCloze(currentCard.front).isCloze
  const progress = ((currentIndex + 1) / topic.flashcards.length) * 100

  return (
    <div className="container py-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href={`/topics/${topic.slug}`} className="text-accent hover:underline mb-4 inline-block">
            ← Back to Topic
          </Link>
          <h1 className="text-3xl font-bold mb-2">Browse cards: {topic.title}</h1>
          <p className="text-muted-foreground">
            Card {currentIndex + 1} of {topic.flashcards.length} · browsing doesn&apos;t record reviews
          </p>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <Link
              href={topicFlashcardReviewHref(topic.slug)}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white font-semibold shadow"
            >
              Study these cards →
            </Link>
            <span className="text-sm text-muted-foreground">
              Rate each card so spaced repetition can schedule it.
            </span>
          </div>
          {unlockedCount !== null && (
            <p className="mt-3 text-sm rounded-lg border border-card-border bg-card px-4 py-3 text-foreground">
              {unlockedCount === 0 ? (
                <>
                  None of these cards are in your deck yet. {FLASHCARD_UNLOCK_RULE}{' '}
                  <Link href={`/topics/${topic.slug}/interactive`} className="text-accent font-semibold hover:underline">
                    Start this topic&apos;s lesson →
                  </Link>
                </>
              ) : unlockedCount < topic.flashcards.length ? (
                <>
                  {unlockedCount} of {topic.flashcards.length} cards are in your deck. Some cards may be hidden by
                  your exam-yield settings or not yet unlocked. {FLASHCARD_UNLOCK_RULE}
                </>
              ) : (
                <>All {topic.flashcards.length} cards are in your deck.</>
              )}
            </p>
          )}
        </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Flashcard */}
            <div className="mb-8">
              <div
                onClick={handleFlip}
                className="relative min-h-[300px] cursor-pointer perspective-1000"
              >
                <div
                  className={`relative w-full min-h-[300px] transition-all duration-500 preserve-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                  }}
                >
                  {/* Front */}
                  <div
                    className={`absolute w-full backface-hidden ${
                      isFlipped ? 'opacity-0' : 'opacity-100'
                    }`}
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="border-2 border-accent-muted rounded-lg p-8 bg-gradient-to-br from-accent-subtle to-blue-50 dark:from-accent-light/20 dark:to-blue-900/20 min-h-[300px] flex flex-col justify-center">
                      <div className="text-sm text-accent-dark font-semibold mb-4">
                        {isClozeCard ? 'COMPLETE THE SENTENCE' : 'QUESTION'}
                      </div>
                      {/* Cloze deletions must stay hidden on the question side
                          — raw text would print the answer inside the braces */}
                      <div className="text-lg text-foreground leading-relaxed">
                        <ClozeText text={currentCard.front} revealed={false} />
                      </div>
                      <div className="mt-6 text-sm text-muted-foreground text-center">
                        Click to reveal answer
                      </div>
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className={`absolute w-full backface-hidden ${
                      isFlipped ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="border-2 border-green-300 dark:border-green-700 rounded-lg p-8 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/40 dark:to-teal-950/40 min-h-[300px] flex flex-col justify-center">
                      <div className="text-sm text-green-900 dark:text-green-300 font-semibold mb-4">ANSWER</div>
                      {isClozeCard && (
                        <div className="text-base text-foreground leading-relaxed mb-4 pb-4 border-b border-green-200 dark:border-green-800">
                          <ClozeText text={currentCard.front} revealed={true} />
                        </div>
                      )}
                      <div className="text-lg prose dark:prose-invert prose-green max-w-none text-foreground">
                        <ReactMarkdown remarkPlugins={CARD_REMARK_PLUGINS} rehypePlugins={[rehypeKatex]}>
                          {escapeCurrencyMath(formatFlashcardContent(currentCard.back))}
                        </ReactMarkdown>
                      </div>
                      <div className="mt-6 text-sm text-muted-foreground text-center">
                        Click to see question again
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hint */}
              {currentCard.hint && (
                <div className="mt-4">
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
                          {escapeCurrencyMath(currentCard.hint)}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 hover:bg-gray-300 text-gray-900"
              >
                ← Previous
              </button>

              <button
                onClick={handleFlip}
                className="px-6 py-3 rounded-lg font-semibold bg-accent hover:bg-accent-hover text-white transition-all"
              >
                {isFlipped ? 'Show Question' : 'Show Answer'}
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === topic.flashcards.length - 1}
                className="px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 hover:bg-gray-300 text-gray-900"
              >
                Next →
              </button>
            </div>

            {/* Keyboard shortcuts hint */}
            <div className="text-center mt-3 text-xs text-gray-400 dark:text-gray-400">
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 font-mono">←</kbd> Previous
              {' · '}
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 font-mono">Space</kbd> Flip
              {' · '}
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 font-mono">→</kbd> Next
            </div>

            {/* Completion Message */}
            {currentIndex === topic.flashcards.length - 1 && (
              <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                <h3 className="text-xl font-bold text-green-900 mb-2">🎉 Great Job!</h3>
                <p className="text-green-900 mb-4">
                  You&apos;ve flipped through all {topic.flashcards.length} flashcards for this topic.
                </p>
                <div className="flex gap-4 justify-center">
                  <Link
                    href={topicFlashcardReviewHref(topic.slug)}
                    className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
                  >
                    Study these cards
                  </Link>
                  <button
                    onClick={() => {
                      setCurrentIndex(0)
                      setIsFlipped(false)
                      setShowHint(false)
                    }}
                    className="px-4 py-2 rounded-lg bg-white border border-green-600 text-green-900 font-semibold hover:bg-green-50"
                  >
                    Browse Again
                  </button>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="px-4 py-2 rounded-lg bg-white border border-green-600 text-green-900 font-semibold hover:bg-green-50"
                  >
                    Back to Topic
                  </Link>
                </div>
              </div>
            )}

            {/* Ad between flashcard completion and navigation */}
            <div className="my-6">
              <InArticleAd />
            </div>

            {/* Quick Navigation */}
            <div className="mt-8 bg-gradient-to-br from-accent-subtle to-blue-50 dark:from-accent-light/20 dark:to-blue-900/20 border-2 border-accent-light rounded-lg p-6">
              <h3 className="font-bold text-accent-dark mb-4 flex items-center gap-2">
                <span>🎯</span> Quick Navigation
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/" className="text-center p-3 bg-card rounded-lg border border-accent-light text-accent-hover hover:text-accent-dark hover:border-accent-muted transition-all">
                  <div className="text-2xl mb-1">🏠</div>
                  <div className="text-sm font-semibold">All Courses</div>
                </Link>
                <Link href={`/courses/${topic.category.course.slug}`} className="text-center p-3 bg-card rounded-lg border border-accent-light text-accent-hover hover:text-accent-dark hover:border-accent-muted transition-all">
                  <div className="text-2xl mb-1">📚</div>
                  <div className="text-sm font-semibold">{topic.category.course.name}</div>
                </Link>
                <Link href={`/categories/${topic.category.slug}`} className="text-center p-3 bg-card rounded-lg border border-accent-light text-accent-hover hover:text-accent-dark hover:border-accent-muted transition-all">
                  <div className="text-2xl mb-1">📂</div>
                  <div className="text-sm font-semibold">{topic.category.name}</div>
                </Link>
                <Link href={`/topics/${topic.slug}`} className="text-center p-3 bg-card rounded-lg border border-accent-light text-accent-hover hover:text-accent-dark hover:border-accent-muted transition-all">
                  <div className="text-2xl mb-1">📖</div>
                  <div className="text-sm font-semibold">Topic Page</div>
                </Link>
              </div>
            </div>
      </div>
    </div>
  )
}
