/**
 * Shared loader for the flashcard text files W8 edits:
 *   prisma/flashcard-exports/<course>/*.json   (snapshots of production rows)
 *   prisma/card-seeds/*.json                    (seed files imported insert-only)
 */
import fs from 'fs'
import path from 'path'
import { listFiles, jsonRoundTrips, serializeJsonLike } from './literal-edit'

export interface Card { topicSlug: string; front: string; back: string; hint?: string; lessonPart?: number; isPremium?: boolean; [k: string]: unknown }
export interface CardFile { file: string; src: string; data: unknown; cards: Card[] }

export const CARD_ROOTS = ['prisma/flashcard-exports', 'prisma/card-seeds']

export function loadCardFiles(roots = CARD_ROOTS): CardFile[] {
  const out: CardFile[] = []
  for (const r of roots) {
    for (const f of listFiles(r, ['.json'])) {
      const src = fs.readFileSync(f, 'utf8')
      if (!jsonRoundTrips(src)) throw new Error(`${f} does not round-trip through JSON.stringify; refusing to edit`)
      const data = JSON.parse(src)
      const cards = (Array.isArray(data) ? data : data.cards) as Card[]
      if (!Array.isArray(cards)) continue
      out.push({ file: f, src, data, cards })
    }
  }
  return out
}

export function saveCardFile(cf: CardFile) {
  fs.writeFileSync(cf.file, serializeJsonLike(cf.src, cf.data))
}

export const courseOf = (file: string) => file.includes('flashcard-exports') ? file.split(path.sep)[2] : 'seeds'

/** Normalize for duplicate detection: case, whitespace, punctuation-insensitive. */
export function norm(s: string | undefined): string {
  return (s ?? '').toLowerCase().replace(/\s+/g, ' ').replace(/[“”"'’.,;:!?]/g, '').trim()
}

/** Cloze answers in a front: {{c1::answer}} or {{c1::answer::hint}}. */
export function clozeParts(front: string): { full: string; n: string; answer: string; start: number; end: number }[] {
  const out: { full: string; n: string; answer: string; start: number; end: number }[] = []
  const re = /\{\{c(\d+)::([\s\S]*?)(?:::([^}]*))?\}\}/g
  let m: RegExpExecArray | null
  while ((m = re.exec(front))) out.push({ full: m[0], n: m[1], answer: m[2], start: m.index, end: m.index + m[0].length })
  return out
}
