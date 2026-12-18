/**
 * The parts of "Reset deck" the page and the server share (no database code
 * here, so the client component can import it). See src/lib/flashcard-deck-reset.ts.
 */

export type DeckResetMode = 'empty' | 'fresh'
export const DECK_RESET_MODES: readonly DeckResetMode[] = ['empty', 'fresh']

/** The word a student types to confirm. */
export const DECK_RESET_CONFIRM_WORD = 'reset'

/** Did the student type the confirm word? Case and surrounding spaces don't matter. */
export function isDeckResetConfirmed(typed: string | null | undefined): boolean {
  return (typed ?? '').trim().toLowerCase() === DECK_RESET_CONFIRM_WORD
}

/** courseSlug '' means every subject. */
export const ALL_SUBJECTS = ''

const plural = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'card' : 'cards'}`

/** What each kind of reset does, in the words the student sees. */
export function deckResetModeCopy(mode: DeckResetMode, subject: string, cards: number, all = false): { title: string; detail: string; button: string } {
  const which = all ? `all ${plural(cards)}` : `your ${plural(cards)} in ${subject}`
  if (mode === 'empty') {
    return {
      title: 'Empty the deck',
      detail: `Removes ${which} from all of your decks. A topic's cards come back when you take its exit quiz again, or when you finish a video you have not finished before.`,
      button: all ? 'Empty all my cards' : `Empty my ${subject} cards`,
    }
  }
  return {
    title: 'Keep the cards, start them over',
    detail: `Keeps ${which} but erases your progress on them, so every card is new again. They come back as new cards, up to your daily new-card limit.`,
    button: all ? 'Start all my cards over' : `Start my ${subject} cards over`,
  }
}

/** The line shown once a reset went through. */
export function deckResetDoneMessage(mode: DeckResetMode, subject: string, cards: number, all = false): string {
  const which = all ? plural(cards) : `${plural(cards)} in ${subject}`
  return mode === 'empty' ? `Done. ${which} left your decks.` : `Done. ${which} are new again.`
}
