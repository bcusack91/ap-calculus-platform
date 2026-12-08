import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-boundaries-clauses`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two complete clauses meet at the blank. Which joins are legal, and which two are always wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Chemist Priya Raman heated the sample for six ______ color did not change until she added a single drop of acid.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hours, its`, r`hours. Its`, r`hours its`, r`hours but, its`],
        correctAnswer: 1,
        explanation: r`"Priya Raman heated the sample for six hours" and "Its color did not change" are both complete, so a period is legal. A comma alone splices them, no mark runs them together, and a comma after "but" is on the wrong side.`,
      },
      {
        question: r`The orchard's oldest trees stopped bearing fruit in ______ grower replaced them with a hardier variety the next spring.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`2015, the`, r`2015 the`, r`2015 and, the`, r`2015, and the`],
        correctAnswer: 3,
        explanation: r`Two complete clauses can be joined by a comma plus "and." The comma with no conjunction is a comma splice, no mark at all is a run-on, and the comma placed after "and" is not one of the three legal joins.`,
      },
    ],
  },
  [r`How do you test whether the words on one side of the blank are a complete clause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The river rose through the ______ the lower fields before anyone could move the cattle.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`night, flooding`, r`night; flooding`, r`night. Flooding`, r`night flooding,`],
        correctAnswer: 0,
        explanation: r`"Flooding the lower fields..." has no subject and no full verb, so it is not a complete clause. That rules out the semicolon and the period, which need a sentence on the right. A comma after "flooding" would split it from the fields it acts on.`,
      },
      {
        question: r`A student covers the blank in this sentence: "The museum closed its east wing ______ although the roof repairs were finished." Which statement about the two sides is correct?`,
        options: [r`Only the right side could stand alone as a sentence`, r`Both sides could stand alone as separate sentences`, r`Only the left side could stand alone as a sentence`, r`Neither side could stand alone as a sentence here`],
        correctAnswer: 2,
        explanation: r`"The museum closed its east wing" has a subject and a verb and stands alone. The right side has a subject and a verb too, but it opens with "although," so it leaves the reader waiting and is not complete.`,
      },
    ],
  },
  [r`Comma before "and" or not? "The council met on Monday__ and approved the budget."`]: {
    kind: 'concept',
    more: [
      {
        question: r`Luthier Ines Prado carves each violin scroll by ______ she leaves the varnishing to her apprentice.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hand but`, r`hand but,`, r`hand, but`, r`hand; but`],
        correctAnswer: 2,
        explanation: r`After "but" comes a new subject and verb, "she leaves," so there are two complete clauses and the comma goes before the conjunction. No mark runs the clauses together, a comma after "but" is on the wrong side, and a semicolon does not pair with a conjunction.`,
      },
      {
        question: r`The ferry left the dock on ______ did not reach the island until dusk because of fog.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`time but`, r`time, but,`, r`time; but`, r`time: but`],
        correctAnswer: 0,
        explanation: r`"Did not reach" has no subject of its own; the ferry both left and did not reach. One subject with two verbs is one clause, so nothing goes before "but." The semicolon and colon need a complete clause after them, and a comma after "but" never belongs.`,
      },
    ],
  },
  [r`Which three marks never go with a joining word such as "but" or "so" between two complete clauses?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The printer jammed twice during the first ______ the editor sent the remaining pages to a shop across town.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`run: so`, r`run so,`, r`run so`, r`run, so`],
        correctAnswer: 3,
        explanation: r`"The printer jammed twice" and "the editor sent the remaining pages" are both complete, so "so" needs a comma in front of it. A colon is never followed by a conjunction, the comma after "so" is misplaced, and no mark at all is not enough between two complete clauses.`,
      },
      {
        question: r`Which version of the sentence is punctuated correctly?`,
        options: [r`The crew must finish by noon; or the tide will strand the boat.`, r`The crew must finish by noon, or the tide will strand the boat.`, r`The crew must finish by noon or, the tide will strand the boat.`, r`The crew must finish by noon, the tide will strand the boat.`],
        correctAnswer: 1,
        explanation: r`Each side of "or" is a complete clause, so the only legal pattern is a comma before the conjunction. The semicolon does the joining alone and does not take "or," the comma after "or" is on the wrong side, and the version with a comma but no "or" is a comma splice.`,
      },
    ],
  },
  [r`What must stand on the left of a colon, and what may follow it on the right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After a month of testing, the lab traced the faulty readings to a single ______ cracked seal on the pressure valve.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`cause: a`, r`cause; a`, r`cause. A`, r`cause and a`],
        correctAnswer: 0,
        explanation: r`"The lab traced the faulty readings to a single cause" is complete, and the phrase after the blank says what the cause was, so a colon fits. The semicolon and period need a clause with a verb on the right. "And" would make the seal a second thing instead of the cause itself.`,
      },
      {
        question: r`The old ferry schedule had one serious ______ last boat left the island before the cannery shift ended.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`flaw, the`, r`flaw: the`, r`flaw the`, r`flaw and, the`],
        correctAnswer: 1,
        explanation: r`The left side is complete and promises a flaw; the clause on the right spells that flaw out, so a colon is correct. A comma alone between two complete clauses is a comma splice, no mark is a run-on, and a comma after "and" is never a legal join.`,
      },
    ],
  },
  [r`Colon or nothing? "The three finalists were__ Ortiz, Bell and Nakamura."`]: {
    kind: 'concept',
    more: [
      {
        question: r`The only tools the bookbinder needs for the repair ______ bone folder, a needle, and a length of waxed thread.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`are: a`, r`are — a`, r`are a`, r`are, a`],
        correctAnswer: 2,
        explanation: r`The words before the blank end at the verb "are," so the thought is unfinished and the list is needed to complete it. A colon and a single dash both require a complete clause on the left. A comma would split the verb from the words that complete it.`,
      },
      {
        question: r`The festival's opening night will ______ dancers from Oaxaca, a brass band, and a puppet troupe.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`feature:`, r`feature —`, r`feature,`, r`feature`],
        correctAnswer: 3,
        explanation: r`"The festival's opening night will feature" cannot stand alone; it needs the list to finish the thought. That rules out the colon and the dash, which follow only a complete clause, and a comma never separates a verb from what it acts on.`,
      },
    ],
  },
  [r`A single dash appears among the options at a clause boundary. Which rules does it follow?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The caravan carried only what the desert crossing ______ dried dates, and feed for the camels.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`required; water,`, r`required. Water,`, r`required water,`, r`required — water,`],
        correctAnswer: 3,
        explanation: r`"The caravan carried only what the desert crossing required" is complete, and the list spells out what that was, so a dash can introduce it as a colon would. A semicolon and a period need a complete clause on the right, and a list is not one. No mark makes "water" the thing the crossing required and tangles the list.`,
      },
      {
        question: r`In which sentence is the single dash used correctly?`,
        options: [r`The pump's one flaw is — it runs too hot.`, r`Because the pump runs — the pipes shake.`, r`The pump has one flaw — it runs too hot.`, r`The pump runs loudly and — shakes pipes.`],
        correctAnswer: 2,
        explanation: r`A single dash follows the colon's rules: a complete clause on the left, an explanation on the right. "The pump has one flaw" is complete and the rest names the flaw. In the other three, the words before the dash ("The pump's one flaw is," "Because the pump runs," "The pump runs loudly and") cannot stand alone.`,
      },
    ],
  },
  [r`"The first trial failed, however, the second succeeded." What is wrong, and how is it fixed?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Lowland farms depend on the spring ______ a dry March can cut the barley harvest in half.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`rains, consequently,`, r`rains. Consequently,`, r`rains consequently`, r`rains, consequently`],
        correctAnswer: 1,
        explanation: r`Take out "consequently" and a complete clause stands on each side, so a period (or semicolon) must come before the linking word, with a comma after it. Commas alone make a comma splice, and no marks at all make a run-on.`,
      },
      {
        question: r`The new alloy is lighter than ______ it costs less to produce.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`steel; moreover,`, r`steel, moreover,`, r`steel, moreover`, r`steel moreover`],
        correctAnswer: 0,
        explanation: r`"The new alloy is lighter than steel" and "it costs less to produce" are both complete. "Moreover" shows how they relate but cannot join them, so a semicolon goes before it and a comma after. The versions with only commas, or with nothing, leave the two clauses spliced or run together.`,
      },
    ],
  },
  [r`A linking word such as "however" sits at the blank. Taking it out leaves just one clause. How is it punctuated?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The crew had planned to repair the old engine. They ______ to replace it.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`decided; instead,`, r`decided, instead,`, r`decided. Instead,`, r`decided, instead;`],
        correctAnswer: 1,
        explanation: r`Without "instead," the sentence is the single clause "They decided to replace it," so the linking word sits inside one clause and takes a pair of commas. A semicolon or a period would leave "They decided" or "to replace it" standing as if it were complete.`,
      },
      {
        question: r`Many desert seeds wait years for rain. Those of the sand ______ can stay dormant for a decade.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`verbena, for example,`, r`verbena; for example,`, r`verbena for example,`, r`verbena, for example`],
        correctAnswer: 0,
        explanation: r`Remove "for example" and one clause is left: "Those of the sand verbena can stay dormant for a decade." The phrase interrupts it and needs a comma on both sides. The semicolon needs a complete clause on its left, and a single comma leaves the pair half open.`,
      },
    ],
  },
  [r`The linking word comes late, between commas: "The oldest bell is cracked__ the newer bells, however, still ring." What goes at the blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Glass bottles can be recycled without ______ plastics, however, weaken each time they are melted.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`limit, most`, r`limit most`, r`limit and, most`, r`limit. Most`],
        correctAnswer: 3,
        explanation: r`"However" is fenced off inside the second clause, so it does no joining. With it crossed out, "Glass bottles can be recycled without limit" and "Most plastics weaken each time they are melted" are two complete clauses and need a period. A comma alone splices them, and a comma after "and" is never a legal join.`,
      },
      {
        question: r`The dam cut off the salmon run in ______ bears that once fished the upper river, therefore, moved downstream.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`1962, the`, r`1962 the`, r`1962; the`, r`1962 and, the`],
        correctAnswer: 2,
        explanation: r`"Therefore" comes late in the second clause, between commas, and joins nothing. Two complete clauses meet at the blank, so a semicolon is required. The comma alone is a comma splice, no mark is a run-on, and "and" with a comma after it is not a legal join.`,
      },
    ],
  },
  [r`A clause opens with because, although, when or if. How is it punctuated when it comes first, and when it comes last?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Unless the council approves the new ______ library will close two of its branches in March.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`budget, the`, r`budget; the`, r`budget. The`, r`budget the`],
        correctAnswer: 0,
        explanation: r`The words before the blank open with "Unless," so they form a subordinate clause that comes first and takes a comma. A semicolon or a period needs a complete clause on the left, and "Unless the council approves the new budget" is not one. No mark runs it into the main clause.`,
      },
      {
        question: r`The lighthouse stayed dark for a ______ a replacement lens arrived from the mainland.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`month; until`, r`month: until`, r`month until,`, r`month until`],
        correctAnswer: 3,
        explanation: r`"Until a replacement lens arrived" is a subordinate clause that comes after its main clause, so nothing separates them. A semicolon needs a complete clause on its right, a colon would cut the main clause off from a clause that only says how long, and a comma after "until" cuts the word off from its subject.`,
      },
    ],
  },
  [r`A subordinate clause runs thirty words and holds commas of its own. Where does its comma go, and can a semicolon replace it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`If the seedlings, which were started indoors in February under lamps, survive their first week ______ will be moved to the terraces above the stream.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`outside; they`, r`outside they`, r`outside, they`, r`outside, and they`],
        correctAnswer: 2,
        explanation: r`"If" opens a subordinate clause that runs to "outside," and the main clause starts at "they." The comma goes just before that subject. A semicolon needs a complete clause on its left, no mark gives no boundary, and "and" has nothing to join because there is only one main clause.`,
      },
      {
        question: r`Since the bridge that once linked the two halves of the town, a wooden span dating from the 1850s, washed away last ______ have crossed the river by a hand-pulled ferry.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`spring. Residents`, r`spring, residents`, r`spring: residents`, r`spring, residents,`],
        correctAnswer: 1,
        explanation: r`The "Since" clause runs all the way to "spring," and the main clause begins with its subject, "residents." One comma goes before that subject. A period or colon needs a complete clause on the left, and a second comma after "residents" splits the subject from its verb.`,
      },
    ],
  },
  [r`Two complete clauses, and both a semicolon and a colon are offered. How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The chef gave one reason for closing the ______ rent had tripled in a single year.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`restaurant; the`, r`restaurant, the`, r`restaurant: the`, r`restaurant the`],
        correctAnswer: 2,
        explanation: r`Both sides are complete clauses. The left side promises "one reason," and the second clause states it, so the colon is right. A semicolon would present the rent as a separate added fact, the comma is a comma splice, and no mark is a run-on.`,
      },
      {
        question: r`Two complete clauses meet at a blank. In which pair does the second clause call for a colon instead of a semicolon?`,
        options: [r`The engineers found the fault / the managers ignored their report`, r`The engineers found the fault / a valve had been fitted backward`, r`The engineers found the fault / the repair took another month`, r`The engineers found the fault / the designers had found none`],
        correctAnswer: 1,
        explanation: r`A colon fits when the second clause spells out the first, and "a valve had been fitted backward" says what the fault was. The managers ignoring the report and the designers finding nothing are contrasts, and the repair taking a month moves the story on, so each of those takes a semicolon.`,
      },
    ],
  },
}
