import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-inferences`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What must be true of the right answer to an SAT inference question?`]: {
    question: r`A café's receipts show that it sells twice as many pastries on rainy days as on dry days, although it sells the same number of cups of coffee. The receipts suggest that on rainy days ______

Which choice most logically completes the text?`,
    options: [
      r`customers stay longer because of the weather.`,
      r`the café lowers the price of its pastries.`,
      r`the café sells more pastries per cup of coffee.`,
      r`more customers come in than on dry days.`,
    ],
    correctAnswer: 2,
    explanation: r`Twice the pastries with the same number of coffees has to mean more pastries for each coffee sold: it only joins the two facts. Staying longer and lower prices are reasons the receipts do not show. More customers is not forced either, since the same people could simply be buying more.`,
  },
  [r`What are the three steps of the inference method?`]: {
    question: r`A student restates a text this way: "Hives set beside the lavender field made 30 percent more honey than hives two kilometers away, and the bees in both sets were the same breed."

Which prediction should the student make before reading the options?`,
    options: [
      r`Being near the lavender helped the hives make honey.`,
      r`Honey made from lavender tastes better than other honey.`,
      r`Bees of that one breed are unusually hard workers.`,
      r`Beekeepers should always set hives beside lavender.`,
    ],
    correctAnswer: 0,
    explanation: r`The prediction should only finish the thought the facts start: same breed, different place, more honey near the lavender, so the place helped. Taste is never mentioned. The breed was the same in both sets, so it explains nothing, and "should always" is advice the text does not give.`,
  },
  [r`An inference option gives a sensible reason for the result, but the text never states that reason. Keep or reject?`]: {
    question: r`A town replaced its white streetlights with dimmer amber lamps. In the following summer, the number of moths counted around the lamps fell by half. The count suggests that ______

Which choice most logically completes the text?`,
    options: [
      r`moths see amber light poorly in the dark.`,
      r`bats near the lamps now catch fewer moths.`,
      r`the town now spends less on electricity.`,
      r`fewer moths gather at the amber lamps.`,
    ],
    correctAnswer: 3,
    explanation: r`The count shows only that fewer moths were at the new lamps, and the correct option says no more than that. That moths see amber light poorly is a sensible reason, but the text never gives it, so it is true but unsupported. Bats and electricity costs are not in the text.`,
  },
  [r`The text says 'many', 'some', 'may' or 'tends to'. Which option words are then too strong?`]: {
    question: r`In a survey of 80 beekeepers, most reported that they lost more hives in years with a late frost. The survey suggests that late frosts ______

Which choice most logically completes the text?`,
    options: [
      r`are the cause of all losses of hives.`,
      r`may be linked to greater hive losses.`,
      r`always destroy a beekeeper's hives.`,
      r`are proven fatal to every bee colony.`,
    ],
    correctAnswer: 1,
    explanation: r`"Most" of 80 beekeepers reporting more losses supports a cautious link, which is what "may be linked" says. "All losses", "always destroy" and "proven fatal to every" each claim far more than a survey in which most, not all, reported higher losses.`,
  },
  [r`'What does the text most strongly suggest about X?' How do you use the words after 'about'?`]: {
    question: r`Ferry captain Odalys Vega logs the river's depth each dawn. Her deckhand, Marco, calls the logbook pointless, yet he was the one who rebound it by hand when its cover tore.

Based on the text, what does the text most strongly suggest about Marco?`,
    options: [
      r`He measures the depth of the river each dawn.`,
      r`He plans to become a ferry captain himself.`,
      r`He values the logbook more than he admits.`,
      r`He tore the cover of the logbook on purpose.`,
    ],
    correctAnswer: 2,
    explanation: r`The stem asks about Marco, so restate the facts about him: he calls the logbook pointless, yet he repaired it by hand. Those two facts point to his caring about it more than he says. Measuring the river is true of Vega, not Marco, and no line shows a plan to become captain or how the cover tore.`,
  },
  [r`A study tested only one group (for example, adults aged 65 to 80). What can it not show?`]: {
    question: r`Agronomist Bea Tran found that a new fertilizer raised wheat yields on all 40 of her test plots, every one of them on sandy soil. A seed company now recommends the fertilizer for clay soils. Tran points out that her results ______

Which choice most logically completes the text?`,
    options: [
      r`prove that it will fail on clay soils.`,
      r`leave open how it performs on clay soils.`,
      r`show that it suits every kind of soil.`,
      r`suggest that wheat prefers sandy soil.`,
    ],
    correctAnswer: 1,
    explanation: r`Every plot was sandy, so the results say nothing either way about clay: the question is left open. "Prove that it will fail" is too strong, because no clay plot was tested. "Every kind of soil" stretches one soil to all, and the study compared fertilizer use, not which soil wheat prefers.`,
  },
  [r`Two things differ between the groups in a study (a new coach and a new stadium). What follows about the cause?`]: {
    question: r`A school gave every student a tablet and, in the same term, cut its class sizes in half. Test scores rose that year. An analyst cautions that the rise ______

Which choice most logically completes the text?`,
    options: [
      r`cannot be credited to the tablets alone.`,
      r`shows that tablets do nothing for scores.`,
      r`proves that small classes raised scores.`,
      r`would have been greater without tablets.`,
    ],
    correctAnswer: 0,
    explanation: r`Two things changed together, so either could have raised the scores, and the rise cannot be credited to one of them alone. "Do nothing" is too strong: a second possible cause does not cancel the first. "Proves that small classes" picks the other cause with the same lack of evidence, and nothing suggests tablets held scores down.`,
  },
  [r`The sentence with the blank says a researcher 'cautions', 'warns' or 'objects'. What kind of answer should you expect?`]: {
    question: r`A new road surface stayed free of cracks through one mild winter. Engineer Dana Whitlow notes, however, that the surface has not yet been through a hard frost. She therefore warns that ______

Which choice most logically completes the text?`,
    options: [
      r`the surface will crack in its first hard frost.`,
      r`mild winters damage roads more than hard ones.`,
      r`the surface is the most durable ever produced.`,
      r`its durability in severe cold is still unknown.`,
    ],
    correctAnswer: 3,
    explanation: r`After "warns", expect a limit, and the fact after "however" supplies it: no hard frost yet, so performance in severe cold is unknown. "Will crack" is a bold prediction with no evidence. The text does not compare the damage done by mild and hard winters, and "most durable ever" is the opposite of a caution.`,
  },
  [r`A text gives a hypothesis, then 'If so, we should see Y', then a result. How do you decide what the result suggests?`]: {
    question: r`Some geologists proposed that the fish of an ancient lake died out because its water turned too salty. If so, the lake's salt-tolerant shrimp should have survived. Sediment cores show that the shrimp vanished at the same time as the fish. This finding ______

Which choice most logically completes the text?`,
    options: [
      r`supports the idea that salt killed the fish.`,
      r`weakens the idea that salt killed the fish.`,
      r`proves that the shrimp ate the lake's fish.`,
      r`shows that the lake was never salty at all.`,
    ],
    correctAnswer: 1,
    explanation: r`The expectation was that the shrimp would survive, and they did not, so the result does not match and the salt hypothesis is weakened. "Supports" gets the comparison backwards. Nothing suggests the shrimp ate the fish, and "never salty at all" goes much further than a weakened explanation.`,
  },
  [r`A result weakens a hypothesis. Which wrong option should you expect to see?`]: {
    question: r`Farmers thought that crows stayed out of one field because of its scarecrow. If so, removing the scarecrow should have brought the crows back. It was removed, and the crows still stayed away.

Which option restates the hypothesis that this result weakened?`,
    options: [
      r`Something besides the scarecrow deters the crows.`,
      r`The scarecrow alone cannot explain the crows' absence.`,
      r`The scarecrow was what kept crows out of the field.`,
      r`Removing the scarecrow did not bring the crows back.`,
    ],
    correctAnswer: 2,
    explanation: r`The hypothesis was that the scarecrow kept the crows away, and the result (no crows even without it) weakens that idea, so "The scarecrow was what kept crows out of the field" states the weakened hypothesis. The options about something else deterring the crows and the scarecrow not explaining their absence follow from the result, and "Removing the scarecrow did not bring the crows back" is the result itself.`,
  },
  [r`What are the four wrong-answer families on inference questions?`]: {
    question: r`A text says: "Some of the letters in the archive were written by the queen's secretary." An option reads: "All of the letters in the archive were written by the queen's secretary."

Which wrong-answer family does this option belong to?`,
    options: [
      r`The too strong family`,
      r`The reversed family`,
      r`The true but unsupported family`,
      r`The outside the text family`,
    ],
    correctAnswer: 0,
    explanation: r`The option changes "some" to "all", which makes the claim stronger than its evidence: too strong. It does not say the opposite of the text, so it is not reversed. It is about the same letters and the same secretary, so it is not outside the text or a new unsupported fact.`,
  },
  [r`The sentence with the blank contains 'while not invented', 'though exaggerated' or 'for now'. What does the phrase tell you?`]: {
    question: r`A memoir claims that its author walked "across all of Asia." Historian Leila Farouk has found the author's train tickets for long stretches of the route. Farouk argues that the memoir's claim, while not baseless, ______

Which choice most logically completes the text?`,
    options: [
      r`is a pure invention from beginning to end.`,
      r`understates how far the author really walked.`,
      r`proves that the author never visited Asia.`,
      r`overstates how much of the route was walked.`,
    ],
    correctAnswer: 3,
    explanation: r`"While not baseless" means Farouk accepts that the journey happened, so the answer only trims the claim: some of the route was covered by train, not on foot. "Pure invention" and "never visited Asia" throw out what the phrase keeps. "Understates" is reversed, since train tickets mean less walking, not more.`,
  },
  [r`In a story excerpt, what is the evidence for an inference?`]: {
    question: r`The following text is from an original short story.

Noor set the table for three, as always. Then she looked at the third plate for a moment, carried it back to the cupboard, and sat down across from her father.

Based on the text, what does the text most strongly suggest?`,
    options: [
      r`Noor is angry with her father about a broken plate.`,
      r`Someone who used to eat with them is no longer there.`,
      r`Noor and her father are expecting a late dinner guest.`,
      r`Noor dislikes cooking for her family each evening.`,
    ],
    correctAnswer: 1,
    explanation: r`The actions are the evidence: she lays three places from habit, pauses at the third plate, and puts it away, leaving two people at the table. That points to a third person who is now absent. No plate is broken, putting the plate away rules out an expected guest, and cooking is never mentioned.`,
  },
  [r`Which three kinds of additions make a story-inference option wrong?`]: {
    question: r`The following text is from an original short story.

Mrs. Hale watered her neighbor's roses all through August. When the neighbor came home, she handed back the key and said nothing of the two bushes she had replaced.

Which option adds a past event that the text never shows?`,
    options: [
      r`She looked after the roses throughout August.`,
      r`She keeps quiet about replacing two rose bushes.`,
      r`She once ruined the neighbor's garden by neglect.`,
      r`She returns the key when the neighbor comes home.`,
    ],
    correctAnswer: 2,
    explanation: r`No line shows Mrs. Hale ruining a garden at some earlier time, so that option adds a past event to explain her silence. The other three options each restate something the excerpt shows directly: the watering, the silence about the two bushes, and the returned key.`,
  },
}
