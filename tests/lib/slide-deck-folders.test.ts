import { describe, expect, it } from 'vitest'
import {
  SAT_DECK_DOMAINS,
  buildDeckTree,
  deckFolderPath,
  folderAt,
  folderPathOfDeck,
  searchDecks,
  type FolderDeck,
} from '@/lib/slide-deck-folders'
import { SAT_DOMAINS } from '../../prisma/sat-track-categories'

/** The SAT and ACT deck categories in production on 2026-12-15 (slug, name). */
const SAT_CATEGORIES: [string, string][] = [
  ['sat-heart-of-algebra', 'Algebra'],
  ['sat-problem-solving-data', 'Problem-Solving and Data Analysis'],
  ['sat-passport-advanced-math', 'Advanced Math'],
  ['sat-additional-topics', 'Geometry and Trigonometry'],
  ['sat-reading-info-ideas', 'Information and Ideas'],
  ['sat-craft-structure', 'Craft and Structure'],
  ['sat-expression-ideas', 'Expression of Ideas'],
  ['sat-english-conventions', 'Standard English Conventions'],
  ['sat-test-strategies', 'Test-Taking Strategies'],
  ...SAT_DOMAINS.map((d): [string, string] => [`sat-700-800-${d.key}`, `700–800 Track: ${d.name}`]),
  ...SAT_DOMAINS.map((d): [string, string] => [`sat-core-skills-${d.key}`, `Core Skills Track: ${d.name}`]),
]
const ACT_CATEGORIES: [string, string][] = [
  ['act-english', 'ACT English'],
  ['act-math', 'ACT Math'],
  ['act-reading', 'ACT Reading'],
  ['act-science', 'ACT Science'],
  ['act-foundations-english', 'Foundations: English'],
  ['act-foundations-math', 'Foundations: Math'],
  ['act-thirty-plus-english', '30+ Track: English'],
  ['act-thirty-plus-science', '30+ Track: Science'],
  ['act-writing', 'ACT Writing (Optional Essay)'],
  ['act-test-strategy', 'ACT Test Strategy'],
]

const deck = (slug: string, path: string[]): FolderDeck => ({ slug, title: slug, slideCount: 30, pollCount: 6, path })

describe('deck folder paths', () => {
  it('mirrors the eight SAT domains of the track seeders', () => {
    expect(SAT_DECK_DOMAINS.map((d) => d.key).sort()).toEqual(SAT_DOMAINS.map((d) => d.key).sort())
    for (const d of SAT_DOMAINS) {
      const mine = SAT_DECK_DOMAINS.find((x) => x.key === d.key)!
      expect(mine.name).toBe(d.name)
      expect(mine.regularCategorySlug).toBe(d.regularCategorySlug)
    }
  })

  it('files SAT decks by section, domain and track', () => {
    expect(deckFolderPath('sat-prep', 'sat-heart-of-algebra', 'Algebra', 'sat-functions')).toEqual(['Math', 'Algebra', 'Standard'])
    expect(deckFolderPath('sat-prep', 'sat-700-800-english-conventions', '700–800 Track: Standard English Conventions', 'x')).toEqual([
      'Reading and Writing', 'Standard English Conventions', '700–800',
    ])
    expect(deckFolderPath('sat-prep', 'sat-core-skills-advanced-math', 'Core Skills Track: Advanced Math', 'x')).toEqual(['Math', 'Advanced Math', 'Core Skills'])
    expect(deckFolderPath('sat-prep', 'sat-test-strategies', 'Test-Taking Strategies', 'x')).toEqual(['Test-Taking Strategies'])
    // Every production SAT category lands in a section or its own folder, never "undefined".
    for (const [slug, name] of SAT_CATEGORIES) {
      const p = deckFolderPath('sat-prep', slug, name, 'x')
      expect(p.every((s) => typeof s === 'string' && s.length > 0), slug).toBe(true)
      if (slug !== 'sat-test-strategies') expect(['Math', 'Reading and Writing']).toContain(p[0])
    }
  })

  it('files ACT decks by section and track', () => {
    expect(deckFolderPath('act-prep', 'act-math', 'ACT Math', 'x')).toEqual(['Math', 'Standard'])
    expect(deckFolderPath('act-prep', 'act-foundations-english', 'Foundations: English', 'x')).toEqual(['English', 'Foundations'])
    expect(deckFolderPath('act-prep', 'act-thirty-plus-science', '30+ Track: Science', 'x')).toEqual(['Science', '30+'])
    expect(deckFolderPath('act-prep', 'act-writing', 'ACT Writing (Optional Essay)', 'x')).toEqual(['ACT Writing (Optional Essay)'])
    for (const [slug, name] of ACT_CATEGORIES) expect(deckFolderPath('act-prep', slug, name, 'x').length).toBeGreaterThan(0)
  })

  it('files MCAT decks by section, subject and unit', () => {
    expect(deckFolderPath('mcat-prep', 'mcat-chem-phys-foundations', 'Chemical & Physical Foundations', 'mcat-physics-mechanics-kinematics-mcat')).toEqual([
      'Chemical & Physical Foundations', 'Physics', 'Mechanics',
    ])
  })

  it('uses the unit for every other course', () => {
    expect(deckFolderPath('ap-chemistry', 'ap-chem-unit-1', 'Unit 1: Atomic Structure', 'atomic-structure')).toEqual(['Unit 1: Atomic Structure'])
  })
})

