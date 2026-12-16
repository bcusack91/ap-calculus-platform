/**
 * Exit quizzes for the SAT 700-800 advanced-track topics, and the order the
 * hard-track modules take items in.
 *
 * Advanced topics (`<base-slug>-advanced`) assess straight from the hard item
 * tier, so no separate assessment bank is needed. The base slug's tier is
 * resolved by stripping the `-advanced` suffix.
 *
 * Math topics also have items written to the level of the last questions of
 * the harder Module 2 (sat-top-tier.ts), and every original math item has a
 * judged level (sat-tier-levels.ts). A math quiz is about half last-question
 * items, the rest ordinary hard-module items; a medium item is served only
 * when a topic has too few of the others. Reading and Writing topics draw
 * their whole tier as before.
 */
import { hardTierFor } from './sat-hard-tier'
import { SAT_TOP_TIER } from './sat-top-tier'
import { satTierLevel, withHonestDifficulty, type SatTierLevel } from './sat-tier-levels'
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import { shuffleArray } from '@/lib/shuffle-options'

/** Share of an advanced math quiz drawn from the last-question items. */
const TOP_SHARE = 0.5

/** A math topic's tier by level (the written top items first), or null for a tier that was not judged. */
export function advancedTierByLevel(base: string): Record<SatTierLevel, ExitQuizQuestion[]> | null {
  const written = SAT_TOP_TIER[base]
  if (!written) return null
  const byLevel: Record<SatTierLevel, ExitQuizQuestion[]> = { top: [...written], hard: [], medium: [] }
  for (const q of hardTierFor(base)) byLevel[satTierLevel(q.id) ?? 'hard'].push(withHonestDifficulty(q))
  return byLevel
}

/** The draw of one advanced quiz, as bank items. */
function drawAdvanced(base: string, count: number): ExitQuizQuestion[] {
  const levels = advancedTierByLevel(base)
  if (!levels) {
    const shuffled = shuffleArray(hardTierFor(base))
    return shuffled.slice(0, Math.min(count, shuffled.length))
  }
  const top = shuffleArray(levels.top)
  const hard = shuffleArray(levels.hard)
  const medium = shuffleArray(levels.medium)
  // One top and one hard item are held back while others remain, so a retake
  // in a topic with few of them still brings something new.
  const wantTop = Math.min(Math.round(count * TOP_SHARE), top.length - 1)
  const wantHard = Math.min(count - wantTop, hard.length - 1)
  const picked = [...top.slice(0, wantTop), ...hard.slice(0, wantHard), ...medium, ...top.slice(wantTop), ...hard.slice(wantHard)].slice(0, count)
  return shuffleArray(picked)
}

export function generateExitQuiz(count: number = 10, topicSlug?: string): ExitQuizQuestion[] {
  const base = (topicSlug ?? '').replace(/-advanced$/, '')
  return drawAdvanced(base, count).map((q, i) => ({
    ...q,
    id: `sat-adv-${base}-${i}`,
    category: topicSlug ?? base,
  }))
}

/**
 * A topic's tier in the order the hard-track modules step through it (module N
 * takes item N). The top items are spread over the first `modules` places,
 * starting at a different place for each topic, so every module has some; hard
 * items fill the rest and medium items come last.
 */
export function hardModuleTier(slug: string, modules: number, offset: number): ExitQuizQuestion[] {
  const levels = advancedTierByLevel(slug)
  if (!levels) return hardTierFor(slug)
  const top = levels.top.slice(0, modules)
  // Neighbouring topics start far apart: each module meets 10 neighbours of the 18.
  const start = offset * 5 + Math.floor(offset / 3)
  const places = new Map(top.map((q, j) => [(Math.floor((j * modules) / top.length) + start) % modules, q]))
  const rest = [...levels.hard, ...levels.top.slice(modules), ...levels.medium]
  const first = Array.from({ length: modules }, (_, i) => places.get(i) ?? rest.shift()).filter((q): q is ExitQuizQuestion => !!q)
  return [...first, ...rest]
}
