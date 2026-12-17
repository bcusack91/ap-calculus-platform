import { EXIT_POOL as englishSentenceStructure } from '@/data/exit-quizzes/lesson-built/act-english-sentence-structure-act'
import { EXIT_POOL as englishCommas } from '@/data/exit-quizzes/lesson-built/act-english-commas-act'
import { EXIT_POOL as englishPunctuationMarks } from '@/data/exit-quizzes/lesson-built/act-english-punctuation-marks-act'
import { EXIT_POOL as englishAgreement } from '@/data/exit-quizzes/lesson-built/act-english-agreement-act'
import { EXIT_POOL as englishVerbsModifiers } from '@/data/exit-quizzes/lesson-built/act-english-verbs-modifiers-act'
import { EXIT_POOL as englishWordChoiceConcision } from '@/data/exit-quizzes/lesson-built/act-english-word-choice-concision-act'
import { EXIT_POOL as englishTransitionsOrganization } from '@/data/exit-quizzes/lesson-built/act-english-transitions-organization-act'
import { EXIT_POOL as englishAddingDeletingPurpose } from '@/data/exit-quizzes/lesson-built/act-english-adding-deleting-purpose-act'
import { EXIT_POOL as englishPacingStrategy } from '@/data/exit-quizzes/lesson-built/act-english-pacing-strategy-act'
import { EXIT_POOL as readingMainIdeaSummary } from '@/data/exit-quizzes/lesson-built/act-reading-main-idea-summary-act'
import { EXIT_POOL as readingDetailsRelationships } from '@/data/exit-quizzes/lesson-built/act-reading-details-relationships-act'
import { EXIT_POOL as readingInferences } from '@/data/exit-quizzes/lesson-built/act-reading-inferences-act'
import { EXIT_POOL as readingWordsInContext } from '@/data/exit-quizzes/lesson-built/act-reading-words-in-context-act'
import { EXIT_POOL as readingPurposeToneView } from '@/data/exit-quizzes/lesson-built/act-reading-purpose-tone-view-act'
import { EXIT_POOL as readingStructureFunction } from '@/data/exit-quizzes/lesson-built/act-reading-structure-function-act'
import { EXIT_POOL as readingPairedArguments } from '@/data/exit-quizzes/lesson-built/act-reading-paired-arguments-act'
import { EXIT_POOL as readingPassageGenres } from '@/data/exit-quizzes/lesson-built/act-reading-passage-genres-act'
import { EXIT_POOL as readingPacingStrategy } from '@/data/exit-quizzes/lesson-built/act-reading-pacing-strategy-act'
import type { LessonExitItem } from '@/data/exit-quizzes/lesson-built'
import { diagnosticItemKey } from '@/lib/ap-topic-canonical'
import type { UnitPoolQuestion } from '@/lib/unit-tests/engine'

/**
 * The ACT English and Reading unit tests' questions, taken from the rebuilt
 * one-hour topics' exit pools (owner, Dec 2026: the questions written for the
 * old lessons were too easy). A fixed part of each pool, so a student keeps
 * plenty of exit-quiz questions the unit tests never show.
 */
const POOLS: [section: 'english' | 'reading', topic: string, pool: readonly LessonExitItem[]][] = [
  ['english', 'act-english-sentence-structure-act', englishSentenceStructure],
  ['english', 'act-english-commas-act', englishCommas],
  ['english', 'act-english-punctuation-marks-act', englishPunctuationMarks],
  ['english', 'act-english-agreement-act', englishAgreement],
  ['english', 'act-english-verbs-modifiers-act', englishVerbsModifiers],
  ['english', 'act-english-word-choice-concision-act', englishWordChoiceConcision],
  ['english', 'act-english-transitions-organization-act', englishTransitionsOrganization],
  ['english', 'act-english-adding-deleting-purpose-act', englishAddingDeletingPurpose],
  ['english', 'act-english-pacing-strategy-act', englishPacingStrategy],
  ['reading', 'act-reading-main-idea-summary-act', readingMainIdeaSummary],
  ['reading', 'act-reading-details-relationships-act', readingDetailsRelationships],
  ['reading', 'act-reading-inferences-act', readingInferences],
  ['reading', 'act-reading-words-in-context-act', readingWordsInContext],
  ['reading', 'act-reading-purpose-tone-view-act', readingPurposeToneView],
  ['reading', 'act-reading-structure-function-act', readingStructureFunction],
  ['reading', 'act-reading-paired-arguments-act', readingPairedArguments],
  ['reading', 'act-reading-passage-genres-act', readingPassageGenres],
  ['reading', 'act-reading-pacing-strategy-act', readingPacingStrategy],
]

/** Questions per topic, by difficulty: four versions' worth plus the review after a test. */
const MIX = { easy: 3, medium: 6, hard: 5 } as const
const LEVEL = { easy: 0, medium: 1, hard: 2 } as const

const taken = new Set<string>() // a few sentences are in two topics' pools

export const ACT_ENGLISH_READING_POOL: UnitPoolQuestion[] = POOLS.flatMap(([section, topic, pool]) =>
  (Object.keys(MIX) as (keyof typeof MIX)[]).flatMap((level) =>
    pool
      .filter((q) => q.difficulty === level && q.yield !== 'LOW')
      .map((q) => ({ q, key: diagnosticItemKey(q.question) }))
      .sort((a, b) => (a.key < b.key ? -1 : 1))
      .filter(({ key }) => !taken.has(key))
      .slice(0, MIX[level])
      .map(({ q, key }) => {
        taken.add(key)
        return { question: q.question, options: [...q.options], correctAnswer: q.correctAnswer, explanation: q.explanation, domain: section, topicSlug: topic, level: LEVEL[level] }
      }),
  ),
)
