import type { ReviewCard } from '@/lib/video-lesson-core'
import { decks as e1 } from './mcat-es1'
import { decks as e2 } from './mcat-es2'
import { decks as e3 } from './mcat-es3'

/**
 * Review flashcards for the AP Physics 2 electrostatics video lessons
 * (`ap2-es1`, `ap2-es2`). Those lessons reuse the MCAT Electrostatics videos
 * (scripts/video-lessons/ap-physics2-electrostatics.ts), so each AP video takes
 * the deck of the MCAT video it reuses, minus the cards on MCAT-only sections
 * (membranes and myelin, dipole torque, gel electrophoresis, ions crossing a
 * membrane). PICKS is the single list of which MCAT video each AP video
 * reuses; the lesson builder reads it too.
 */
const SOURCE = { 'mcat-es1': e1, 'mcat-es2': e2, 'mcat-es3': e3 } as const
type Pick = [keyof typeof SOURCE, number]

/** Fronts of the cards marked MCAT-only in the source decks. */
export const NOT_AP = /membrane|myelin|\bgel\b|electrophoresis|DNA|dipole moment|torque|neuron|\bions?\b crossing/i

const build = (picks: Pick[]): Record<number, ReviewCard[]> =>
  Object.fromEntries(picks.map(([key, video], i) => [i + 1, (SOURCE[key][video] ?? []).filter((c) => !NOT_AP.test(c.front))]))

const range = (key: Pick[0]): Pick[] => [1, 2, 3, 4, 5, 6, 7, 8].map((v) => [key, v] as Pick)

export const PICKS: Record<string, Pick[]> = {
  'ap2-es1': range('mcat-es1'),
  'ap2-es2': [...range('mcat-es2'), ...range('mcat-es3')],
}

export const ap2Es1 = build(PICKS['ap2-es1'])
export const ap2Es2 = build(PICKS['ap2-es2'])
