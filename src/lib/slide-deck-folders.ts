/**
 * Folders for the slide deck catalog (owner, 2026-12-15): a course with a
 * hundred-plus decks is browsed by drilling down instead of one long list.
 *
 *   SAT   section (Math | Reading and Writing) → domain → track → decks
 *   ACT   section (English | Math | Reading | Science) → track → decks
 *   MCAT  exam section → subject → unit → decks (the flashcard catalog layout)
 *   other courses: unit (DB category or CED layout section) → decks
 *
 * Tracks are listed easiest first: Core Skills / Standard / 700–800 (SAT) and
 * Foundations / Standard / 30+ (ACT). Pure data and functions, shared by
 * /teacher/slides and the live-lesson "Present slides" launcher.
 */
import { subjectLayoutOf, subjectOfTopic } from '@/lib/flashcard-catalog'

export interface FolderDeck {
  slug: string
  title: string
  slideCount: number
  pollCount: number
  /** Folder names from the course root down to the folder holding this deck. */
  path: string[]
}

export interface DeckFolder {
  name: string
  /** Folder names from the course root down to and including this folder. */
  path: string[]
  folders: DeckFolder[]
  decks: FolderDeck[]
  /** Decks in this folder and every folder under it. */
  deckCount: number
}

// ── Tracks ───────────────────────────────────────────────────────────────

export const TRACK_NAMES = ['Core Skills', 'Foundations', 'Standard', '700–800', '30+'] as const
export type TrackName = (typeof TRACK_NAMES)[number]

export const TRACK_BLURBS: Record<TrackName, string> = {
  'Core Skills': 'Shorter lessons and easier questions for students building the basics',
  Foundations: 'Shorter lessons and easier questions for students building the basics',
  Standard: 'The full lesson at exam difficulty',
  '700–800': 'The hardest question types, for students aiming at the top scores',
  '30+': 'The hardest question types, for students aiming at the top scores',
}

export function isTrackName(name: string): name is TrackName {
  return (TRACK_NAMES as readonly string[]).includes(name)
}

/** 0 = easiest track, 2 = hardest. */
export function trackLevel(name: TrackName): 0 | 1 | 2 {
  return name === 'Standard' ? 1 : name === '700–800' || name === '30+' ? 2 : 0
}

// ── SAT ──────────────────────────────────────────────────────────────────

const SAT_MATH = 'Math'
const SAT_RW = 'Reading and Writing'

/**
 * The eight SAT domains: key (the suffix of the track categories
 * `sat-700-800-<key>` / `sat-core-skills-<key>`), display name, section, and
 * the regular category slug. Mirrors SAT_DOMAINS in
 * prisma/sat-track-categories.ts (a test keeps them in step).
 */
export const SAT_DECK_DOMAINS: readonly { key: string; name: string; section: string; regularCategorySlug: string }[] = [
  { key: 'algebra', name: 'Algebra', section: SAT_MATH, regularCategorySlug: 'sat-heart-of-algebra' },
  { key: 'advanced-math', name: 'Advanced Math', section: SAT_MATH, regularCategorySlug: 'sat-passport-advanced-math' },
  { key: 'problem-solving-data', name: 'Problem-Solving and Data Analysis', section: SAT_MATH, regularCategorySlug: 'sat-problem-solving-data' },
  { key: 'geometry-trigonometry', name: 'Geometry and Trigonometry', section: SAT_MATH, regularCategorySlug: 'sat-additional-topics' },
  { key: 'information-ideas', name: 'Information and Ideas', section: SAT_RW, regularCategorySlug: 'sat-reading-info-ideas' },
  { key: 'craft-structure', name: 'Craft and Structure', section: SAT_RW, regularCategorySlug: 'sat-craft-structure' },
  { key: 'expression-ideas', name: 'Expression of Ideas', section: SAT_RW, regularCategorySlug: 'sat-expression-ideas' },
  { key: 'english-conventions', name: 'Standard English Conventions', section: SAT_RW, regularCategorySlug: 'sat-english-conventions' },
]

function satPath(categorySlug: string, categoryName: string): string[] {
  const regular = SAT_DECK_DOMAINS.find((d) => d.regularCategorySlug === categorySlug)
  if (regular) return [regular.section, regular.name, 'Standard']
  const track = /^sat-(700-800|core-skills)-(.+)$/.exec(categorySlug)
  const domain = track && SAT_DECK_DOMAINS.find((d) => d.key === track[2])
  if (track && domain) return [domain.section, domain.name, track[1] === '700-800' ? '700–800' : 'Core Skills']
  return [categoryName]
}

// ── ACT ──────────────────────────────────────────────────────────────────

