import { describe, expect, it } from 'vitest'
import type { MCATPassage } from '@/data/mcat/types'
import { COMPETITIVE_PASSAGES } from '@/data/mcat/competitive-passages/passages'
import { ALL_MCAT_PASSAGES } from '@/data/mcat/passages'
import { accuracyMatchWinner, accuracySide } from '@/lib/accuracy-match'
import {
  isMcatPassageSlug,
  passageGameMode,
  passageIdOf,
  passageMatchQuestions,
  passageSectionInfo,
  passageSectionOf,
  passageSlug,
  passageSlugLabel,
  passageTimeLimitSeconds,
  passagesForSection,
  pickPassage,
  publicCompetitivePassage,
} from '@/lib/mcat-passage-match'

const q = (correctAnswer: number) => ({
  question: 'Which result supports the hypothesis?',
  options: ['one', 'two', 'three', 'four'] as [string, string, string, string],
  correctAnswer,
  explanation: 'Because of Table 1.',
})
const passage = (id: string, section: MCATPassage['section'], n = 5): MCATPassage => ({
  id, section, discipline: 'test', title: `Passage ${id}`, passageText: 'First paragraph.\n\nSecond paragraph.', figure: '**Table 1.**\n\n| a | b |\n|---|---|\n| 1 | 2 |',
  questions: Array.from({ length: n }, (_, i) => q(i % 4)),
})
const BANK = [passage('a', 'chem-phys'), passage('b', 'chem-phys', 6), passage('c', 'cars', 6)]

describe('passage mode slugs', () => {
  it('names one slug per section and recognises only those', () => {
    expect(passageSlug('chem-phys')).toBe('mcat-passage-chem-phys')
    expect(passageSectionOf('mcat-passage-cars')).toBe('cars')
    expect(isMcatPassageSlug('mcat-passage-bio-biochem')).toBe(true)
    for (const other of ['mcat', 'mcat-section-chem-phys', 'mcat-passage-', 'mcat-passage-nope', 'multi:mcat-passage-cars,mcat', '', null, undefined]) {
      expect(isMcatPassageSlug(other)).toBe(false)
    }
    expect(passageSlugLabel('mcat-passage-psych-soc')).toBe('MCAT passage · Psych/Soc')
    expect(passageSlugLabel('mcat')).toBeNull()
  })

  it('forces Accuracy Challenge on a passage slug and leaves other slugs alone', () => {
    expect(passageGameMode('mcat-passage-cars', 'SPEED_RACE')).toBe('ACCURACY_CHALLENGE')
    expect(passageGameMode('mcat-passage-cars', 'CHAOS')).toBe('ACCURACY_CHALLENGE')
    expect(passageGameMode('mcat', 'SPEED_RACE')).toBe('SPEED_RACE')
  })
})

describe('the passage clock follows the real exam pace', () => {
  it('gives 8 minutes for 5 science questions, 9.5 for 6, and 10 for 6 CARS questions', () => {
    expect(passageTimeLimitSeconds('chem-phys', 5)).toBe(480)
    expect(passageTimeLimitSeconds('bio-biochem', 6)).toBe(570)
    expect(passageTimeLimitSeconds('cars', 6)).toBe(600)
  })
  it('never drops under the 5 minute floor the Accuracy clock has always had', () => {
    expect(passageTimeLimitSeconds('psych-soc', 1)).toBe(300)
  })
})

