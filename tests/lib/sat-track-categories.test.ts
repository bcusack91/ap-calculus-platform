import { describe, it, expect } from 'vitest'
import { SAT_DOMAINS, SAT_TRACKS, satTrackCategories, satTrackCategoryFor } from '../../prisma/sat-track-categories'
import { placeSatTrackTopics } from '../../prisma/seed-sat-track'
import advanced from '../../prisma/sat-advanced-track-data.json'
import coreSkills from '../../prisma/sat-core-skills-track-data.json'

const tracks = [
  { track: 'advanced' as const, data: advanced as { slug: string }[] },
  { track: 'core-skills' as const, data: coreSkills as { slug: string }[] },
]

describe('SAT track domain categories', () => {
  it.each(tracks)('files every $track topic under one of its eight domains', ({ track, data }) => {
    const placement = placeSatTrackTopics(track, data.map((t) => t.slug))
    expect(placement.size).toBe(data.length)
    const cats = new Set([...placement.values()].map((p) => p.categorySlug))
    expect(cats).toEqual(new Set(satTrackCategories(track).map((c) => c.slug)))
  })

  it('names categories "<track>: <domain>" in the regular domain order', () => {
    expect(satTrackCategories('advanced').map((c) => c.name)).toEqual(SAT_DOMAINS.map((d) => `700–800 Track: ${d.name}`))
    expect(satTrackCategories('core-skills')[0].name).toBe('Core Skills Track: Algebra')
  })

  it('gives the 16 track categories distinct orders after the nine regular ones', () => {
    const orders = [...satTrackCategories('advanced'), ...satTrackCategories('core-skills')].map((c) => c.order)
    expect(new Set(orders).size).toBe(16)
    expect(Math.min(...orders)).toBe(10)
  })

  it('numbers topics 1, 2, 3 inside each category, keeping seed order', () => {
    const placement = placeSatTrackTopics('advanced', (advanced as { slug: string }[]).map((t) => t.slug))
    const byCat = new Map<string, number[]>()
    for (const p of placement.values()) byCat.set(p.categorySlug, [...(byCat.get(p.categorySlug) ?? []), p.order])
    for (const orders of byCat.values()) expect(orders).toEqual(orders.map((_, i) => i + 1))
  })

  it('places the 700-800 exponents topic in Advanced Math and rejects unknown slugs', () => {
    expect(satTrackCategoryFor('sat-exponents-radicals-advanced')?.slug).toBe('sat-700-800-advanced-math')
    expect(satTrackCategoryFor('sat-punctuation-core-skills')?.slug).toBe('sat-core-skills-english-conventions')
    expect(satTrackCategoryFor('sat-exponents-radicals')).toBeNull()
    expect(() => placeSatTrackTopics('advanced', ['sat-made-up-advanced'])).toThrow(/known domain/)
  })

  it('keeps the old single-category slugs only as legacy names', () => {
    expect(SAT_TRACKS.advanced.legacyCategorySlug).toBe('sat-700-800-track')
    expect(satTrackCategories('advanced').some((c) => c.slug === 'sat-700-800-track')).toBe(false)
  })
})
