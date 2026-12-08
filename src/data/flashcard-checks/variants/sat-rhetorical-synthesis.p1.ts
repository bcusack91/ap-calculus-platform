import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-rhetorical-synthesis`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`In a Rhetorical Synthesis question, all four choices are usually accurate. What decides the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- The Kola borehole in Russia was drilled from 1970 to 1992.
- It reached 12,262 meters, the deepest hole ever drilled.
- Rock at the bottom was 180 degrees Celsius, far hotter than predicted.

The student writes: "At the bottom of the Kola borehole, the rock was 180 degrees Celsius, far hotter than predicted." Which goal does this sentence accomplish?`,
        options: [r`To emphasize how deep the borehole reached`, r`To emphasize a surprise that the drillers met`, r`To state where and when the hole was drilled`, r`To introduce the borehole to new readers`],
        correctAnswer: 1,
        explanation: r`The sentence is built around the temperature and the words "far hotter than predicted," so it serves a goal about a surprise. It never gives the depth, the country or the dates, and it does not say what the borehole is, so it cannot serve the other three goals.`,
      },
      {
        question: r`A student has taken the following notes:
- The Ghan is a passenger train that crosses Australia from south to north.
- Its route is 2,979 kilometers long.
- The trip takes about 54 hours.

The student wants to emphasize the distance the Ghan covers. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`The Ghan takes about 54 hours to make its trip across Australia.`, r`The Ghan is a passenger train that crosses Australia.`, r`The Ghan runs from the south of Australia to the north.`, r`The Ghan's route across Australia is 2,979 kilometers long.`],
        correctAnswer: 3,
        explanation: r`The checklist is a distance, and only the 2,979-kilometer sentence gives one. The 54-hour sentence is the closest trap: it measures the trip in time, not distance. The other two say what the train is and which way it runs.`,
      },
    ],
  },
  [r`The goal says "introduce X to an audience unfamiliar with X". What must the sentence do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Pemmican is a food made of dried meat pounded with fat.
- Fur traders of the 1800s carried it on long canoe trips.
- It can keep for years without spoiling.

The student wants to introduce pemmican to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Pemmican, a food of dried meat pounded with fat, can keep for years.`, r`Fur traders of the 1800s carried pemmican on their long canoe trips.`, r`Pemmican can keep for years without spoiling, even on long trips.`, r`On long canoe trips in the 1800s, pemmican kept without spoiling.`],
        correctAnswer: 0,
        explanation: r`Only the sentence with the words "a food of dried meat pounded with fat" tells a new reader what pemmican is. The sentences about fur traders, spoiling and canoe trips use the word without ever saying what it means.`,
      },
      {
        question: r`A student wants to introduce the theremin to readers who have never heard of it and writes: "The theremin's sound can be heard in the scores of many films." Why does this sentence fail the goal?`,
        options: [r`It leaves out the year the theremin was invented.`, r`It draws on only one of the student's notes.`, r`It names the theremin but never says what it is.`, r`It gives a detail that is too hard for new readers.`],
        correctAnswer: 2,
        explanation: r`Readers who have never heard of the theremin need to learn that it is an instrument, and the sentence assumes they know. A date is not required for an introduction, using one note is normal, and the detail about film scores is simple; it is just the wrong job.`,
      },
    ],
  },
  [r`Notes about a study: what is the difference between the aim, the method and the finding?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Dana Whitfield's team wanted to know whether a short nap improves memory.
- Forty adults learned a word list; half then napped for 20 minutes.
- The nappers recalled 5 more words on average.

The student wants to present the study's aim. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Whitfield's team had half of forty adults nap after learning a word list.`, r`Whitfield's team found that nappers recalled five more words on average.`, r`Whitfield's team showed that a 20-minute nap can improve recall of words.`, r`Whitfield's team set out to learn whether a short nap improves memory.`],
        correctAnswer: 3,
        explanation: r`The aim is the question the researchers wanted to answer, and "set out to learn whether" states it. The word-list sentence is the method, and the two sentences about recalling more words report the finding.`,
      },
      {
        question: r`One of a student's notes about a plant study reads: "Of the 80 seedlings kept under red light, 71 flowered early." A sentence built on this note would serve which goal?`,
        options: [r`Presenting the study's finding`, r`Describing the study's method`, r`Presenting the study's aim`, r`Giving background on the topic`],
        correctAnswer: 0,
        explanation: r`The note reports what happened, 71 of 80 seedlings flowering early, and a result is a finding. The method would be what the researchers set up, the aim would be the question they asked, and background is what was known before the study began.`,
      },
    ],
  },
  [r`The goal names an audience "already familiar with X". Which choices fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- A haiku is a three-line poem of 5, 7 and 5 syllables.
- Matsuo Basho wrote about 1,000 haiku in the 1600s.

The student wants to tell an audience already familiar with haiku about a noted writer of the form. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`A haiku is a poem of three lines, with 5, 7 and 5 syllables.`, r`Basho wrote haiku, three-line poems of 5, 7 and 5 syllables.`, r`Matsuo Basho wrote about 1,000 haiku during the 1600s.`, r`The haiku, a poem of only three lines, dates back centuries.`],
        correctAnswer: 2,
        explanation: r`Readers who know the form need only the facts about the writer: Basho, about 1,000 haiku, the 1600s. The sentence that names Basho and then defines a haiku spends its space on what the audience already knows, and the other two never mention a writer.`,
      },
      {
        question: r`Two sentences draw on the same notes. Sentence 1: "Kevlar, a synthetic fiber five times as strong as steel by weight, now lines some bicycle tires." Sentence 2: "Some bicycle tires are now lined with Kevlar to resist punctures." Which audience does each sentence suit?`,
        options: [r`Sentence 1 suits familiar readers; sentence 2 suits unfamiliar ones.`, r`Sentence 1 suits unfamiliar readers; sentence 2 suits familiar ones.`, r`Both sentences suit readers who are unfamiliar with Kevlar.`, r`Both sentences suit readers who are familiar with Kevlar.`],
        correctAnswer: 1,
        explanation: r`Sentence 1 stops to say what Kevlar is, which an unfamiliar reader needs and a familiar reader does not. Sentence 2 uses the word with no explanation and goes straight to the specifics, so it suits readers who already know the material.`,
      },
    ],
  },
  [r`How many of the notes does the correct synthesis choice usually use, and what is a "note-stuffer"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- The peregrine falcon is found on every continent except Antarctica.
- It can dive at more than 300 kilometers per hour.
- It nests on cliffs and on tall buildings.

The student wants to emphasize how fast the peregrine dives. Which choice is a note-stuffer: several notes in one sentence, none of them serving the goal?`,
        options: [r`Found on every continent but Antarctica, the peregrine nests on cliffs and buildings.`, r`In a dive, the peregrine falcon can reach speeds of more than 300 kilometers an hour.`, r`The peregrine falcon builds its nest on cliffs and on the ledges of tall buildings.`, r`The peregrine falcon is found on every continent of the world except Antarctica.`],
        correctAnswer: 0,
        explanation: r`The note-stuffer joins two notes, range and nesting, and neither is about speed. The 300-kilometers sentence is the one that does accomplish the goal. The nest sentence and the every-continent sentence are each a single off-goal note, so they are wrong but not stuffed.`,
      },
      {
        question: r`A student has taken the following notes:
- Venice is built on 118 small islands.
- Its buildings rest on wooden piles driven deep into mud.
- Under water and mud, without oxygen, the wood does not rot.

The student wants to explain why the wooden foundations of Venice have lasted. Which notes does the correct sentence need?`,
        options: [r`Only the first and second notes`, r`Only the first and third notes`, r`All three of the notes together`, r`Only the second and third notes`],
        correctAnswer: 3,
        explanation: r`The reason is that the piles (second note) sit where there is no oxygen, so they do not rot (third note). The number of islands has nothing to do with why the wood lasts, so any sentence that spends words on it is carrying an off-goal note.`,
      },
    ],
  },
  [r`The goal is to "explain why" (or how). Why does a choice that gives only the feature fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Geckos can walk up panes of glass.
- Their toes are covered with millions of tiny hairs.
- The hairs cling to surfaces through weak molecular attraction.

The student wants to explain how geckos climb smooth surfaces. One choice reads: "A gecko's toes are covered with millions of tiny hairs." Which trap is this choice?`,
        options: [r`Note-stuffer: several notes, none on the goal`, r`Half the goal: the feature without how it helps`, r`True but off-goal: another side of the topic`, r`Wrong direction: a similarity, not a difference`],
        correctAnswer: 1,
        explanation: r`The hairs are the right feature, but the sentence never says that they cling to surfaces, so it gives half the goal. It uses one note, so it is not a note-stuffer, and that note is on the goal's subject, so it is not off-goal. Direction matters only for comparison goals.`,
      },
      {
        question: r`A student has taken the following notes:
- The thermos was invented in 1892.
- It has two walls with a vacuum between them.
- Heat passes poorly through a vacuum.

The student wants to explain how a thermos keeps drinks hot. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`A thermos is a container that has two walls with a vacuum sealed between them.`, r`A thermos has double walls, and the space between the two walls is a vacuum.`, r`A thermos keeps drinks hot because heat passes poorly through the vacuum in its walls.`, r`The thermos, invented in 1892, has two walls with a vacuum between them.`],
        correctAnswer: 2,
        explanation: r`"How" needs the mechanism: the vacuum is there, and heat passes poorly through it. The two sentences that only describe the walls give the feature without saying why it helps. The 1892 sentence adds a date, which explains nothing about heat.`,
      },
    ],
  },
  [r`What must a sentence contain when the goal is to emphasize a trade-off or to give a balanced view?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Desalination plants turn seawater into drinking water.
- They can supply coastal cities through long droughts.
- They use large amounts of energy.

The student wants to present both a strength and a limit of desalination. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Desalination turns seawater into drinking water and can supply cities in droughts.`, r`Desalination plants use large amounts of energy to turn seawater into fresh water.`, r`Desalination can supply cities through droughts, yet it uses large amounts of energy.`, r`Desalination plants turn seawater into drinking water for cities along the coast.`],
        correctAnswer: 2,
        explanation: r`A balanced sentence needs a strength (supply through droughts) and a limit (energy use), and "yet" joins them. The seawater-and-droughts sentence is all strength, the energy sentence gives the limit with background, and the coastal-cities sentence is background only.`,
      },
      {
        question: r`A student wants to emphasize a trade-off of night trains. One choice reads: "Night trains are slow, and their tickets often cost more than a flight." Why does this choice fail?`,
        options: [r`It gives two costs and no benefit, so nothing is traded.`, r`It gives two benefits and no cost, so nothing is traded.`, r`It gives one benefit and one cost but joins them with "and".`, r`It gives background on night trains but no cost or benefit.`],
        correctAnswer: 0,
        explanation: r`Being slow and being expensive are both drawbacks, and a trade-off needs something gained for something given up. The sentence has no benefit at all, so calling its facts benefits is wrong, and they are more than background. For a goal of emphasizing drawbacks, this same sentence would be correct.`,
      },
    ],
  },
  [r`The goal names one angle: a limitation, a cost, or evidence that supports a claim. What trap do the notes always include?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Historian Lena Okoro argues that the village of Hale was abandoned because of flooding.
- A layer of river silt covers the floors of its houses.
- The villagers left their tools behind.

The student wants to emphasize evidence that supports Okoro's argument. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Okoro argues that the village of Hale was abandoned because of flooding.`, r`The villagers of Hale left their tools behind when they abandoned it.`, r`Okoro, a historian, has studied why the village of Hale was abandoned.`, r`A layer of river silt covers the floors of the houses in the village of Hale.`],
        correctAnswer: 3,
        explanation: r`Evidence for flooding must point to water, and river silt on the floors does. The "Okoro argues" sentence states the claim with no evidence for it. Tools left behind show a hurried exit for any reason, and the "has studied" sentence says only that she looked into the question.`,
      },
      {
        question: r`A student has taken the following notes:
- Planners claimed that a new road would shorten commutes.
- In the first year after it opened, average commute times fell.
- Within three years, new traffic had pushed them back to earlier levels.

The student wants to emphasize a result that complicates the planners' claim. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`In the first year after the new road opened, average commute times did fall.`, r`Within three years, new traffic had pushed commute times back to earlier levels.`, r`Planners had claimed that building the new road would shorten commutes.`, r`After the road opened, commute times fell, just as planners had claimed.`],
        correctAnswer: 1,
        explanation: r`To complicate a claim is to give a result that does not fit it, and the return to earlier commute times does that. The two sentences about commute times falling support the claim, the opposite angle. The remaining sentence only states the claim.`,
      },
    ],
  },
  [r`The goal is to emphasize a similarity (or a difference) between X and Y. What must the sentence contain?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Oil paint dries over days, which lets painters blend colors on the canvas.
- Acrylic paint dries within minutes.
- Both are sold in tubes.

The student wants to emphasize a difference in drying time between the two paints. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Oil paint and acrylic paint are both sold to painters in small tubes.`, r`Oil paint dries over days, which lets painters blend colors on canvas.`, r`Acrylic paint, which is sold in tubes, dries within a matter of minutes.`, r`Oil paint takes days to dry, whereas acrylic paint dries within minutes.`],
        correctAnswer: 3,
        explanation: r`The sentence must name both paints and use the feature the goal names, drying time: days against minutes. The tubes sentence is a similarity. The remaining two each give the drying time of one paint only, so no difference is shown.`,
      },
      {
        question: r`A student writes: "Both the lute and the oud have a rounded back and a bent-back pegbox." Which goal does this sentence accomplish?`,
        options: [r`To emphasize a difference between the lute and the oud`, r`To emphasize a similarity between the lute and the oud`, r`To introduce the oud to readers unfamiliar with it`, r`To explain why the lute has a rounded back`],
        correctAnswer: 1,
        explanation: r`The sentence names both instruments and gives features they share, which is exactly what a similarity goal requires. It shows no feature on which they differ, it never says what an oud is, and it gives no reason for the shape of either instrument.`,
      },
    ],
  },
  [r`What are the three ways a comparison choice fails?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wants to emphasize a difference in diet between giant pandas and polar bears. One choice reads: "Giant pandas eat almost nothing but bamboo." In which way does this choice fail?`,
        options: [r`Wrong feature: it compares the animals on size.`, r`Wrong direction: it gives a similarity instead.`, r`One-sided: it leaves out one of the two animals.`, r`Note-stuffer: it packs in too many of the notes.`],
        correctAnswer: 2,
        explanation: r`The sentence is about diet, the right feature, but it mentions only pandas, and a difference cannot be shown with one side. It makes no comparison of size, it states no similarity, and it uses a single note.`,
      },
      {
        question: r`A student has taken the following notes:
- Tea is made from the leaves of a shrub and contains caffeine.
- Coffee is made from roasted seeds and contains caffeine.

The student wants to emphasize a similarity between tea and coffee. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Tea and coffee are alike in one respect: both drinks contain caffeine.`, r`Tea is made from leaves, whereas coffee is made from roasted seeds.`, r`Tea, which is made from the leaves of a shrub, contains caffeine.`, r`Coffee is a drink made from roasted seeds, and it contains caffeine.`],
        correctAnswer: 0,
        explanation: r`A similarity needs both drinks and a shared feature, and caffeine is the one the notes give. The leaves-versus-seeds sentence goes in the wrong direction: it is a difference. The other two mention caffeine but name only one drink each.`,
      },
    ],
  },
  [r`The goal is to emphasize a change over time, or that a result exceeded a plan. What does the sentence need?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- The Sydney Opera House was budgeted at 7 million Australian dollars.
- Its final cost was 102 million dollars.
- It opened in 1973.

The student wants to emphasize how far the building's cost went beyond the plan. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`Budgeted at 7 million dollars, the Sydney Opera House finally cost 102 million.`, r`The Sydney Opera House, which opened in 1973, finally cost 102 million dollars.`, r`The Sydney Opera House was first budgeted at a cost of only 7 million dollars.`, r`The Sydney Opera House cost 102 million dollars by the time it opened in 1973.`],
        correctAnswer: 0,
        explanation: r`"Beyond the plan" sets two things side by side, the plan and the outcome, so the sentence needs both figures: 7 million and 102 million. The other sentences give the final cost alone or the budget alone, with a date that shows nothing about the overrun.`,
      },
      {
        question: r`A student wants to emphasize the change in a town's population over time. One choice reads: "By 2020, the town's population had reached 48,000." Why does this choice fail?`,
        options: [r`It gives the "before" with no "after", so no change shows.`, r`It gives two numbers, but both are from the same year.`, r`It gives the "after" with no "before", so no change shows.`, r`It gives a difference between two towns, not a change.`],
        correctAnswer: 2,
        explanation: r`The 2020 figure is the end point, and with no earlier figure beside it the reader cannot see how much the population changed. The sentence has one number and one town, so the answers about two numbers or two towns do not describe it.`,
      },
    ],
  },
  [r`The goal is to emphasize an advantage of X over Y. A choice compares X and Y on one feature. How can it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has taken the following notes:
- Steel bike frames are heavier than carbon frames.
- A cracked steel frame can be welded; a cracked carbon frame usually cannot be repaired.

The student wants to emphasize an advantage of steel frames over carbon frames. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [r`A steel bike frame is heavier than a carbon frame, which is the lighter of the two kinds.`, r`A cracked steel frame can be welded, but a cracked carbon frame usually cannot be repaired.`, r`A steel bike frame that has cracked can be welded back together by a skilled repairer.`, r`A carbon bike frame that has cracked is usually a frame that cannot be repaired at all.`],
        correctAnswer: 1,
        explanation: r`Steel wins on repair, and the correct sentence names both frames on that feature. The weight sentence compares both frames too, but on weight carbon comes out ahead. The remaining two each describe one kind of frame, so no advantage over the other is shown.`,
      },
      {
        question: r`A student wants to emphasize an advantage of taking the train over flying between two cities. One choice reads: "The train takes three hours longer than the flight does." Why does this choice fail?`,
        options: [r`It compares both, but on a feature the two share.`, r`It names only the train and leaves out the flight.`, r`It names only the flight and leaves out the train.`, r`It compares both, but on a feature where flying wins.`],
        correctAnswer: 3,
        explanation: r`The sentence does name both and does compare them, but on travel time the flight is ahead, so it shows an advantage of flying. Travel time here is a difference, not something shared, and neither side is left out.`,
      },
    ],
  },
}
