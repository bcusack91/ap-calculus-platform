/**
 * Class battle scoring (Plan E11.5). Pure functions, no Prisma.
 *
 *   class score = mean of each participant's BEST score (as a percent)
 *                 x participation (participants / roster, capped at 1)
 *
 * so a big class cannot win on headcount and a small class cannot win by
 * fielding only its strongest student. Callers pass only ELIGIBLE attempts
 * and roster sizes: bots (User.isBot), demo students (User.isDemo) and staff
 * never count (see server.ts).
 */

export interface AttemptLike {
  userId: string
  score: number
  answered: number
  startedAt: Date
  completedAt: Date | null
}

export interface BestScore {
  userId: string
  /** Correct answers in the student's best attempt. */
  score: number
  /** When the best score was reached (completion, else start), for MVP tie-breaks. */
  achievedAt: Date
  /** First time the student started any attempt (for stable "Student N" numbers). */
  firstStartedAt: Date
  attempts: number
}

/** Each student's best attempt. Attempts with no answers are not participation. */
export function bestScores(attempts: AttemptLike[]): BestScore[] {
  const byUser = new Map<string, BestScore>()
  for (const a of attempts) {
    if (a.answered < 1) continue
    const at = a.completedAt ?? a.startedAt
    const cur = byUser.get(a.userId)
    if (!cur) {
      byUser.set(a.userId, { userId: a.userId, score: a.score, achievedAt: at, firstStartedAt: a.startedAt, attempts: 1 })
      continue
    }
    cur.attempts += 1
    if (a.startedAt < cur.firstStartedAt) cur.firstStartedAt = a.startedAt
    if (a.score > cur.score || (a.score === cur.score && at < cur.achievedAt)) {
      cur.score = a.score
      cur.achievedAt = at
    }
  }
  return [...byUser.values()]
}

export interface SideScore {
  roster: number
  participants: number
  /** 0..1, participants / roster capped at 1 (0 for an empty roster). */
  participation: number
  /** Mean of best scores as a percent of the question count (0..100). */
  meanPercent: number
  /** meanPercent x participation, one decimal (0..100). */
  classScore: number
}

const round1 = (n: number) => Math.round(n * 10) / 10

export function participationFactor(participants: number, roster: number): number {
  if (roster <= 0 || participants <= 0) return 0
  return Math.min(1, participants / roster)
}

export function sideScore(best: BestScore[], rosterSize: number, questionCount: number): SideScore {
  const participants = best.length
  const roster = Math.max(0, Math.floor(rosterSize))
  const participation = participationFactor(participants, roster)
  const meanPercent =
    participants > 0 && questionCount > 0
      ? best.reduce((s, b) => s + Math.min(1, Math.max(0, b.score / questionCount)), 0) / participants * 100
      : 0
  return {
    roster,
    participants,
    participation: Math.round(participation * 1000) / 1000,
    meanPercent: round1(meanPercent),
    classScore: round1(meanPercent * participation),
  }
}

/** Index of the winning side, or null for a tie (scores within 0.05 points). */
export function winningSide(scores: number[]): number | null {
  if (scores.length < 2) return null
  let best = 0
  for (let i = 1; i < scores.length; i++) if (scores[i] > scores[best]) best = i
  const tied = scores.some((s, i) => i !== best && Math.abs(s - scores[best]) < 0.05)
  return tied ? null : best
}

/** Highest best score; ties go to whoever reached it first. Null with no participants. */
export function mvpOf(best: BestScore[]): BestScore | null {
  let mvp: BestScore | null = null
  for (const b of best) {
    if (!mvp || b.score > mvp.score || (b.score === mvp.score && b.achievedAt < mvp.achievedAt)) mvp = b
  }
  return mvp
}

/**
 * Stable "Student N" numbers for one side: participants in the order they
 * first started (then by id). Numbers never reveal roster order or names.
 */
export function studentNumbers(best: BestScore[]): Map<string, number> {
  const sorted = [...best].sort(
    (a, b) => a.firstStartedAt.getTime() - b.firstStartedAt.getTime() || (a.userId < b.userId ? -1 : 1),
  )
  return new Map(sorted.map((b, i) => [b.userId, i + 1]))
}

/** How another class's student is shown: "Westfield HS · Student 14". */
export function anonymousStudentLabel(sideLabel: string, n: number): string {
  return `${sideLabel} · Student ${n}`
}
