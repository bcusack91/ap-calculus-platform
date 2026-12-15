/**
 * MCAT plan rules v2 (src/lib/mcat-plan-evidence.ts): the CARS cooldown and
 * backfill from the student's own diagnostic answers. The Jaslyn case is the
 * owner's example: her Dec 5 plan swapped three already-cleared
 * recommendations for organic chemistry siblings, Spectroscopy (2/2 on her
 * diagnostics) among them, while Immunology (0/3), Transcription (0/2) and
 * Biological Basis of Behavior (1/3) were never recommended.
 */
import { describe, expect, it } from 'vitest'
import {
  scoreMCATDiagnostic,
  selectPlanTopics,
  type MCATDiagnosticQuestion,
  type PlanDomainResult,
} from '@/data/mcat-practice/diagnostic-generator'
import {
  carsCooldownSlugs,
  isShownCompetent,
  pickReviewTopic,
  storedCooldownSlugs,
  storedReviewTopic,
  topicRecords,
  usesPlanRulesV2,
  weakTopicSlugs,
} from '@/lib/mcat-plan-evidence'

const CARS_R = 'mcat-cars-reasoning-mcat'
const CARS_P = 'mcat-cars-passages-mcat'
const IMMUNO = 'mcat-genetics-evolution-immunology-mcat'
const TRANSCRIPTION = 'mcat-molecular-biology-transcription-mcat'
const BIO_BASIS = 'mcat-biological-basis-behavior-mcat'
const SPECTRO = 'mcat-organic-chemistry-spectroscopy-mcat'
const CARBONYLS = 'mcat-organic-chemistry-carbonyls-mcat'
const FORCES = 'mcat-physics-mechanics-forces-newton-laws-mcat'
const SENSATION = 'mcat-psychology-behavior-sensation-perception-mcat'

const recs = (...slugs: string[]) => ({ recommendedTopics: slugs.map((slug) => ({ slug, name: slug, priority: 'high' })) })
const cand = (slug: string) => ({ slug, name: slug, priority: 'high' as const })

describe('CARS cooldown', () => {
  it('blocks CARS lessons recommended by either of the last two diagnostics, nothing older', () => {
    // newest first: test 3, test 2, test 1
    const previous = [recs(CARS_P, FORCES), recs(CARS_R), recs('mcat-cars-strategy-mcat')]
    expect(carsCooldownSlugs(previous).sort()).toEqual([CARS_P, CARS_R].sort())
  })

  it('a lesson recommended after test 1 is blocked on tests 2 and 3 and eligible on test 4', () => {
    const history: unknown[] = [] // oldest first
    const allowedAt: number[] = []
    for (let test = 1; test <= 7; test++) {
      const blocked = carsCooldownSlugs([...history].reverse())
      const allowed = !blocked.includes(CARS_R)
      if (allowed) allowedAt.push(test)
      // The student keeps doing badly on CARS, so it is recommended whenever allowed.
      history.push(allowed ? recs(CARS_R, IMMUNO) : recs(IMMUNO))
    }
    expect(allowedAt).toEqual([1, 4, 7])
  })

  it('ignores non-CARS slugs and malformed results', () => {
    expect(carsCooldownSlugs([recs(FORCES), null, { recommendedTopics: 'x' }])).toEqual([])
  })

  it('the scorer fills a cooled-down CARS slot with the next-best topic', () => {
    const q = (id: string, domain: string): MCATDiagnosticQuestion => ({
      id, question: `Q ${id}`, options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: '', domain, sourceSlug: 'x',
    })
    const questions = [
      q('c1', 'cars'), q('c2', 'cars'), q('c3', 'cars'), q('c4', 'cars'),
      q('b1', 'cell-mol-bio'), q('b2', 'cell-mol-bio'), q('b3', 'cell-mol-bio'),
      q('b4', 'cell-mol-bio'), q('b5', 'cell-mol-bio'),
    ]
    const topicOf = (question: MCATDiagnosticQuestion) => {
      const map: Record<string, string> = {
        c1: CARS_R, c2: CARS_R, c3: CARS_P, c4: CARS_P,
        b1: IMMUNO, b2: TRANSCRIPTION, b3: BIO_BASIS, b4: 'mcat-cell-biology-cell-cycle-mcat', b5: 'mcat-genetics-evolution-mendelian-mcat',
      }
      return { slug: map[question.id], name: map[question.id] }
    }
    const before = scoreMCATDiagnostic(questions, {}, { topicOf }).recommendedTopics.map((t) => t.slug)
    expect(before.slice(0, 2).sort()).toEqual([CARS_P, CARS_R].sort())
    const after = scoreMCATDiagnostic(questions, {}, { topicOf, exclude: (s) => s === CARS_R || s === CARS_P })
      .recommendedTopics.map((t) => t.slug)
    expect(after).toHaveLength(5)
    expect(after.some((s) => s.startsWith('mcat-cars-'))).toBe(false)
    expect(after).toEqual(expect.arrayContaining([IMMUNO, TRANSCRIPTION, BIO_BASIS]))
  })
})

