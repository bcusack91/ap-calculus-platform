import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-transitions-organization-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The sentences open on dates ("In 1960...", "By the 1980s..."), or they list one failed attempt after another. What goes in the blank before the last sentence, and which trap waits there?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The gardeners first blamed the yellowing leaves on dry soil and doubled the watering. The leaves kept fading. They then tried a richer fertilizer, with no change. ______ a soil test showed that the bed was far too alkaline for the shrubs planted in it.

Which choice completes the text with the most logical transition?`,
        options: [r`Nevertheless,`, r`Likewise,`, r`Eventually,`, r`For example,`],
        correctAnswer: 2,
        explanation: r`"First" and "then" mark a run of failed attempts, and the last sentence gives the outcome that ends the run: "Eventually." "Nevertheless" is the trap, since the failures and the answer seem to contrast, but the soil test does not succeed in spite of the fertilizer. "Likewise" would make the test a third failure, and "For example" would make it a case of the failed fixes.`,
      },
      {
        question: r`In 1890 the river's mouth held one of the busiest harbors on the coast. By the 1950s, silt carried down from upstream farms had pushed the shoreline far out to sea. ______ the old stone docks sit nearly a kilometer from the water, surrounded by fields.

Which choice completes the text with the most logical transition?`,
        options: [r`At present,`, r`However,`, r`Similarly,`, r`For example,`],
        correctAnswer: 0,
        explanation: r`The first two sentences open on dates, so the passage runs on time and the last sentence is its final stop, the present: "At present." "However" is the trap, because a busy harbor and docks in a field do contrast, but they sit in the first and last sentences; the last sentence follows from the silting. "Similarly" and "For example" need a parallel case or an instance, and the passage gives neither.`,
      },
    ],
  },
  [r`The sentence before the blank is a denial: "The delay was not an oversight." What does the sentence with the blank almost always do, and which transition marks it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The town did not build its new tower to tell the time. ______ it was meant to give travelers a landmark they could see from the station platform as their train pulled in.

Which choice completes the text with the most logical transition?`,
        options: [r`Even so,`, r`Therefore,`, r`Similarly,`, r`Instead,`],
        correctAnswer: 3,
        explanation: r`The first sentence denies one purpose and the second supplies the real one in its place: "Instead." "Even so" treats the denial as an obstacle, and nothing is overcome. "Therefore" would make the landmark purpose a result of the denial, and "Similarly" would need a parallel case.`,
      },
      {
        question: r`"The chef's decision to drop meat from the menu was not about cost. Rather, ______"

