import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-transitions-organization-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A writer grants a point ("it is true that the bridge is old") and the next sentence says the main claim holds anyway. Which transitions fit the blank, and which one is planted?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The bakery's prices are higher than those of the chain store across town, as its owners freely admit. ______ customers line up outside its door every Saturday morning.

Which choice completes the text with the most logical transition?`,
        options: [r`Still,`, r`Hence,`, r`Likewise,`, r`For example,`],
        correctAnswer: 0,
        explanation: r`The owners grant that prices are high, and the line forms anyway: a concession, which is "Still." "Hence" reverses the arrow by claiming the high prices cause the line. "Likewise" needs a parallel case and "For example" needs one case of a general claim, and the line of customers is neither.`,
      },
      {
        question: r`A student fills the blank in this text with "Consequently": "Admittedly, the trail is muddy for most of the spring. ______ it remains the most popular route in the park."

What is wrong with that choice?`,
        options: [r`It treats the mud as one example of popularity.`, r`It repeats the first sentence in other words.`, r`It claims the mud is what makes the trail popular.`, r`It sets the trail beside a rival trail nearby.`],
        correctAnswer: 2,
        explanation: r`"Admittedly" grants a drawback, and the second sentence says the trail is popular in spite of it, so the right word is a concession such as "Even so." "Consequently" reverses that arrow by making the mud the cause of the popularity. The other descriptions do not fit what "Consequently" does: it marks a result, not an example, a restatement, or a comparison.`,
      },
    ],
  },
  [r`Sentence 1 praises a plan. Sentence 2 turns sour ("the planners had not considered parking"). Sentence 3 reports the trouble that followed. Why is Nevertheless wrong in the blank before sentence 3?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The orchard's new apple variety was bred for its crisp texture and long shelf life. Its blossoms, however, open two weeks earlier than those of older trees. ______ a single late frost in April destroyed nearly the whole crop.

Which choice completes the text with the most logical transition?`,
        options: [r`Nevertheless,`, r`As a result,`, r`Likewise,`, r`For instance,`],
        correctAnswer: 1,
        explanation: r`The second sentence names a weakness (early blossoms) and the third reports the damage it led to, so the link is cause and effect: "As a result." "Nevertheless" is drawn by the turn at "however," but that turn lies between the first two sentences, and the second and third agree. "Likewise" needs a parallel case, and "For instance" would make the frost an example of early blooming.`,
      },
      {
        question: r`"(1) The stadium's roof was designed to open or close in under five minutes. (2) Its motors, though, were never tested in freezing weather. (3) ______ on the first cold night of the season, the roof stuck halfway open."

