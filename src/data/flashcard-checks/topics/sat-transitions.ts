import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-transitions`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`On a transition question, what do you do before you look at the four choices?`]: {
    question: r`A text reads: "Honeybees tell their hive mates where food is by dancing. ______ a bee that has found flowers 300 meters away waggles for a set length of time to signal that distance."

Before looking at the choices, how should a student describe what the second sentence does?`,
    options: [r`It gives a result that the first sentence's claim causes.`, r`It gives an exception to the first sentence's claim.`, r`It gives one specific case of the first sentence's claim.`, r`It gives a new, separate point on a different topic.`],
    correctAnswer: 2,
    explanation: r`The first sentence makes a general claim (bees signal by dancing) and the second shows one bee doing exactly that, so it is a specific case, which calls for "For example." The dance is not caused by the claim, it does not go against the claim, and it stays on the same point.`,
  },
  [r`"By contrast" or "nevertheless": what does each one need?`]: {
    question: r`Granite forms when molten rock cools slowly deep underground, so its crystals grow large enough to see. Basalt, ______ cools quickly at the surface, and its crystals are too small to see without a microscope.

Which choice completes the text with the most logical transition?`,
    options: [r`by contrast,`, r`nevertheless,`, r`instead,`, r`therefore,`],
    correctAnswer: 0,
    explanation: r`Two rocks are compared on one feature, how fast they cool, and they differ: a contrast. "Nevertheless" needs an obstacle that basalt overcomes, and granite is no obstacle to basalt. "Instead" needs something denied first, and granite's slow cooling does not cause basalt's fast cooling.`,
  },
  [r`When is "instead" (or "rather") the right transition?`]: {
    question: r`The comet did not strike the planet as a single body. ______ it broke into more than twenty pieces, which hit one after another over six days.

Which choice completes the text with the most logical transition?`,
    options: [r`Nevertheless,`, r`Likewise,`, r`As a result,`, r`Instead,`],
    correctAnswer: 3,
    explanation: r`The first sentence says what did not happen and the second says what happened in its place, which is replacement: "Instead." "Nevertheless" would need the breakup to be surprising after the denial, when it is simply the true account. "Likewise" needs a parallel case, and not striking as one body did not cause the breakup.`,
  },
  [r`"Therefore", "consequently", "as a result": which sentence must hold the effect?`]: {
    question: r`The reservoir fell to a third of its normal level during the drought. ______ the city limited lawn watering to one day a week.

Which choice completes the text with the most logical transition?`,
    options: [r`For example,`, r`Consequently,`, r`Likewise,`, r`Even so,`],
    correctAnswer: 1,
    explanation: r`The low reservoir is the cause and the watering limit is its effect, and the effect comes after the blank, so "Consequently" fits. The limit is not one case of a low reservoir, it is not a parallel situation, and it does not happen in spite of the drought.`,
  },
  [r`What must the second sentence do for "moreover" or "furthermore" to fit?`]: {
    question: r`Bamboo flooring is harder than most oak flooring and resists dents well. ______ bamboo regrows in about five years, so harvesting it does little lasting harm to forests.

Which choice completes the text with the most logical transition?`,
    options: [r`For instance,`, r`Furthermore,`, r`Therefore,`, r`By contrast,`],
    correctAnswer: 1,
    explanation: r`Hardness is one advantage of bamboo and fast regrowth is a second, separate advantage, so "Furthermore" fits. Regrowing quickly is not a case of being hard, and hardness does not cause it. Both sentences favor bamboo, so nothing is contrasted.`,
  },
  [r`"For instance" or "similarly": how does the scope of the first sentence decide?`]: {
    question: r`Some metals melt at surprisingly low temperatures. ______ gallium turns liquid at about 30 degrees Celsius, so a piece of it will melt in a person's hand.

Which choice completes the text with the most logical transition?`,
    options: [r`Similarly,`, r`As a result,`, r`In addition,`, r`For instance,`],
    correctAnswer: 3,
    explanation: r`The first sentence is a general claim about some metals, and gallium is one of those metals, so "For instance" fits. "Similarly" would need gallium to be a second subject beside the first, but it belongs to the group. Other metals do not cause gallium's melting point, and the second sentence is the same point made specific, not a new one.`,
  },
  [r`"Next", "finally", "meanwhile": when is each one right?`]: {
    question: r`To prepare the wall for a mural, the painters first scraped away the loose plaster. They then filled the cracks and sanded the surface smooth. ______ they brushed on a coat of primer, and the wall was ready for paint.

Which choice completes the text with the most logical transition?`,
    options: [r`Finally,`, r`Meanwhile,`, r`For instance,`, r`However,`],
    correctAnswer: 0,
    explanation: r`Priming is the last step of a process already under way, and the wall is then ready, so "Finally" fits. "Meanwhile" would put the priming in the same period as the sanding. Priming is not an example of sanding, and nothing in the last sentence goes against the earlier steps.`,
  },
  [r`When does "to that end" fit?`]: {
    question: r`The orchestra hopes to draw more listeners under the age of thirty. ______ it now sells half-price tickets to students and holds short concerts on weeknights.

Which choice completes the text with the most logical transition?`,
    options: [r`For example,`, r`Nevertheless,`, r`To that end,`, r`Likewise,`],
    correctAnswer: 2,
    explanation: r`The first sentence states a goal and the second states actions taken to reach it, so "To that end" fits. Cheap tickets are not a case of drawing young listeners; they are a means to it. Nothing pushes against the goal, and there is no second, parallel subject for "Likewise."`,
  },
  [r`"In other words" or "indeed": what is the equals-sign test?`]: {
    question: r`Geologists classify pumice as a vesicular rock. ______ it is full of small holes left by gas bubbles that were trapped as the lava cooled.

Which choice completes the text with the most logical transition?`,
    options: [r`For instance,`, r`Indeed,`, r`However,`, r`In other words,`],
    correctAnswer: 3,
    explanation: r`The second sentence says what the technical term means and adds no new claim, so an equals sign fits and "In other words" is correct. It is the whole idea again, not one case of it. "Indeed" promises something stronger than the first sentence, and nothing here goes against it.`,
  },
  [r`"Specifically" or "for instance": what is the difference?`]: {
    question: r`The team changed one step in how the vaccine is stored. ______ it lowered the storage temperature from 4 degrees Celsius to 20 degrees below zero.

Which choice completes the text with the most logical transition?`,
    options: [r`For instance,`, r`Specifically,`, r`Nevertheless,`, r`Similarly,`],
    correctAnswer: 1,
    explanation: r`The first sentence is vague (one step) and the second gives the exact detail that was meant, so "Specifically" fits. "For instance" would need several changes of which this is one, and the text says there was one. Nothing goes against the first sentence, and there is no second subject.`,
  },
  [r`"Admittedly" (or "granted") versus "still" (or "nevertheless"): where does the weakness sit?`]: {
    question: r`Solar ovens cook food with no fuel at all and cost almost nothing to run. ______ they work slowly and are of little use on cloudy days.

Which choice completes the text with the most logical transition?`,
    options: [r`Admittedly,`, r`Therefore,`, r`Similarly,`, r`Afterward,`],
    correctAnswer: 0,
    explanation: r`The writer praises solar ovens and then gives ground by naming their drawbacks, so the weakness sits after the blank and "Admittedly" fits. Costing little does not cause slowness. "Similarly" needs a second subject pushing the same way, and no later event is reported.`,
  },
  [r`"Subsequently" or "consequently": what does each one claim?`]: {
    question: r`The composer wrote her first symphony in 1922 while still a student in Vienna. ______ she moved to Buenos Aires, where she taught for thirty years.

Which choice completes the text with the most logical transition?`,
    options: [r`Consequently,`, r`In other words,`, r`Subsequently,`, r`For instance,`],
    correctAnswer: 2,
    explanation: r`The move came later than the symphony, and nothing says that writing a symphony made her move, so the time word "Subsequently" fits. "Consequently" would claim that the symphony caused the move. The move is not a restatement of the first sentence or an example of it.`,
  },
  [r`Less common transitions: what do "after all", "sure enough" and "if so" each promise?`]: {
    question: r`The forecast called for the river to crest two meters above flood stage by Thursday. ______ by Thursday morning the water had covered the lowest streets in town.

Which choice completes the text with the most logical transition?`,
    options: [r`Sure enough,`, r`After all,`, r`If so,`, r`By contrast,`],
    correctAnswer: 0,
    explanation: r`A prediction is made and then it comes true, which is what "Sure enough" promises. "After all" would make the flooded streets the reason the forecast was fair, but they came after it. "If so" leaves the matter open when the text reports what did happen, and nothing is contrasted.`,
  },
}
