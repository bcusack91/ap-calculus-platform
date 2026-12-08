import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-punctuation-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Both sides of the blank are complete clauses, and the second contains 'however' or 'for example' mid-clause`]: {
    kind: 'concept',
    more: [
      {
        question: r`The north slope of the island receives rain almost every ______ south slope, on the other hand, may stay dry for months at a time.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`afternoon, the`, r`afternoon the`, r`afternoon: the`, r`afternoon; the`],
        correctAnswer: 3,
        explanation: r`Each side has its own subject and verb (the north slope receives; the south slope may stay), and "on the other hand" only interrupts the second clause. A semicolon joins the two clauses. The comma is a splice, no mark is a run-on, and a colon would wrongly present the dry slope as an explanation of the wet one.`,
      },
      {
        question: r`The first lighthouse on the point stood for more than a ______ replacement, however, was undermined by the sea within ten years.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`century, its`, r`century. Its`, r`century its`, r`century: its`],
        correctAnswer: 1,
        explanation: r`Two complete clauses meet at the blank, and "however" sits inside the second one between its own commas, so it cannot join them. A period ends the first sentence correctly. The comma is a splice, no mark fuses the clauses, and the colon fails because the second clause contrasts with the first.`,
      },
    ],
  },
  [r`Two complete clauses with no joining word, and the second contradicts the first. Why does a colon fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Travel guides describe the canyon road as an easy afternoon ______ drivers who know it allow two full days.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`drive, local`, r`drive; local`, r`drive: local`, r`drive local`],
        correctAnswer: 1,
        explanation: r`The guides say one thing and the local drivers do the opposite, so the second clause does not explain the first and a colon is wrong. Two complete clauses with no joining word take a semicolon. The comma is a splice and no mark is a run-on.`,
      },
      {
        question: r`The label on the jar lists honey as the only ______ laboratory test found that nearly half the contents were corn syrup.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`ingredient: a`, r`ingredient a`, r`ingredient; a`, r`ingredient, a`],
        correctAnswer: 2,
        explanation: r`The test result contradicts the label, and a colon between clauses promises that the second spells out the first, so the colon fails on meaning. The semicolon joins two complete clauses without making that promise. The comma splices them, and no mark runs them together.`,
      },
    ],
  },
  [r`'The paint dried overnight ___ yet the crew waited a second day.' A new subject follows 'yet'. Which mark?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The committee never published its ______ did it explain why the report had been delayed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`findings nor`, r`findings, nor`, r`findings; nor`, r`findings: nor`],
        correctAnswer: 1,
        explanation: r`After "nor" comes a full clause with its own subject ("did it explain"), so two complete clauses are joined by a conjunction and a comma goes before it. Without the comma the clauses run together. A semicolon or a colon already joins on its own, so "nor" after one is a doubled join.`,
      },
      {
        question: r`The glacier retreated two kilometers during the past ______ the lake at its foot tripled in size.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`decade and`, r`decade: and`, r`decade; and`, r`decade, and`],
        correctAnswer: 3,
        explanation: r`"The lake" is a new subject with its own verb, "tripled," so a complete clause stands on each side of "and" and a comma goes before it. Leaving the comma out is right only when the second verb shares the first subject. The colon and the semicolon each put a second joining mark in front of the conjunction.`,
      },
    ],
  },
  [r`A long 'Because...' or 'Although...' opener stretched by participial phrases, then a blank before the main clause`]: {
    kind: 'concept',
    more: [
      {
        question: r`When the river froze early, trapping the last grain barges of the season a full day's journey short of the ______ mills closed for the winter and bread prices doubled.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`port, the city's`, r`port; the city's`, r`port: the city's`, r`port. The city's`],
        correctAnswer: 0,
        explanation: r`"When" makes everything before the blank dependent, and the "trapping" phrase lengthens the opener without completing it. A comma attaches the opener to the main clause. A semicolon, a colon or a period would each need a sentence on the left, and "When the river froze early..." is not one.`,
      },
      {
        question: r`While the printed score gives the tempo as slow, and while most conductors have followed that marking for a ______ composer's own recording moves nearly twice as fast.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`century: the`, r`century, the`, r`century; the`, r`century the`],
        correctAnswer: 1,
        explanation: r`The left side is two "while" clauses joined by "and," and no main clause has appeared yet, so it cannot stand alone. The opener takes a comma before the main clause. The semicolon and the colon need a complete clause on the left, and no mark runs the opener into the subject of the main clause.`,
      },
    ],
  },
  [r`Complete clause, then a noun phrase that answers or renames what the clause promised`]: {
    kind: 'concept',
    more: [
      {
        question: r`The city replaced its diesel buses with electric ones over a single ______ that cut the fleet's fuel bill by more than half.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`summer a change`, r`summer; a change`, r`summer, a change`, r`summer. A change`],
        correctAnswer: 2,
        explanation: r`The clause before the blank holds nothing back, and "a change that cut..." sums up the whole statement, so the phrase is attached with a comma. It is a noun phrase, not a sentence, because "cut" sits inside the "that" clause, so the semicolon and the period fail. No mark runs "a change" into "summer."`,
      },
      {
        question: r`The archive's letters reveal what the poet feared ______ loss of her eyesight.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`most, the`, r`most; the`, r`most: the`, r`most. The`],
        correctAnswer: 2,
        explanation: r`The clause is complete but withholds the thing the poet feared, and the noun phrase supplies it, so a colon is right. A comma would make "the loss" rename "most," which names nothing. A semicolon or a period needs a clause on the right, and "the loss of her eyesight" has no verb.`,
      },
    ],
  },
  [r`'...; a ruling that judges still cite.' The phrase contains the verb 'cite'. Why is it not a sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The publisher printed the atlas on waterproof paper at twice the usual ______ that the firm recovered within a single year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`cost. An expense`, r`cost; an expense`, r`cost an expense`, r`cost, an expense`],
        correctAnswer: 3,
        explanation: r`"Recovered" is the verb of the "that" clause, not of "an expense," so the words after the blank are a noun phrase and cannot follow a period or a semicolon. The phrase renames what came before and takes a comma. Without a mark, "cost an expense" reads as one garbled phrase.`,
      },
      {
        question: r`A century ago the railway chose a route along the coast instead of one through the ______ that still shapes where the region's towns are found.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hills, a move`, r`hills. A move`, r`hills; a move`, r`hills a move`],
        correctAnswer: 0,
        explanation: r`"A move that still shapes..." looks like a sentence because it contains "shapes," but that verb is inside the "that" clause and "a move" has no verb of its own. A noun phrase that relabels the statement is attached with a comma. The period and the semicolon need a full clause on the right.`,
      },
    ],
  },
  [r`A clause ends '...discovered why the well had gone dry' and a noun phrase follows. Why is a comma wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`By the end of the dig, the team understood how the villa's owners had grown so ______ monopoly on the dye trade along the coast.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`wealthy: a`, r`wealthy; a`, r`wealthy, a`, r`wealthy a`],
        correctAnswer: 0,
        explanation: r`The clause raises a question (how the owners grew wealthy) and the noun phrase answers it, so a colon delivers the answer. A comma would attach "a monopoly" to "wealthy" as if renaming it. The semicolon needs a sentence on its right, and no mark leaves the phrase with nothing to connect it.`,
      },
      {
        question: r`A hidden camera finally revealed who had been opening the feed bins at ______ orangutan that had learned to work the latch.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`night. An`, r`night, an`, r`night an`, r`night: an`],
        correctAnswer: 3,
        explanation: r`The clause promises an identity (who had been opening the bins) and the phrase supplies it, which calls for a colon. With a comma, "an orangutan" would rename "night." A period leaves a fragment, since "had learned" belongs to the "that" clause, and no mark runs the phrase into the clause.`,
      },
    ],
  },
  [r`Complete clause announcing a set, followed by a list whose items are separated by semicolons`]: {
    kind: 'concept',
    more: [
      {
        question: r`The expedition's doctor packed remedies for two dangers above all ______ sickness, which can strike any climber above the snow line; and frostbite, which the team's thin gloves made likely.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`others; altitude`, r`others, altitude`, r`others. Altitude`, r`others: altitude`],
        correctAnswer: 3,
        explanation: r`The clause is complete and announces two dangers, and the two noun phrases that follow name them, so a colon introduces the list. The semicolon later in the sentence divides the two items; one at the blank would need a sentence on its right, as would a period. A comma would run the first item into the clause.`,
      },
      {
        question: r`The cookbook divides its recipes among three ______ which need no cooking at all; stews, most of which simmer for hours; and breads.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`sections, salads,`, r`sections; salads,`, r`sections: salads,`, r`sections. Salads,`],
        correctAnswer: 2,
        explanation: r`"The cookbook divides its recipes among three sections" is complete and promises three things, and the list delivers them, so the mark is a colon. The semicolons inside the list separate items that carry commas and are not a model for the blank. A period or a semicolon here would be followed by a verbless list, and a comma cannot launch it.`,
      },
    ],
  },
  [r`The words before a list end in a verb or a preposition ('included', 'such as'). Colon or no mark?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The valley's farmers have switched to drought-tolerant crops ______ sorghum, millet, and cowpeas.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`such as:`, r`such as`, r`such as,`, r`such as—`],
        correctAnswer: 1,
        explanation: r`"The valley's farmers have switched to drought-tolerant crops such as" stops before the thought is finished, so it is not a complete clause and no colon or dash can follow it. A comma would separate "such as" from the examples it introduces. The list follows with no mark.`,
      },
      {
        question: r`The three largest ______ a regional bank, a pension fund, and the city itself.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`lenders are`, r`lenders are:`, r`lenders are—`, r`lenders are,`],
        correctAnswer: 0,
        explanation: r`The words before the list end in the verb "are," which still needs the list to complete it. A colon or a dash needs a complete clause on its left, and "The three largest lenders are" is not one. A comma would split the verb from the words that finish it.`,
      },
    ],
  },
  [r`Each item in a series is a name, a comma and a description. Which mark separates the items?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The club's founders were Priya Nair, who kept the ______ Holt, who built the first darkroom; and Ilse Brandt, who taught the classes.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`accounts, Owen`, r`accounts: Owen`, r`accounts; Owen`, r`accounts—Owen`],
        correctAnswer: 2,
        explanation: r`Every item is a name plus a "who" clause set off by a comma, so semicolons must separate the items, and "; and Ilse Brandt" shows the pattern. A comma would bury the boundary among the commas inside the items. A colon or a dash does not separate members of a series.`,
      },
      {
        question: r`The society will meet on March 3, in the town ______ 14, at the boathouse; and May 9, at the museum.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hall, April`, r`hall: April`, r`hall April`, r`hall; April`],
        correctAnswer: 3,
        explanation: r`Each meeting is a date, a comma and a place, so the items carry their own commas and are separated by semicolons. The sentence already uses a semicolon before "and May 9," and the first boundary must match. A comma or no mark makes the dates and places run together, and a colon cannot divide items.`,
      },
    ],
  },
}
