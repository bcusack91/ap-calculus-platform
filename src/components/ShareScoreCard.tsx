'use client'

import ShareResult from '@/components/ShareResult'

interface ShareScoreCardProps {
  score: number
  total: number
  subject: string
  type: 'quiz' | 'exam' | 'competitive' | 'flashcards'
}

/**
 * Score preview plus a share button (plan E2). The link it shares is a
 * personal result card (/share/<token>) rather than the page URL, and it
 * opens the phone's share sheet where there is one. No names in the text;
 * the card shows the student's public first name or alias (none under 13).
 */
export default function ShareScoreCard({ score, total, subject, type }: ShareScoreCardProps) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🌟' : pct >= 50 ? '💪' : '📈'
  const label = type === 'exam' ? `${subject} practice exam` : subject

  return (
    <div className="mt-6 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-accent-subtle to-blue-50 dark:from-accent-light/20 dark:to-blue-900/20">
      <div className="text-center mb-3">
        <span className="text-3xl" aria-hidden="true">{emoji}</span>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">Share your score</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-3 text-center shadow-sm">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{subject}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{pct}%</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{score} / {total} correct</p>
      </div>

      <ShareResult kind="diagnostic" subject={label} score={score} other={total} label="Share" />
    </div>
  )
}
