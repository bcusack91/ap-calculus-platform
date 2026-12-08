import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-transitions-organization-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A writer grants a point ("it is true that the bridge is old") and the next sentence says the main claim holds anyway. Which transitions fit the blank, and which one is planted?`]: {
    question: r`The new ferry is slower than the boat it replaced, and commuters who complain about the longer crossing have a fair point. ______ ridership has risen every month since the ferry entered service, largely because it runs twice as often.

Which choice completes the text with the most logical transition?`,
    options: [r`Consequently,`, r`Nevertheless,`, r`Similarly,`, r`In other words,`],
    correctAnswer: 1,
    explanation: r`The writer grants the complaint (the crossing really is longer) and then says the main claim, rising ridership, holds anyway: "Nevertheless." "Consequently" is the planted answer, the arrow reversed, since a slower crossing does not cause more riders. "Similarly" needs a parallel case and "In other words" needs a restatement, but the ridership figure is new.`,
  },
  [r`Sentence 1 praises a plan. Sentence 2 turns sour ("the planners had not considered parking"). Sentence 3 reports the trouble that followed. Why is Nevertheless wrong in the blank before sentence 3?`]: {
    question: r`The city's new bike lanes won praise for their bright paint and gentle curves. The designers, however, had not planned for snow removal. ______ the lanes disappeared under plowed drifts for most of January, and cyclists went back to riding in traffic.

Which choice completes the text with the most logical transition?`,
    options: [r`Even so,`, r`Instead,`, r`Consequently,`, r`Similarly,`],
    correctAnswer: 2,
    explanation: r`The second sentence names an oversight and the third reports the trouble it caused, so a result word fits: "Consequently." "Even so" is drawn by the turn at "however," but that turn lies between the first two sentences; the second and third agree. "Instead" needs a denial to replace, and "Similarly" needs a parallel case.`,
  },
  [r`Two facts are given (same seed and same watering, but unequal growth). The last sentence says the gap "seems to reflect" the one thing left. Which transition, and which trap?`]: {
    question: r`Two sections of the same course used the same textbook and sat the same final exam. The section that met at 8 a.m. averaged twelve points lower than the section that met at noon. ______ the gap seems to reflect the hour of the class rather than the material or the test.

Which choice completes the text with the most logical transition?`,
    options: [r`However,`, r`In particular,`, r`Likewise,`, r`Thus,`],
    correctAnswer: 3,
    explanation: r`With textbook and exam held equal, the writer infers that the hour explains the gap, and "seems to reflect" marks that inference: "Thus." "However" carries the contrast between the first two sentences into the blank, but the last sentence explains the gap and does not oppose it. "In particular" would narrow the previous claim, and "Likewise" would need a second, parallel finding.`,
  },
  [r`The last sentence adds no new fact. It says what the two sentences before it amount to ("the patch hides the crack rather than repairing it"). Which transition, and what is the test?`]: {
    question: r`The new sea wall keeps waves off the coast road during ordinary storms, and it has held through every winter since it was built. It does nothing to slow the rise of the sea itself. ______ the wall protects the road for now but offers no lasting answer to rising water.

Which choice completes the text with the most logical transition?`,
    options: [r`That is,`, r`In addition,`, r`For instance,`, r`Meanwhile,`],
    correctAnswer: 0,
    explanation: r`"Protects the road for now" repeats the first sentence and "no lasting answer to rising water" repeats the second, so the last sentence adds no fact: "That is." "In addition" is the trap, promising a further point when there is none. "For instance" would need one case of a general claim, and "Meanwhile" would place two separate events side by side in time.`,
  },
  [r`Indeed, In fact, or Sure enough: how do you pick within this family?`]: {
    question: r`Before the season began, the coach predicted that the team's young goalkeeper would be the league's best by spring. ______ by April she had allowed fewer goals than any other keeper in the league.

