import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-inferences-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A stem reads 'It can reasonably be inferred that...'. How far beyond the passage's words may the right answer go?`]: {
    question: r`The Corran Valley water board reports that the town reservoir held 40 percent of its usual volume by August. In early July the board asked residents to water lawns only before 8 a.m., and in late July it banned lawn watering entirely. Car washes in town have since posted signs saying that they now reuse their rinse water.

It can reasonably be inferred from the passage that the town's water supply:`,
    options: [
      r`ran low because the town's population had grown.`,
      r`will force the car washes to close by next summer.`,
      r`was low enough by summer to worry local officials.`,
      r`has been low every summer for the past decade.`,
    ],
    correctAnswer: 2,
    explanation: r`A reservoir at 40 percent and two rounds of watering limits lead, in one short step, to officials worried about the supply. A growing population is a guess about the cause that the passage never makes. Car washes closing next summer needs a chain of predictions, and a decade of low summers reaches far past a report about one August.`,
  },
  [r`In the prove-it test, what sentence do you finish for each inference choice, and what must fill the blank?`]: {
    question: r`When the Mabry Theater reopened in 2021, it began selling half-price tickets to anyone under twenty-five. The manager says the average age of the audience has dropped by eleven years since then, and that the theater's Thursday student nights now sell out months ahead.

A student tests the choice "The discount has drawn younger people to the theater" by finishing the sentence "I know this because the passage says ___." Which completion passes the test?`,
    options: [
      r`the average audience age fell eleven years after the discount.`,
      r`young people usually cannot afford full-price theater tickets.`,
      r`most theaters lose older patrons when they offer discounts.`,
      r`the manager hopes to fill every seat with student audiences.`,
    ],
    correctAnswer: 0,
    explanation: r`The blank must hold words the passage actually says, and the eleven-year drop in average age after the discount began is stated in the text. Young people's budgets and what happens at most theaters may be true, but the passage never says them. The passage reports sold-out student nights, not any hope of the manager's.`,
  },
  [r`A passage mentions a dusty trophy case and, separately, that the newest championship banner is dated 1987. How do inference answers usually get built?`]: {
    question: r`The lighthouse keeper's log for 1903 records the lamp being lit each night at dusk. The entries from March to May are written in a neat, slanting hand. From June on, the hand is round and uneven, and several common words are misspelled. One June entry reads, "Father still abed. Doctor came again."

Which two details together best support the inference that the keeper's child took over the log in June?`,
    options: [
      r`The lamp lit each night and the neat, slanting hand of spring.`,
      r`The misspelled words and the lamp being lit each night at dusk.`,
      r`The doctor's visits and the neat handwriting of the spring.`,
      r`The change in handwriting and the note that "Father" was in bed.`,
    ],
    correctAnswer: 3,
    explanation: r`The new handwriting shows that someone else began writing in June, and "Father still abed" shows that the writer is the keeper's child and the keeper is ill. Neither clue proves the inference alone; joined, they do. The lamp being lit tells nothing about who wrote, and the neat spring hand belongs to the months before the change.`,
  },
  [r`An inference choice would very likely be true in real life (a new bridge could bring tourists), but no sentence in the passage points to it. Keep it or cross it out?`]: {
    question: r`In 2015 the village of Pell Ridge planted a row of poplars along the north edge of its school playground. Teachers had complained that winter wind made recess miserable. Since the trees filled in, the school nurse reports far fewer children coming inside with chapped cheeks, and recess is no longer cut short on cold days.

Three of these statements are supported by the passage. Which one should be crossed out, even though it may well be true?`,
    options: [
      r`The poplars block some of the wind on the playground.`,
      r`The poplars also shade the playground in the summer.`,
      r`Cold wind once led the school to cut recess short.`,
      r`Fewer children now come inside with chapped cheeks.`,
    ],
    correctAnswer: 1,
    explanation: r`Tall trees often do give summer shade, but the passage says nothing about summer, so that choice has no words behind it. Fewer chapped cheeks is stated outright. Recess being "no longer cut short" shows that it used to be, and the gains that followed the planting, after teachers had blamed the wind, support the idea that the trees block some of it.`,
  },
  [r`Two inference choices point the same way, but one says 'every' and the other says 'many'. A trend held in five of six years. Which wording wins, and why?`]: {
    question: r`A survey of 400 hikers on the Grey Fork trail found that 310 had read the park's warning signs about bears. Of those who read them, 280 said they carried their food in sealed containers. Rangers recorded three bear encounters on the trail that summer, down from eleven the summer before.

Which statement is best supported by the passage?`,
    options: [
      r`Every hiker on the trail read the park's bear warnings.`,
      r`Most hikers surveyed reported reading the bear warnings.`,
      r`The warning signs caused the drop in bear encounters.`,
      r`No hiker who read the signs carried food unsealed.`,
    ],
    correctAnswer: 1,
    explanation: r`Three hundred ten of 400 is most of the hikers, so the modest "most" matches the numbers. "Every hiker" ignores the 90 who did not read the signs, and "no hiker" ignores the 30 readers who did not report sealed containers. "Caused" claims more than a drop that happened in the same summer can show.`,
  },
  [r`What are the three kinds of wrong answer on an inference question?`]: {
    question: r`Ornithologist Pia Lund put numbered bands on 60 swallows nesting in a barn in Ostby. The next spring, 41 of the banded birds returned to the same barn, and several rebuilt their nests on the very beams they had used the year before. Lund plans to keep banding there for five more years.

A choice reads: "Swallows banded at the Ostby barn rarely came back to it." What is wrong with this choice?`,
    options: [
      r`Too strong: it claims more than the count can show.`,
      r`Outside the text: no words in the passage touch it.`,
      r`Nothing: it follows from the passage in one step.`,
      r`Reversed: it says the opposite of what the count shows.`,
    ],
    correctAnswer: 3,
    explanation: r`Forty-one of 60 birds coming back is most of them, so "rarely came back" states the opposite of the evidence. It is not merely an overstatement of a true trend, which is what "too strong" means. The passage speaks directly to whether the birds returned, so it is not outside the text, and it is plainly not supported.`,
  },
  [r`A study finds two things together (frogs did better at ponds beside unmowed fields), and the scientist names another possible reason. What may the supported answer say?`]: {
    question: r`Researchers who followed 2,000 teenagers found that those who ate dinner with their families at least five nights a week reported less stress than those who rarely did. The authors caution that the families who ate together also tended to have parents who worked regular daytime hours.

Which conclusion is best supported by the passage?`,
    options: [
      r`Frequent family dinners went along with lower reported stress.`,
      r`Eating dinner as a family causes teenagers to feel less stress.`,
      r`Parents' work hours fully explain the teenagers' stress levels.`,
      r`Teenagers who eat alone have the most stress of any group.`,
    ],
    correctAnswer: 0,
    explanation: r`The study found family dinners and lower stress together, and the authors themselves name another possible reason, so a link is all the passage supports. "Causes" is too strong for that reason. Saying work hours "fully explain" the stress overcorrects, and no group is ranked as having the most stress.`,
  },
  [r`A narrative question asks what a character feels. What do you do before reading the answer choices?`]: {
    question: r`When the results were posted, Farid read down the list once, then again more slowly. He took a photo of it with his phone. On the bus home he looked at the photo four times, and when his grandmother opened the door he was already grinning, holding the phone up before she could say hello.

Which single feeling explains all of Farid's actions?`,
    options: [
      r`Doubt that the list had been posted correctly`,
      r`Envy of the students listed above his name`,
      r`Delight at what the list showed about him`,
      r`Worry about what his grandmother would say`,
    ],
    correctAnswer: 2,
    explanation: r`Rereading the list, photographing it, looking at the photo again and again, and grinning as he shows it off all fit delight at his result. Doubt explains the rereading but not the grin. Envy and worry clash with how eager he is to show his grandmother.`,
  },
  [r`A character says the recital 'didn't matter' but practices the same bars before six and cannot eat breakfast. Which do you trust, the words or the actions?`]: {
    question: r`"Go, have fun, I'll be fine on my own," Mr. Ibarra told his daughter as she packed for her weekend trip. After her car pulled away, he set two plates on the table out of habit, put one back, and ate standing at the counter. Later he called her phone, let it ring once, and hung up.

It can reasonably be inferred that Mr. Ibarra:`,
    options: [
      r`is pleased to have a quiet weekend at home alone.`,
      r`is angry that his daughter chose to take the trip.`,
      r`has asked his daughter to call him every evening.`,
      r`misses his daughter more than his words admitted.`,
    ],
    correctAnswer: 3,
    explanation: r`He says he will be fine, but setting her plate, eating standing up, and calling then hanging up all show that he misses her. Being pleased with a quiet weekend takes his words at face value, so it is reversed. Nothing shows anger at her choice, and no request for evening calls appears in the passage.`,
  },
  [r`A man goes pale while reading a letter. What may you infer, and what is the tempting wrong answer?`]: {
    question: r`Halfway through the phone call, Wen sat down on the stairs. She said "I see" three times and wrote nothing on the notepad in her lap. After she hung up, she stayed on the step for a long while, turning the pen over and over in her fingers.

Which inference stops at what the clues show?`,
    options: [
      r`Wen has just been told that she lost her job.`,
      r`Wen was shaken by what she heard on the call.`,
      r`Wen plans to call the person back tomorrow.`,
      r`Wen was given bad news about a relative.`,
    ],
    correctAnswer: 1,
    explanation: r`Sitting down mid-call, the flat "I see," the empty notepad, and the long stillness afterward show only that the call shook her. Losing her job and news about a relative each add a second step: what the call was about, which the passage never says. A plan to call back is a prediction with no clue behind it.`,
  },
  [r`A stem asks why a character most likely does something ('in order to...'). Where in the passage do you look for the motive?`]: {
    question: r`Every evening that week, Rosa set her alarm clock fifteen minutes earlier than the night before. On Monday it rang at 6:00; by Friday it rang at 5:00. Her new job at the bakery, which began the following Monday, required her to be behind the counter at 5:30, and the walk there took twenty minutes.

Rosa most likely sets her alarm earlier each night in order to:`,
    options: [
      r`finish her chores before her family wakes up.`,
      r`practice the walk to the bakery each morning.`,
      r`get used to waking early before the job starts.`,
      r`make up for arriving late to work last week.`,
    ],
    correctAnswer: 2,
    explanation: r`Before the action, the alarm moves steadily earlier; after it, the passage gives a job starting at 5:30 with a twenty-minute walk, so she must be up around 5:00. Easing into that hour fits both. Chores and practice walks are never mentioned, and the job has not started yet, so she cannot have been late to it.`,
  },
  [r`A shopkeeper who 'could find any bolt in the dark' keeps asking his grandson where things are, and by March the boy knows the whole store. Why is 'his memory is failing' the trap?`]: {
    question: r`Mrs. Achebe had kept bees for fifty years and still carried her own sacks of sugar from the shed. That summer she asked her niece Ada to lift each frame from the hive and say what she saw, while she stood beside her and only nodded or asked, "And what does that tell you?" By August, Ada was opening the hives alone.

Mrs. Achebe most likely asks Ada to lift the frames in order to:`,
    options: [
      r`train Ada to read a hive without any help.`,
      r`spare her arms work they can no longer do.`,
      r`find out whether Ada is afraid of the bees.`,
      r`check whether Ada's eyesight is sharp enough.`,
    ],
    correctAnswer: 0,
    explanation: r`Her questions ("And what does that tell you?") and the result, Ada opening hives alone by August, show that she is teaching. Weak arms is the reason the action alone suggests, but the sentence before rules it out: she still carries her own sacks of sugar. Fear of bees and eyesight are never mentioned.`,
  },
  [r`A stem asks what a scientist's conclusion 'depends on the assumption that...'. What question do you ask to find the assumption?`]: {
    question: r`Food writer Tomas Grell notes that the town of Vell has eleven bakeries for its 3,000 residents, while nearby towns of the same size have two or three each. He concludes that bread must be a larger part of the everyday diet in Vell than in the neighboring towns.

Grell's conclusion depends on the assumption that Vell's bakeries:`,
    options: [
      r`sell mostly to the people who live in Vell.`,
      r`charge less for bread than nearby bakeries.`,
      r`bake more kinds of bread than any other town.`,
      r`opened within the last few years in Vell.`,
    ],
    correctAnswer: 0,
    explanation: r`The evidence is a count of bakeries, and the conclusion is about what Vell's own residents eat. That link holds only if the bakeries' customers are mostly local; if they mainly served visitors or shipped bread away, the count would say nothing about residents' diets. Prices, variety, and opening dates are not needed for the argument.`,
  },
  [r`How do you test whether an answer choice is the assumption an argument needs?`]: {
    question: r`Ecologist Mina Raza found that oak seedlings were far more common inside fenced plots, which deer cannot enter, than in unfenced plots nearby. She concluded that deer are eating most of the young oaks in the forest before they can grow.

A student tests each choice by imagining it is false. Which choice, if false, would most weaken Raza's conclusion?`,
    options: [
      r`Deer eat oak seedlings more than any other plant.`,
      r`The forest held more deer this year than in the past.`,
      r`The fenced plots did not start out with better soil.`,
      r`Oak seedlings grow faster in shade than in sunlight.`,
    ],
    correctAnswer: 2,
    explanation: r`If the fenced plots did start with better soil, the soil could explain the extra seedlings and the case against the deer falls apart, so this is the assumption. Deny "more than any other plant" and deer could still eat most young oaks: the choice is stronger than the argument needs. The deer count over time and shade are not part of the reasoning.`,
  },
  [r`A stem says 'Based on the passage, X can best be described as...'. What must the right answer do with the details?`]: {
    question: r`In her years as a harbor pilot, Captain Ruth Amsel refused to guide any ship through fog so thick that she could not see two buoys ahead, no matter how loudly the owners complained. She checked the tide tables twice before every trip, though she knew them by heart. And she made each new deckhand name every rock in the channel before letting them take the wheel.

Based on the passage, Amsel can best be described as:`,
    options: [
      r`fearful of the sea and eager to stay ashore.`,
      r`cautious and thorough in guarding against risk.`,
      r`harsh with the deckhands who worked under her.`,
      r`forgetful and dependent on written tables.`,
    ],
    correctAnswer: 1,
    explanation: r`Refusing to sail in thick fog, double-checking tables she already knew, and testing deckhands on the rocks all show care to prevent danger. "Harsh with deckhands" rests on one detail and ignores the rest. "Forgetful" is reversed, since she knew the tables by heart, and nothing says she wished to stay ashore.`,
  },
  [r`A description of a person or pattern fits the passage's most vivid detail but clashes with two other details. Is it the generalization?`]: {
    question: r`The gardener at Fenwick House left the dandelions in the back lawn because bees fed on them early in spring. He piled fallen branches in one corner for the hedgehogs. Once he did destroy a wasp nest under the eaves, but only after a wasp stung the cook's small son. Visitors said the garden hummed and rustled all summer long.

Which description of the gardener fits every detail in the passage?`,
    options: [
      r`He treated insects as pests to be cleared away quickly.`,
      r`He neglected the parts of the grounds that few people saw.`,
      r`He cared more for the house's guests than for its garden.`,
      r`He made room for wildlife unless it put people in danger.`,
    ],
    correctAnswer: 3,
    explanation: r`Dandelions kept for bees, branches for hedgehogs, and one wasp nest removed only after a child was stung all fit someone who welcomes wildlife except when it threatens people. "Pests to be cleared" is built on the vivid wasp detail and clashes with the rest. Leaving dandelions was deliberate, not neglect, and nothing ranks guests above the garden.`,
  },
}
