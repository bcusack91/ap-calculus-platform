/**
 * Competitive cosmetics catalog — the single source of truth for item ids,
 * prices, and slots. Imported by BOTH the client shop (src/components/PowerUps.tsx)
 * and the server route (src/app/api/competitive/cosmetics/route.ts), so prices
 * are always validated server-side against the same data the shop displays.
 *
 * Cosmetics are PURELY VISUAL flair: they make you look cooler in competitive
 * mode but give NO gameplay advantage, so every match stays perfectly fair.
 * Bought with server-tracked challenge XP (see /api/challenges `totalXpEarned`).
 *
 * Keep this module dependency-free and side-effect-free (it ships in the
 * client bundle). Never repurpose or delete an id once shipped — players own
 * these ids in their persisted `CompetitiveProfile.cosmetics` state.
 */

/** Where an equipped cosmetic renders. All current items style the nameplate. */
export type CosmeticSlot = 'nameplate'

export interface Cosmetic {
  id: string
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic'
  cost: number
  /** Which equip slot this item occupies. */
  slot: CosmeticSlot
  /** Tailwind classes applied to the player's nameplate when equipped. */
  nameplateClass: string
  /**
   * Earned, never bought (W11 season rewards, src/lib/seasons). Not listed in
   * the shop (COSMETICS); the purchase and import actions refuse these ids.
   */
  rewardOnly?: boolean
}

export const COSMETICS: Cosmetic[] = [
  { id: 'neon-trail', name: 'Neon Trail', description: 'A glowing neon outline on your nameplate.', icon: '✨', rarity: 'common', cost: 50, slot: 'nameplate',
    nameplateClass: 'text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.9)]' },
  { id: 'confetti', name: 'Confetti Burst', description: 'A festive sparkle frames your name.', icon: '🎉', rarity: 'common', cost: 75, slot: 'nameplate',
    nameplateClass: 'text-pink-500' },
  { id: 'golden-nameplate', name: 'Golden Nameplate', description: 'Your name shines in radiant gold.', icon: '🏷️', rarity: 'rare', cost: 100, slot: 'nameplate',
    nameplateClass: 'bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent font-extrabold' },
  { id: 'flame-aura', name: 'Flame Aura', description: 'A flickering flame aura around your name.', icon: '🔥', rarity: 'rare', cost: 150, slot: 'nameplate',
    nameplateClass: 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.9)]' },
  { id: 'galaxy', name: 'Galaxy Arena', description: 'A cosmic gradient sweeps across your name.', icon: '🌌', rarity: 'epic', cost: 200, slot: 'nameplate',
    nameplateClass: 'bg-gradient-to-r from-indigo-400 via-accent-muted to-fuchsia-400 bg-clip-text text-transparent font-extrabold' },
  { id: 'champion-crown', name: 'Champion Crown', description: 'A crown sits beside your name.', icon: '👑', rarity: 'epic', cost: 300, slot: 'nameplate',
    nameplateClass: 'text-amber-400 font-extrabold' },
]

/**
 * Season rewards (W11, plan E6): one nameplate per recurring season, granted
 * by src/lib/seasons when a player finishes the season with enough matches.
 * Never sold. Ids are permanent like the shop's.
 */
