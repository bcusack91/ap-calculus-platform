'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Layers } from 'lucide-react'
import StudyModeSwitcher from '@/components/StudyModeSwitcher'
import FlashcardDailyLimits from '@/components/FlashcardDailyLimits'
import FlashcardDeckReset from '@/components/FlashcardDeckReset'
import { CardCheckBanner } from '@/components/CardCheckBanner'
import VocabProgressNote from '@/components/VocabProgressNote'
import ClassMatchBanner from '@/components/competitive/ClassMatchBanner'
import { formatTimeUntil } from '@/lib/format-due-time'
import { NextStudyStepButton } from '@/components/StudyPlanNextUp'
import { FLASHCARD_UNLOCK_RULE } from '@/lib/flashcard-links'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'

interface ReviewStats {
  total: number
  due: number
  new: number
  review: number
  /** Due review cards held back by the max-reviews-per-day limit. */
  reviewsBeyondLimit?: number
  /** Never-reviewed cards held back by the new-cards-per-day limit. */
  newBeyondLimit?: number
  dueLaterToday: number
  nextDueAt: string | null
}

export default function FlashcardReviewDashboard() {
  const { status } = useSession()
  const [stats, setStats] = useState<ReviewStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'authenticated') {
      loadStats()
    }
  }, [status])

  async function loadStats() {
    try {
      const response = await fetch(`/api/flashcards/review?tzOffset=${new Date().getTimezoneOffset()}`)
      if (!response.ok) throw new Error('Failed to load stats')
      
      const data = await response.json()
      setStats(data.stats)
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="container py-10">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return (
      <div className="container py-10">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Sign In Required</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Sign in to track your flashcard progress with spaced repetition.
          </p>
          <Link
            href="/auth/signin"
            className="inline-block px-6 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-hover"
          >
            Sign In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Flashcard Review</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Master your knowledge with smart spaced repetition
        </p>

        <ClassMatchBanner />
        {/* Deck scope — switching modes swaps the whole deck, so refetch */}
        <StudyModeSwitcher onChanged={() => { setLoading(true); void loadStats() }} />
        {/* SAT and ASVAB students: how many vocabulary words they have and what unlocks more. */}
        <VocabProgressNote className="mb-8" />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-accent-subtle to-accent-light border-2 border-accent-muted rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-accent-dark mb-2">
              {stats?.total || 0}
            </div>
            <div className="text-sm font-semibold text-accent-hover">Total Cards</div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-red-900 mb-2">
              {stats?.due || 0}
            </div>
            <div className="text-sm font-semibold text-red-700">Due Now</div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-green-900 mb-2">
              {stats?.new || 0}
            </div>
            <div className="text-sm font-semibold text-green-700">New Cards</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-blue-900 mb-2">
              {stats?.review || 0}
            </div>
            <div className="text-sm font-semibold text-blue-700">Review</div>
          </div>
        </div>

        {/* Reviews truncated by the daily cap */}
        {(stats?.reviewsBeyondLimit ?? 0) > 0 && (
          <div role="status" className="mb-8 -mt-6 rounded-xl border-2 border-amber-300 bg-amber-50 px-5 py-3 text-sm text-amber-900">
            <span className="font-semibold">{stats!.reviewsBeyondLimit} more review{stats!.reviewsBeyondLimit === 1 ? '' : 's'} waiting beyond today&apos;s limit.</span>{' '}
            They&apos;ll be first in line tomorrow — or raise your max reviews per day below.
          </div>
        )}

        {/* The daily card check: required before today's flashcards count as done */}
        <CardCheckBanner refreshKey={stats?.due} className="mb-8" />

        {/* Action Buttons */}
        {stats && stats.due > 0 ? (
          <div className="bg-gradient-to-r from-accent-light to-blue-100 border-2 border-accent-muted rounded-xl p-8 mb-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                🎯 Ready to Review!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                You have {stats.due} card{stats.due === 1 ? '' : 's'} due for review
              </p>
              <Link
                href="/flashcards/review/start"
                className="inline-block px-8 py-4 bg-accent hover:bg-accent-hover text-white text-lg font-bold rounded-lg shadow-lg transition-all"
              >
                Start Review Session
              </Link>
            </div>
          </div>
        ) : stats && stats.dueLaterToday > 0 ? (
          <div className="bg-gradient-to-r from-amber-50 to-orange-100 border-2 border-amber-300 rounded-xl p-8 mb-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⏳</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Caught up for now — {stats.dueLaterToday} card{stats.dueLaterToday === 1 ? '' : 's'} return{stats.dueLaterToday === 1 ? 's' : ''} later today
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                {stats.nextDueAt
                  ? `Your next card is due ${formatTimeUntil(stats.nextDueAt)}. Come back then to lock it in.`
                  : 'Come back later today to lock them in.'}
              </p>
            </div>
          </div>
        ) : stats && stats.total === 0 ? (
          /* Zero unlocked cards: explain the unlock rule and point at the
             next study step — "All Caught Up!" would be misleading. */
          <div className="bg-gradient-to-r from-accent-subtle to-blue-50 border-2 border-accent-muted rounded-xl p-8 mb-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎴</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                No cards in your deck yet
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                {FLASHCARD_UNLOCK_RULE}{' '}
                <HelpLink article={HELP_ARTICLES.flashcardsLocked} label="Why are my flashcards locked?" />
              </p>
              <NextStudyStepButton />
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-300 rounded-xl p-8 mb-8">
            <div className="text-center">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                All Caught Up!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                {stats?.nextDueAt
                  ? `No cards due right now — your next review is ${formatTimeUntil(stats.nextDueAt)}.`
                  : `No cards due right now. ${FLASHCARD_UNLOCK_RULE}`}
              </p>
            </div>
          </div>
        )}

        {/* Anki-style daily pacing settings — saving refetches the counts,
            since the effective limits change what's "due today". */}
        <FlashcardDailyLimits onChanged={() => { void loadStats() }} />

        {/* Start a subject over: empty it, or keep the cards and make them new (typed confirm). */}
        <FlashcardDeckReset onChanged={() => { void loadStats() }} />

        {/* How It Works */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">How Spaced Repetition Works</h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Finish a Topic&apos;s Lesson and Exit Quiz</h3>
                <p className="text-gray-600">
                  {FLASHCARD_UNLOCK_RULE} Testing out of every part with the entrance quiz counts too. New cards are then introduced up to your daily new-card limit.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Review New Cards</h3>
                <p className="text-gray-600">
                  Study your flashcards and rate how well you remembered each one: Again, Hard, Good, or Easy.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Smart Scheduling</h3>
                <p className="text-gray-600">
                  The system schedules each card at gradually growing intervals, timed to when you&apos;re about to forget it. Cards you find easy appear less often, while difficult cards come back sooner.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Build Long-Term Memory</h3>
                <p className="text-gray-600">
                  Review cards just before you&apos;re about to forget them. This strengthens memory and helps you retain information for exams and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
          <h3 className="font-bold text-blue-900 mb-3">💡 Pro Tips</h3>
          <ul className="space-y-2 text-sm text-blue-900">
            <li>• Review daily for best results (even just 5-10 minutes)</li>
            <li>• Be honest with your ratings - it helps the algorithm work better</li>
            <li>• New cards join your deck when you finish a topic&apos;s lesson and take its exit quiz</li>
            <li>• The more you use it, the smarter the scheduling becomes</li>
            <li>• Struggling with a card? Hit &quot;Again&quot; to see it sooner</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/flashcards"
            className="block p-6 bg-white border-2 border-gray-200 hover:border-accent-muted rounded-xl transition-all"
          >
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-bold text-gray-900 mb-1">Browse All Flashcards</h3>
            <p className="text-sm text-gray-600">View flashcards by topic</p>
          </Link>

          <Link
            href="/topics"
            className="block p-6 bg-white border-2 border-gray-200 hover:border-accent-muted rounded-xl transition-all"
          >
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-bold text-gray-900 mb-1">Continue Learning</h3>
            <p className="text-sm text-gray-600">Finish a lesson and its exit quiz to add that topic&apos;s cards</p>
          </Link>

          <Link
            href="/flashcards/mine"
            className="block p-6 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-accent-muted rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring md:col-span-2"
          >
            <Layers className="w-6 h-6 mb-2 text-accent" aria-hidden />
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">My flashcards</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Write your own cards — they&apos;re mixed into your review session</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
