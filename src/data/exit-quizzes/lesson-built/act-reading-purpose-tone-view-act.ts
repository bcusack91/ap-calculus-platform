/**
 * Exit-quiz pool for the ACT Reading lesson "Purpose, Tone & Point of View" (primary
 * purpose, purpose of a detail, tone and attitude, mixed tones and irony, narrator's
 * point of view, the author's view versus reported views), written from the 3-part
 * lesson and tagged by exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const LIBRARY_PASSAGE = `The city has installed a machine in the central library that can find any of its two million volumes in ninety seconds. I have watched it work, and I would be ashamed to say for how long. An arm glides down an aisle no person can enter, stops, and draws out a single gray box from a wall of gray boxes. The director, showing visitors around, likes to say that no book will ever be lost again.

I believe him. I also remember how I came by the book that made me a historian, which I was not looking for. It had been put back on the wrong shelf, among the railway timetables, by someone in a hurry whose name I would give a good deal to know. In the new building it could not happen. The machine does not misplace things, and readers do not wander, since there is nowhere now to wander; one sits at a screen, asks for what one already knows the name of, and gets it.

None of this is an argument against the machine. The old stacks were damp, and students waited two days for books that nobody could find. Ninety seconds is a marvel, and the people who say otherwise have mostly never had a deadline. But when the director's visitors ask him what the machine cost, he tells them the price, and I notice that he believes he has answered the question.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — Why the Author Wrote It ─────────────────────────
  {
    question: `A volcano's eruption style depends largely on its magma. Thick, silica-rich magma traps gas until pressure builds and the volcano explodes violently. Thin, runny magma lets gas escape easily, so it tends to pour from the vent in streams of lava rather than bursting out.

The author's main purpose in the passage is to:`,
    options: [
      `persuade readers to avoid volcanoes that have thick magma.`,
      `explain why some volcanoes stay quiet for many centuries.`,
      `entertain readers with a dramatic story of an eruption.`,
      `explain how a volcano's magma affects the way it erupts.`,
    ],
    correctAnswer: 3,
    explanation: `The passage presents cause-and-effect facts about two kinds of magma in a neutral way, so its purpose is to explain how magma shapes an eruption. A choice about volcanoes staying quiet has the right verb but the wrong subject, since the passage never discusses dormant periods. The passage never tells readers what to do and tells no story about a particular eruption, so it neither persuades nor entertains.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Our city spends millions each year widening roads, only to see traffic return within months. It is time to admit that more lanes simply invite more cars. A fraction of that money, invested in frequent and reliable buses, would move more people and leave our streets calmer.

The author's primary purpose in the passage is to:`,
    options: [
      `argue that the city should shift road money toward better bus service.`,
      `explain the engineering steps the city follows when it widens roads.`,
      `describe how traffic patterns change over a typical day in the city.`,
      `compare the costs of road projects in several cities across the country.`,
    ],
    correctAnswer: 0,
    explanation: `Phrases such as "It is time to admit" and the claim that bus money "would move more people" show the author is trying to convince readers of a policy change, which is a persuasive purpose. The passage does not walk through engineering steps or daily traffic patterns, and it discusses only one city, so it makes no comparison across cities.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The summer I turned ten, my uncle Teodor taught me to row. He would not let me touch the oars for the first three days. Instead I sat in the bow and watched his hands, and he made me say aloud when the blades went in and when they came out. On the fourth day he handed me the oars and lay back with his hat over his face. I rowed us in a slow circle for an hour. He never said a word about it, but that evening he let me tie up the boat.

The main purpose of the passage is to:`,
    options: [
      `explain the correct technique for rowing a small boat.`,
      `argue that children should be taught to row early.`,
      `recount a memory of learning a skill from a relative.`,
      `criticize an uncle for being a slow and silent teacher.`,
    ],
    correctAnswer: 2,
    explanation: `The passage tells one personal story in order ("the summer I turned ten," "on the fourth day"), so the verb is "recount" and the subject is the memory of being taught. "Explain the correct technique" has the wrong verb, because the passage gives no instructions a reader could follow. Nothing argues for a policy about children, and letting the narrator tie up the boat reads as quiet approval, not grounds for criticism.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `It is often said that people in medieval Europe believed the earth was flat until Columbus proved otherwise. In fact, educated people of the Middle Ages generally accepted that the earth was round; scholars had estimated its size centuries earlier, and textbooks used in medieval universities described a spherical world. The flat-earth story appears to have spread much later, in nineteenth-century writing about the period.

The main purpose of the passage is to:`,
    options: [
      `explain how medieval scholars measured the earth's size`,
      `celebrate Columbus's role in proving the earth was round`,
      `compare medieval and modern university textbooks`,
      `question a common belief about medieval thought`,
    ],
    correctAnswer: 3,
    explanation: `The passage opens with "It is often said" and answers with "In fact," the pattern of a passage that pushes back against a popular belief. The scholars' estimates are mentioned without any account of method, the passage denies rather than celebrates the idea that Columbus proved the earth round, and modern textbooks never come up.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Few visitors to the Port Aldry lighthouse notice the small brass plate beside the door. It names Henrika Sol, who kept the light from 1891 to 1926 after her husband, the official keeper, lost his sight. The harbor board went on paying him and listing him in its reports. Sol climbed the 112 steps twice a night for thirty-five years, and in that time no ship was lost on the Aldry rocks. The board's records mention her once, in a note about the cost of lamp oil.

The main purpose of the passage is to:`,
    options: [
      `explain how a lighthouse lamp was fueled and maintained.`,
      `criticize a keeper for failing to do his own job.`,
      `call attention to a woman whose work went largely unrecognized.`,
      `describe the dangers ships faced on the Aldry rocks.`,
    ],
    correctAnswer: 2,
    explanation: `"Few visitors… notice" at the start and the single mention in the board's records at the end frame the whole passage as bringing an overlooked person into view. Lamp oil and the Aldry rocks each appear in one sentence, so those subjects are too narrow. The husband lost his sight, and the passage does not blame him, so "criticize" is the wrong verb.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `In 1998 the chemist Rolan Achterberg set out to make a stronger glue for aircraft panels. What he produced instead was a paste so weak that it peeled away at a touch, and he shelved it. Nine years later, a colleague restoring old manuscripts needed exactly that: something that would hold a torn page in place and come off without a mark. Achterberg's failure is now in use in archives on four continents. He keeps a jar of it on his desk, he says, to remind himself that a result is only useless until someone asks a different question.

The main purpose of the passage is to:`,
    options: [
      `explain the chemistry that makes some glues weaker than others.`,
      `describe the methods archives use to restore manuscripts.`,
      `argue that aircraft makers should test glues more carefully.`,
      `show how a failed result can prove valuable in another setting.`,
    ],
    correctAnswer: 3,
    explanation: `The story runs from failure to an unexpected use and ends on its lesson, that "a result is only useless until someone asks a different question," so the purpose is to show the value a failure can have. No chemistry is explained, so that choice has the wrong subject. Manuscript repair and aircraft panels are each one step in the story, which makes those choices too narrow, and nothing is argued about testing.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The usual account of the Marlow canal holds that it was dug in the 1790s to carry coal, and that the railways killed it within fifty years. Both halves of the story are tidy, and both leave something out. Company ledgers show that in its first decade the canal carried more grain and lime than coal; farmers, not mine owners, had pressed hardest for it. And the canal did not die in the 1840s. Traffic fell, but barges went on hauling bricks and manure along it until 1921, long after the last history of the canal had declared it finished.

The main purpose of the passage is to:`,
    options: [
      `argue that canals served farmers better than railways ever did.`,
      `complicate the familiar story of a canal's origin and decline.`,
      `explain why the railways drew coal traffic away from the canal.`,
      `recount the daily work of barge crews on the canal until 1921.`,
    ],
    correctAnswer: 1,
    explanation: `"Both halves of the story are tidy, and both leave something out" announces what the author is doing: correcting the usual account on two points, why the canal was dug and when it ended. The choice about farmers and railways is unsupported, since the passage never compares how well each served anyone. The passage does not explain how railways took the coal traffic, and barge crews appear in one clause, so those subjects are wrong or too narrow.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Each spring, volunteers in the town of Ashford carry toads across a two-lane road that separates the woods where the toads spend the winter from the pond where they breed. Last year, forty volunteers moved more than 6,000 toads in three weeks. A tunnel under the road would make the job unnecessary, but the county has twice rejected it as too expensive.

The author most likely includes the figure of 6,000 toads in order to:`,
    options: [
      `prove that the toad population is falling quickly`,
      `show the scale of the volunteers' yearly effort`,
      `argue that the county should pay the volunteers`,
      `explain the method volunteers use to count toads`,
    ],
    correctAnswer: 1,
    explanation: `The large number, moved by forty people in three weeks, emphasizes how much work the crossing takes, which also gives weight to the mention of a tunnel. A single year's figure cannot show a falling population, the passage proposes a tunnel rather than paying volunteers, and it never describes how the toads are counted.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Some animals survive winter by doing almost nothing. The wood frog is the extreme case. As the temperature drops, it burrows under leaves and lets itself freeze: its heart stops, its breathing stops, and as much as two-thirds of the water in its body turns to ice. A sugar made in its liver keeps the cells themselves from freezing solid. In spring the frog thaws, and within a day it is hopping toward the nearest pond.

The author most likely mentions the wood frog in order to:`,
    options: [
      `give a striking example of surviving winter by inactivity.`,
      `argue that frogs are tougher than animals that migrate.`,
      `explain why ponds freeze later than the ground around them.`,
      `warn that cold winters are putting wood frogs in danger.`,
    ],
    correctAnswer: 0,
    explanation: `The first sentence makes a general claim and the second introduces the frog as "the extreme case," so the frog is the example that makes the claim vivid. No migrating animals are compared and nothing is said about when ponds freeze, so those choices are unsupported. The frog thaws and hops away unharmed, which contradicts the idea that winter endangers it.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Each spring, the town of Brenner holds a frog-jumping contest that draws visitors from three states. Behind the festivities, however, the frogs' wetland habitat has shrunk by half since 1980. Last year's winning frog, a bullfrog named Rocket, leaped nearly eighteen feet, but biologists warn that within a generation there may be no local frogs left to enter.

The author most likely mentions Rocket's winning leap in order to:`,
    options: [
      `prove that frogs from the Brenner wetland are the region's best jumpers.`,
      `contrast the contest's celebration of frogs with the threat to their survival.`,
      `shift the focus of the passage from habitat loss to the rules of the contest.`,
      `suggest that the contest itself is the main cause of the wetland's decline.`,
    ],
    correctAnswer: 1,
    explanation: `The sentence pairs Rocket's impressive leap with the warning that local frogs may soon disappear, so the detail sharpens the contrast between the festival and the habitat crisis. The passage compares Rocket with no frogs from other places, and it never discusses contest rules. It blames shrinking habitat, not the contest, for the threat to the frogs.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Residents of Tull Harbor are proud that their fishing fleet has landed roughly the same tonnage of cod every year since 1990, and they cite it as proof that the stock is healthy. The marine biologist Dalia Okoro reads the same figure differently. In 1990 the fleet had fourteen boats and fished within sight of land. Today it has thirty-one, equipped with sonar, and they travel up to two hundred miles to fill their holds. A steady catch, Okoro argues, can hide a falling population for years, right up to the season when the nets come back empty.

The author most likely includes the number of boats in 1990 and today in order to:`,
    options: [
      `show that the same catch now takes far more effort to land.`,
      `prove that the harbor's fishing industry is growing richer.`,
      `suggest that sonar ought to be banned on fishing boats.`,
      `explain why residents take such pride in their fishing fleet.`,
    ],
    correctAnswer: 0,
    explanation: `The boat counts sit between the residents' reading of the steady catch and Okoro's, and they supply her evidence: more than twice the boats, with sonar, going much farther for the same tonnage. A bigger fleet landing the same catch is not shown to be richer, so that choice is unsupported. No ban is proposed, which makes that choice extreme, and the residents' pride rests on the tonnage, not on the number of boats.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Mr. Abara had run the repair shop on Cask Street for forty-one years, and on his last day he opened at seven, as always. He fixed a kettle. He told a boy that the radio he had brought in was not worth the cost of the part, and then he fixed it anyway and charged him for the part alone. At six he swept the floor, though the new owners planned to tear it up on Monday. He hung the broom on its nail, straightened it, and turned the sign in the window.

The narrator most likely includes the detail that Mr. Abara swept a floor that was about to be torn up in order to:`,
    options: [
      `show that he had not been told about the new owners' plans.`,
      `suggest that he hoped the new owners would hire him back.`,
      `criticize him for wasting his effort on a pointless task.`,
      `reveal a pride in the work that had nothing to do with reward.`,
    ],
    correctAnswer: 3,
    explanation: `Every detail of the day shows the same habit: opening "as always," fixing a radio for the price of the part, straightening the broom. Sweeping a floor that will be torn up completes the picture of a man who does the job properly whether or not it pays. The word "though" presents the owners' plan as something known, so the choice about not being told is contradicted, and nothing hints at a hope of being rehired. The quiet, respectful telling rules out criticism.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The claim that octopuses are intelligent rests on solid ground. In laboratory tanks they unscrew jars, learn mazes, and recognize individual keepers, squirting water at the ones they dislike. It is worth remembering, though, that most of these studies involve fewer than a dozen animals of a single species, kept in conditions nothing like a reef. An octopus that opens a jar has shown that it can open a jar. Whether the feat reflects anything like the flexible problem-solving of a crow or a chimpanzee is a question the experiments were not designed to answer.

The author most likely mentions that the studies involve "fewer than a dozen animals of a single species" in order to:`,
    options: [
      `prove that octopuses are less intelligent than crows.`,
      `explain why octopuses are difficult to keep in tanks.`,
      `caution against drawing broad conclusions from them.`,
      `argue that such experiments ought to be abandoned.`,
    ],
    correctAnswer: 2,
    explanation: `"It is worth remembering, though" turns from the evidence to its limits, and the small samples are the first limit named, so the detail is a caution about how far the results reach. The author says the comparison with crows is unanswered, not that octopuses lose it, so "prove" is too strong. Abandoning the experiments is extreme for an author who calls the claim solidly grounded, and the difficulty of keeping octopuses is never discussed.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2 — Tone and Attitude ─────────────────────────
  {
    question: `Salt marshes form along sheltered coasts where rivers drop fine mud. Grasses that tolerate salt take root in the mud and slow the water further, so that each tide leaves a little more sediment behind. Over centuries the marsh surface rises. Channels cut through it carry seawater in and out twice a day, and the plants are arranged in bands according to how long each can stand being flooded.

The tone of the passage is best described as:`,
    options: [
      `alarmed and urgent`,
      `fond and nostalgic`,
      `objective and informative`,
      `doubtful and dismissive`,
    ],
    correctAnswer: 2,
    explanation: `The passage reports how a marsh forms without a single charged word, so its tone is objective. Nothing signals danger, which rules out alarm, and the author recalls no personal past, which rules out nostalgia. No claim is doubted or brushed aside.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `On summer evenings, the whole street gathered on the Okafors' porch. Someone always brought a guitar, the kids chased fireflies until their jars glowed, and Mrs. Okafor's lemonade never seemed to run out. The porch is gone now, replaced by a concrete parking pad, but I still slow down every time I pass that corner.

The narrator's tone in the passage is best described as:`,
    options: [
      `bitter and resentful`,
      `detached and clinical`,
      `anxious and fearful`,
      `wistful and nostalgic`,
    ],
    correctAnswer: 3,
    explanation: `The fond details of guitars, fireflies, and endless lemonade, together with the narrator still slowing down at the corner, show a gentle longing for the past. The narrator notes the parking pad without blaming anyone, so the tone is not bitter. The warm sensory detail rules out a detached tone, and nothing in the passage expresses worry or fear.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `I have eaten at the Lantern Café perhaps two hundred times, and I have never once been disappointed. The soup changes daily and is always better than it needs to be. The bread arrives warm. Mrs. Adeyemi, who has run the kitchen since 1994, remembers not only what you ordered last time but whether you finished it. If the café ever closes, I will consider moving to another town.

The author's attitude toward the Lantern Café is best described as:`,
    options: [
      `mild disappointment`,
      `cautious curiosity`,
      `cool detachment`,
      `wholehearted affection`,
    ],
    correctAnswer: 3,
    explanation: `"Never once been disappointed," "always better than it needs to be," and the joke about moving away are strong and entirely positive, so a strong positive choice fits. Disappointment has the wrong direction and is directly contradicted. Two hundred visits are not cautious curiosity, and the personal, playful voice is not detached.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The museum's new wing is a pleasure to walk through: the galleries are bright, the paintings finally have room to breathe, and the café overlooks the garden. It is a shame, then, that the wall labels are printed in type so small that most visitors will need to lean within inches of the wall to read them.

Which choice best describes the author's tone toward the new wing?`,
    options: [
      `pleased, apart from one complaint`,
      `disappointed, apart from praise for its café`,
      `pleased, especially with its wall labels`,
      `indifferent to its strengths and its flaws`,
    ],
    correctAnswer: 0,
    explanation: `"A pleasure to walk through" and the praise that follows set a positive tone, and "it is a shame" introduces a single complaint about the labels, so both halves of the key fit. The author praises far more than the café, the labels are the one thing criticized, and someone who judges the wing this closely is not indifferent.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The new arts center is a triumph of ambition over sense. Its glass atrium, which bakes visitors every summer, cost more than the library's entire budget for a decade, and its concert hall somehow manages to make a full orchestra sound like a distant radio.

The author's tone in the passage is best described as:`,
    options: [
      `warmly admiring`,
      `sharply critical`,
      `mildly nostalgic`,
      `neutral and objective`,
    ],
    correctAnswer: 1,
    explanation: `Word choices such as "over sense," "bakes visitors," and "a distant radio" mock the building's cost and design, so the tone is critical. The word "triumph" is used ironically, not as praise, so the tone is not admiring. The author does not look back fondly on the past, and the loaded diction rules out a neutral tone.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The city's plan to replace the riverside park with a parking garage has its logic: downtown shops need customers, and customers need somewhere to leave their cars. But the plan trades the city's only green space along the water for six hundred spaces that the city's own study says will sit half empty on weekdays. The council should look harder at the lots it already owns before paving over the park.

The author's attitude toward the parking-garage plan is best described as:`,
    options: [
      `bitter contempt`,
      `cautious support`,
      `reasoned disapproval`,
      `detached neutrality`,
    ],
    correctAnswer: 2,
    explanation: `The author grants the plan "has its logic" and then argues against it with evidence and a calm recommendation, so the direction is negative and the strength moderate. Contempt would need harsh, scornful language the passage lacks. The concession does not amount to support, since the author urges the council to reconsider, and taking a clear position rules out neutrality.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `My sister Inés was nine when she decided our family needed a newspaper. She typed it on our mother's old typewriter, charged each of us a quarter, and reported such breaking stories as "Dog Eats Sock, Recovers." When my father failed to pay for the third issue, she stopped delivery to his chair and taped an overdue notice to the refrigerator. I still have every copy.

The narrator's attitude toward Inés's newspaper is best described as:`,
    options: [
      `fond amusement`,
      `mild embarrassment`,
      `scornful mockery`,
      `serious admiration`,
    ],
    correctAnswer: 0,
    explanation: `The comic headline and the overdue notice show the narrator enjoying the memory, and keeping every copy shows fondness, so the tone is affectionate humor. Nothing suggests the narrator is embarrassed by the paper, humor paired with fondness is not mockery, and the playful details rule out a serious, solemn admiration.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The makers of the Somnia headband say that it improves sleep by playing soft tones timed to the wearer's brain waves, and they point to a study in which users reported feeling more rested. Perhaps so. The study followed twenty-two people for two weeks, had no comparison group, and was paid for by the company. It is possible that the headband works. It is also possible that people who spend three hundred dollars on a sleep device are inclined to report that they slept well.

The author's attitude toward the makers' claims is best described as:`,
    options: [
      `trusting acceptance`,
      `furious contempt`,
      `measured skepticism`,
      `complete indifference`,
    ],
    correctAnswer: 2,
    explanation: `"Perhaps so" and the list of the study's weaknesses set a doubtful direction, while "It is possible that the headband works" keeps the doubt mild and fair, so the skepticism is measured. Furious contempt has the right direction at the wrong strength, because the author never attacks the makers. Listing a study's flaws is not acceptance, and an author who weighs the evidence this closely is not indifferent.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `At nineteen I considered myself an expert on mountains, having climbed one. I explained to our guide, a woman who had led parties over the Kessin Pass for twenty-six years, that the weather would hold. I explained it at some length. She listened, nodded, and packed an extra tarpaulin. We spent that night under it, the four of us, while hail the size of walnuts came down on the pass, and she was kind enough not to say anything at all. I have since tried to notice when someone packs a tarpaulin.

The narrator's tone in describing their nineteen-year-old self is best described as:`,
    options: [
      `wry and self-critical`,
      `proud and defensive`,
      `bitter and ashamed`,
      `neutral and factual`,
    ],
    correctAnswer: 0,
    explanation: `"An expert on mountains, having climbed one" and "I explained it at some length" are dry jokes at the narrator's own expense, and the last sentence shows a lesson taken, so the tone is wry and self-critical. "Proud and defensive" misses the irony in the word "expert." Bitterness and shame are too strong for a story told with this light touch, and the humor rules out a neutral report.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `My grandmother's village has a new road, and everyone agrees it is a blessing. The trip to the clinic that once took her half a day by mule cart now takes forty minutes. The young people can reach the high school in town. And yet when I visited in the spring, the square where the old men used to sit was empty at noon; they were in town, I was told, or their sons had moved there. The road brought the world to the village, as promised. Nobody mentioned that it runs in both directions.

The narrator's attitude toward the new road is best described as:`,
    options: [
      `grateful, with pride in the village's growth.`,
      `appreciative, yet uneasy about what it costs.`,
      `resentful, with no sense of what it offers.`,
      `indifferent, since the narrator lives elsewhere.`,
    ],
    correctAnswer: 1,
    explanation: `The clinic and the high school are real benefits the narrator reports without irony, and "And yet" turns to the empty square and the closing line about a road that "runs in both directions," meaning people leave by it. Both halves of "appreciative, yet uneasy" fit. "Grateful, with pride" has a wrong second half, because the village is emptying, not growing. "Resentful" ignores the benefits the narrator lists, and the careful attention to the square is not indifference.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When the composer Lidia Marsh released an album built entirely from recordings of a single creaking gate, reviewers lined up to call it a prank. One wrote that he had heard better music from his refrigerator. It is a clever line, and it says more about the reviewer's patience than about the record. Listen past the first minute and the gate stops being a gate: Marsh slows it, layers it, and pitches it until it sounds by turns like a cello, a crowd, and a human voice. The album asks for forty minutes of attention. That is evidently more than some professionals can spare.

The author's attitude toward the reviewers who dismissed the album is best described as:`,
    options: [
      `respectful agreement`,
      `amused indifference`,
      `anxious uncertainty`,
      `pointed disapproval`,
    ],
    correctAnswer: 3,
    explanation: `The question names the reviewers, not the album. The author grants one of them "a clever line" and then says it shows his lack of patience, and the last sentence, "more than some professionals can spare," is a sharp, ironic rebuke. Respectful agreement stops at the concession and misses the turn. The author cares enough to answer the reviewers, so indifference fails, and nothing in the confident voice is anxious or uncertain.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `No one would call the Greyfield allotments beautiful. The sheds lean, the paths flood, and the water tap by the gate has dripped since before I was born. A developer has offered to replace the whole site with a landscaped park, complete with benches and a fountain, and the drawings are undeniably pretty. But a park is a place people walk through. On the allotments, a retired bus driver grows beans from seed his mother carried from Jamaica, and a six-year-old is learning that carrots come from the ground. I have seen the drawings. I will take the dripping tap.

The author's attitude toward the allotments is best described as:`,
    options: [
      `embarrassed by their shabby condition`,
      `loyal to them despite their flaws`,
      `eager to see them made into a park`,
      `undecided between them and the park`,
    ],
    correctAnswer: 1,
    explanation: `The first three sentences and the praise of the drawings are concessions; the turn comes at "But a park is a place people walk through," and the author ends on "I will take the dripping tap." The side an author ends on is the main attitude: loyalty, flaws admitted. "Embarrassed" and "eager for a park" both stop at the concessions. The final sentence states a choice, so the author is not undecided.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three years ago, divers planted two thousand fragments of staghorn coral on the dead reef off Point Maru. It would be easy to oversell what has happened since. About a third of the fragments died in the first warm summer, and the survivors cover an area smaller than a tennis court. But they are growing, which the old reef had not done in twenty years, and last spring a diver counted eleven species of fish among the branches where there had been two. No one on the project uses the word "recovery." They do, I notice, keep ordering more fragments.

The author's tone in the passage is best described as:`,
    options: [
      `triumphant celebration`,
      `resigned pessimism`,
      `guarded hopefulness`,
      `scornful disbelief`,
    ],
    correctAnswer: 2,
    explanation: `The author limits the good news first ("easy to oversell," a third died, a small area) and then turns at "But they are growing" to real gains, ending on the hint that the team keeps going. Positive direction, mild strength: guarded hope. Triumphant celebration is too strong for an author who avoids the word "recovery." Pessimism stops at the losses and ignores the turn, and nothing mocks the project.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3 — Whose View Is It? ─────────────────────────
  {
    question: `Grandmother Ines thought the city's new trolley was a noisy waste of money, and she said so at every Sunday dinner. I was nine, and to me the trolley was the most thrilling thing in the world; whenever I had a spare nickel, I rode it to the end of the line and back. Ines, I learned years later, had been riding it too, secretly, every Tuesday, to visit a friend across town.

The narrator's attitude toward the trolley as a child is best described as:`,
    options: [
      `thrilled enthusiasm`,
      `grudging tolerance`,
      `open disapproval`,
      `quiet indifference`,
    ],
    correctAnswer: 0,
    explanation: `The question asks about the narrator as a child, and calling the trolley "the most thrilling thing in the world" and riding it whenever she had a nickel show enthusiasm. Open disapproval is the grandmother's stated attitude, not the narrator's. Nothing suggests the young narrator merely put up with the trolley or ignored it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `At eleven, I was furious when my grandfather sold his fishing boat without telling me. I had spent every summer on it, and I refused to speak to him for a week, which he bore with the patience of a man who knew how long a week is at eleven. Looking back, I can see what I couldn't then: his hands had grown too stiff for the ropes, and he would rather lose the boat than admit it to me.

Which choice best describes how the narrator's attitude toward the sale differs between childhood and the present?`,
    options: [
      `indifferent then, and regretful now`,
      `furious then, and understanding now`,
      `understanding then, and bitter now`,
      `furious then, and still resentful today`,
    ],
    correctAnswer: 1,
    explanation: `The child was "furious," while the adult narrator, "looking back," sees the hidden reason for the sale and treats the grandfather with sympathy. The week of silence rules out childhood indifference, the child plainly did not understand at the time, and the adult's explanation of the grandfather's pride shows sympathy rather than lasting resentment.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Kwame had been told that his cousin Zuri would be staying for the summer, and he had already decided not to like her. She arrived with a suitcase full of books and a jar of beetles. By the second evening she had shown him how to tell a male stag beetle from a female, and by the end of the week he was getting up before sunrise to turn over logs with her. When his mother asked whether Zuri was any trouble, he said she was all right, and went back outside.

By the end of the week, Kwame regards Zuri with:`,
    options: [
      `the dislike he had planned to feel.`,
      `fear of her collection of beetles.`,
      `jealousy over his mother's attention.`,
      `a liking he does not openly admit.`,
    ],
    correctAnswer: 3,
    explanation: `Kwame's actions show his attitude: he gets up before sunrise to hunt beetles with Zuri, which is liking, while his words ("she was all right") understate it. The planned dislike describes Kwame before she arrived, so it answers for the wrong time. He joins the beetle hunting, which contradicts fear, and nothing suggests jealousy.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Some gardeners swear that talking to plants makes them grow faster. Botanists have tested the idea, and the results are not encouraging: in controlled trials, plants that were spoken to daily grew no faster than plants left in silence. What does help is the attention that comes with the talking. A gardener who visits a plant every day to chat is also a gardener who notices dry soil, pests, and yellowing leaves before they become serious.

In the passage, the belief that talking to plants makes them grow faster is held by:`,
    options: [
      `some gardeners, but not the author.`,
      `the botanists who ran the trials.`,
      `the author, but not the gardeners.`,
      `the author and the botanists alike.`,
    ],
    correctAnswer: 0,
    explanation: `"Some gardeners swear" tags the belief as theirs. The author then reports trials that found no effect and gives a different explanation (daily attention), so the author does not share the belief. The botanists' trials counted against it, so the choices that assign the belief to the botanists or to the author are contradicted.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Ama watched her brother cross the stage and wondered whether anyone else could tell he was terrified. To the audience he must have looked calm: he bowed, adjusted the bench, and placed his hands on the keys without hurry. But she had seen him at breakfast, pushing eggs around his plate, and she knew that the slow way he smoothed his jacket was the thing he did before a dentist's drill. She gripped the program until it creased. Then he began to play, and she forgot to breathe.

The passage is told from the point of view of:`,
    options: [
      `the brother, describing his own fear on stage.`,
      `a narrator limited to Ama's thoughts and feelings.`,
      `a narrator who knows what the audience thinks.`,
      `Ama herself, speaking in the first person.`,
    ],
    correctAnswer: 1,
    explanation: `The passage says "she" and "her," so it is third person, and the only mind it enters is Ama's: she "wondered," she "knew." The brother's fear is reported as Ama reads it, never from inside him. "He must have looked calm" is Ama's guess about the audience, not knowledge of their thoughts, and no "I" appears, so it is not first person.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Advocates of year-round schooling argue that the long summer break causes students to forget what they have learned, and test scores do dip each autumn. Opponents reply that summer is when children learn things no classroom teaches. Both sides tend to speak as if the calendar were the whole question. The districts that have narrowed the autumn dip most, however, kept their summers and changed what happens in them, opening libraries and funding reading programs in the neighborhoods where the losses were greatest. The length of the break seems to matter less than what a child can reach during it.

With which statement would the author of the passage most likely agree?`,
    options: [
      `The summer break should be ended in every district.`,
      `Summer teaches children more than classrooms can.`,
      `Access in summer matters more than the break's length.`,
      `Autumn test scores are too unreliable to be useful.`,
    ],
    correctAnswer: 2,
    explanation: `The author reports two sides, says both treat the calendar as "the whole question," and then gives their own view in the last sentence: what a child can reach matters more than the length of the break. Ending the break is the advocates' position pushed to an extreme, and "summer teaches more" is the opponents' view, so both are reported views. The author uses the autumn scores as evidence, which contradicts calling them unreliable.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `For years I told the story of my first day at the cannery as a comedy: the boots two sizes too big, the foreman who called me "College," the fish that slid off the belt and into my apron pocket. People laughed, and I let them. I left out that I had cried in the washroom at the ten o'clock break, and that a woman named Dolores, who had worked the line for thirty years, handed me a paper towel and said only, "Everybody does, the first day." I have started putting her back in the story.

The passage suggests that the narrator now regards the earlier, comic version of the story as:`,
    options: [
      `incomplete, because it hid what mattered.`,
      `accurate, and better left unchanged.`,
      `shameful, and never to be told again.`,
      `too sad for listeners to enjoy.`,
    ],
    correctAnswer: 0,
    explanation: `"I left out" and "I have started putting her back in the story" show the narrator now sees the comic version as missing something important, Dolores and her kindness. The narrator is changing the story, which contradicts "better left unchanged." The story is still being told, so "never again" is too strong, and the comic version made people laugh, so it was not too sad.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Why do zebras have stripes? The naturalist Corin Vale proposed in 1896 that the pattern hides zebras in tall grass, and the idea still appears in children's books. Later researchers suggested that stripes confuse lions during a chase, or help zebras stay cool. The most careful recent work favors a humbler answer. Biting flies, which carry disease, land far less often on striped surfaces than on plain ones, a result repeated with painted boards, striped coats on horses, and zebras themselves. Camouflage is the prettier story. The flies have the better evidence.

Which claim does the author present as their own judgment and not as another person's proposal?`,
    options: [
      `Stripes hide zebras in tall grass.`,
      `The fly explanation is best supported.`,
      `Stripes confuse lions during a chase.`,
      `Stripes help zebras to stay cool.`,
    ],
    correctAnswer: 1,
    explanation: `The last two sentences carry no name: "Camouflage is the prettier story. The flies have the better evidence." That is the author's own judgment. Hiding in grass is tagged to Corin Vale, and confusing lions and staying cool are tagged to "later researchers," so all three are reported views that the author goes on to rank below the fly explanation.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The historian Pell Yarrow has argued that the town of Senna declined after 1850 because its silver mines ran dry. Her critic Juno Abiodun counters that the mines were still producing in 1870 and blames instead the railway, which bypassed Senna for a rival town. Abiodun's dates are right, and Yarrow has not answered them. But a bypassed town with rich mines would have built a branch line, as several did. Senna never tried. Its mines were still producing, yes, at a third of their earlier yield and falling. The railway did not pass Senna by for no reason.

The author's position is best described as:`,
    options: [
      `agreeing with Abiodun that the railway alone caused the decline.`,
      `rejecting both explanations in favor of an entirely new one.`,
      `agreeing with Yarrow that the mines had run dry by 1850.`,
      `accepting Abiodun's dates but still faulting the mines.`,
    ],
    correctAnswer: 3,
    explanation: `The author grants one point ("Abiodun's dates are right") and then turns at "But": failing mines explain both why Senna built no branch line and why the railway went elsewhere. So the author accepts part of one reported view and sides, in the end, with a corrected form of the other. Agreeing with Abiodun stops at the concession. The author says the mines were still producing, which contradicts "run dry by 1850," and no new cause is offered.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The summer the bank men came, my mother made lemonade for them. I thought that was generous, since they had not been invited. They walked through the barn with a notebook, and one of them patted the gray mare and asked me her name, and I told him, and he wrote something down. I remember being pleased that he wanted to know. My mother stood on the porch the whole time with the pitcher in both hands. She did not pour any for herself. That night she let me stay up late and did not once tell me to stop talking.

Which choice best describes the narrator's perspective in the passage?`,
    options: [
      `An adult narrator explains in detail why the farm was lost.`,
      `A child narrator grasps the visit and comforts a parent.`,
      `A narrator recalls a child's innocent view of a grave event.`,
      `A mother describes hiding her worry from her young child.`,
    ],
    correctAnswer: 2,
    explanation: `"I remember being pleased" marks a narrator looking back, and what is recalled is a child's misreading: the visit seemed friendly and the lemonade "generous." The mother's rigid stance and the notebook let the reader see the seriousness the child missed. Nothing is explained in detail, and the child does not grasp the visit, so those two choices are contradicted. The mother is a character seen from outside, not the one telling the story.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `"It is a perfectly ordinary violin," Mr. Halloran said, when the appraiser asked. "My father bought it from a catalogue." He set the case on the table as he might have set down a sleeping child, and undid the clasps one at a time. The appraiser reached for the instrument. Mr. Halloran's hand got there first; he lifted it out himself, turned it to the light, and wiped the chin rest with his sleeve before passing it across. "Ordinary," he said again. He did not sit down while the other man held it.

The passage most strongly suggests that Mr. Halloran regards the violin with:`,
    options: [
      `a deep attachment that his words play down.`,
      `the casual indifference his words express.`,
      `suspicion that it is worth less than he paid.`,
      `pride in its fame among violin appraisers.`,
    ],
    correctAnswer: 0,
    explanation: `His words say "ordinary," but his actions say otherwise: he handles the case like "a sleeping child," lifts the violin out before the appraiser can, wipes it, and stays standing while another person holds it. When words and actions disagree, the actions show the attitude. Indifference takes his words at face value. His father bought the violin, so "less than he paid" is contradicted, and a catalogue violin has no fame.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `It has become common to say that the photograph killed the painted portrait. Once a camera could record a face in seconds, the argument runs, no one needed to sit for weeks while an artist did the same job less accurately. The argument assumes that accuracy was what sitters wanted. The merchants and mayors who paid for portraits in the 1700s were buying something else: a larger jaw, a steadier gaze, a library they did not own painted in behind them. Photography could not flatter on that scale until much later. Portrait painters lost their poorer customers to the camera quickly. They kept the vain ones for another fifty years.

The author regards the claim that "the photograph killed the painted portrait" as:`,
    options: [
      `entirely correct, since cameras were faster.`,
      `a recent idea that no one has yet examined.`,
      `wrong, because painting was more accurate.`,
      `oversimplified about what sitters wanted.`,
    ],
    correctAnswer: 3,
    explanation: `"It has become common to say" and "the argument runs" tag the claim as a reported view, and "The argument assumes" begins the author's reply: sitters wanted flattery, not accuracy. The author still grants that painters lost poorer customers quickly, so the claim is partly true and too simple. "Entirely correct" ignores the reply, "more accurate" reverses the passage, which never says painting was the more accurate, and the author is examining the idea right here.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${LIBRARY_PASSAGE}

The main purpose of the passage is to:`,
    options: [`argue that the library should return to open shelves.`, `point out a loss that a real improvement has hidden.`, `explain how the new machine stores and finds a book.`, `persuade doubtful readers that the machine is worth it.`],
    correctAnswer: 1,
    explanation: `The author grants the machine its success ("I believe him," "a marvel") and sets beside it something that it ended: finding a book you were not looking for. The closing line, that the director "believes he has answered the question," says that the real cost is being missed. "None of this is an argument against the machine" rules out a call for open shelves. How the arm works is only the opening scene, and praise for the machine is a concession, not the goal.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${LIBRARY_PASSAGE}

The author's attitude toward the director is best described as:`,
    options: [`polite doubt that the machine does what he claims.`, `full agreement with the way he describes the library.`, `gentle irony about what he fails to see.`, `open anger at his lack of interest in books.`],
    correctAnswer: 2,
    explanation: `The author accepts the director's facts, so this is not doubt about the machine: "I believe him." The irony comes in the last line, where the director gives the price and "believes he has answered the question," although the passage has just described a cost that no price covers. That gap also rules out full agreement. The tone stays mild, and nothing suggests that he does not care about books.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-purpose-tone-view-act')
