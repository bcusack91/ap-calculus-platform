import type { CardCheck } from '@/lib/flashcard-check-core'
import { ASVAB_VOCABULARY, asvabVocabCard } from '@/data/flashcards/asvab-vocabulary'

/**
 * Card checks for the ASVAB word deck, asked the way the ASVAB asks a
 * word-alone question. Built from the deck itself (each word carries its three
 * wrong answers), so a wording fix there reaches its check too. The topic's 14
 * strategy cards have no check and are left out of the daily check.
 */
export const checks: Record<string, CardCheck> = Object.fromEntries(
  ASVAB_VOCABULARY.map((w, i) => {
    const at = (i % 4) as 0 | 1 | 2 | 3
    const options = [...w.wrong.slice(0, at), w.synonym, ...w.wrong.slice(at)] as [string, string, string, string]
    const name = w.word[0].toUpperCase() + w.word.slice(1)
    return [
      asvabVocabCard(w).front,
      {
        question: `**${name}** (${w.pos}) most nearly means`,
        options,
        correctAnswer: at,
        explanation: `${name}: ${w.definition[0].toLowerCase()}${w.definition.slice(1)} The best synonym is "${w.synonym}."${w.trap ? ` ${w.trap}` : ''}`,
      },
    ]
  }),
)
