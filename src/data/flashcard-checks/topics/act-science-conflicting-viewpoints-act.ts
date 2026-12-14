import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-conflicting-viewpoints-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`On a data passage you go straight to the questions. What do you do first on a Conflicting Viewpoints passage, and what do you write?`]: {
    question: r`Bats catch flying insects in total darkness.

Scientist 1: A bat gives out high-pitched calls and listens for the echoes that bounce back from an insect. A bat whose ears are plugged should miss almost every insect.

Scientist 2: A bat makes no use of echoes. It hears the faint buzz of the insect's beating wings and flies toward the sound. A bat should miss insects whose wings make no sound, such as moths with soft, furry wings.

A student writes a short map (cause; what the view expects) after each view. Which map fits Scientist 2?`,
    options: [
      r`cause: echoes of calls; expects: plugged ears cause misses`,
      r`cause: total darkness; expects: insects caught in the dark`,
      r`cause: wingbeat sound; expects: silent insects are missed`,
      r`cause: keen eyesight; expects: blindfolded bats miss insects`,
    ],
    correctAnswer: 2,
    explanation: r`Scientist 2's cause is the sound of the insect's wings, and the view expects silent-winged insects to be missed. The map built on echoes and plugged ears belongs to Scientist 1. Catching insects in the dark is the introduction, which both views accept, not either view's cause, and eyesight appears in neither paragraph.`,
  },
  [r`'According to Scientist 2...' One choice is exactly what Scientist 1 says. Why is it so tempting, and how do you avoid it?`]: {
    question: r`Zebras are the only large grazing animals on their plains with bold black-and-white stripes.

Scientist 1: The stripes protect zebras from biting flies. A fly landing on a striped coat misjudges its approach and bounces off, so zebras suffer fewer bites than animals with plain coats.

Scientist 2: The stripes protect zebras from lions. When a herd runs, the moving stripes blur together, and a lion cannot pick out one animal to chase. Flies play no part.

According to Scientist 2, stripes protect a zebra by making it hard for:`,
    options: [
      r`a lion to single out one running zebra`,
      r`a biting fly to judge its landing`,
      r`a lion to spot the herd in tall grass`,
      r`a fly to tell a zebra from the grass`,
    ],
    correctAnswer: 0,
    explanation: r`Scientist 2 says the moving stripes blur together so a lion cannot pick out one animal. Flies misjudging their landing is exactly what Scientist 1 says, the correct statement of the other view. Hiding the herd in tall grass and confusing a fly about the grass appear in neither paragraph.`,
  },
  [r`A view says something you learned in science class is false. A question asks what that view says. Which answer do you pick?`]: {
    question: r`In the northern half of Earth, days are hotter in July than in January.

Student 1: Earth's axis is tilted. In July the northern half leans toward the Sun, so sunlight strikes it more directly and the days are longer. Earth's distance from the Sun has little effect.

Student 2: Earth's path around the Sun is a long oval. In July, Earth is at its closest to the Sun, so the whole planet receives more sunlight and is hotter. The tilt of the axis has little effect.

According to Student 2, July is hotter than January in the northern half of Earth because in July:`,
    options: [
      r`the northern half leans toward the Sun`,
      r`days in the northern half are longer`,
      r`sunlight strikes the ground more directly`,
      r`Earth is at its closest point to the Sun`,
    ],
    correctAnswer: 3,
    explanation: r`Student 2's paragraph says Earth is closest to the Sun in July, and that is the answer even though Earth is in fact closest in early January: the question asks what the view says, not what is true. Leaning toward the Sun, longer days and more direct sunlight are all Student 1's tilt explanation, which is also the one taught in class, and Student 2 says tilt has little effect.`,
  },
  [r`'Scientist 1 and Scientist 2 would most likely agree that...' Where does the right answer usually come from?`]: {
    question: r`People yawn more often when they are tired.

Scientist 1: A tired brain runs slightly warm. A yawn pulls in a large breath of cool air that cools the blood flowing to the brain, and a cooler brain is more alert.

Scientist 2: Tired people breathe shallowly, so carbon dioxide builds up in the blood. A yawn's deep breath clears the extra carbon dioxide, and the person becomes more alert.

Scientist 1 and Scientist 2 would most likely agree that a yawn:`,
    options: [
      r`cools the blood that flows to the brain`,
      r`helps a tired person become more alert`,
      r`clears extra carbon dioxide from blood`,
      r`happens more often in a warm room`,
    ],
    correctAnswer: 1,
    explanation: r`Both views start from different causes but end at the same step: after the yawn, the person is more alert. Cooling the blood is Scientist 1's mechanism and clearing carbon dioxide is Scientist 2's, so each has only one view behind it. Neither paragraph mentions how warm the room is.`,
  },
  [r`On an agreement question, a choice is stated clearly by Scientist 1 and never mentioned by Scientist 2. Does it count?`]: {
    question: r`After a heavy rain, many earthworms crawl out onto sidewalks.

Student 1: Rain fills the tunnels in the soil, and worms that stay underground can drown, so they come up to breathe. They end up on sidewalks because sidewalks are the first dry places they reach.

Student 2: Worms can live in water-filled soil for days. Wet ground lets them crawl across the surface without drying out, so they come up to travel to new soil far faster than they could dig.

A classmate says both students would agree that sidewalks are the first dry places the worms reach. Is the classmate right?`,
    options: [
      r`Yes, because Student 1 states it clearly`,
      r`Yes, because Student 2 never denies it`,
      r`No, because Student 2 never says it at all`,
      r`No, because Student 1 never says it at all`,
    ],
    correctAnswer: 2,
    explanation: r`Agreement needs a clear yes from both views, and Student 2's paragraph never mentions sidewalks or dry places. Student 1 does state it, but one view alone is partial agreement, and Student 2's silence is not a yes. Saying Student 1 never says it misreads Student 1's last sentence.`,
  },
  [r`'The two scientists differ most clearly about whether...' Where do you look?`]: {
    question: r`Seawater holds about 35 grams of dissolved salt in each liter, far more than river water.

Scientist 1: Rivers carry small amounts of salt, worn from rocks on land, into the sea. When seawater evaporates, the water leaves and the salt stays, so over millions of years the salt built up.

Scientist 2: Rivers carry too little salt to matter. Most of the salt came from hot springs on the sea floor, which pour out water rich in dissolved minerals. Over millions of years the salt built up.

The two scientists differ most clearly about whether:`,
    options: [
      r`rivers supplied most of the salt in the sea`,
      r`the salt built up over millions of years`,
      r`seawater is saltier than river water`,
      r`dissolved minerals can build up in the sea`,
    ],
    correctAnswer: 0,
    explanation: r`The maps differ on the cause: Scientist 1 credits rivers and Scientist 2 says rivers carry too little salt to matter. Both views end with salt building up over millions of years, and both accept that dissolved minerals collect in the sea. Seawater being saltier than river water is the introduction, which both accept.`,
  },
  [r`A new finding is about something a view never mentions. Does it weaken that view?`]: {
    question: r`Ice cubes left in a freezer tray for three months become noticeably smaller.

Student 1: Water molecules escape from the ice straight into the cold, dry freezer air without melting first, so the cubes slowly shrink.

Student 2: The freezer warms slightly every few hours to clear frost. Each time, the cube surfaces melt a little, and the water drips away through the tray.

Ice cubes made from tap water are found to be cloudier than cubes made from boiled water. How does this finding bear on the two views?`,
    options: [
      r`It weakens Student 1's view only.`,
      r`It weakens Student 2's view only.`,
      r`It weakens both students' views.`,
      r`It weakens neither student's view.`,
    ],
    correctAnswer: 3,
    explanation: r`Neither student says anything about how cloudy a cube is or what kind of water it was made from, so the finding contradicts nothing in either view. A finding a view never mentions leaves it untouched. Calling it a weakness of either view, or of both, treats silence as a contradiction.`,
  },
  [r`The choices are 'supports 1 and weakens 2', 'supports 2 and weakens 1', 'supports both' and 'irrelevant to both'. How do you decide?`]: {
    question: r`Bread dough made with yeast doubles in size in an hour in a warm kitchen.

Student 1: Yeast cells feed on sugar in the dough and give off carbon dioxide gas. The gas forms bubbles that swell the dough.

Student 2: The yeast plays no part. Kneading traps air in the dough, and the warmth of the kitchen makes that trapped air expand and swell the dough.

A dough kneaded the same way but made without yeast is left in the same warm kitchen for an hour. It barely grows. This result:`,
    options: [
      r`supports Student 2 and weakens Student 1`,
      r`supports Student 1 and weakens Student 2`,
      r`supports both students equally`,
      r`is irrelevant to both students`,
    ],
    correctAnswer: 1,
    explanation: r`Take the views one at a time. Student 1 says the yeast makes the gas, so dough without yeast should not rise: supported. Student 2 says warm trapped air does the work, and this dough had the same kneading and warmth, so it should have risen: weakened. The result separates the views, so it neither fits both nor is irrelevant.`,
  },
  [r`'Which finding would support Scientist 1's view but not Scientist 2's view?' What two tests must the right finding pass?`]: {
    question: r`Runners' legs are often sore one to two days after a long downhill race.

Scientist 1: Hard running builds up lactic acid in the leg muscles. The acid stays in the muscles for days, and it causes the soreness.

Scientist 2: Running downhill makes tiny tears in muscle fibers. Repairing them causes swelling and pain over the next days. Lactic acid plays no part, since it is gone within an hour of the race.

Which finding would support Scientist 2's view and weaken Scientist 1's view?`,
    options: [
      r`Lactic acid levels are normal again an hour after the race.`,
      r`Runners are sore a day after a long downhill race.`,
      r`Muscle fibers from sore runners show many tiny tears.`,
      r`Runners who drink more water are less sore afterward.`,
    ],
    correctAnswer: 0,
    explanation: r`Scientist 2 says lactic acid is gone within an hour, and Scientist 1 says it stays for days, so normal levels an hour later pass both tests. Tiny tears support Scientist 2, but Scientist 1 never says the fibers are undamaged, so that finding does not weaken Scientist 1. Soreness after the race is the shared observation, and drinking water is mentioned by neither view.`,
  },
  [r`On a 'supports X but not Y' question, what three kinds of wrong choice keep appearing?`]: {
    question: r`Geese on long flights travel in a V shape.

Scientist 1: Each goose flies in the rising air that trails from the wingtip of the bird ahead, which saves energy. Geese in a V should beat their wings less often than geese flying alone.

Scientist 2: The V lets every goose see the birds ahead, so the flock stays together. No energy is saved, and geese in a V beat their wings as often as geese flying alone.

A question asks which finding would support Scientist 1's view but not Scientist 2's view. One wrong choice reads: "Geese flying in a V beat their wings as often as geese flying alone." Why is it wrong?`,
    options: [
      r`It is the shared observation, so it fits both views.`,
      r`It is about something that neither view mentions.`,
      r`It supports Scientist 2's view, not Scientist 1's.`,
      r`It fits both views, since each mentions wingbeats.`,
    ],
    correctAnswer: 2,
    explanation: r`Equal wingbeats is exactly what Scientist 2 expects and contradicts Scientist 1, so the choice has the views swapped. It is not the shared observation, which is the V shape itself. Both views do discuss wingbeats, so it is neither unmentioned nor a fit for both: the views predict opposite results.`,
  },
  [r`Three students give views. 'This result is consistent with the explanations of which students?' How do you work it?`]: {
    question: r`In a lab freezer, a cup of hot water sometimes freezes before an identical cup of cold water.

Student 1: Hot water evaporates faster, so the hot cup loses more water and has less left to freeze.

Student 2: Hot water holds less dissolved gas, and water with less dissolved gas freezes sooner.

Student 3: Hot water sets up stronger currents inside the cup, which carry heat to the surface faster.

A hot cup and a cold cup are tested again. Just before they go into the freezer, both are measured and found to hold the same low amount of dissolved gas. The hot cup still freezes first. This result is consistent with the explanation(s) of:`,
    options: [
      r`Student 1 only`,
      r`Student 3 only`,
      r`Students 1 and 2 only`,
      r`Students 1 and 3 only`,
    ],
    correctAnswer: 3,
    explanation: r`Test each view in turn. Student 2 needs the hot cup to hold less gas, and here both cups hold the same amount, so the result contradicts that view: no. Nothing in the result rules out faster evaporation or stronger currents in the hot cup, so Students 1 and 3 both stay. Dropping either of them, or keeping Student 2, misreads which view the result contradicts.`,
  },
  [r`'Based on Scientist 2's explanation, if X were done, the result would most likely be...' What are the three steps?`]: {
    question: r`In a northern forest, moss covers the north side of tree trunks more than the south side.

Scientist 1: Moss dries out easily. The south side of each trunk gets direct sun, which dries the moss, while the north side stays shaded and damp.

Scientist 2: Sunlight does not matter. Rain in this forest is blown mostly by north winds, so the north side of each trunk gets wetter.

Suppose a forest at the same latitude gets the same sunlight, but its rain is blown mostly by south winds. Based on Scientist 1's explanation, moss there would most likely grow:`,
    options: [
      r`mostly on the south side, since rain wets it more`,
      r`mostly on the north side, since it is still shaded`,
      r`equally on both sides, since rain and sun cancel`,
      r`on neither side, since the moss would dry out`,
    ],
    correctAnswer: 1,
    explanation: r`Scientist 1's cause is shade: the sunlight is unchanged, so the north side is still shaded and the moss still favors it. Growth on the south side because rain wets it is Scientist 2's mechanism run forward. Neither scientist says rain and sun cancel, and nothing in the new forest makes both sides dry.`,
  },
  [r`'Which explanation of this result is most consistent with Scientist 2's view?' How do you choose, and what is the trap?`]: {
    question: r`On clear, calm nights, dew forms on a lawn but not on the asphalt path beside it.

Scientist 1: On a clear night, grass loses heat to the sky faster than asphalt does. Water vapor in the air condenses on any surface that cools enough, so dew collects on the cold grass.

Scientist 2: Dew does not come from the air. The grass draws water from the soil and gives it off through its leaves at night, and the drops collect on the blades. Asphalt has no roots, so it stays dry.

After a two-week drought, on a clear, calm night with air as humid as usual, no dew formed on the lawn. Which explanation of this result is most consistent with Scientist 2's view?`,
    options: [
      r`The dry soil left the grass no water to give off.`,
      r`The grass did not cool enough for vapor to condense.`,
      r`The air held too little vapor to form any drops.`,
      r`The asphalt path warmed the grass beside it.`,
    ],
    correctAnswer: 0,
    explanation: r`Scientist 2's cause is water drawn from the soil and given off by the grass, and after a drought the soil had none to give. Grass that did not cool enough uses Scientist 1's cause, the usual trap. Too little vapor in the air contradicts the stem, which says the air was as humid as usual, and warming by the asphalt is a cause no view mentions.`,
  },
  [r`'Scientist 2's view depends on the assumption that...' How do you test each choice?`]: {
    question: r`Since a dam was built upstream on the Fenn River, the beach at Dunham Bay has become 30 m narrower.

Scientist 1: Sea level has risen, so waves now reach farther up the beach and cover what used to be dry sand.

Scientist 2: Sea level has not changed. The dam traps sand that the river once carried to the bay, so less new sand arrives to replace the sand that waves carry away.

Scientist 2's view depends on the assumption that:`,
    options: [
      r`the sea has risen enough to cover part of the beach`,
      r`the beach at the bay has narrowed since the dam was built`,
      r`the dam has raised the water level of the river behind it`,
      r`the sand on the beach came largely from the river`,
    ],
    correctAnswer: 3,
    explanation: r`Deny it: if the beach's sand came mostly from elsewhere, trapping river sand would barely matter, and Scientist 2's view falls apart. A rising sea is Scientist 1's claim, which Scientist 2 rejects. The narrowing beach is stated in the introduction, so it is not an assumption, and the height of the water behind the dam plays no part in the view.`,
  },
  [r`'Does this finding support Scientist 1's view?' with two Yes and two No choices. What are the two steps?`]: {
    question: r`Cut roses in a vase of tap water wilt within five days.

Student 1: Bacteria grow in the vase water and clog the tiny tubes in the stems, so water cannot rise to the petals.

Student 2: Bacteria play no part. When a stem is cut in open air, air bubbles enter the tubes and block them.

Roses with stems cut in open air are placed in tap water with a chemical that kills bacteria, and they last 12 days. Does this finding support Student 1's view?`,
    options: [
      r`No, because Student 1 says air bubbles block the stems.`,
      r`Yes, because Student 1 says air bubbles block the stems.`,
      r`Yes, because Student 1 says bacteria clog the stems.`,
      r`No, because Student 1 says roses wilt within five days.`,
    ],
    correctAnswer: 2,
    explanation: r`Student 1 blames bacteria, so killing them should keep the roses fresh, and it did: yes, for that reason. Both choices about air bubbles borrow Student 2's reason, which Student 1 never gives. Wilting within five days is the introduction's observation for roses in plain tap water, so it is no reason to say no.`,
  },
  [r`How long do you read a Conflicting Viewpoints passage, and which of its questions do you answer first?`]: {
    question: r`A block of ice in a sealed glass box on a sunny windowsill melts in 2 hours.

Student 1: Sunlight passing through the glass warms the ice directly.

Student 2: The glass box traps warm air around the ice.

Student 3: Heat from the warm windowsill flows up into the ice.

After about two minutes of reading, a test taker sees the four questions below. Using the lesson's order (questions about one view first, questions that compare views last), which should be answered first?`,
    options: [
      r`Which finding would support Student 1 but not Student 3?`,
      r`According to Student 2, the ice melted because the air:`,
      r`Students 1 and 3 would most likely agree that the ice:`,
      r`The result is consistent with which students' views?`,
    ],
    correctAnswer: 1,
    explanation: r`A question about one view, such as what Student 2 says, goes first because it needs only one paragraph. The finding that separates two students, the point of agreement and the sorting of all three views all compare views, so they come last. Starting with them spends time before the maps are firm.`,
  },
}
