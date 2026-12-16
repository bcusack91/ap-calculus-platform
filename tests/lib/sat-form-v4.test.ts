/**
 * SAT form version 4 (frozen; version 6 is current): the v3 build minus SAT_FORM_V4_EXCLUDED (v3's
 * list plus the original text of the 700-800 items corrected in December 2026
 * and late weak-distractor finds). Same pools, conventions bank and Craft and
 * Structure lesson pools as v3. v1-v3 stay frozen (sat-form-v2/v3 tests).
 *
 * Freeze v4 (done when it was built; redo ONLY before any v4 attempt exists):
 *   SAT_V4_FINGERPRINT_WRITE=1 npx vitest run tests/lib/sat-form-v4.test.ts
 */
import { describe, it, expect } from 'vitest'
import { createHash } from 'crypto'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'
import {
  buildPsatForm,
  buildSatForm,
  CURRENT_SAT_FORM_VERSION,
  generateFullTest,
  generateMiniTest,
  generatePsatFullTest,
  RW_DOMAIN_SLUGS,
  rwDomainSlugs,
  satFormCandidateIds,
  satFormExclusions,
  PRACTICE_FORM_COUNT,
  PSAT_FORM_COUNT,
  type RWDomain,
  type SATFullTest,
  type SatRoute,
} from '@/data/sat-practice/test-generator'
import { SAT_FORM_V3_EXCLUDED } from '@/data/sat-practice/form-v3-exclusions'
import { SAT_FORM_V4_ADDED, SAT_FORM_V4_EXCLUDED } from '@/data/sat-practice/form-v4-exclusions'
import { SAT_HARD_TIER_FORM_ORIGINALS } from '@/data/exit-quizzes/sat-hard-tier-form-originals'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { SAT_PASSAGES } from '@/data/sat-passages'
import { formVersionForScoring, scoringVersionForForm, SAT_SCORING_VERSION } from '@/lib/sat-attempt-format'

const FIXTURE_V4 = path.resolve(__dirname, '../fixtures/sat-form-v4-fingerprints.json')
const ROUTES: (SatRoute | null)[] = [null, 'harder', 'easier']
const sha = (x: unknown) => createHash('sha256').update(JSON.stringify(x)).digest('hex')
const stem = (q: { question: string; passage?: { id: string } }) =>
  (q.passage ? `${q.passage.id}|` : '') + q.question.replace(/\s+/g, ' ').trim().toLowerCase()

async function allForms(): Promise<[string, SATFullTest][]> {
  const out: [string, SATFullTest][] = []
  for (let n = 1; n <= PRACTICE_FORM_COUNT; n++) {
    for (const rw of ROUTES) for (const m of ROUTES) out.push([`sat:full:${n}:${rw}:${m}`, await buildSatForm(n, 'full', rw, m, 4)])
    out.push([`sat:mini:${n}`, await buildSatForm(n, 'mini', null, null, 4)])
  }
  for (let n = 1; n <= PSAT_FORM_COUNT; n++) {
    for (const rw of ROUTES) for (const m of ROUTES) out.push([`psat:full:${n}:${rw}:${m}`, await buildPsatForm(n, rw, m, 4)])
  }
  return out
}

const RW_QUOTA = { 'craft-structure': 8, 'information-ideas': 7, conventions: 7, expression: 5 }
const MATH_QUOTA = { algebra: 8, advanced: 8, 'problem-solving': 3, geometry: 3 }

const excludedPassageIds = new Set(
  SAT_PASSAGES.filter((p) => p.questions.some((_, i) => SAT_FORM_V4_EXCLUDED.has(`sat-passage-${p.id}-q${i}`))).map((p) => p.id),
)

