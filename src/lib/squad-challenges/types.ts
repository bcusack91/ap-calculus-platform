/** JSON shapes the squad-challenge API returns (shared by routes and client components). */
import type { BoardRow, ChallengeBar, ChallengePhase, PlayStatus } from './core'

/** One challenge in the squad page's list. */
export interface SquadChallengeSummary {
  id: string
  subject: string
  questionCount: number
  phase: ChallengePhase
  /** "You" for the viewer's own post; otherwise the poster's public name. */
  posterName: string
  isPoster: boolean
  bar: ChallengeBar | null
  /** Finished plays by current members (including the poster). */
  played: number
  /** The viewer's own play, if any. */
  yourStatus: PlayStatus | null
  yourScore: number | null
  expiresAt: string
  createdAt: string
}

export interface ReviewItem {
  question: string
  options: string[]
  correctIndex: number
  yourIndex: number | null
  correct: boolean
  explanation?: string
  figureRef?: string
}

/** The challenge page. */
export interface SquadChallengeView extends SquadChallengeSummary {
  squadId: string
  squadName: string
  timeLimit: number
  board: BoardRow[]
  memberCount: number
  /** The viewer may press Play (or resume a play in progress). */
  canPlay: boolean
  /** Why not, when canPlay is false and the viewer hasn't played. */
  cantPlayReason: string | null
  /** Only after the viewer finished: their questions and answers. */
  review: ReviewItem[] | null
}

/** Per-squad line for the dashboard card. */
export interface SquadOpenChallenges {
  open: number
  /** Open challenges the viewer has not played yet. */
  toPlay: number
  /** The newest open challenge the viewer has not played (for the link). */
  nextId: string | null
  nextSubject: string | null
}
