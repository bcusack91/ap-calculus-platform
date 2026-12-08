import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-punctuation-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Reflex trap: a semicolon option with no complete sentence on either side. When is it still correct?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three volunteers staffed the booth: Hal, a retired ______ a nursing student; and Wren, who had just moved to town.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`pilot, Jo,`, r`pilot; Jo,`, r`pilot: Jo,`, r`pilot. Jo,`],
        correctAnswer: 1,
        explanation: r`Neither side of the blank is a sentence, but the semicolon is still right, because it separates items that contain commas and the sentence already has one before "and Wren." A comma would make Hal, the pilot and Jo look like three people. A second colon cannot divide the list, and a period leaves fragments.`,
      },
      {
        question: r`The route passes through Ashby, where the canal ______ the site of a weekly cattle market; and Thorne, the last village before the coast.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`begins: Melling,`, r`begins, Melling,`, r`begins—Melling,`, r`begins; Melling,`],
        correctAnswer: 3,
        explanation: r`Scan ahead: a semicolon separates the second place from the third, so the same mark separates the first from the second. The places carry commas of their own, which is the one case where a semicolon divides things that are not clauses. A comma hides the boundary, and a colon or a dash does not separate items in a series.`,
      },
    ],
  },
  [r`An earlier sentence says 'The firm has six partners'; the tested sentence names one: 'its partner ___ Delacroix'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The harbor holds more than sixty fishing boats. On Tuesday a storm sank ______ and damaged a dozen others.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`the boat, moored nearest the breakwater,`, r`the boat: moored nearest the breakwater`, r`the boat moored nearest the breakwater`, r`the boat—moored nearest the breakwater`],
        correctAnswer: 2,
        explanation: r`With more than sixty boats, "the boat" alone does not say which one sank, so "moored nearest the breakwater" is needed and takes no marks. Commas would mean the phrase can be lifted out, as if the harbor held one boat. A colon or a single dash would split the phrase from the noun it identifies.`,
      },
      {
        question: r`Tanaka trained several apprentices. In her letters she praises ______ for finishing a commission she had abandoned.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`her apprentice, Goro,`, r`her apprentice—Goro`, r`her apprentice; Goro`, r`her apprentice Goro`],
        correctAnswer: 3,
        explanation: r`"Several apprentices" means the name is needed to tell the reader which apprentice is praised, so no punctuation is used. A pair of commas would imply that Tanaka had only one apprentice. A single dash opens an interruption that never closes, and a semicolon needs a complete clause on each side.`,
      },
    ],
  },
  [r`An earlier sentence says 'The village has a single bakery'; the tested sentence adds a description of that bakery mid-sentence`]: {
    kind: 'concept',
    more: [
      {
        question: r`The valley has only one paved road. Each spring, floods close ______ for a week or more.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`its road—Route 9—`, r`its road, Route 9`, r`its road Route 9`, r`its road: Route 9,`],
        correctAnswer: 0,
        explanation: r`With one paved road, "its road" already identifies it, so the name is extra and must be opened and closed with matching marks; two dashes do that. One comma opens the interruption without closing it, and a colon cannot be closed by a comma. No marks would present the name as a needed label, as if there were several roads.`,
      },
      {
        question: r`The county has one hospital. Last year ______ treated more than forty thousand patients.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`its hospital—a former army clinic,`, r`its hospital, a former army clinic,`, r`its hospital a former army clinic`, r`its hospital, a former army clinic`],
        correctAnswer: 1,
        explanation: r`There is one hospital, so the description adds extra information and takes a comma on each side before the sentence continues with "treated." A dash answered by a comma is a mismatched pair, and a single comma leaves the interruption open. With no marks the description reads as needed to pick out one hospital among several.`,
      },
    ],
  },
  [r`Blank sits between a subject and its verb, with 15+ words of modifier in between`]: {
    kind: 'concept',
    more: [
      {
        question: r`The decision to move the weekly market from the square beside the cathedral to a parking lot near the ______ nearly every vendor who had a stall.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`highway, angered`, r`highway—angered`, r`highway; angered`, r`highway angered`],
        correctAnswer: 3,
        explanation: r`"The decision" is the subject and "angered" is its verb. The words between them run on from the subject with no comma or dash to open an interruption, so no mark goes before the verb. A single comma or dash would split subject from verb, and a semicolon needs a complete clause on the left.`,
      },
      {
        question: r`Farmers who planted the new wheat variety in fields that had flooded the previous ______ yields nearly double those of their neighbors.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`spring, reported`, r`spring reported`, r`spring: reported`, r`spring—reported`],
        correctAnswer: 1,
        explanation: r`The subject "Farmers" is followed by a long "who" clause with no comma in front of it, and the verb is "reported." Since nothing opened, nothing needs closing, and the answer is no punctuation. A comma, a colon or a dash here would be a single mark between a subject and its verb.`,
      },
    ],
  },
  [r`'Neither the ferry schedule nor the notice taped to the ticket window ___ mentions the strike.' Which mark goes before the verb?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Neither the label on the seed packet nor the guide that came with the ______ how deep the bulbs should be planted.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`planter, says`, r`planter: says`, r`planter says`, r`planter—says`],
        correctAnswer: 2,
        explanation: r`"Neither the label... nor the guide..." is a single paired subject and "says" is its verb, so no mark may come between them. The comma answers a pause the reader feels after a long subject, but a pause is not a rule. A colon or a dash would also need a complete clause before it.`,
      },
      {
        question: r`Either the pump installed at the north well or the pipe that carries its water to the ______ to be replaced before summer.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`village, needs`, r`village—needs`, r`village; needs`, r`village needs`],
        correctAnswer: 3,
        explanation: r`The two halves of "Either the pump... or the pipe..." together form the subject of "needs." A paired subject is still one subject, and no single mark may separate it from its verb. The comma and the dash break that rule, and the semicolon would require a complete clause on both sides.`,
      },
    ],
  },
  [r`The subject is followed by a comma and a long 'which' clause; the blank comes just before the verb`]: {
    kind: 'concept',
    more: [
      {
        question: r`The bridge's central span, damaged twice by barges and once by a runaway ______ been closed to trucks since April.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`ferry has`, r`ferry, has`, r`ferry—has`, r`ferry: has`],
        correctAnswer: 1,
        explanation: r`The comma after "span" opens the description "damaged twice by barges...," and a second comma must close it before the verb "has been closed." Leaving it out misapplies the ban on a single mark between subject and verb; a pair is legal. A dash cannot answer a comma, and a colon needs a complete clause before it.`,
      },
      {
        question: r`Dr. Amani, who had spent a decade cataloguing the beetles of a single mountain ______ the first to notice that three species had vanished.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`valley; was`, r`valley was`, r`valley, was`, r`valley—was`],
        correctAnswer: 2,
        explanation: r`Look behind the blank: a comma after "Dr. Amani" opened the "who" clause, so the clause has to be closed with a comma before "was." With no mark the interruption never ends. A semicolon would need a full clause on each side, and a dash does not match the opening comma.`,
      },
    ],
  },
  [r`Supplement opens with a comma but an answer choice closes it with a dash (or vice versa)`]: {
    kind: 'concept',
    more: [
      {
        question: r`The village's winter festival—a week of bonfires, sledding races, and outdoor ______ visitors from as far away as the capital.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`concerts, draws`, r`concerts draws`, r`concerts: draws`, r`concerts—draws`],
        correctAnswer: 3,
        explanation: r`A dash after "festival" opened the description, so a dash must close it before the verb "draws." A comma closing a dash is a mismatched pair, and here it would also look like one more comma in the list. No mark leaves the interruption open, and a colon cannot close it either.`,
      },
      {
        question: r`The second ______ in Leipzig two years later) corrected most of the errors that readers had reported.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`edition (printed`, r`edition, printed`, r`edition—printed`, r`edition: printed`],
        correctAnswer: 0,
        explanation: r`Scan forward from the blank: the interruption ends with a closing parenthesis after "later," so it must begin with an opening parenthesis. A comma or a dash cannot be paired with a parenthesis. A colon needs a complete clause on its left, and "The second edition" is only a subject.`,
      },
    ],
  },
  [r`An interruption in mid-sentence is itself a list with commas. Which pair of marks encloses it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`All of the canal's original ______ still open and close by hand.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`locks, the Dray, the Holm, and the Pell,`, r`locks—the Dray, the Holm, and the Pell—`, r`locks: the Dray, the Holm, and the Pell,`, r`locks (the Dray, the Holm, and the Pell,`],
        correctAnswer: 1,
        explanation: r`The three names form a list with its own commas, dropped into the middle of a sentence that continues with "still open," so dashes enclose it. With outer commas the reader cannot tell where the list begins and ends. A comma cannot close what a colon opened, and the parenthesis is never closed.`,
      },
      {
        question: r`The dye's three ingredients—madder root, alum, and a mineral salt the weavers called ______ all listed in the guild's oldest ledger.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`bloom, are`, r`bloom are`, r`bloom—are`, r`bloom: are`],
        correctAnswer: 2,
        explanation: r`The list of ingredients interrupts the sentence and was opened with a dash, so it closes with a dash before "are." A comma there would blend with the commas inside the list and would not match the opening dash. No mark and a colon both leave the interruption unclosed.`,
      },
    ],
  },
  [r`Inverted sentence: 'Stacked beside the kiln ___ two wheels, a sieve, and a crate of glaze jars'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Growing along the garden's south wall ______ apricots, and a grapevine older than the house.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`are figs,`, r`are: figs,`, r`are, figs,`, r`are—figs,`],
        correctAnswer: 0,
        explanation: r`Turn the sentence around: figs, apricots and a grapevine are growing along the wall. The list is the subject of "are," so no mark separates them. A colon or a dash needs a complete clause on the left, and "Growing along the garden's south wall are" is unfinished. A comma splits the verb from its subject.`,
      },
      {
        question: r`At the center of the square ______ bronze fountain, a gift from the city's sister port.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`stands: a`, r`stands, a`, r`stands—a`, r`stands a`],
        correctAnswer: 3,
        explanation: r`The verb "stands" comes before its subject, "a bronze fountain," so the sentence is inverted and nothing may come between the two. The colon and the dash fail because "At the center of the square stands" is not a complete clause. The comma puts a single mark between a verb and its subject.`,
      },
    ],
  },
  [r`Second verb after 'and' — do you need a comma or semicolon before it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The heron stood motionless in the shallows for nearly an ______ then struck so quickly that the fish never moved.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hour and`, r`hour; and`, r`hour, and`, r`hour: and`],
        correctAnswer: 0,
        explanation: r`"Stood" and "struck" both belong to "The heron," and no new subject follows "and," so the sentence is one clause with two verbs and takes no mark before the conjunction. The comma is the rule for two complete clauses. After a semicolon or a colon, "then struck" would have no subject.`,
      },
      {
        question: r`Visitors to the archive may copy documents by ______ may photograph them without a flash.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hand, or`, r`hand; or`, r`hand or`, r`hand: or`],
        correctAnswer: 2,
        explanation: r`After "or" comes "may photograph," a verb with no subject of its own: visitors may copy or may photograph. One subject with two verbs is one clause, so no mark is used. A comma would be right only if a new subject followed "or," and a semicolon or a colon needs a full clause on the right.`,
      },
    ],
  },
}