Before choosing a transition for sentence 3, how should a student describe its link to sentence 2?`,
        options: [r`Sentence 3 is a surprise that cuts against sentence 2.`, r`Sentence 3 restates the praise given in sentence 1.`, r`Sentence 3 is an example of sentence 1's design goal.`, r`Sentence 3 is the trouble that the gap in sentence 2 led to.`],
        correctAnswer: 3,
        explanation: r`The blank joins sentence 3 to sentence 2, and the untested motors explain why the roof stuck, so the link is a result. The turn ("though") lies between sentences 1 and 2 and has already been spent, which is why reading sentence 3 as a surprise is the trap. Sentence 3 neither repeats the praise in sentence 1 nor illustrates the design goal; it reports a failure.`,
      },
    ],
  },
  [r`Two facts are given (same seed and same watering, but unequal growth). The last sentence says the gap "seems to reflect" the one thing left. Which transition, and which trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two batches of bread dough were mixed from one recipe and baked in the same oven. The batch left to rise in the warm kitchen doubled in size, while the batch in the cold pantry barely grew. ______ the difference seems to come from temperature rather than from the ingredients or the baking.

Which choice completes the text with the most logical transition?`,
        options: [r`On the other hand,`, r`For example,`, r`Therefore,`, r`Likewise,`],
        correctAnswer: 2,
        explanation: r`With recipe and oven held equal, the writer infers that temperature explains the difference, and "seems to come from" marks that inference: "Therefore." "On the other hand" carries the contrast inside the second sentence into the blank, but the last sentence explains the difference and does not oppose it. "For example" needs one case of a general claim, and "Likewise" needs a second, parallel finding.`,
      },
      {
        question: r`"Two groups of mice ate the same food in the same amounts. One group had running wheels in its cages and the other did not. ______ the gap in body weight between the groups seems to reflect exercise."

A student picks "However" because the second sentence contrasts the two groups. What is the error?`,
        options: [r`The last sentence explains the gap rather than opposing it.`, r`The last sentence is a single example of the first claim.`, r`The last sentence adds a separate new fact about the mice.`, r`The last sentence restates the second sentence exactly.`],
        correctAnswer: 0,
        explanation: r`The contrast between the groups is inside the second sentence; the last sentence infers what that difference explains, so a conclusion word such as "Thus" fits. "However" would need the last sentence to cut against the one before it, and it does not. The last sentence is not an example, adds no new fact about the mice, and goes beyond a restatement by naming a cause.`,
      },
    ],
  },
  [r`The last sentence adds no new fact. It says what the two sentences before it amount to ("the patch hides the crack rather than repairing it"). Which transition, and what is the test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum's new app lists every painting in the building and gives each one a paragraph of background. It offers no map and no way to search by room. ______ the app tells visitors about the paintings but not how to find them.

Which choice completes the text with the most logical transition?`,
        options: [r`In addition,`, r`For instance,`, r`Similarly,`, r`In other words,`],
        correctAnswer: 3,
        explanation: r`"Tells visitors about the paintings" repeats the first sentence and "not how to find them" repeats the second, so the last sentence adds no fact: "In other words." "In addition" promises a further point, and there is none. "For instance" would need one case of a general claim, and "Similarly" would need a second, parallel app.`,
      },
      {
        question: r`"The bridge's new lights use a tenth of the power of the old bulbs. They cost four times as much to install. In other words, ______"

Which choice most logically completes the text?`,
        options: [r`the city will replace its street lamps next.`, r`the lights save power but cost more to put in.`, r`the old bulbs often burned out after a year.`, r`the lights will pay for themselves in a decade.`],
        correctAnswer: 1,
        explanation: r`"In other words" promises a restatement, and only "save power but cost more to put in" says what the two sentences already said, adding nothing. The street lamps and the old bulbs' lifespan are new facts. "Pay for themselves in a decade" goes beyond the facts to a conclusion the text never supports.`,
      },
    ],
  },
  [r`Indeed, In fact, or Sure enough: how do you pick within this family?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Visitors often assume that the tiny island off the coast is uninhabited. ______ about forty families live there all year, most of them in a single harbor village.

Which choice completes the text with the most logical transition?`,
        options: [r`Indeed,`, r`In fact,`, r`Sure enough,`, r`Therefore,`],
        correctAnswer: 1,
        explanation: r`The first sentence is a supposition and the second gives the reality that overturns it: "In fact." "Indeed" would push the assumption further, and "Sure enough" would confirm it, but forty families contradict it. "Therefore" keeps the visitors' reasoning running when the second sentence corrects it.`,
      },
      {
        question: r`The new bridge across the bay was finished a full year ahead of schedule. ______ it came in so far under budget that the leftover funds paid for a park at its northern end.

Which choice completes the text with the most logical transition?`,
        options: [r`Sure enough,`, r`Instead,`, r`Even so,`, r`Indeed,`],
        correctAnswer: 3,
        explanation: r`The first sentence states a fact and the second gives a stronger fact in the same direction (early, and also far under budget): "Indeed." "Sure enough" needs a prediction to confirm, and no one predicted anything. "Instead" needs a denial to replace, and "Even so" needs an obstacle the outcome survives.`,
      },
    ],
  },
  [r`"Several of the valley's bridges are older than the roads that cross them. ______ the stone bridge at Carrow stood for two centuries before its road was paved." Why For example, and not In other words or That is?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Some of the country's best-known novels first appeared in cheap weekly magazines. ______ the story of the orphaned sailor that every student now reads was printed in forty weekly installments before it was ever bound as a book.

Which choice completes the text with the most logical transition?`,
        options: [r`For instance,`, r`That is,`, r`In other words,`, r`In contrast,`],
        correctAnswer: 0,
        explanation: r`The first sentence makes a general claim and the second gives one named case of it: "For instance." "That is" and "In other words" mark a restatement, but one novel is a single case, not the whole claim. "In contrast" would set the novel against the claim, when it illustrates it.`,
      },
      {
        question: r`"Many of the city's parks were once private estates. That is, ______"

Which choice most logically completes the text?`,
        options: [r`Linden Park was a brewer's garden until the 1920s.`, r`the city also built three new parks by the river.`, r`much of its public green space began as family land.`, r`the estates were sold when land taxes rose sharply.`],
        correctAnswer: 2,
        explanation: r`"That is" marks a restatement, so the sentence must say the same thing in other words, which only "much of its public green space began as family land" does. Linden Park is one named case, which would need "For example." The new riverside parks add a separate point, and the land taxes give a cause the text never mentions.`,
      },
    ],
  },
  [r`The sentence before the blank reports a fact (the trail was crowded on opening day). The sentence with the blank reports a stronger fact in the same direction (within a month the park had to issue timed permits). Which transition, and which traps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"The new bakery sold out of bread on its first morning. ______ by noon on its second day, it had taken orders for the entire following week."

A student fills the blank with "Meanwhile." Why is that choice wrong?`,
        options: [r`It signals a contrast between two facts.`, r`It makes the orders a cause of the sell-out.`, r`It restates the first sentence in new words.`, r`It turns a stronger fact into a mere side event.`],
        correctAnswer: 3,
        explanation: r`The second sentence pushes the first further in the same direction, which calls for "Indeed." "Meanwhile" only says two things happened at the same time, which drops the escalation. It does not mark contrast, cause, or restatement, so the other descriptions misstate what the word does.`,
      },
      {
        question: r`"The river rose two meters overnight. Indeed, ______"

Which choice most logically completes the text?`,
        options: [r`by morning it had spilled over the levee into town.`, r`the levee held, and not one street was flooded.`, r`upstream, farmers went on harvesting their wheat.`, r`the forecast had called for only a light rain.`],
        correctAnswer: 0,
        explanation: r`"Indeed" brings in a stronger fact in the same direction, and spilling over the levee goes further than rising two meters. The levee holding runs against the rise and would need a contrast word. The farmers' harvest is a side event ("Meanwhile"), and the light-rain forecast is a supposition that the rise overturned.`,
      },
    ],
  },
  [r`The sentence before the blank is a supposition: "Finding the lost map might seem hopeless." The next sentence reports that a copy turned up. Which transition, and which trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"Growing crops on the rocky island might seem impossible. ______ islanders raise potatoes and barley in walled plots filled with seaweed and sand."

A student fills the blank with "As a result." What has gone wrong?`,
        options: [r`It treats the farming as an example of rocky soil.`, r`It makes the farming a stronger form of the doubt.`, r`It keeps the doubt's reasoning running past the fact.`, r`It places the farming beside an unrelated island.`],
        correctAnswer: 2,
        explanation: r`"Might seem impossible" is a supposition, and the second sentence reports the reality that overturns it, which calls for "In fact." "As a result" continues the supposition's logic as if the doubt produced the farming. The farming is not an example of rocky soil, it does not strengthen the doubt, and no second island is compared.`,
      },
      {
        question: r`Early naturalists believed that eels grew out of river mud, since no one had ever found an eel egg. ______ eels hatch from eggs laid far out in the ocean and drift for months before reaching the coast.

Which choice completes the text with the most logical transition?`,
        options: [r`Therefore,`, r`In reality,`, r`Likewise,`, r`For example,`],
        correctAnswer: 1,
        explanation: r`The first sentence reports a belief and the second gives the reality that corrects it: "In reality." "Therefore" continues the naturalists' reasoning, but eggs in the ocean are the opposite of what they believed. "Likewise" needs a parallel case, and "For example" would make ocean eggs a case of eels growing from mud.`,
      },
    ],
  },
  [r`"The gardener suspected that the soil was too acidic. ______ the roses recovered once lime was dug in." Which transition, and why does Even so fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"______ Sure enough, the bus arrived twenty minutes late."

Which choice most logically completes the text?`,
        options: [r`Mara expected the snow to slow the morning traffic.`, r`Mara had checked the schedule and found no delays.`, r`Mara takes the same bus to work every weekday.`, r`Mara's brother usually drives her to the station.`],
        correctAnswer: 0,
        explanation: r`"Sure enough" confirms a prediction or suspicion, and only Mara expecting the snow to slow traffic gives one. A schedule showing no delays would make the late bus a surprise, which needs a contrast word. Her daily habit and her brother's driving predict nothing about this bus.`,
      },
      {
        question: r`Engineers warned for years that the old dam's spillway could not handle a once-in-a-century flood. ______ when the record storm arrived, water poured over the crest and into the valley below.

Which choice completes the text with the most logical transition?`,
        options: [r`Even so,`, r`Instead,`, r`Similarly,`, r`As expected,`],
        correctAnswer: 3,
        explanation: r`The first sentence is a warning, a kind of prediction, and the second reports that it came true: "As expected." "Even so" would mean the water poured over despite the warning, but nothing ran against it. "Instead" needs a denial to replace, and "Similarly" needs a second, parallel case.`,
      },
    ],
  },
  [r`Two sentences have the same build (method, speed, effect) but report different effects, and an earlier sentence says the two things differ. Likewise or By contrast?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"Two kinds of songbird cross the desert each autumn, but on opposite schedules. Swallows fly by day, catching insects in the air as they go. ______ warblers fly only at night and rest in shrubs through the heat of the day."

A student picks "Likewise" because both sentences describe how a bird crosses the desert. Why is that wrong?`,
        options: [r`Warblers cross the desert because swallows go first.`, r`The text says the point is the difference in schedule.`, r`The warbler sentence is an example of swallow habits.`, r`The warbler sentence restates the swallow sentence.`],
        correctAnswer: 1,
        explanation: r`The first sentence announces opposite schedules, so the two matching sentences set up a comparison and the blank needs "By contrast." "Likewise" is drawn by the matching build, but the point at issue is the difference. Nothing says one bird causes the other's habits, and the warbler sentence is neither an example nor a restatement of the swallow sentence.`,
      },
      {
        question: r`The two phone plans cost the same each month, but they reward different habits. The first plan includes unlimited calls and only a small data allowance. ______ the second offers unlimited data but charges for every minute of calling.

Which choice completes the text with the most logical transition?`,
        options: [r`In the same way,`, r`As a consequence,`, r`On the other hand,`, r`For instance,`],
        correctAnswer: 2,
        explanation: r`The first sentence says the plans reward different habits, and the next two describe each plan in turn, so the second plan is set against the first: "On the other hand." "In the same way" is the trap drawn by the matching build of the two sentences. "As a consequence" would make one plan cause the other, and "For instance" would make the second plan a case of the first.`,
      },
    ],
  },
}
