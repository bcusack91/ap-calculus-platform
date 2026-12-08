import type { ReviewCard } from '@/lib/video-lesson-core'
import { decks as f1 } from './mcat-fl1'
import { decks as f2 } from './mcat-fl2'
import { decks as f3 } from './mcat-fl3'

/**
 * Review flashcards for the AP Physics 1 fluids video lessons (`ap1-fl1` …
 * `ap1-fl4`, Unit 8). Those lessons reuse the MCAT Fluids videos
 * (scripts/video-lessons/ap-physics1-fluids.ts), so each AP video takes the
 * deck of the MCAT video it reuses, minus the cards on MCAT-only sections
 * (specific gravity, blood pressure, the hydrometer and urine, clinical flow
 * units, narrowed arteries). Fluids Part 4 (viscosity, Poiseuille, blood flow)
 * and Part 2's surface-tension videos are MCAT-only and never picked. PICKS is
 * the single list of which MCAT video each AP video reuses; the lesson builder
 * and the shot lists read it too.
 */
const SOURCE = { 'mcat-fl1': f1, 'mcat-fl2': f2, 'mcat-fl3': f3 } as const
type Pick = [keyof typeof SOURCE, number]

/** Fronts of the cards on MCAT-only sections of the picked videos. */
export const NOT_AP = /specific gravity|blood pressure|hydrometer|urine|clinical flow rate|narrowed artery/i

const build = (picks: Pick[]): Record<number, ReviewCard[]> =>
  Object.fromEntries(picks.map(([key, video], i) => [i + 1, (SOURCE[key][video] ?? []).filter((c) => !NOT_AP.test(c.front))]))

const videos = (key: Pick[0], from: number, to: number): Pick[] =>
  Array.from({ length: to - from + 1 }, (_, i) => [key, from + i] as Pick)

export const PICKS: Record<string, Pick[]> = {
  'ap1-fl1': videos('mcat-fl1', 1, 8), // density, pressure and depth, gauge vs absolute, Pascal
  'ap1-fl2': videos('mcat-fl2', 1, 6), // Archimedes, floating, sinking and apparent weight
  'ap1-fl3': videos('mcat-fl3', 1, 2), // flow rate and continuity
  'ap1-fl4': videos('mcat-fl3', 3, 8), // Bernoulli, Torricelli, Venturi and pitot tubes
}

export const ap1Fl1 = build(PICKS['ap1-fl1'])
export const ap1Fl2 = build(PICKS['ap1-fl2'])
export const ap1Fl3 = build(PICKS['ap1-fl3'])
export const ap1Fl4 = build(PICKS['ap1-fl4'])