Which choice completes the text with the most logical transition?`,
    options: [r`Likewise,`, r`In fact,`, r`Sure enough,`, r`Nevertheless,`],
    correctAnswer: 2,
    explanation: r`The first sentence is a prediction and the second reports its fulfilment, which is the job of "Sure enough." "Likewise" needs a second, parallel case, and "In fact" needs a supposition that the reality overturns, but here the reality matches the prediction. "Nevertheless" would mean the record came despite the prediction.`,
  },
  [r`"Several of the valley's bridges are older than the roads that cross them. ______ the stone bridge at Carrow stood for two centuries before its road was paved." Why For example, and not In other words or That is?`]: {
    question: r`Several of the region's lighthouses were designed by engineers who had never seen the sea. ______ the tower at Gray Point was planned by a canal engineer from an inland town who first saw the coast on the day construction began.

Which choice completes the text with the most logical transition?`,
    options: [r`For example,`, r`That is,`, r`In other words,`, r`However,`],
    correctAnswer: 0,
    explanation: r`The first sentence makes a general claim and the second gives one named case of it: "For example." "That is" and "In other words" mark a restatement, but one tower is a single instance of the claim, not the whole claim. "However" would set the canal engineer against the claim, when he illustrates it.`,
  },
  [r`The sentence before the blank reports a fact (the trail was crowded on opening day). The sentence with the blank reports a stronger fact in the same direction (within a month the park had to issue timed permits). Which transition, and which traps?`]: {
    question: r`The library's new seed-lending shelf was emptied within an hour of opening day. ______ by the end of the first week, more than a thousand packets had gone home with local gardeners.

