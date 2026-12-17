import { EXIT_POOL as englishSentenceStructure } from '@/data/exit-quizzes/lesson-built/act-english-sentence-structure-act'
import { EXIT_POOL as englishCommas } from '@/data/exit-quizzes/lesson-built/act-english-commas-act'
import { EXIT_POOL as englishPunctuationMarks } from '@/data/exit-quizzes/lesson-built/act-english-punctuation-marks-act'
import { EXIT_POOL as englishAgreement } from '@/data/exit-quizzes/lesson-built/act-english-agreement-act'
import { EXIT_POOL as englishVerbsModifiers } from '@/data/exit-quizzes/lesson-built/act-english-verbs-modifiers-act'
import { EXIT_POOL as englishWordChoiceConcision } from '@/data/exit-quizzes/lesson-built/act-english-word-choice-concision-act'
import { EXIT_POOL as englishTransitionsOrganization } from '@/data/exit-quizzes/lesson-built/act-english-transitions-organization-act'
import { EXIT_POOL as englishAddingDeletingPurpose } from '@/data/exit-quizzes/lesson-built/act-english-adding-deleting-purpose-act'
import { EXIT_POOL as englishPacingStrategy } from '@/data/exit-quizzes/lesson-built/act-english-pacing-strategy-act'
import { EXIT_POOL as numbersFractionsPercents } from '@/data/exit-quizzes/lesson-built/act-numbers-fractions-percents-act'
import { EXIT_POOL as ratiosRatesProportions } from '@/data/exit-quizzes/lesson-built/act-ratios-rates-proportions-act'
import { EXIT_POOL as exponentsRoots } from '@/data/exit-quizzes/lesson-built/act-exponents-roots-act'
import { EXIT_POOL as linearEquationsInequalities } from '@/data/exit-quizzes/lesson-built/act-linear-equations-inequalities-act'
import { EXIT_POOL as systemsWordProblems } from '@/data/exit-quizzes/lesson-built/act-systems-word-problems-act'
import { EXIT_POOL as linesCoordinatePlane } from '@/data/exit-quizzes/lesson-built/act-lines-coordinate-plane-act'
import { EXIT_POOL as quadraticsPolynomials } from '@/data/exit-quizzes/lesson-built/act-quadratics-polynomials-act'
import { EXIT_POOL as functionsPool } from '@/data/exit-quizzes/lesson-built/act-functions-act'
import { EXIT_POOL as rationalRadicalExpressions } from '@/data/exit-quizzes/lesson-built/act-rational-radical-expressions-act'
import { EXIT_POOL as exponentialsLogarithms } from '@/data/exit-quizzes/lesson-built/act-exponentials-logarithms-act'
import { EXIT_POOL as sequencesMatricesComplex } from '@/data/exit-quizzes/lesson-built/act-sequences-matrices-complex-act'
import { EXIT_POOL as anglesTrianglesPolygons } from '@/data/exit-quizzes/lesson-built/act-angles-triangles-polygons-act'
import { EXIT_POOL as circlesAreaVolume } from '@/data/exit-quizzes/lesson-built/act-circles-area-volume-act'
import { EXIT_POOL as rightTriangleTrig } from '@/data/exit-quizzes/lesson-built/act-right-triangle-trig-act'
import { EXIT_POOL as unitCircleTrigGraphs } from '@/data/exit-quizzes/lesson-built/act-unit-circle-trig-graphs-act'
import { EXIT_POOL as statisticsData } from '@/data/exit-quizzes/lesson-built/act-statistics-data-act'
import { EXIT_POOL as countingProbability } from '@/data/exit-quizzes/lesson-built/act-counting-probability-act'
import { EXIT_POOL as mathPacingStrategy } from '@/data/exit-quizzes/lesson-built/act-math-pacing-strategy-act'
import { EXIT_POOL as readingMainIdeaSummary } from '@/data/exit-quizzes/lesson-built/act-reading-main-idea-summary-act'
import { EXIT_POOL as readingDetailsRelationships } from '@/data/exit-quizzes/lesson-built/act-reading-details-relationships-act'
import { EXIT_POOL as readingInferences } from '@/data/exit-quizzes/lesson-built/act-reading-inferences-act'
import { EXIT_POOL as readingWordsInContext } from '@/data/exit-quizzes/lesson-built/act-reading-words-in-context-act'
import { EXIT_POOL as readingPurposeToneView } from '@/data/exit-quizzes/lesson-built/act-reading-purpose-tone-view-act'
import { EXIT_POOL as readingStructureFunction } from '@/data/exit-quizzes/lesson-built/act-reading-structure-function-act'
import { EXIT_POOL as readingPairedArguments } from '@/data/exit-quizzes/lesson-built/act-reading-paired-arguments-act'
import { EXIT_POOL as readingPassageGenres } from '@/data/exit-quizzes/lesson-built/act-reading-passage-genres-act'
import { EXIT_POOL as readingPacingStrategy } from '@/data/exit-quizzes/lesson-built/act-reading-pacing-strategy-act'
import { EXIT_POOL as scienceTablesGraphs } from '@/data/exit-quizzes/lesson-built/act-science-tables-graphs-act'
import { EXIT_POOL as scienceTrendsPredictions } from '@/data/exit-quizzes/lesson-built/act-science-trends-predictions-act'
import { EXIT_POOL as scienceCombiningFigures } from '@/data/exit-quizzes/lesson-built/act-science-combining-figures-act'
import { EXIT_POOL as scienceExperimentalDesign } from '@/data/exit-quizzes/lesson-built/act-science-experimental-design-act'
import { EXIT_POOL as scienceResearchSummaries } from '@/data/exit-quizzes/lesson-built/act-science-research-summaries-act'
import { EXIT_POOL as scienceConflictingViewpoints } from '@/data/exit-quizzes/lesson-built/act-science-conflicting-viewpoints-act'
import { EXIT_POOL as scienceEvaluatingHypotheses } from '@/data/exit-quizzes/lesson-built/act-science-evaluating-hypotheses-act'
import { EXIT_POOL as scienceBackgroundKnowledge } from '@/data/exit-quizzes/lesson-built/act-science-background-knowledge-act'
import { EXIT_POOL as scienceMathUnits } from '@/data/exit-quizzes/lesson-built/act-science-math-units-act'
import { EXIT_POOL as sciencePacingStrategy } from '@/data/exit-quizzes/lesson-built/act-science-pacing-strategy-act'
import type { ActSection } from '@/lib/act-rebuild-topics'
import type { LessonExitItem } from '@/data/exit-quizzes/lesson-built'
import { diagnosticItemKey } from '@/lib/ap-topic-canonical'
import type { UnitPoolQuestion } from '@/lib/unit-tests/engine'