describe('choosing and serving a passage', () => {
  it('picks from the right section, preferring one neither player has seen', () => {
    expect(passagesForSection('chem-phys', BANK).map((p) => p.id)).toEqual(['a', 'b'])
    for (let i = 0; i < 20; i++) expect(pickPassage('chem-phys', ['a'], BANK)?.id).toBe('b')
    expect(pickPassage('cars', [], BANK)?.id).toBe('c')
    expect(pickPassage('psych-soc', [], BANK)).toBeNull()
  })

  it('when every passage has been seen, serves the one seen longest ago', () => {
    // most recent first: b was played last, a before that
    expect(pickPassage('chem-phys', ['b', 'c', 'a'], BANK)?.id).toBe('a')
    expect(pickPassage('chem-phys', ['a', 'b'], BANK)?.id).toBe('b')
  })

  it('serves every question of the passage in written order, options unshuffled, tagged with the passage', () => {
    const qs = passageMatchQuestions(BANK[1])
    expect(qs).toHaveLength(6)
    expect(qs.map((x) => x.correctAnswer)).toEqual([0, 1, 2, 3, 0, 1])
    expect(qs.every((x) => x.passageId === 'b' && x.answerIndex === x.correctAnswer)).toBe(true)
    expect(qs[0].options).toEqual(['one', 'two', 'three', 'four'])
    expect(passageIdOf(qs)).toBe('b')
    expect(passageIdOf([{ question: 'discrete' } as { passageId?: unknown }])).toBeNull()
    expect(passageIdOf(null)).toBeNull()
  })

  it('sends the browser the reading only: no questions, keys or explanations', () => {
    const pub = publicCompetitivePassage('a', BANK)
    expect(pub).toEqual({ id: 'a', section: 'chem-phys', sectionShort: 'Chem/Phys', title: 'Passage a', passageText: BANK[0].passageText, figure: BANK[0].figure })
    expect(JSON.stringify(pub)).not.toMatch(/correctAnswer|explanation|Table 1\.'|options/)
    expect(publicCompetitivePassage('missing', BANK)).toBeNull()
  })

  it('reports each section for the picker, with the clock of its typical passage', () => {
    const info = passageSectionInfo(BANK)
    expect(info.map((i) => [i.section, i.passages])).toEqual([['chem-phys', 2], ['cars', 1], ['bio-biochem', 0], ['psych-soc', 0]])
    expect(info[1]).toMatchObject({ slug: 'mcat-passage-cars', short: 'CARS', typicalSeconds: 600 })
  })
})

describe('a passage match is decided by accuracy alone', () => {
  const side = (correct: number, answered: number, at: number) =>
    accuracySide(Array.from({ length: answered }, (_, i) => ({ correct: i < correct, at: at + i })), 6)

  it('more correct answers wins, as in any Accuracy Challenge', () => {
    expect(accuracyMatchWinner(side(5, 6, 9000), side(4, 6, 100), { accuracyOnly: true })).toBe('player1')
  })
  it('equal correct answers is a tie, however fast or complete either player was', () => {
    expect(accuracyMatchWinner(side(4, 6, 100), side(4, 6, 9000), { accuracyOnly: true })).toBeNull()
    expect(accuracyMatchWinner(side(4, 6, 100), side(4, 5, 100), { accuracyOnly: true })).toBeNull()
  })
  it('leaves the discrete rule untouched: the faster finish still breaks a tie', () => {
    expect(accuracyMatchWinner(side(4, 6, 100), side(4, 6, 9000))).toBe('player1')
  })
})

describe('the competitive passage bank', () => {
  it('is well formed', () => {
    const ids = new Set<string>()
    for (const p of COMPETITIVE_PASSAGES) {
      expect(ids.has(p.id), `duplicate id ${p.id}`).toBe(false)
      ids.add(p.id)
      expect(p.id.startsWith('comp-'), p.id).toBe(true)
      expect(p.questions.length, p.id).toBeGreaterThanOrEqual(5)
      expect(p.questions.length, p.id).toBeLessThanOrEqual(7)
      for (const item of p.questions) {
        expect(item.options, p.id).toHaveLength(4)
        expect(new Set(item.options).size, p.id).toBe(4)
        expect(item.correctAnswer >= 0 && item.correctAnswer <= 3, p.id).toBe(true)
        expect(item.explanation.length, p.id).toBeGreaterThan(20)
      }
    }
  })

  it('shares nothing with the diagnostic and full-length passage bank', () => {
    const testIds = new Set(ALL_MCAT_PASSAGES.map((p) => p.id))
    const testTitles = new Set(ALL_MCAT_PASSAGES.map((p) => p.title.trim().toLowerCase()))
    for (const p of COMPETITIVE_PASSAGES) {
      expect(testIds.has(p.id), p.id).toBe(false)
      expect(testTitles.has(p.title.trim().toLowerCase()), p.title).toBe(false)
    }
  })
})