describe('SAT form v4', { timeout: 300_000 }, () => {
  it('builds at version 4 when asked (v6 is now the default)', async () => {
    expect(CURRENT_SAT_FORM_VERSION).toBe(6)
    expect((await buildSatForm(1, 'full', null, null, 4)).formVersion).toBe(4)
    expect((await buildSatForm(1, 'mini', null, null, 4)).formVersion).toBe(4)
    expect((await buildPsatForm(1, null, null, 4)).formVersion).toBe(4)
    expect((await generateFullTest(1, 4)).formVersion).toBe(4)
    expect((await generateMiniTest(1, 4)).formVersion).toBe(4)
    expect((await generatePsatFullTest(1, 4)).formVersion).toBe(4)
    expect(await buildSatForm(1, 'full')).not.toBe(await buildSatForm(1, 'full', null, null, 4))
  })

  it('is stored as scoringVersion 5 and read back as v4', () => {
    expect(scoringVersionForForm(4)).toBe(SAT_SCORING_VERSION.ROUTED_FORM_V4)
    expect(formVersionForScoring(SAT_SCORING_VERSION.ROUTED_FORM_V4)).toBe(4)
    expect(formVersionForScoring(SAT_SCORING_VERSION.ROUTED_FORM_V3)).toBe(3)
  })

  it('excludes the whole v3 list plus its own additions, all real candidates', async () => {
    for (const id of SAT_FORM_V3_EXCLUDED) expect(SAT_FORM_V4_EXCLUDED.has(id), id).toBe(true)
    for (const id of SAT_FORM_V4_ADDED) expect(SAT_FORM_V3_EXCLUDED.has(id), id).toBe(false)
    expect(SAT_FORM_V4_EXCLUDED.size).toBe(SAT_FORM_V3_EXCLUDED.size + SAT_FORM_V4_ADDED.size)
    expect(satFormExclusions(4)).toBe(SAT_FORM_V4_EXCLUDED)
    const candidates = await satFormCandidateIds()
    expect([...SAT_FORM_V4_ADDED].filter((id) => !candidates.has(id))).toEqual([])
  })

  it('leaves no corrected 700-800 item on a v4 form in its original text', async () => {
    for (const [tierId, original] of Object.entries(SAT_HARD_TIER_FORM_ORIGINALS)) {
      const slug = tierId.replace(/-hard-\d+$/, '')
      const pool = await generateExitQuiz(slug, 400, undefined, 20260915, { frozenForms: true })
      const ids = pool.filter((q) => q.question === original.question).map((q) => q.id!)
      expect(ids, tierId).toHaveLength(1)
      expect(SAT_FORM_V4_EXCLUDED.has(ids[0]), `${tierId} -> ${ids[0]}`).toBe(true)
    }
  })

  it('draws from the same pools as v3', () => {
    for (const d of Object.keys(RW_DOMAIN_SLUGS) as RWDomain[]) expect(rwDomainSlugs(d, 4)).toEqual(rwDomainSlugs(d, 3))
  })

  it('v4 forms carry no excluded item or passage, fill every quota, repeat no stem', async () => {
    for (const [key, f] of await allForms()) {
      expect(f.formVersion, key).toBe(4)
      expect(f.totalQuestions, key).toBe(f.format === 'mini' ? 49 : 98)
      for (const s of f.sections) {
        expect(s.questions, `${key} ${s.id}`).toHaveLength(s.questionCount)
        const counts: Record<string, number> = {}
        for (const q of s.questions) counts[q.domain ?? '?'] = (counts[q.domain ?? '?'] ?? 0) + 1
        expect(counts, `${key} ${s.id}`).toEqual(s.section === 'math' ? MATH_QUOTA : RW_QUOTA)
        if (s.section === 'math') expect(s.questions.filter((q) => q.gridIn), `${key} ${s.id}`).toHaveLength(6)
        for (const q of s.questions) {
          expect(SAT_FORM_V4_EXCLUDED.has(q.id), `${key}: ${q.id}`).toBe(false)
          if (q.passage) expect(excludedPassageIds.has(q.passage.id), `${key}: passage ${q.passage.id}`).toBe(false)
        }
      }
      const stems = f.sections.flatMap((s) => s.questions.map(stem))
      expect(new Set(stems).size, key).toBe(stems.length)
    }
  })

  it('v4 forms differ from v3', async () => {
    const v4 = await buildSatForm(1, 'full', null, null, 4)
    const v3 = await buildSatForm(1, 'full', null, null, 3)
    expect(JSON.stringify(v4.sections.map((s) => s.questions.map((q) => q.id)))).not.toBe(
      JSON.stringify(v3.sections.map((s) => s.questions.map((q) => q.id))),
    )
  })

  it.skipIf(!existsSync(FIXTURE_V4) && !process.env.SAT_V4_FINGERPRINT_WRITE)('v4 forms are byte-identical to the frozen v4 build', async () => {
    const forms = await allForms()
    const now = Object.fromEntries(forms.map(([k, f]) => [k, sha(f)]))
    if (process.env.SAT_V4_FINGERPRINT_WRITE) writeFileSync(FIXTURE_V4, JSON.stringify(now, null, 2) + '\n')
    const frozen = JSON.parse(readFileSync(FIXTURE_V4, 'utf8')) as Record<string, string>
    expect(Object.keys(frozen)).toHaveLength(5 * 9 + 5 + 3 * 9)
    expect(now).toEqual(frozen)
  })
})
