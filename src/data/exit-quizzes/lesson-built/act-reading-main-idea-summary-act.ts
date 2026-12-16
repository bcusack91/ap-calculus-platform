/**
 * Exit-quiz pool for the ACT Reading lesson "Main Ideas & Summaries" (main idea of a
 * passage, the turn and the qualified claim, main idea of a paragraph, best summary,
 * main focus and central theme of a literary narrative), written from the 3-part lesson
 * and tagged by exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const CEILING_PASSAGE = `Visitors to the chapel at Morvane often ask the guides which parts of the ceiling are original. It is a reasonable question, and for two hundred years it was the only one that restorers asked as well. Each generation of them scraped away what the last had added, hoping to reach the painter's own hand. In 1871 a team removed what it took for a later varnish and removed, with it, most of the blue.

When Adaeze Corrin was hired to clean the ceiling in 2009, she began by photographing the additions. One angel had been repainted so many times that it had four left hands, stacked like pages. Corrin did not choose among them. She learned that the second hand dated from a year of plague, when the villagers had paid a sign painter to make the angel point toward the door; that the third had been turned back again by a bishop; that the fourth had been added by a restorer who believed he was uncovering the first.

Corrin cleaned the ceiling, and she stopped it from flaking. She left the hand where it was. The original, she wrote in her report, is not hiding under the others. It is a ceiling that people have been unable to leave alone, and the evidence of that is the painting now. The parish council, which had hoped for something brighter, asked whether she might at least bring back the blue. She sent them the 1871 receipts.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — The Main Idea of a Passage ─────────────────────────
  {
    question: `For decades, the town of Alder Falls hauled its yard waste to a landfill at the edge of the county. In 2021, the town council opened a composting site instead, and residents began dropping off leaves and grass clippings there. Within two years, the landfill's intake fell by nearly a third, and local gardeners were buying the finished compost at half the price of store-bought soil. Council members now call the program the most cost-effective decision they have made in a generation.

Which choice best states the main idea of the passage?`,
    options: [
      `Alder Falls's switch to composting cut its waste and saved residents money.`,
      `Gardeners in Alder Falls paid half the store price for the town's compost.`,
      `Towns across the country should replace their landfills with compost sites.`,
      `The Alder Falls landfill sat at the edge of the county for several decades.`,
    ],
    correctAnswer: 0,
    explanation: `The passage as a whole is about the composting program and its two payoffs, less landfill waste and cheaper soil, which the final sentence sums up. The half-price compost is one supporting detail, so that choice is too specific. The passage never discusses other towns, so that choice is too broad, and the landfill's location is background from the opening sentence, not the central point.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Some plants appear to respond to sound. Evening primroses exposed to the recorded buzz of a bee produced sweeter nectar within minutes. In one laboratory, young corn roots grew toward a source of clicking noises, and pea roots bent toward the sound of water running through a hidden pipe. Such findings have led some botanists to propose that plants can sense vibrations in ways once thought impossible.

Which choice best states the main idea of the passage?`,
    options: [
      `Pea roots bend toward the sound of water in hidden pipes`,
      `Plants hear sounds in exactly the same way animals do`,
      `Evening primroses make sweeter nectar when bees buzz nearby`,
      `Plant responses to sound suggest plants may sense vibrations`,
    ],
    correctAnswer: 3,
    explanation: `The passage lists several examples and then states what they suggest, so the main idea joins the examples to that proposal. The pea roots and the primroses are single supporting details. The botanists propose that plants sense vibrations, not that they hear exactly as animals do, so that choice goes beyond the passage.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Gardeners have long been glad to find earthworms in a shovelful of soil, and with good reason. As worms tunnel, they open channels that let air and rainwater reach plant roots. They drag dead leaves underground and digest them, leaving behind castings that are rich in the nutrients plants need. Their tunnels also give roots an easy path downward. Many farmers now count the worms in a square foot of ground as a quick check on the health of a field.

The main idea of the passage is that earthworms:`,
    options: [
      `drag dead leaves underground and digest them there.`,
      `improve soil in several ways that help plants grow.`,
      `are counted by farmers in each square foot of a field.`,
      `are the most important animals on any modern farm.`,
    ],
    correctAnswer: 1,
    explanation: `The opening says gardeners are glad "with good reason", and each later sentence gives a reason: air and water, nutrients, paths for roots. The umbrella over all of them is that worms improve soil for plants. Dragging leaves and the farmers' count are single details (too narrow), and the passage never ranks worms against other farm animals (extreme).`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Early accounts of the Dust Bowl blamed the disaster almost entirely on drought. Rainfall across the southern Plains did drop sharply in the early 1930s. Yet historians now emphasize that farmers had plowed up millions of acres of native grassland in the previous two decades, removing the deep-rooted plants that once held the soil in place. When the rains failed, there was nothing left to stop the wind.

Which choice best states the main idea of the passage?`,
    options: [
      `Rainfall across the southern Plains dropped sharply in the early 1930s.`,
      `Plowing up native grassland, not drought alone, set up the Dust Bowl.`,
      `Historians disagree about the causes of most environmental disasters.`,
      `Early accounts were correct to blame the Dust Bowl mainly on drought.`,
    ],
    correctAnswer: 1,
    explanation: `The passage sets up the old drought explanation and then, with "Yet," gives the historians' fuller view that plowing removed the plants holding the soil, which is the central point. The drop in rainfall is a detail the passage concedes, not its main claim. The passage covers only the Dust Bowl, so a statement about most disasters is too broad, and it challenges rather than endorses the early accounts.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Critics often dismiss audiobooks as a lesser way to read. It is true that listeners cannot easily flip back to reread a difficult page, and some studies find slightly weaker recall for dense nonfiction. But for most fiction, listeners' comprehension matches that of print readers. And for commuters and people with visual impairments, audiobooks open up books they might otherwise never reach.

The author's main point is that:`,
    options: [
      `audiobooks produce weaker recall than print for every kind of book`,
      `listeners cannot easily reread difficult pages in an audiobook`,
      `print books will soon be replaced by audio formats for most readers`,
      `audiobooks are a legitimate way to read despite some limitations`,
    ],
    correctAnswer: 3,
    explanation: `The author concedes two limitations and then argues that comprehension and access make audiobooks a real form of reading, so the main point is a qualified defense. Weaker recall is reported only for dense nonfiction, not every kind of book, and rereading is one conceded detail. The passage never predicts that print will be replaced.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Many cities have dropped parking minimums, the rules requiring new buildings to include a set number of spaces. Developers in those cities still build parking, but less of it, and the savings have lowered rents in some new apartments. Opponents warn that street parking will become scarce, and in a few dense neighborhoods it has. Still, the evidence so far suggests the reforms do more good than harm, provided cities manage curb space with meters or permits.

Which choice best summarizes the author's overall position?`,
    options: [
      `Dropping the minimums helps on balance if curb space is managed`,
      `Dropping the minimums has made street parking scarce in every city`,
      `Dropping the minimums has led developers to stop building parking`,
      `Dropping the minimums benefits developers but raises rents for tenants`,
    ],
    correctAnswer: 0,
    explanation: `The last sentence states the author's position, and it carries a condition: the reforms do more good than harm provided curb space is managed. Scarce parking is reported only in a few dense neighborhoods, not every city. Developers "still build parking," and the passage says rents fell in some new apartments rather than rose.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `When I translated my grandmother's favorite poem from Portuguese, I began by keeping every word in its place. The result was accurate and dead. Her poem rhymed, so I tried again and kept the rhymes, and found I had invented a line about the moon that she never wrote. A third version kept her short, plain words and let the rhymes go. It was the best of the three, and it was still not her poem. I have stopped thinking of translation as carrying something across intact. Each version I made was a choice about what I could bear to lose.

The main idea of the passage is that:`,
    options: [
      `every translation means choosing which qualities of the original to lose.`,
      `a translation that keeps the rhymes will distort the meaning of the original.`,
      `poems cannot be translated and should be read only in their first language.`,
      `the most accurate translation keeps each word of the original in its place.`,
    ],
    correctAnswer: 0,
    explanation: `Three attempts each keep one quality and give up another, and the last two sentences draw the point: translation is a choice about what to lose. The choice about rhymes describes only the second attempt (too narrow). The author keeps translating and calls one version "the best", so "cannot be translated" is extreme, and the word-for-word version is the one the author calls "dead" (reversed).`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `When phone-based banking reached the farming villages of the Tavari highlands, early reports called it a cure for rural poverty. Economist Meseret Alun spent five years checking that claim. She found real gains: families lost less money to theft, and relatives in the city could send help within minutes instead of weeks. But the gains were uneven. Households that already owned land and a phone saved more and borrowed on better terms, while the poorest third, who often shared a single phone among several families, saw little change. Alun's conclusion is that the technology helped, and that it helped most those who needed it least.

The main idea of the passage is that phone-based banking in the Tavari highlands:`,
    options: [
      `failed to deliver any of the benefits that early reports had promised.`,
      `allowed relatives in the city to send money to villages within minutes.`,
      `brought real benefits that went mostly to households already well off.`,
      `ended rural poverty by giving every family a safe place to keep savings.`,
    ],
    correctAnswer: 2,
    explanation: `The passage grants "real gains" and then turns on "But the gains were uneven"; the final sentence joins both halves, so the main idea must carry the benefit and its limit. Saying the technology failed drops the gains (extreme), and the fast transfers are one detail (too narrow). The choice about ending poverty restates the early reports that Alun's study corrects (reversed).`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Why do zebras have stripes? Biologists have proposed that the pattern confuses lions, that it cools the animal, or that it helps zebras recognize one another. None of these ideas has held up well in field tests. A fourth has done better. Biting flies, which carry disease, land far less often on striped surfaces than on plain ones; in trials, horses wearing striped coats were bitten much less than horses in solid colors. Stripes are also boldest in regions where such flies are worst. Most researchers now regard protection from flies as the leading explanation, though few would say the matter is closed.

The main idea of the passage is that:`,
    options: [
      `biologists have proved that zebra stripes exist only to repel biting flies.`,
      `horses wearing striped coats are bitten less often than horses in solid colors.`,
      `the purpose of zebra stripes remains a mystery that no evidence has clarified.`,
      `deterring flies is the best-supported, though unproven, reason for stripes.`,
    ],
    correctAnswer: 3,
    explanation: `The passage asks a question, sets aside three answers, and gives the evidence for a fourth, ending on a qualified verdict: the "leading explanation", though the matter is not closed. The correct choice keeps both the lead and the limit. "Proved" and "only" are extreme, the horse trial is one piece of evidence (too narrow), and "no evidence has clarified" ignores the evidence the passage reports.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2 — Paragraphs and Summaries ─────────────────────────
  {
    question: `The clock tower in Dunmore Square was built in 1887 with money raised by the town's mill workers. For decades its bell marked the start and end of every shift.

Today the mills are gone, but the clock still keeps time because of one person. Every Sunday, retired teacher Walt Henneman climbs the tower's sixty-two steps and winds the mechanism by hand, a job that takes him forty minutes. He oils the gears each spring and has replaced two of them with parts he cut himself. When he was ill one winter, the clock stopped within eight days.

The main idea of the second paragraph is that:`,
    options: [
      `the clock tower was paid for by the town's mill workers in 1887.`,
      `the clock keeps running only because one devoted man tends it.`,
      `Henneman climbs sixty-two steps to reach the clock's mechanism.`,
      `old clocks stop within days unless someone winds them by hand.`,
    ],
    correctAnswer: 1,
    explanation: `The second paragraph states its point in its first sentence (the clock keeps time "because of one person") and then supports it with the winding, the oiling and the winter the clock stopped. The mill workers' money is true but belongs to the first paragraph, so it was not asked. The sixty-two steps are one detail, and a rule about old clocks in general is too broad.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A hummingbird's wings beat about fifty times a second, and its heart can race past a thousand beats a minute. To fuel that pace, the bird must drink nectar every ten or fifteen minutes throughout the day.

Night is the problem, since a sleeping bird cannot feed. Hummingbirds solve it by entering a state called torpor. Their body temperature falls by half, their heartbeat slows to about fifty beats a minute, and they burn only a small fraction of the energy they use by day. At dawn they shiver themselves warm and fly off to feed.

The main idea of the second paragraph is that hummingbirds:`,
    options: [
      `must drink nectar every ten or fifteen minutes during the day.`,
      `shiver at dawn in order to warm themselves before they fly.`,
      `have hearts that can beat more than a thousand times a minute.`,
      `survive the night without food by slowing their bodies down.`,
    ],
    correctAnswer: 3,
    explanation: `The second paragraph names a problem (a sleeping bird cannot feed) and its solution (torpor, which cuts energy use), so its main idea is surviving the night by slowing down. The feeding schedule and the daytime heart rate are true but come from the first paragraph, so they were not asked. Shivering at dawn is one closing detail (too narrow).`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Maple syrup season lasts only a few weeks at the end of winter, when nights are still freezing and days are mild. That swing in temperature pushes sap up through the trunk of the sugar maple. Producers drill a small hole in each tree and collect the thin, watery sap that drips out, which is only about two percent sugar. They then boil it for hours to drive off the water. It takes roughly forty gallons of sap to make one gallon of syrup.

Which of the following best summarizes the passage?`,
    options: [
      `Maple sap is thin and watery and contains only about two percent sugar.`,
      `Maple syrup season comes when nights are freezing and days are mild.`,
      `In late winter, producers collect maple sap and boil it into syrup.`,
      `Sugar maples are harmed when producers drill holes into their trunks.`,
    ],
    correctAnswer: 2,
    explanation: `The passage runs through the whole process: when the sap flows, how it is collected, and how it is boiled into syrup. The correct summary carries all three stages. The sugar content and the weather are each one detail (too narrow), and the passage never says that drilling harms the trees (added).`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In 2018 the town of Wexley announced that it would close its sixty-year-old public pool, which leaked and would cost too much to repair. A group of residents asked for one summer to try to save it. They raised money with swim-a-thons and a mural contest, and local plumbers and painters donated their weekends. By the next June the leaks were sealed and the pool reopened. Attendance that summer was the highest in twenty years, and the town has since put the pool back into its regular budget.

Which of the following best summarizes the passage?`,
    options: [
      `A town decided to close an old public pool that had begun to leak.`,
      `Plumbers and painters gave up their weekends to repair a town pool.`,
      `A town built a new pool after residents voted to replace the old one.`,
      `Residents gave money and labor to save a pool set to be closed.`,
    ],
    correctAnswer: 3,
    explanation: `The passage moves from the planned closing to the residents' effort to the reopening, and the correct summary covers that whole chain. The decision to close is only the beginning (incomplete), and the donated weekends are one detail (too narrow). No new pool was built and no vote is mentioned; the old pool was repaired (inaccurate).`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In 1952, a fisheries biologist noticed salmon returning in unusual numbers to a stream that had been nearly empty for decades. Tracing the change upstream, she found that a lumber company had removed an old log dam the year before. Her report persuaded the state to survey other abandoned dams, and over the next twenty years more than forty were taken out. Several of those rivers now support some of the region's largest salmon runs.

The passage is primarily concerned with:`,
    options: [
      `how one biologist's observation led to the removal of many dams`,
      `why a lumber company first built a log dam across the stream`,
      `how removing the dams harmed the region's lumber industry`,
      `how salmon find the streams in which they hatched`,
    ],
    correctAnswer: 0,
    explanation: `The passage is a chain: an observation, its cause traced to a removed dam, a report, a statewide survey, and dozens of removals, so the umbrella names the whole chain. The passage never explains why the dam was built, it never says the removals hurt the lumber industry, and it does not describe how salmon navigate.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A tool library works the way a book library does. Members pay a small yearly fee, borrow a drill or a ladder for a week, and bring it back. Most collections are built from donations and run by volunteers out of a garage or a church basement.

The idea has spread quickly, and savings are only part of the reason. A survey of members in twelve cities found that half had met a neighbor for the first time at the lending desk. Many stayed for repair classes. Organizers say the tools get people in the door, and the company keeps them coming back.

The main idea of the first paragraph is that tool libraries:`,
    options: [
      `lend tools to members much the way libraries lend books.`,
      `have spread quickly because they bring neighbors together.`,
      `are usually housed in a garage or in a church basement.`,
      `save their members more money than any other service does.`,
    ],
    correctAnswer: 0,
    explanation: `The first paragraph explains what a tool library is and how it works: a fee, a loan, a return, like a book library. The choice about bringing neighbors together is the point of the second paragraph and of the passage as a whole, so it was not asked. The garage and basement are one detail, and the passage never compares the savings with those of other services.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Every morning since 1994, photographer Hal Brandt has set his tripod on the same paint mark at the corner of Fifth and Alder and taken one picture facing north. He uses the same lens and never crops the result.

Viewed one at a time, the pictures seem identical. Viewed in sequence, they show a different street. A hardware store becomes a cafe and then a bank; a sapling rises past the second-floor windows; the cars grow rounder and then taller. Brandt says no one on the corner noticed any of it happening, himself included. The series makes visible a kind of change too slow to be seen in a day.

The main idea of the second paragraph is that Brandt's series:`,
    options: [
      `has been made from one marked spot with the same lens since 1994.`,
      `records a hardware store that became a cafe and later a bank.`,
      `reveals gradual change that people fail to notice as it happens.`,
      `proves that city streets were more attractive in earlier decades.`,
    ],
    correctAnswer: 2,
    explanation: `The second paragraph contrasts single pictures with the sequence and ends by stating its point: the series shows change "too slow to be seen in a day." Brandt's method is true but is the first paragraph, so it was not asked. The hardware store is one of three examples (too narrow), and nothing in the passage judges the street's earlier look.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `For most of the twentieth century, scientists studied bird migration by banding: they clipped a numbered ring to a bird's leg and hoped someone would find the bird again. Fewer than one band in a hundred was ever recovered, so routes had to be guessed from scattered points. Tracking tags light enough for a songbird to carry changed that. A tag records where the bird is every day of its journey. The first results overturned old assumptions. Some small birds, it turned out, cross open ocean for three days without landing, a flight no one had thought possible for an animal that weighs less than a coin.

Which of the following best summarizes the passage?`,
    options: [
      `Banding rarely worked, because fewer than one band in a hundred was recovered.`,
      `Light tags replaced the guesswork of banding and revealed surprising flights.`,
      `Some small songbirds can cross open ocean for three days without landing.`,
      `Tracking tags have shown that the older maps of bird routes were accurate.`,
    ],
    correctAnswer: 1,
    explanation: `The passage has three stages: the old method and its weakness, the new tags, and what the tags revealed. The correct summary carries all three. The recovery rate covers only the first stage and the ocean crossing only the last (each incomplete). "The older maps of bird routes were accurate" changes a fact: the results "overturned old assumptions", so the older picture was not confirmed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Rooftop beehives have become a popular way for city residents to help pollinators. In one large city, the number of registered hives tripled in ten years.

Ecologist Petra Lund doubts that the hives are helping. A single honeybee hive can gather the pollen that would feed thousands of wild bees, and a city's flowers are limited. In neighborhoods where Lund counted the most hives, she found the fewest species of wild bees. Honeybees, she notes, are farm animals whose numbers are in no danger.

Lund advises well-meaning residents to plant flowers instead and to leave bare ground where wild bees can nest.

The main idea of the second paragraph is that:`,
    options: [
      `residents who want to help pollinators should plant flowers instead.`,
      `added honeybee hives may harm wild bees by competing for their food.`,
      `one honeybee hive gathers pollen that could feed thousands of wild bees.`,
      `honeybees have now driven wild bees out of every large city.`,
    ],
    correctAnswer: 1,
    explanation: `The second paragraph never states its point in one sentence; add its pieces up: hives take a great deal of pollen, flowers are limited, and wild species are fewest where hives are densest. Together they say that more hives may hurt wild bees. The advice to plant flowers is the third paragraph, so it was not asked. The pollen figure is one piece of the case (too narrow), and "every large city" is extreme: Lund counted in some neighborhoods.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Early European mapmakers disliked empty space. Where their knowledge ran out, they drew sea serpents, invented mountain ranges, or lettered in the names of kingdoms known only from rumor. A full map looked like a confident one.

By the 1700s a few mapmakers had begun to do something bolder: they left the unknown regions white. Buyers at first complained that such maps looked unfinished. But a blank said plainly what the serpents had hidden, that no one had yet been there to look. Explorers and the societies that paid for them studied those white patches closely, and expeditions were soon planned to fill them in.

The main idea of the second paragraph is that blank spaces on maps:`,
    options: [
      `honestly marked what was unknown and so invited exploration.`,
      `were filled by early mapmakers with serpents and rumored kingdoms.`,
      `led many buyers to complain that the new maps looked unfinished.`,
      `showed that later mapmakers knew less than earlier ones had known.`,
    ],
    correctAnswer: 0,
    explanation: `The second paragraph turns on "But": after the buyers' complaint, it says a blank admitted plainly what was not known, and that the admission drew explorers. The correct choice joins both halves. The serpents belong to the first paragraph (not asked), the complaint is the point granted before the turn (too narrow), and the later mapmakers did not know less; they stopped hiding what nobody knew.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `For one year the Calloway Museum dropped its twelve-dollar ticket and let visitors pay whatever they wished. Attendance rose by sixty percent. The average visitor, however, paid less than four dollars, so the museum's income from admissions ended the year almost exactly where it had started. What changed was the audience: surveys showed twice as many first-time visitors and many more families from nearby neighborhoods. The director, Ana Reyes, told the board that the policy should stay. It had not made money, she said, and it had not lost any, but it had made the museum belong to more people.

Which of the following best summarizes the passage?`,
    options: [
      `A pay-what-you-wish year left income flat but broadened the audience, so the director advised keeping it.`,
      `A pay-what-you-wish year raised both attendance and income, so the director advised keeping it.`,
      `A pay-what-you-wish year drew more visitors who each paid less, so the director advised ending it.`,
      `A pay-what-you-wish year doubled the number of first-time visitors, the museum's surveys showed.`,
    ],
    correctAnswer: 0,
    explanation: `An accurate summary needs three things: income stayed level, the audience widened, and the director wanted the policy kept for that second reason. One choice changes a fact by saying income rose, and another reverses the outcome by saying the director ended the policy. The choice about first-time visitors is true but incomplete: it leaves out the income and the decision.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The song that made Odile Marchetti famous, "Low Water," has been recorded by more than two hundred singers. Few of them know that she wrote it last and almost left it off her only album. She had spent the winter of 1961 recording eleven songs about the river towns of her childhood. The producer said the album felt unfinished. Marchetti went home, wrote "Low Water" in an evening, and recorded it the next morning in a single take. She thought it too plain. The producer placed it first.

Which of the following best summarizes the passage?`,
    options: [
      `Marchetti wrote "Low Water" first and then built an album of river songs around it.`,
      `Marchetti's producer wrote "Low Water" when he felt that her album was unfinished.`,
      `Marchetti's best-known song was a late addition that she herself undervalued.`,
      `Marchetti recorded "Low Water" the next morning, and she did it in a single take.`,
    ],
    correctAnswer: 2,
    explanation: `The passage opens with the song's fame and then goes back in time: it was written last, in an evening, and Marchetti thought it "too plain." The correct summary joins the fame, the late arrival and her low opinion. Saying she wrote it first reverses the order of events, the producer asked for more but did not write the song (inaccurate), and the single take is one detail (too narrow).`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3 — Focus and Theme in Literary Narrative ─────────────────────────
  {
    question: `For her first month at the new school, Dana ate lunch alone in the library, telling herself she preferred the quiet. Then the librarian asked her to help shelve returned books during lunch, and a boy from her science class, also a volunteer, began quizzing her on call numbers. By November the two of them had recruited three more helpers, and their table had become the loudest one the librarian allowed.

Which choice best states the main idea of the passage?`,
    options: [
      `A librarian struggles to keep students quiet at lunch`,
      `A student prefers spending her lunches alone`,
      `A lonely student finds friends through a library job`,
      `A boy teaches a new student the library's call numbers`,
    ],
    correctAnswer: 2,
    explanation: `In a narrative the main idea is what changes and why: Dana goes from eating alone to sitting at a lively table because the shelving job brought her companions. The librarian allows the noise rather than struggling against it, Dana's claimed preference for quiet is the starting point the story moves past, and the call-number quizzing is one detail.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Sam baited his little sister's hook for her, then made her do the next one herself. "Thumb here," he said, in the voice their father used. When her line jerked, he kept his hands in his pockets, though it cost him something, and told her to reel slowly. The fish was barely longer than her hand. She held it up, shrieking, and Sam found he was grinning as widely as she was. He had caught bigger fish himself that summer and had not felt half so tall.

The passage mainly focuses on:`,
    options: [
      `the correct way to bait a hook and reel in a fish.`,
      `Sam's pride in teaching his sister to catch a fish.`,
      `a sister's fear of handling the fish she has caught.`,
      `Sam's wish to catch a bigger fish than his father.`,
    ],
    correctAnswer: 1,
    explanation: `The details follow Sam: he teaches, holds back from helping, and ends up grinning and feeling taller than his own catches ever made him. The focus is his pride in her success. The fishing steps are the surface topic, the sister shrieks with delight and holds the fish up (contradicted), and no contest with the father appears anywhere.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `On the last evening, Mrs. Okafor swept the store twice. She straightened cans that no one would buy and wiped the counter her father had built, pressing her palm flat on the worn spot beside the register. The new owners were coming at nine the next morning. At closing time she turned the sign around, then turned it back and stood a while longer in the doorway with the lights on. A neighbor waved from across the street. She waved, and still did not reach for the switch.

The passage mainly focuses on Mrs. Okafor's:`,
    options: [
      `reluctance to let go of the store on her final night.`,
      `anger at the new owners who are taking over the store.`,
      `friendship with a neighbor who lives across the street.`,
      `habit of sweeping and tidying the store every evening.`,
    ],
    correctAnswer: 0,
    explanation: `Sweeping twice, touching the worn counter, turning the sign back and not reaching for the switch all show someone putting off an ending. Nothing shows anger at the new owners (unsupported). The neighbor's wave is one moment (too narrow), and this is the "last evening", so the sweeping is a farewell, not a description of routine.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Tomas told his mother the cat had knocked the vase off the shelf. She believed him, which made it worse. At dinner he could not finish his rice. That night the lie sat on his chest like a stack of books, and he lay awake listening to the cat purr at the foot of his bed. In the morning he said it all in one breath. His mother was quiet, then handed him the broom. He swept up the last slivers, and for the first time since the crash he felt hungry.

Which of the following best states a central theme of the passage?`,
    options: [
      `Parents always know when their children are lying.`,
      `Pets are often blamed for accidents they did not cause.`,
      `A broken vase can be swept up but never repaired.`,
      `Admitting a wrong can lift the weight of hiding it.`,
    ],
    correctAnswer: 3,
    explanation: `The lie costs Tomas his appetite and his sleep, and both return once he confesses. Stated without the names: owning up relieves the burden of concealment. His mother believed the lie, so "parents always know" is contradicted as well as too sweeping. The blamed cat and the swept-up vase are plot details, not ideas the story develops.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Mara had promised herself she would not cry at the airport. She checked her brother's boarding pass twice, straightened his collar though he swatted her hand away, and reminded him for the third time to call when he landed. When the security line finally swallowed him, she stood at the window long after his plane had become a speck, still holding the granola bar he had refused to take.

Which choice best describes the main focus of the passage?`,
    options: [
      `Mara's irritation that her brother keeps refusing her travel advice`,
      `The confusion and long lines that travelers face at busy airports`,
      `Mara's effort to hide how deeply she will miss her departing brother`,
      `A younger brother's excitement about taking his first plane trip`,
    ],
    correctAnswer: 2,
    explanation: `Mara's promise not to cry, her fussing over details, and her long wait at the window all point to sadness she is trying to manage, which ties the whole passage together. Her brother does swat her hand away, but the passage dwells on her feelings, not on irritation. Airport crowds are never described, and nothing says this is the brother's first flight or shows his excitement.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Renee and I had not seen each other in nine years, and we hugged in the cafe doorway like people in a photograph. She asked about my job. I asked about her children. We both said how little the other had changed. When the coffee came, I started to tell her the story about the canoe, our story, and saw her smile hold politely while she tried to place it. I finished it quickly. We split the bill, promised to do this again soon, and I watched her check her phone before she reached the corner.

The passage mainly focuses on the narrator's:`,
    options: [
      `pleasure at reviving an old friendship after nine years.`,
      `curiosity about Renee's job, her children and her new life.`,
      `dawning sense that a once-close friendship has faded.`,
      `resentment that Renee looked at her phone during the meal.`,
    ],
    correctAnswer: 2,
    explanation: `The details are polite and hollow: a hug "like people in a photograph", routine questions, and a shared story that Renee cannot place, which the narrator then hurries through. They add up to the narrator realizing the closeness is gone. Pleasure at a revived friendship is reversed. The questions about job and children are one moment, and Renee checks her phone only after leaving, with no resentment stated.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `My grandmother was eighty-one the spring she made me help her plant the walnut. I was fourteen and did the arithmetic out loud: the tree would not bear for ten years and would not give real shade for thirty. "Dig," she said. She tamped the soil with the heel of her shoe and watered the stick of a thing as carefully as if it were already grand. The walnuts on her own kitchen table, she mentioned, came from a tree her grandfather had planted. I dug the hole a little wider.

Which of the following best states a central theme of the passage?`,
    options: [
      `Young people rarely have the patience that gardening requires.`,
      `Some work is worth doing for the sake of those who come later.`,
      `Walnut trees take about ten years before they begin to bear.`,
      `The old always understand the natural world better than the young.`,
    ],
    correctAnswer: 1,
    explanation: `The grandmother plants a tree she will not live to see grown, and she eats walnuts from a tree her own grandfather planted; the narrator answers by digging wider. Without the names: some work is done for those who follow. The ten-year wait is a plot detail. The two statements about the young and the old are sweeping claims ("rarely", "always") that one afternoon with one grandmother does not show.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In my second month at the shop, Mr. Ferrant handed back a drawer I had finished. "The back," he said. I told him the back faced the wall of the cabinet and that no customer would ever see it. He nodded as if I had made a fair point and went on waiting. I sanded the back. Years later, with a shop of my own, I pulled a drawer from a cabinet I had built and ran my thumb along the hidden side before I knew what I was checking for.

Which of the following best states a central theme of the passage?`,
    options: [
      `Real care in one's work extends to what no one sees.`,
      `Customers always inspect the hidden parts of furniture.`,
      `Apprentices should never question a teacher's requests.`,
      `The back of a drawer faces the inside wall of a cabinet.`,
    ],
    correctAnswer: 0,
    explanation: `Mr. Ferrant insists on finishing a surface nobody will see, and years later the narrator checks the hidden side out of habit: the standard has become their own. That is care that reaches the unseen. The narrator says no customer would ever see the back, which contradicts the choice about customers. The narrator does question the request and is not punished for it, and the drawer's position is a plot detail.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `I had quit Mrs. Varga's lessons at fifteen, after six years of her pencil tapping the stand and her one word of praise, which was "again." When I visited at thirty, mostly out of duty, she was slower but no softer. She corrected my posture on her sofa. Then she went to find her glasses, and I saw the shelf: a row of recital programs, every one I had played in, the corners squared, my name underlined in each in her hard pencil. She came back and asked whether I still practiced. I heard, for the first time, what the question had always meant.

The passage mainly focuses on the narrator's:`,
    options: [
      `lasting bitterness about six years of harsh piano instruction.`,
      `regret at having given up the piano at the age of fifteen.`,
      `surprise at how much an aging teacher has declined.`,
      `new understanding of a teacher's care behind her severity.`,
    ],
    correctAnswer: 3,
    explanation: `The change comes at the shelf: the saved programs with the narrator's name underlined show that the stern teacher valued her student, and the last sentence says the narrator now hears her question differently. Bitterness is where the narrator starts, not where the passage ends (reversed). Regret about quitting is never expressed, and Mrs. Varga is "slower but no softer", so decline is not what surprises the narrator.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The man from the marina offered Aldo twice what the boat was worth. She leaked at the stern, and her engine was older than the man himself. Aldo listened, nodded, and poured them both coffee from the dented thermos that lived under the seat. Painted inside the cabin door, where no buyer would look, were two sets of initials and a year. He and Rosa had hauled nets from this deck for thirty-one seasons. "She is not for sale," he said, kindly enough, and went back to scraping the rail.

Which of the following best states a central theme of the passage?`,
    options: [
      `Wealthy buyers always take advantage of those with less.`,
      `What a thing means to someone can outweigh any price.`,
      `An old boat costs more to repair than it is worth to keep.`,
      `People who grow old inevitably come to fear all change.`,
    ],
    correctAnswer: 1,
    explanation: `Aldo never explains his refusal; the passage does it for him with the initials, the year and the thirty-one seasons with Rosa. The boat's meaning to him is worth more than double its market value. The buyer offers a generous price and is treated kindly, so he is not taking advantage. Nothing shows Aldo fearing change, and "always" and "inevitably" are sweeping. The repair cost is never weighed.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The judges called Keiko's name, and the gym applauded. Her bridge of drinking straws had held eleven bricks, three more than any other. The triangle bracing was what had done it, and the bracing had been Lin's idea, sketched on a napkin in October before Lin moved away. Keiko had meant to mention that on the entry form. Onstage she held the ribbon by its edge. Her father took a picture. In it she is looking not at the camera but at the napkin-colored square of light the window threw on the floor.

Which of the following best states a central theme of the passage?`,
    options: [
      `Hard work on a project is always rewarded in the end.`,
      `Close friends inevitably turn into rivals over time.`,
      `A win that rests on unshared credit can feel hollow.`,
      `Triangle bracing lets a straw bridge hold more bricks.`,
    ],
    correctAnswer: 2,
    explanation: `Keiko wins, yet she holds the ribbon "by its edge" and looks away from the camera toward a patch of light that recalls Lin's napkin. The details show a victory spoiled by credit she did not give. The saying about hard work fits a story of earned success, which this is not. Lin is an absent friend, not a rival, and the bracing is a plot detail.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${CEILING_PASSAGE}

Which of the following best states the main idea of the passage?`,
    options: [`The changes made to the ceiling over time are part of what it is, not damage to clear away.`, `Restorers should find out how old each layer of a painting is before they remove any of it.`, `Corrin's patient cleaning finally uncovered the hand that the first painter had given the angel.`, `Earlier restorers did so much harm to the ceiling that little of value is left for visitors to see.`],
    correctAnswer: 0,
    explanation: `The passage begins with the question everyone asks, what is original, and ends with Corrin rejecting it: the ceiling "that people have been unable to leave alone" is "the painting now." Dating the layers is something she does, but her point is not a rule for removing them, since she leaves them in place. She says that the original "is not hiding under the others," so nothing was uncovered. The lost blue is one harm, not a verdict on the whole ceiling.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${CEILING_PASSAGE}

Which of the following best summarizes the second paragraph?`,
    options: [`Corrin worked out which of the four hands had been made by the ceiling's first painter.`, `A bishop and the villagers quarreled for years over which way the angel ought to point.`, `One angel's repainted hand records what different people wanted from the ceiling.`, `Corrin took photographs that showed an angel with four left hands stacked like pages.`],
    correctAnswer: 2,
    explanation: `Each hand in the paragraph comes with a reason: the plague year, the bishop, the restorer who thought he was finding the first. Together they show people reshaping the angel for their own needs. The photographs and the four hands are only the starting detail. The paragraph says that Corrin "did not choose among them," and the bishop's change came after the villagers' change, with no quarrel described.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-main-idea-summary-act')
