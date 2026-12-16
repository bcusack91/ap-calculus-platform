/**
 * Exit-quiz pool for the ACT English lesson Adding, Deleting & Writer's Purpose
 * (add / delete a sentence with a reason, what a sentence or phrase does, the most
 * relevant information, meeting a goal stated in the stem, whole-essay goal
 * questions), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts). Every item carries its own excerpt.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────── Part 1 — Should the Writer Add or Delete It? ─────────────
  {
    question: `[1] In 2019, the Millbrook Public Library began lending more than books. [2] Patrons can now borrow cake pans, sewing machines, and telescopes. [3] Librarians say this "library of things" saves residents from buying equipment they would use only once or twice.

The writer is considering adding the following sentence after Sentence 3:

Last year, the most-borrowed item was a carpet cleaner, checked out 214 times.

Should the writer make this addition?`,
    options: [
      `Yes, because it gives a concrete example of an item that residents borrow, not buy.`,
      `Yes, because it explains when the library first decided to begin lending equipment.`,
      `No, because it shifts the paragraph's focus from borrowing items to cleaning homes.`,
      `No, because it repeats the list of borrowable items that was already given in Sentence 2.`,
    ],
    correctAnswer: 0,
    explanation: `The paragraph's point is that borrowing saves residents from buying things they seldom use, and a heavily borrowed carpet cleaner is a specific example of exactly that. The sentence says nothing about when lending began, it is about borrowing rather than about cleaning, and the carpet cleaner does not appear in the earlier list, so it repeats nothing.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Sea otters are essential to the health of kelp forests along the Pacific coast. They eat sea urchins, which graze on kelp and can strip a forest bare. [Sea otters have the densest fur of any animal, with up to a million hairs per square inch.] Where otters have returned, kelp forests have regrown within a few years.

The writer is considering deleting the bracketed sentence. Should the sentence be deleted?`,
    options: [
      `No, because it provides evidence that kelp forests recover once otters have returned.`,
      `No, because it explains how otters are able to catch and eat sea urchins.`,
      `Yes, because it contradicts the claim that otters keep urchins in check.`,
      `Yes, because it is a fact about otters unrelated to their role in protecting kelp.`,
    ],
    correctAnswer: 3,
    explanation: `The paragraph is about how otters protect kelp by eating urchins; an interesting fact about their fur is true but irrelevant to that focus, so it should go. The sentence gives no evidence about kelp recovery and says nothing about how otters hunt. It also does not contradict anything; it is simply off-topic.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Our school's robotics club meets in the shop room every Thursday. This year the twelve members are building a robot that can climb a ramp and stack plastic crates. They will enter it in the state contest in March.

The writer is considering adding the following sentence:

The shop room was painted light blue over the summer.

Should the writer make this addition?`,
    options: [
      `Yes, because it explains how the robot is able to stack crates.`,
      `Yes, because it tells readers when the state contest is held.`,
      `No, because the room's paint is unrelated to the club's project.`,
      `No, because it repeats what was said about Thursday meetings.`,
    ],
    correctAnswer: 2,
    explanation: `The paragraph is about the club's robot and the contest, and the color of the walls has nothing to do with either, so the sentence should not be added. It explains nothing about the robot and gives no contest date, so both Yes reasons are false. It repeats nothing either: the meetings were mentioned, but the paint was not.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Tide pools form where the sea leaves water behind in hollows of rock. Many small animals spend their whole lives in these pools.

The writer is considering adding the following sentence:

Sea stars, hermit crabs, and anemones are among the most common.

Should the writer make this addition?`,
    options: [
      `Yes, because it explains how the hollows in the rock were formed.`,
      `Yes, because it names examples of the animals just mentioned.`,
      `No, because it repeats the description of how tide pools form.`,
      `No, because it moves the focus from tide pools to the open sea.`,
    ],
    correctAnswer: 1,
    explanation: `The sentence before mentions "many small animals," and the new sentence names three of them, a specific detail that supports the paragraph. It says nothing about how the hollows formed, so that Yes reason is false. It repeats nothing, and it stays in the tide pools rather than moving to the open sea.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `My grandfather's truck is fifty years old, and he still drives it to the feed store every week. [The truck is very old.] He says it has never once failed to start.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
    options: [
      `Kept, because it explains why he drives to the feed store.`,
      `Kept, because it tells the reader who owns the truck.`,
      `Deleted, because it changes the subject to a new vehicle.`,
      `Deleted, because the truck's age has already been given.`,
    ],
    correctAnswer: 3,
    explanation: `The first sentence says the truck is fifty years old, so "The truck is very old" only says it again, less exactly, and should be deleted. The sentence gives no reason for the trips and does not name an owner. It is still about the same truck, so the right reason for deleting it is repetition, not a change of subject.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The new bike lanes on Grand Avenue have made the street safer. [In the year after they opened, crashes involving cyclists fell from 31 to 12.] The city now plans to add lanes on two more streets.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
    options: [
      `Kept, because it gives evidence for the claim about safety.`,
      `Kept, because it explains how the bike lanes were paid for.`,
      `Deleted, because it repeats the city's plan for more lanes.`,
      `Deleted, because it shifts the focus from bike lanes to cars.`,
    ],
    correctAnswer: 0,
    explanation: `The first sentence claims the street is safer, and the crash figures are the only proof of that claim, so the sentence is kept. It says nothing about how the lanes were paid for. The plan for more lanes comes in the next sentence, not this one, and the crashes counted involve cyclists in the lanes, so the focus has not shifted.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Before refrigeration, the people of Kettle Harbor preserved their catch with salt. Workers packed cod between layers of coarse salt, which drew the water out of the fish within days. Fish dried this way could be stored for a year without spoiling.

The writer is considering adding the following sentence at the end of the paragraph:

Salting was a way of keeping fish from going bad.

Should the writer make this addition?`,
    options: [
      `Yes, because it explains how the salt removes water from the fish.`,
      `Yes, because it tells readers why the town had so much fish to keep.`,
      `No, because it brings in a method the paragraph has not discussed.`,
      `No, because it states again what the paragraph has already shown.`,
    ],
    correctAnswer: 3,
    explanation: `The paragraph has already said that the town preserved fish with salt and that the fish kept for a year, so the new sentence only restates the point in vaguer words. It does not explain how salt removes water or why the town had fish to keep. Salting is the very method the paragraph discusses, so it is not a new one.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Violin maker Petra Sandoval buys her spruce years before she uses it. [Freshly cut wood holds water, and an instrument built from it will warp as it dries.] The boards in her attic have been drying since 2011.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
    options: [
      `Kept, because it describes the sound of a finished violin.`,
      `Kept, because it explains why she stores the wood so long.`,
      `Deleted, because it repeats the detail about her attic.`,
      `Deleted, because it turns from violins to how trees grow.`,
    ],
    correctAnswer: 1,
    explanation: `Without the sentence, the reader is told that Sandoval buys wood years early and dries it but never learns why. The sentence gives the reason: wet wood warps. It says nothing about a violin's sound, the attic is not mentioned until the next sentence, and wood drying after it is cut is not about how trees grow.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The Corliss Lighthouse guided ships past the reef for more than a century. Its lamp, visible for eighteen miles, burned whale oil and later kerosene. [Whale oil was also widely used at the time to make soap.] Keepers climbed the 112 steps twice each night to trim the wick.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
    options: [
      `Kept, because it explains why the lamp was later switched to kerosene.`,
      `Kept, because it shows how hard the keepers had to work each night.`,
      `Deleted, because it drifts from the lighthouse to another use of the oil.`,
      `Deleted, because it contradicts the statement about the lamp's fuel.`,
    ],
    correctAnswer: 2,
    explanation: `The paragraph is about the lighthouse: its lamp, its reach, its keepers. Soap making shares the words "whale oil" with the sentence before, but it is a different subject, so the sentence should be deleted. It gives no reason for the switch to kerosene and says nothing about the keepers. It does not contradict the fuel detail; it wanders away from it.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `[1] Each fall, the Brennan family hosts an old custom called a husking bee. [2] Neighbors arrive at dusk and sit in a circle around a mound of unhusked corn. [3] Anyone who uncovers one gets to choose the next song.

The writer is considering adding the following sentence after Sentence 2:

Hidden in the mound are a few rare ears with deep red kernels.

Should the writer make this addition?`,
    options: [
      `Yes, because it identifies what "one" in Sentence 3 refers to.`,
      `Yes, because it explains why the custom is held at dusk.`,
      `No, because the color of the corn is unrelated to the custom.`,
      `No, because it repeats the description of the circle of neighbors.`,
    ],
    correctAnswer: 0,
    explanation: `As written, "one" in Sentence 3 has nothing to point to: uncovers one what? The new sentence introduces the rare red ears, which makes Sentence 3 clear, so it should be added. The detail looks like a stray fact about color, but the custom's reward depends on it. It gives no reason for the timing and repeats nothing about the circle.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `When I took the night shift at the bakery, I expected to hate it. Instead I found that I liked the quiet streets on my walk to work and the smell of the first loaves at three in the morning. By sunrise, when the day crew arrived yawning, I felt as if I had been given a secret extra day.

The writer is considering adding the following sentence:

According to one survey, about one worker in six has a job with hours outside the normal daytime schedule.

Should the writer make this addition?`,
    options: [
      `Yes, because it shows that the narrator's schedule is a fairly common one.`,
      `Yes, because it explains why the narrator came to enjoy the night shift.`,
      `No, because it interrupts a personal account with a general statistic.`,
      `No, because it contradicts the narrator's description of the streets.`,
    ],
    correctAnswer: 2,
    explanation: `The paragraph is a first-person account of what the night shift felt like, and a survey figure about workers in general belongs to a different kind of writing, so it should not be added. The first Yes reason describes the sentence accurately, but how common the schedule is has no bearing on the narrator's experience. The sentence explains nothing about the narrator's enjoyment and contradicts nothing.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Carpenter Yusuf Demir builds timber frames without a single nail. He joins the beams with mortise-and-tenon joints. [A tongue cut on the end of one beam fits into a slot cut in another, and a wooden peg locks the two together.] A frame joined this way can stand for three hundred years.

The writer is considering deleting the bracketed sentence. Should the sentence be deleted?`,
    options: [
      `Yes, because it repeats the statement that Demir uses no nails.`,
      `Yes, because it shifts from Demir's work to the history of carpentry.`,
      `No, because it shows that pegged frames outlast nailed ones.`,
      `No, because it explains how the beams hold together without nails.`,
    ],
    correctAnswer: 3,
    explanation: `The stem asks whether to delete, so No means the sentence stays. It should stay: "mortise-and-tenon" is a term most readers need explained, and the sentence shows how beams can be joined with no nails. That is an explanation, not a repeat of the first sentence, and no history is given. The sentence makes no comparison with nailed frames, so that No reason is false.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Schools in the Varga district have begun replacing diesel buses with electric ones, mainly to save money. An electric bus costs more to buy, but charging it costs about a third of what diesel fuel does. With no oil changes and far fewer moving parts, repair bills drop as well.

The writer is considering adding the following sentence:

Children who ride electric buses also breathe cleaner air on the way to school.

Should the writer make this addition?`,
    options: [
      `Yes, because it adds a further way that the buses lower the district's costs.`,
      `Yes, because it explains why electric buses have fewer moving parts.`,
      `No, because it blurs the paragraph's focus on what the buses save in money.`,
      `No, because it repeats the point about the price of diesel fuel.`,
    ],
    correctAnswer: 2,
    explanation: `The first sentence sets the focus ("mainly to save money"), and every sentence after it is about cost: purchase, fuel, repairs. Cleaner air is a real benefit of the same buses, but it is a different benefit, so adding it blurs that focus. Cleaner air is not a cost saving, so the first Yes reason misdescribes the sentence, and nothing about fuel prices is repeated.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────── Part 2 — What a Sentence or Phrase Does ─────────────
  {
    question: `Electric buses produce no tailpipe emissions[, though the power plants that charge them may still burn coal,] and cities across the country are adding them to their fleets.

The writer includes the bracketed clause primarily to:`,
    options: [
      `argue that cities should stop purchasing new electric buses`,
      `give an example of a city that has adopted electric buses`,
      `add a limitation to the idea that electric buses are clean`,
      `provide background on how buses were powered in the past`,
    ],
    correctAnswer: 2,
    explanation: `The clause qualifies the claim: buses have no tailpipe emissions, but their electricity may still come from coal, which adds nuance rather than rejecting electric buses. Nothing in the sentence urges cities to stop buying them, no particular city is named, and no history of bus power is given.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Many household inventions arrived by accident. [In 1945, an engineer noticed that a candy bar in his pocket had melted while he stood near a radar device, an observation that led to the microwave oven.]

The bracketed sentence primarily serves to:`,
    options: [
      `introduce a counterargument to the paragraph's opening claim`,
      `illustrate the preceding claim with a specific case`,
      `shift the paragraph's focus to wartime radar research`,
      `qualify the claim that inventions are often accidental`,
    ],
    correctAnswer: 1,
    explanation: `The opening sentence makes a general claim, and the melted candy bar is a specific example that illustrates it. The example supports the claim rather than arguing against it or limiting it, and radar is mentioned only as the setting of the accident, not as a new focus.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[1] For decades, the Harlow Dam blocked salmon from reaching their spawning grounds upstream. [2] After the dam was removed in 2012, biologists began counting the fish that returned each fall. [3] Within five years, the yearly salmon run had grown from fewer than 200 fish to more than 4,000. [4] Local fishing guides now book trips on stretches of river that were once empty.

If the writer deleted Sentence 3, the paragraph would primarily lose:`,
    options: [
      `an explanation of why the dam had been built in the first place`,
      `a description of the methods biologists used to count the fish`,
      `evidence of how much the salmon population recovered after the dam was removed`,
      `a detail showing how removing the dam affected the businesses of local fishing guides`,
    ],
    correctAnswer: 2,
    explanation: `Sentence 3 supplies the numbers, from fewer than 200 to more than 4,000 fish, that prove the salmon recovered. The paragraph never says why the dam was built, and Sentence 3 does not describe how the counting was done. The effect on fishing guides comes from Sentence 4, which would still be there.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Our hike began at six in the morning. [The trail climbed through pine forest for two miles before opening onto bare rock.] By ten we were standing on the summit.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
    options: [
      `a description of the ground the hikers covered`,
      `the time at which the hikers reached the top`,
      `an explanation of why the hikers started early`,
      `a list of the gear the hikers carried with them`,
    ],
    correctAnswer: 0,
    explanation: `In plain words, the sentence tells what the trail was like: forest for two miles, then bare rock. That is a description of the ground covered. The arrival time comes from the last sentence, which would remain, and the paragraph never gives a reason for the early start or mentions any gear.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Hummingbirds need a great deal of energy to hover. [Hummingbirds are found only in the Americas.] To fuel that effort, they visit hundreds of flowers a day for nectar.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
    options: [
      `NO CHANGE`,
      `Many gardeners hang red feeders to attract them.`,
      `The smallest species weighs less than a coin.`,
      `Their wings beat as many as fifty times a second.`,
    ],
    correctAnswer: 3,
    explanation: `The sentence before is about the energy that hovering takes, and the sentence after refers to "that effort," so the bracketed sentence should describe the effort: wings beating fifty times a second. Where hummingbirds live, what gardeners hang, and how little one weighs are all true facts about the birds that say nothing about the work of hovering.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Some desert plants survive by storing water. [The barrel cactus, for example, can hold enough in its thick stem to last through months without rain.]

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
    options: [
      `a contrast between desert plants and forest plants`,
      `an example of a plant that stores water`,
      `a reason that rain is rare in the desert`,
      `a definition of the word "desert"`,
    ],
    correctAnswer: 1,
    explanation: `"For example" announces the sentence's job: it names one plant, the barrel cactus, that does what the first sentence describes. No forest plants are mentioned, so there is no contrast. The sentence takes dry months as given without explaining them, and it defines nothing.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The Ridgeway Chess Club welcomes beginners. [New members are paired with a mentor for their first ten games.] Most say that after those games they feel ready to enter the club's monthly tournament.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
    options: [
      `NO CHANGE`,
      `The club has met in the library basement since 1979.`,
      `Chess is thought to be about fifteen hundred years old.`,
      `The club's best player once tied a national champion.`,
    ],
    correctAnswer: 0,
    explanation: `The focus is how the club treats beginners, and the next sentence refers to "those games," which only the original sentence sets up, so NO CHANGE is right. The meeting place and the age of chess are background that has nothing to do with beginners. The best player's result is about the club's strongest member, the opposite end from a newcomer.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Engineers tested the bridge by driving forty loaded trucks onto it at once[, far more weight than it would ever carry in normal use].

The writer includes the bracketed phrase primarily to:`,
    options: [
      `explain how the forty trucks were loaded`,
      `describe what the finished bridge looks like`,
      `suggest that the test was poorly planned`,
      `stress how demanding the test was`,
    ],
    correctAnswer: 3,
    explanation: `The phrase compares the test load with ordinary traffic and finds it far heavier, which tells the reader how severe the test was. It does not say how the trucks were loaded or what the bridge looks like. Nothing in it criticizes the engineers; an extreme load is the point of a test, not a planning error.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `[1] For years, the fishing boats of Port Alder returned with smaller catches each season. [2] In 2010, the town closed a stretch of reef to all fishing. [3] Many captains objected, predicting that the closure would cost them a tenth of their income. [4] Within six years, however, catches just outside the closed zone had doubled, and the same captains voted to enlarge it.

If the writer deleted Sentence 3, the paragraph would primarily lose:`,
    options: [
      `evidence that closing the reef caused the fish to recover`,
      `the reason the town decided to close part of the reef`,
      `the early opposition that gives the captains' later vote its force`,
      `a description of how the closed zone was marked and patrolled`,
    ],
    correctAnswer: 2,
    explanation: `Sentence 3 records that the captains first fought the closure. Sentence 4 calls them "the same captains" and begins with "however," so their vote to enlarge the zone matters only because they once objected; delete Sentence 3 and that turnaround disappears. The evidence of recovery is the doubled catch in Sentence 4, the town's reason is the shrinking catches in Sentence 1, and patrols are never mentioned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Glacier scientist Ilse Maren measures how fast the Torvik Glacier is shrinking. [She compares photographs of the glacier taken from the same ridge every year.] The more of a stake that stands bare by fall, the more ice has melted away around it.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
    options: [
      `NO CHANGE`,
      `She has studied the glacier longer than anyone else on her team.`,
      `She drives stakes into the ice in spring and checks them each fall.`,
      `She believes the glacier may vanish within her students' lifetimes.`,
    ],
    correctAnswer: 2,
    explanation: `Look ahead: the next sentence speaks of "a stake" standing bare by fall, which makes sense only if the stakes have just been introduced. The photographs are also a way of measuring the glacier, which makes the original tempting, but they leave "a stake" with nothing to refer to. Her years of study and her prediction are about Maren, not about how the measuring is done.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Critics point out that the town's new wind turbines stand idle on calm days. [That is true, but the batteries installed beside them store enough power to cover three such days in a row.]

The bracketed sentence primarily serves to:`,
    options: [
      `grant the critics' point and then show why it matters little`,
      `offer a second criticism of the town's new wind turbines`,
      `explain how a wind turbine turns moving air into power`,
      `prove that calm days are rare in the region around the town`,
    ],
    correctAnswer: 0,
    explanation: `"That is true" accepts the criticism, and "but" turns to the batteries, which make idle days far less of a problem. So the sentence concedes and then answers. It defends the turbines, so it is no second criticism. It says nothing about how turbines work, and it shows the town can cope with calm days, not that such days are rare.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `My aunt's hardware store has not changed since I was small. The same brass bell rings when the door opens, and the same cat sleeps on the seed sacks. [I used to think the place was stuck; now I think it is anchored.] Last month a chain store opened across the highway, and her regulars have not gone anywhere.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
    options: [
      `a detail establishing how long the narrator has known the store`,
      `a statement of how the narrator's view of the store has shifted`,
      `an explanation of why the regulars prefer the aunt's store`,
      `a comparison between the aunt's store and the chain store`,
    ],
    correctAnswer: 1,
    explanation: `"I used to think... now I think" marks a change of mind: the sameness the narrator once saw as a weakness ("stuck") now looks like a strength ("anchored"). The length of the narrator's acquaintance comes from the first sentence. The bracketed sentence gives no reason for the regulars' loyalty and does not mention the chain store, which appears only afterward.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────── Part 3 — Meeting a Stated Goal ─────────────
  {
    question: `When we reached the trailhead at dawn, [the weather was not warm].

Which choice most effectively conveys how cold the morning was?`,
    options: [
      `NO CHANGE`,
      `the air felt somewhat chilly to all of us`,
      `our breath hung in clouds and our water bottles had frozen solid`,
      `it was a gray, quiet morning in the middle of late November`,
    ],
    correctAnswer: 2,
    explanation: `Breath visible in the air and frozen water bottles are specific, vivid details that show the cold. The original wording and "somewhat chilly" are vague and weak, and the gray November morning sets a scene but never actually says it was cold.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Suppose the writer's goal had been to write an essay explaining how a community garden affects the health of the residents who use it. The essay describes the garden's founding by three neighbors in 2015, the bake sale that paid for its fence, and the long waiting list for plots.

Would the essay accomplish the writer's goal?`,
    options: [
      `Yes, because it describes how the garden came to exist and who works in it.`,
      `Yes, because the long waiting list proves that residents value the garden.`,
      `No, because it covers the garden's history and popularity, not residents' health.`,
      `No, because it describes only a single garden rather than gardens in many cities.`,
    ],
    correctAnswer: 2,
    explanation: `The stated goal is the garden's effect on residents' health, and the essay discusses its founding, fundraising, and popularity instead. Describing the garden's origins or its demand does not address health, and the goal concerns one community garden, so focusing on a single garden is not a flaw.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Suppose the writer's goal had been to describe how a single invention changed daily life during one period. The essay explains how the electric refrigerator, which reached many American homes in the 1920s and 1930s, let families shop less often, store leftovers safely, and buy frozen foods.

Would the essay accomplish the writer's goal?`,
    options: [
      `Yes, because it shows several ways one invention altered household routines in one era.`,
      `Yes, because it compares the refrigerator with other household inventions of its day.`,
      `No, because it focuses on one invention rather than on daily life as a whole.`,
      `No, because it does not explain how the refrigerator keeps food cold mechanically.`,
    ],
    correctAnswer: 0,
    explanation: `The goal calls for one invention, one period, and changes to daily life, and the essay delivers all three with specific changes in shopping, storage, and diet. It makes no comparison with other inventions, and focusing on a single invention is exactly what the goal asks. How the refrigerator works mechanically is outside the goal's scope.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Suppose the writer's goal had been to write an essay persuading readers to change their clothing and laundry habits in order to reduce plastic pollution. The essay opens by warning that every load of synthetic laundry sheds thousands of tiny plastic fibers into wastewater, uses its middle paragraphs to show how those fibers end up in fish and drinking water, and closes by urging readers to buy natural-fiber clothing and to wash synthetic garments less often.

Would the essay accomplish the writer's goal?`,
    options: [
      `Yes, because it explains in detail how wastewater treatment plants remove fibers from rivers.`,
      `Yes, because it offers facts about the fibers' harm as evidence for the changes it recommends.`,
      `No, because it describes the harm the fibers cause but never suggests what readers can do.`,
      `No, because it covers only fibers from clothing and ignores plastic bottles, straws, and bags.`,
    ],
    correctAnswer: 1,
    explanation: `The goal is to persuade readers to change their clothing and laundry habits, and the essay does exactly that: its facts about the fibers' harm serve as evidence, and it ends by telling readers what to buy and how to wash. A passage can inform and persuade at once, and data used to back a recommendation is persuasive. The essay never discusses how treatment plants remove fibers, it does tell readers what they can do, and because the goal concerns clothing and laundry, leaving out bottles, straws, and bags is not a flaw.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The garden behind the school [has many plants].

Which choice gives the most specific description of what grows in the garden?`,
    options: [
      `NO CHANGE`,
      `has rows of tomatoes, beans, and sunflowers`,
      `has plants that the students picked out`,
      `has more growing in it than it did last year`,
    ],
    correctAnswer: 1,
    explanation: `The goal is a specific description of what grows there, and only tomatoes, beans, and sunflowers names the plants. "Many plants" is vague. Who picked the plants and how the garden compares with last year are different pieces of information that still never say what the plants are.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `An essay describes a single afternoon the writer spent fishing with an uncle on Lake Orrin, including the storm that sent them rowing for shore.

Suppose the writer's primary purpose had been to explain how to choose fishing equipment. Would the essay accomplish that purpose?`,
    options: [
      `Yes, because it mentions that the two of them were fishing from a rowboat.`,
      `Yes, because it describes a storm that anyone fishing should prepare for.`,
      `No, because it does not say how many fish the two of them caught that day.`,
      `No, because it recounts one afternoon rather than giving advice about gear.`,
    ],
    correctAnswer: 3,
    explanation: `The essay is a story about one afternoon; the goal is a how-to guide to equipment. Those are different kinds of writing on different subjects, so the answer is No. Mentioning a rowboat or a storm is not advice on choosing gear, so both Yes reasons fail. The number of fish caught has nothing to do with the goal.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The line for the new ride [was long].

Which choice best emphasizes how long the line was?`,
    options: [
      `NO CHANGE`,
      `was not moving very fast that day`,
      `was full of families with children`,
      `wrapped twice around the building`,
    ],
    correctAnswer: 3,
    explanation: `The goal is to emphasize length, and a line that wraps twice around a building gives the reader a picture of just how long. "Was long" states the fact with no emphasis. How fast the line moved and who stood in it are about other qualities of the line, not its length.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `When the old mill's wheel began to turn again, [the floorboards shook and flour dust rained from the rafters].

Which choice best helps the reader sense the power of the wheel?`,
    options: [
      `NO CHANGE`,
      `the visitors all agreed that it was an impressive sight`,
      `the wheel was turning for the first time since 1962`,
      `the miller checked each of the gears and nodded slowly`,
    ],
    correctAnswer: 0,
    explanation: `The original shows the wheel's power through its effects: shaking floorboards and dust falling from the rafters, so NO CHANGE meets the goal. "An impressive sight" tells the reader that people were impressed without letting the reader feel anything. The year 1962 is specific but concerns how long the wheel sat still, and the miller's nod shows care, not power.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Carving the canoe from a single cedar log [took the builders some time].

Which choice most clearly shows that the work was slow and difficult?`,
    options: [
      `NO CHANGE`,
      `took four builders a full winter of daily labor`,
      `was a project the whole village came to watch`,
      `produced a boat that could carry ten people`,
    ],
    correctAnswer: 1,
    explanation: `The goal has two parts, slow and difficult. "A full winter" shows slow, and "four builders" at "daily labor" shows difficult. "Some time" is vague and says nothing about difficulty. The watching village is about the project's audience and the ten passengers are about the finished boat, so neither addresses the work itself.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The courier's route crosses the Hask Pass, [which is a hard road to travel].

The writer wants to emphasize both the danger of the pass and the courier's familiarity with it. Which choice best accomplishes that goal?`,
    options: [
      `NO CHANGE`,
      `where rockslides close the road several times every winter`,
      `which she has crossed every week for the last eleven years`,
      `whose rockslides she has learned to hear before she sees them`,
    ],
    correctAnswer: 3,
    explanation: `The goal names two things, and the answer must do both. Rockslides show the danger, and having "learned to hear" them before seeing them shows long familiarity, so "whose rockslides she has learned to hear before she sees them" covers both halves. The rockslides that close the road show danger only, and eleven years of weekly crossings show familiarity only. The original is vague about danger and silent about the courier.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `An essay explains that the town of Wexby stopped mowing its roadsides in 2018 and that, by 2023, surveys there counted three times as many kinds of wild bees. It then describes the complaints of some residents that the tall grass looks untidy and reports that the town council voted to keep the policy.

Suppose the writer's primary purpose had been to argue that every town should stop mowing its roadsides. Would the essay accomplish that purpose?`,
    options: [
      `Yes, because it reports that the number of bee species in Wexby tripled.`,
      `Yes, because it shows that the Wexby council voted to keep the policy.`,
      `No, because it reports one town's experience without urging others to follow.`,
      `No, because it admits that some residents found the tall grass untidy.`,
    ],
    correctAnswer: 2,
    explanation: `The essay reports what happened in Wexby, including both the gain in bees and the complaints, and stops there. It never claims that other towns should do the same, so it informs rather than argues and does not meet the goal. The tripled bee count and the council's vote are true of the essay, but facts about one town are not an argument about every town. Mentioning the complaints is not the problem; an argument may acknowledge objections.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `An essay introduces the kora, a 21-string West African harp, describing how it is built from a large gourd and how players pluck it with only the thumb and first finger of each hand. It closes by noting that the instrument is often heard at weddings.

Suppose the writer's primary purpose had been to describe an instrument and trace how its music has changed over time. Would the essay accomplish that purpose?`,
    options: [
      `Yes, because it explains how the kora is built and how it is played.`,
      `Yes, because it notes that the kora is still heard at weddings today.`,
      `No, because it covers only one instrument from one region of the world.`,
      `No, because it describes the kora but never follows any change in its music.`,
    ],
    correctAnswer: 3,
    explanation: `The goal has two parts: describe an instrument, and trace how its music has changed. The essay does the first thoroughly and the second not at all, so the answer is No. The first Yes reason is true but covers only half of the goal, and one mention of weddings is not a history of change. Covering one instrument is what the goal asks for, so that No reason is wrong.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `When the town's only theater closed, its seats were sold for five dollars each. They turned up on porches, in barbershops, and once in the back of a fishing boat. [The theater had opened in 1938 with 412 seats.] For a while, residents said, you could sit down almost anywhere in town and feel as though a film were about to begin.

The writer is considering deleting the bracketed sentence. Should it be kept or deleted?`,
    options: [`Kept, because it shows how large the theater was when it first opened.`, `Kept, because it explains why the seats were sold so cheaply.`, `Deleted, because it interrupts the account of where the seats ended up.`, `Deleted, because it contradicts the claim that the seats were sold.`],
    correctAnswer: 2,
    explanation: `The sentences around it follow the seats out into the town, from porches and a boat to the feeling of sitting in them. The opening date and the seat count break that line of thought. The fact is true and even mentions seats, but a related topic is not enough if the sentence does no work where it stands. It gives no reason for the low price, and nothing in it contradicts the sale.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Historians once described the canal as a failure, since it never earned back its cost. [They measured it by its tolls.] The mills, warehouses and entire towns that grew along its banks do not appear in the canal company's books.

If the writer were to delete the bracketed sentence, the passage would primarily lose:`,
    options: [`a reason to doubt that the canal's tolls were ever recorded`, `an explanation of why the historians' judgment was too narrow`, `evidence that the canal earned more than it cost to build`, `a concession that the historians were right about the canal`],
    correctAnswer: 1,
    explanation: `The short sentence names the yardstick the historians used, and the next sentence lists what that yardstick misses. Together they explain why "a failure" was too narrow a judgment. The passage does not question that the tolls were recorded, and it never says that the canal earned back its cost. The sentence prepares a criticism of the historians, so it is not a concession to them.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Each evening the ferry's engineer, Ruta Balode, wipes down an engine that was built before her mother was born. [She has worked on the ferry for a number of years.]

The writer wants to suggest Balode's respect for the engine without stating it directly. Which choice best accomplishes that goal?`,
    options: [`NO CHANGE`, `She respects the old engine more than any newer machine.`, `She lowers her voice when visitors ask how soon it will be replaced.`, `The engine burns eleven gallons of fuel on every crossing.`],
    correctAnswer: 2,
    explanation: `The goal has two parts: show respect, and do not say so outright. Lowering her voice, as though the engine might overhear talk of its replacement, shows respect through an action. "She respects the old engine" states it directly, which the goal rules out. Her years on the job and the fuel figure are facts that suggest nothing about how she regards the engine.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-english-adding-deleting-purpose-act')
