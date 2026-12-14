import { describe, expect, it } from 'vitest'
import { figureProblems } from '@/lib/lesson-figure'
import { rainbowFormation } from '@/data/lesson-figures/optics-rainbow'

describe('rainbow lesson figure (replaces the AI-generated PNG)', () => {
  it('passes the lesson-figure safety and shape checks', () => {
    expect(figureProblems(rainbowFormation)).toEqual([])
  })

  it('is theme-safe: currentColor and fig-* classes, no hard-coded colors', () => {
    expect(rainbowFormation.svg).toContain('currentColor')
    expect(rainbowFormation.svg).toContain('fig-accent-2') // red
    expect(rainbowFormation.svg).toContain('fig-accent"') // violet
    // Colors come only from currentColor; "white" appears once, as the label "sunlight (white)".
    expect(rainbowFormation.svg).not.toMatch(/#[0-9a-fA-F]{3,6}\b|(fill|stroke)="(?!none|currentColor)[^"]*"/)
  })

  it('states the correct physics: sun behind the observer, round drop, red ~42°, violet ~40°', () => {
    const svg = rainbowFormation.svg
    expect(svg).toContain('Sun, behind')
    expect(svg).toContain('<circle') // a spherical drop, not a teardrop path
    expect(svg).toContain('red, 42°')
    expect(svg).toContain('violet, 40°')
    expect(svg).toContain('(partial)') // one internal reflection, not total internal reflection
    expect(rainbowFormation.alt).toMatch(/sun behind them/)
  })
})
