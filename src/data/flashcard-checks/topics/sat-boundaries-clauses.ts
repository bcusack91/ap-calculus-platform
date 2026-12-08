import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-boundaries-clauses`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Two complete clauses meet at the blank. Which joins are legal, and which two are always wrong?`]: {
    question: r`The bakery on Fenn Street sells out of rye bread by nine every ______ owner refuses to bake a second batch.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`morning, the`, r`morning the`, r`morning; the`, r`morning and, the`],
    correctAnswer: 2,
    explanation: r`Both sides can stand alone, so a semicolon is a legal join. The comma alone is a comma splice, no mark is a run-on, and "and" needs its comma in front of it, not after it.`,
  },
  [r`How do you test whether the words on one side of the blank are a complete clause?`]: {
    question: r`Engineers tested the bridge cable at four times its rated ______ is the standard the province requires for all new crossings.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`load, which`, r`load; which`, r`load. Which`, r`load which,`],
    correctAnswer: 0,
    explanation: r`The right side opens with "which," so it cannot stand alone as a sentence, and a semicolon or period there is wrong. A comma attaches the "which" description to the complete clause on the left. A comma after "which" splits it from its own verb.`,
  },
  [r`Comma before "and" or not? "The council met on Monday__ and approved the budget."`]: {
    question: r`The surveyors mapped the northern ridge in ______ returned the following year to chart the caves beneath it.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`June; and`, r`June. And`, r`June and,`, r`June and`],
    correctAnswer: 3,
    explanation: r`After "and" comes "returned," a verb with no new subject: the surveyors mapped and returned. That is one clause, so no mark goes before "and." A semicolon or period would leave "returned the following year" without a subject, and a comma after "and" splits it from its verb.`,
  },
  [r`Which three marks never go with a joining word such as "but" or "so" between two complete clauses?`]: {
    question: r`The reservoir was full by early ______ the city still asked residents to limit watering through the summer.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`April; yet`, r`April, yet`, r`April yet,`, r`April yet`],
    correctAnswer: 1,
    explanation: r`A complete clause stands on each side of "yet," so a comma goes before the conjunction. A semicolon joins two clauses without help and does not take "yet," a comma after the conjunction is on the wrong side, and no mark leaves two clauses run together.`,
  },
  [r`What must stand on the left of a colon, and what may follow it on the right?`]: {
    question: r`The night market in the old quarter is known for two ______ skewers and a sweet tea brewed with cardamom.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`things; grilled`, r`things: grilled`, r`things. Grilled`, r`things grilled`],
    correctAnswer: 1,
    explanation: r`The left side is a complete clause, and the right side names the two things, which is the colon's job. A semicolon and a period both need a complete clause on the right, and a pair of foods is not one. No mark runs the explanation into the clause.`,
  },
  [r`Colon or nothing? "The three finalists were__ Ortiz, Bell and Nakamura."`]: {
    question: r`Last season the cooperative shipped its honey ______ Lisbon, Osaka, and Montreal.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`to:`, r`to —`, r`to,`, r`to`],
    correctAnswer: 3,
    explanation: r`"The cooperative shipped its honey to" is not a complete clause, because it stops before saying where. A colon or a dash needs a complete clause on the left, and a comma would cut "to" off from the places that finish it. The list alone does not earn a colon.`,
  },
  [r`A single dash appears among the options at a clause boundary. Which rules does it follow?`]: {
    question: r`The divers soon learned why the reef had gone ______ fishing boat had dragged its anchor across it for a mile.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`quiet — a`, r`quiet, a`, r`quiet a`, r`quiet and, a`],
    correctAnswer: 0,
    explanation: r`The left side is a complete clause that raises a question, and the right side answers it, so a single dash works exactly as a colon would. The comma alone is a comma splice, no mark is a run-on, and "and" with a comma after it is not a legal join.`,
  },
  [r`"The first trial failed, however, the second succeeded." What is wrong, and how is it fixed?`]: {
    question: r`Which change fixes the error in this sentence? "The seed bank lost power for nine days, however, none of the stored samples thawed."`,
    options: [r`Delete the comma that comes after "however"`, r`Replace the word "however" with "therefore"`, r`Change the comma before "however" to a semicolon`, r`Delete the comma that comes before "however"`],
    correctAnswer: 2,
    explanation: r`Two complete clauses stand on either side of "however," and a linking word cannot join them, so the sentence is a comma splice. A semicolon before "however" supplies the join. Deleting either comma leaves even less between the clauses, and "therefore" is a linking word too, so swapping it in changes nothing.`,
  },
  [r`A linking word such as "however" sits at the blank. Taking it out leaves just one clause. How is it punctuated?`]: {
    question: r`Most owls hunt at night. The burrowing ______ is often active in full daylight.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`owl; however,`, r`owl, however;`, r`owl however`, r`owl, however,`],
    correctAnswer: 3,
    explanation: r`Take out "however" and one clause remains: "The burrowing owl is often active in full daylight." The linking word interrupts that clause, so it takes a comma on each side. A semicolon on either side would need a complete clause on both sides, and no commas leave the interruption unmarked.`,
  },
  [r`The linking word comes late, between commas: "The oldest bell is cracked__ the newer bells, however, still ring." What goes at the blank?`]: {
    question: r`The north slope gets snow by ______ south slope, by contrast, stays bare until January.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`October, the`, r`October the`, r`October; the`, r`October: the`],
    correctAnswer: 2,
    explanation: r`"By contrast" sits inside the second clause and joins nothing. Cross it out and two complete clauses remain, so a semicolon is needed. The comma is a comma splice, no mark is a run-on, and a colon is wrong because the second clause contrasts with the first and does not explain it.`,
  },
  [r`A clause opens with because, although, when or if. How is it punctuated when it comes first, and when it comes last?`]: {
    question: r`The beekeepers moved their hives to higher ______ the valley orchards had been sprayed that week.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`ground because`, r`ground. Because`, r`ground; because`, r`ground because,`],
    correctAnswer: 0,
    explanation: r`The "because" clause follows its main clause, so no mark is needed. A period would leave the "because" clause standing alone, a semicolon needs a complete clause on its right, and a comma after "because" splits the word from its own subject.`,
  },
  [r`A subordinate clause runs thirty words and holds commas of its own. Where does its comma go, and can a semicolon replace it?`]: {
    question: r`While the two oldest looms in the mill, both built before 1900 and repaired many times since, still run every ______ newer machines sit idle for want of parts.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`day; the`, r`day, the`, r`day. The`, r`day the`],
    correctAnswer: 1,
    explanation: r`Everything up to the blank belongs to the "While" clause, however long it is, and the main clause starts at "the newer machines." A comma goes just before that subject. The semicolon and period need a complete clause on the left, and no mark runs the two together.`,
  },
  [r`Two complete clauses, and both a semicolon and a colon are offered. How do you choose?`]: {
    question: r`The east bank of the river was settled by ______ west bank stayed forest for another two centuries.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`1650: the`, r`1650, the`, r`1650; the`, r`1650 the`],
    correctAnswer: 2,
    explanation: r`Both sides are complete, so the comma is a splice and no mark is a run-on. The second clause does not explain the first; it sets the west bank against the east bank. A contrast takes a semicolon, not a colon.`,
  },
}
