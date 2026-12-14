import { describe, it, expect } from 'vitest'
import { spawnSync } from 'child_process'
import { caretHits, unitHit } from '../../scripts/lib/content-style-rules'
import { latexToPlain } from '@/lib/latex-to-plain'

/**
 * False-positive guards for the rendering audit's style rules (Dec 2026
 * cleanup). Each case was a real authored string the audit flagged although it
 * renders correctly; the paired "still flags" cases keep the rules honest.
 */
describe('CARET rule', () => {
  it('leaves genetics blank-allele notation alone', () => {
    expect(caretHits('A dihybrid cross gives 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb.').map((h) => h.text)).not.toContain('A_bb')
    expect(caretHits('C_rr mice are white')).toEqual([])
  })
  it('still flags real subscripts and powers in prose', () => {
    expect(caretHits('so R_eq = 8 Ω').map((h) => h.text)).toEqual(['R_eq'])
    expect(caretHits('Ksp is 1.8 x 10^-10').length).toBe(1)
  })
})

describe('UNIT rule', () => {
  const flagged = (inner: string) => {
    const h = unitHit(inner)
    return !!h && !h.ambiguous
  }
  it('does not read variables as units', () => {
    expect(flagged('(10, m)')).toBe(false) // a coordinate pair, not "10, m"
    expect(flagged('mg/A')).toBe(false) // weight over area
    expect(flagged('mL^{2}')).toBe(false) // m times L squared
    expect(flagged('mm')).toBe(false) // genotype
    expect(flagged('eV')).toBe(false) // charge times potential
    expect(flagged('m/T^2')).toBe(false) // mass over period squared
  })
  it('still flags real italic units', () => {
    expect(flagged('m/s^{2}')).toBe(true)
    expect(flagged('3.0 rad/s^{2}')).toBe(true)
    expect(flagged('1,500 m/s')).toBe(true)
    expect(flagged('5 mm')).toBe(true)
    expect(flagged('100 eV')).toBe(true)
    expect(flagged('mg/dL')).toBe(true)
  })
})

describe('latexToPlain currency', () => {
  it('keeps an escaped dollar sign in native <option> text', () => {
    expect(latexToPlain('\\$6.20')).toBe('$6.20')
    expect(latexToPlain('−\\$25')).toBe('−$25')
    expect(latexToPlain('$\\frac{1}{2}$')).toBe('1/2')
  })
})

describe('rendering audit field rules', { timeout: 60_000 }, () => {
  it('skips svg / alt and typed answer keys, but audits captions and choices', () => {
    const r = spawnSync('npx', ['tsx', 'scripts/audit-rendering.ts', '--stdout', 'tests/fixtures/rendering-probe-fields.ts'], {
      encoding: 'utf8',
      timeout: 120_000,
    })
    const findings = (r.stdout ?? '')
      .split('\n')
      .filter((l) => l.startsWith('{'))
      .map((l) => JSON.parse(l) as { path: string; kind: string })
    const paths = findings.map((f) => f.path)
    expect(paths.some((p) => p.endsWith('.svg') || p.endsWith('.alt'))).toBe(false)
    expect(paths.some((p) => p.endsWith('exercise.correctAnswer'))).toBe(false)
    expect(paths).toContain('probeFields.figure.caption')
    expect(paths).toContain('probeFields.mcq.correctAnswer')
  })
})