describe('topic records from diagnostics', () => {
  // Passage questions resolve through the tag file by passage id + position.
  const pq = (passage: string, i: number) => ({ id: `bio-authored-${passage}-q${i}`, domain: 'cell-mol-bio', correctAnswer: 0 })
  const diag = (date: string, items: [ReturnType<typeof pq>, boolean][]) => ({
    createdAt: new Date(date),
    results: { review: { questions: items.map(([q]) => q), answers: items.map(([, right]) => (right ? 0 : 1)) } },
  })
  const history = [
    diag('2026-09-29', [[pq('bb-molbio-01', 0), false], [pq('cp2-12', 0), true], [pq('ps-biopsych-01', 0), false]]),
    diag('2026-10-13', [[pq('bb-molbio-01', 4), false], [pq('cp2-12', 1), true], [pq('ps-biopsych-01', 1), true]]),
    diag('2026-12-05', [[pq('bb-immuno-01', 0), false], [pq('bb-immuno-01', 1), false], [pq('bb-immuno-01', 4), false], [pq('ps-biopsych-01', 2), false]]),
  ]
  const records = topicRecords(history)

  it('tallies each tagged topic across every diagnostic', () => {
    expect(records.get(IMMUNO)).toMatchObject({ correct: 0, missed: 3, missedInLatest: 3 })
    expect(records.get(TRANSCRIPTION)).toMatchObject({ correct: 0, missed: 2, missedInLatest: 0 })
    expect(records.get(BIO_BASIS)).toMatchObject({ correct: 1, missed: 2 })
    expect(records.get(SPECTRO)).toMatchObject({ correct: 2, missed: 0 })
  })

  it('ranks weak topics by how far misses outnumber right answers', () => {
    expect(weakTopicSlugs(records)).toEqual([IMMUNO, TRANSCRIPTION, BIO_BASIS])
  })

  it('treats two or more right answers and no misses as shown competent', () => {
    expect(isShownCompetent(records.get(SPECTRO))).toBe(true)
    expect(isShownCompetent(records.get(BIO_BASIS))).toBe(false)
    expect(isShownCompetent({ correct: 1, missed: 0, missedInLatest: 0, lastMissedAt: 0 })).toBe(false)
    expect(isShownCompetent(undefined)).toBe(false)
  })
})