describe('the folder tree', () => {
  const sat = [
    deck('alg', ['Math', 'Algebra', 'Standard']),
    deck('alg-adv', ['Math', 'Algebra', '700–800']),
    deck('alg-core', ['Math', 'Algebra', 'Core Skills']),
    deck('quad', ['Math', 'Advanced Math', 'Standard']),
    deck('punct', ['Reading and Writing', 'Standard English Conventions', 'Standard']),
    deck('strat', ['Test-Taking Strategies']),
  ]

  it('nests decks in catalog order with counts, tracks easiest first', () => {
    const root = buildDeckTree(sat)
    expect(root.deckCount).toBe(6)
    expect(folderAt(root, ['Math']).folders.map((f) => f.name)).toEqual(['Algebra', 'Advanced Math'])
    expect(root.folders.map((f) => f.name)).toEqual(['Math', 'Reading and Writing', 'Test-Taking Strategies'])
    const algebra = folderAt(root, ['Math', 'Algebra'])
    expect(algebra.folders.map((f) => f.name)).toEqual(['Core Skills', 'Standard', '700–800'])
    expect(algebra.deckCount).toBe(3)
  })

  it('merges a folder that only holds one other folder, but never a track level', () => {
    const root = buildDeckTree([
      deck('cars1', ['CARS', 'CARS', 'Reading']),
      deck('cars2', ['CARS', 'CARS', 'Reasoning']),
      deck('solo', ['English', 'Standard']),
    ])
    const cars = root.folders.find((f) => f.name === 'CARS')!
    expect(cars.folders.map((f) => f.name)).toEqual(['Reading', 'Reasoning'])
    // Paths follow the merged tree, so folderAt finds the units again.
    expect(cars.folders[0].path).toEqual(['CARS', 'Reading'])
    expect(folderAt(root, ['CARS', 'Reading']).decks.map((d) => d.slug)).toEqual(['cars1'])
    expect(folderAt(root, ['English']).folders.map((f) => f.name)).toEqual(['Standard'])
  })

  it('finds the folder that shows a deck, and falls back to the deepest existing folder', () => {
    const root = buildDeckTree(sat)
    expect(folderPathOfDeck(root, 'alg-adv')).toEqual(['Math', 'Algebra', '700–800'])
    expect(folderPathOfDeck(root, 'missing')).toBeNull()
    expect(folderAt(root, ['Math', 'Nope']).path).toEqual(['Math'])
  })

  it('searches titles and folder names by every word', () => {
    expect(searchDecks(sat, 'algebra 700').map((d) => d.slug)).toEqual(['alg-adv'])
    expect(searchDecks(sat, '  ')).toEqual([])
  })
})
