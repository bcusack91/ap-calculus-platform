'use client'

import { Flame } from 'lucide-react'
import type { GoalProgress, GroupStreak } from '@/lib/squads/logic'
import { SQUAD_GOAL_UNIT } from '@/lib/squads/constants'

/** Client timezone offset for the squad API (Date#getTimezoneOffset convention). */
export function squadTz(): number {
  return new Date().getTimezoneOffset()
}

export function goalUnit(goal: Pick<GoalProgress, 'type'>, n: number): string {
  const u = SQUAD_GOAL_UNIT[goal.type]
  return n === 1 ? u.one : u.many
}

export function GoalBar({ goal, compact = false }: { goal: GoalProgress; compact?: boolean }) {
  return (
    <div>
      <div className={`flex items-baseline justify-between ${compact ? 'text-xs' : 'text-sm'} mb-1`}>
        <span className="font-medium text-gray-900 dark:text-white">
          {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goalUnit(goal, goal.target)}
        </span>
        <span className="text-gray-500 dark:text-gray-400">{goal.done ? 'Goal reached' : `${goal.percent}%`}</span>
      </div>
      <div
        className={`w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700 ${compact ? 'h-2' : 'h-3'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={goal.percent}
        aria-label="Weekly squad goal"
      >
        <div
          className={`h-full rounded-full transition-all ${goal.done ? 'bg-emerald-500' : 'bg-accent'}`}
          style={{ width: `${goal.percent}%` }}
        />
      </div>
    </div>
  )
}

export function StreakPill({ streak }: { streak: GroupStreak }) {
  const active = streak.current > 0
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
        active
          ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
      }`}
      title={`A day counts when ${streak.threshold} or more members study for at least 5 minutes.`}
    >
      <Flame className="h-3.5 w-3.5" aria-hidden />
      {streak.current} day{streak.current === 1 ? '' : 's'}
    </span>
  )
}

/** Initials-only avatar: squads never show profile photos. */
export function SquadAvatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const initial = (name.trim()[0] ?? '?').toUpperCase()
  const dims = size === 'sm' ? 'h-7 w-7 text-xs' : 'h-9 w-9 text-sm'
  return (
    <span
      className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full bg-accent-light font-semibold text-accent-hover dark:bg-accent-light/30 dark:text-accent-muted`}
      aria-hidden
    >
      {initial}
    </span>
  )
}
