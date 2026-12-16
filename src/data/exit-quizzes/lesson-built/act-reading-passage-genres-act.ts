/**
 * Exit-quiz pool for the ACT lesson The Four Passage Types (literary narrative;
 * social science and natural science; humanities and reading by type). Every item
 * carries its own short original passage. 21 items are carried over from the old
 * Reading Passage Types pool (its parts 1-4); the rest were written for this lesson.
 * Tagged by exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const FINCH_PASSAGE = `House finches, small songbirds common across North America, sing at a higher pitch in noisy cities than in quiet canyons. The discovery was explained almost as soon as it was reported: traffic rumbles at low frequencies, and a high song carries over it. The birds, it was said, had adjusted their voices to the noise.

Biologist Renske Maas thought the explanation was probably right and certainly untested. Noise, she noted, is not the only thing that changes in a city. Urban birds live closer together and quarrel more, and an agitated bird may sing high whatever it hears. She therefore played recorded traffic to canyon birds that had never met a car. Within minutes most of them had raised the lowest notes of their songs. When the recording stopped, they dropped them again.

This settled one question and opened another. If a canyon bird can raise its pitch in minutes, then the city birds need not have changed over generations, as some had supposed; each might simply be doing, all day long, what the canyon birds did for an afternoon. To find out, Maas could raise city chicks in silence. She has declined so far. A chick learns its song by listening to its neighbors, she points out, so a chick that grew up hearing nothing would tell her little about the city and a good deal about loneliness.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────── Part 1 — Literary Narrative ─────────────
  {
    question: `Marisol had promised herself she would not look at the piano while she cleaned out her grandmother's apartment. For twelve years she had blamed it for the Saturday mornings she lost to scales and metronomes. But when the movers lifted the lid to check for loose keys, she found a stack of her own childhood recital programs tucked inside, each one dated in her grandmother's careful hand. Marisol told the movers to wait. She sat down on the bench for the first time since she was fourteen.

Over the course of the passage, Marisol's attitude toward the piano shifts from:`,
    options: [
      `indifference to an eager plan to start lessons again`,
      `resentment to a softening sense of attachment`,
      `affection to disappointment in her grandmother`,
      `curiosity to worry about how the movers handle it`,
    ],
    correctAnswer: 1,
    explanation: `Marisol "blamed" the piano for her lost Saturdays, which is resentment, yet after finding the programs she stops the movers and sits at the bench, a clear softening. She was never indifferent and makes no plan to take lessons. Nothing suggests she is disappointed in her grandmother, and the movers' handling of the piano is not her concern.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Marisol had promised herself she would not look at the piano while she cleaned out her grandmother's apartment. For twelve years she had blamed it for the Saturday mornings she lost to scales and metronomes. But when the movers lifted the lid to check for loose keys, she found a stack of her own childhood recital programs tucked inside, each one dated in her grandmother's careful hand. Marisol told the movers to wait. She sat down on the bench for the first time since she was fourteen.

The discovery of the recital programs most strongly suggests that Marisol's grandmother:`,
    options: [
      `had wanted the piano sold once she died`,
      `had hoped Marisol would teach piano someday`,
      `had kept the programs to recall Marisol's errors`,
      `had treasured Marisol's playing more than Marisol ever realized`,
    ],
    correctAnswer: 3,
    explanation: `Saving every program and dating each one by hand shows the grandmother cherished Marisol's playing, which surprises a granddaughter who remembers only lost Saturdays. The passage says nothing about selling the piano or about a teaching career. Nothing hints that the programs record mistakes; they are simply kept with care.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `For most of a year, Carmen and her former best friend Ada had passed each other in the school hallway without a word. On the opening night of the student art show, Carmen found Ada standing in front of her painting, a gray harbor at dawn, for longer than anyone else had. "The water's wrong," Ada said without turning around. "Too blue." Carmen started to answer, then stopped. Ada took a pencil from her pocket, wrote something on the comment card beneath the frame, folded the card in half, and walked away before Carmen could read it.

Which choice best describes the relationship between Carmen and Ada at the end of the passage?`,
    options: [
      `Openly hostile, with Ada mocking the painting in front of everyone`,
      `Fully mended, now that Ada has praised Carmen's painting aloud`,
      `Still guarded, though Ada's attention hints at lingering regard`,
      `Distant, because Ada has never cared much about Carmen's art`,
    ],
    correctAnswer: 2,
    explanation: `Ada will not turn around and leaves before Carmen can read the card, so the distance remains, yet she studies the painting longer than anyone and takes the trouble to write a comment, which hints that she still cares. Her single remark is a pointed critique spoken to Carmen, not public mockery. She criticizes the water rather than praising it, so nothing is fully mended, and her long attention contradicts the claim that she never cared about Carmen's art.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Every Sunday the year I was ten, my father drove us forty minutes to a roadside diner whose cherry pie was, by any honest measure, terrible. I complained from the first mile to the last. He always ordered two slices, slid one across the table to me, and said almost nothing while an older waitress named June refilled his coffee without being asked. I did not learn until I was grown that June had worked beside my grandmother at the cannery for thirty years, and that she was the last person alive who still called my father by his childhood name.

Which choice best describes how the narrator's view of the Sunday trips differs between age ten and the present?`,
    options: [
      `At ten they seemed a pointless chore; now they seem a tie to family`,
      `At ten they seemed a treat; now they seem a waste of a father's time`,
      `At ten they seemed frightening; now they seem merely tiresome`,
      `At ten they seemed restful; now they seem a burden to resent`,
    ],
    correctAnswer: 0,
    explanation: `The ten-year-old "complained from the first mile to the last," so the trips felt like a chore; the adult now knows June linked the father to the grandmother and to his own childhood, so the trips were about family. The child never treated the trips as a treat, and the adult shows no sense that they wasted time. Nothing in the passage is frightening or restful, and the adult's closing tone is understanding, not resentment.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Every Sunday the year I was ten, my father drove us forty minutes to a roadside diner whose cherry pie was, by any honest measure, terrible. I complained from the first mile to the last. He always ordered two slices, slid one across the table to me, and said almost nothing while an older waitress named June refilled his coffee without being asked. I did not learn until I was grown that June had worked beside my grandmother at the cannery for thirty years, and that she was the last person alive who still called my father by his childhood name.

The narrator's tone in the passage is best described as:`,
    options: [
      `bitter and resentful`,
      `playful and carefree`,
      `wry and fond`,
      `solemn and grieving`,
    ],
    correctAnswer: 2,
    explanation: `Calling the pie "by any honest measure, terrible" is wry, and the closing revelation about June and the father's childhood name is told with evident fondness. Bitter and resentful ignores that warmth. The joke about the pie is playful, but nothing about the closing realization is carefree, so that pair fails on one word. The passage is gentle rather than solemn, and no one in it is mourned.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Imre had driven the delivery route with his father every Saturday since he was twelve, and every Saturday his father had corrected him: the crates stacked wrong, the turn taken too wide, the receipt folded instead of flat. This Saturday his father's knee was bad, and Imre drove alone for the first time. He stacked the crates his own way. He took the hill road, which his father called a waste of fuel. At the last stop, Mrs. Okoro signed for her order and asked after the old man. Imre found the receipt in his hand, creased down the middle. He smoothed it flat against the dashboard, slowly, with the side of his thumb, before he put it in the box.

Imre's smoothing of the receipt at the last stop most strongly suggests that he:`,
    options: [
      `expects his father to inspect the receipts that night.`,
      `has decided that his father's rules were right all along.`,
      `wants Mrs. Okoro to think well of the family business.`,
      `still holds to his father's standards despite his freedom.`,
    ],
    correctAnswer: 3,
    explanation: `Imre spends the day doing things his own way, yet when he finds the receipt creased he flattens it "slowly," exactly as his father always demanded, with nobody there to correct him. The gesture shows the father's standards are still at work in him. "Right all along" is too strong, because he stacked the crates his own way and took the hill road. An inspection that night and Mrs. Okoro's opinion are plausible but have no words in the passage behind them.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Imre had driven the delivery route with his father every Saturday since he was twelve, and every Saturday his father had corrected him: the crates stacked wrong, the turn taken too wide, the receipt folded instead of flat. This Saturday his father's knee was bad, and Imre drove alone for the first time. He stacked the crates his own way. He took the hill road, which his father called a waste of fuel. At the last stop, Mrs. Okoro signed for her order and asked after the old man. Imre found the receipt in his hand, creased down the middle. He smoothed it flat against the dashboard, slowly, with the side of his thumb, before he put it in the box.

The details that Imre "stacked the crates his own way" and "took the hill road" mainly serve to show that he:`,
    options: [
      `is careless about the work when no one is watching.`,
      `is trying out his independence from his father.`,
      `wants to finish the route faster than his father does.`,
      `has forgotten much of what his father taught him.`,
    ],
    correctAnswer: 1,
    explanation: `Both details are things his father corrected or disapproved of, and Imre does them on his first day alone, so they show him testing his independence. Carelessness is contradicted by the care he takes with the receipt. The hill road is called "a waste of fuel," not a faster route, so speed is unsupported. He has not forgotten his father's teaching; he is choosing against it, and the creased receipt shows he remembers it well.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Imre had driven the delivery route with his father every Saturday since he was twelve, and every Saturday his father had corrected him: the crates stacked wrong, the turn taken too wide, the receipt folded instead of flat. This Saturday his father's knee was bad, and Imre drove alone for the first time. He stacked the crates his own way. He took the hill road, which his father called a waste of fuel. At the last stop, Mrs. Okoro signed for her order and asked after the old man. Imre found the receipt in his hand, creased down the middle. He smoothed it flat against the dashboard, slowly, with the side of his thumb, before he put it in the box.

According to the passage, Imre drove the route alone this Saturday because:`,
    options: [
      `his father's knee was bad.`,
      `his father finally trusted him.`,
      `he had just turned twelve.`,
      `Mrs. Okoro had asked for him.`,
    ],
    correctAnswer: 0,
    explanation: `The passage states it directly: "This Saturday his father's knee was bad, and Imre drove alone for the first time." Trust is never given as the reason, and the weekly corrections point the other way. Twelve is the age at which Imre began riding along, a detail from another sentence. Mrs. Okoro asks after the father; she does not ask for Imre.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The winter I was fifteen, my mother took a second job cleaning offices at night, and I was put in charge of supper. I made the same pot of lentils eleven nights running, partly from laziness and partly, I think now, as a protest nobody was awake to notice. My sister ate them without comment. On the twelfth night she set a jar of cumin beside the stove and went to do her homework. I used too much. We ate it anyway, coughing, and she laughed so hard she had to put her spoon down. I have cooked for a living for twenty years. When people ask where I trained, I name the school, which is the answer they want.

The narrator's remark that naming the school "is the answer they want" most strongly implies that the narrator:`,
    options: [
      `is ashamed of having served lentils eleven nights in a row.`,
      `traces their real start as a cook to that winter at home.`,
      `believes the cooking school taught little of any value.`,
      `would rather not discuss their mother's night work.`,
    ],
    correctAnswer: 1,
    explanation: `"The answer they want" implies there is another, truer answer, and the only other training the passage describes is the winter of suppers that comes just before this line. The narrator tells that memory warmly, with the sister's laughter, so shame is contradicted. Saying the school taught little is too strong, since the narrator names it without complaint. Avoiding the subject of the mother's job is plausible but unsupported.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The winter I was fifteen, my mother took a second job cleaning offices at night, and I was put in charge of supper. I made the same pot of lentils eleven nights running, partly from laziness and partly, I think now, as a protest nobody was awake to notice. My sister ate them without comment. On the twelfth night she set a jar of cumin beside the stove and went to do her homework. I used too much. We ate it anyway, coughing, and she laughed so hard she had to put her spoon down. I have cooked for a living for twenty years. When people ask where I trained, I name the school, which is the answer they want.

The words "I think now" indicate that the narrator:`,
    options: [
      `doubts that the events happened as they are told.`,
      `has only lately forgiven the mother for that winter.`,
      `sees a motive that was not clear to them at fifteen.`,
      `still resents having been put in charge of supper.`,
    ],
    correctAnswer: 2,
    explanation: `The narrator is an adult looking back. "I think now" separates the present understanding (the lentils were partly a protest) from what the fifteen-year-old knew. The phrase attaches to a motive, not to the facts, so doubt about the events is unsupported. Forgiveness of the mother is never raised, and lasting resentment is contradicted by the fond, amused way the suppers are remembered.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  // ───────────── Part 2 — Social Science & Natural Science ─────────────
  {
    question: `For decades, urban planners assumed that families leave cities mainly because of crime. Sociologist Teresa Okonjo argues that housing costs matter more. In her survey of 2,400 families who moved out of Midwestern cities between 2005 and 2015, 61 percent named rent or home prices as their main reason, while 14 percent named safety. Okonjo admits that respondents may underreport fears about crime, since some find such fears awkward to discuss. Still, she contends that the gap between the two figures is too wide to be explained by that alone.

The main claim of the passage is that:`,
    options: [
      `families leave cities mainly because of crime`,
      `housing costs drive more family moves than crime does`,
      `survey respondents always hide their fears about crime`,
      `Midwestern cities grew much safer after 2005`,
    ],
    correctAnswer: 1,
    explanation: `Okonjo's argument, supported by her survey, is that housing costs matter more than crime in families' decisions to leave. Crime as the main reason is the planners' older assumption, which the passage overturns. Okonjo says only that respondents "may underreport" crime fears, not that they always hide them, and the passage never reports any change in city safety.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `For decades, urban planners assumed that families leave cities mainly because of crime. Sociologist Teresa Okonjo argues that housing costs matter more. In her survey of 2,400 families who moved out of Midwestern cities between 2005 and 2015, 61 percent named rent or home prices as their main reason, while 14 percent named safety. Okonjo admits that respondents may underreport fears about crime, since some find such fears awkward to discuss. Still, she contends that the gap between the two figures is too wide to be explained by that alone.

The sentence beginning "Okonjo admits" serves mainly to:`,
    options: [
      `provide the main evidence for Okonjo's central claim`,
      `show that crime is the leading reason families move`,
      `explain why rents rose in Midwestern cities`,
      `concede a possible weakness in Okonjo's survey data`,
    ],
    correctAnswer: 3,
    explanation: `"Admits" signals a concession: Okonjo grants that her survey may undercount crime fears before arguing that the gap is still too wide. Her main evidence is the 61 percent and 14 percent figures, not this caveat. The sentence does not reverse her claim about housing costs, and the passage never explains why rents rose.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `For decades, urban planners assumed that families leave cities mainly because of crime. Sociologist Teresa Okonjo argues that housing costs matter more. In her survey of 2,400 families who moved out of Midwestern cities between 2005 and 2015, 61 percent named rent or home prices as their main reason, while 14 percent named safety. Okonjo admits that respondents may underreport fears about crime, since some find such fears awkward to discuss. Still, she contends that the gap between the two figures is too wide to be explained by that alone.

According to the passage, the share of surveyed families who named safety as their main reason for moving was:`,
    options: [
      `14 percent, well below the share citing housing costs`,
      `61 percent, well above the share citing housing costs`,
      `14 percent, slightly above the share citing housing costs`,
      `47 percent, the difference between the two figures`,
    ],
    correctAnswer: 0,
    explanation: `The passage says 14 percent named safety while 61 percent named rent or home prices. The 61 percent figure belongs to housing costs, not safety. Fourteen is far below sixty-one, not above it, and 47 is only the difference between the two figures, which the passage never presents as any group's answer.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `For decades, urban planners assumed that families leave cities mainly because of crime. Sociologist Teresa Okonjo argues that housing costs matter more. In her survey of 2,400 families who moved out of Midwestern cities between 2005 and 2015, 61 percent named rent or home prices as their main reason, while 14 percent named safety. Okonjo admits that respondents may underreport fears about crime, since some find such fears awkward to discuss. Still, she contends that the gap between the two figures is too wide to be explained by that alone.

Okonjo would most likely agree with which statement?`,
    options: [
      `Fear of crime plays no part in why families move`,
      `Her survey shows crime matters more than housing`,
      `Underreporting cannot fully explain the gap`,
      `Planners were right to focus mainly on crime`,
    ],
    correctAnswer: 2,
    explanation: `Okonjo concedes that crime fears may be underreported but contends the gap is "too wide to be explained by that alone." She does not say crime plays no part: 14 percent of families named safety, and she takes underreporting seriously. Her survey points toward housing costs, the reverse of crime mattering more, and her argument challenges the planners' focus on crime rather than endorsing it.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When the town of Bellmore replaced its downtown parking meters with free, unlimited parking in 2018, merchants expected shoppers to pour in. Instead, economist Raj Patel found, downtown sales fell 6 percent the following year. The free spaces, he explains, were quickly taken by employees who parked all day, leaving few open spots for customers. Supporters of the change point out that sales also fell in two nearby towns that kept their meters, which suggests that a regional slowdown played some part. Patel agrees, but he notes that Bellmore's drop was twice as steep.

According to Patel, the parking change hurt downtown sales mainly because:`,
    options: [
      `shoppers disliked paying the new parking fees`,
      `employees filled the free spaces and crowded out shoppers`,
      `a regional slowdown alone pulled sales down in every nearby town`,
      `merchants raised prices to make up for lost meter fees`,
    ],
    correctAnswer: 1,
    explanation: `Patel explains that employees took the free spaces all day, leaving few spots for customers. Parking became free, so new fees could not be the cause. Patel grants that a regional slowdown "played some part," but "alone" contradicts his point that Bellmore fell twice as steeply, and merchant prices are never mentioned.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `When the town of Bellmore replaced its downtown parking meters with free, unlimited parking in 2018, merchants expected shoppers to pour in. Instead, economist Raj Patel found, downtown sales fell 6 percent the following year. The free spaces, he explains, were quickly taken by employees who parked all day, leaving few open spots for customers. Supporters of the change point out that sales also fell in two nearby towns that kept their meters, which suggests that a regional slowdown played some part. Patel agrees, but he notes that Bellmore's drop was twice as steep.

The detail that Bellmore's drop "was twice as steep" functions mainly to:`,
    options: [
      `show that the nearby towns had no slowdown of their own at all`,
      `prove that parking meters raise sales in every town`,
      `explain why employees chose to park downtown all day`,
      `suggest the parking change added to a regional decline`,
    ],
    correctAnswer: 3,
    explanation: `Patel accepts that a regional slowdown hit all three towns, then points out that Bellmore fell twice as far, which suggests the parking change caused extra losses on top of the slowdown. The nearby towns did see sales fall, so they had a slowdown too. One town's comparison cannot prove anything about every town, and the detail compares sales, not employees' reasons for parking.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Why do some corals survive marine heat waves that kill their neighbors? Marine biologist Keoni Akana suspected that the answer lies in the algae living inside coral tissue. Corals depend on these algae for food, and when water grows too warm they expel them, a process called bleaching. To test his idea, Akana raised fragments of a single coral species in identical tanks, giving half a heat-tolerant algae strain and half a common strain, and then warmed every tank by 3°C. After four weeks, 22 percent of the fragments with the heat-tolerant strain had bleached, compared with 71 percent of those with the common strain. Akana cautions that tanks lack the currents and shifting temperatures of a real reef, and he plans to repeat the test on a living reef.

Akana's hypothesis was that:`,
    options: [
      `warmer water causes corals to grow algae more quickly`,
      `corals in tanks survive heat better than reef corals`,
      `the algae inside a coral affect whether it survives heat`,
      `fragments with the tolerant strain bleached far less often`,
    ],
    correctAnswer: 2,
    explanation: `"Suspected" marks the hypothesis: the algae inside coral tissue explain which corals survive heat waves. That tolerant-strain fragments bleached less is the result of the test, not the idea being tested. The passage says warm water makes corals expel algae, not grow more, and it never compares tank corals with reef corals; a reef test is only Akana's next step.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Why do some corals survive marine heat waves that kill their neighbors? Marine biologist Keoni Akana suspected that the answer lies in the algae living inside coral tissue. Corals depend on these algae for food, and when water grows too warm they expel them, a process called bleaching. To test his idea, Akana raised fragments of a single coral species in identical tanks, giving half a heat-tolerant algae strain and half a common strain, and then warmed every tank by 3°C. After four weeks, 22 percent of the fragments with the heat-tolerant strain had bleached, compared with 71 percent of those with the common strain. Akana cautions that tanks lack the currents and shifting temperatures of a real reef, and he plans to repeat the test on a living reef.

Akana's use of a single coral species and an equal 3°C warming in every tank was most likely meant to:`,
    options: [
      `ensure any bleaching gap could be credited to the algae strain`,
      `measure how quickly the algae reproduce in warm water`,
      `find out whether corals grow faster in heated tanks`,
      `show that one coral species is hardier than others`,
    ],
    correctAnswer: 0,
    explanation: `Keeping the species and the warming the same leaves the algae strain as the only difference between the groups, so any gap in bleaching can be credited to it. Algae reproduction and coral growth were never measured. Using a single species makes comparing species impossible, so the setup cannot show that one is hardier than another.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Why do some corals survive marine heat waves that kill their neighbors? Marine biologist Keoni Akana suspected that the answer lies in the algae living inside coral tissue. Corals depend on these algae for food, and when water grows too warm they expel them, a process called bleaching. To test his idea, Akana raised fragments of a single coral species in identical tanks, giving half a heat-tolerant algae strain and half a common strain, and then warmed every tank by 3°C. After four weeks, 22 percent of the fragments with the heat-tolerant strain had bleached, compared with 71 percent of those with the common strain. Akana cautions that tanks lack the currents and shifting temperatures of a real reef, and he plans to repeat the test on a living reef.

As it is used in the passage, "bleaching" refers to:`,
    options: [
      `the death of a whole coral colony in a heat wave`,
      `algae multiplying rapidly inside coral tissue`,
      `coral turning white after exposure to chemicals`,
      `corals expelling algae in overly warm water`,
    ],
    correctAnswer: 3,
    explanation: `The passage defines the term in the same sentence: when water grows too warm, corals expel their algae, "a process called bleaching." The death of a colony is something the passage never equates with bleaching. The algae are expelled, not multiplied, and the idea of chemical exposure comes from outside the passage, which never mentions it.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Why do some corals survive marine heat waves that kill their neighbors? Marine biologist Keoni Akana suspected that the answer lies in the algae living inside coral tissue. Corals depend on these algae for food, and when water grows too warm they expel them, a process called bleaching. To test his idea, Akana raised fragments of a single coral species in identical tanks, giving half a heat-tolerant algae strain and half a common strain, and then warmed every tank by 3°C. After four weeks, 22 percent of the fragments with the heat-tolerant strain had bleached, compared with 71 percent of those with the common strain. Akana cautions that tanks lack the currents and shifting temperatures of a real reef, and he plans to repeat the test on a living reef.

Akana's plan to repeat the test on a living reef suggests that he recognizes that:`,
    options: [
      `his tank results proved the algae idea wrong`,
      `tank results may not hold on a real reef`,
      `the heat-tolerant strain cannot survive in tanks`,
      `corals on reefs never bleach during heat waves`,
    ],
    correctAnswer: 1,
    explanation: `Akana notes that tanks lack a reef's currents and shifting temperatures, a limitation on how far the tank results apply, so he wants to test them in a real setting. His results supported the algae idea rather than disproving it. The tolerant strain clearly survived in the tanks, and the passage opens by noting that corals do die in marine heat waves.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Some desert beetles climb to the crests of sand dunes at dawn and stand with their heads down and their backs raised into the breeze. One hypothesis holds that the posture collects drinking water: fog condenses on the beetle's back and rolls down toward its mouth. A second hypothesis holds that the posture simply cools the beetle before the day heats up. To test the two ideas, researchers weighed beetles before and after the dawn stand on foggy mornings and on clear mornings that were equally cool. On foggy mornings, the beetles gained an average of 12 percent of their body weight. On clear mornings, few beetles took up the posture at all, and those that did gained no weight.

If the cooling hypothesis alone were correct, researchers would most likely have expected beetles on the clear, cool mornings to:`,
    options: [
      `take up the posture about as often as on foggy mornings`,
      `gain more weight than the beetles did on the foggy mornings`,
      `avoid the dune crests until the day heats up`,
      `collect fog on their backs more quickly than usual`,
    ],
    correctAnswer: 0,
    explanation: `Cooling does not depend on fog, and the clear mornings were just as cool, so a cooling posture should appear about as often on both kinds of morning; instead, few beetles used it on clear days. Cooling would not add weight, so a larger weight gain fits neither idea. Avoiding the crests until the day heats up contradicts a posture meant to cool the beetle before then, and clear mornings have no fog to collect.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Some desert beetles climb to the crests of sand dunes at dawn and stand with their heads down and their backs raised into the breeze. One hypothesis holds that the posture collects drinking water: fog condenses on the beetle's back and rolls down toward its mouth. A second hypothesis holds that the posture simply cools the beetle before the day heats up. To test the two ideas, researchers weighed beetles before and after the dawn stand on foggy mornings and on clear mornings that were equally cool. On foggy mornings, the beetles gained an average of 12 percent of their body weight. On clear mornings, few beetles took up the posture at all, and those that did gained no weight.

Which result from the study most directly supports the water-collection hypothesis?`,
    options: [
      `Beetles stood on dune crests with their heads pointed down`,
      `The clear mornings were as cool as the foggy mornings`,
      `Beetles gained weight on foggy mornings but not on clear ones`,
      `Beetles took up the posture before the day heated up`,
    ],
    correctAnswer: 2,
    explanation: `Weight gained only when fog was present points to water collected from the fog. The heads-down stance and the timing before the day heats up fit both hypotheses equally. Equally cool mornings are part of the method, a control that keeps temperature from explaining the difference, not evidence for either idea.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `In the 1950s, the planner Edsel Marr argued that wide, straight streets make neighborhoods safer because drivers can see farther ahead. Traffic engineer Noor Haddad tested the idea using crash records from 80 residential streets in three cities. Streets wider than 11 meters had 40 percent more injury crashes per kilometer than streets narrower than 8 meters. Haddad's explanation is that drivers treat a clear view as permission to speed. Her critics note that wide streets also tend to carry more cars. Haddad replies that the gap remained, though it shrank to 25 percent, when she compared only streets with similar traffic counts.

Haddad's reply to her critics indicates that differences in traffic volume:`,
    options: [
      `have no effect on the number of injury crashes.`,
      `fully explain why wide streets have more crashes.`,
      `are greater on narrow streets than on wide ones.`,
      `account for part of the crash gap but not all of it.`,
    ],
    correctAnswer: 3,
    explanation: `When Haddad compared only streets with similar traffic, the gap "remained, though it shrank to 25 percent." The shrinking shows traffic volume explains some of the original 40 percent; the remaining gap shows it does not explain all of it. "No effect" ignores the shrinking, and "fully explain" ignores what remained: both are too strong. The critics say wide streets carry more cars, so the remaining choice reverses the passage.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In the 1950s, the planner Edsel Marr argued that wide, straight streets make neighborhoods safer because drivers can see farther ahead. Traffic engineer Noor Haddad tested the idea using crash records from 80 residential streets in three cities. Streets wider than 11 meters had 40 percent more injury crashes per kilometer than streets narrower than 8 meters. Haddad's explanation is that drivers treat a clear view as permission to speed. Her critics note that wide streets also tend to carry more cars. Haddad replies that the gap remained, though it shrank to 25 percent, when she compared only streets with similar traffic counts.

Based on the passage, Marr and Haddad would most likely disagree about whether:`,
    options: [
      `seeing farther ahead leads drivers to drive more safely.`,
      `wide streets tend to carry more cars than narrow ones.`,
      `crash records are a fair way to measure street safety.`,
      `residential streets were wider in the 1950s than today.`,
    ],
    correctAnswer: 0,
    explanation: `Marr's reason for favoring wide streets is that "drivers can see farther ahead." Haddad's explanation of her results is that drivers treat that same clear view "as permission to speed." They disagree about what a long view does to driving. That wide streets carry more cars is the critics' point, and Marr's opinion of it is never given. Marr's view of crash records and the history of street widths are outside the passage.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In the 1950s, the planner Edsel Marr argued that wide, straight streets make neighborhoods safer because drivers can see farther ahead. Traffic engineer Noor Haddad tested the idea using crash records from 80 residential streets in three cities. Streets wider than 11 meters had 40 percent more injury crashes per kilometer than streets narrower than 8 meters. Haddad's explanation is that drivers treat a clear view as permission to speed. Her critics note that wide streets also tend to carry more cars. Haddad replies that the gap remained, though it shrank to 25 percent, when she compared only streets with similar traffic counts.

According to the passage, Marr argued that wide, straight streets are safer because drivers on them:`,
    options: [
      `tend to slow down.`,
      `meet fewer other cars.`,
      `can see farther ahead.`,
      `have more room to turn.`,
    ],
    correctAnswer: 2,
    explanation: `The first sentence gives Marr's reason in so many words: wide, straight streets are safer "because drivers can see farther ahead." Slowing down is contradicted by Haddad's finding that drivers speed. Fewer cars reverses the critics' point that wide streets carry more cars. Room to turn is sensible but is never mentioned.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  // ───────────── Part 3 — Humanities & Reading by Type ─────────────
  {
    question: `When the choreographer Lena Moreau staged her first ballet without music in 1962, several critics called the piece studied, an exercise in technique rather than a dance. Audiences kept coming anyway, and the work is now performed by companies on four continents. I saw it for the first time last spring, and what struck me was not silence but sound: the dancers' breathing, the soft slap of bare feet, a creak in the floorboards that seemed timed to the steps. Moreau always denied that she had made a statement about music. "I simply wanted the audience to hear the dancers," she said.

Based on her own statement, Moreau would most likely describe her decision to omit music as:`,
    options: [
      `a way to let the audience hear the dancers themselves`,
      `a bold protest against the role of music in ballet`,
      `a technical exercise, much as her early critics said`,
      `a costly mistake that she later came to regret`,
    ],
    correctAnswer: 0,
    explanation: `Moreau said she "simply wanted the audience to hear the dancers," and she denied making a statement about music, so calling the choice a protest contradicts her. The view that the piece was an exercise belongs to the critics, not to Moreau. Nothing suggests she regretted the work, which is still performed worldwide.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `When the choreographer Lena Moreau staged her first ballet without music in 1962, several critics called the piece studied, an exercise in technique rather than a dance. Audiences kept coming anyway, and the work is now performed by companies on four continents. I saw it for the first time last spring, and what struck me was not silence but sound: the dancers' breathing, the soft slap of bare feet, a creak in the floorboards that seemed timed to the steps. Moreau always denied that she had made a statement about music. "I simply wanted the audience to hear the dancers," she said.

The author's account of seeing the ballet last spring mainly serves to:`,
    options: [
      `agree with the critics that the piece is only an exercise`,
      `explain how the ballet spread to four continents`,
      `argue that Moreau should have added a musical score`,
      `show that the author found the silent piece full of sound`,
    ],
    correctAnswer: 3,
    explanation: `The author says "what struck me was not silence but sound" and lists breathing, footfalls, and a creaking floor, so the account shows the piece is rich in sound. Nothing in the author's account echoes the critics' complaint. The passage gives no reason for the ballet's spread, and the author clearly values the piece as it is rather than wishing for a score.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `For three summers I helped restore frescoes in a village church, and for the first two I resented nearly every hour. Our supervisor allowed each of us to clean a patch no larger than a postage stamp per day, and she made us record every flake of paint we lifted. I wanted to watch whole faces emerge from the grime. By the third summer I understood that the slow pace was the point: a restorer who hurries begins to paint what she expects to find instead of what is actually there. I read old letters the same way now, one line at a time.

The author suggests that the supervisor limited each day's cleaning to a tiny patch mainly to:`,
    options: [
      `save the church money on restoration supplies`,
      `stop restorers from painting what they expect to find`,
      `make sure the work would end within three summers`,
      `discourage the author from returning for a third summer`,
    ],
    correctAnswer: 1,
    explanation: `The author's eventual insight is that a hurried restorer "begins to paint what she expects to find instead of what is actually there," which the slow pace prevents. Supplies and cost are never mentioned. The passage sets no deadline for the work, and the author did return for a third summer, the season when the lesson finally made sense.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `For three summers I helped restore frescoes in a village church, and for the first two I resented nearly every hour. Our supervisor allowed each of us to clean a patch no larger than a postage stamp per day, and she made us record every flake of paint we lifted. I wanted to watch whole faces emerge from the grime. By the third summer I understood that the slow pace was the point: a restorer who hurries begins to paint what she expects to find instead of what is actually there. I read old letters the same way now, one line at a time.

The tone of the passage is best described as:`,
    options: [
      `reflective and appreciative`,
      `detached and clinical`,
      `nostalgic and mournful`,
      `defensive and sarcastic`,
    ],
    correctAnswer: 0,
    explanation: `The author looks back over three summers and now values the supervisor's slow method enough to apply it to reading, which is reflective and appreciative. The personal, first-person account is not detached or clinical. Looking back may sound nostalgic, but nothing is mourned, so that pair fails on its second word, and the author never mocks the supervisor or defends earlier impatience.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `For most of her career, the potter Sachi Mori was known for bowls so thin that light passed through them. Collectors paid for that thinness, and one reviewer wrote that her work "approaches the condition of paper." In her sixties, Mori began making heavy, thick-walled jars with glaze that ran and pooled. The same reviewer called them a retreat. I disagree, though it took me years to say why. I own one of the late jars. It sits on my desk, and I have never once been afraid to pick it up. The early bowls ask to be admired from a safe distance. The jars ask to be used, and I have come to think that is the harder thing for a maker to permit.

The author would most likely characterize Mori's late jars as:`,
    options: [
      `a decline from the skill that her early bowls displayed.`,
      `a braver achievement than their rough look suggests.`,
      `a deliberate return to the thinness collectors prized.`,
      `proof that her early bowls were never truly admired.`,
    ],
    correctAnswer: 1,
    explanation: `The author answers the reviewer's word "retreat" with "I disagree," and ends by calling use "the harder thing for a maker to permit." In the author's view the heavy jars took more nerve than the admired bowls. A decline is the reviewer's opinion, not the author's. The jars are thick-walled, so a return to thinness is contradicted, and the bowls were admired enough that collectors paid for them.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `For most of her career, the potter Sachi Mori was known for bowls so thin that light passed through them. Collectors paid for that thinness, and one reviewer wrote that her work "approaches the condition of paper." In her sixties, Mori began making heavy, thick-walled jars with glaze that ran and pooled. The same reviewer called them a retreat. I disagree, though it took me years to say why. I own one of the late jars. It sits on my desk, and I have never once been afraid to pick it up. The early bowls ask to be admired from a safe distance. The jars ask to be used, and I have come to think that is the harder thing for a maker to permit.

Which statement best captures how the author's judgment of Mori's work differs from the reviewer's?`,
    options: [
      `The reviewer prizes usefulness; the author prizes delicacy.`,
      `The reviewer prefers the late jars; the author prefers the bowls.`,
      `The reviewer judges by price; the author judges by age.`,
      `The reviewer prizes delicacy; the author prizes openness to use.`,
    ],
    correctAnswer: 3,
    explanation: `The reviewer praises work that "approaches the condition of paper" and calls the thick jars a retreat, so thinness is the measure. The author values a jar that can be picked up without fear and that "asks to be used." Two choices reverse the owners of these views: the reviewer is the one who prizes delicacy and prefers the bowls. Price is the collectors' concern, and age is not a standard either writer uses.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `For most of her career, the potter Sachi Mori was known for bowls so thin that light passed through them. Collectors paid for that thinness, and one reviewer wrote that her work "approaches the condition of paper." In her sixties, Mori began making heavy, thick-walled jars with glaze that ran and pooled. The same reviewer called them a retreat. I disagree, though it took me years to say why. I own one of the late jars. It sits on my desk, and I have never once been afraid to pick it up. The early bowls ask to be admired from a safe distance. The jars ask to be used, and I have come to think that is the harder thing for a maker to permit.

The author's statement that the early bowls "ask to be admired from a safe distance" mainly conveys that the bowls:`,
    options: [
      `seem too fragile to handle freely.`,
      `are displayed badly by collectors.`,
      `look better from across a room.`,
      `cost more than they are worth.`,
    ],
    correctAnswer: 0,
    explanation: `The sentence comes straight after the author says they have "never once been afraid to pick up" the late jar. The contrast is with bowls so thin that a person hesitates to touch them. Looking better from across a room reads the figure of speech literally. How collectors display the bowls and whether the price is fair are never discussed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `I spent my twenties counting barnacles. Each low tide I knelt on the same ledge of rock with a wire square and recorded how many had settled inside it, how many had died, and what had eaten them. My adviser wanted the numbers; she was testing whether dog whelks, a kind of snail, limit how far down the shore barnacles can live. They do, as it turned out. Where we caged the snails out, barnacles spread half a meter lower. But what I took away from those years was not the result. It was the discovery that I could look at one square of rock for six years and not be bored, and that this was, for better or worse, the kind of person I was.

The passage is best described as:`,
    options: [
      `a report of an experiment on what limits where barnacles live.`,
      `an argument that fieldwork matters more than its findings.`,
      `a reflection on what long fieldwork taught the author about themselves.`,
      `a tribute to the adviser who shaped the author's career.`,
    ],
    correctAnswer: 2,
    explanation: `The subject is science, but the voice is a first-person memoir, and the author says where the weight falls: "what I took away from those years was not the result." The passage ends on what the author learned about their own character. The experiment is real but is passed over in two sentences, so "a report" is too narrow. The author makes no general argument about fieldwork, and the adviser appears only as the person who "wanted the numbers."`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `I spent my twenties counting barnacles. Each low tide I knelt on the same ledge of rock with a wire square and recorded how many had settled inside it, how many had died, and what had eaten them. My adviser wanted the numbers; she was testing whether dog whelks, a kind of snail, limit how far down the shore barnacles can live. They do, as it turned out. Where we caged the snails out, barnacles spread half a meter lower. But what I took away from those years was not the result. It was the discovery that I could look at one square of rock for six years and not be bored, and that this was, for better or worse, the kind of person I was.

According to the passage, where the snails were caged out, the barnacles:`,
    options: [
      `died in greater numbers.`,
      `stopped settling on the ledge.`,
      `were eaten by other animals.`,
      `spread lower on the shore.`,
    ],
    correctAnswer: 3,
    explanation: `The result is stated directly: "Where we caged the snails out, barnacles spread half a meter lower." Dying in greater numbers is the opposite of what happens when a predator is removed. The author counted deaths and what ate the barnacles as routine records, not as the outcome of the cages, and nothing says settling stopped.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `I spent my twenties counting barnacles. Each low tide I knelt on the same ledge of rock with a wire square and recorded how many had settled inside it, how many had died, and what had eaten them. My adviser wanted the numbers; she was testing whether dog whelks, a kind of snail, limit how far down the shore barnacles can live. They do, as it turned out. Where we caged the snails out, barnacles spread half a meter lower. But what I took away from those years was not the result. It was the discovery that I could look at one square of rock for six years and not be bored, and that this was, for better or worse, the kind of person I was.

The author's attitude toward the six years spent counting barnacles is best described as:`,
    options: [
      `bitter regret over time that was wasted.`,
      `wry acceptance of what the work revealed.`,
      `pride in the importance of the result.`,
      `dutiful boredom relieved only at the end.`,
    ],
    correctAnswer: 1,
    explanation: `"For better or worse, the kind of person I was" is a dry, accepting remark: the author neither boasts nor complains. Boredom is contradicted, since the discovery is precisely that the author could do this "and not be bored." Pride in the result is contradicted by "not the result," and nothing in the passage is bitter.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${FINCH_PASSAGE}

The results of Maas's experiment with recorded traffic most directly support the conclusion that:`,
    options: [`city birds are born with higher voices than canyon birds.`, `living close together has no effect on how birds sing.`, `canyon birds learn new songs by listening to city birds.`, `noise by itself can cause a bird to raise its pitch.`],
    correctAnswer: 3,
    explanation: `The canyon birds had no city life, no crowding and no city neighbors, only the recording, and most raised their low notes within minutes. So noise alone is enough to cause the change. The experiment did not test crowding, so it cannot show that crowding has no effect. A change that appears and vanishes in minutes argues against inborn voices, and no city birds were there to copy.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${FINCH_PASSAGE}

Maas has declined to raise city chicks in silence mainly because:`,
    options: [`the silence itself would alter the chicks' singing.`, `the question has been settled by her first experiment.`, `chicks taken from a city do not live long indoors.`, `city birds and canyon birds sing in the same way.`],
    correctAnswer: 0,
    explanation: `Chicks learn to sing by listening to their neighbors, so a chick raised in silence would sing oddly for lack of neighbors, and the result would say "little about the city." The method changes more than the one thing that she wants to test. The passage says that her first experiment "opened another" question, so it is not settled. It says nothing about how long chicks live indoors, and its opening sentence denies that the two groups sing alike.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${FINCH_PASSAGE}

The question that Maas's first experiment "opened" is whether:`,
    options: [`traffic noise is lower in pitch than the songs of canyon birds.`, `crowding or noise is what makes city birds quarrel.`, `city birds' high pitch is a fixed trait or a constant response.`, `canyon birds would raise their pitch if they heard traffic.`],
    correctAnswer: 2,
    explanation: `The sentence after "opened another" states the two possibilities: the birds may have changed over generations, or each may be doing "all day long" what the canyon birds did for an afternoon. That is a lasting trait against a response that never gets a rest. Whether canyon birds respond to traffic is the question that the experiment settled. The pitch of traffic was already known, and nobody asks what makes the birds quarrel.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-passage-genres-act')
