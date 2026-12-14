import { readFileSync } from 'fs'
import { join } from 'path'
import { describe, expect, it } from 'vitest'

/**
 * Guards the light-mode accent tokens in src/app/globals.css against WCAG AA
 * regressions (2026-12 site review, Plan H):
 *   - accent / accent-hover as small text on white: ≥ 4.5:1
 *   - white text on the brand gradient (from-accent to-accent-secondary),
 *     at BOTH ends: ≥ 4.5:1
 *   - the focus ring (accent-ring) against white: ≥ 3:1 (non-text contrast)
 */

const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8')

function luminance(hex: string): number {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

/** The body of the first rule whose selector is exactly `selector`. */
function block(selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const m = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))
  if (!m) throw new Error(`No rule for ${selector} in globals.css`)
  const vars: Record<string, string> = {}
  for (const [, name, value] of m[1].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,6})/g)) vars[name] = value
  return vars
}

const LIGHT_SCHEMES = [
  ':root',
  '[data-scheme="purple"]',
  '[data-scheme="ocean"]',
  '[data-scheme="forest"]',
  '[data-scheme="sunset"]',
  '[data-scheme="rose"]',
]

describe('light-mode accent tokens meet WCAG AA on white', () => {
  for (const selector of LIGHT_SCHEMES) {
    describe(selector, () => {
      const t = block(selector)

      it('accent and accent-hover are ≥ 4.5:1 as small text', () => {
        expect(contrast(t['accent'], '#ffffff')).toBeGreaterThanOrEqual(4.5)
        expect(contrast(t['accent-hover'], '#ffffff')).toBeGreaterThanOrEqual(4.5)
      })

      it('white text on both gradient ends is ≥ 4.5:1', () => {
        for (const stop of ['accent', 'accent-secondary', 'accent-hover', 'accent-secondary-hover']) {
          expect(contrast('#ffffff', t[stop]), `${selector} --${stop}`).toBeGreaterThanOrEqual(4.5)
        }
      })

      it('focus ring is ≥ 3:1 against white', () => {
        expect(contrast(t['accent-ring'], '#ffffff')).toBeGreaterThanOrEqual(3)
      })
    })
  }
})
