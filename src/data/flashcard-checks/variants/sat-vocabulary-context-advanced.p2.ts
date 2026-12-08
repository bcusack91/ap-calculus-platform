import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-vocabulary-context-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two options differ in whether they claim one thing caused or shaped another. How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Before the gate was installed, the creek flooded the lower field every spring. In the six springs since, the field has stayed dry, except in the one year the gate jammed open, when it flooded again. The gate has ______ the spring floods.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`preceded`, r`predicted`, r`prevented`, r`recorded`],
        correctAnswer: 2,
        explanation: r`Here the text does show cause: the field floods only in the year the gate fails, an effect that appears exactly where the cause is absent. So the causal word is right, and the gate has 'prevented' the floods. 'Preceded' claims only timing and under-reads the jammed-gate year, and 'predicted' and 'recorded' describe things a gate cannot do.`,
      },
      {
        question: r`Letters show that the painter Ines Vale saw Moreau's harbor scenes at an exhibition, sketched two of them in her notebook, and began painting harbors herself the next spring. Vale's early harbor paintings can fairly be said to have been ______ by Moreau's.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`paralleled`, r`inspired`, r`opposed`, r`rivaled`],
        correctAnswer: 1,
        explanation: r`The text gives contact (she saw them and sketched them) followed by the new work, so a causal word is earned: her paintings were 'inspired' by Moreau's. 'Paralleled' claims only resemblance and ignores the documented contact. 'Opposed' and 'rivaled' describe competition, which nothing in the letters shows.`,
      },
    ],
  },
  [r`No colon, no 'rather than': the blank in the last sentence names what the earlier sentences add up to. What is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The committee's report took two years to write. It surveys every proposal made since 1990, lists the arguments for and against each one, and then closes without recommending any of them. Readers looking for guidance found the report ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`partisan`, r`noncommittal`, r`superficial`, r`hasty`],
        correctAnswer: 1,
        explanation: r`The facts add up to thorough coverage that takes no position, so readers seeking guidance found it 'noncommittal.' 'Partisan' breaks 'without recommending any.' 'Superficial' breaks 'surveys every proposal' and the arguments on both sides, and 'hasty' breaks 'two years to write.'`,
      },
      {
        question: r`From 1890 to 1920 the lighthouse keeper's log records the wind, the tide and every passing ship, four times a day, in the same hand and the same format, with no gap longer than a single day. The log is remarkably ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`sporadic`, r`fanciful`, r`hurried`, r`meticulous`],
        correctAnswer: 3,
        explanation: r`Every fact points the same way: complete entries, fixed times, one format, almost no gaps. Summed up, that is careful and exact record keeping, or 'meticulous.' 'Sporadic' breaks 'four times a day' and 'no gap,' 'fanciful' breaks a record of observed wind and tide, and 'hurried' breaks the unchanging care of the entries.`,
      },
    ],
  },
  [r`On a summary blank, each wrong option fits one of the facts. How do you catch it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For forty years the bridge has carried two lanes of traffic without a single closure. Last year inspectors found deep rust in two of its main cables and lowered its weight limit, and the city has budgeted for new cables in 2028. The bridge is best described as ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`unsafe and abandoned`, r`flawless and lasting`, r`worn but serviceable`, r`new but faulty`],
        correctAnswer: 2,
        explanation: r`The facts are a long record of use, real damage, a reduced limit and a repair plan, and 'worn but serviceable' fits all four. 'Unsafe and abandoned' breaks the fact that it still carries traffic, 'flawless and lasting' fits the forty years but breaks the rust, and 'new but faulty' breaks the forty years.`,
      },
      {
        question: r`'The village boat race has no prize, no rules beyond starting together, and no recorded winners. Nearly every household enters a boat, and the race has run every summer since 1890. The race is ______.' A student fills the blank with 'competitive.' Which detail in the text does that choice break?`,
        options: [r`It has no prize and keeps no record of winners.`, r`Nearly every household in the village enters.`, r`The race has been run every summer since 1890.`, r`The boats all start the race at the same time.`],
        correctAnswer: 0,
        explanation: r`'Competitive' fits one fact (many boats race) and breaks another: a race with no prize and no recorded winners is not about beating anyone. Wide entry and an unbroken run since 1890 are consistent with a competitive race, and starting together is how any race begins, so none of those details breaks the choice.`,
      },
    ],
  },
  [r`You want to eliminate 'appreciate' because it means 'be grateful.' What's the check first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Although she praised the plan in public, the senator continued to ______ doubts about its cost, and her private letters return to the subject again and again.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`anchor`, r`dispel`, r`publish`, r`harbor`],
        correctAnswer: 3,
        explanation: r`Doubts kept privately while praising the plan in public are doubts she 'harbors,' the second sense of holding a feeling in the mind. 'Anchor' is planted for the reader who thinks of a harbor for ships. 'Dispel' contradicts letters that return to the doubts again and again, and 'publish' contradicts 'private.'`,
      },
      {
        question: r`Under the new microscope, the students could finally ______ the difference between the two cell types, which had looked identical at lower magnification.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`celebrate`, r`appreciate`, r`overlook`, r`dismiss`],
        correctAnswer: 1,
        explanation: r`The microscope lets the students see a difference they could not see before; to 'appreciate' a difference, in its less common sense, is to perceive or register it. A reader who rules it out because it means 'be grateful' throws away the answer. 'Celebrate' leans on that grateful sense, and 'overlook' and 'dismiss' reverse what the stronger lens made possible.`,
      },
    ],
  },
  [r`Two options point the same way and differ only in strength (suggests / establishes). How do you pick the rung?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The reviewer does not call the biography's central claim false. She notes that its key letter survives only in a copy made fifty years later, and she asks to see the original before she will accept the claim. The reviewer ______ the claim.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`questions`, r`rejects`, r`endorses`, r`ignores`],
        correctAnswer: 0,
        explanation: r`On the ladder questions, doubts, rejects, the text sets the rung: she 'does not call the ... claim false' but will not accept it yet, so she 'questions' it. 'Rejects' is one notch too strong and is forbidden by 'does not call the ... claim false.' 'Endorses' contradicts her refusal to accept it, and 'ignores' contradicts her close reading of the letter.`,
      },
      {
        question: r`The critic finds the museum's new wing pleasant and well lit, and she recommends a visit. She adds that it copies the old building's style without contributing anything of its own. Her view of the wing is ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`rapturous`, r`hostile`, r`favorable`, r`indifferent`],
        correctAnswer: 2,
        explanation: r`She praises and recommends the wing but notes a real limit, so her view sits on a middle rung: 'favorable.' 'Rapturous' points the same way but is the top rung, and her complaint that it adds nothing of its own forbids it. 'Hostile' ignores the recommendation, and 'indifferent' ignores that she cares enough to judge it.`,
      },
    ],
  },
  [r`Authors admit their result's weaknesses yet call for a follow-up study. Which wrong option is built for the critical reader?`]: {
    kind: 'concept',
    more: [
      {
        question: r`'A survey of 200 nurses found that most preferred twelve-hour shifts. As the authors note, the sample came from one hospital and the response rate was low. They call the finding worth testing nationally and have begun planning that survey.' A reader says the authors consider the finding worthless. Which detail most directly rules that out?`,
        options: [r`The sample came from a single hospital only.`, r`The response rate to the survey was quite low.`, r`They have begun planning a national survey.`, r`Most of the nurses preferred twelve-hour shifts.`],
        correctAnswer: 2,
        explanation: r`Authors who plan a national follow-up think the finding is worth pursuing, so that detail rules out 'worthless.' The single hospital and the low response rate are the flaws that tempt a reader toward 'worthless' in the first place. The nurses' preference is the finding itself and says nothing about how the authors judge it.`,
      },
      {
        question: r`The new battery lasted twice as long as standard cells in lab tests, though only at room temperature and only over one month. Its inventors, who state both limits in their paper, describe the design as ______: worth building into a test phone, not yet ready to sell.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`useless`, r`proven`, r`dangerous`, r`promising`],
        correctAnswer: 3,
        explanation: r`The colon defines a middle rung, 'worth building into a test phone, not yet ready to sell,' which is 'promising.' 'Useless' is built for the critical reader who fixes on the two limits, but inventors who want to build a test phone do not think the design useless. 'Proven' is the top rung that 'not yet ready to sell' forbids, and nothing suggests 'dangerous.'`,
      },
    ],
  },
  [r`Before checking answer choices on a hard fill-in, what should you predict?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new edition keeps every chapter of the original but moves the notes to the back and adds an index. Reviewers who called it a new book were exaggerating; it is the old book, ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`rewritten`, r`reorganized`, r`abridged`, r`censored`],
        correctAnswer: 1,
        explanation: r`Predict a phrase first: 'same content, arranged differently.' That picks out 'reorganized.' 'Rewritten' is what the exaggerating reviewers claimed. 'Abridged' and 'censored' both mean content was removed, which 'keeps every chapter' rules out.`,
      },
      {
        question: r`The council took eight months to approve the new bus routes. It held hearings in every neighborhood and redrew the map twice after riders objected. The approval process was ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`painstaking`, r`sluggish`, r`hurried`, r`secretive`],
        correctAnswer: 0,
        explanation: r`A one-word prediction, 'slow,' matches both 'painstaking' and 'sluggish.' The phrase 'slow because thorough' separates them, since hearings everywhere and two redrawn maps show care, so the answer is 'painstaking.' 'Hurried' contradicts eight months, and 'secretive' contradicts public hearings.`,
      },
    ],
  },
  [r`What counts as a legitimate elimination on a hard vocabulary item?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The architect's sketchbooks show the tower redrawn forty times over six years, each version changing the last by a single line. The finished design looks effortless; it was anything but. Its simplicity was ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`hard-won`, r`accidental`, r`effortless`, r`hurried`],
        correctAnswer: 0,
        explanation: r`Each wrong option has a phrase that kills it: 'redrawn forty times' kills 'accidental,' 'it was anything but' kills 'effortless,' and 'over six years' kills 'hurried.' What survives is 'hard-won,' simplicity reached through long effort, which every detail supports.`,
      },
      {
        question: r`'A first survey of the town's trees counted about 900 oaks. The surveyors note that they walked only the public parks and expect a full count, planned for next year, to find more.' A student crosses out 'preliminary' for the blank in 'The count is ______' because it sounds too technical. What is wrong with that elimination?`,
        options: [r`Nothing; a word that sounds too technical is a fair reason to cross it out.`, r`No phrase contradicts 'preliminary,' and the planned full count supports it.`, r`Nothing; 'preliminary' should go because it repeats a word from the text.`, r`It is wrong only because 'preliminary' means that the count is inaccurate.`],
        correctAnswer: 1,
        explanation: r`A legitimate elimination needs a quoted phrase the option contradicts, and none exists here; the planned full count actually supports 'preliminary.' How a word sounds is no reason to cut it. 'Preliminary' does not appear in the text, and it means early or partial, not wrong, so the claim that it means 'inaccurate' misreads the word.`,
      },
    ],
  },
  [r`A passage praises a method for three sentences, then pivots with 'however,' and the blank sits after the pivot. What is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For three years the clinic was criticized for long waits, lost files and rude staff. Since the new director arrived, however, waits have been cut in half and complaints have nearly stopped, and patients now describe the front desk as ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`chaotic`, r`hostile`, r`neglectful`, r`welcoming`],
        correctAnswer: 3,
        explanation: r`Here the momentum runs the other way: three negative details, then 'however' and a clause about improvement. The blank obeys its own clause, so patients call the desk 'welcoming.' 'Chaotic,' 'hostile' and 'neglectful' match the complaints from before the pivot, not the clause the blank sits in.`,
      },
      {
        question: r`The festival's first day was a triumph: the bands played on time, the crowds were cheerful, and the weather was ______. On the second day, however, rain flooded the main field and two headliners canceled.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`dismal`, r`stormy`, r`glorious`, r`dreary`],
        correctAnswer: 2,
        explanation: r`Locate the blank first: it sits before 'however,' inside a sentence about a triumph, so it takes that sentence's positive tone and the answer is 'glorious.' 'Dismal,' 'stormy' and 'dreary' borrow the mood of the second day, which is register momentum carried backward across the pivot.`,
      },
    ],
  },
}