describe('plan backfill: the Dec 5 case', () => {
  // Her stored Dec 5 recommendations; both CARS lessons and Carbonyls were
  // cleared before that diagnostic, so three slots are swapped.
  const recommended = [cand(CARS_R), cand(CARS_P), cand(FORCES), cand(SENSATION), cand(CARBONYLS)]
  const clearedBefore = new Set([CARS_R, CARS_P, CARBONYLS, 'mcat-organic-chemistry-stereochemistry-mcat'])
  const domains: PlanDomainResult[] = [
    { domainId: 'cars', domainName: 'CARS', level: 'weak' },
    { domainId: 'org-chem', domainName: 'Organic Chemistry', level: 'moderate' },
  ]
  const isStale = (s: string) => clearedBefore.has(s)

  it('v1 (no evidence) fills from organic chemistry siblings, Spectroscopy included', () => {
    const v1 = selectPlanTopics({ recommended, domains, isStale }).map((t) => t.slug)
    expect(v1.slice(0, 2)).toEqual([FORCES, SENSATION])
    expect(v1).toContain(SPECTRO)
  })

  it('v2 fills from her own weak topics and never uses Spectroscopy', () => {
    const v2 = selectPlanTopics({
      recommended, domains, isStale,
      weak: [cand(IMMUNO), cand(TRANSCRIPTION), cand(BIO_BASIS)],
      avoid: (s) => s === SPECTRO,
    }).map((t) => t.slug)
    expect(v2).toEqual([FORCES, SENSATION, IMMUNO, TRANSCRIPTION, BIO_BASIS])
  })

  it('v2 skips a competent topic even when it is the only sibling left', () => {
    const v2 = selectPlanTopics({
      recommended: [cand(CARBONYLS)], domains: [], isStale, limit: 1,
      avoid: (s) => s === SPECTRO || s === 'mcat-organic-chemistry-sn1-sn2-e1-e2-mcat' || s === 'mcat-organic-chemistry-functional-groups-mcat',
    }).map((t) => t.slug)
    expect(v2).not.toContain(SPECTRO)
  })

  it('weak topics already cleared before the diagnostic are not used', () => {
    const v2 = selectPlanTopics({
      recommended: [cand(CARBONYLS)], domains: [], isStale: (s) => s === CARBONYLS || s === IMMUNO, limit: 1,
      weak: [cand(IMMUNO), cand(TRANSCRIPTION)],
    }).map((t) => t.slug)
    expect(v2).toEqual([TRANSCRIPTION])
  })
})

describe('version gate', () => {
  it('only diagnostics stamped planRules 2 use the new rules', () => {
    expect(usesPlanRulesV2({ planRules: 2 })).toBe(true)
    expect(usesPlanRulesV2({ recommendedTopics: [] })).toBe(false)
    expect(usesPlanRulesV2(null)).toBe(false)
    expect(storedCooldownSlugs({ carsCooldown: [CARS_R, 3] })).toEqual([CARS_R])
  })
})

describe('optional review topic', () => {
  const cleared = new Set([CARBONYLS, CARS_R, 'mcat-organ-systems-renal-mcat'])
  const item = (slug: string | null, correct: boolean) => ({ slug, correct })

  it('picks the cleared topic the student did worst on', () => {
    const picked = pickReviewTopic([
      item(CARBONYLS, false), item(CARBONYLS, false), item(CARBONYLS, true),
      item('mcat-organ-systems-renal-mcat', false),
      item(IMMUNO, false), item(IMMUNO, false), item(IMMUNO, false), // not cleared: plan work, not review
    ], cleared)
    expect(picked).toEqual({ slug: CARBONYLS, correct: 1, total: 3 })
  })

  it('needs more misses than right answers', () => {
    expect(pickReviewTopic([item(CARBONYLS, false), item(CARBONYLS, true)], cleared)).toBeNull()
  })

  it('breaks a tie on misses by lower accuracy', () => {
    const picked = pickReviewTopic([
      item(CARBONYLS, false), item(CARBONYLS, false), item(CARBONYLS, true),
      item(CARS_R, false), item(CARS_R, false),
    ], cleared)
    expect(picked?.slug).toBe(CARS_R)
  })

  it('skips CARS lessons on cooldown', () => {
    const picked = pickReviewTopic([item(CARS_R, false), item(CARS_R, false)], cleared, (s) => s === CARS_R)
    expect(picked).toBeNull()
  })

  it('a CARS review topic starts the cooldown like a recommendation does', () => {
    const previous = [{ recommendedTopics: [], reviewTopic: { slug: CARS_R, name: 'CARS', correct: 1, total: 4 } }]
    expect(carsCooldownSlugs(previous)).toEqual([CARS_R])
  })

  it('reads the stored review topic defensively', () => {
    expect(storedReviewTopic({ reviewTopic: { slug: CARBONYLS, name: 'Carbonyls', correct: 1, total: 3 } }))
      .toEqual({ slug: CARBONYLS, name: 'Carbonyls', correct: 1, total: 3 })
    expect(storedReviewTopic({ reviewTopic: null })).toBeNull()
    expect(storedReviewTopic({})).toBeNull()
  })
})
