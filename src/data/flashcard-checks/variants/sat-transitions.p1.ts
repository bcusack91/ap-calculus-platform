import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-transitions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`On a transition question, what do you do before you look at the four choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The mine closed in 1890, and most of the miners moved away within months. ______ the town's population doubled over the next ten years, as farmers arrived to work the valley's rich soil.

Which choice completes the text with the most logical transition?`,
        options: [r`As a result,`, r`Nevertheless,`, r`For example,`, r`Likewise,`],
        correctAnswer: 1,
        explanation: r`Read both sides: the miners left, yet the population doubled anyway, so the second sentence holds in spite of the first and "Nevertheless" fits. "As a result" sounds smooth with the second sentence alone, but miners leaving did not cause the growth. The growth is not an example of the closing, and it is not a parallel case.`,
      },
      {
        question: r`Early reviewers predicted that the film would fail. It did not fail. ______ it earned more in its first month than any other release that year.

Which choice completes the text with the most logical transition?`,
        options: [r`However,`, r`Likewise,`, r`For example,`, r`In fact,`],
        correctAnswer: 3,
        explanation: r`The blank links the second and third sentences: the film did not fail, and the earnings push that point further, so "In fact" fits. "However" is tempting because of the reviewers in the first sentence, but the sentence just before the blank already goes against them. "Likewise" needs a second, parallel subject, and the earnings are not one case out of several.`,
      },
    ],
  },
  [r`"By contrast" or "nevertheless": what does each one need?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The marathon's lead runner fell at the halfway mark and lost nearly a minute. ______ she finished first, eleven seconds ahead of the rest of the field.

Which choice completes the text with the most logical transition?`,
        options: [r`Even so,`, r`By contrast,`, r`Instead,`, r`Accordingly,`],
        correctAnswer: 0,
        explanation: r`One runner, an obstacle (the fall), and a result that holds anyway: a concession, so "Even so" fits. "By contrast" needs a second subject to set beside the first, and there is only one runner. Nothing is denied for "Instead" to replace, and a fall is not a reason for winning.`,
      },
      {
        question: r`Text 1 says that a river's north bank is steep and rocky, and then that its south bank is flat and sandy. Text 2 says that a trail is steep and rocky, and then that hikers crowd it every weekend. Which transitions fit the second sentence of each text?`,
        options: [r`"Nevertheless" in Text 1 and "by contrast" in Text 2`, r`"By contrast" in Text 1 and "by contrast" in Text 2`, r`"By contrast" in Text 1 and "nevertheless" in Text 2`, r`"Nevertheless" in Text 1 and "nevertheless" in Text 2`],
        correctAnswer: 2,
        explanation: r`Text 1 sets two subjects (two banks) side by side on one feature, so it is a contrast. Text 2 has one subject, an obstacle (a hard trail) and a result that holds anyway (crowds), so it is a concession. The other answers swap the two tests or apply one test to both texts.`,
      },
    ],
  },
  [r`When is "instead" (or "rather") the right transition?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The ink in the medieval ledger is not black, as it appears at first glance. ______ it is a very dark brown, a sign that it was made from oak galls.

Which choice completes the text with the most logical transition?`,
        options: [r`Still,`, r`Moreover,`, r`Therefore,`, r`Rather,`],
        correctAnswer: 3,
        explanation: r`A denial (not black) is followed by what is true in its place (dark brown), so "Rather" fits. "Still" needs an obstacle that the second sentence overcomes. "Moreover" would add a separate point, but the second sentence corrects the first, and not being black does not cause the ink to be brown.`,
      },
      {
        question: r`The sentence after a blank reads: "Instead, the crew repaired the old engine." Which sentence could logically come just before it?`,
        options: [r`The crew did not order a new engine.`, r`The crew ordered a new engine too.`, r`The crew's engine had failed twice.`, r`The crew wanted a reliable engine.`],
        correctAnswer: 0,
        explanation: r`"Instead" needs something denied that the next sentence replaces: the crew did not order a new engine, and repaired the old one in its place. After "ordered a new engine too" the repair would be an addition. After the failures it would be a result, and after the wish for a reliable engine it would be an action toward a goal.`,
      },
    ],
  },
  [r`"Therefore", "consequently", "as a result": which sentence must hold the effect?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "The museum closed its east wing for the month of March. ______ a burst pipe had flooded two of the galleries there." Why is "As a result," wrong in this blank?`,
        options: [r`The second sentence is an example of the closing, not its result.`, r`The second sentence is a contrast with the closing, not its result.`, r`The second sentence is the reason for the closing, not its result.`, r`The second sentence is a restatement of the closing, not its result.`],
        correctAnswer: 2,
        explanation: r`The burst pipe came first and led to the closing, so the sentence after the blank holds the cause. "As a result" promises that the sentence after it is the effect, so here it runs backward. The flooded galleries are not an example of the closing, a contrast with it, or the same idea in other words.`,
      },
      {
        question: r`Which pair of sentences uses "Therefore," logically?`,
        options: [r`The park closed the trail. Therefore, a flood washed it out.`, r`A flood washed out the trail. Therefore, the park closed it.`, r`The trail is steep. Therefore, the park's other trail is too.`, r`The trail is closed. Therefore, it was open all last year.`],
        correctAnswer: 1,
        explanation: r`A cause word introduces the effect: the flood is the cause and the closing is the result. The pair that starts with the closing runs backward, since closing a trail does not make a flood wash it out. One trail being steep does not make another steep, and being closed now does not cause a trail to have been open before.`,
      },
    ],
  },
  [r`What must the second sentence do for "moreover" or "furthermore" to fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Wool socks keep feet warm even when they are damp. ______ wool resists odor, so hikers can wear one pair for several days.

Which choice completes the text with the most logical transition?`,
        options: [r`In addition,`, r`As a result,`, r`For example,`, r`Similarly,`],
        correctAnswer: 0,
        explanation: r`Warmth when damp and resistance to odor are two separate points in favor of wool, so "In addition" fits. Staying warm does not cause wool to resist odor, and resisting odor is not a case of staying warm. "Similarly" needs a different subject, and both sentences are about wool.`,
      },
      {
        question: r`A text reads: "Cast-iron pans hold heat well. Moreover, ______." Which ending keeps the promise that "Moreover" makes?`,
        options: [r`they stay hot long after the burner is off`, r`a steak placed in one browns evenly`, r`they are heavy and slow to warm up`, r`they can last for generations if kept dry`],
        correctAnswer: 3,
        explanation: r`"Moreover" promises a separate point that pushes the same way, and lasting for generations is a new advantage. Staying hot after the burner is off only repeats the point about holding heat, and even browning is a result of it. Being heavy and slow to warm pushes the opposite way.`,
      },
    ],
  },
  [r`"For instance" or "similarly": how does the scope of the first sentence decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The honeypot ant stores food in the swollen bodies of certain workers. ______ the camel stores fat in its hump and draws on it when food is scarce.

Which choice completes the text with the most logical transition?`,
        options: [r`For example,`, r`Similarly,`, r`Thus,`, r`Instead,`],
        correctAnswer: 1,
        explanation: r`The first sentence is about one subject, the honeypot ant, and the camel is a different subject doing a parallel thing, so "Similarly" fits. "For example" would need a general claim that covers camels. The ant's habit does not cause the camel's, and nothing is denied for "Instead" to replace.`,
      },
      {
        question: r`The second sentence of a text is "______ the kiwi cannot fly and nests on the ground." Which first sentence would make "For example," the logical transition?`,
        options: [r`The kakapo of New Zealand is flightless.`, r`Most birds of New Zealand can fly well.`, r`Several birds of New Zealand are flightless.`, r`The kiwi of New Zealand has tiny wings.`],
        correctAnswer: 2,
        explanation: r`"For example" needs a general claim that the kiwi is one case of, and "several birds are flightless" is that claim. After a sentence about the kakapo alone, the kiwi is a second subject, which takes "Similarly." After "most birds can fly well" the kiwi is a contrast, and after "the kiwi has tiny wings" its flightlessness reads as a result.`,
      },
    ],
  },
  [r`"Next", "finally", "meanwhile": when is each one right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Through the summer, one crew of volunteers rebuilt the barn's stone foundation. ______ a second crew cut and shaped the beams for its new roof.

Which choice completes the text with the most logical transition?`,
        options: [r`Afterward,`, r`Therefore,`, r`Meanwhile,`, r`For example,`],
        correctAnswer: 2,
        explanation: r`Two crews did two jobs during the same summer, so "Meanwhile" fits. "Afterward" would place the beam work later than the summer the text names for both. Rebuilding a foundation does not cause beams to be cut, and cutting beams is not an example of laying stone.`,
      },
      {
        question: r`To dye the cloth, weavers first soak it in plain water so that the color will spread evenly. ______ they lower it into the dye bath, where it stays for an hour before the last rinse and drying.

Which choice completes the text with the most logical transition?`,
        options: [r`Next,`, r`Finally,`, r`Meanwhile,`, r`Instead,`],
        correctAnswer: 0,
        explanation: r`The dye bath is the step that follows soaking, so "Next" fits. "Finally" fails because a rinse and drying still come after it, so this is not the last step. "Meanwhile" would have the soaking and the dyeing happen at once, and no step is denied for "Instead" to replace.`,
      },
    ],
  },
  [r`When does "to that end" fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "The school wants every student to read for pleasure. To that end, ______." Which ending keeps the promise that "To that end" makes?`,
        options: [r`its students now read more books than they did a year ago`, r`many of its students say that they dislike assigned novels`, r`reading for pleasure means reading books of one's own choice`, r`it has set aside twenty minutes of each day for free reading`],
        correctAnswer: 3,
        explanation: r`"To that end" promises an action taken to reach the goal, and setting aside daily reading time is such an action. Students reading more books is a result, not a step. Students disliking novels pushes against the goal, and the ending about books of one's own choice only says what the goal means.`,
      },
      {
        question: r`A text reads: "The park service wants to return wolves to the valley without alarming ranchers. ______ it has met with every ranch owner in the county and agreed to pay for any livestock lost." A student hesitates between "To that end," and "For instance,". Which reasoning is sound?`,
        options: [r`"For instance," because the meetings are one case of the stated goal`, r`"To that end," because the meetings are steps toward the stated goal`, r`"To that end," because the meetings came later than the stated goal`, r`"For instance," because the meetings are a result of the stated goal`],
        correctAnswer: 1,
        explanation: r`The first sentence is a goal and the second is what the park service did to reach it, which is the promise of "To that end." The meetings are not an example of the goal, since a goal is not a general claim with cases. Coming later in time is the promise of "subsequently," and "For instance" never introduces a result.`,
      },
    ],
  },
  [r`"In other words" or "indeed": what is the equals-sign test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The town's new night market has been popular. ______ on its first weekend it drew more visitors than the town has residents.

Which choice completes the text with the most logical transition?`,
        options: [r`That is,`, r`Instead,`, r`Likewise,`, r`In fact,`],
        correctAnswer: 3,
        explanation: r`The second sentence goes beyond "popular" with a stronger, striking fact, so "In fact" fits. "That is" fails the equals-sign test: the visitor count is new information, not the first sentence in plainer words. Nothing is denied for "Instead," and there is no second market for "Likewise."`,
      },
      {
        question: r`A text reads: "The bakery ran at a loss last year. That is, ______." Which ending keeps the promise that "That is" makes?`,
        options: [r`it lost more money than any shop in town`, r`it spent more money than it took in`, r`it laid off a third of its staff in June`, r`it had earned a profit the year before`],
        correctAnswer: 1,
        explanation: r`"That is" promises the same idea in plainer words, and spending more than it took in is what running at a loss means. Losing more than any shop in town goes beyond the first sentence, which would take "Indeed." The layoffs are a new fact, and the earlier profit is a contrast.`,
      },
    ],
  },
  [r`"Specifically" or "for instance": what is the difference?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Many everyday foods are made with the help of microbes. ______ yogurt is produced when bacteria turn the sugar in milk into acid.

Which choice completes the text with the most logical transition?`,
        options: [r`Specifically,`, r`In other words,`, r`For example,`, r`Consequently,`],
        correctAnswer: 2,
        explanation: r`Yogurt is one case out of the many foods the first sentence covers, so "For example" fits. "Specifically" would make yogurt the whole of what "many everyday foods" meant. The second sentence adds a new fact, so it is not a restatement, and the general claim does not cause yogurt to form.`,
      },
      {
        question: r`A text reads: "The recipe calls for an unusual flour. ______ it uses flour ground from roasted chestnuts." A student hesitates between "Specifically," and "For instance,". Which reasoning is sound?`,
        options: [r`"Specifically," since the sentence names the one flour that was meant`, r`"For instance," since the sentence names one flour out of several`, r`"Specifically," since the sentence adds a second point about flour`, r`"For instance," since the sentence restates the first in plain words`],
        correctAnswer: 0,
        explanation: r`"An unusual flour" is a vague phrase for a single thing, and the second sentence says exactly which flour, so "Specifically" fits. "For instance" would need several unusual flours with chestnut as one of them. A second, separate point would take "moreover," and a restatement would take "in other words."`,
      },
    ],
  },
  [r`"Admittedly" (or "granted") versus "still" (or "nevertheless"): where does the weakness sit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The city's oldest subway line is slow, and its stations flood in heavy rain. ______ it carries more riders each day than any other line, and few of them would give it up.

Which choice completes the text with the most logical transition?`,
        options: [r`Still,`, r`Granted,`, r`Likewise,`, r`Thus,`],
        correctAnswer: 0,
        explanation: r`The weaknesses come before the blank and the writer then holds firm about the line's value, so "Still" fits. "Granted" points the other way: it introduces a weakness, and the sentence after the blank is a strength. There is no parallel subject, and flooding does not cause high ridership.`,
      },
      {
        question: r`A text reads: "The hybrid wheat yields a third more grain per acre. Granted, ______." Which ending keeps the promise that "Granted" makes?`,
        options: [r`it also resists the rust fungus better than they do`, r`farmers across the region have begun planting it`, r`it needs far more water than older varieties do`, r`it yields more grain than any older variety does`],
        correctAnswer: 2,
        explanation: r`"Granted" promises a point against what was just said, and needing far more water is a weakness of the wheat. Resisting rust is a second strength, which would take "moreover." Farmers planting it is a result of the high yield, and the ending about yielding more than any older variety only repeats the first sentence's point.`,
      },
    ],
  },
  [r`"Subsequently" or "consequently": what does each one claim?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The cave's entrance is sealed by a rockfall for most of the year. ______ its wall paintings have been seen by very few people.

Which choice completes the text with the most logical transition?`,
        options: [r`Subsequently,`, r`Consequently,`, r`Nevertheless,`, r`For example,`],
        correctAnswer: 1,
        explanation: r`The sealed entrance is the reason so few people have seen the paintings, so the cause word "Consequently" fits. "Subsequently" needs a later event, and the second sentence describes a standing situation, not something that happened afterward. Nothing is overcome, and the paintings are not a case of a rockfall.`,
      },
      {
        question: r`A text reads: "The dam was finished in 1936. Subsequently, a visitor center was built beside it." What does the transition tell the reader about the visitor center?`,
        options: [r`It was built as a result of the dam.`, r`It was built during the same years.`, r`It is one example of the dam's uses.`, r`It was built later; no cause is claimed.`],
        correctAnswer: 3,
        explanation: r`"Subsequently" means later in time and says nothing about cause. A claim that the dam led to the center would take "Consequently." Building in the same period would take "Meanwhile," and an example would take "For instance."`,
      },
    ],
  },
  [r`Less common transitions: what do "after all", "sure enough" and "if so" each promise?`]: {
    kind: 'concept',
    more: [
      {
        question: r`It is no surprise that the young pianist plays with such ease. ______ she has practiced four hours a day since the age of six.

Which choice completes the text with the most logical transition?`,
        options: [r`If so,`, r`After all,`, r`Sure enough,`, r`Instead,`],
        correctAnswer: 1,
        explanation: r`The second sentence gives the reason the first statement is fair: years of practice explain the ease. That is the promise of "After all." "If so" would treat her ease as an open question, "Sure enough" needs a prediction that came true, and nothing is denied for "Instead."`,
      },
      {
        question: r`Some astronomers suspect that the faint object is a planet and not a dim star. ______ it would be the smallest planet yet found outside the solar system.

Which choice completes the text with the most logical transition?`,
        options: [r`If so,`, r`After all,`, r`Sure enough,`, r`Even so,`],
        correctAnswer: 0,
        explanation: r`The first sentence is a suggestion, and the second says what would follow if it is right ("it would be"), so "If so" fits. "After all" would make the second sentence a reason for the suspicion. "Sure enough" reports a prediction that has come true, which "would be" rules out, and nothing is overcome for "Even so."`,
      },
    ],
  },
}