Which choice most logically completes the text?`,
        options: [r`beef prices had nearly doubled over the year.`, r`she wanted to cook with what the next farm grew.`, r`the restaurant's rent also rose that spring.`, r`several diners complained about it at first.`],
        correctAnswer: 1,
        explanation: r`After a denial, "Rather" introduces the true explanation in place of the rejected one, and only cooking with the nearby farm's produce gives a different reason. Rising beef prices would be the very cost reason the text denies. Higher rent adds a separate point, and the diners' complaints explain nothing about why she made the change.`,
      },
    ],
  },
  [r`"An expensive tool is not always a better one. ______ a costly chisel with a dull edge cuts worse than a cheap sharp one." Which transition, and what is the last sentence doing?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"A loud alarm is not always an effective one. After all, ______"

Which choice most logically completes the text?`,
        options: [r`people who hear one siren daily stop noticing it.`, r`the city put up forty new sirens along the coast.`, r`quiet alarms are cheaper to buy and to maintain.`, r`a loud siren reaches more people than a soft one.`],
        correctAnswer: 0,
        explanation: r`"After all" introduces a reason to accept the claim just made, and people tuning out a daily siren shows why loud is not always effective. Forty new sirens is an unrelated fact, and the lower cost of quiet alarms is a separate further point, which would need "In addition." A loud siren reaching more people argues against the claim, not for it.`,
      },
      {
        question: r`"Speed alone does not win long races. ______ a runner who starts too fast burns through stored energy early and slows badly in the final miles."

A student fills the blank with "Moreover." What is wrong with that choice?`,
        options: [r`The sentence opposes the claim, so it needs a contrast.`, r`The sentence repeats the claim in different words.`, r`The sentence backs up the claim; it is not a new point.`, r`The sentence names a condition under which the claim fails.`],
        correctAnswer: 2,
        explanation: r`The second sentence explains why speed alone does not win, so it is a reason to accept the claim, which is "After all." "Moreover" would present it as a separate further point. It does not oppose the claim, it adds a reason rather than repeating it, and it does not describe a case where the claim fails.`,
      },
    ],
  },
  [r`There is a "not" in the sentence just before the blank. Does that settle the answer as Rather?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A thick coat of paint does not always protect wood better than a thin one. ______ heavy layers crack as the wood swells and shrinks with the weather, letting water seep in behind them.

Which choice completes the text with the most logical transition?`,
        options: [r`Rather,`, r`After all,`, r`Likewise,`, r`Instead,`],
        correctAnswer: 1,
        explanation: r`The second sentence gives the reason the claim holds (thick paint cracks and lets water in), which is "After all." "Rather" and "Instead" are drawn by the "not" in the first sentence, but the second sentence does not say what is true in place of the denied claim; it shows why the claim is true. "Likewise" would need a parallel case.`,
      },
      {
        question: r`"The ferry did not stop running in winter. ______"

For which second sentence would "Rather," be the most logical transition?`,
        options: [r`Few passengers rode it between December and March.`, r`It is the only link between the two small islands.`, r`The island's other ferry also ran all year round.`, r`It ran on a reduced schedule of two trips a day.`],
        correctAnswer: 3,
        explanation: r`"Rather" needs a sentence that says what was true in place of the denied claim, and a reduced schedule says what the ferry did instead of stopping. Few winter passengers would take "Still," the ferry being the only link is a reason for the claim and would take "After all," and the other ferry running all year is a parallel case for "Likewise."`,
      },
    ],
  },
  [r`"The shop calls its bread 'baked on site.' The loaves arrive frozen and are only reheated. ______ the claim is a stretch." Which transition, and what does it mark?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"The company calls its sneakers 'fully recycled.' Only the laces are made from recycled material. At best, ______"

Which choice most logically completes the text?`,
        options: [r`the label is entirely accurate.`, r`the company also sells recycled bags.`, r`the label is a generous half-truth.`, r`the laces are made in a factory overseas.`],
        correctAnswer: 2,
        explanation: r`"At best" gives the kindest verdict the damaging evidence still allows, and a generous half-truth is that ceiling. Calling the label entirely accurate ignores the evidence about the laces. The recycled bags and the overseas factory are new facts, not a verdict on the claim.`,
      },
      {
        question: r`"The listing calls the apartment 'spacious.' The bedroom fits a single bed and nothing else. ______ the word is an exaggeration."

A student fills the blank with "Even so." Why is that wrong?`,
        options: [r`The verdict follows from the evidence, not in spite of it.`, r`The verdict is an example of the bedroom's small size.`, r`The verdict repeats the listing's own claim in new words.`, r`The verdict is what caused the bedroom to be so small.`],
        correctAnswer: 0,
        explanation: r`The tiny bedroom is the reason the word "spacious" is an exaggeration, so the verdict follows from the evidence, which is the job of "At best." "Even so" would mean the verdict holds despite the evidence. The verdict is not an example of the bedroom, it contradicts rather than repeats the listing, and it causes nothing.`,
      },
    ],
  },
  [r`Sentence 1 gives the usual method. Sentence 2 names a condition under which it fails ("in heavy rain the sensors cannot read the plates"). The last sentence gives the fallback. Which transition, and which trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Doctors usually check a patient's oxygen level with a small clip on the fingertip. When a patient's hands are very cold, the clip often gives false readings. ______ nurses attach the sensor to the earlobe.

Which choice completes the text with the most logical transition?`,
        options: [r`In those cases,`, r`In addition,`, r`By contrast,`, r`For instance,`],
        correctAnswer: 0,
        explanation: r`The second sentence names a condition under which the usual method fails, and the third gives the fallback used only under that condition: "In those cases." "In addition" is the trap, presenting the earlobe as one more routine step. "By contrast" sets the two placements up as rivals and loses the trigger, and "For instance" would make the earlobe a case of cold hands.`,
      },
      {
        question: r`"Hikers on the ridge normally follow painted marks on the rocks. After a heavy snowfall the marks are buried. ______ hikers navigate by a line of tall poles set along the crest."

A student fills the blank with "Furthermore." What does that choice miss?`,
        options: [r`The poles and the marks are rivals being compared.`, r`The poles are one example of a buried painted mark.`, r`The poles are the reason that the marks get buried.`, r`The poles are used only when the marks are buried.`],
        correctAnswer: 3,
        explanation: r`The second sentence names a condition (snow buries the marks) and the third gives the fallback used under it, which calls for "In such cases." "Furthermore" misses that trigger and treats the poles as one more routine step. The poles are not set up as a rival method, are not an example of a mark, and do not bury anything.`,
      },
    ],
  },
  [r`A company's report gives a flattering figure. The next sentence opens with the blank and cites "the same report" for a detail that weakens the figure. Moreover or However?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A hotel's survey reports that 95 percent of guests rated their stay as excellent. A writer will add one more detail from the same survey after the transition "However,".

Which detail would make "However," the logical choice?`,
        options: [r`Guests also gave the breakfast high marks.`, r`Only members of its rewards club were surveyed.`, r`The survey ran for a full twelve months.`, r`Most guests said they planned to return.`],
        correctAnswer: 1,
        explanation: r`"However" needs a detail that cuts against the flattering figure, and surveying only loyal club members inflates it. High breakfast marks and plans to return are on the hotel's side, so they would take "Moreover." A full year of surveying, if anything, makes the figure more trustworthy.`,
      },
      {
        question: r`"A school district's report celebrates a sharp rise in its graduation rate. ______ the same report shows that the district also lowered the number of credits students need to graduate."

A student picks "Moreover" because both facts come from the report. Which principle corrects the error?`,
        options: [r`Sort the fact by its source, so it adds to the first.`, r`Use a result word, since the rise caused the change.`, r`Sort the fact by whose side it helps, not its source.`, r`Use an example word, since the credits show the rise.`],
        correctAnswer: 2,
        explanation: r`Lowering the credit requirement weakens the celebrated figure, so the fact works against the district and the blank needs "However." Sorting by source is the error itself, since it treats the detail as one more point in the district's favor. The rise did not cause the change in credits, and the credit change is not an example of the rise.`,
      },
    ],
  },
  [r`The sentence before the blank offers a possibility ("a new study suggests..."). The sentence with the blank says what "may" follow from it. Which transition, and which trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"Guidebooks describe the castle's tunnels as escape routes for its lords. Recent excavation suggests that the tunnels carried water from a spring. ______ the castle may have been placed where it stands for its water supply, not for defense."

A student fills the blank with "Even so." Why is that wrong?`,
        options: [r`The last sentence is a single example of the excavation.`, r`The last sentence restates the guidebooks' own claim.`, r`The last sentence reports a fact the excavation caused.`, r`The last sentence builds on the excavation, not against it.`],
        correctAnswer: 3,
        explanation: r`The last sentence says what may follow if the excavation is right, which calls for "If so." "Even so" is drawn by the disagreement with the guidebooks in the first sentence, but the blank joins the last sentence to the excavation, which it builds on. It is not an example, it does not repeat the guidebooks, and it states a possibility rather than a caused fact.`,
      },
      {
        question: r`"______ If so, the town's name may come from an old word for salt."

Which choice most logically completes the text?`,
        options: [r`The town's name is printed on every map of the region.`, r`Some scholars think the town grew up by a salt spring.`, r`The town is known today mostly for its woolen mills.`, r`No one has found salt within ten miles of the town.`],
        correctAnswer: 1,
        explanation: r`"If so" needs a possibility to build on, and only the scholars' view that the town grew up by a salt spring offers one. The name appearing on maps and the woolen mills say nothing about salt. Finding no salt nearby would argue against the conclusion rather than set it up.`,
      },
    ],
  },
  [r`"The used van is cheap to buy and costly to keep running. ______ it is no bargain." Which transition marks a hedged verdict after evidence on two sides?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After which pair of sentences would "On balance," best introduce an overall verdict?`,
        options: [r`The route is scenic. It also adds an hour to the drive.`, r`The route is scenic. It also passes three waterfalls.`, r`The route may be closed. A crew is checking it today.`, r`The route was paved long ago. It was widened later.`],
        correctAnswer: 0,
        explanation: r`"On balance" weighs evidence on two sides, and only the pair with a point for the route (scenic) and one against it (an extra hour) gives something to weigh. Two points on the same side would take a word such as "Indeed." A possible closure would take "If so," and a paved-then-widened history is a timeline.`,
      },
      {
        question: r`The phone's camera is excellent and its battery lasts two days, but its screen scratches easily and it costs more than rival models. ______ it is a strong choice only for buyers who care most about photos.

Which choice completes the text with the most logical transition?`,
        options: [r`If so,`, r`In addition,`, r`For instance,`, r`All in all,`],
        correctAnswer: 3,
        explanation: r`The first sentence lists strengths and weaknesses, and the second gives an overall verdict after weighing them: "All in all." "If so" needs a possibility to build on, and the first sentence states facts. "In addition" would add one more fact rather than a verdict, and "For instance" would make the verdict a case of one feature.`,
      },
    ],
  },
  [r`Two of the four options mean the same thing, such as Likewise and Similarly, or Furthermore and Moreover. What does that tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new museum did not hire a famous architect to design its building. ______ it held an open contest and chose a plan drawn by a local architecture student.

Which choice completes the text with the most logical transition?`,
        options: [r`Likewise,`, r`Similarly,`, r`Instead,`, r`Therefore,`],
        correctAnswer: 2,
        explanation: r`The first sentence denies one approach and the second says what the museum did in its place: "Instead." "Likewise" and "Similarly" mean the same thing, so if one fit the other would too; both are out. "Therefore" would make the contest a result of not hiring a famous architect.`,
      },
      {
        question: r`A transition item offers four choices: "Thus," "Hence," "In contrast," and "For instance." Before reading the text, what can a student conclude?`,
        options: [r`Thus or Hence must be right, since two choices point that way.`, r`Thus and Hence are both wrong; the answer is one of the others.`, r`In contrast is wrong, since it is the only choice of its kind.`, r`Nothing can be ruled out until the whole text has been read.`],
        correctAnswer: 1,
        explanation: r`Only one choice can be correct, and "Thus" and "Hence" mean the same thing, so if one fit the other would fit too: both are out. Two choices pointing one way is a sign of twins, not of the answer. A choice being the only one of its kind is no reason to cross it out, and the twin rule works before the text is read.`,
      },
    ],
  },
}
