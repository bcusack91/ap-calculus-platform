/**
 * The MCAT diagnostic's standalone questions are exam-style discretes, each
 * labelled with the lesson to study on a miss. Guards:
 * - every authored discrete is well formed and names a live MCAT topic
 * - the diagnostic no longer serves the one-line recall banks or the
 *   templated figure / feedback-loop items
 * - every science question served resolves to a lesson (or is a passage
 *   question answerable from the passage alone)
 */
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'
import { MCAT_DIAGNOSTIC_DISCRETES } from '@/data/mcat-practice/diagnostic-discretes'
import { generateMCATDiagnosticTest } from '@/data/mcat-practice/diagnostic-generator'
import { diagnosticQuestionTopic, passageTagKey } from '@/lib/mcat-studied-split'
import TAGS from '@/data/mcat-practice/diagnostic-topic-tags.json'

const TOPICS = new Set<string>(JSON.parse(readFileSync(path.join(process.cwd(), 'scripts/mcat-diagnostic-tags/topics.json'), 'utf8')))
/** Recall banks the diagnostic used to borrow; they must never be served again. */
const RETIRED_BANKS = new Set([
  'mcat-general-chemistry', 'mcat-organic-chemistry', 'mcat-physics-mechanics', 'mcat-physics-electricity',
  'mcat-biochemistry', 'mcat-biology', 'mcat-organ-systems', 'mcat-genetics-evolution', 'mcat-psychology-sociology',
])

describe('MCAT diagnostic discretes', { timeout: 120_000 }, () => {
  it('are well formed and labelled with a live lesson', () => {
    expect(MCAT_DIAGNOSTIC_DISCRETES.length).toBeGreaterThanOrEqual(300)
    const ids = new Set<string>()
    for (const q of MCAT_DIAGNOSTIC_DISCRETES) {
      expect(ids.has(q.id), `duplicate ${q.id}`).toBe(false)
      ids.add(q.id)
      expect(TOPICS.has(q.topic), `${q.id} topic ${q.topic}`).toBe(true)
      expect(q.options, q.id).toHaveLength(4)
      expect(new Set(q.options).size, `${q.id} options`).toBe(4)
      expect([0, 1, 2, 3], q.id).toContain(q.correctAnswer)
      expect(['easy', 'medium', 'hard'], q.id).toContain(q.difficulty)
      expect(diagnosticQuestionTopic({ id: q.id, question: q.question, domain: q.domain }), `${q.id} tag`).toBe(q.topic)
    }
  })

  it('serves only passages, authored discretes and application banks, all labelled', async () => {
    const tags = TAGS as Record<string, string>
    for (let i = 0; i < 12; i++) {
      const { questions } = await generateMCATDiagnosticTest()
      for (const q of questions) {
        expect(['figure-analysis', 'feedback-loop-reasoning'], q.id).not.toContain(q.family)
        if (q.passage) {
          if (q.domain !== 'cars') expect(tags[passageTagKey(q.id)!], `${q.id} passage tag`).toBeTruthy()
          continue
        }
        expect(RETIRED_BANKS.has(q.sourceSlug), `${q.id} from retired bank ${q.sourceSlug}`).toBe(false)
        expect(diagnosticQuestionTopic(q), `${q.id} lesson`).toBeTruthy()
      }
    }
  })
})
