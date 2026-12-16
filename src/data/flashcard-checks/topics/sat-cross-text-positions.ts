import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-cross-text-positions`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Cross-text: after you read each text, what one line should you say to yourself?`]: {
    question: r`**Text 1:** Coach Dale Whitt tells runners to stretch before every race, because loose muscles are injured less often.

**Text 2:** A study of 1,400 runners led by Mina Osei found the same injury rate whether or not runners stretched before racing.

Which choice is the best one-line summary of Text 2?`,
    options: [r`Osei claims that stretching before a race causes more injuries, based on a study of runners.`, r`Osei claims that stretching before a race does not change injury rates, based on a study of runners.`, r`Whitt claims that stretching before a race prevents injuries, based on a study of runners.`, r`Osei claims that runners should give up stretching entirely, based on what coaches advise.`],
    correctAnswer: 1,
    explanation: r`Text 2 reports one finding: the injury rate was the same with or without stretching, and that finding rests on Osei's study. "Causes more injuries" changes the finding, the choice about Whitt summarizes Text 1 and gives it the wrong basis, and nothing in Text 2 tells runners to give up stretching.`,
  },
  [r`What five things can Text 2 do with Text 1's claim?`]: {
    question: r`**Text 1:** Umbrella sales at a seaside shop doubled in July, and the owner credits her new window display.

**Text 2:** That July was the rainiest on record in the town, and umbrella sales rose at every shop on the street.

Which choice best describes what Text 2 does with the owner's claim in Text 1?`,
    options: [r`It offers another explanation for the rise in umbrella sales.`, r`It extends the claim by adding a second benefit of the display.`, r`It rejects the report that umbrella sales doubled in July.`, r`It qualifies the claim by limiting it to shops near the sea.`],
    correctAnswer: 0,
    explanation: r`Text 2 accepts that sales rose and gives a different cause: record rain, which lifted sales at every shop. It adds no benefit of the display, so it does not extend the claim. It never disputes the doubling, and it sets no limit on where the display works.`,
  },
  [r`Extends or qualifies: what is the difference?`]: {
    question: r`**Text 1:** Nutritionist Ada Prentiss says that drinking water before meals helps people eat less.

**Text 2:** In trials, the effect appeared only in adults over fifty. Younger adults ate the same amount whether or not they drank water first.

Based on the texts, how would the author of Text 2 most likely respond to Prentiss's claim in Text 1?`,
    options: [r`By adding that water before meals also helps people sleep through the night`, r`By arguing that water before meals leads adults of all ages to eat more`, r`By agreeing that water before meals helps adults of every age eat less`, r`By suggesting that the claim holds for older adults but not for everyone`],
    correctAnswer: 3,
    explanation: r`Text 2 accepts the effect for adults over fifty and limits it there, which is a qualification. A sleep benefit would extend the claim, but Text 2 adds no such benefit. Nobody ate more, and full agreement ignores the younger adults who ate the same amount.`,
  },
  [r`In most pairs, what does Text 2 accept from Text 1, and what does it challenge?`]: {
    question: r`**Text 1:** Cities with more bookstores have higher voter turnout, so mayor Ed Liu argues that opening bookstores would get more people to vote.

**Text 2:** Bookstores cluster in neighborhoods where residents are older and have lived there longer, and such residents vote at high rates everywhere.

Based on the texts, how would the author of Text 2 most likely respond to Liu's argument in Text 1?`,
    options: [r`By denying that cities with more bookstores have higher voter turnout`, r`By agreeing that opening new bookstores would get more people to vote`, r`By accepting the turnout pattern but doubting that bookstores produce it`, r`By arguing that older residents seldom shop at neighborhood bookstores`],
    correctAnswer: 2,
    explanation: r`Text 2 leaves the pattern alone and attacks the "so": the kind of resident found near bookstores votes at high rates anyway. Denying the pattern has Text 2 reject Text 1's data, which it never does. Agreement ignores Text 2's point, and nothing is said about where older residents shop.`,
  },
  [r`Position map: which three things do you note for each text?`]: {
    question: r`**Text 1:** Because the tomato plants near her marigolds had fewer aphids, gardener Bea Cho argues that marigolds probably repel aphids from nearby crops.

**Text 2:** In his own trial, entomologist Raj Vora counted just as many aphids on tomatoes grown beside marigolds as on tomatoes grown alone.

In a position map of Text 1, which part is the evidence?`,
    options: [r`Marigolds probably repel aphids from nearby crops`, r`The word "probably," which shows how sure she is`, r`Tomato plants near her marigolds had fewer aphids`, r`Tomatoes beside marigolds had just as many aphids`],
    correctAnswer: 2,
    explanation: r`Evidence is what the claim rests on, and Cho's claim rests on what she saw: fewer aphids on tomatoes near her marigolds. "Marigolds probably repel aphids" is her claim, and "probably" is its scope. The equal aphid counts are Vora's evidence in Text 2.`,
  },
  [r`Scope words: Text 1 says X is "the main cause." Text 2 says X is "one cause among several." What exactly is in dispute?`]: {
    question: r`**Text 1:** Economist Vi Tran argues that rising rents are the main reason small bookshops close.

**Text 2:** Rents hurt, analyst Cole Yates writes, but so do online sellers, thin profit margins, and owners who retire with no successor. These usually act together.

Based on the texts, how would Yates (Text 2) most likely respond to Tran's argument in Text 1?`,
    options: [r`By denying that rising rents play any part in the closing of bookshops`, r`By arguing that online sellers are the single main cause of the closings`, r`By agreeing that rising rents account for nearly all bookshop closings`, r`By granting that rents hurt bookshops but doubting they are the main cause`],
    correctAnswer: 3,
    explanation: r`Yates says "rents hurt," so he accepts a role for rents; what he resists is "main," since several pressures act together. Denying any role contradicts his first two words. He names online sellers as one pressure, not the main one, and he does not agree that rents explain nearly everything.`,
  },
  [r`What is the hinge, and which four parts of Text 1 does it usually fall on?`]: {
    question: r`**Text 1:** Shoppers who carry a store's loyalty card spend more per visit, so retailer Gus Hallet concludes that the cards make people spend more.

**Text 2:** People who sign up for a store's loyalty card are mostly that store's heaviest shoppers already.

Text 2 bears on which part of Text 1?`,
    options: [r`The cause Hallet gives for the higher spending`, r`The data showing that cardholders spend more`, r`The scope of stores that offer loyalty cards`, r`The recommendation that stores issue more cards`],
    correctAnswer: 0,
    explanation: r`Text 2 suggests that heavy shoppers sign up for cards, not that cards create heavy shoppers, so the hinge is the cause Hallet gives. The spending data are left standing. Text 2 says nothing about which stores the pattern covers, and Hallet makes no recommendation.`,
  },
  [r`Narrow hinge, narrow answer: Text 2 calls Text 1's result "real" but doubts it would hold everywhere. What must the right choice say?`]: {
    question: r`**Text 1:** A reading app raised test scores by ten points at two schools. Its makers say that any school can expect the same.

**Text 2:** Both schools gave every student a tablet and an hour a day to use the app. The ten points are real, but few schools can offer either.

Based on the texts, how would the author of Text 2 most likely respond to the makers' claim that any school can expect the same?`,
    options: [r`By disputing that test scores at the two schools actually rose by ten points`, r`By accepting the gains but doubting that schools without such support would match them`, r`By proposing that every school give each student a tablet and an hour a day`, r`By arguing that reading apps lower test scores at schools with fewer tablets`],
    correctAnswer: 1,
    explanation: r`Text 2 says "the ten points are real" and doubts only the step to "any school," because the two schools had unusual support. Disputing the ten points contradicts that sentence. Text 2 proposes nothing for other schools, and it never says the app lowers scores anywhere.`,
  },
  [r`Response question ("how would the author of Text 2 most likely respond to..."): what are the four steps?`]: {
    question: r`**Text 1:** Ferries on the Lorne River leave late about one day in five. Manager Sue Lam blames fog and proposes buying radar for every boat.

**Text 2:** Port logs show that most late departures happened on clear days, when the boats were waiting for delayed cargo trucks.

Based on the texts, how would the author of Text 2 most likely respond to Lam's explanation for the late ferries?`,
    options: [r`By arguing that radar would cost too much to install on every single boat`, r`By denying that ferries on the river leave late about one day in five`, r`By agreeing that fog is behind most of the late departures on the river`, r`By noting that most delays came on clear days, which points away from fog`],
    correctAnswer: 3,
    explanation: r`The stem's target is Lam's explanation, fog, not her radar proposal. Text 2's logs bear on that target: most delays came on clear days. The radar choice answers a different part of Text 1 with a point Text 2 never makes. Text 2 does not dispute how often ferries are late, and it does not agree about fog.`,
  },
  [r`What three pieces make up your prediction for a response question?`]: {
    question: r`**Text 1:** Trainer Vic Sorel claims that cold showers after exercise speed muscle recovery.

**Text 2:** Physiologist Amy Okada found that cold water eased soreness the next day but slowed muscle growth over twelve weeks.

Which prediction best fits how Okada (Text 2) would respond to Sorel's claim in Text 1?`,
    options: [r`Agree: cold water eases soreness, and it speeds muscle growth.`, r`Qualify: cold water eases soreness, but it slows muscle growth.`, r`Disagree: cold water does nothing for soreness or for growth.`, r`Qualify: cold water builds muscle, but it adds to the soreness.`],
    correctAnswer: 1,
    explanation: r`Okada's finding has two sides, less soreness and slower growth, so the prediction is "qualify" plus both sides. "Agree" turns slower growth into faster growth. "Disagree" ignores the eased soreness, and "builds muscle, but it adds to the soreness" has the two effects reversed.`,
  },
  [r`The stem asks how the person in Text 1 would respond to the reasoning in Text 2. What changes, and what do you check first?`]: {
    question: r`**Text 1:** Curator Nell Abbas holds that textile galleries must be kept dim, since bright light breaks down dyes within a few years.

**Text 2:** Designer Rob Field wants textile galleries brightly lit, arguing that visitors cannot enjoy colors they can barely see.

Based on the texts, how would Abbas (Text 1) most likely respond to Field's proposal in Text 2?`,
    options: [r`By agreeing that visitors cannot enjoy colors that they can barely make out`, r`By arguing that the dyes in old textiles are unharmed by bright gallery light`, r`By warning that bright light would destroy the colors visitors came to see`, r`By proposing that galleries show photographs of textiles in place of cloth`],
    correctAnswer: 2,
    explanation: r`Abbas is the one responding, so the answer must come from her view: bright light breaks down dyes. The choice about colors visitors can barely see is Field's argument, not hers. Saying dyes are unharmed contradicts her, and she proposes nothing about photographs.`,
  },
  [r`Reverse-direction question: where do you find the responder's answer?`]: {
    question: r`**Text 1:** Engineer Pia Lund backs wooden high-rises. Although wood burns, she notes, thick timber beams char on the outside and keep their strength longer in a fire than steel does.

**Text 2:** Fire chief Al Tierney opposes wooden high-rises on the ground that wood is fuel.

Based on the texts, how would Lund (Text 1) most likely respond to Tierney's objection in Text 2?`,
    options: [r`By conceding that wood burns but holding that thick beams stay strong in a fire`, r`By agreeing that wood is fuel and that wooden high-rises are therefore unsafe`, r`By claiming that the thick timber beams used in high-rises cannot catch fire`, r`By arguing that steel beams char on the outside and so outlast timber in a fire`],
    correctAnswer: 0,
    explanation: r`Lund's own text already answers Tierney in its "although" remark: wood burns, but thick beams char and keep their strength. Agreeing that wooden high-rises are unsafe is Tierney's position. "Cannot catch fire" is stronger than "although wood burns," and the steel choice reverses her comparison.`,
  },
}
