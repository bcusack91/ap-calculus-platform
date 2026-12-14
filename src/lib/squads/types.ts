/** JSON shapes the squad API returns (shared by routes and client components). */
import type { GoalProgress, GroupStreak, LeaderboardRow } from './logic'
import type { SquadReactionKindValue, SquadRoleValue } from './constants'

export interface SquadMemberView {
  userId: string
  /** studentPublicName: alias or first name only. */
  name: string
  role: SquadRoleValue
  isYou: boolean
  minutesThisWeek: number
  questionsThisWeek: number
  studiedToday: boolean
}

export interface SquadReactionView {
  id: string
  kind: SquadReactionKindValue
  fromName: string
  /** null = cheered the whole squad. */
  toName: string | null
  toYou: boolean
  createdAt: string
}

export interface SquadView {
  id: string
  name: string
  code: string
  yourRole: SquadRoleValue
  createdAt: string
  weekStart: string
  goal: GoalProgress
  streak: GroupStreak
  members: SquadMemberView[]
  leaderboard: LeaderboardRow[]
  reactions: SquadReactionView[]
  reactionsLeftToday: number
  maxMembers: number
}

export interface SquadSummary {
  id: string
  name: string
  yourRole: SquadRoleValue
  memberCount: number
  goal: GoalProgress
  streak: GroupStreak
  studiedToday: number
  yourRank: number
}
