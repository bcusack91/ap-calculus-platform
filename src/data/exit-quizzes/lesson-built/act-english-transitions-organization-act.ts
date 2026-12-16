/**
 * Exit-quiz pool for the ACT English Transitions & Organization lesson (transition
 * words by relationship and "no transition needed", opening and closing sentences,
 * sentence placement, sentence sequence, paragraph order), written from the 3-part
 * lesson and tagged by exam-yield tier (see ../lesson-built.ts). Every item carries
 * its own excerpt.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — Transition Words ─────────────────────────
  {
    question: `Heavy spring rains flooded the lower fields for most of April. [Transition] the farmers delayed planting their corn until early June.

Which choice provides the most logical transition?`,
    options: [`However,`, `Similarly,`, `Consequently,`, `For example,`],
    correctAnswer: 2,
    explanation: `The flooding caused the delay, so the sentences have a cause-effect relationship that "Consequently" signals. "However" would mean the delay contradicted the flooding, "Similarly" would present the delay as a parallel event, and "For example" would wrongly treat the delay as an illustration of the rain.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Critics predicted that the tiny bakery on Elm Street would close within a year. [Nonetheless,] it is now celebrating its tenth anniversary.

Which choice is the most logical?`,
    options: [`NO CHANGE`, `Furthermore,`, `Therefore,`, `Likewise,`],
    correctAnswer: 0,
    explanation: `The bakery's long success runs against the critics' prediction, and "Nonetheless" signals that kind of contrast, so the original is correct. "Furthermore" and "Likewise" treat the two ideas as agreeing, and "Therefore" would absurdly suggest that the gloomy prediction caused the anniversary.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `...By the 1960s, the Grand Opera House had fallen into disrepair, and the city made plans to demolish it.

[Transition] a group of local musicians raised enough money to buy the building and restore it.

Which choice provides the most logical opening for the new paragraph?`,
    options: [`Similarly,`, `However,`, `Furthermore,`, `For instance,`],
    correctAnswer: 1,
    explanation: `The previous paragraph ends with plans to tear the building down, and the new paragraph describes musicians saving it, so the ideas oppose each other and need a contrast transition. "Similarly" and "Furthermore" signal agreement or addition, and "For instance" would wrongly present the rescue as an example of the planned demolition.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Many social insects share the location of food with the rest of their colony. Honeybees tell their hive mates where to find flowers by performing a "waggle dance." [Transition] some species of ants pass along the same kind of information, laying down scent trails that lead their nestmates to food.

Which choice provides the most logical transition?`,
    options: [`Therefore,`, `Similarly,`, `In contrast,`, `For instance,`],
    correctAnswer: 1,
    explanation: `The paragraph opens by saying that social insects share the location of food, and the bees and ants are two parallel instances of that shared behavior, which is what "Similarly" signals. The ants "pass along the same kind of information," so the two behaviors do the same job; the dance and the scent trail are different methods, but the sentences present them as alike, not opposed, so a contrast transition misreads the relationship. The bee dance does not cause the ant behavior, and the ants are not an example of honeybees.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `[However] the trail was poorly marked, the hikers reached the summit before noon.

Which choice is correct?`,
    options: [`NO CHANGE`, `Therefore`, `Moreover`, `Although`],
    correctAnswer: 3,
    explanation: `The first part is a dependent clause attached to a main clause, and only "Although" can introduce that kind of contrasting clause. "However" signals contrast but connects two independent sentences, so it cannot open this clause. "Therefore" and "Moreover" signal cause and addition, which do not fit a poorly marked trail followed by success.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `[Although the museum was crowded, however, we] managed to see every gallery before closing time.

Which choice is correct?`,
    options: [`NO CHANGE`, `Although the museum was crowded, we`, `Although the museum was crowded; however, we`, `The museum was crowded, however we`],
    correctAnswer: 1,
    explanation: `"Although" and "however" each signal contrast, so using both is a redundant transition; keeping only "Although" fixes it. Swapping the comma for a semicolon still leaves both contrast words in the sentence. Dropping "Although" and keeping "however" with only a comma joins two independent clauses with a comma splice.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Several of the museum's exhibits invite visitors to touch the displays. [Transition] one room lets children dig for replica fossils in a sandpit.

Which transition best fits here?`,
    options: [`For instance,`, `Nevertheless,`, `Otherwise,`, `Therefore,`],
    correctAnswer: 0,
    explanation: `The first sentence makes a general claim about hands-on exhibits, and the sandpit room is one case of it, so "For instance" is correct. "Nevertheless" would mean the sandpit goes against the claim. "Otherwise" means "if not," which makes no sense here, and "Therefore" would make the sandpit a result of the other exhibits.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `To start the mower, first check that the fuel tank is full. [Meanwhile,] pull the starter cord firmly.

Which choice is correct?`,
    options: [`NO CHANGE`, `Then`, `Instead,`, `For example,`],
    correctAnswer: 1,
    explanation: `The sentences give two steps in order, so the sequence word "Then" is correct. "Meanwhile" would mean pulling the cord at the same moment as checking the tank. "Instead" would replace the first step with the second, and pulling the cord is not an example of checking the fuel.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The printed map showed a footbridge across the river. [Accordingly,] when we reached the bank, we found only two rotting posts.

Which choice is correct?`,
    options: [`NO CHANGE`, `In addition,`, `For instance,`, `However,`],
    correctAnswer: 3,
    explanation: `The map promised a bridge, but the hikers found none: "but" fits, so the contrast word "However" is correct. "Accordingly" would mean the missing bridge follows from the map. "In addition" treats the rotting posts as one more fact of the same kind, and they are not an example of what the map showed.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The desert is not as empty as it looks. [Transition] more than 500 species of plants grow within the park's borders.

Which transition best fits here?`,
    options: [`In fact,`, `Otherwise,`, `Meanwhile,`, `Nevertheless,`],
    correctAnswer: 0,
    explanation: `The second sentence backs up the first with a stronger, more exact statement, which is what "In fact" signals. "Nevertheless" would mean the 500 species go against the claim that the desert is not empty, when they support it. "Meanwhile" is about two things happening at the same time, and "Otherwise" means "if not."`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The potter centers a lump of clay on the wheel. [For example, she] presses her thumbs into the middle and slowly pulls the walls upward.

Which choice is correct?`,
    options: [`NO CHANGE`, `In contrast, she`, `As a result, she`, `She`],
    correctAnswer: 3,
    explanation: `Pressing into the clay is simply the potter's next action, so no transition is needed and the plain "She" is correct. "For example" would make shaping the walls an example of centering the clay. "In contrast" claims the two actions oppose each other, and "As a result" claims that centering the clay causes her to press into it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The village's wells went dry in the summer of 1921. Farmers did not abandon their fields, as officials in the capital had predicted they would. [Transition] they dug a canal eleven miles long to bring water from the Tarn River.

Which transition best fits here?`,
    options: [`Instead,`, `Likewise,`, `For example,`, `Besides,`],
    correctAnswer: 0,
    explanation: `The second sentence says what the farmers did not do, and the third says what they did in its place, which is the meaning of "Instead." "Likewise" would mean digging a canal resembles abandoning the fields. Digging is not an example of abandoning, and "Besides" would add the canal as an extra point alongside an action that never happened.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A honeybee colony behaves as what biologists call a superorganism. [For example,] the thousands of bees in a hive act less like separate animals than like the cells of a single body.

Which choice is correct?`,
    options: [`NO CHANGE`, `On the other hand,`, `In other words,`, `As a result,`],
    correctAnswer: 2,
    explanation: `The second sentence explains what "superorganism" means: it says the first idea again in plainer terms, so "In other words" is correct. "For example" fails because the sentence describes the whole colony, not one case of a larger claim. "On the other hand" would set the explanation against the term, and "As a result" would make the definition a consequence of the label.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The first batch of bricks crumbled within a week. The second, fired at a higher temperature, held up no better. [Nevertheless,] the builders ordered a third batch from the same kiln.

Which choice is correct?`,
    options: [`NO CHANGE`, `Consequently,`, `For instance,`, `Similarly,`],
    correctAnswer: 0,
    explanation: `Two failures would lead a reader to expect a new supplier, so ordering again "from the same kiln" is a surprise, and the contrast word "Nevertheless" is correct. "Consequently" would fit only if the builders had changed kilns because of the failures. The order is not an example of crumbling bricks, and "Similarly" would mean ordering bricks resembles bricks failing.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Most of the letters in the archive describe ordinary business: shipments of wool, unpaid bills, the price of salt. Historians catalogued them quickly and moved on. One letter, [for instance,] has kept researchers busy for a decade, because it mentions a harbor that appears on no known map.

Which choice is correct?`,
    options: [`NO CHANGE`, `however,`, `therefore,`, `moreover,`],
    correctAnswer: 1,
    explanation: `The one letter is the exception to the ordinary letters that historians passed over quickly, so the sentence needs the contrast word "however." "For instance" is tempting because one letter is singled out, but it is the opposite of the ordinary letters, not a case of them. "Therefore" and "moreover" would make the puzzling letter a result of, or an addition to, the dull ones.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ─────────────────── Part 2 — Opening and Closing Sentences ───────────────────
  {
    question: `[Opening sentence] Sensors buried in the pavement count how many cars are waiting at each intersection. A central computer then adjusts the signal timing every few seconds, giving longer greens to the busiest directions. Since the system was installed, average commute times downtown have fallen by 12 percent.

Which choice most effectively introduces the paragraph?`,
    options: [`Traffic has been a problem in cities for as long as there have been cars.`, `Last year, the city replaced its timed traffic lights with ones that respond to traffic.`, `Many drivers find it frustrating to wait at a red light when the road is empty.`, `The downtown area also has several new bike lanes and a redesigned bus station.`],
    correctAnswer: 1,
    explanation: `A topic sentence should state the paragraph's main idea, which here is the new responsive traffic-light system. The claim about traffic always being a problem is too broad, and the frustration at empty red lights is a related feeling rather than the system the paragraph describes. Bike lanes and the bus station are off-topic.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[Opening sentence] She waters the tomato seedlings before breakfast, pulls weeds after school, and checks the leaves for beetles each evening. On weekends she hauls compost in a wheelbarrow twice her size.

Which choice most effectively introduces the paragraph?`,
    options: [
      `Tomatoes need at least six hours of direct sun each day to grow well.`,
      `Compost is made from rotting leaves, grass clippings and kitchen scraps.`,
      `Ten-year-old Priya takes care of the family garden almost by herself.`,
      `Gardening is a popular hobby in many different parts of the country.`,
    ],
    correctAnswer: 2,
    explanation: `Every sentence lists a garden job that one girl does, so the opening should name her and say that she tends the garden. The sentences about tomatoes and compost each pick up one detail and leave "She" with no one to refer to. The sentence about gardening as a hobby is too broad for a paragraph about one child.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[Opening sentence] The trail climbs 2,000 feet in the first mile. Loose rock covers the upper slopes, and there is no water anywhere along the route. Rangers advise hikers to start before sunrise.

Which choice most effectively introduces the paragraph?`,
    options: [
      `The hike to Sable Peak is short, but it is not easy.`,
      `Sunrise in the mountains can be a beautiful sight.`,
      `Rangers at the park wear green and gray uniforms.`,
      `Many people enjoy hiking with friends on weekends.`,
    ],
    correctAnswer: 0,
    explanation: `The steep climb, the loose rock, the lack of water and the rangers' advice all show that the hike is hard, which the choice about Sable Peak states. The sunrise and the uniforms are side details that the paragraph never develops. The sentence about people who enjoy hiking is too broad and says nothing about difficulty.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The storm knocked out power to the whole valley on Friday night. Neighbors carried food from their warming freezers to a single backyard grill. Someone brought a guitar, and the children played tag by flashlight. [Closing sentence]

Which choice best concludes the paragraph?`,
    options: [
      `A freezer keeps food safe for about two days without power.`,
      `The valley's power lines had been put up in the 1950s.`,
      `A grill should always be cleaned before it is used again.`,
      `When the lights came back, nobody hurried to go inside.`,
    ],
    correctAnswer: 3,
    explanation: `The paragraph shows a power failure turning into a neighborhood party, and the sentence about nobody hurrying inside finishes that idea. The freezer fact and the age of the power lines add new information at the end. The advice about cleaning a grill changes the subject completely.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `...By the end of its first season, the youth orchestra had lost half of its members.

[Opening sentence] She shortened rehearsals, let the players vote on the music, and scheduled a concert at the county fair. Within a year, there was a waiting list to join.

Which choice provides the best transition from the preceding paragraph?`,
    options: [
      `The county fair is held each August at the edge of town.`,
      `The director, Ms. Okafor, decided that something had to change.`,
      `An orchestra usually includes strings, brass and percussion.`,
      `Many young musicians begin with the violin or the piano.`,
    ],
    correctAnswer: 1,
    explanation: `The opening must look back at the lost members and set up the changes that follow, and "something had to change" does both. It also gives "She" a person to refer to. The fair, the sections of an orchestra and the instruments beginners choose link to neither the problem nor the fixes.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[Opening sentence] In the 1840s, a letter sent from Boston to St. Louis could spend two weeks on coaches and riverboats. The telegraph cut that time to a few minutes. Merchants could now learn distant prices the same day, and newspapers printed yesterday's news from a thousand miles away.

Which choice most effectively introduces the paragraph?`,
    options: [
      `The telegraph changed how fast information could travel across the country.`,
      `Riverboats carried much of the mail through the middle of the country.`,
      `Newspapers in the 1840s were printed once a day in most large cities.`,
      `Inventions of every kind have always changed the way that people live.`,
    ],
    correctAnswer: 0,
    explanation: `The paragraph moves from slow letters to the telegraph and its effects, so its main idea is the telegraph's change to the speed of information. The riverboat and newspaper sentences are too narrow, each built on one detail. The sentence about inventions of every kind is too broad to introduce a paragraph about one invention.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Each fall, monarch butterflies leave the northern plains and fly south. Some travel nearly 3,000 miles. [Closing sentence]

The answer seems to lie in the sun. Researchers have found that monarchs use the sun's position, corrected by an internal clock, as a compass.

Which choice best concludes the first paragraph and leads into the next?`,
    options: [
      `Monarchs are easy to recognize by their orange and black wings.`,
      `Milkweed is the only plant that monarch caterpillars will eat.`,
      `How they find their way has long been a puzzle to scientists.`,
      `Many birds also migrate south when the weather turns cold.`,
    ],
    correctAnswer: 2,
    explanation: `The next paragraph begins "The answer," so the closing sentence has to raise a question, and only the choice about how monarchs find their way does. It also stays on the long journey the first paragraph describes. The wing colors and the milkweed are new details, and migrating birds are a new topic; none of them sets up an answer about navigation.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `...The first lighthouse on Carrow Point, built of timber in 1790, burned to the ground within a decade.

[Opening sentence] Masons set its granite blocks in interlocking rings, so that each wave pressed the stones more tightly together. It has stood through more than two centuries of storms.

Which choice provides the best transition from the preceding paragraph?`,
    options: [
      `Fires were a constant danger in towers lit by oil lamps.`,
      `Granite is one of the hardest stones used in building.`,
      `The first keeper, a retired sailor, lost everything.`,
      `The stone tower that replaced it was built to last.`,
    ],
    correctAnswer: 3,
    explanation: `"Replaced it" looks back at the timber lighthouse that burned, and "built to last" sets up the granite blocks and the two centuries of storms. It also gives "its granite blocks" a tower to belong to. The sentences about fires and the first keeper only look back, and the sentence about granite only looks forward and leaves "its" pointing at the burned tower.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[Opening sentence] Within three years, rabbits had stripped the hillsides bare. Rain washed the loose soil into the streams, and the trout that anglers had prized disappeared. The foxes brought in to control the rabbits hunted ground-nesting birds instead.

Which choice most effectively introduces the paragraph?`,
    options: [
      `Island wildlife is often more fragile than the wildlife of a large mainland.`,
      `Rabbits can produce several litters a year, each with as many as a dozen young.`,
      `Foxes, unlike rabbits, are skilled hunters that will eat almost anything.`,
      `The release of a few rabbits on Orme Island in 1872 set off a chain of damage.`,
    ],
    correctAnswer: 3,
    explanation: `The paragraph traces one harm leading to the next, and "Within three years" needs a starting event to count from; the release of rabbits in 1872 supplies both. The sentence about fragile island wildlife is too broad and gives no starting point. The litters and the foxes' diet are each one narrow detail, and neither introduces the soil, the trout and the birds.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A 2019 trial at four schools in Renner County moved the first bell from 7:30 to 8:45. Attendance in first-period classes rose by 6 percent, and the school nurses reported fewer visits for headaches. Test scores, however, did not change. [Closing sentence]

Which choice best concludes the paragraph?`,
    options: [
      `The later bell proved that sleep is the key to success in every school.`,
      `The later bell, it seems, helped students show up and feel better, if not score higher.`,
      `School buses across the county had to be rescheduled for the length of the trial.`,
      `Clearly, the trial showed that a later first bell makes no difference to students.`,
    ],
    correctAnswer: 1,
    explanation: `The results are mixed: attendance and health improved, and scores did not. Only the choice that names both sides matches what the paragraph showed. "Proved that sleep is the key to success" claims more than the trial found and ignores the flat scores, while "makes no difference" ignores the gains. The bus schedule is a new topic.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `...At the turn of the century, almost every household in Vell kept a loom, and the town's blue cloth sold in markets as far away as the coast.

[Opening sentence] The mills in the cities could turn out in an hour what a family wove in a week, and at a third of the price. By 1930, only two looms in Vell were still in use.

Which choice provides the best transition from the preceding paragraph?`,
    options: [
      `The cloth owed its color to a dye made from a local plant.`,
      `City mills, too, soon began to produce cloth of this kind.`,
      `That prosperity did not survive the arrival of factory cloth.`,
      `Looms of that period were built mostly of oak and maple.`,
    ],
    correctAnswer: 2,
    explanation: `"That prosperity" looks back at the busy looms and distant markets, and "factory cloth" names the cause of the decline the new paragraph describes. The choice about city mills mentions the mills but, with "too," presents them as one more producer, which hides the turn from success to collapse. The dye and the wood of the looms add details about the old topic and never reach the new one.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ─────────────────── Part 3 — Sentence and Paragraph Order ───────────────────
  {
    question: `[1] Finally, she poured the mixture into wooden molds and let the soap cure for six weeks. [2] My grandmother made her own soap every spring. [3] First, she melted down the fat she had saved all winter. [4] Then she stirred in lye and a few drops of lavender oil.

Which sequence of sentences makes the paragraph most logical?`,
    options: [`3, 4, 1, 2`, `2, 4, 3, 1`, `3, 2, 4, 1`, `2, 3, 4, 1`],
    correctAnswer: 3,
    explanation: `Sentence 2 is the general introduction, and the signal words "First," "Then," and "Finally" put the steps in chronological order: 3, 4, 1. Ending with the introduction leaves the topic unstated until the last line, swapping 3 and 4 puts "Then" before "First," and placing 3 before 2 starts the steps before the topic is introduced.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `[1] Every January, the town of Ashby holds a winter festival on its frozen lake. [2] Its antlers alone took the carvers three days to shape. [3] The highlight of the weekend is an ice-sculpture contest. [4] Last year's winning entry was a life-size moose made of clear ice. [5] Food vendors line the shore, selling cider and roasted chestnuts.

For the sake of logic and cohesion, Sentence 2 should be placed:`,
    options: [`where it is now.`, `after Sentence 3.`, `after Sentence 4.`, `after Sentence 5.`],
    correctAnswer: 2,
    explanation: `"Its antlers" needs a clear antlered referent, and the moose appears only in Sentence 4, so Sentence 2 belongs right after it. Where it is now, "its" would refer to the festival or the lake. After Sentence 3 it would point to the contest, and after Sentence 5 it would point to the food vendors.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] In 1903, Mary Anderson visited New York City on a snowy day. [2] She noticed that streetcar drivers had to open their windows to wipe snow off the glass by hand. [3] Within a year, she had patented a hand-operated arm that swept the windshield from inside the car. [4] Her invention was standard on most American cars by 1916.

The writer wants to add the following sentence to the paragraph:

Back home in Alabama, she began sketching a device that would solve the problem.

The sentence would most logically be placed after Sentence:`,
    options: [`1`, `2`, `3`, `4`],
    correctAnswer: 1,
    explanation: `"The problem" needs to refer to drivers clearing snow by hand, which is described in Sentence 2, and the sketching must come before the patent in Sentence 3. After Sentence 1 there is no problem yet to refer to. After Sentence 3 or 4 she would be sketching a device she had already patented or seen widely adopted, which breaks the chronology.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] Our school's robotics team built a small robot named Pip. [2] At the state contest, Pip had to stack six blocks in one minute. [3] It finished with four seconds to spare. [4] The team spent three months building and testing it.

For the sake of logic and cohesion, Sentence 4 should be placed:`,
    options: [`where it is now.`, `after Sentence 1.`, `after Sentence 2.`, `before Sentence 1.`],
    correctAnswer: 1,
    explanation: `Building and testing happen before the contest, and "it" needs Pip to be introduced first, so Sentence 4 belongs after Sentence 1. Where it is now and after Sentence 2, the building is described after the contest has begun, and after Sentence 2 it also splits the task from its result. Before Sentence 1, "it" refers to nothing.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] The old hotel is full of odd details. [2] It was built in 1904 by a retired sea captain. [3] He designed the guest rooms to look like a ship's cabins. [4] For example, each one has a round window like a porthole.

For the sake of logic and cohesion, Sentence 4 should be placed:`,
    options: [`where it is now.`, `after Sentence 1.`, `after Sentence 2.`, `before Sentence 1.`],
    correctAnswer: 0,
    explanation: `"Each one" points to the guest rooms, and the porthole window is an example of rooms that look like a ship's cabins, so Sentence 4 is already in the right place after Sentence 3. After Sentence 1 or 2, "each one" has no rooms to refer to. Before Sentence 1, "For example" would have no claim to illustrate.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] After an hour, the dough had doubled in size. [2] Lena mixed flour, water, yeast and salt in a large bowl. [3] She shaped it into a loaf and slid it into the oven. [4] She covered the bowl with a towel and set it near the stove.

Which sequence of sentences makes the paragraph most logical?`,
    options: [`2, 1, 4, 3`, `4, 2, 1, 3`, `2, 4, 1, 3`, `2, 4, 3, 1`],
    correctAnswer: 2,
    explanation: `Sentence 2 names Lena and the bowl, so it opens. She covers the bowl, the dough rises for an hour, and then she shapes and bakes it: 2, 4, 1, 3. Starting with Sentence 4 mentions "the bowl" before there is one. The order 2, 1, 4, 3 lets the dough rise before it is set aside, and 2, 4, 3, 1 bakes the loaf before the dough has risen.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `[1] The town's only movie theater closed in 2009. [2] For years the building sat empty, its sign fading. [3] Then a group of teachers bought it for one dollar. [4] The theater reopened in 2016 with a showing of a silent comedy.

The writer wants to add the following sentence to the paragraph:

They spent four summers replacing the seats, the screen and the leaking roof.

The sentence would most logically be placed after Sentence:`,
    options: [`1`, `2`, `3`, `4`],
    correctAnswer: 2,
    explanation: `"They" needs the teachers of Sentence 3, and the repairs must come after the purchase and before the reopening, so the sentence goes after Sentence 3. After Sentence 1 or 2 there is no one for "They" to refer to. After Sentence 4, the repairs would follow the reopening they made possible.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] In 1998, a farmer named Henrik Dahl noticed that the stream behind his barn ran brown after every rain.

[2] Within five years of that planting, the water ran clear, and trout had returned.

[3] He traced the mud to his own plowed fields, where nothing held the soil in place.

[4] So he set aside a strip of land along each bank and planted it with willows and native grasses.

For the sake of logic and cohesion, Paragraph 2 should be placed:`,
    options: [`where it is now.`, `before Paragraph 1.`, `after Paragraph 3.`, `after Paragraph 4.`],
    correctAnswer: 3,
    explanation: `"That planting" points to the willows and grasses, which appear only in Paragraph 4, so Paragraph 2 must follow it. The order then runs problem, cause, response, result. Where it is now, before Paragraph 1, or after Paragraph 3, the result is reported before any planting has been mentioned.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `[1] When the Halden Street market opened in 1921, it had forty stalls and no roof.

[2] The roof changed what the market could sell. Fishmongers and cheese sellers, who needed shade, soon outnumbered the vegetable farmers.

[3] Vendors worked in rain and summer heat for nine years, until the city agreed to cover the square with iron and glass.

[4] Today, the market's hundred stalls still stand under that same iron frame.

For the sake of logic and cohesion, Paragraph 3 should be placed:`,
    options: [`where it is now.`, `before Paragraph 1.`, `after Paragraph 1.`, `after Paragraph 4.`],
    correctAnswer: 2,
    explanation: `Paragraph 2 begins "The roof changed," but Paragraph 1 says the market had no roof; the roof is built in Paragraph 3, so Paragraph 3 must come between them. Where it is now, the roof's effects are described before the roof exists. Before Paragraph 1, "the square" and the vendors appear before the market is introduced, and after Paragraph 4 the story returns to 1930 after reaching "Today."`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `[1] The Kessler Glacier has been shrinking since measurements began in 1950. [2] At first the retreat was slow, about ten feet a year. [3] Since 2000, however, the glacier's edge has pulled back more than eighty feet a year. [4] Soot from distant wildfires settles on the surface and absorbs sunlight that clean ice would reflect. [5] Scientists blame that speedup on darker ice.

For the sake of logic and cohesion, Sentence 5 should be placed:`,
    options: [`where it is now.`, `after Sentence 1.`, `after Sentence 2.`, `after Sentence 3.`],
    correctAnswer: 3,
    explanation: `Sentence 5 has two links: "that speedup" points back to the jump to eighty feet a year in Sentence 3, and "darker ice" is what Sentence 4 goes on to explain. It therefore belongs between them. Where it is now, the soot is explained before the reader knows why it matters, and "that speedup" is cut off from the numbers. After Sentence 1 or 2, no speedup has been mentioned yet.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] In the 1850s, the chemist Ada Voss was trying to make a cheap substitute for ivory. [2] One evening she left a flask of treated cotton pulp on a warm windowsill. [3] By morning it had hardened into a clear, tough sheet. [4] Voss saw at once that it was useless as ivory. [5] Within a decade, her accidental sheet was being sold as a flexible window for carriage lamps.

The writer wants to add the following sentence to the paragraph:

She also saw, however, that nothing so light had ever been so hard to break.

The sentence would most logically be placed after Sentence:`,
    options: [`1`, `2`, `3`, `4`],
    correctAnswer: 3,
    explanation: `"Also saw" needs an earlier thing that Voss saw, and "however" needs something to turn against; both are supplied by Sentence 4, where she sees that the sheet is useless as ivory. The new sentence then explains why the sheet was sold in Sentence 5. After Sentence 3 the sheet exists, but Voss has not yet "seen" anything, and after Sentence 1 or 2 there is no sheet at all.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `[1] The most surprising of them is a clock that runs on dripping water. [2] The Hale Museum of Timekeeping fills a former train station. [3] Its three halls hold more than 900 clocks and watches. [4] A guide refills its upper tank every morning at nine.

Which sequence of sentences makes the paragraph most logical?`,
    options: [`2, 3, 1, 4`, `2, 1, 3, 4`, `3, 2, 1, 4`, `2, 3, 4, 1`],
    correctAnswer: 0,
    explanation: `Sentence 2 names the museum, so it opens. "Its three halls" follows the museum, "them" in Sentence 1 needs the clocks and watches of Sentence 3, and "its upper tank" needs the water clock of Sentence 1: 2, 3, 1, 4. Starting with Sentence 3 uses "Its" before the museum is named. The other two orders use "them" before the clocks or "its upper tank" before the water clock.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Early reviewers complained that the novel had no plot. [Nevertheless,] its admirers agreed that it had none; they praised the sentences, not the story.

Which choice provides the most logical transition?`,
    options: [`NO CHANGE`, `Therefore,`, `For instance,`, `Indeed,`],
    correctAnswer: 3,
    explanation: `The second sentence does not argue with the complaint. Even the admirers "agreed that it had none," so it confirms the point and strengthens it, which is the job of "Indeed." "Nevertheless" promises something that stands against the missing plot, but both groups say the same thing about it. "Therefore" makes the admirers' view a result of the complaint, and "For instance" promises an example.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `[1] The bridge at Calder Falls was designed to carry horses. [2] When trucks arrived in the 1920s, engineers added steel beams beneath the deck. [3] Those beams, in turn, proved too weak for the logging rigs of the 1950s. [4] Each repair had been meant to last a century; none lasted forty years. [5] A second set was bolted alongside the first.

For the sake of logic and coherence, Sentence 5 should be placed:`,
    options: [`where it is now`, `after Sentence 1`, `after Sentence 2`, `after Sentence 3`],
    correctAnswer: 3,
    explanation: `"A second set" needs an earlier set to be second to, and "the first" points to the beams of Sentence 2. Sentence 3 then gives the reason for adding more: those beams proved too weak. So Sentence 5 follows Sentence 3. After Sentence 2, the second set would arrive before anyone knew the first was weak, and "Those beams" would become unclear. Sentence 4 looks back on all the repairs, so it must come last.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `[Many animals are known for building things.] A male bowerbird may spend weeks weaving an arch of twigs, and he will carry a single blue bottle cap half a mile to set beside it. No eggs are ever laid in the arch, and no chick is raised there. Once a female has looked it over and chosen him, it has done its job.

Which choice most effectively opens the paragraph by introducing the point that the rest of it develops?`,
    options: [`NO CHANGE`, `The bowerbird's bower is a display, not a home.`, `Bowerbirds collect blue objects of many kinds.`, `Female bowerbirds raise their chicks in nests.`],
    correctAnswer: 1,
    explanation: `The paragraph describes an elaborate structure, then says that it holds no eggs or chicks and is finished once a female has chosen. The point that covers all of this is that the bower exists for show. "Many animals" is too broad, and the line about blue objects covers only one detail. Where the females nest may be true, but the paragraph is about the arch that the male builds.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-english-transitions-organization-act')