export const SEASON_REWARD_COSMETICS: Cosmetic[] = [
  { id: 'season-ap-may', name: 'AP Season Laurel', description: 'Played the AP May Season.', icon: '🌸', rarity: 'epic', cost: 0, slot: 'nameplate', rewardOnly: true,
    nameplateClass: 'bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent font-extrabold' },
  { id: 'season-sat-march', name: 'SAT March Star', description: 'Played the SAT March Season.', icon: '⭐', rarity: 'epic', cost: 0, slot: 'nameplate', rewardOnly: true,
    nameplateClass: 'bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent font-extrabold' },
  { id: 'season-act-spring', name: 'ACT Spring Bolt', description: 'Played the ACT Spring Season.', icon: '⚡', rarity: 'epic', cost: 0, slot: 'nameplate', rewardOnly: true,
    nameplateClass: 'bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent font-extrabold' },
  { id: 'season-fall-kickoff', name: 'Fall Kickoff Leaf', description: 'Played the Fall Kickoff Season.', icon: '🍂', rarity: 'rare', cost: 0, slot: 'nameplate', rewardOnly: true,
    nameplateClass: 'text-orange-600 dark:text-orange-400 font-extrabold' },
  { id: 'season-winter-review', name: 'Winter Review Flake', description: 'Played the Winter Review Season.', icon: '❄️', rarity: 'rare', cost: 0, slot: 'nameplate', rewardOnly: true,
    nameplateClass: 'text-cyan-600 dark:text-cyan-300 font-extrabold' },
]

export function getCosmetic(id: string): Cosmetic | undefined {
  return COSMETICS.find((c) => c.id === id) ?? SEASON_REWARD_COSMETICS.find((c) => c.id === id)
}

/** Drop earned-only items from a client-supplied state (the one-time import). */
export function stripRewardCosmetics(state: CosmeticsState): CosmeticsState {
  const owned = state.owned.filter((id) => !getCosmetic(id)?.rewardOnly)
  const equipped: Partial<Record<CosmeticSlot, string>> = {}
  for (const [slot, id] of Object.entries(state.equipped)) {
    if (id && owned.includes(id)) equipped[slot as CosmeticSlot] = id
  }
  return { ...state, owned, equipped }
}

/**
 * Server-persisted cosmetics state, stored as JSON on
 * `CompetitiveProfile.cosmetics`. `initialized: true` marks that the state has
 * been written at least once — after that, the one-time localStorage import is
 * permanently closed for the user.
 */
export interface CosmeticsState {
  owned: string[]
  equipped: Partial<Record<CosmeticSlot, string>>
  xpSpent: number
  initialized: boolean
}

export const EMPTY_COSMETICS_STATE: CosmeticsState = {
  owned: [],
  equipped: {},
  xpSpent: 0,
  initialized: false,
}

/**
 * Coerce an untrusted/unknown JSON value (DB column or client import payload)
 * into a well-formed CosmeticsState: unknown item ids are dropped, equipped
 * entries must be owned and slot-correct, xpSpent is clamped to
 * [0, sum of owned items' prices]. Returns EMPTY_COSMETICS_STATE for null/garbage.
 */
export function sanitizeCosmeticsState(raw: unknown): CosmeticsState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...EMPTY_COSMETICS_STATE }
  const obj = raw as Record<string, unknown>

  const owned = Array.isArray(obj.owned)
    ? [...new Set(obj.owned.filter((id): id is string => typeof id === 'string' && !!getCosmetic(id)))]
    : []

  const equipped: Partial<Record<CosmeticSlot, string>> = {}
  const rawEquipped = obj.equipped
  if (typeof rawEquipped === 'string') {
    // Legacy localStorage shape: a single equipped id (nameplate slot).
    const c = getCosmetic(rawEquipped)
    if (c && owned.includes(c.id)) equipped[c.slot] = c.id
  } else if (rawEquipped && typeof rawEquipped === 'object' && !Array.isArray(rawEquipped)) {
    for (const [slot, id] of Object.entries(rawEquipped as Record<string, unknown>)) {
      if (typeof id !== 'string') continue
      const c = getCosmetic(id)
      if (c && c.slot === slot && owned.includes(c.id)) equipped[c.slot] = c.id
    }
  }

  const maxSpend = owned.reduce((sum, id) => sum + (getCosmetic(id)?.cost ?? 0), 0)
  // Legacy localStorage used `spent`; server state uses `xpSpent`.
  const claimed = Number(obj.xpSpent ?? obj.spent)
  const xpSpent = Math.min(Math.max(0, Number.isFinite(claimed) ? Math.floor(claimed) : 0), maxSpend)

  return { owned, equipped, xpSpent, initialized: obj.initialized === true }
}
