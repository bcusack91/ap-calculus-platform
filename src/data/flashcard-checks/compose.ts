import { checkKey, type CardCheck } from '@/lib/flashcard-check-core'
import { checks as mcatCirc1 } from './mcat-circ1'
import { checks as mcatCirc2 } from './mcat-circ2'
import { checks as mcatCirc3 } from './mcat-circ3'
import { checks as mcatCirc4 } from './mcat-circ4'
import { checks as mcatFl1 } from './mcat-fl1'
import { checks as mcatFl2 } from './mcat-fl2'
import { checks as mcatFl3 } from './mcat-fl3'
import { checks as mcatFl4 } from './mcat-fl4'
import { checks as mcatEs1 } from './mcat-es1'
import { checks as mcatEs2 } from './mcat-es2'
import { checks as mcatEs3 } from './mcat-es3'
import { TOPIC_CHECKS } from './topics'
import { VARIANTS } from './variants'

/**
 * Card-check questions by TOPIC, then by the card's front text: the AUTHORED
 * source. The site never imports this file (7+ MB of question text compiled
 * into the server bundle made every Vercel build ~10 minutes slower). Instead
 * `npx tsx scripts/flashcard-checks/build-json.ts` writes what it composes to
 * `generated/` (one JSON file per topic), which `index.ts` reads at run time;
 * tests/lib/flashcard-checks-json.test.ts fails while the JSON is stale.
 *
 * A card has a check when its topic is listed here and its front has an
 * entry; cards without one are simply left out of the daily check. To cover a
 * new set: see scripts/flashcard-checks/AUTHOR-BRIEF.md (write, validate,
 * blind-solve, then register.ts for a topic's cards, or add a video deck
 * below), then run build-json.ts.
 */
const VIDEO_FILES: Record<string, Record<string, CardCheck>> = {
  'mcat-circ1': mcatCirc1,
  'mcat-circ2': mcatCirc2,
  'mcat-circ3': mcatCirc3,
  'mcat-circ4': mcatCirc4,
  'mcat-fl1': mcatFl1,
  'mcat-fl2': mcatFl2,
  'mcat-fl3': mcatFl3,
  'mcat-fl4': mcatFl4,
  'mcat-es1': mcatEs1,
  'mcat-es2': mcatEs2,
  'mcat-es3': mcatEs3,
}
/** Topic → the video decks (set names) whose review cards it holds. */
const VIDEO_DECKS: Record<string, string[]> = {
  'mcat-physics-electricity-dc-circuits-mcat': ['mcat-circ1'],
  'mcat-physics-electricity-kirchhoff-power-mcat': ['mcat-circ2'],
  'mcat-physics-electricity-emf-capacitors-mcat': ['mcat-circ3'],
  'mcat-physics-electricity-rc-circuits-mcat': ['mcat-circ4'],
  'mcat-physics-mechanics-fluids-mcat': ['mcat-fl1'],
  'mcat-physics-mechanics-buoyancy-mcat': ['mcat-fl2'],
  'mcat-physics-mechanics-fluid-dynamics-mcat': ['mcat-fl3'],
  'mcat-physics-mechanics-viscosity-mcat': ['mcat-fl4'],
  'mcat-physics-electricity-electrostatics-mcat': ['mcat-es1'],
  'mcat-physics-electricity-electric-fields-mcat': ['mcat-es2'],
  'mcat-physics-electricity-electric-potential-mcat': ['mcat-es3'],
  // AP Physics 2 reuses the MCAT circuits videos and their review cards (video-lesson-flashcards/ap2-circ.ts).
  'current-resistance-ohms-law': ['mcat-circ1', 'mcat-circ2', 'mcat-circ3'],
  'series-parallel-circuits': ['mcat-circ1', 'mcat-circ2', 'mcat-circ3', 'mcat-circ4'],
  'kirchhoffs-laws': ['mcat-circ2', 'mcat-circ3', 'mcat-circ4'],
  // ... and the MCAT electrostatics videos (video-lesson-flashcards/ap2-es.ts).
  'electric-charge-coulombs-law': ['mcat-es1'],
  'electric-fields-potential': ['mcat-es2', 'mcat-es3'],
  // AP Physics 1 reuses the MCAT fluids videos (video-lesson-flashcards/ap1-fl.ts).
  'fluids-density-and-pressure': ['mcat-fl1'],
  'fluids-buoyancy': ['mcat-fl2'],
  'fluids-continuity': ['mcat-fl3'],
  'fluids-bernoulli': ['mcat-fl3'],
}

/** A topic's questions: [checkKey(front), the card's questions (its first, then any further ones)]. */
export type TopicCheckList = [string, CardCheck[]][]

/**
 * One set (a topic's own cards, named by its slug, or a video deck) as
 * front → the card's questions: its first, then any further ones written for
 * it (variants/, same set name).
 */
function questionsOf(set: string, checks: Record<string, CardCheck>): TopicCheckList {
  const more = new Map(Object.entries(VARIANTS[set] ?? {}).map(([front, v]) => [checkKey(front), v.more]))
  return Object.entries(checks).map(([front, c]) => [checkKey(front), [c, ...(more.get(checkKey(front)) ?? [])]])
}

/**
 * Every topic's questions. A topic's own cards (topics/, registered by
 * scripts/flashcard-checks/register.ts) sit beside its video decks; a front in
 * both keeps the video deck's questions (the later entry wins in the Map the
 * loader builds).
 */
export function composeCardChecks(): Record<string, TopicCheckList> {
  const byTopic: Record<string, TopicCheckList> = {}
  for (const [topic, checks] of Object.entries(TOPIC_CHECKS)) byTopic[topic] = questionsOf(topic, checks)
  for (const [topic, sets] of Object.entries(VIDEO_DECKS)) {
    byTopic[topic] = [...(byTopic[topic] ?? []), ...sets.flatMap((s) => questionsOf(s, VIDEO_FILES[s]))]
  }
  return byTopic
}
