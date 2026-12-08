import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-evidence-textual`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Before you read the options on a support or weaken question, which three pieces of the claim do you pin down?`]: {
    question: r`Zoologist Lena Fischer hypothesizes that blackbirds living in cities sing at a higher pitch than blackbirds living in forests do.

Which finding, if true, would most directly support Fischer's hypothesis?`,
    options: [r`City blackbirds sang at a lower average pitch than forest blackbirds recorded in the same month.`, r`City blackbirds began singing earlier each morning than forest blackbirds in the same month did.`, r`City blackbirds sang at a higher average pitch than forest blackbirds recorded in the same month.`, r`City sparrows sang at a higher average pitch than forest sparrows recorded in the same month.`],
    correctAnswer: 2,
    explanation: r`The claim is about blackbirds (who), pitch (what) and higher in cities (direction), and only the higher-pitch finding matches all three. The lower-pitch finding reverses the direction, the finding about singing earlier measures a different thing, and the sparrow finding is about a different bird.`,
  },
  [r`The stem asks which finding would 'most directly support' a claim. What one question do you ask of each option?`]: {
    question: r`Nutritionist Priya Raman claims that people eat more slowly when a meal is served to them on a small plate.

Which finding, if true, would most directly support Raman's claim?`,
    options: [r`Diners given small plates finished the same meal sooner than diners given large plates did.`, r`Diners given small plates took longer to finish the same meal than diners given large plates.`, r`Diners given small plates served themselves less food than diners given large plates did.`, r`Diners who eat slowly report feeling full sooner than diners who eat quickly usually do.`],
    correctAnswer: 1,
    explanation: r`If small-plate diners take longer over the same meal, the claim that small plates slow eating is more likely to be right. Finishing sooner is the opposite result. The amount of food served is a different measure, and the finding about feeling full is about what happens after someone eats slowly, not about what makes them eat slowly.`,
  },
  [r`A claim has a result and a reason ('X happens because of Y'). Why is a finding that shows only the result weak support?`]: {
    question: r`Workers in offices with windows that open report fewer headaches than workers in sealed offices. Physician Omar Haddad claims that this is because open windows lower the level of carbon dioxide indoors.

Which finding, if true, would most directly support Haddad's claim?`,
    options: [r`When sealed offices lowered carbon dioxide with fans, headache reports there fell.`, r`A second survey also found fewer headaches in offices with windows that open.`, r`Workers in offices with windows that open also reported liking their jobs more.`, r`Offices with windows that open are brighter, and bright light eases headaches.`],
    correctAnswer: 0,
    explanation: r`Haddad's reason is carbon dioxide, so the best finding shows that lowering carbon dioxide lowers headaches, even with no window opened. The second survey only repeats the result the text already grants. Job satisfaction is a different measure, and the point about brighter light offers a different reason for the same result.`,
  },
  [r`A finding gives a different reason for the same result that a claim explains. Does the finding support the claim or weaken it?`]: {
    question: r`Shops on Mill Street sell more on rainy days than on dry days. The shop owners claim that this is because rain drives shoppers indoors from the open-air market nearby.

Which finding, if true, would most directly weaken the owners' claim?`,
    options: [r`On rainy days, the open-air market nearby has far fewer shoppers than usual.`, r`On rainy days, shoppers on Mill Street say they came from the open-air market.`, r`On rainy days, the city runs free buses whose only stop is on Mill Street.`, r`On rainy days, most owners of Mill Street shops say they are in a better mood.`],
    correctAnswer: 2,
    explanation: r`Free rainy-day buses that stop only on Mill Street give a different reason for the higher sales, so the owners' reason is no longer needed. An emptier market and shoppers saying they came from it both fit the owners' account. The owners' mood has nothing to do with why sales rise.`,
  },
  [r`A hypothesis says that A, and not B, causes a result. What kind of finding supports it best?`]: {
    question: r`Cats come running when a can of food is opened. A student hypothesizes that the cats respond to the sound of the can opener, and not to the smell of the food.

Which finding, if true, would most directly support the student's hypothesis?`,
    options: [r`Cats came running when a can was opened in the kitchen at the usual feeding time.`, r`Cats came running to a recording of the opener played with no food in the house.`, r`Cats came running to food that was set out silently, with no opener used at all.`, r`Cats came running more often in the morning than they did later in the evening.`],
    correctAnswer: 1,
    explanation: r`The recording gives the sound with no smell, and the cats still come, which separates the two explanations in favor of sound. A can opened in the kitchen gives both sound and smell, so it cannot choose. Cats coming to silently served food points to smell, and the time of day is a different matter.`,
  },
  [r`The stem says 'weaken' or 'undermine.' What question do you ask of each option, and which wrong option is most tempting?`]: {
    question: r`Dentist Farid Nazari claims that chewing sugar-free gum after meals reduces the number of new cavities a person gets.

Which finding, if true, would most directly weaken Nazari's claim?`,
    options: [r`People who chewed the gum after meals got more new cavities than people who did not.`, r`People who chewed the gum after meals got fewer new cavities than people who did not.`, r`People who chewed the gum after meals said their breath was fresher than before.`, r`People who chewed the gum after meals bought it more often than people who did not.`],
    correctAnswer: 0,
    explanation: r`The claim predicts fewer cavities for gum chewers, so more cavities is the opposite result and makes the claim less likely. Fewer cavities is what the claim predicts: it supports the claim, which is the tempting mistake on a weaken question. Fresh breath and how often people buy gum do not concern cavities.`,
  },
  [r`A weakening finding usually takes one of three forms. What are they?`]: {
    question: r`Paleontologists hypothesize that an ancient fish breathed air with lungs. A new scan of the best fossil shows no space inside the body where lungs could have sat.

Which form of weakening does the scan provide?`,
    options: [r`The opposite result: the fish breathed more air`, r`A missing requirement: the claim needs lungs`, r`The effect without the cause: air but no fish`, r`No weakening: the scan supports the claim`],
    correctAnswer: 1,
    explanation: r`Breathing air with lungs requires a place for lungs, and the scan shows there was none, so something the claim needs is missing. The scan does not measure a result at all, so it is neither the opposite result nor the effect appearing without its cause. It plainly does not support the hypothesis.`,
  },
  [r`A claim says that a change caused a result. What 'rival explanation' finding weakens it most?`]: {
    question: r`A town installed speed cameras in 2021, and in 2022 the number of crashes in the town fell. The mayor claims that the cameras caused the drop.

Which finding, if true, would most directly undermine the mayor's claim?`,
    options: [r`Crashes in the town fell most in 2022 on the roads where cameras were installed.`, r`Average speeds on the town's main roads were lower in 2022 than they were in 2021.`, r`Drivers in the town were mailed several thousand speeding tickets during 2022.`, r`Crashes fell by the same share in 2022 in nearby towns that installed no cameras.`],
    correctAnswer: 3,
    explanation: r`If crashes fell just as much in towns with no cameras, the result appeared without the cause, so something else probably lowered crashes everywhere. Crashes falling most on camera roads and lower speeds both support the mayor. The number of tickets shows the cameras were working, not that they failed to reduce crashes.`,
  },
  [r`Wrong options are usually on the topic but miss the claim. What are the three near misses?`]: {
    question: r`A text claims that teenagers who sleep less than eight hours make more errors on a driving simulator. One option reads: 'Adults over sixty who sleep less than eight hours make more errors on a driving simulator.'

Which near miss is this option?`,
    options: [r`Wrong variable: it is about sleep time`, r`Wrong direction: it shows fewer errors`, r`No miss: it matches the whole claim`, r`Wrong group: it is about older adults`],
    correctAnswer: 3,
    explanation: r`The option keeps the claim's variable (simulator errors) and direction (more errors with less sleep) but moves to adults over sixty, so it is the wrong group. Sleep time is part of the claim, not a new variable, and the option shows more errors, not fewer.`,
  },
  [r`An option is on the topic, but if it were true the claim would be neither more nor less likely. Can it be the answer to a weaken question?`]: {
    question: r`Botanists hypothesize that ivy growing on a wall keeps the building behind it cooler in summer. A survey finds that ivy grows faster on north-facing walls than on south-facing walls.

What does the survey's finding do to the hypothesis?`,
    options: [r`It weakens it: growth on north walls is the opposite result.`, r`It supports it: faster growth shows the reason at work.`, r`Nothing: it makes the hypothesis neither more nor less likely.`, r`It weakens it: growth rate is a rival explanation.`],
    correctAnswer: 2,
    explanation: r`How fast ivy grows on different walls says nothing about whether ivy cools a building, so the hypothesis is no more and no less likely. It is not an opposite result, because temperature was not measured. It shows no reason at work, and it explains no result, so it is not a rival explanation either.`,
  },
  [r`A claim about a character has two parts joined by 'while,' 'yet' or 'although.' What must the right quotation do, and what is the half-right trap?`]: {
    question: r`In the 1905 novel The Mill at Varley by Ruth Ansell, Harriet Voss owns the town's mill. A student claims that Harriet is generous with her money yet sparing with her time.

Which quotation from The Mill at Varley most effectively illustrates the claim?`,
    options: [r`'She gave the school fifty pounds without a blink, and told its committee she could spare them ten minutes.'`, r`'She gave the school fifty pounds without a blink, and gave the hospital fifty more before the week was out.'`, r`'She told the committee she could spare them ten minutes, and looked at the clock twice while she said it.'`, r`'She had the mill from an uncle, and the school committee had hoped for a good deal on that account.'`],
    correctAnswer: 0,
    explanation: r`The claim has two parts, generous with money and sparing with time, and only the quotation with the fifty pounds and the ten minutes shows both. The quotation with two gifts shows only the generosity, and the one with the clock shows only the guarded time. The line about her uncle is background.`,
  },
  [r`What extra step do quotations from poems need before you judge them against the claim?`]: {
    question: r`A poem about a beach contains these lines: 'The tide takes back what it lent the shore, / and I, who built there, ask no more.'

Which version puts the lines into plain words accurately?`,
    options: [r`The sea reclaims the beach, and the speaker accepts the loss.`, r`The sea reclaims the beach, and the speaker demands it back.`, r`The sea adds to the beach, and the speaker builds there again.`, r`The sea spares the beach, and the speaker asks for nothing.`],
    correctAnswer: 0,
    explanation: r`'Takes back what it lent' means the sea reclaims the shore, and 'ask no more' means the speaker, who had built there, makes no further demand. The speaker does not demand the shore back, the sea is taking and not adding, and the shore is not spared.`,
  },
  [r`What is the echo trap in quotation questions, and how do you avoid it?`]: {
    question: r`A student claims that the speaker of a poem finds the city lonely in spite of its crowds.

Which quotation from the poem most effectively illustrates the claim?`,
    options: [r`'The lonely hills I left were never bare: / a neighbor's lamp was always burning there.'`, r`'The crowds pour out at six from every door, / and trams ring by, and newsboys call the score.'`, r`'I love the crowded market and its din, / the friendly crush that takes a stranger in.'`, r`'Ten thousand shoulders brush me on the stair, / and not one face has asked me how I fare.'`],
    correctAnswer: 3,
    explanation: r`The first quotation never uses the words 'lonely' or 'crowds,' but it means both: thousands of people pass and no one speaks to the speaker. The quotation with 'lonely hills' echoes the claim's word while describing the countryside as friendly. The other two mention crowds without loneliness, and one finds them welcoming.`,
  },
}
