/**
 * Keyboard shortcuts for spaced-repetition flashcards, shared by every review screen
 * (the main review page's basic and cloze cards, and the dashboard study session).
 *
 *   Space or Enter  reveal the answer (or the next cloze blank)
 *   1 2 3 4         Again, Hard, Good, Easy, once the answer is showing
 *
 * Number keys sit left to right in the same order as the buttons, so the key matches the
 * button's position. They work on the top row and the number pad.
 */
export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy'

export const RATING_KEYS: Readonly<Record<string, FlashcardRating>> = {
  '1': 'again',
  '2': 'hard',
  '3': 'good',
  '4': 'easy',
}

/** The key shown on each rating button. */
export const RATING_KEY_LABEL: Readonly<Record<FlashcardRating, string>> = {
  again: '1',
  hard: '2',
  good: '3',
  easy: '4',
}

type KeyLike = Pick<KeyboardEvent, 'key' | 'repeat' | 'metaKey' | 'ctrlKey' | 'altKey' | 'target'>

function closestFrom(target: EventTarget | null, selector: string): boolean {
  return typeof Element !== 'undefined' && target instanceof Element && target.closest(selector) !== null
}

/** Somewhere the student is typing: never steal keys from it. */
const TEXT_ENTRY = 'input, textarea, select, [contenteditable=""], [contenteditable="true"]'
/** Any control that handles Space/Enter itself (a focused button clicks on Space). */
const CONTROL = `button, a, summary, [role="button"], ${TEXT_ENTRY}`

/**
 * What a key press means on a flashcard, or null to leave it alone.
 * Held-down keys (auto-repeat) and shortcuts with Cmd/Ctrl/Alt are ignored, so holding Space
 * can't race through cards and browser shortcuts such as Cmd+1 still switch tabs.
 */
export function flashcardKeyAction(e: KeyLike, revealed: boolean): 'reveal' | FlashcardRating | null {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return null
  if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
    if (revealed || closestFrom(e.target, CONTROL)) return null
    return 'reveal'
  }
  const rating = RATING_KEYS[e.key]
  if (!rating || !revealed || closestFrom(e.target, TEXT_ENTRY)) return null
  return rating
}
