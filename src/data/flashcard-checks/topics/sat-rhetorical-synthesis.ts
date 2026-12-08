import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-rhetorical-synthesis`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`In a Rhetorical Synthesis question, all four choices are usually accurate. What decides the answer?`]: {
    question: r`A student has taken the following notes:
- The okapi lives in the rainforests of central Africa.
- It is the closest living relative of the giraffe.
- Its striped legs help it hide among forest shadows.

The student wants to explain how the okapi avoids being seen. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`The okapi lives in the rainforests of central Africa.`, r`The okapi is the closest living relative of the giraffe.`, r`The okapi's striped legs help it hide among forest shadows.`, r`The okapi, a relative of the giraffe, lives in rainforests.`],
    correctAnswer: 2,
    explanation: r`The goal asks how the okapi avoids being seen, and only the striped-legs sentence answers that. The other three are accurate, but they say where the okapi lives or what it is related to, which is a different job.`,
  },
  [r`The goal says "introduce X to an audience unfamiliar with X". What must the sentence do?`]: {
    question: r`A student has taken the following notes:
- Hedy Lamarr (1914 to 2000) was a film actress and an inventor.
- In 1942, she patented a way to keep radio signals from being jammed.
- The patent earned her no money.

The student wants to introduce Lamarr to an audience unfamiliar with her. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Hedy Lamarr, a film actress and inventor, patented a radio-signal system in 1942.`, r`In 1942, Lamarr patented a way to keep radio signals from being jammed by others.`, r`Lamarr's 1942 patent on radio signals never earned her any money in her lifetime.`, r`Lamarr, who died in 2000, earned no money from the patent she received in 1942.`],
    correctAnswer: 0,
    explanation: r`An unfamiliar reader needs to be told who Lamarr was, and only the sentence that calls her a film actress and inventor does that. The other three name her and go straight to the patent or the money, as if the reader already knew her.`,
  },
  [r`Notes about a study: what is the difference between the aim, the method and the finding?`]: {
    question: r`A student has taken the following notes:
- Luis Ortega's team asked whether traffic noise changes how robins sing.
- They recorded robins in 12 parks and beside 12 busy roads.
- Roadside robins sang at a higher pitch.

The student wants to describe the study's method. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Ortega's team found that robins beside roads sang at a higher pitch.`, r`Ortega's team asked whether traffic noise changes how robins sing.`, r`Ortega's team learned that road noise goes with higher-pitched song.`, r`Ortega's team recorded robins in 12 parks and beside 12 busy roads.`],
    correctAnswer: 3,
    explanation: r`The method is what the researchers did: they recorded robins in two kinds of places. The two higher-pitch sentences give the finding, and the "asked whether" sentence gives the aim.`,
  },
  [r`The goal names an audience "already familiar with X". Which choices fail?`]: {
    question: r`A student has taken the following notes:
- Sonar finds objects under water by timing the echoes of sound pulses.
- In 2022, a sonar survey located the wreck of the ship Endurance.
- The wreck lay 3,008 meters down.

The student wants to share a recent use of sonar with an audience already familiar with how sonar works. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Sonar, which times the echoes of sound pulses, can find objects under water.`, r`In 2022, a sonar survey located the wreck of the Endurance 3,008 meters down.`, r`Sonar finds underwater objects by sending sound pulses and timing the echoes.`, r`Sonar is a tool that locates wrecks and other objects lying deep under water.`],
    correctAnswer: 1,
    explanation: r`A familiar audience needs the recent use, and only the 2022 sentence gives it. The other three explain what sonar is or how it works, which this audience already knows.`,
  },
  [r`How many of the notes does the correct synthesis choice usually use, and what is a "note-stuffer"?`]: {
    question: r`A student has taken the following notes:
- The baobab tree grows in dry parts of Africa.
- Its trunk can store thousands of liters of water.
- Some baobabs are more than 1,000 years old.

The student wants to explain how the baobab survives the dry season. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`The baobab, which grows in dry parts of Africa, can live for more than 1,000 years.`, r`The baobab survives dry seasons by storing thousands of liters of water in its trunk.`, r`Some of the baobab trees growing in Africa today are more than 1,000 years old.`, r`The baobab is a tree that grows in the dry parts of the African continent.`],
    correctAnswer: 1,
    explanation: r`One note serves the goal: the trunk stores water. The sentence that joins where the baobab grows to how long it lives is a note-stuffer: two notes, neither about surviving the dry season. The remaining two each report a single off-goal note.`,
  },
  [r`The goal is to "explain why" (or how). Why does a choice that gives only the feature fail?`]: {
    question: r`A student has taken the following notes:
- Flamingos eat algae and tiny shrimp.
- These foods contain orange-red pigments.
- The pigments build up in the birds' feathers.

The student wants to explain why flamingos are pink. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Flamingos eat algae and tiny shrimp, foods that contain orange-red pigments.`, r`Flamingos are birds whose diet is made up of algae and of very tiny shrimp.`, r`Orange-red pigments are found both in algae and in certain tiny shrimp.`, r`Flamingos are pink because pigments from their food build up in their feathers.`],
    correctAnswer: 3,
    explanation: r`Only the "because" sentence joins the pigments to the feathers, which is the reason for the color. The sentence about pigments in the food stops halfway: it never says the pigments reach the feathers. The diet sentence is background, and the sentence that begins with the pigments is about the food alone.`,
  },
  [r`What must a sentence contain when the goal is to emphasize a trade-off or to give a balanced view?`]: {
    question: r`A student has taken the following notes:
- Raised garden beds warm up early in spring.
- They drain well after rain.
- They dry out fast and need frequent watering.

The student wants to emphasize a trade-off of raised beds. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Raised beds warm up early in spring but dry out fast and need frequent watering.`, r`Raised beds warm up early in spring, and they also drain well after heavy rain.`, r`Raised beds dry out fast, so gardeners who use them must water them frequently.`, r`Raised beds warm up earlier in spring than the ground around them tends to do.`],
    correctAnswer: 0,
    explanation: r`A trade-off needs a benefit and a cost: early warmth, "but," fast drying. The warm-and-drain sentence gives two benefits, so nothing is traded. The remaining two give one side each: the cost alone and the benefit alone.`,
  },
  [r`The goal names one angle: a limitation, a cost, or evidence that supports a claim. What trap do the notes always include?`]: {
    question: r`A student has taken the following notes:
- Drones can map a farm field in minutes.
- Their cameras spot dry patches that a farmer on foot would miss.
- Most can fly for only about 30 minutes per battery.

The student wants to emphasize a limitation of farm drones. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Farm drones can map an entire field in a matter of only a few minutes.`, r`Drone cameras can spot dry patches that a farmer on foot would miss.`, r`Most farm drones can fly for only about 30 minutes on a single battery.`, r`Farm drones map fields quickly and spot dry patches that people miss.`],
    correctAnswer: 2,
    explanation: r`A limitation is something the drones cannot do well, and the short battery life is the only one in the notes. The other three sentences are built from advantages, the opposite angle from the one the goal names.`,
  },
  [r`The goal is to emphasize a similarity (or a difference) between X and Y. What must the sentence contain?`]: {
    question: r`A student has taken the following notes:
- Male emperor penguins keep the egg warm on their feet through the winter.
- Male seahorses carry the eggs in a pouch until they hatch.

The student wants to emphasize a similarity between the two animals. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Male emperor penguins keep the egg warm on their feet through winter.`, r`Male seahorses carry their eggs in a pouch until the young hatch out.`, r`Penguins keep the egg on their feet, but seahorses use a pouch.`, r`In both emperor penguins and seahorses, the male cares for the eggs.`],
    correctAnswer: 3,
    explanation: r`A similarity needs both animals and a shared feature: in each, the male cares for the eggs. The feet-versus-pouch sentence names both animals but stresses how they differ. The other two describe one animal each.`,
  },
  [r`What are the three ways a comparison choice fails?`]: {
    question: r`A student has taken the following notes:
- Mount Everest is 8,849 meters high and was first climbed in 1953.
- K2 is 8,611 meters high and was first climbed in 1954.

The student wants to emphasize a difference in height between the two mountains. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Everest was first climbed in 1953, while K2 was first climbed in 1954.`, r`Everest stands 8,849 meters high, while K2 stands 8,611 meters high.`, r`Everest, first climbed in 1953, stands 8,849 meters above sea level.`, r`Both Everest and K2 stand more than 8,600 meters above sea level.`],
    correctAnswer: 1,
    explanation: r`The goal names height and needs both mountains with different figures. The first-climbed sentence is a real difference but on the wrong feature. The sentence with Everest alone is one-sided, and the "both stand more than 8,600 meters" sentence is a similarity.`,
  },
  [r`The goal is to emphasize a change over time, or that a result exceeded a plan. What does the sentence need?`]: {
    question: r`A student has taken the following notes:
- In 1900, about 100,000 tigers lived in the wild.
- By 2010, about 3,200 remained.
- Tigers are the largest living cats.

The student wants to emphasize the change in the number of wild tigers. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Wild tigers numbered about 100,000 in 1900 but only about 3,200 by 2010.`, r`By the year 2010, only about 3,200 tigers were still living in the wild.`, r`In 1900, about 100,000 tigers, the largest living cats, lived in the wild.`, r`Tigers, the largest of the living cats, numbered about 3,200 in 2010.`],
    correctAnswer: 0,
    explanation: r`A change needs a before and an after: 100,000 in 1900 and 3,200 by 2010. Each of the other sentences gives a single number, and one number cannot show a change, whatever else is added to it.`,
  },
  [r`The goal is to emphasize an advantage of X over Y. A choice compares X and Y on one feature. How can it still be wrong?`]: {
    question: r`A student has taken the following notes:
- A paper map needs no battery or signal; a phone map needs both.
- A phone map shows live traffic; a paper map cannot.

The student wants to emphasize an advantage of a paper map over a phone map. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [r`Unlike a paper map, a phone map can show its user live traffic.`, r`A paper map works with no battery and with no signal of any kind.`, r`Unlike a phone map, a paper map works with no battery and no signal.`, r`A phone map needs a battery and a signal, and it shows live traffic.`],
    correctAnswer: 2,
    explanation: r`The sentence must set both maps side by side on a feature where paper wins: it needs no battery or signal. The live-traffic sentence compares both maps, but there the phone wins. The other two describe one map each.`,
  },
}
