import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-sentence-structure-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What two parts does every clause have?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote, "My cousin from Texas every summer." What does this need to become a clause?`,
        options: [r`A verb that tells what the cousin does`, r`A subject that tells who this is about`, r`A place that tells where he comes from`, r`A time word that tells when this happens`],
        correctAnswer: 0,
        explanation: r`The words name a subject, "cousin," but never say what he does, so a verb such as "visits" is missing. The subject, the place ("Texas") and the time ("every summer") are already there.`,
      },
      {
        question: r`Read these words: "Every morning, ______ barks at the mail truck." The blank needs a subject. Which choice works?`,
        options: [r`loudly`, r`outside`, r`so angry`, r`our dog`],
        correctAnswer: 3,
        explanation: r`A subject names who or what does the action, and "our dog" names who barks. "Loudly" and "outside" tell how and where the barking happens. "So angry" only describes, so it cannot do the barking.`,
      },
    ],
  },
  [r`What is a dependent clause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "We stayed inside while the storm passed." Which part of it is a dependent clause?`,
        options: [r`We stayed inside while`, r`We stayed inside`, r`while the storm passed`, r`the storm passed`],
        correctAnswer: 2,
        explanation: r`"While the storm passed" has a subject and a verb but cannot stand alone, because "while" ties it to the rest. "We stayed inside" and "the storm passed" can each stand alone, so they are independent. "While" belongs with the words after it, not the words before it.`,
      },
      {
        question: r`"Although the test was hard" has a subject and a verb. Why can it still not stand alone as a sentence?`,
        options: [r`The word "hard" is not strong enough to end on`, r`The word "although" leaves the thought unfinished`, r`The word "was" cannot be the verb of a sentence`, r`The word "test" does not name a person or animal`],
        correctAnswer: 1,
        explanation: r`"Although" tells the reader that another idea is coming, so the thought is not finished. "The test was hard" would be a complete sentence without it. "Was" is a real verb, and a subject can be a thing as well as a person.`,
      },
    ],
  },
  [r`Name six words that start a dependent clause.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these sentences has a dependent clause in it?`,
        options: [r`I will call you about the plans.`, r`I will call you if the plans change.`, r`I called you, and the plans changed.`, r`The plans changed after my call.`],
        correctAnswer: 1,
        explanation: r`"If the plans change" has a subject and a verb and starts with "if," so it is a dependent clause. "About the plans" and "after my call" have no verb, so they are not clauses. In the sentence with "and," both halves can stand alone.`,
      },
      {
        question: r`Read this sentence: "Leo reads the map while his dad drives the truck." Which word starts the dependent clause?`,
        options: [r`reads`, r`his`, r`while`, r`drives`],
        correctAnswer: 2,
        explanation: r`The dependent clause is "while his dad drives the truck," and "while" is the word that starts it. "Reads" and "drives" are verbs. "His" comes after "while," so the clause has already started by then.`,
      },
    ],
  },
  [r`What is a sentence fragment?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote, "Since we moved to the new house." Why is this a fragment?`,
        options: [r`It does not have any verb in it`, r`It does not have any subject in it`, r`It does not have enough words in it`, r`It does not have a finished thought`],
        correctAnswer: 3,
        explanation: r`"Since" makes the reader wait for the rest of the idea, so the thought is unfinished. The words do have a subject, "we," and a verb, "moved." The number of words does not matter, because very short sentences can be complete.`,
      },
      {
        question: r`Each of these is short. Which one is a complete sentence and not a fragment?`,
        options: [r`Two birds sang.`, r`When birds sing.`, r`On a low branch.`, r`The small birds.`],
        correctAnswer: 0,
        explanation: r`"Two birds sang" has a subject, a verb and a finished thought, so it is complete even though it is short. "When birds sing" leaves the thought unfinished. "On a low branch" and "The small birds" have no verb.`,
      },
    ],
  },
  [r`How do you fix a fragment that starts with a word like "because"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this draft: "I was late to class. Because my alarm did not ring." Which version fixes the error?`,
        options: [r`I was late to class; because my alarm did not ring.`, r`I was late to class. Because my old alarm did not ring.`, r`I was late to class because my alarm did not ring.`, r`I was late. To class because my alarm did not ring.`],
        correctAnswer: 2,
        explanation: r`Attaching the "because" part to the complete sentence "I was late to class" fixes the fragment. A semicolon needs a complete sentence on both sides, so it fails. Adding "old" changes nothing, and moving the period creates a new fragment that starts with "To class."`,
      },
      {
        question: r`"When the concert ended." is a fragment. Which words fill the blank to fix it? "When the concert ended, ______."`,
        options: [r`and the loud music`, r`everyone went home`, r`in the dark parking lot`, r`after the final song`],
        correctAnswer: 1,
        explanation: r`The fragment must be attached to a complete sentence, and "everyone went home" has a subject, a verb and a finished thought. The other choices have no verb, so the reader would still be waiting to learn what happened.`,
      },
    ],
  },
  [r`What is a run-on sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`This run-on is two complete sentences pushed together: "My sister cooks dinner my brother washes the dishes." Where does the first sentence end?`,
        options: [r`After the word "cooks"`, r`After the word "dinner"`, r`After the word "brother"`, r`After the word "washes"`],
        correctAnswer: 1,
        explanation: r`"My sister cooks dinner" and "my brother washes the dishes" can each stand alone, so the break comes after "dinner." Stopping after "cooks" would leave "dinner my brother washes the dishes," which does not work. Stopping after "brother" or "washes" cuts the second sentence apart.`,
      },
      {
        question: r`Why is this a run-on sentence? "The dog barked the baby woke up."`,
        options: [r`One long sentence has too many words to follow`, r`The second part of the sentence has no subject`, r`The first part of the sentence is missing a verb`, r`Two complete sentences have no mark between them`],
        correctAnswer: 3,
        explanation: r`"The dog barked" and "the baby woke up" are both complete, and nothing separates them. Being a run-on has nothing to do with length, and this one is quite short. Each part has its own subject ("dog," "baby") and its own verb ("barked," "woke").`,
      },
    ],
  },
  [r`What are the three ways to fix a run-on?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which change would NOT fix this run-on? "Nina fixed the bike it works again."`,
        options: [r`Put a semicolon after "bike"`, r`Put a period after "bike" and write "It"`, r`Put a comma after "bike"`, r`Put a comma and "and" after "bike"`],
        correctAnswer: 2,
        explanation: r`A comma alone cannot join two complete sentences, so that change only turns the run-on into a comma splice. A semicolon, a period with a capital letter, and a comma plus "and" are the three correct fixes.`,
      },
      {
        question: r`Read these words: "The soup is too hot ______ it needs to cool." Which choice correctly fills the blank?`,
        options: [r`a semicolon`, r`a comma`, r`no mark at all`, r`a comma and "also"`],
        correctAnswer: 0,
        explanation: r`Both sides are complete sentences, so a semicolon can join them. A comma alone makes a comma splice, and no mark leaves a run-on. "Also" is not a FANBOYS word, so a comma plus "also" is still a comma splice.`,
      },
    ],
  },
  [r`What punctuation rule applies when a dependent clause comes first in a sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these sentences is punctuated correctly?`,
        options: [r`If the library is open, I will study there.`, r`If the library is open; I will study there.`, r`If the library is open. I will study there.`, r`If the library, is open I will study there.`],
        correctAnswer: 0,
        explanation: r`A dependent clause that comes first is followed by a comma, right where the main sentence begins. A semicolon or a period would leave "If the library is open" standing alone, and it cannot. A comma after "library" splits the subject from its verb.`,
      },
      {
        question: r`Three of these sentences are correct as written. Which one needs a comma added?`,
        options: [r`Sam finished the race because he trained.`, r`Sam finished the long race in one hour.`, r`Sam ran faster when his friends cheered.`, r`Although Sam was tired he finished the race.`],
        correctAnswer: 3,
        explanation: r`"Although Sam was tired" is a dependent clause that comes first, so a comma must follow "tired." When the dependent clause comes last, as in "because he trained" or "when his friends cheered," no comma is needed. The sentence that ends "in one hour" has only one clause.`,
      },
    ],
  },
}