Which choice completes the text with the most logical transition?`,
    options: [r`Still,`, r`Meanwhile,`, r`Instead,`, r`Indeed,`],
    correctAnswer: 3,
    explanation: r`The second sentence pushes the first sentence's point further in the same direction, from one emptied shelf to a thousand packets in a week: "Indeed." "Still" signals contrast, which dies when both facts point the same way. "Meanwhile" reduces the stronger fact to something happening at the same time, and "Instead" needs something replaced.`,
  },
  [r`The sentence before the blank is a supposition: "Finding the lost map might seem hopeless." The next sentence reports that a copy turned up. Which transition, and which trap?`]: {
    question: r`Because the village left no written records, historians long assumed that the date of its founding could never be known. ______ charcoal from its oldest hearth has since been radiocarbon dated to within a few decades.

Which choice completes the text with the most logical transition?`,
    options: [r`Therefore,`, r`In fact,`, r`For example,`, r`Likewise,`],
    correctAnswer: 1,
    explanation: r`The first sentence reports an assumption and the second gives the reality that overturns it: "In fact." "Therefore" keeps the historians' reasoning running, but a dated hearth is the opposite of what that reasoning predicted. "For example" would make the dating a case of the date being unknowable, and "Likewise" would need a second assumption of the same kind.`,
  },
  [r`"The gardener suspected that the soil was too acidic. ______ the roses recovered once lime was dug in." Which transition, and why does Even so fail?`]: {
    question: r`The beekeeper suspected that a nearby field of buckwheat was the source of the hive's unusually dark honey. ______ when the field was replanted with clover, the next harvest came out pale gold.

Which choice completes the text with the most logical transition?`,
    options: [r`Even so,`, r`Rather,`, r`Sure enough,`, r`By contrast,`],
    correctAnswer: 2,
    explanation: r`The first sentence states a suspicion and the second reports the test that confirms it: "Sure enough." "Even so" would mean the pale honey appeared despite the suspicion, but nothing ran against the guess. "Rather" needs a denial to replace, and "By contrast" would set two parallel things side by side when the second sentence is the outcome of the first.`,
  },
  [r`Two sentences have the same build (method, speed, effect) but report different effects, and an earlier sentence says the two things differ. Likewise or By contrast?`]: {
    question: r`The two bakeries on Elm Street sell about the same number of loaves each day, but they handle unsold bread in different ways. The corner bakery sells its leftover loaves at half price the next morning. ______ the bakery by the park gives its leftovers to a shelter each evening.

Which choice completes the text with the most logical transition?`,
    options: [r`By contrast,`, r`Likewise,`, r`As a result,`, r`For instance,`],
    correctAnswer: 0,
    explanation: r`The first sentence says the point is the difference, and the next two give one bakery's practice and then the other's: "By contrast." "Likewise" is the trap, drawn by the matching build of the two sentences (a bakery, its leftovers, what it does). "As a result" would make one bakery's practice cause the other's, and "For instance" would make the park bakery a case of the corner bakery's habit.`,
  },
  [r`The sentences open on dates ("In 1960...", "By the 1980s..."), or they list one failed attempt after another. What goes in the blank before the last sentence, and which trap waits there?`]: {
    question: r`In 1975 the town's only bookshop closed, and for three decades residents drove forty minutes to buy a book. A cooperative opened a small shop in a former bank building in 2006. ______ the town supports three bookshops and an annual book fair.

Which choice completes the text with the most logical transition?`,
    options: [r`Nevertheless,`, r`For instance,`, r`Instead,`, r`Today,`],
    correctAnswer: 3,
    explanation: r`The first two sentences open on dates, so the passage runs on time and the blank is its last stop, the present: "Today." "Nevertheless" is the trap, because a town with no bookshop and a town with three do contrast, but they sit in the first and last sentences; the blank joins the last sentence to the opening of the cooperative, which helped and did not hinder. "For instance" and "Instead" need a case or a replacement, and the passage offers neither.`,
  },
  [r`The sentence before the blank is a denial: "The delay was not an oversight." What does the sentence with the blank almost always do, and which transition marks it?`]: {
    question: r`The museum's decision to close on Mondays was not a cost-cutting measure. ______ the staff use that day to rotate the most fragile textiles out of the light.

Which choice completes the text with the most logical transition?`,
    options: [r`Even so,`, r`Rather,`, r`Consequently,`, r`Likewise,`],
    correctAnswer: 1,
    explanation: r`The first sentence rejects one explanation and the second supplies the true one in its place: "Rather." "Even so" treats the denial as an obstacle, and nothing is overcome. "Consequently" would make the textile rotation a result of the closing not being a cost cut, and "Likewise" would need a parallel case.`,
  },
  [r`"An expensive tool is not always a better one. ______ a costly chisel with a dull edge cuts worse than a cheap sharp one." Which transition, and what is the last sentence doing?`]: {
    question: r`A popular hiking trail is not necessarily an easy one. ______ the busiest route in the park climbs nearly a thousand meters in its first three miles.

Which choice completes the text with the most logical transition?`,
    options: [r`Moreover,`, r`By contrast,`, r`After all,`, r`Otherwise,`],
    correctAnswer: 2,
    explanation: r`The second sentence gives evidence for the claim just made, a busy trail that is steep, so it is a reason to accept the claim: "After all." "Moreover" would promise a separate further point rather than backing up the first. "By contrast" fails because the evidence agrees with the claim, and "Otherwise" introduces what happens if a condition does not hold.`,
  },
  [r`There is a "not" in the sentence just before the blank. Does that settle the answer as Rather?`]: {
    question: r`Not every desert plant stores water in thick, fleshy leaves. ______ the creosote bush survives long droughts with small, waxy leaves that hold very little water at all.

Which choice completes the text with the most logical transition?`,
    options: [r`For example,`, r`Rather,`, r`Nevertheless,`, r`As a result,`],
    correctAnswer: 0,
    explanation: r`The first sentence makes a general claim (some desert plants do not store water in fleshy leaves) and the second names one plant that shows it: "For example." "Rather" is the trap set by the "not," but the second sentence does not say what is true in place of the denied claim; it gives a case of it. "Nevertheless" and "As a result" fail because the creosote bush neither defies nor follows from the claim.`,
  },
  [r`"The shop calls its bread 'baked on site.' The loaves arrive frozen and are only reheated. ______ the claim is a stretch." Which transition, and what does it mark?`]: {
    question: r`The rental listing describes the cabin as "steps from the beach." The only path to the sand is a twenty-minute walk down a steep hill. ______ the phrase is wishful thinking.

Which choice completes the text with the most logical transition?`,
    options: [r`Even so,`, r`Similarly,`, r`For instance,`, r`At best,`],
    correctAnswer: 3,
    explanation: r`Damaging evidence (a twenty-minute walk) is followed by the kindest verdict that evidence still allows, a ceiling on the claim: "At best." "Even so" tempts a reader who senses conflict, but the verdict follows from the evidence and does not hold in spite of it. "Similarly" needs a parallel case, and "For instance" would make the verdict one example of the walk.`,
  },
  [r`Sentence 1 gives the usual method. Sentence 2 names a condition under which it fails ("in heavy rain the sensors cannot read the plates"). The last sentence gives the fallback. Which transition, and which trap?`]: {
    question: r`Bird counters normally identify each species by its song. In thick fog, however, many birds stop singing altogether. ______ counters rely on brief sightings and the sound of wingbeats, which yield far less complete tallies.

Which choice completes the text with the most logical transition?`,
    options: [r`Furthermore,`, r`In such cases,`, r`By contrast,`, r`For example,`],
    correctAnswer: 1,
    explanation: r`The second sentence names a condition under which the usual method fails, and the last sentence gives the fallback used only under that condition: "In such cases." "Furthermore" is the trap, presenting the fallback as one more routine step. "By contrast" stages the methods as rivals and loses the trigger, and "For example" would make the fallback a case of birds falling silent.`,
  },
  [r`A company's report gives a flattering figure. The next sentence opens with the blank and cites "the same report" for a detail that weakens the figure. Moreover or However?`]: {
    question: r`The gym's brochure boasts that its members visit an average of four times a week. ______ the same brochure notes in small print that the average counts only members who came in at least once that month.

Which choice completes the text with the most logical transition?`,
    options: [r`Moreover,`, r`Thus,`, r`However,`, r`Similarly,`],
    correctAnswer: 2,
    explanation: r`The detail cuts against the boast, since leaving out members who never come inflates the average, so the transition must turn: "However." "Moreover" is the skim trap, because "the same brochure" makes the detail look like one more fact on the gym's side. "Thus" would make the fine print a result of the boast, and "Similarly" would need a parallel claim.`,
  },
  [r`The sentence before the blank offers a possibility ("a new study suggests..."). The sentence with the blank says what "may" follow from it. Which transition, and which trap?`]: {
    question: r`Historians have long read the merchant's diary as a day-by-day record of his travels. A recent study of its paper and ink suggests that he wrote most of it years later, after he had retired. ______ the diary may tell us more about how he wished to be remembered than about where he actually went.

Which choice completes the text with the most logical transition?`,
    options: [r`If so,`, r`Even so,`, r`Likewise,`, r`Instead,`],
    correctAnswer: 0,
    explanation: r`The second sentence offers a possibility ("suggests") and the last says what may follow if it is right ("may tell us"): "If so." "Even so" is the trap, because the last sentence disagrees with the historians in the first sentence, but the blank joins it to the study, which it builds on. "Likewise" needs a parallel case and "Instead" needs a denial to replace.`,
  },
  [r`"The used van is cheap to buy and costly to keep running. ______ it is no bargain." Which transition marks a hedged verdict after evidence on two sides?`]: {
    question: r`The new laptop's battery lasts a full twelve hours, but its keyboard is cramped and its screen is dim. ______ it is a poor choice for anyone who writes for hours at a desk.

Which choice completes the text with the most logical transition?`,
    options: [r`If so,`, r`In addition,`, r`For instance,`, r`On balance,`],
    correctAnswer: 3,
    explanation: r`The first sentence gives a point for the laptop and two against it, and the second delivers an overall verdict after weighing them: "On balance." "If so" needs a possibility to build on, and the first sentence states facts. "In addition" would add one more fact rather than a verdict, and "For instance" would make the verdict a case of the battery life.`,
  },
  [r`Two of the four options mean the same thing, such as Likewise and Similarly, or Furthermore and Moreover. What does that tell you?`]: {
    question: r`Rain gardens slow storm runoff by letting water soak gradually into the ground. ______ in dense clay, where water barely soaks in at all, a rain garden can stay flooded for days after a storm.

Which choice completes the text with the most logical transition?`,
    options: [r`Moreover,`, r`However,`, r`Furthermore,`, r`Thus,`],
    correctAnswer: 1,
    explanation: r`Flooding in clay is a limit on the benefit in the first sentence, so the transition must turn: "However." "Moreover" and "Furthermore" mean the same thing, so if one fit, the other would too; both are out. "Thus" would make the flooding a result of rain gardens working well.`,
  },
}
