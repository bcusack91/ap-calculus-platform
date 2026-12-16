import type { CardCheckVariants } from '@/lib/flashcard-check-core'
import { SAT_VOCABULARY, satVocabCard } from '@/data/flashcards/sat-vocabulary'
import { SAT_VOCAB_WRONG } from '@/data/flashcards/sat-vocabulary-wrong'

/**
 * A second question for each SAT word card, in the test's other Words in
 * Context form: what the word means as it is used in the text.
 */
export const variants: Record<string, CardCheckVariants> = Object.fromEntries(
  SAT_VOCABULARY.map((w, i) => {
    const at = ((i + 2) % 4) as 0 | 1 | 2 | 3
    const wrong = SAT_VOCAB_WRONG[w.word]
    // The dictionary form, so the choices match it ('check': restrain), or the whole phrase ('bear out').
    const bold = /\*\*([^*]+)\*\*/.exec(w.sentence)![1]
    const asked = bold.includes(' ') ? bold : w.word
    return [
      satVocabCard(w).front,
      {
        kind: 'concept' as const,
        more: [
          {
            question: `${w.sentence.replace(/\*\*/g, '')} As used in the text, what does ${asked.includes(' ') ? 'the phrase' : 'the word'} "${asked}" most nearly mean?`,
            options: [...wrong.slice(0, at), w.synonym, ...wrong.slice(at)] as [string, string, string, string],
            correctAnswer: at,
            explanation: `Here the meaning is: ${w.definition[0].toLowerCase()}${w.definition.slice(1)} The closest choice is "${w.synonym}."`,
          },
        ],
      },
    ]
  }),
)
