/**
 * Exit quizzes of the SAT Reading and Writing topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts). Each topic draws:
 *
 *  - the OFFICIAL-FORMAT items of the old pools that test what its lesson
 *    teaches (sat-split-pools.json, sorted item by item on 2026-12-07 by
 *    reading each stem; an item belongs to exactly one topic). Rule-recall,
 *    strategy and terminology items, items on points the lessons leave out
 *    (who/whom, pronoun case, sentence-type names) and items with a debatable
 *    key are in no topic. On 2026-12-14 (site review) 33 more sorted items
 *    were taken out: old lesson checks with a non-SAT stem ("Best evidence
 *    that...:", "The central idea is:"), several questions on one passage,
 *    or a one-sentence text with no passage;
 *  - the items written for the topic where the old pools were thin or where
 *    those 33 items left a gap (sat-rw-authored/<slug>.json; each written
 *    item is a short text plus an official-style stem, literary quotations
 *    checked against Project Gutenberg);
 *  - its share of the 700-800 tiers, blended in by index.ts through
 *    hardTierFor, which reads the same JSON file.
 *
 * The old pools are untouched: the practice tests, the diagnostic, the
 * 700-800 twins and most Core Skills twins still draw from them under the old
 * slugs. Five Core Skills twins whose old pool held no official-format item
 * serve their own pools instead (sat-core-skills-rw.ts).
 */
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import { generateExitQuiz as readingComprehension } from './sat-reading-comprehension'
import { generateExitQuiz as centralIdeas } from './sat-central-ideas-details'
import { generateExitQuiz as commandEvidence } from './sat-command-evidence'
import { generateExitQuiz as textualEvidence } from './sat-finding-textual-evidence'
import { generateExitQuiz as vocabulary } from './sat-vocabulary-context'
import { generateExitQuiz as textStructure } from './sat-text-structure-purpose'
import { generateExitQuiz as crossText } from './sat-cross-text-connections'
import { generateExitQuiz as effectiveLanguage } from './sat-effective-language-use'
import { generateExitQuiz as grammarUsage } from './sat-grammar-usage'
import { generateExitQuiz as grammarConventions } from './sat-grammar-conventions'
import { generateExitQuiz as subjectVerb } from './sat-subject-verb-agreement'
import { generateExitQuiz as sentenceStructure } from './sat-sentence-structure'
import { generateExitQuiz as pronounAgreement } from './sat-pronoun-agreement'
import inferencesAuthored from './sat-rw-authored/sat-inferences.json'
import evidenceTextualAuthored from './sat-rw-authored/sat-evidence-textual.json'
import evidenceQuantitativeAuthored from './sat-rw-authored/sat-evidence-quantitative.json'
import wordsMeaningAuthored from './sat-rw-authored/sat-words-in-context-meaning.json'
import textPurposeAuthored from './sat-rw-authored/sat-text-purpose.json'
import centralIdeasAuthored from './sat-rw-authored/sat-central-ideas.json'
import crossTextAgreementAuthored from './sat-rw-authored/sat-cross-text-agreement.json'
import boundariesClausesAuthored from './sat-rw-authored/sat-boundaries-clauses.json'
import agreementAuthored from './sat-rw-authored/sat-agreement.json'
import verbsModifiersAuthored from './sat-rw-authored/sat-verbs-modifiers-parallelism.json'
import { makeSplitExitQuiz, type SplitDraw as Draw, type SplitTier } from './sat-split-core'

/** Only the pools that hold an official-format item (transitions, both punctuation pools: none). */
const BASE_POOLS: Record<string, Draw> = {
  'sat-reading-comprehension': readingComprehension as Draw,
  'sat-central-ideas-details': centralIdeas as Draw,
  'sat-command-evidence': commandEvidence as Draw,
  'sat-finding-textual-evidence': textualEvidence as Draw,
  'sat-vocabulary-context': vocabulary as Draw,
  'sat-text-structure-purpose': textStructure as Draw,
  'sat-cross-text-connections': crossText as Draw,
  'sat-effective-language-use': effectiveLanguage as Draw,
  'sat-grammar-usage': grammarUsage as Draw,
  'sat-grammar-conventions': grammarConventions as Draw,
  'sat-subject-verb-agreement': subjectVerb as Draw,
  'sat-sentence-structure': sentenceStructure as Draw,
  'sat-pronoun-agreement': pronounAgreement as Draw,
}

type AuthoredItem = { id: string; question: string; options: string[]; correctIndex: number; explanation: string; difficulty: string }

const authored = (items: AuthoredItem[], category: string): ExitQuizQuestion[] =>
  items.map((q) => ({ id: q.id, question: q.question, options: [...q.options], correctIndex: q.correctIndex, explanation: q.explanation, category, difficulty: q.difficulty as SplitTier }))

/** Items written for a topic (2026-12-07, more on 2026-12-14), by topic slug. */
export const SAT_RW_AUTHORED: Record<string, ExitQuizQuestion[]> = {
  'sat-central-ideas': authored(centralIdeasAuthored, 'Central Ideas'),
  'sat-inferences': authored(inferencesAuthored, 'Inferences'),
  'sat-evidence-textual': authored(evidenceTextualAuthored, 'Command of Evidence: Textual'),
  'sat-evidence-quantitative': authored(evidenceQuantitativeAuthored, 'Command of Evidence: Quantitative'),
  'sat-words-in-context-meaning': authored(wordsMeaningAuthored, 'Words in Context'),
  'sat-text-purpose': authored(textPurposeAuthored, 'Text Structure and Purpose'),
  'sat-cross-text-agreement': authored(crossTextAgreementAuthored, 'Cross-Text Connections'),
  'sat-boundaries-clauses': authored(boundariesClausesAuthored, 'Sentence Boundaries'),
  'sat-agreement': authored(agreementAuthored, 'Pronoun Usage'),
  'sat-verbs-modifiers-parallelism': authored(verbsModifiersAuthored, 'Parallel Structure'),
}

export const generateExitQuiz = makeSplitExitQuiz(BASE_POOLS, {
  authored: SAT_RW_AUTHORED,
  fillTieredFromHardTier: true,
  // The two craft pools tag each item with the part of the OLD seven-part
  // lesson that taught it; that number means nothing in the new lessons.
  adapt: (q) => {
    const rest = { ...q }
    delete rest.partNumber
    return rest
  },
})
