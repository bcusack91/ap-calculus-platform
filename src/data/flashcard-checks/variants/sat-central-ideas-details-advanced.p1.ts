import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-central-ideas-details-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A hard passage grants a benefit, then shows it fails at the crucial time or place. What must the correct main-idea answer contain?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "A new vaccine cut infections by 70 percent among adults in its trial. In children under five, the group most at risk, the cut was under 10 percent." A student's main-idea answer reads: "The vaccine greatly reduces infections."

Which choice best describes the flaw in that answer?`,
        options: [
          r`It overstates a benefit that the text calls small for every group.`,
          r`It adds a recommendation about the vaccine that the text never makes.`,
          r`It keeps the benefit and drops the limit in the group most at risk.`,
          r`It invents a motive for why the vaccine works less well in children.`,
        ],
        correctAnswer: 2,
        explanation: r`The text turns from a real benefit (70 percent among adults) to a limit (under 10 percent in the group most at risk), and the answer keeps only the first half. The text never calls the benefit small for every group, so the overstated-benefit reading is false. The answer contains no advice and no motive, so those descriptions do not fit it.`,
      },
      {
        question: r`A smoke detector sounds within seconds of every real kitchen fire in laboratory tests. Fire crews report, however, that nine in ten of the alarms it raises in homes are set off by toast and steam rather than by fire.

Which choice best states the main idea of the text?`,
        options: [
          r`The detector reliably catches real fires, but most of its alarms are not fires.`,
          r`The detector is unreliable, because most of the alarms it raises are not fires.`,
          r`Households should replace the detector with a model that is not set off by steam.`,
          r`Toast and steam are what set off most of the smoke alarms that sound in homes.`,
        ],
        correctAnswer: 0,
        explanation: r`This is the warning-sign form of the turn: the signal is genuine (it catches every real fire) and is usually a false alarm, and the answer holds both. Calling the detector unreliable drops the confirmed first half. The replace-the-detector option adds advice, and the toast-and-steam option stretches one detail into a claim about all smoke alarms.`,
      },
    ],
  },
  [r`The passage says a finding 'may reflect' an alternative explanation. A choice says the author 'demonstrates' the original claim is false. What's wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Tree rings from one forest show unusually slow growth in the 1810s. Mbeki notes that the same decade saw a large volcanic eruption that could have cooled the region, and she concludes that the eruption ______

Which choice most logically completes the text?`,
        options: [
          r`was the sole cause of the slow growth recorded in the rings.`,
          r`had no effect at all on the growth of trees in the region.`,
          r`proves that tree rings record every eruption that occurs.`,
          r`may have contributed to the slow growth recorded in the rings.`,
        ],
        correctAnswer: 3,
        explanation: r`Mbeki says only that the eruption "could have" cooled the region, so the completion must stay just as tentative: it may have contributed. "Sole cause" and "proves" inflate a possibility into certainty, and "proves" also changes the subject to all eruptions. "No effect at all" denies what she proposes.`,
      },
      {
        question: r`A choice on a main-idea item reads: "The study proves that the new fertilizer raises crop yields."

