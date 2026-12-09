/**
 * "On topics you've studied" split for MCAT diagnostics (Dec 2026).
 *
 * Guards: the rules for which topics count as studied at the time of a
 * diagnostic, which questions are counted, and that the generated tag file
 * covers every question the diagnostic can serve with a live topic slug.
 */
import { readFileSync } from 'fs'
import { describe, expect, it } from 'vitest'
import {
  computeStudiedSplit,
  diagnosticQuestionTopic,
  passageTagKey,
  stemTagKey,
  studiedFlags,
  studiedTopicsAt,
} from '@/lib/mcat-studied-split'
import tags from '@/data/mcat-practice/diagnostic-topic-tags.json'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { SECTION_PASSAGES } from '@/data/mcat/passages'
import { MCAT_DIAGNOSTIC_POOL_SLUGS, scoreMCATDiagnostic, type MCATDiagnosticQuestion } from '@/data/mcat-practice/diagnostic-generator'

const TAGS = tags as Record<string, string>
const day = (d: string) => new Date(`${d}T12:00:00Z`)

describe('studiedTopicsAt', () => {
  const pass = (topicSlug: string, d: string) => ({ topicSlug, score: 9, totalQuestions: 10, completedAt: day(d) })

  it('counts only passing exit quizzes taken before the diagnostic', () => {
    const s = studiedTopicsAt(
      [pass('mcat-organ-systems-renal-mcat', '2026-11-01'), pass('mcat-cell-biology-cell-cycle-mcat', '2026-12-10'),
        { topicSlug: 'mcat-biochemistry-enzymes-kinetics-mcat', score: 5, totalQuestions: 10, completedAt: day('2026-11-01') }],
      day('2026-12-05'),
    )
    expect([...s]).toEqual(['mcat-organ-systems-renal-mcat'])
  })

  it('credits every successor of a retired pre-split topic', () => {
    const s = studiedTopicsAt([pass('mcat-physics-electricity-circuits-mcat', '2026-10-01')], day('2026-12-05'))
    expect(s.has('mcat-physics-electricity-dc-circuits-mcat')).toBe(true)
    expect(s.has('mcat-physics-electricity-rc-circuits-mcat')).toBe(true)
  })

  it('credits the new half of a part split only when progress was carried over', () => {
    const attempts = [pass('mcat-general-chemistry-acid-base-equilibrium-mcat', '2026-10-22')]
    expect(studiedTopicsAt(attempts, day('2026-12-05')).has('mcat-general-chemistry-titrations-equilibrium-mcat')).toBe(false)
    expect(
      studiedTopicsAt(attempts, day('2026-12-05'), ['mcat-general-chemistry-titrations-equilibrium-mcat']).has(
        'mcat-general-chemistry-titrations-equilibrium-mcat',
      ),
    ).toBe(true)
  })
})

describe('computeStudiedSplit', () => {
  const tagged = Object.entries(TAGS).find(([k, v]) => k.startsWith('p:') && v !== 'none')!
  const [, pid, idx] = /^p:(.+)#(\d+)$/.exec(tagged[0])!
  const passageQ = { id: `org-chem-authored-${pid}-q${idx}`, domain: 'org-chem', family: 'passage-data-interpretation', correctAnswer: 2 }

  it('sorts counted questions by studied topic and skips CARS and figure items', () => {
    const questions = [
      passageQ,
      { ...passageQ, correctAnswer: 1 },
      { id: 'cars-authored-cars-hum-01-q0', domain: 'cars', family: 'cars-passage-reasoning', correctAnswer: 0 },
      { id: 'physics-fig-2-1-1-a', domain: 'physics', family: 'figure-analysis', question: 'Which statement best describes Figure 1?', correctAnswer: 0 },
    ]
    const split = computeStudiedSplit(questions, [2, null, 0, 0], new Set([tagged[1]]))
    expect(split.studied).toEqual({ correct: 1, total: 2 })
    expect(split.notStudied).toEqual({ correct: 0, total: 0 })
    expect(split.notCounted).toBe(2)
  })

  it('puts questions on topics not yet cleared in the other group', () => {
    const split = computeStudiedSplit([passageQ], [2], new Set())
    expect(split.notStudied).toEqual({ correct: 1, total: 1 })
    expect(split.topicsCleared).toBe(0)
  })

  it('reads the passage key from the diagnostic id', () => {
    expect(passageTagKey('organ-systems-authored-bb2-15-q0')).toBe('p:bb2-15#0')
    expect(diagnosticQuestionTopic(passageQ)).toBe(tagged[1])
  })
})

