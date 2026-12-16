'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { trackCompetitiveMatchComplete } from '@/lib/analytics'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { use } from 'react'
import Link from 'next/link'
import { Lightbulb, ArrowRight, UserPlus, Swords } from 'lucide-react'
import { signInUrl, signUpUrl } from '@/lib/auth-redirect'
import ShareResult, { ShareLinkButton } from '@/components/ShareResult'
import { GUEST_NAME, guestResultHeadline, guestResultStorageKey, type Outcome } from '@/lib/guest-challenge/core'
import { humanizeTopicSlug } from '@/lib/guest-challenge/topic-label'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import AvatarDisplay from '@/components/AvatarDisplay'
import { AvatarData } from '@/types/avatar'
import { publicDisplayName } from '@/lib/display-name'
import { AnswerTile, MatchClock, QuestionCard, useAnswerHotkeys, answerGridClass, type AnswerState } from '@/components/competitive/arena/Arena'
import { MatchFigure, prefetchMatchFigures } from '@/components/competitive/MatchFigure'
import 'katex/dist/katex.min.css'

interface Question {
  id: number
  question?: string
  prompt?: string
  options?: string[]
  answerIndex?: number
  correctAnswer?: number
  explanation?: string
  type?: string
  /** Picture reference (src/lib/competitive-figures.ts). */
  figureRef?: string
}

interface ChallengeData {
  id: string
  topicSlug: string
  courseSlug: string | null
  questionCount: number
  timeLimit: number
  status: string
  expiresAt: string
  challenger: { id: string; name: string | null; image: string | null; avatarData: unknown }
  recipient: { id: string; name: string | null; image: string | null; avatarData: unknown } | null
  challengerScore: number
  challengerTime: number | null
  recipientScore: number | null
  recipientTime: number | null
  winnerId: string | null
  completedAt: string | null
  isChallenger: boolean
  isRecipient: boolean
  canPlay: boolean
  isOpenInvite?: boolean
  questions?: Question[]
  challengerAnswers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean; timeMs?: number }>
  recipientAnswers?: Array<{ questionIndex: number; answerIndex: number; correct: boolean; timeMs?: number }>
  /** The recipient's result came from a guest play claimed at sign-up: unrated (W11). */
  unratedGuestClaim?: boolean
  /** An open link: recorded, but no rating moves. */
  unrated?: boolean
}

/** What a signed-out visitor sees (GET /api/guest-challenge/[id], W11 plan E1). */
interface GuestView {
  id: string
  topicSlug: string
  subject: string
  questionCount: number
  timeLimit: number
  status: string
  reserved: boolean
  guestPlayable: boolean
  challenger: { name: string; avatarData: unknown; score: number | null; timeMs: number | null }
  myResult: { score: number; timeMs: number | null; claimed: boolean; outcome: Outcome } | null
  inProgress: boolean
}

interface GuestResult {
  score: number
  total: number
  challengerScore: number
  challengerName: string
  outcome: Outcome
}

/** Claim this browser's guest plays into the signed-in account (once per page load). */
async function claimGuestPlays(): Promise<Array<{ originalId: string; challengeId: string | null }>> {
  try {
    const res = await fetch('/api/guest-challenge/claim', { method: 'POST' })
    if (!res.ok) return []
    const data = (await res.json()) as { claimed?: Array<{ originalId: string; challengeId: string | null }> }
    return data.claimed ?? []
  } catch {
    return []
  } finally {
    try {
      for (let i = window.localStorage.length - 1; i >= 0; i--) {
        const k = window.localStorage.key(i)
        if (k?.startsWith('sm-guest-challenge:')) window.localStorage.removeItem(k)
      }
    } catch {
      /* storage blocked */
    }
  }
}

function hasGuestMarker(): boolean {
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      if (window.localStorage.key(i)?.startsWith('sm-guest-challenge:')) return true
    }
  } catch {
    /* storage blocked */
  }
  return false
}

const TOPIC_LABELS: Record<string, string> = {
  'the-unit-circle': 'Unit Circle',
  'derivatives': 'Derivatives',
  'limits': 'Limits',
  'integrals': 'Integrals',
  'algebra': 'Algebra 1',
  'algebra2': 'Algebra 2',
  'geometry': 'Geometry',
  'precalc': 'Pre-Calculus',
  'ap-calculus-ab': 'AP Calculus AB',
  'ap-calculus-bc': 'AP Calculus BC',
  'ap-chemistry': 'AP Chemistry',
  'ap-biology': 'AP Biology',
  'ap-psychology': 'AP Psychology',
  'ap-statistics': 'AP Statistics',
  'ap-physics1': 'AP Physics 1',
  'ap-physics2': 'AP Physics 2',
  'sat-math': 'SAT Math',
  'sat-reading': 'SAT Reading',
  'act-math': 'ACT Math',
  'act-science': 'ACT Science',
  'ochem': 'Organic Chemistry',
}