For this choice to be correct, which sentence would the text need to contain?`,
        options: [
          r`The trials suggest that the fertilizer may raise yields in some soils.`,
          r`The trials establish beyond doubt that the fertilizer raises yields.`,
          r`Farmers who tried the fertilizer said that they liked the results.`,
          r`The fertilizer raised yields in two of the six plots that were tested.`,
        ],
        correctAnswer: 1,
        explanation: r`"Proves" is an absolute, so it needs an equally absolute sentence in the text, and only "establish beyond doubt" is that strong. "Suggest" and "may" would support only a hedged answer. Farmers' opinions are not proof, and two of six plots supports "some", not a proof.`,
      },
    ],
  },
  [r`A choice recommends a policy ('the city should extend the rule...') after a passage that only describes a problem. Verdict?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reports that the city's night buses run full on every route after midnight and says nothing more. A student picks the choice "The city should add more night buses after midnight."

Which reasoning best shows why that choice is wrong?`,
        options: [
          r`The text reports a problem but gives no advice, so the answer cannot.`,
          r`The advice is unwise, because more buses would cost the city too much.`,
          r`The text says the night buses run empty, which the choice contradicts.`,
          r`The choice is too cautious, since the text demands far more buses.`,
        ],
        correctAnswer: 0,
        explanation: r`An answer can contain advice only if the text does, and this text only describes full buses. Judging whether the advice is wise is beside the point, because sensible advice is still added material. The text says the buses run full, not empty, and it demands nothing.`,
      },
      {
        question: r`A survey found that commuters who cycle to work take fewer sick days than those who drive, though the survey did not ask how far each person rode. The survey therefore indicates that ______

Which choice most logically completes the text?`,
        options: [
          r`employers should pay staff to cycle in order to cut their sick days.`,
          r`cycling longer distances cuts sick days more than cycling short ones.`,
          r`cyclists in the survey took fewer sick days than the drivers did.`,
          r`cycling to work is the cause of every reduction in staff sick days.`,
        ],
        correctAnswer: 2,
        explanation: r`The survey supports only the comparison it made between cyclists and drivers. Paying staff to cycle is advice, and it is wrong even though it sounds sensible, because the text recommends nothing. Distance was never asked about, and "the cause of every reduction" inflates one survey into a universal rule.`,
      },
    ],
  },
  [r`A choice is 100% verifiable from the passage — every word supported. Why can it still be wrong on a main-idea question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Old stone bridges in the region have outlasted most of the steel bridges built after them. Engineers credit not the stone but the arch shape, which keeps every block pressed against its neighbors; flat stone bridges of the same age have mostly collapsed.

Which choice best states the main idea of the text?`,
        options: [
          r`Old stone bridges in the region have outlasted most later steel bridges.`,
          r`The old bridges have lasted because of their arch shape, not their stone.`,
          r`Flat stone bridges of the same age in the region have mostly collapsed.`,
          r`Stone is a stronger material than steel for any bridge that is built.`,
        ],
        correctAnswer: 1,
        explanation: r`The text is built to say why the old bridges lasted: the arch, not the material. The outlasted-steel option and the flat-bridges option are both true, but each is a detail the text uses on the way to that point. The stronger-material option contradicts the text, which credits the shape rather than the stone.`,
      },
      {
        question: r`Seed banks store crop varieties frozen for decades. The seeds stay alive, but they stop adapting: a variety frozen in 1980 meets today's pests with the defenses it had in 1980. Seed banks, the authors argue, preserve genes but not the evolution that kept them useful.

Which choice is supported by the text but is NOT its main idea?`,
        options: [
          r`Seed banks keep genes but not the adaptation that kept them useful.`,
          r`Seed banks fail to keep the seeds they store alive for long periods.`,
          r`Seed banks should replant their stored varieties in open fields.`,
          r`Seeds kept frozen in seed banks stay alive for decades.`,
        ],
        correctAnswer: 3,
        explanation: r`That frozen seeds stay alive is true, but it is the conceded half that the text uses on the way to its point. The point itself is that banks keep genes but not adaptation, so that option is the main idea and does not answer this question. The fail-to-keep-alive option contradicts the text, and replanting is advice the text never gives.`,
      },
    ],
  },
  [r`On a literary 'most strongly suggests' item, the tempting choice assigns regret, resentment, or suspicion. What do you check first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following is adapted from a short story.

Arun had dreaded his first day at the new school all summer. At lunch he sat at the far end of a long table, and when the final bell rang he realized he had not once looked at the clock.

Which choice does the text most strongly suggest about Arun?`,
        options: [
          r`He felt lonely sitting by himself at the far end of the long table.`,
          r`He regrets having spent the whole summer dreading the new school.`,
          r`He was more at ease during the day than he had expected to be.`,
          r`He plans to sit at a different table on his next day at the school.`,
        ],
        correctAnswer: 2,
        explanation: r`The planted phrase is the last clause: someone who never checks the clock is not waiting for the day to end, so he was more at ease than his dread predicted. Loneliness is the feeling the set-up invites, and the final clause overrules it. Regret about the summer and a plan for tomorrow are never mentioned.`,
      },
      {
        question: r`The following is adapted from a short story.

Lena had argued against the move for months. On the first evening she carried the last box up four flights, made tea, sat by the window above the tram stop, and did not notice when it grew dark.

Which phrase most directly shows Lena's state that evening?`,
        options: [
          r`had argued against the move for months`,
          r`did not notice when it grew dark`,
          r`carried the last box up four flights`,
          r`sat by the window above the tram stop`,
        ],
        correctAnswer: 1,
        explanation: r`The negative "did not notice when it grew dark" is the planted phrase: she was absorbed and at ease in the new flat. The months of argument are set-up, and they invite the opposite feeling. Carrying boxes and sitting by the window are actions that settle nothing about her mood without that final clause.`,
      },
    ],
  },
  [r`Hard main-idea item: what do you do before you look at the options?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "Solar lamps given to rural households cut their spending on kerosene by half. The same survey shows that within two years a third of the lamps had broken, and no repair shop existed nearby."

A reader who stops at the turn would most likely pick which option?`,
        options: [
          r`The lamps cut households' spending on kerosene by half.`,
          r`The lamps saved money, but many broke and could not be fixed.`,
          r`No repair shops for the lamps existed near the households.`,
          r`The lamps failed to reduce households' spending on fuel.`,
        ],
        correctAnswer: 0,
        explanation: r`A reader who stops at the turn ("The same survey shows") has only the confirmed saving, so the half-cut option is what they would pick. The saved-money-but-broke option holds both halves and is the correct main idea, which a reader who stopped early would miss. The repair-shop option comes from after the turn, and the failed option contradicts the first sentence.`,
      },
      {
        question: r`A text reads: "A hospital's new triage system cut the average wait in its emergency room from four hours to two. Yet patients with the most serious conditions, who were already seen first under the old system, waited just as long as before."

A reader who reads only the last sentence would most likely pick which option?`,
        options: [
          r`The new system halved average waits but did not help the most serious cases.`,
          r`The new system cut the waiting time in half for every patient who came in.`,
          r`The new system made the patients with the most serious conditions wait longer.`,
          r`Patients with the most serious conditions waited just as long as before.`,
        ],
        correctAnswer: 3,
        explanation: r`Read alone, the last sentence gives only the limit, and the option that repeats it is what that reader would pick. The halved-but-not-the-most-serious option holds both halves and is the real main idea. "Every patient" contradicts the last sentence, and "wait longer" misreads "just as long".`,
      },
    ],
  },
  [r`A fix improves the measured location but the problem moves — off the books, to the next street, offshore. What's the main idea, and what are the traps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A supermarket moved its sweets from an aisle to the checkout lanes, and sweet sales at the checkouts rose sharply. Store-wide sweet sales rose by only 3 percent, because shoppers now bought fewer sweets from the old aisle.

What does the 3 percent figure tell the reader?`,
        options: [
          r`That moving the sweets had no effect on the store's sweet sales.`,
          r`How much shoppers disliked finding sweets at the checkout lanes.`,
          r`That the store should move the sweets back to the old aisle.`,
          r`How much of the checkout gain was new sales rather than moved ones.`,
        ],
        correctAnswer: 3,
        explanation: r`The store-wide figure is the wider measurement, and it says how much of the checkout gain was real: a small rise, with the rest moved from the aisle. "No effect" overcorrects, since 3 percent is small but not zero. The text reports no feelings and gives no advice, so the dislike and move-back options add material.`,
      },
      {
        question: r`A police department reports that thefts on a newly patrolled block fell by 60 percent in a year. Suppose the gain was mostly shifted rather than added.

What should a count of the surrounding blocks show?`,
        options: [
          r`A fall in thefts as large as the one on the patrolled block.`,
          r`No thefts at all on any of the surrounding blocks that year.`,
          r`A rise in thefts close to the number the patrolled block lost.`,
          r`A rise in thefts many times larger than the block's own fall.`,
        ],
        correctAnswer: 2,
        explanation: r`If thefts were moved rather than prevented, the neighbors gain roughly what the patrolled block lost. A matching fall nearby would mean the gain spread, not shifted. No thefts at all, or a rise many times larger, would not match a gain that was simply moved next door.`,
      },
    ],
  },
  [r`Two surviving choices both mention the study's limitation. One says the data are 'wrong,' the other says they're 'incomplete.' How do hard passages usually split this?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Rain gauges at the city airport have recorded rainfall since 1900, and their readings are accurate. But the airport lies on the dry side of a ridge, so the gauges ______

Which choice most logically completes the text?`,
        options: [
          r`have recorded far more rain than actually fell at the airport.`,
          r`cannot show how much rain falls on the city's wetter side.`,
          r`are faulty instruments that should be replaced right away.`,
          r`prove that the whole city is drier than it was in 1900.`,
        ],
        correctAnswer: 1,
        explanation: r`The text accepts the readings as accurate and points to what they leave out: the far side of the ridge. Saying the gauges recorded too much rain, or that they are faulty, attacks a measurement the text certifies. The drier-than-1900 option makes a claim about change over time that the gauges' location cannot support.`,
      },
      {
        question: r`A seabird census counted nests from the air, and the counts were checked on foot and found correct. Species that nest in underground burrows, however, do not appear in either count.

Which choice best describes the census, according to the text?`,
        options: [
          r`accurate for what it counts but missing the burrow-nesting species`,
          r`unreliable, since its counts were wrong for the species it covered`,
          r`complete, since its counts were checked on foot as well as by air`,
          r`biased toward the burrow-nesting species, which it counted twice`,
        ],
        correctAnswer: 0,
        explanation: r`The census is certified ("checked on foot and found correct") and faulted only for what it misses, so it is accurate but incomplete. Calling it unreliable contradicts the check. Calling it complete ignores the missing species, and the counted-twice option reverses the text, which says burrow nesters do not appear at all.`,
      },
    ],
  },
  [r`Two options survive on a hard main-idea or inference item. Which one do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reports that after a city changed its bus timetable, most commuters' trips became a few minutes shorter. Two options survive: "The new timetable shortened most commuters' trips" and "The new timetable solved the city's commuting problems."

Which should be chosen, and why?`,
        options: [
          r`The solved-problems option, because it covers the whole city.`,
          r`The solved-problems option, because the boldest claim is usually key.`,
          r`The shortened-trips option, because it claims no more than the text.`,
          r`The shortened-trips option, because shorter options are usually key.`,
        ],
        correctAnswer: 2,
        explanation: r`A few minutes off most trips supports "shortened", not "solved", so the modest option wins because it matches the text's strength. Covering the whole city is a reason to distrust the bold option, not to pick it. Length is not the test either: an option is right because it claims no more than the evidence shows.`,
      },
      {
        question: r`In a test with 40 volunteers, those given a printed map found the museum's exits faster than those given a phone app. The test suggests that ______

Which choice most logically completes the text?`,
        options: [
          r`phone apps are useless for finding the way through any building.`,
          r`printed maps are the best possible guide for every museum visitor.`,
          r`museums should stop offering phone apps to their visitors.`,
          r`printed maps helped these volunteers find the exits more quickly.`,
        ],
        correctAnswer: 3,
        explanation: r`One test with 40 volunteers supports a modest claim about those volunteers, and the first completion says just that. "Useless" and "best possible guide for every visitor" are bold claims the small test cannot carry. Telling museums to stop offering apps adds advice.`,
      },
    ],
  },
  [r`A text reports only a pattern ('the three shops that closed all stood on the street that lost its bus stop'). An option says shoppers 'disliked' the longer walk. What is the error?`]: {
    kind: 'concept',
    more: [
      {
        question: r`All eight singers who left a choir this year left within a month of its rehearsals moving to Friday nights. One student writes: "The departures came soon after the change of night." Another writes: "The singers left because Friday nights clashed with their family plans."

Which evaluation is correct?`,
        options: [
          r`The first stays within the pattern; the second invents a reason.`,
          r`The second is better, because it explains why the singers left.`,
          r`Both invent motives, since the text never says that anyone left.`,
          r`Both are supported, because the timing proves what caused it.`,
        ],
        correctAnswer: 0,
        explanation: r`The text reports only timing, so a statement about timing is supported, while family plans are a motive with no evidence. Explaining why is not a strength when the reason is invented. The text does say eight singers left, and timing alone proves no cause.`,
      },
      {
        question: r`A text reports that since the toll on a city bridge rose, traffic through a free tunnel two miles south has grown by a quarter. An option says that drivers resent the higher toll.

Which added evidence would be needed to support that option?`,
        options: [
          r`A count showing the bridge carries fewer cars than before the rise.`,
          r`A survey in which drivers say how they feel about the higher toll.`,
          r`A record of the date on which the toll was most recently raised.`,
          r`A count showing tunnel traffic grew by a quarter after the rise.`,
        ],
        correctAnswer: 1,
        explanation: r`Resentment is a feeling, and a feeling needs its own evidence, such as drivers saying how they feel. Traffic counts on the bridge or in the tunnel show only the pattern of where cars go, not why. The date of the rise says nothing about anyone's feelings.`,
      },
    ],
  },
}
