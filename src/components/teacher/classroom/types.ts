import type { AssignmentStatsData, SubmissionRow } from '@/components/teacher/AssignmentResults'
import type { EntranceQuizResult, ExitQuizResult } from '@/components/teacher/QuizResultsSections'
import type { ConfirmRequest } from '@/components/teacher/ConfirmDialog'

/** Shapes the class page reads from /api/teacher/classrooms/[id] and friends. */

export interface Member {
  id: string
  isActive: boolean
  joinedAt: string
  /** Has this student ever signed in (see src/lib/student-activity.ts)? */
  signedIn?: boolean
  /** Newest study activity (lessons, quizzes, diagnostics, flashcards). */
  lastActiveAt?: string | null
  user: { id: string; name: string | null; email: string | null; image: string | null }
}

export interface Assignment {
  id: string
  title: string
  type: string
  topicSlug: string | null
  topicSlugs: string[] | null
  courseSlug?: string | null
  unitId?: string | null
  flashcardSetId?: string | null
  dueDate: string | null
  requiredScore: number | null
  maxAttempts: number | null
  /** null = whole class; set when the assignment targets a classroom group. */
  groupId?: string | null
  group?: { id: string; name: string } | null
  createdAt: string
  _count: { submissions: number }
}

export interface Competition {
  id: string
  title: string
  topicSlug: string
  gameMode: string
  status: string
  scheduledAt: string
  endsAt: string
  duration: number
  _count: { participants: number }
}

export interface ClassroomDetail {
  id: string
  name: string
  description: string | null
  joinCode: string
  subject: string | null
  grade: string | null
  section: string | null
  isActive: boolean
  /** The teacher's demo class (sample data, src/lib/demo-class). */
  isDemo?: boolean
  isOwner?: boolean
  coTeachers?: { id: string; user: { id: string; name: string | null; email: string | null } }[]
  createdAt: string
  members: Member[]
  assignments: Assignment[]
  competitions: Competition[]
}

export interface ClassroomPerformanceData {
  classSummary: {
    avgMastery: number
    totalTopicsCompleted: number
    avgAssignmentScore: number | null
    avgStreak: number
  }
  students: {
    userId: string
    name: string
    email: string | null
    topicStats: { completed: number; started: number; avgMastery: number }
    assignmentStats: { completed: number; total: number; avgScore: number | null }
    streak: { current: number; longest: number; lastActive: string | null }
    exitQuizzes?: ExitQuizResult[]
    entranceQuizzes?: EntranceQuizResult[]
  }[]
}

/** Real per-assignment progress from the assignments GET route. */
export interface AssignmentDetail {
  stats: AssignmentStatsData
  submissions: SubmissionRow[]
}

/** Callbacks every panel shares with the page. */
export interface PanelContext {
  classroomId: string
  /** Open the accessible confirm dialog. */
  confirm: (req: ConfirmRequest) => void
  /** Show a background failure in the page's error banner. */
  reportError: (message: string) => void
}

export const inputCls =
  'w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white'