describe('diagnostic-topic-tags.json', () => {
  const topics = new Set<string>(JSON.parse(readFileSync('scripts/mcat-diagnostic-tags/topics.json', 'utf8')))

  it('uses only live curriculum topics (or "none")', () => {
    const bad = Object.entries(TAGS).filter(([, v]) => v !== 'none' && !topics.has(v))
    expect(bad).toEqual([])
  })

  it('tags every question the diagnostic can serve (rerun scripts/mcat-diagnostic-tags/build.ts)', async () => {
    const missing: string[] = []
    for (const slug of MCAT_DIAGNOSTIC_POOL_SLUGS) {
      for (const q of (await generateExitQuiz(slug, 100_000)) as { question: string }[]) {
        if (!TAGS[stemTagKey(q.question)]) missing.push(`${slug}: ${q.question.slice(0, 60)}`)
      }
    }
    for (const passages of Object.values(SECTION_PASSAGES)) {
      for (const p of passages) p.questions.forEach((_, i) => { if (!TAGS[`p:${p.id}#${i}`]) missing.push(`p:${p.id}#${i}`) })
    }
    expect(missing).toEqual([])
  }, 60_000)
})

describe('studiedFlags', () => {
  it('marks each question studied, not yet studied, or not counted', () => {
    const tagged = Object.entries(TAGS).find(([k, v]) => k.startsWith('p:') && v !== 'none')!
    const [, pid, idx] = /^p:(.+)#(\d+)$/.exec(tagged[0])!
    const qs = [
      { id: `bio-authored-${pid}-q${idx}`, domain: 'cell-mol-bio', family: 'passage-data-interpretation' },
      { id: 'cars-authored-cars-hum-01-q0', domain: 'cars', family: 'cars-passage-reasoning' },
    ]
    expect(studiedFlags(qs, new Set([tagged[1]]))).toEqual([true, null])
    expect(studiedFlags(qs, new Set())).toEqual([false, null])
  })
})

describe('scoreMCATDiagnostic with exact-tag attribution', () => {
  const q = (id: string, domain: string, question: string): MCATDiagnosticQuestion => ({
    id, question, options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: '', domain, sourceSlug: 'test',
  })
  // Three misses the keyword matcher cannot place (no known terms).
  const questions = [q('1', 'organ-systems', 'Zorp one?'), q('2', 'organ-systems', 'Zorp two?'), q('3', 'organ-systems', 'Zorp three?')]
  const answers = { 0: 1, 1: 1, 2: 1 }

  it('falls back to domain-level topics when the keyword matcher places nothing', () => {
    const recs = scoreMCATDiagnostic(questions, answers).recommendedTopics
    expect(recs.some((t) => t.slug === 'mcat-genetics-evolution-immunology-mcat')).toBe(false)
  })

  it('votes for the exact topic the tag names; null tags cast no vote', () => {
    const recs = scoreMCATDiagnostic(questions, answers, {
      topicOf: (x) => (x.id === '3' ? null : { slug: 'mcat-genetics-evolution-immunology-mcat', name: 'Immunology Basics' }),
    }).recommendedTopics
    expect(recs[0]).toEqual({ slug: 'mcat-genetics-evolution-immunology-mcat', name: 'Immunology Basics', priority: 'high' })
  })
})