/**
 * The ACT unit tests' questions, taken from the rebuilt one-hour topics' exit
 * pools (owner, Dec 2026: the old English and Reading questions were too easy,
 * and the old Math and Science ones were nearly all filed under one topic, so
 * the review after a test could not target anything). A fixed part of each
 * pool, so a student keeps plenty of exit-quiz questions the unit tests never
 * show.
 */
const POOLS: [section: ActSection, topic: string, pool: readonly LessonExitItem[]][] = [
  ['english', 'act-english-sentence-structure-act', englishSentenceStructure],
  ['english', 'act-english-commas-act', englishCommas],
  ['english', 'act-english-punctuation-marks-act', englishPunctuationMarks],
  ['english', 'act-english-agreement-act', englishAgreement],
  ['english', 'act-english-verbs-modifiers-act', englishVerbsModifiers],
  ['english', 'act-english-word-choice-concision-act', englishWordChoiceConcision],
  ['english', 'act-english-transitions-organization-act', englishTransitionsOrganization],
  ['english', 'act-english-adding-deleting-purpose-act', englishAddingDeletingPurpose],
  ['english', 'act-english-pacing-strategy-act', englishPacingStrategy],
  ['math', 'act-numbers-fractions-percents-act', numbersFractionsPercents],
  ['math', 'act-ratios-rates-proportions-act', ratiosRatesProportions],
  ['math', 'act-exponents-roots-act', exponentsRoots],
  ['math', 'act-linear-equations-inequalities-act', linearEquationsInequalities],
  ['math', 'act-systems-word-problems-act', systemsWordProblems],
  ['math', 'act-lines-coordinate-plane-act', linesCoordinatePlane],
  ['math', 'act-quadratics-polynomials-act', quadraticsPolynomials],
  ['math', 'act-functions-act', functionsPool],
  ['math', 'act-rational-radical-expressions-act', rationalRadicalExpressions],
  ['math', 'act-exponentials-logarithms-act', exponentialsLogarithms],
  ['math', 'act-sequences-matrices-complex-act', sequencesMatricesComplex],
  ['math', 'act-angles-triangles-polygons-act', anglesTrianglesPolygons],
  ['math', 'act-circles-area-volume-act', circlesAreaVolume],
  ['math', 'act-right-triangle-trig-act', rightTriangleTrig],
  ['math', 'act-unit-circle-trig-graphs-act', unitCircleTrigGraphs],
  ['math', 'act-statistics-data-act', statisticsData],
  ['math', 'act-counting-probability-act', countingProbability],
  ['math', 'act-math-pacing-strategy-act', mathPacingStrategy],
  ['reading', 'act-reading-main-idea-summary-act', readingMainIdeaSummary],
  ['reading', 'act-reading-details-relationships-act', readingDetailsRelationships],
  ['reading', 'act-reading-inferences-act', readingInferences],
  ['reading', 'act-reading-words-in-context-act', readingWordsInContext],
  ['reading', 'act-reading-purpose-tone-view-act', readingPurposeToneView],
  ['reading', 'act-reading-structure-function-act', readingStructureFunction],
  ['reading', 'act-reading-paired-arguments-act', readingPairedArguments],
  ['reading', 'act-reading-passage-genres-act', readingPassageGenres],
  ['reading', 'act-reading-pacing-strategy-act', readingPacingStrategy],
  ['science', 'act-science-tables-graphs-act', scienceTablesGraphs],
  ['science', 'act-science-trends-predictions-act', scienceTrendsPredictions],
  ['science', 'act-science-combining-figures-act', scienceCombiningFigures],
  ['science', 'act-science-experimental-design-act', scienceExperimentalDesign],
  ['science', 'act-science-research-summaries-act', scienceResearchSummaries],
  ['science', 'act-science-conflicting-viewpoints-act', scienceConflictingViewpoints],
  ['science', 'act-science-evaluating-hypotheses-act', scienceEvaluatingHypotheses],
  ['science', 'act-science-background-knowledge-act', scienceBackgroundKnowledge],
  ['science', 'act-science-math-units-act', scienceMathUnits],
  ['science', 'act-science-pacing-strategy-act', sciencePacingStrategy],
]

/** Questions per topic, by difficulty: four versions' worth plus the review after a test. */
const MIX = { easy: 3, medium: 6, hard: 5 } as const
const LEVEL = { easy: 0, medium: 1, hard: 2 } as const

const taken = new Set<string>() // a few sentences are in two topics' pools

export const ACT_REBUILT_POOL: UnitPoolQuestion[] = POOLS.flatMap(([section, topic, pool]) =>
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