export default function AsyncChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { status: sessionStatus } = useSession()
  const [challenge, setChallenge] = useState<ChallengeData | null>(null)
  // Signed-out visitors play as a guest (owner decision 6; W11 plan E1).
  const guestMode = sessionStatus === 'unauthenticated'
  const [guestView, setGuestView] = useState<GuestView | null>(null)
  const [guestResult, setGuestResult] = useState<GuestResult | null>(null)
  const [guestStarting, setGuestStarting] = useState(false)
  const [turnStarting, setTurnStarting] = useState(false)
  const claimTriedRef = useRef(false)
  const arrivedRef = useRef(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Play state
  const [phase, setPhase] = useState<'loading' | 'lobby' | 'playing' | 'submitting' | 'results'>('loading')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Array<{ questionIndex: number; answerIndex: number; timeMs: number }>>([])
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  // Wrong answer with an explanation: hold on the question (async is
  // self-paced) until the player taps Next. The countdown keeps running.
  const [awaitingNext, setAwaitingNext] = useState(false)
  // Consecutive-correct streak for the pop in the top bar.
  const [streak, setStreak] = useState(0)
  // Avatar reaction to your own answer — mirrors the live 1v1 match.
  const [selfEmotion, setSelfEmotion] = useState<'neutral' | 'happy' | 'sad'>('neutral')
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [, setTotalElapsed] = useState(0)
  const startTimeRef = useRef<number>(0)
  const questionStartRef = useRef<number>(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Score tracking during play
  const [liveScore, setLiveScore] = useState(0)

  // Guest mode for callbacks captured by long-lived timers.
  const guestModeRef = useRef(false)
  useEffect(() => { guestModeRef.current = guestMode }, [guestMode])

  // Always-current answers for callbacks captured by long-lived timers (the
  // countdown interval holds the submitAllAnswers closure from startPlaying,
  // whose `answers` state would otherwise be stale).
  const answersRef = useRef<typeof answers>([])
  useEffect(() => { answersRef.current = answers }, [answers])

  useEffect(() => { preloadKatex() }, [])

  const fetchChallenge = useCallback(async () => {
    try {
      const res = await fetch(`/api/competitive/async-challenge/${id}`)
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Failed to load challenge')
        setLoading(false)
        return
      }
      const data: ChallengeData = await res.json()
      setChallenge(data)
      prefetchMatchFigures(data.questions)
      setLoading(false)
      // Arriving from a challenge link skips the competitive unlock gate (W11).
      if (!data.isChallenger && !arrivedRef.current) {
        arrivedRef.current = true
        void fetch(`/api/competitive/async-challenge/${id}/arrive`, { method: 'POST' }).catch(() => {})
      }

      if (data.status === 'COMPLETED' || data.status === 'EXPIRED') {
        setPhase('results')
      } else if (data.canPlay) {
        setPhase('lobby')
      } else {
        // Can't play — show status
        setPhase('lobby')
      }
    } catch {
      setError('Failed to load challenge')
      setLoading(false)
    }
  }, [id])

  const fetchGuestView = useCallback(async () => {
    try {
      const res = await fetch(`/api/guest-challenge/${id}`, { cache: 'no-store' })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to load challenge')
        setLoading(false)
        return
      }
      const view: GuestView = await res.json()
      setGuestView(view)
      if (view.myResult) {
        setGuestResult({
          score: view.myResult.score,
          total: view.questionCount,
          challengerScore: view.challenger.score ?? 0,
          challengerName: view.challenger.name,
          outcome: view.myResult.outcome,
        })
        setPhase('results')
      } else {
        setPhase('lobby')
      }
      setLoading(false)
    } catch {
      setError('Failed to load challenge')
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    if (sessionStatus === 'authenticated') {
      let cancelled = false
      const run = async () => {
        // Just signed up after playing as a guest: save that result first.
        if (!claimTriedRef.current && (searchParams.get('claim') === '1' || hasGuestMarker())) {
          claimTriedRef.current = true
          const claimed = await claimGuestPlays()
          const mine = claimed.find((c) => c.originalId === id && c.challengeId && c.challengeId !== id)
          if (mine?.challengeId && !cancelled) {
            router.replace(`/competitive/async/${mine.challengeId}`)
            return
          }
        }
        if (!cancelled) await fetchChallenge()
      }
      const timeoutId = setTimeout(() => { void run() }, 0)
      return () => { cancelled = true; clearTimeout(timeoutId) }
    } else if (sessionStatus === 'unauthenticated') {
      const timeoutId = setTimeout(() => { void fetchGuestView() }, 0)
      return () => clearTimeout(timeoutId)
    }
  }, [sessionStatus, fetchChallenge, fetchGuestView, router, id, searchParams])

  // Key event: competitive_match_complete for the player who just played the
  // deciding turn (the recipient, or a challenger whose opponent already
  // played). A waiting challenge has no result yet; reopening a finished
  // challenge is not a completion.
  const playedHereRef = useRef(false)
  useEffect(() => {
    if (phase !== 'results' || !playedHereRef.current || !challenge || challenge.status !== 'COMPLETED') return
    const myId = challenge.isChallenger ? challenge.challenger.id : challenge.recipient?.id
    trackCompetitiveMatchComplete({
      matchId: `async-${challenge.id}`,
      mode: 'async',
      result: challenge.winnerId === null ? 'draw' : challenge.winnerId === myId ? 'win' : 'loss',
      isBot: false,
      isClassPool: false,
      topicSlug: challenge.topicSlug,
    })
  }, [phase, challenge])

  const submitAllAnswers = useCallback(async (finalAnswers?: typeof answers) => {
    setPhase('submitting')
    if (timerRef.current) clearInterval(timerRef.current)

    const answersToSubmit = finalAnswers || answersRef.current
    const elapsed = Date.now() - startTimeRef.current

    if (guestModeRef.current) {
      try {
        const res = await fetch(`/api/guest-challenge/${id}/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: answersToSubmit, totalTime: elapsed }),
        })
        const data = await res.json()
        if (!res.ok) {
          setError(data.error || 'Failed to submit')
          return
        }
        const result: GuestResult = {
          score: data.score,
          total: data.total,
          challengerScore: data.challengerScore,
          challengerName: data.challengerName,
          outcome: data.outcome,
        }
        setGuestResult(result)
        // A marker so the page claims this play after sign-up (the key itself is an httpOnly cookie).
        try { window.localStorage.setItem(guestResultStorageKey(id), JSON.stringify({ ...result, at: Date.now() })) } catch { /* storage blocked */ }
        setPhase('results')
      } catch {
        setError('Failed to submit answers')
      }
      return
    }

    try {
      const res = await fetch(`/api/competitive/async-challenge/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: answersToSubmit, totalTime: elapsed }),
      })
      if (res.ok) {
        playedHereRef.current = true
        // Refresh challenge data to get results
        await fetchChallenge()
        setPhase('results')
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to submit')
      }
    } catch {
      setError('Failed to submit answers')
    }
  }, [id, fetchChallenge])

  const startPlaying = useCallback((override?: { questions: Question[]; timeLimit: number; remaining?: number }) => {
    const questions = override?.questions ?? challenge?.questions
    const timeLimit = override?.timeLimit ?? challenge?.timeLimit
    if (!questions || !timeLimit) return
    setPhase('playing')
    setCurrentQuestion(0)
    setAnswers([])
    setSelectedAnswer(null)
    setLiveScore(0)
    setStreak(0)
    setAwaitingNext(false)
    // A resumed guest play keeps the server's clock (start route's `remaining`).
    const already = override?.remaining != null ? Math.max(0, timeLimit - override.remaining) : 0
    startTimeRef.current = Date.now() - already * 1000
    questionStartRef.current = Date.now()
    setTimeRemaining(timeLimit - already)

    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
      const remaining = Math.max(0, timeLimit - elapsed)
      setTimeRemaining(remaining)
      setTotalElapsed(Date.now() - startTimeRef.current)

      if (remaining <= 0) {
        // Time's up — auto-submit
        if (timerRef.current) clearInterval(timerRef.current)
        submitAllAnswers()
      }
    }, 250)
  }, [challenge, submitAllAnswers])

  // Clear feedback and move on to the next question (or submit after the last).
  // By the time this runs (Next click or the 800ms timeout), the just-recorded
  // answer has committed to state, so answersRef is always complete on submit.
  const advanceQuestion = useCallback(() => {
    setShowFeedback(false)
    setAwaitingNext(false)
    setSelectedAnswer(null)
    setSelfEmotion('neutral')

    if (challenge?.questions && currentQuestion + 1 < challenge.questions.length) {
      setCurrentQuestion(prev => prev + 1)
      questionStartRef.current = Date.now()
    } else {
      // Done — submit
      if (timerRef.current) clearInterval(timerRef.current)
      submitAllAnswers()
    }
  }, [challenge, currentQuestion, submitAllAnswers])

  const handleAnswer = useCallback((answerIndex: number) => {
    if (selectedAnswer !== null || !challenge?.questions) return
    setSelectedAnswer(answerIndex)

    const q = challenge.questions[currentQuestion]
    const correctIdx = q.answerIndex ?? q.correctAnswer ?? -1
    const isCorrect = answerIndex === correctIdx
    if (isCorrect) setLiveScore(prev => prev + 1)
    setStreak(prev => (isCorrect ? prev + 1 : 0))
    setSelfEmotion(isCorrect ? 'happy' : 'sad')

    const timeMs = Date.now() - questionStartRef.current

    setAnswers(prev => [...prev, { questionIndex: currentQuestion, answerIndex, timeMs }])
    setShowFeedback(true)

    // Wrong answer with an explanation: async play is self-paced, so hold on
    // this question and let the player read it before tapping Next. (The
    // overall countdown keeps running — reading time is the player's own.)
    if (!isCorrect && q.explanation) {
      setAwaitingNext(true)
      return
    }

    setTimeout(advanceQuestion, 800)
  }, [selectedAnswer, challenge, currentQuestion, advanceQuestion])



  // Signed in: the server starts this player's clock and sends the questions.
  // Coming back to an unfinished turn picks the same clock up again.
  const startTurn = useCallback(async () => {
    if (turnStarting) return
    setTurnStarting(true)
    try {
      const res = await fetch(`/api/competitive/async-challenge/${id}/start`, { method: 'POST' })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.reason || data.error || 'Could not start the challenge')
        return
      }
      const questions = data.questions as Question[]
      prefetchMatchFigures(questions)
      setChallenge(prev => (prev ? { ...prev, questions } : prev))
      startPlaying({ questions, timeLimit: data.timeLimit, remaining: data.remaining })
    } catch {
      setError('Could not start the challenge')
    } finally {
      setTurnStarting(false)
    }
  }, [id, turnStarting, startPlaying])

  // Guest: fetch the question set (starts the server clock), then play.
  const startGuestPlay = useCallback(async () => {
    if (!guestView || guestStarting) return
    setGuestStarting(true)
    try {
      const res = await fetch(`/api/guest-challenge/${id}/start`, { method: 'POST' })
      const data = await res.json()
      if (!res.ok) {
        if (data.code === 'ALREADY_PLAYED') { await fetchGuestView(); return }
        setError(data.error || 'Could not start the challenge')
        return
      }
      const questions = data.questions as Question[]
      prefetchMatchFigures(questions)
      setChallenge({
        id,
        topicSlug: guestView.topicSlug,
        courseSlug: null,
        questionCount: guestView.questionCount,
        timeLimit: data.timeLimit,
        status: 'WAITING_FOR_OPPONENT',
        expiresAt: '',
        challenger: { id: '', name: guestView.challenger.name, image: null, avatarData: guestView.challenger.avatarData },
        recipient: { id: 'guest', name: GUEST_NAME, image: null, avatarData: null },
        challengerScore: guestView.challenger.score ?? 0,
        challengerTime: guestView.challenger.timeMs,
        recipientScore: null,
        recipientTime: null,
        winnerId: null,
        completedAt: null,
        isChallenger: false,
        isRecipient: true,
        canPlay: true,
        questions,
      })
      startPlaying({ questions, timeLimit: data.timeLimit, remaining: data.remaining })
    } catch {
      setError('Could not start the challenge')
    } finally {
      setGuestStarting(false)
    }
  }, [guestView, guestStarting, id, fetchGuestView, startPlaying])

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  // Desktop shortcuts: same handler as a click, only while the tiles are live.
  const hkOptions = phase === 'playing' ? challenge?.questions?.[currentQuestion]?.options?.length ?? 0 : 0
  useAnswerHotkeys(phase === 'playing' && selectedAnswer === null, hkOptions, handleAnswer)

  if (loading || sessionStatus === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
        <div className="rounded-3xl border border-card-border bg-card p-8 max-w-md text-center shadow-sm">
          <p className="text-red-700 dark:text-red-400 text-lg mb-4">{error}</p>
          <button onClick={() => router.push('/competitive')} className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover">
            Back to Competitive
          </button>
        </div>
      </div>
    )
  }

  // === GUEST (signed out) lobby and results: W11 plan E1 ===
  if (guestMode && guestView && phase !== 'playing' && phase !== 'submitting') {
    return (
      <GuestChallengeScreen
        id={id}
        view={guestView}
        result={phase === 'results' ? guestResult : null}
        starting={guestStarting}
        onPlay={() => void startGuestPlay()}
      />
    )
  }

  if (!challenge) return null

  const topicLabel = TOPIC_LABELS[challenge.topicSlug] ||
    challenge.topicSlug.replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase())

  // === RESULTS PHASE ===
  if (phase === 'results') {
    const isCompleted = challenge.status === 'COMPLETED'
    const isExpired = challenge.status === 'EXPIRED'
    const isWaiting = challenge.status === 'WAITING_FOR_OPPONENT'

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isCompleted ? '🏆 Challenge Complete!' : isExpired ? '⏰ Challenge Expired' : '⏳ Waiting for Opponent'}
            </h1>
            <p className="text-muted-foreground">{topicLabel} · {challenge.questionCount} questions</p>
          </div>

          {/* Share link (for challenger waiting) */}
          {isWaiting && challenge.isChallenger && (
            <div className="bg-accent-subtle ring-1 ring-accent-light rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Share this challenge!</h3>
              <p className="text-muted-foreground text-sm mb-3">Send this link to a friend — they&apos;ll play the same questions and you&apos;ll see who scores higher.</p>
              <ShareLinkButton
                url={`${typeof window !== 'undefined' ? window.location.origin : ''}/competitive/async/${id}`}
                text={`I scored ${challenge.challengerScore}/${challenge.questionCount} on ${topicLabel}. Answer the same ${challenge.questionCount} questions and beat me (no account needed).`}
                label="Send to a friend"
                className="mb-3 w-full"
              />
              <div className="flex gap-2">
                <input
                  readOnly
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}/competitive/async/${id}`}
                  className="flex-1 px-3 py-2 bg-card border border-card-border rounded-lg text-foreground text-sm"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/competitive/async/${id}`)
                  }}
                  className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover text-sm font-medium whitespace-nowrap"
                >
                  Copy Link
                </button>
              </div>
            </div>
          )}

          {/* Scoreboard */}
          <div className="bg-card rounded-3xl border border-card-border p-6 mb-6 shadow-sm">
            <div className="grid grid-cols-2 gap-6">
              {/* Challenger */}
              <div className={`text-center p-4 rounded-xl ${isCompleted && challenge.winnerId === challenge.challenger.id ? 'bg-amber-50 border border-amber-300 dark:bg-amber-900/20 dark:border-amber-700' : 'bg-gray-50 dark:bg-gray-800/60'}`}>
                <div className="flex justify-center mb-2">
                  {challenge.challenger.avatarData ? (
                    <AvatarDisplay avatarData={challenge.challenger.avatarData as AvatarData} size={48} />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg">
                      {(challenge.challenger.name || '?')[0]}
                    </div>
                  )}
                </div>
                <p className="text-foreground font-semibold text-sm mb-1">{publicDisplayName(challenge.challenger.name, 'Challenger')}</p>
                <p className="text-3xl font-bold text-foreground">{challenge.challengerScore}/{challenge.questionCount}</p>
                {challenge.challengerTime != null && (
                  <p className="text-muted-foreground text-xs mt-1">{(challenge.challengerTime / 1000).toFixed(1)}s</p>
                )}
                {isCompleted && challenge.winnerId === challenge.challenger.id && (
                  <span className="inline-block mt-2 px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 text-xs rounded-full">Winner!</span>
                )}
              </div>

              {/* Recipient */}
              <div className={`text-center p-4 rounded-xl ${isCompleted && challenge.winnerId && challenge.winnerId !== challenge.challenger.id ? 'bg-amber-50 border border-amber-300 dark:bg-amber-900/20 dark:border-amber-700' : 'bg-gray-50 dark:bg-gray-800/60'}`}>
                <div className="flex justify-center mb-2">
                  {challenge.recipient?.avatarData ? (
                    <AvatarDisplay avatarData={challenge.recipient.avatarData as AvatarData} size={48} />
                  ) : challenge.recipient ? (
                    <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                      {(challenge.recipient.name || '?')[0]}
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-lg">?</div>
                  )}
                </div>
                <p className="text-foreground font-semibold text-sm mb-1">{challenge.recipient ? publicDisplayName(challenge.recipient.name, 'Opponent') : 'Waiting...'}</p>
                {challenge.recipientScore != null ? (
                  <p className="text-3xl font-bold text-foreground">{challenge.recipientScore}/{challenge.questionCount}</p>
                ) : (
                  <p className="text-xl text-muted-foreground">—</p>
                )}
                {challenge.recipientTime != null && (
                  <p className="text-muted-foreground text-xs mt-1">{(challenge.recipientTime / 1000).toFixed(1)}s</p>
                )}
                {isCompleted && challenge.winnerId && challenge.winnerId !== challenge.challenger.id && (
                  <span className="inline-block mt-2 px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 text-xs rounded-full">Winner!</span>
                )}
                {isCompleted && !challenge.winnerId && (
                  <span className="inline-block mt-2 px-2 py-0.5 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 text-xs rounded-full">Tie</span>
                )}
              </div>
            </div>
          </div>

          {/* Question-by-question breakdown (only when completed) */}
          {isCompleted && challenge.questions && challenge.challengerAnswers && challenge.recipientAnswers && (
            <div className="bg-card rounded-3xl border border-card-border p-6 mb-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground mb-4">Question Breakdown</h3>
              <div className="space-y-3">
                {(challenge.questions as Question[]).map((q, i) => {
                  const cAnswer = challenge.challengerAnswers?.find(a => a.questionIndex === i)
                  const rAnswer = challenge.recipientAnswers?.find(a => a.questionIndex === i)
                  return (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-card-border last:border-0">
                      <span className="text-muted-foreground text-sm w-6">Q{i + 1}</span>
                      <p className="flex-1 text-foreground text-sm truncate" dangerouslySetInnerHTML={{
                        __html: renderRichText(q.question || q.prompt || `Question ${i + 1}`)
                      }} />
                      <div className="flex gap-4">
                        <span className={`text-sm font-medium ${cAnswer?.correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                          {cAnswer?.correct ? '✓' : '✗'}
                        </span>
                        <span className={`text-sm font-medium ${rAnswer?.correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                          {rAnswer?.correct ? '✓' : '✗'}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {challenge.unrated && !challenge.unratedGuestClaim && (
            <p className="mb-4 text-center text-xs text-muted-foreground">
              {isCompleted ? 'Challenge links are for fun, so no rating changed.' : 'Challenge links are for fun: they do not change ratings.'}
            </p>
          )}
          {isCompleted && challenge.unratedGuestClaim && (
            <p className="mb-4 text-center text-xs text-muted-foreground">
              Played before signing up, so this result is unrated: no ladder rating changed.
            </p>
          )}

          {/* W11 plan E2: a personal result card for the share sheet. */}
          {isCompleted && (challenge.isChallenger || challenge.isRecipient) && challenge.recipientScore != null && (
            <ShareResult
              kind="match"
              challengeId={challenge.id}
              courseSlug={challenge.courseSlug ?? undefined}
              className="mb-6"
            />
          )}

          {/* Someone else already answered this open link: start a new round instead. */}
          {isCompleted && !challenge.isChallenger && !challenge.isRecipient && (
            <NewRoundPanel topicSlug={challenge.topicSlug} challengerId={challenge.challenger.id} challengerName={publicDisplayName(challenge.challenger.name, 'them')} />
          )}

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push('/competitive')}
              className="px-6 py-3 rounded-xl border border-card-border bg-card text-foreground font-semibold hover:border-accent hover:text-accent"
            >
              Back to Competitive
            </button>
          </div>

          {isCompleted && (
            <RematchPanel
              challenge={challenge}
              currentUserId={challenge.isChallenger ? challenge.challenger.id : (challenge.recipient?.id ?? '')}
            />
          )}
        </div>
      </div>
    )
  }

  // === LOBBY PHASE ===
  if (phase === 'lobby') {
    const isWaitingForMe = challenge.canPlay && !challenge.isChallenger
    const isMyTurn = challenge.canPlay

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
        <div className="max-w-lg w-full">
          <div className="bg-card rounded-3xl border border-card-border p-8 text-center shadow-sm">
            <div className="text-5xl mb-4">⚔️</div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Async Challenge</h1>
            <p className="text-muted-foreground mb-6">{topicLabel} · {challenge.questionCount} questions · {Math.floor(challenge.timeLimit / 60)}min</p>

            {challenge.isChallenger && challenge.status === 'CHALLENGER_PLAYING' && (
              <>
                <p className="text-muted-foreground mb-6">You created this challenge. Play your round first, then share the link with a friend!</p>
                <button
                  onClick={() => void startTurn()}
                  disabled={turnStarting}
                  className="w-full py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent-hover text-lg transition-colors"
                >
                  Start Playing
                </button>
              </>
            )}

            {isWaitingForMe && (
              <>
                <div className="flex items-center justify-center gap-3 mb-4">
                  {challenge.challenger.avatarData ? (
                    <AvatarDisplay avatarData={challenge.challenger.avatarData as AvatarData} size={40} />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                      {(challenge.challenger.name || '?')[0]}
                    </div>
                  )}
                  <span className="text-foreground font-semibold">{publicDisplayName(challenge.challenger.name, 'Someone')}</span>
                  <span className="text-muted-foreground">challenged you!</span>
                </div>
                <p className="text-muted-foreground text-sm mb-6">Answer the same {challenge.questionCount} questions and see who scores higher. You have {Math.floor(challenge.timeLimit / 60)} minutes.</p>
                <button
                  onClick={() => void startTurn()}
                  disabled={turnStarting}
                  className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 text-lg transition-colors"
                >
                  Accept & Play
                </button>
              </>
            )}

            {!isMyTurn && challenge.status === 'WAITING_FOR_OPPONENT' && !challenge.isChallenger && (
              <p className="text-muted-foreground">This challenge is waiting for an opponent. If you&apos;re logged in, you can accept it!</p>
            )}

            <button
              onClick={() => router.push('/competitive')}
              className="mt-4 text-muted-foreground hover:text-accent text-sm"
            >
              ← Back to Competitive
            </button>
          </div>
        </div>
      </div>
    )
  }

  // === PLAYING PHASE ===
  if (phase === 'playing' && challenge.questions) {
    const q = challenge.questions[currentQuestion]
    const progress = ((currentQuestion) / challenge.questions.length) * 100
    const correctIdx = q.answerIndex ?? q.correctAnswer ?? -1

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-3 pb-8 sm:px-4">
        <div className="mx-auto max-w-2xl">
          {/* Top bar */}
          <div className="sticky top-16 z-20 -mx-3 mb-4 px-3 pt-2 sm:mx-0 sm:px-0">
            <div className="rounded-2xl border border-card-border bg-card/95 p-3 shadow-sm backdrop-blur sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  {/* Your avatar reacts to each answer, same as in a live match. */}
                  <span className="inline-flex shrink-0 rounded-full bg-card p-0.5 ring-2 ring-accent">
                    <AvatarDisplay
                      avatarData={(challenge.isChallenger ? challenge.challenger.avatarData : challenge.recipient?.avatarData) as AvatarData}
                      size={40}
                      emotion={selfEmotion}
                      className="rounded-full"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">{topicLabel}</p>
                    <p className="text-xs font-semibold text-muted-foreground">📬 Async · Q{currentQuestion + 1}/{challenge.questions.length}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {streak >= 2 && (
                    <span
                      key={`streak-${streak}`}
                      className="animate-celebration-pop inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-sm font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                    >
                      🔥 {streak}
                    </span>
                  )}
                  <span key={`score-${liveScore}`} className={`text-right ${liveScore > 0 ? 'animate-celebration-pop' : ''}`}>
                    <span className="block text-2xl font-black tabular-nums text-accent">{liveScore}</span>
                    <span className="block text-[11px] font-semibold text-muted-foreground">correct</span>
                  </span>
                  <MatchClock remaining={timeRemaining} total={challenge.timeLimit} />
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div className="h-full rounded-full bg-brand-gradient transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          {/* Question */}
          <QuestionCard questionIndex={currentQuestion} counter={`Question ${currentQuestion + 1} of ${challenge.questions.length}`}>
            <MatchFigure figureRef={q.figureRef} />
            <div
              data-qa="question-stem"
              className="overflow-x-auto text-lg font-semibold leading-relaxed text-foreground sm:text-xl"
              dangerouslySetInnerHTML={{
                __html: renderRichText(q.question || q.prompt || '')
              }}
            />

            {/* Options */}
            <div className={`mt-5 grid gap-2.5 sm:gap-3 ${answerGridClass(q.options)}`}>
              {q.options?.map((opt, i) => {
                const isSelected = selectedAnswer === i
                const isCorrect = i === correctIdx
                const state: AnswerState = showFeedback && isCorrect ? 'correct'
                  : showFeedback && isSelected ? 'incorrect'
                  : isSelected ? 'selected'
                  : 'idle'
                return (
                  <AnswerTile
                    key={i}
                    index={i}
                    letter={String.fromCharCode(65 + i)}
                    state={state}
                    onClick={() => handleAnswer(i)}
                    disabled={selectedAnswer !== null}
                  >
                    <span dangerouslySetInnerHTML={{ __html: renderRichText(opt) }} />
                  </AnswerTile>
                )
              })}
            </div>

            {/* Wrong-answer explanation + Next (self-paced, so reading is safe) */}
            {awaitingNext && q.explanation && (
              <div className="mt-5 animate-fadeIn rounded-2xl bg-accent-subtle p-4 ring-1 ring-accent-light">
                <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                  Explanation
                </p>
                <div
                  className="overflow-x-auto text-sm leading-relaxed text-foreground"
                  dangerouslySetInnerHTML={{ __html: renderRichText(q.explanation) }}
                />
                <button
                  onClick={advanceQuestion}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-2.5 font-semibold text-white transition-colors hover:from-accent-hover hover:to-accent-secondary-hover"
                >
                  {currentQuestion + 1 < challenge.questions.length ? 'Next question' : 'Finish & submit'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </QuestionCard>
        </div>
      </div>
    )
  }

  // === SUBMITTING ===
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4" />
        <p className="text-muted-foreground">Submitting your answers...</p>
      </div>
    </div>
  )
}

// === Rematch Panel ===
interface RematchTopic { slug: string; title: string; completed: boolean; masteryLevel: number }
interface RematchUnit { name: string; slug: string; topics: RematchTopic[] }
interface RematchTopicsResponse { courseSlug: string; courseName: string; units: RematchUnit[] }

function RematchPanel({
  challenge,
  currentUserId,
}: {
  challenge: ChallengeData
  currentUserId: string
}) {
  const router = useRouter()
  const opponent = challenge.isChallenger ? challenge.recipient : challenge.challenger
  const opponentId = opponent?.id
  const [open, setOpen] = useState(false)
  const [topicsData, setTopicsData] = useState<RematchTopicsResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!opponent || !opponentId || opponentId === currentUserId) return null

  const courseSlug = challenge.courseSlug

  const handleOpen = async () => {
    setOpen(true)
    if (!courseSlug) {
      setError('Could not determine the course for this challenge — pick a topic from the competitive hub instead.')
      return
    }
    if (topicsData) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/competitive/course-topics?course=${encodeURIComponent(courseSlug)}`)
      if (!res.ok) throw new Error('Failed to load topics')
      const data: RematchTopicsResponse = await res.json()
      setTopicsData(data)
    } catch {
      setError('Could not load topics. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSend = async () => {
    if (!selected || submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/competitive/async-challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug: selected, recipientId: opponentId }),
      })
      const data = await res.json()
      if (!res.ok || !data.challengeId) throw new Error(data.error || 'Failed to create rematch')
      router.push(`/competitive/async/${data.challengeId}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create rematch')
      setSubmitting(false)
    }
  }

  return (
    <div className="mt-6 rounded-3xl border border-card-border bg-card p-6 shadow-sm">
      {!open ? (
        <div className="text-center">
          <h3 className="text-lg font-bold text-foreground mb-1">Get them back?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Send <span className="font-semibold text-foreground">{publicDisplayName(opponent.name, 'your opponent')}</span> another challenge on a topic you choose.
          </p>
          <button
            onClick={handleOpen}
            className="px-8 py-3 bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover text-white font-bold rounded-xl text-lg shadow-lg transition-all"
          >
            🔁 Rematch {publicDisplayName(opponent.name, 'them').split(' ')[0]}
          </button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground">Pick a topic for {publicDisplayName(opponent.name, 'them').split(' ')[0]}</h3>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-accent text-sm">Cancel</button>
          </div>

          {loading && (
            <div className="text-center py-6 text-muted-foreground text-sm">Loading topics…</div>
          )}

          {error && (
            <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 dark:bg-red-900/30 dark:border-red-800 dark:text-red-200 text-sm">{error}</div>
          )}

          {topicsData && (
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {topicsData.units.map(unit => {
                const completedTopics = unit.topics.filter(t => t.completed)
                if (completedTopics.length === 0) return null
                return (
                  <div key={unit.slug}>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">{unit.name}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {completedTopics.map(topic => {
                        const isSel = selected === topic.slug
                        return (
                          <button
                            key={topic.slug}
                            onClick={() => setSelected(topic.slug)}
                            className={`text-left text-sm px-3 py-2 rounded-lg border transition-all ${isSel ? 'border-accent bg-accent-subtle text-foreground ring-1 ring-accent' : 'border-card-border bg-card text-foreground hover:border-accent-muted'}`}
                          >
                            {topic.title}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
              {topicsData.units.every(u => u.topics.every(t => !t.completed)) && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Complete more lessons in this course to unlock topics for a rematch.
                </p>
              )}
            </div>
          )}

          <button
            onClick={handleSend}
            disabled={!selected || submitting}
            className="mt-5 w-full py-3 bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {submitting ? 'Creating rematch…' : selected ? 'Send Rematch →' : 'Pick a topic'}
          </button>
        </div>
      )}
    </div>
  )
}

// === Guest (signed-out) screen: W11 plan E1 ===
function GuestChallengeScreen({
  id,
  view,
  result,
  starting,
  onPlay,
}: {
  id: string
  view: GuestView
  result: GuestResult | null
  starting: boolean
  onPlay: () => void
}) {
  const callbackUrl = `/competitive/async/${id}?claim=1`
  const signUp = signUpUrl({ callbackUrl, reason: 'competitive' })
  const signIn = signInUrl({ callbackUrl, reason: 'competitive' })
  const name = view.challenger.name
  const subject = view.subject || humanizeTopicSlug(view.topicSlug)

  if (result) {
    const headline = guestResultHeadline(result.outcome, result.challengerName, result.score, result.challengerScore)
    const won = result.outcome === 'win'
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
        <div className="max-w-lg w-full overflow-hidden rounded-3xl border border-card-border bg-card text-center shadow-sm">
          <div className="bg-brand-gradient-br px-6 py-8 text-white">
            <div className="text-5xl mb-3" aria-hidden="true">{won ? '🏆' : result.outcome === 'tie' ? '🤝' : '⚔️'}</div>
            <h1 className="text-3xl font-black tracking-tight">{headline}</h1>
            <p className="mt-2 text-white">{subject} · {result.total} questions</p>
          </div>
          <div className="space-y-3 p-6">
            <p className="text-foreground font-semibold">
              {won
                ? `Sign up to save your win and challenge ${name} back.`
                : `Sign up to save your score and challenge ${name} to a rematch.`}
            </p>
            <p className="text-sm text-muted-foreground">
              Your result is kept on this device for 30 days. Creating a free account adds it to your profile (unrated, since you played as a guest).
            </p>
            <Link
              href={signUp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary py-3 font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover"
            >
              <UserPlus className="h-5 w-5" aria-hidden="true" /> Sign up to save it
            </Link>
            <Link href={signIn} className="block text-sm font-medium text-muted-foreground hover:text-accent">
              I already have an account
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const blocked = !view.guestPlayable
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="max-w-lg w-full rounded-3xl border border-card-border bg-card p-8 text-center shadow-sm">
        <div className="mb-4 flex justify-center">
          <AvatarDisplay avatarData={view.challenger.avatarData as AvatarData} size={64} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-1">{name} challenged you</h1>
        <p className="text-muted-foreground mb-5">{subject} · {view.questionCount} questions · {Math.floor(view.timeLimit / 60)} min</p>
        {view.challenger.score != null && (
          <div className="mx-auto mb-6 inline-flex flex-col rounded-2xl bg-accent-subtle px-6 py-3 ring-1 ring-accent-light">
            <span className="text-3xl font-black tabular-nums text-accent">{view.challenger.score}/{view.questionCount}</span>
            <span className="text-xs font-semibold text-muted-foreground">score to beat</span>
          </div>
        )}
        {blocked ? (
          <>
            <p className="text-muted-foreground mb-5">
              {view.status === 'EXPIRED'
                ? 'This challenge has expired.'
                : view.reserved
                  ? 'This challenge was sent to one player. Sign in to see it.'
                  : `${name} has not finished their round yet. Check back in a few minutes.`}
            </p>
            <Link href={signIn} className="block w-full rounded-xl border border-card-border bg-card py-3 font-semibold text-foreground hover:border-accent hover:text-accent">
              Sign in
            </Link>
          </>
        ) : (
          <>
            <button
              onClick={onPlay}
              disabled={starting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary py-3 text-lg font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover disabled:opacity-60"
            >
              <Swords className="h-5 w-5" aria-hidden="true" />
              {starting ? 'Loading questions…' : view.inProgress ? 'Keep playing' : 'Play now'}
            </button>
            <p className="mt-3 text-sm text-muted-foreground">
              No account needed: you play as &quot;{GUEST_NAME}&quot; and we don&apos;t ask for your name or email. The clock starts when you tap Play.
            </p>
            <Link href={signIn} className="mt-4 block text-sm font-medium text-muted-foreground hover:text-accent">
              Have an account? Sign in to play
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

// === A new round when someone else already answered an open link ===
function NewRoundPanel({ topicSlug, challengerId, challengerName }: { topicSlug: string; challengerId: string; challengerName: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const start = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/competitive/async-challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, recipientId: challengerId }),
      })
      const data = await res.json()
      if (!res.ok || !data.challengeId) throw new Error(data.error || 'Could not create a challenge')
      router.push(`/competitive/async/${data.challengeId}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create a challenge')
      setBusy(false)
    }
  }
  return (
    <div className="mb-6 rounded-3xl border border-card-border bg-card p-6 text-center shadow-sm">
      <h3 className="text-lg font-bold text-foreground mb-1">Someone already answered this link</h3>
      <p className="text-sm text-muted-foreground mb-4">Play a fresh round on the same topic and send it to {challengerName}.</p>
      <button
        onClick={start}
        disabled={busy}
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-secondary text-white font-bold disabled:opacity-60"
      >
        {busy ? 'Creating…' : `Challenge ${challengerName}`}
      </button>
      {error && <p className="mt-3 text-sm text-red-700 dark:text-red-400">{error}</p>}
    </div>
  )
}
