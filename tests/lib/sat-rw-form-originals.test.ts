/**
 * Old Reading and Writing items corrected on 2026-12-16: everything serves the
 * corrected text except the frozen practice-test forms, which must keep the
 * text they were built with (their fingerprints: sat-form-v2/v3/v4 tests).
 */
import { describe, it, expect } from 'vitest'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { hardTierFor, hardTierForForms } from '@/data/exit-quizzes/sat-hard-tier'
import {
  SAT_FORM_ORIGINALS_STILL_ON_V4,
  SAT_RW_FORM_ORIGINALS,
  SAT_TIER_FORM_ORIGINALS_2026_12_16,
} from '@/data/exit-quizzes/sat-rw-form-originals'
import { satFormCandidateIds } from '@/data/sat-practice/test-generator'
import { SAT_FORM_V4_EXCLUDED } from '@/data/sat-practice/form-v4-exclusions'

const POOLS = [
  'sat-grammar-conventions',
  'sat-grammar-usage',
  'sat-subject-verb-agreement',
  'sat-effective-language-use',
  'sat-vocabulary-context',
  'sat-punctuation',
  'sat-punctuation-commas-semicolons',
  'sat-pronoun-agreement',
]
const textOf = (q: { question: string; options: string[]; explanation: string }) => JSON.stringify([q.question, [...q.options].sort(), q.explanation])
const originalTexts = Object.values(SAT_RW_FORM_ORIGINALS).map((o) => textOf({ question: o.question, options: [o.correct, ...o.wrong], explanation: o.explanation }))

describe('corrected SAT Reading and Writing items', () => {
  it('serves no original text outside the frozen forms, and every one inside them', async () => {
    const draw = async (frozenForms: boolean) =>
      new Set((await Promise.all(POOLS.map((s) => generateExitQuiz(s, 400, undefined, 7, { frozenForms })))).flat().map(textOf))
    const live = await draw(false)
    const frozen = await draw(true)
    expect(originalTexts.filter((t) => live.has(t))).toEqual([])
    expect(originalTexts.filter((t) => !frozen.has(t))).toEqual([])
  })

  it('does the same for the 700-800 tier', () => {
    for (const [id, original] of Object.entries(SAT_TIER_FORM_ORIGINALS_2026_12_16)) {
      const slug = id.replace(/-hard-\d+$/, '')
      const now = hardTierFor(slug).find((q) => q.id === id)!
      expect(now.options, id).not.toEqual(original.options)
      expect(new Set(now.options).size, id).toBe(4)
      expect(hardTierForForms(slug).find((q) => q.id === id), id).toEqual(original)
    }
  })

  it('lists the originals form v4 still draws, for the next form version to exclude', async () => {
    const candidates = await satFormCandidateIds()
    for (const [item, id] of Object.entries(SAT_FORM_ORIGINALS_STILL_ON_V4)) {
      expect(candidates.has(id), item).toBe(true)
      expect(SAT_FORM_V4_EXCLUDED.has(id), item).toBe(false)
    }
  })
})
