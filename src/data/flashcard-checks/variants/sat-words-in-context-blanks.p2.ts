import type { CardCheckVariants } from '@/lib/flashcard-check-core'
import { SAT_VOCAB_CONTEXT_HARD } from '@/data/flashcard-checks/sat-vocabulary-context-hard'
import { SAT_VOCABULARY, satVocabCard } from '@/data/flashcards/sat-vocabulary'
import { SAT_VOCAB_WRONG } from '@/data/flashcards/sat-vocabulary-wrong'

/**
 * Two further questions for each SAT word card, after its first passage
 * (../sat-vocabulary-context.ts): the test's other Words in Context form (what
 * the word means as it is used in the text), then a second, SAT-level passage
 * (../sat-vocabulary-context-hard.ts), which `harder` keeps back until the
 * student has had a check on the word. Stored attempts name a question by its
 * place here, so new ones go at the end.
 */
const HARD = new Map(SAT_VOCAB_CONTEXT_HARD.map((q) => [q.word, q]))

export const variants: Record<string, CardCheckVariants> = Object.fromEntries(
  SAT_VOCABULARY.map((w, i) => {
    const at = ((i + 2) % 4) as 0 | 1 | 2 | 3
    const wrong = SAT_VOCAB_WRONG[w.word]
    const hard = HARD.get(w.word)!
    const hardAt = ((i + 1) % 4) as 0 | 1 | 2 | 3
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
          {
            question: `${hard.text} Which choice completes the text with the most logical and precise word or phrase?`,
            options: [...hard.wrong.slice(0, hardAt), hard.answer, ...hard.wrong.slice(hardAt)] as [string, string, string, string],
            correctAnswer: hardAt,
            explanation: hard.why,
            harder: true as const,
          },
        ],
      },
    ]
  }),
)
