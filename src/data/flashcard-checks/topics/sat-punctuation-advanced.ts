import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-punctuation-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Both sides of the blank are complete clauses, and the second contains 'however' or 'for example' mid-clause`]: {
    question: r`The seed catalog promises that the vine tolerates hard ______ growers in the northern counties, in fact, lose most of their plants by November.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`frost, the`, r`frost; the`, r`frost the`, r`frost: the`],
    correctAnswer: 1,
    explanation: r`Both sides are complete clauses (the catalog promises; the growers lose), and "in fact" is an adverb inside the second clause that joins nothing, so a semicolon is needed. The comma is a splice and no mark is a run-on. The colon fails because the second clause contradicts the first.`,
  },
  [r`Two complete clauses with no joining word, and the second contradicts the first. Why does a colon fail?`]: {
    question: r`The architect's drawings show a roof of ______ building that stands today is covered entirely in copper.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`slate: the`, r`slate, the`, r`slate the`, r`slate; the`],
    correctAnswer: 3,
    explanation: r`Two complete clauses meet with no joining word, so the semicolon joins them. A colon would claim that the second clause explains the first, but the copper roof contradicts the drawings. The comma is a splice, and no mark runs the clauses together.`,
  },
  [r`'The paint dried overnight ___ yet the crew waited a second day.' A new subject follows 'yet'. Which mark?`]: {
    question: r`The ferry company doubled its fares in ______ ridership on the island route barely changed.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`March, but`, r`March; but`, r`March but`, r`March: but`],
    correctAnswer: 0,
    explanation: r`"Ridership" is a new subject with its own verb, so two complete clauses are joined by "but" and a comma goes before the conjunction. With no comma the sentence treats the second clause as a second verb of the same subject. A semicolon or a colon before "but" doubles the join.`,
  },
  [r`A long 'Because...' or 'Although...' opener stretched by participial phrases, then a blank before the main clause`]: {
    question: r`Since a comet's tail always points away from the Sun, streaming behind the nucleus on the inbound leg and ahead of it on the outbound ______ observers assumed that two different objects had appeared.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`leg; early`, r`leg. Early`, r`leg, early`, r`leg: early`],
    correctAnswer: 2,
    explanation: r`"Since" governs everything up to the blank, and the "streaming" phrase only stretches that opener, so the left side is not a sentence. A dependent opener is joined to the main clause with a comma. The semicolon, the period and the colon each need a complete clause on the left.`,
  },
  [r`Complete clause, then a noun phrase that answers or renames what the clause promised`]: {
    question: r`After a month of testing, the engineers finally knew what had been draining the battery ______ faulty sensor that never switched off.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`overnight, a`, r`overnight; a`, r`overnight. A`, r`overnight: a`],
    correctAnswer: 3,
    explanation: r`The clause is complete but holds something back (what was draining the battery), and the noun phrase supplies it, so a colon is right. A comma would make "a faulty sensor" rename "overnight." The semicolon and the period need a sentence on the right, and "switched" sits inside the "that" clause.`,
  },
  [r`'...; a ruling that judges still cite.' The phrase contains the verb 'cite'. Why is it not a sentence?`]: {
    question: r`The school board moved the start of classes from August to ______ that teachers and parents have praised ever since.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`September; a shift`, r`September, a shift`, r`September. A shift`, r`September a shift`],
    correctAnswer: 1,
    explanation: r`"Have praised" belongs to the "that" clause, so "a shift that..." is a noun phrase with no verb of its own. A semicolon or a period cannot stand in front of a noun phrase. The phrase relabels the whole statement and is attached with a comma, and with no mark it runs into "September."`,
  },
  [r`A clause ends '...discovered why the well had gone dry' and a noun phrase follows. Why is a comma wrong?`]: {
    question: r`The hikers soon found out why the trail had been ______ rockslide that had buried forty meters of the path.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`closed, a`, r`closed a`, r`closed: a`, r`closed; a`],
    correctAnswer: 2,
    explanation: r`The clause leaves a question open (why the trail was closed) and the noun phrase answers it, which is the colon's job. A comma would make "a rockslide" rename the word before it, the verb "closed." The semicolon needs a sentence on its right, and no mark turns the rockslide into the thing that was closed.`,
  },
  [r`Complete clause announcing a set, followed by a list whose items are separated by semicolons`]: {
    question: r`The grant will pay for four improvements to the ______ roof, which will replace one that has leaked for years; wider doorways; brighter lighting in the stacks; and a ramp at the east entrance.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`library: a new`, r`library; a new`, r`library, a new`, r`library. A new`],
    correctAnswer: 0,
    explanation: r`The clause before the blank is complete and announces four improvements, and a list of noun phrases follows, so a colon introduces it. The semicolons later in the sentence separate the items; one at the blank would need a sentence on its right, as a period would. A comma would make the roof read as more of the clause.`,
  },
  [r`The words before a list end in a verb or a preposition ('included', 'such as'). Colon or no mark?`]: {
    question: r`The mountain hut's emergency locker ______ blankets, a gas stove, and enough dried food for six people.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`contains:`, r`contains,`, r`contains—`, r`contains`],
    correctAnswer: 3,
    explanation: r`"The mountain hut's emergency locker contains" is not a complete clause, because the verb still needs its object. A colon or a dash needs a complete clause on the left, and a comma would cut the verb off from what it contains. A list alone does not earn a mark.`,
  },
  [r`Each item in a series is a name, a comma and a description. Which mark separates the items?`]: {
    question: r`The panel's judges this year are Mara Lindqvist, a ______ Osei, a cellist; and Dana Whitlock, who conducts the youth orchestra.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`composer, Kofi`, r`composer; Kofi`, r`composer: Kofi`, r`composer—Kofi`],
    correctAnswer: 1,
    explanation: r`Each item is a name, a comma and a description, so the items are separated by semicolons, and the sentence already uses "; and Dana Whitlock" for the last boundary. With a comma the reader cannot tell whether the list holds three people or more. A colon or a dash cannot separate items in a series.`,
  },
  [r`Reflex trap: a semicolon option with no complete sentence on either side. When is it still correct?`]: {
    question: r`The tour stops in Galway, a port on the west coast; Kilkenny, known for its medieval ______ Cork, where the group will stay two nights.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`castle; and`, r`castle, and`, r`castle and`, r`castle: and`],
    correctAnswer: 0,
    explanation: r`No sentence stands on either side of the blank, yet the semicolon is right: the three stops carry commas of their own, and a semicolon already separates the first stop from the second. The last boundary must match it. A comma or no mark blurs where the second item ends, and a colon cannot separate items.`,
  },
  [r`An earlier sentence says 'The firm has six partners'; the tested sentence names one: 'its partner ___ Delacroix'`]: {
    question: r`The orchestra employs nine cellists. At the gala, ______ performed a solo that she had written herself.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`the cellist, Irena Sokol,`, r`the cellist Irena Sokol`, r`the cellist: Irena Sokol`, r`the cellist, Irena Sokol`],
    correctAnswer: 1,
    explanation: r`With nine cellists, the name is needed to say which cellist performed, and needed words take no marks. A pair of commas would mark the name as extra, as if the orchestra had one cellist. A single comma splits the subject from its verb, and a colon needs a complete clause before it.`,
  },
  [r`An earlier sentence says 'The village has a single bakery'; the tested sentence adds a description of that bakery mid-sentence`]: {
    question: r`The school has only one bus. Each morning ______ makes three trips along the valley road.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`its bus a refitted army truck`, r`its bus, a refitted army truck`, r`its bus, a refitted army truck,`, r`its bus—a refitted army truck,`],
    correctAnswer: 2,
    explanation: r`With one bus, "its bus" already identifies it, so the description is extra and needs a mark on each side. One comma opens the interruption and never closes it, and a dash cannot be answered by a comma. No marks would make the description a needed label, as if there were several buses.`,
  },
  [r`Blank sits between a subject and its verb, with 15+ words of modifier in between`]: {
    question: r`The belief that the standing stones on the moor had been raised by a single generation of ______ scholars for more than two hundred years.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`farmers misled`, r`farmers, misled`, r`farmers: misled`, r`farmers—misled`],
    correctAnswer: 0,
    explanation: r`The subject is "The belief" and its verb is "misled"; the long "that" clause between them runs on from the subject with no opening mark. Nothing opened, so nothing closes, and no single comma, dash or colon may separate a subject from its verb.`,
  },
  [r`'Neither the ferry schedule nor the notice taped to the ticket window ___ mentions the strike.' Which mark goes before the verb?`]: {
    question: r`Both the diary kept by the ship's captain and the log filed by the harbor ______ a fire in the forward hold.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`master, describe`, r`master describe`, r`master; describe`, r`master—describe`],
    correctAnswer: 1,
    explanation: r`"Both the diary... and the log..." is one paired subject, and "describe" is its verb, so no mark may stand between them however long the subject runs. The comma and the dash each put a single mark between subject and verb. The semicolon would need a complete clause on each side.`,
  },
  [r`The subject is followed by a comma and a long 'which' clause; the blank comes just before the verb`]: {
    question: r`The town's clock tower, which a local blacksmith had fitted with a mechanism salvaged from a wrecked ______ accurate time for ninety years.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`steamer kept`, r`steamer; kept`, r`steamer—kept`, r`steamer, kept`],
    correctAnswer: 3,
    explanation: r`A comma after "tower" opened the "which" clause, and that interruption has to be closed with a second comma before the verb "kept." Leaving the mark out drops half of the pair. A dash cannot close what a comma opened, and a semicolon would need a sentence on each side.`,
  },
  [r`Supplement opens with a comma but an answer choice closes it with a dash (or vice versa)`]: {
    question: r`The reef's largest ______ grouper that divers have nicknamed the Mayor—rarely leaves the wreck at its center.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`resident, a`, r`resident: a`, r`resident—a`, r`resident; a`],
    correctAnswer: 2,
    explanation: r`Scan forward: the description ends with a dash after "Mayor," so it must open with a dash as well. A comma would be answered by a dash, which is a mismatched pair. The colon and the semicolon each need a complete clause on the left, and "The reef's largest resident" is only a subject.`,
  },
  [r`An interruption in mid-sentence is itself a list with commas. Which pair of marks encloses it?`]: {
    question: r`Each of the bakery's morning ______ sells out before eight o'clock.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`loaves—a rye, a sourdough, and a seeded wheat—`, r`loaves, a rye, a sourdough, and a seeded wheat,`, r`loaves: a rye, a sourdough, and a seeded wheat,`, r`loaves (a rye, a sourdough, and a seeded wheat,`],
    correctAnswer: 0,
    explanation: r`The interruption is a list with commas of its own, and the sentence resumes with "sells," so two dashes mark its edges. Outer commas would blend with the list's commas. A colon cannot be closed by a comma, and the parenthesis is opened but never closed.`,
  },
  [r`Inverted sentence: 'Stacked beside the kiln ___ two wheels, a sieve, and a crate of glaze jars'`]: {
    question: r`Carved above the chapel's north ______ a pelican, two oak leaves, and the initials of the mason.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`door are:`, r`door are`, r`door are,`, r`door are—`],
    correctAnswer: 1,
    explanation: r`The sentence is inverted: "are" is the verb and the list after it is the subject, so nothing goes between them. A colon or a dash needs a complete clause on its left, and "Carved above the chapel's north door are" stops in the middle of the thought. A comma cuts the verb off from its subject.`,
  },
  [r`Second verb after 'and' — do you need a comma or semicolon before it?`]: {
    question: r`The glassblower gathered molten glass on the end of the ______ shaped it against a wet wooden block.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`pipe, and`, r`pipe; and`, r`pipe: and`, r`pipe and`],
    correctAnswer: 3,
    explanation: r`"Gathered" and "shaped" share one subject, the glassblower, so the words after "and" are a second verb and not a second clause. No mark goes before the conjunction. The comma applies the rule for two complete clauses, and a semicolon or a colon would leave "shaped it" without a subject.`,
  },
}
