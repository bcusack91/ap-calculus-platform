import type { DiceBearAvatarData, DiceBearStyleId } from '@/types/avatar'
import { practiceBotLabel } from '@/lib/ai-opponent'

/**
 * A fresh name and face for the AI practice bot, so each match feels like a new
 * opponent. The bot is never presented as a student: the name is always
 * labelled "Practice bot · Alex" (owner decision 4, plan E8).
 *
 * SERVER-ONLY: this dynamically imports @dicebear (via avatar-styles) to bake
 * the SVG, exactly like the user avatar route. Import it only from route
 * handlers — never from a client component.
 *
 * The identity is stored per-match in gameData at creation time, NOT on the
 * shared bot user record (which many concurrent matches share). The match GET
 * swaps it in for the bot's slot.
 */

// Gender-neutral first names (shown as "Practice bot · <name>").
const FIRST_NAMES = [
  'Alex', 'Jordan', 'Sam', 'Taylor', 'Casey', 'Riley', 'Jamie', 'Morgan',
  'Avery', 'Quinn', 'Cameron', 'Skyler', 'Drew', 'Reese', 'Parker', 'Rowan',
  'Charlie', 'Emerson', 'Finley', 'Harper', 'Kai', 'Logan', 'Noah', 'Sage',
  'Blake', 'Devon', 'Elliot', 'Frankie', 'Gray', 'Hayden', 'Jesse', 'Lane',
  'Marlowe', 'Nico', 'Oakley', 'Peyton', 'River', 'Shiloh', 'Tatum', 'Wren',
]
// Friendly DiceBear styles. The label, not the face, says it is a bot.
const AI_STYLES: DiceBearStyleId[] = ['adventurer', 'big-smile', 'lorelei', 'micah', 'open-peeps']

const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)]

export interface AIOpponentIdentity {
  name: string
  avatar: DiceBearAvatarData
}

/** Generate a random name + DiceBear avatar for one AI practice match. */
export async function makeRandomAIIdentity(): Promise<AIOpponentIdentity> {
  const { generateAvatarSvg, styleSupportsEmotion } = await import('@/lib/avatar-styles')

  const style = pick(AI_STYLES)
  const seed = Math.random().toString(36).slice(2, 12)
  const base = { style, seed }

  const avatar: DiceBearAvatarData = {
    v: 2,
    style,
    seed,
    svg: generateAvatarSvg(base),
    // Expression variants so the bot genuinely smiles/frowns on its answers,
    // just like a real player's avatar (styles that can't express omit these).
    ...(styleSupportsEmotion(style)
      ? {
          svgHappy: generateAvatarSvg({ ...base, emotion: 'happy' }),
          svgSad: generateAvatarSvg({ ...base, emotion: 'sad' }),
        }
      : {}),
  }

  return { name: practiceBotLabel(pick(FIRST_NAMES)), avatar }
}
