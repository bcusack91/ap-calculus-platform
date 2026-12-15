import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-sentence-structure-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What two parts does every clause have?`]: {
    question: r`Read this clause: "the old car makes a loud noise." What are its subject and its verb?`,
    options: [r`The subject is "noise" and the verb is "makes"`, r`The subject is "car" and the verb is "makes"`, r`The subject is "car" and the verb is "loud"`, r`The subject is "old" and the verb is "noise"`],
    correctAnswer: 1,
    explanation: r`The subject is who or what the clause is about, "car," and the verb is what it does, "makes." "Noise" is the thing being made, not the thing doing the making. "Old" and "loud" only describe, so neither can be the subject or the verb.`,
  },
  [r`What is a dependent clause?`]: {
    question: r`End punctuation has been left off. Which of these is a dependent clause?`,
    options: [r`since the team lost its captain`, r`the team lost its best captain`, r`after the last game of the year`, r`the captain of the losing team`],
    correctAnswer: 0,
    explanation: r`"Since the team lost its captain" has a subject and a verb, but "since" keeps it from standing alone. "The team lost its best captain" stands alone, so it is independent. The other two groups have no verb, so they are not clauses at all.`,
  },
  [r`Name six words that start a dependent clause.`]: {
    question: r`Read this sentence: "______ the road was icy, the bus ran on time." Which word correctly fills the blank?`,
    options: [r`However`, r`Also`, r`Therefore`, r`Although`],
    correctAnswer: 3,
    explanation: r`"Although" starts a dependent clause, so the first part can lean on the main sentence after the comma. "However," "also" and "therefore" do not start dependent clauses. With one of them, two complete sentences would be joined by only a comma.`,
  },
  [r`What is a sentence fragment?`]: {
    question: r`Each of these is written as a sentence. Which one is really a fragment?`,
    options: [r`The library printer broke.`, r`Nobody can print today.`, r`The printer in the library.`, r`It ran out of ink again.`],
    correctAnswer: 2,
    explanation: r`"The printer in the library" names a thing but has no verb, so we never learn what the printer does. The other three each have a subject, a verb and a finished thought: "printer broke," "nobody can print" and "it ran."`,
  },
  [r`How do you fix a fragment that starts with a word like "because"?`]: {
    question: r`A student wrote the fragment "Because the oven broke." Which version fixes it?`,
    options: [r`Because the oven broke; we ordered dinner.`, r`Because the oven broke. We ordered dinner.`, r`Because the oven broke late on Friday night.`, r`Because the oven broke, we ordered dinner.`],
    correctAnswer: 3,
    explanation: r`A fragment that starts with "because" must be attached to a complete sentence, and a comma does that here. A semicolon or a period still leaves "Because the oven broke" standing by itself. Adding "late on Friday night" makes the fragment longer but does not finish the thought.`,
  },
  [r`What is a run-on sentence?`]: {
    question: r`Which of these is a run-on sentence?`,
    options: [r`The store was crowded we left early.`, r`We left the crowded store very early.`, r`The store was crowded, so we left.`, r`We left when the store got crowded.`],
    correctAnswer: 0,
    explanation: r`"The store was crowded" and "we left early" are both complete sentences, and nothing separates them. "We left the crowded store very early" is just one complete sentence. The version with a comma and "so" is joined correctly, and "when the store got crowded" is a dependent clause that needs no extra mark.`,
  },
  [r`What are the three ways to fix a run-on?`]: {
    question: r`Which version fixes this run-on? "The show was sold out we watched it online."`,
    options: [r`The show was sold out, we watched it online.`, r`The show was sold out. We watched it online.`, r`The show was sold. Out we watched it online.`, r`The show, was sold out we watched it online.`],
    correctAnswer: 1,
    explanation: r`"The show was sold out" and "We watched it online" are both complete, so a period between them works. A comma alone makes a comma splice. The other versions put the mark in the wrong place and still do not separate the two sentences.`,
  },
  [r`What punctuation rule applies when a dependent clause comes first in a sentence?`]: {
    question: r`One comma is missing: "When the timer beeps take the cookies out of the oven." Where does it belong?`,
    options: [r`After the word "timer"`, r`After the word "take"`, r`After the word "beeps"`, r`After the word "cookies"`],
    correctAnswer: 2,
    explanation: r`The dependent clause is "When the timer beeps," and the main sentence starts at "take," so the comma goes after "beeps." A comma after "timer" splits the subject from its verb. A comma after "take" or "cookies" breaks up the main sentence.`,
  },
}
