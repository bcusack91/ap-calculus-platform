/**
 * Squads: small student-made study groups (replacing the old Study Groups,
 * which were stored as Classroom rows and gave students teacher rights).
 *
 * Child safety (most users are minors): no free-text chat. Members can only
 * send the fixed reactions below, report, leave, and (owner) remove.
 */

/** Most members one squad can hold. */
export const SQUAD_MAX_MEMBERS = 8

/** Most active (non-archived) squads one student can belong to. */
export const SQUAD_MAX_PER_USER = 5

/** Invite codes: 6 characters, no look-alikes (0/O, 1/I). */
export const SQUAD_CODE_LENGTH = 6
export const SQUAD_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** A member "studied" on a day with at least this much active time (5 min). */
export const SQUAD_STUDIED_DAY_MIN_SECONDS = 300

/** How far back the group streak is computed. */
export const SQUAD_STREAK_LOOKBACK_DAYS = 60

/** Reactions one member can send in one squad per day. */
export const SQUAD_REACTIONS_PER_DAY = 30

/** Report notes are capped and only ever shown to admins. */
export const SQUAD_REPORT_NOTE_MAX = 500

export type SquadGoalTypeValue = 'QUESTIONS' | 'MINUTES'
export type SquadRoleValue = 'OWNER' | 'MEMBER'
export type SquadReactionKindValue = 'CHEER' | 'FIRE' | 'CLAP' | 'STRONG'
export type SquadReportReasonValue = 'INAPPROPRIATE_NAME' | 'HARASSMENT' | 'SPAM' | 'OTHER'

export const SQUAD_DEFAULT_GOAL: { type: SquadGoalTypeValue; target: number } = {
  type: 'MINUTES',
  target: 300,
}

/** Allowed weekly goal range per goal type (inclusive). */
export const SQUAD_GOAL_LIMITS: Record<SquadGoalTypeValue, { min: number; max: number }> = {
  MINUTES: { min: 30, max: 5000 },
  QUESTIONS: { min: 10, max: 10000 },
}

/** Suggested weekly goals shown as one-tap presets. */
export const SQUAD_GOAL_PRESETS: Record<SquadGoalTypeValue, number[]> = {
  MINUTES: [120, 300, 600, 1000],
  QUESTIONS: [100, 250, 500, 1000],
}

export const SQUAD_GOAL_UNIT: Record<SquadGoalTypeValue, { one: string; many: string }> = {
  MINUTES: { one: 'minute', many: 'minutes' },
  QUESTIONS: { one: 'question', many: 'questions' },
}

export const SQUAD_REACTIONS: readonly { kind: SquadReactionKindValue; emoji: string; label: string }[] = [
  { kind: 'CHEER', emoji: '🎉', label: 'Cheer' },
  { kind: 'FIRE', emoji: '🔥', label: 'On fire' },
  { kind: 'CLAP', emoji: '👏', label: 'Nice work' },
  { kind: 'STRONG', emoji: '💪', label: 'Keep going' },
]

export const SQUAD_REACTION_KINDS: readonly SquadReactionKindValue[] = SQUAD_REACTIONS.map((r) => r.kind)

export const SQUAD_REPORT_REASONS: readonly { reason: SquadReportReasonValue; label: string }[] = [
  { reason: 'INAPPROPRIATE_NAME', label: 'Inappropriate name' },
  { reason: 'HARASSMENT', label: 'Bullying or harassment' },
  { reason: 'SPAM', label: 'Spam' },
  { reason: 'OTHER', label: 'Something else' },
]

export const SQUAD_REPORT_REASON_VALUES: readonly SquadReportReasonValue[] = SQUAD_REPORT_REASONS.map((r) => r.reason)
