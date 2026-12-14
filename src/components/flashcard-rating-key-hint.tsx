import { RATING_KEY_LABEL, type FlashcardRating } from '@/lib/flashcard-keys'

/**
 * The keyboard key for a rating button ("1" on Again … "4" on Easy). Hidden on phone-sized
 * screens, where there is no keyboard to press it with.
 */
export function RatingKeyHint({ rating }: { rating: FlashcardRating }) {
  return (
    <kbd
      aria-hidden
      className="mt-1 hidden sm:inline-block rounded border border-current/30 px-1.5 font-mono text-[11px] leading-4 opacity-60"
    >
      {RATING_KEY_LABEL[rating]}
    </kbd>
  )
}