const ACT_SECTIONS: Record<string, string> = { english: 'English', math: 'Math', reading: 'Reading', science: 'Science' }

function actPath(categorySlug: string, categoryName: string): string[] {
  const m = /^act-(?:(foundations|thirty-plus)-)?(english|math|reading|science)$/.exec(categorySlug)
  if (!m) return [categoryName]
  const track: TrackName = m[1] === 'foundations' ? 'Foundations' : m[1] === 'thirty-plus' ? '30+' : 'Standard'
  return [ACT_SECTIONS[m[2]], track]
}

// ── Any course ───────────────────────────────────────────────────────────

/**
 * The folder path of one deck. `categoryName` is the unit the catalog already
 * files the topic under (the DB category, or the CED layout section).
 */
export function deckFolderPath(courseSlug: string, categorySlug: string, categoryName: string, topicSlug: string): string[] {
  if (courseSlug === 'sat-prep') return satPath(categorySlug, categoryName)
  if (courseSlug === 'act-prep') return actPath(categorySlug, categoryName)
  const subjects = subjectLayoutOf(courseSlug)
  if (subjects) {
    const subject = subjectOfTopic(subjects, topicSlug)
    if (!subject) return [categoryName]
    const unit = subject.units.find((u) => u.slugs.includes(topicSlug))
    return [categoryName, subject.name, unit ? unit.name : `More ${subject.name}`]
  }
  return [categoryName]
}

// ── The tree ─────────────────────────────────────────────────────────────

/**
 * Builds the folder tree from decks in catalog order. Folders keep the order
 * their first deck appears in, except tracks, which always run easiest first.
 * A folder whose only content is a single subfolder is merged into it (no
 * click-through screens with one choice), keeping the outer folder's name.
 */
export function buildDeckTree(decks: readonly FolderDeck[], rootName = 'All decks'): DeckFolder {
  const root: DeckFolder = { name: rootName, path: [], folders: [], decks: [], deckCount: 0 }
  for (const deck of decks) {
    let node = root
    for (const name of deck.path) {
      let child = node.folders.find((f) => f.name === name)
      if (!child) {
        child = { name, path: [...node.path, name], folders: [], decks: [], deckCount: 0 }
        node.folders.push(child)
      }
      node = child
    }
    node.decks.push(deck)
  }
  const finish = (node: DeckFolder): number => {
    if (node.folders.length > 0 && node.folders.every((f) => isTrackName(f.name))) {
      node.folders.sort((a, b) => trackLevel(a.name as TrackName) - trackLevel(b.name as TrackName))
    }
    node.deckCount = node.decks.length + node.folders.reduce((n, f) => n + finish(f), 0)
    return node.deckCount
  }
  finish(root)
  const collapse = (node: DeckFolder): DeckFolder => {
    node.folders = node.folders.map(collapse)
    // Never merge away a track level: "Standard" alone still says which track it is.
    if (node !== root && node.decks.length === 0 && node.folders.length === 1 && !isTrackName(node.folders[0].name)) {
      const only = node.folders[0]
      return { ...node, folders: only.folders, decks: only.decks }
    }
    return node
  }
  // Paths are rebuilt from the final tree, since merging removes a level.
  const repath = (node: DeckFolder, parent: string[]): DeckFolder => {
    const path = node === root ? [] : [...parent, node.name]
    return { ...node, path, folders: node.folders.map((f) => repath(f, path)) }
  }
  return repath(collapse(root), [])
}

/** The folder at `path` (folder names from the root); the deepest existing ancestor when part of the path is gone. */
export function folderAt(root: DeckFolder, path: readonly string[]): DeckFolder {
  let node = root
  for (const name of path) {
    const next = node.folders.find((f) => f.name === name)
    if (!next) break
    node = next
  }
  return node
}

/**
 * The folder path that shows a deck. A deck's own path can name a folder that
 * was merged away, so walk the tree instead of trusting `deck.path`.
 */
export function folderPathOfDeck(root: DeckFolder, slug: string): string[] | null {
  const walk = (node: DeckFolder): string[] | null => {
    if (node.decks.some((d) => d.slug === slug)) return node.path
    for (const f of node.folders) {
      const hit = walk(f)
      if (hit) return hit
    }
    return null
  }
  return walk(root)
}

/** Decks whose title or folder path contains every word of the query (case-insensitive). */
export function searchDecks(decks: readonly FolderDeck[], query: string): FolderDeck[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  return decks.filter((d) => {
    const hay = `${d.title} ${d.path.join(' ')}`.toLowerCase()
    return words.every((w) => hay.includes(w))
  })
}
