/**
 * Exit-quiz pool for the ACT Reading lesson "Inferences" (the supported inference and
 * the least-extreme conclusion; feelings and motives in narrative; assumptions and
 * generalizations), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts). Eleven items are carried over from the older
 * act-reading-main-ideas-act (part 3) and act-reading-strategy-act (part 5) pools.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const SUPPER_PASSAGE = `Marguerite had set two places. She did it the way other people turn a key, without looking, and only when she went back for the salt did she see the second fork lying there. She left it.

Her daughter arrived at six, not having called, with a casserole and the tone of voice she used for clients. The house was lovely, the daughter said; the house was a great deal to keep up. There were places now that were nothing like what people imagined. There was one with a garden. Marguerite said that she had a garden. She said it pleasantly, and passed the bread.

"I only mean that you wouldn't have to think about it," her daughter said.

"About what?"

Her daughter looked at the window, where the light was going. "Any of it. The gutters." She had sat down, without seeming to notice, at the second place, and had picked up the fork. Marguerite watched her eat. The girl held it too far down the handle, almost by the tines, exactly as he had, as though it were a tool that might slip. Thirty-one years of that across the table; she had corrected it in the child and never once in the man.

"The gutters were done in April," Marguerite said. Then, because her daughter's face had fallen a little, she added, "Tell me about the garden." She did not plan to remember the answer. But she wanted to go on sitting there, and the fork was going up and down.`

const PORT_PASSAGE = `When the port of Sarn switched to automated cranes in 2011, its managers promised that ships would spend less time at the dock. They were right. The average stay fell from 31 hours to 19 within two years, and the port's brochures have quoted the figure ever since. Ines Fabrega, who studies the history of labor, accepts the figure. What she questions is the word that usually follows it, which is "because."

Between 2009 and 2012, she points out, the shipping lines that use Sarn were themselves changing. Several merged. Smaller ships, which carry mixed cargo and are slow to unload, were sold or sent elsewhere, and by 2013 nearly every vessel calling at Sarn was of a single large design, stacked with identical containers. Such a ship is quick to unload with any crane. Fabrega found the records of Dunmarrow, a port sixty miles north, which kept its old cranes and its old crews and which lost its smaller ships to the same mergers. There, too, the average stay had been 31 hours. It fell to 21.

Fabrega does not conclude that the cranes did nothing. Two hours is two hours, she writes, and over a thousand ships it is real money. She asks only that the next port to consider buying the cranes be shown both sets of numbers.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — The Supported Inference ─────────────────────────
  {
    question: `By the time Dev reached the trailhead, the parking lot was empty and the sun had already slipped behind the ridge. He checked his phone: no signal. He zipped his jacket to the chin, switched on his headlamp, and started up the trail anyway, telling himself the hut was only two miles away.

It can most reasonably be inferred that Dev:`,
    options: [
      `has never hiked this particular trail before tonight.`,
      `plans to call someone as soon as he reaches the hut.`,
      `is an experienced climber who seeks out danger.`,
      `is starting the hike later than would be ideal.`,
    ],
    correctAnswer: 3,
    explanation: `The empty lot, the sunset, the headlamp, and the word "anyway" together suggest that Dev is setting out later than he should, and his reassuring himself about the distance supports this. Nothing shows whether he has hiked the trail before, and the passage gives no plan to call anyone. Calling him a danger-seeking expert goes well beyond what the text supports.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `When the Lindell Public Library extended its weekend hours in 2023, Saturday visits rose by 40 percent. Librarians noticed that many of the new visitors were parents with young children, who signed up for story times that had previously been held only on weekday mornings.

The passage most strongly suggests that:`,
    options: [
      `some parents could not come to weekday-morning story times.`,
      `every family in Lindell now visits the library at least once each weekend.`,
      `the library will soon cancel all of its weekday morning story times.`,
      `weekend visits rose because the library bought many new children's books.`,
    ],
    correctAnswer: 0,
    explanation: `Parents signed up for story times once they were offered on weekends, which suggests that the weekday-morning schedule had kept at least some of them away. "Every family" is far too extreme for a 40 percent rise in visits. The passage gives no plans for weekday story times and never mentions new books, so those choices go beyond the text.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Before 1900, most cookbooks in the region gave amounts by the "teacup" or the "handful." The 1902 edition of the Halvorsen Household Guide was among the first to call for level cups and spoons, and its author urged readers to buy a set of measuring tools. Within a decade, rival cookbooks had adopted the same practice.

Which statement is best supported by the passage?`,
    options: [
      `The author of the Halvorsen Guide invented the measuring cup in 1902.`,
      `Few cookbooks in the region called for level measures before 1902.`,
      `Modern cooks generally prefer weighing ingredients to measuring them.`,
      `The Halvorsen Guide was the region's best-selling cookbook for a decade.`,
    ],
    correctAnswer: 1,
    explanation: `If the 1902 guide was among the first to call for level cups and spoons, and earlier books used teacups and handfuls, then few books before it asked for level measures. The author urged readers to buy measuring tools, which implies the tools already existed, so the claim about inventing them goes too far. The passage says nothing about modern cooks or sales figures, so those choices require outside knowledge.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Grandpa Leo's workshop smelled of sawdust and machine oil, just as it had for forty years. Nina ran her hand along the workbench, past the chisels he had sharpened every Sunday, now dulled under a thin coat of dust. She picked up a half-finished birdhouse, turned it over in her hands, and set it back exactly where she had found it.

The passage most strongly suggests that:`,
    options: [
      `Nina intends to finish the birdhouse that her grandfather began.`,
      `Grandpa Leo stopped sharpening his chisels after losing interest.`,
      `Nina has never been inside her grandfather's workshop before.`,
      `Grandpa Leo has not worked in his workshop for some time.`,
    ],
    correctAnswer: 3,
    explanation: `Chisels that were sharpened every Sunday now sit dulled under dust, and a birdhouse is left half-finished, which together suggest that Leo has been away from the shop for a while. Nina puts the birdhouse back where she found it, so nothing suggests she will finish it. The passage gives no reason for Leo's absence, so "losing interest" is unsupported, and her knowing the shop smelled the same for forty years shows she has been there before.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Researchers compared 300 city blocks and found that blocks with more street trees had lower average summer electricity bills. They noted, however, that the tree-lined blocks in the study also tended to have newer, better-insulated homes.\n\nWhich conclusion is best supported by the passage?`,
    options: [
      `Planting street trees will lower any block's electric bills`,
      `In the study, more trees went along with lower summer bills`,
      `Insulation alone explains the whole difference in bills`,
      `Blocks without trees have the oldest homes in the city`,
    ],
    correctAnswer: 1,
    explanation: `The study found trees and lower bills together, and the researchers point to insulation as another possible explanation, so association is all the passage supports. Promising lower bills for any block claims the cause the researchers question, crediting insulation alone overcorrects in the other direction, and the passage compares averages rather than ranking homes by age.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `After a sinkhole opened beside the town's 1890s courthouse, engineers closed the building and began drilling test holes. Some council members want to repair the foundation; others favor moving the county offices into a vacant bank building nearby. The engineers' report is due in March.\n\nThe passage most strongly suggests that:`,
    options: [
      `the county offices will soon move into the old bank building`,
      `the sinkhole formed because limestone dissolved underground`,
      `most residents would rather repair the old courthouse`,
      `the courthouse's future had not yet been decided`,
    ],
    correctAnswer: 3,
    explanation: `Two competing proposals and a report still to come show the question is open. The bank building is only one side's preference, an explanation involving limestone comes from outside knowledge rather than the passage, and the passage reports council members' views, not what most residents want.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The Ostrander Museum once charged ten dollars for admission, and its galleries were quiet on weekdays. In 2021 the museum dropped the fee on Wednesdays. Guards now report that Wednesday is the one weekday when they must ask visitors to wait in line at the door, and the gift shop has begun scheduling two extra clerks that day. On the other four weekdays, a single clerk still handles the shop alone.

The passage most strongly suggests that:`,
    options: [
      `the museum earns more on Wednesdays than on weekends.`,
      `the admission fee had kept some visitors away.`,
      `the museum will soon drop its fee on every weekday.`,
      `most Wednesday visitors come mainly for the gift shop.`,
    ],
    correctAnswer: 1,
    explanation: `The only weekday with a line at the door is the one with no fee, while the paid weekdays stay quiet, so the fee must have been keeping some people out. Weekend earnings are never mentioned, and nothing describes the museum's future plans, so those choices are outside the text. Extra clerks show a busier shop, not that the shop is why "most" visitors come, which is too strong.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Each autumn, volunteers at Pell Marsh count the sandpipers that stop to feed on their way south. From 2010 to 2018 the count stayed near 3,000. In 2019 a storm breached the sea wall, and salt water flooded the mudflats, killing most of the small snails the birds eat. The count that autumn was 900. After the wall was repaired and the snails returned, the count climbed back to 2,800 by 2022.

It can reasonably be inferred from the passage that the count fell in 2019 mainly because:`,
    options: [
      `volunteers counted less carefully that year.`,
      `the storm killed most of the sandpipers.`,
      `the birds found less food at the marsh.`,
      `sandpipers had stopped migrating south.`,
    ],
    correctAnswer: 2,
    explanation: `The count dropped in the year the snails died and recovered once the snails came back, so the birds' food supply explains the change. The passage says the storm killed snails, not sandpipers, so that choice misreads the text, and a quick return to 2,800 would be unlikely if most birds had died. Careless counting and an end to migration are outside the text.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `For most of the 1800s, the quilts made in the Darrow Valley used only two or three colors, chiefly indigo and a brown made from walnut hulls. Quilts dated after 1888, the year the railroad reached the valley, show bright greens, purples and a vivid pink. Local diaries from the 1890s mention buying "packet dyes" at the depot store, and one quilter complained that her mother's walnut brown now looked "like mud beside the new colors."

Which statement is best supported by the passage?`,
    options: [
      `The railroad brought the valley dyes it had lacked before.`,
      `Valley quilters gave up indigo once the railroad arrived.`,
      `Quilts made after 1888 were sewn with greater skill.`,
      `The depot store sold more dye than any other product.`,
    ],
    correctAnswer: 0,
    explanation: `New colors appear only after the railroad arrives, and diaries describe buying packet dyes at the depot, so the railroad supplied dyes the valley had not had. "Gave up indigo" is too strong: the passage says new colors were added, not that old ones vanished. Sewing skill is never discussed, and nothing compares dye sales with sales of other goods, so those choices are outside the text.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Geologist Petra Solheim drilled cores from the bed of Lake Arvo and counted the yearly layers of silt. Layers from most centuries are thin and even. Those laid down between about 1250 and 1300 are three times as thick and contain bits of charcoal. Pollen in the same layers shifts from mostly pine to mostly grasses and grain. Above them, the layers thin again and the pine pollen slowly returns.

It can reasonably be inferred from the passage that:`,
    options: [
      `one great wildfire destroyed the lake's forest in 1250.`,
      `the climate near the lake grew too cold for pine trees.`,
      `people cleared and farmed land near the lake for a time.`,
      `farming has continued around the lake ever since 1300.`,
    ],
    correctAnswer: 2,
    explanation: `Charcoal, a swing from pine pollen to grain pollen, and thick silt all appear together for about fifty years and then fade, which fits land being burned off, farmed, and later left to regrow. A single fire in one year is too strong for layers spread across half a century, and it would not explain the grain. A colder climate is outside the text. "Ever since" is reversed: the pine returns.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `When the town of Esker began charging households by the bag for trash in 2018, the weight of trash collected fell 22 percent within a year, and the weight of recycling rose 9 percent. Officials called the program a success. A reporter noted, however, that complaints about bags of trash dumped in parks and along back roads tripled over the same period, and that the town does not weigh what its crews pick up there.

Which conclusion is best supported by the passage?`,
    options: [
      `The fee led Esker households to produce 22 percent less trash.`,
      `The drop in collected trash may overstate the drop in trash produced.`,
      `Most of the trash missing from collections was dumped in parks.`,
      `The fee had no real effect on how much households threw away.`,
    ],
    correctAnswer: 1,
    explanation: `Collected trash fell 22 percent, but some trash was dumped where no one weighs it, so the true drop in trash produced could be smaller than the figure suggests. Saying households produced 22 percent less is too strong because it ignores the dumping. "Most of the missing trash" is also too strong: complaints tripled, but no amount is given. "No real effect" overcorrects, since recycling rose as well.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The first dictionary of the Wessin language was compiled in 1874 by a missionary, Tobias Crane, who spent eleven years in the river villages. Crane recorded more than 200 words for kinds of fish and ways of catching them, and he noted with some impatience that his hosts "will talk an hour over one net." His dictionary gives only four words for colors and none for numbers above twenty. Other visitors of the same decade, who stayed in the upland Wessin villages where people kept large herds, recorded number words into the thousands.

It can reasonably be inferred from the passage that:`,
    options: [
      `Wessin speakers of the 1870s had no words for large numbers.`,
      `the upland villagers and the river villagers were often at odds.`,
      `Crane came to dislike the people among whom he had lived.`,
      `Crane's dictionary did not capture the whole Wessin language.`,
    ],
    correctAnswer: 3,
    explanation: `Crane worked only in the river villages, and visitors to the uplands in the same years recorded number words he never listed, so his dictionary reflects one part of the language. For the same reason, the claim that Wessin speakers had no words for large numbers is contradicted. "Some impatience" with long talk about nets is far too little to support dislike, which is too strong. Conflict between the two groups is outside the text.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────── Part 2 — Feelings and Motives in Narrative ─────────────────────
  {
    question: `Marisol's pottery class meets on Thursdays. For three weeks, every bowl she shaped on the wheel collapsed before she could finish it. This week, she carried home a lopsided but intact bowl, holding it with both hands the entire walk to the bus stop.

It can reasonably be inferred that Marisol:`,
    options: [
      `values the bowl as her first one to survive.`,
      `plans to sell the bowl at a local craft fair.`,
      `is upset that the bowl came out lopsided.`,
      `will drop the pottery class after this week.`,
    ],
    correctAnswer: 0,
    explanation: `After three weeks of collapsed bowls, she carefully carries this one with both hands, which suggests she treasures it as her first success. Nothing mentions selling it. Her careful handling points to pride rather than disappointment about its shape, and the passage gives no sign that she plans to quit.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `When Coach Alvarez posted the varsity roster on the gym door, Keisha read it from top to bottom twice. Her best friend, Tamsin, found her at the lockers a minute later. "Did you make—" Tamsin began. "It's fine," Keisha said, before Tamsin could finish. "Honestly, I wanted more time for the art show anyway." She shut her locker so hard that the door bounced back open.

It can most reasonably be inferred that Keisha:`,
    options: [
      `is relieved to have more free time for the art show.`,
      `is angry with Tamsin for asking her about the roster.`,
      `is disappointed that she did not make the varsity team.`,
      `has decided to quit playing sports after this season.`,
    ],
    correctAnswer: 2,
    explanation: `Reading the roster twice, answering "It's fine" before the question is even finished, and slamming the locker together suggest that she did not make the team and is hiding her disappointment. Taking her remark about the art show at face value ignores how quickly and defensively she says it. Nothing shows that her frustration is aimed at her friend, and the passage never mentions any plan to quit sports.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Every spring, Lena's grandmother planted her tomatoes along the south wall of the house, never the north. When Lena asked why, her grandmother only pointed up at the sky and kept digging, while the north side of the yard stayed in shadow until noon.\n\nIt can most reasonably be inferred that the grandmother chose the south wall because:`,
    options: [
      `the soil there had been fertilized`,
      `Lena had asked her to plant there`,
      `the north wall was being repaired`,
      `that spot received more sunlight`,
    ],
    correctAnswer: 3,
    explanation: `The grandmother points at the sky, and the passage notes that the north side stays shaded until noon, so the supported inference is that the south wall gets more sun. Nothing mentions fertilizer or repairs, and Lena asked why her grandmother planted there rather than requesting it.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Theo arrived at the gym forty minutes before basketball tryouts began and retied his shoes three times while he waited. When the coach finally called his name, he fumbled the ball he had been dribbling and had to chase it across the floor.\n\nBased on the passage, it can most reasonably be inferred that Theo:`,
    options: [
      `expected the coach to cut him from the team`,
      `had never played basketball before that day`,
      `was nervous about the tryouts`,
      `disliked the coach who ran the tryouts`,
    ],
    correctAnswer: 2,
    explanation: `Arriving very early, retying his shoes, and fumbling the ball when his name is called all point to nerves, and the inference should stop at that feeling. Expecting to be cut goes a step further than the text, his dribbling while he waits suggests some experience, and nothing in the passage shows any feeling about the coach.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The new girl, Sorrel, had eaten lunch alone at the end of the long table every day for a week, reading the back of her milk carton. On Monday, Beatriz carried her tray past her usual seat with the soccer team, set it down across from Sorrel, and asked whether the pizza was as bad as it looked. Sorrel laughed. Beatriz stayed until the bell, and on Tuesday she waved Sorrel over to the team's table.

Beatriz most likely sits with Sorrel on Monday because she:`,
    options: [
      `has argued with her friends on the soccer team.`,
      `wants Sorrel to feel welcome at the school.`,
      `hopes that Sorrel will try out for soccer.`,
      `needs help with work for her next class.`,
    ],
    correctAnswer: 1,
    explanation: `Before the action, Sorrel has spent a week alone. After it, Beatriz stays through lunch and brings her to the team's table the next day. Making Sorrel feel welcome fits both. A quarrel with the team is contradicted, since Beatriz is back at their table on Tuesday. Soccer tryouts and schoolwork are never mentioned, so those motives are outside the text.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Grandfather had promised to come to the spelling bee, and Ana had saved him the aisle seat with her sweater. When her turn came she looked out and saw the sweater still folded on the empty chair. She spelled "necessary" correctly, heard the applause, and walked back to her place without looking at the audience again. In the car afterward she held the ribbon in her lap and watched the streetlights go by.

It can reasonably be inferred that Ana feels:`,
    options: [
      `disappointed that her grandfather did not come.`,
      `embarrassed about how she spelled her word.`,
      `proud and eager to show off her ribbon.`,
      `afraid that her grandfather has fallen ill.`,
    ],
    correctAnswer: 0,
    explanation: `She saved a seat, saw it empty, and afterward would not look at the audience or enjoy her ribbon, all of which point to disappointment over the missing grandfather. She spelled the word correctly, so embarrassment is contradicted, and her quiet ride home is the reverse of eagerness to show off. Fear that he is ill adds a step the passage gives no words for.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Mateo's little brother had been begging all afternoon to help with the model ship. Mateo finally handed him the bottle of glue and a single spare mast, then lifted the finished hull, with its forty tiny cannons, onto the top shelf of the bookcase. "You do that one," he said. "Take your time." He went back to sanding the deck, glancing up at the shelf now and then.

Mateo most likely moves the hull to the top shelf in order to:`,
    options: [
      `make more room on the table for sanding.`,
      `show his brother how the ship will look.`,
      `let the glue on the cannons finish drying.`,
      `keep his brother from damaging the hull.`,
    ],
    correctAnswer: 3,
    explanation: `He moves the hull at the moment he hands a small child the glue, puts it where the child cannot reach, and keeps checking on it. Protecting the delicate finished work fits all three details. A shelf above a little brother's head is a poor place to show him anything, so that choice clashes with the text. Table space and drying glue are outside the text: the hull is described as finished.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `"I hardly noticed," Mr. Farrow said when the neighbors apologized for their new rooster. That evening he closed the bedroom window, though the night was warm, and set a second pillow beside the first. At five the next morning his kitchen light was already on. When the neighbors' boy passed with a pail of feed, Mr. Farrow asked, in a friendly way, whether roosters ever grew out of crowing.

The passage most strongly suggests that Mr. Farrow:`,
    options: [
      `intends to complain to the town about the rooster.`,
      `enjoys rising early now that the rooster is next door.`,
      `is bothered by the rooster more than he admits.`,
      `dislikes the neighbors and avoids speaking to them.`,
    ],
    correctAnswer: 2,
    explanation: `He says he hardly noticed, but he shuts the window on a warm night, readies a pillow for his ears, is awake at five, and asks hopefully whether the crowing will stop. His actions show the rooster bothers him more than his words allow. Enjoying early mornings is reversed. A formal complaint is too strong for a friendly question, and he speaks pleasantly to the neighbors twice, so avoiding them is contradicted.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The night before the science fair, Imogen's partner Kell texted that his half of the poster was "basically done." Imogen had worked with Kell before. She printed a second copy of every chart, packed tape, scissors and markers, and set her alarm forty minutes early. In the morning Kell arrived with three paragraphs and no title. Imogen unzipped her bag.

It can reasonably be inferred that Imogen packed the extra supplies because she:`,
    options: [
      `wanted to make a second poster of her own.`,
      `had been told to bring supplies for the class.`,
      `planned to report Kell to their teacher.`,
      `expected Kell's part to be unfinished.`,
    ],
    correctAnswer: 3,
    explanation: `She prepares right after Kell's vague "basically done," the passage notes she has worked with him before, and in the morning she calmly opens her bag when his half turns out incomplete. She expected exactly that. A second poster of her own is unsupported: she copies charts for the shared one. Instructions from a teacher and a plan to report Kell are outside the text.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `My father never spoke of the farm after we sold it. But for years he kept the truck, long after the city had made it useless, and on Sunday mornings he would sit in the cab with the engine off and the window down. Once I brought him coffee there. He thanked me, and without turning his head said that the Hendersons would be cutting hay about now, if the rain had held off. Then he asked about my classes.

The narrator's account most strongly suggests that the father:`,
    options: [
      `regretted the sale and meant to buy the farm back.`,
      `still thought often about the life he had left.`,
      `had put the farm behind him without much feeling.`,
      `resented the narrator for preferring the city.`,
    ],
    correctAnswer: 1,
    explanation: `He keeps a useless truck, sits in it every Sunday, and knows without thinking what the old neighbors would be doing that week, so the farm is still on his mind. "Put it behind him" takes his silence at face value and is reversed by those actions. A plan to buy the farm back is too strong: he shows attachment, not intention. He thanks the narrator and asks about classes, so resentment is unsupported.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Dr. Sethi had judged for the department for nineteen years and had never once given the Lowell Prize to a first-year student. When Yusuf's essay came in, she read it at her desk, then took it home and read it again. The next day she asked a colleague to read it without telling him whose it was or what she thought. Only after he set it down and said, "Well, that's the one," did she write Yusuf's name on the form.

Dr. Sethi most likely kept her opinion from her colleague because she:`,
    options: [
      `wanted a judgment that her own had not shaped.`,
      `suspected the essay was not Yusuf's own work.`,
      `hoped he would find a reason to choose another.`,
      `was required to name a second reader each year.`,
    ],
    correctAnswer: 0,
    explanation: `She is about to do something she has not done in nineteen years, she rereads the essay, and she signs only after an uninfluenced reader reaches the same verdict. She wanted an independent check on her own judgment. Hoping he would choose another essay is reversed, since she writes Yusuf's name as soon as he agrees. Doubts about who wrote it and a rule about second readers are outside the text.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When the foreman offered Leocadia the night-shift supervisor's job, she asked for a day to think. That evening she cooked dinner with her daughter as usual and sat beside her through her homework, though the girl, who was fourteen, said twice that she did not need help. Afterward Leocadia took out the letter with the new wage written on it, did some arithmetic on the back, and then sat looking at the kitchen clock, which said half past six, the hour the night shift began.

It can reasonably be inferred that Leocadia hesitates over the job mainly because:`,
    options: [
      `she doubts that she could manage other workers.`,
      `the wage offered is lower than she had expected.`,
      `it would cost her these evenings with her daughter.`,
      `she resents being given only a day to decide.`,
    ],
    correctAnswer: 2,
    explanation: `She lingers over an ordinary evening with her daughter, then looks at the clock showing the hour the night shift starts: the job would take exactly this time away. Nothing shows doubt about supervising, so that choice is outside the text. Her arithmetic shows the wage matters to her, but no words say it disappointed her. She herself asked for the day, so resenting it is contradicted.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────────────── Part 3 — Assumptions and Generalizations ─────────────────────
  {
    question: `A review of the town's records found that summer water use rose in four of the past five years. In the one exception, a rainy July kept most lawn sprinklers off for weeks. Officials noted that a handful of large properties account for a sizable share of the summer increase.\n\nWhich statement is best supported by the passage?`,
    options: [
      `Summer water use has generally risen in recent years`,
      `Summer water use has risen in every one of the past five years`,
      `Lawn watering has no effect on summer water use`,
      `Most residents waste water in summer`,
    ],
    correctAnswer: 0,
    explanation: `Increases in four of five years support the modest claim of a general rise. "Every one" ignores the rainy exception, and that exception, when sprinklers were off, suggests lawn watering does matter. The increase is tied to a handful of large properties, so a claim about most residents goes beyond the evidence.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Ms. Adeyemi's students knew the routine. Papers turned in late were accepted, but only with a note explaining what had gone wrong and what the student would do differently. A student who failed a quiz could retake it after coming in at lunch to go over the errors. And when the whole class did poorly on the fractions test, she threw out the scores and taught the unit again.

Based on the passage, Ms. Adeyemi can best be described as a teacher who:`,
    options: [
      `lets students skip the work they find difficult.`,
      `punishes students harshly for turning work in late.`,
      `gives students the chance to learn from mistakes.`,
      `cares more about test scores than about learning.`,
    ],
    correctAnswer: 2,
    explanation: `Late papers need a note about what to change, failed quizzes can be retaken after review, and a failed unit is taught again: in every case a mistake becomes a second chance to learn. Nothing is skipped, since each second chance comes with extra work, so that choice is reversed. "Punishes harshly" is contradicted by her accepting late papers, and throwing out the scores shows that learning matters more to her than scores do.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The manager of a clothing store kept records for two months. On days when the store played music, customers stayed an average of eight minutes longer than on days without it. She decided to play music every day from then on, reasoning that the store's sales would rise as a result.

The manager's reasoning depends on the assumption that customers who:`,
    options: [
      `stay in the store longer will buy more.`,
      `dislike the music will shop elsewhere.`,
      `hear music will come back more often.`,
      `visit in the morning prefer quiet.`,
    ],
    correctAnswer: 0,
    explanation: `Her evidence is about time spent in the store, and her conclusion is about sales. The step between them works only if longer visits lead to more buying. If they did not, the music would change nothing she cares about. Return visits, customers who dislike music, and morning shoppers are outside the text, and her reasoning does not need any of them.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Arctic foxes grow a thick white coat before winter and shed it for a thinner brown one in spring. Snowshoe hares make the same change, and so do ptarmigan, birds whose feathers turn from speckled brown to white. All three live on open tundra, where there is little cover and the ground is white with snow for half the year and brown with rock and soil for the rest. All three are hunted by eagles, and the fox must also creep up on its own prey.

The passage suggests that, in general, these animals change color in order to:`,
    options: [
      `keep warm through the winter months.`,
      `attract mates when spring arrives.`,
      `warn rivals away from their territory.`,
      `be harder to see against the ground.`,
    ],
    correctAnswer: 3,
    explanation: `Each animal is white when the ground is white and brown when it is brown, on land with little cover, and each has a reason not to be seen. The shared pattern is matching the ground. Warmth fits the fox's thicker coat but not the color, and it does not explain turning brown, so it rests on one detail. Mates and rivals are outside the text.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Marine biologist Tavita Leau found that the reef beside the village of Motu held far more large parrotfish than the reefs beside five other villages. Motu's elders forbid all fishing on their reef for three months of each year. Leau concluded that the seasonal ban is what allows the parrotfish to grow large, and she recommended that the neighboring villages adopt it in order to restore their own reefs.

Leau's recommendation rests on the assumption that:`,
    options: [
      `parrotfish are the most valuable fish on a reef.`,
      `the other reefs are like Motu's in other key ways.`,
      `Motu's villagers eat less fish than their neighbors.`,
      `the neighboring villages already favor such a ban.`,
    ],
    correctAnswer: 1,
    explanation: `She credits the ban for Motu's large fish and expects the same result elsewhere. That holds only if the reefs do not differ in some other way that matters, such as depth or pollution. If they did, the ban might not be the reason for Motu's fish, or might not work next door. The value of parrotfish, how much fish Motu eats, and the neighbors' opinions are outside the text and are not needed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In the 1920s the town of Halden had three newspapers. The Courier printed the mayor's speeches in full and never ran a letter criticizing him. The Ledger, owned by the mill, reported a strike at the mill as "a brief misunderstanding." The Star, whose publisher was feuding with both the mayor and the mill owner, ran daily cartoons mocking them but did not once mention the publisher's own unpaid taxes.

The passage suggests that, in general, Halden's newspapers:`,
    options: [
      `covered local news more fully than papers do today.`,
      `took the mayor's side against those who opposed him.`,
      `shaped their coverage to suit their owners' interests.`,
      `printed stories that their editors knew to be false.`,
    ],
    correctAnswer: 2,
    explanation: `Each paper favors whoever controls it: the Courier protects the mayor, the Ledger protects the mill, and the Star attacks its publisher's enemies while hiding his taxes. Supporting the mayor is true of one paper only, and the Star did the opposite, so that generalization is too narrow. "Knew to be false" is too strong for slanted wording and omissions. A comparison with papers today is outside the text.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Critics who call the composer Elke Brandt "unoriginal" point out that her melodies are borrowed from folk songs. But this charge misses what she did with them. Brandt set those tunes against harmonies no village band had ever played, and she stretched four-bar dances into movements twenty minutes long. The borrowed melody is where her music starts, not where it ends.

The author's defense of Brandt assumes that originality:`,
    options: [
      `matters less in music than in the other arts.`,
      `is beyond the reach of any single composer.`,
      `requires a composer to avoid familiar tunes.`,
      `can lie in how borrowed material is treated.`,
    ],
    correctAnswer: 3,
    explanation: `The author grants that the tunes are borrowed and still calls the charge mistaken, pointing to new harmonies and new forms. That defense works only if what a composer does with borrowed material can count as original. "Requires avoiding familiar tunes" is the critics' assumption, the reverse of the author's. The author defends Brandt's originality, so the choices that treat originality as unimportant or impossible go against the passage.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Entomologist Kwame Doria set out 60 nest boxes for wild bees, half painted blue and half painted yellow, around a field of lupines. After a month, 24 of the blue boxes held nests, compared with 9 of the yellow ones. Doria concluded that these bees prefer blue nesting sites. A colleague pointed out that all of the blue boxes had been placed along the field's sunny southern edge.

The colleague's remark matters because Doria's conclusion assumes that:`,
    options: [
      `the two sets of boxes differed only in color.`,
      `bees see blue more clearly than they see yellow.`,
      `the bees using the boxes fed on the lupines.`,
      `a month gave the bees time to find every box.`,
    ],
    correctAnswer: 0,
    explanation: `Doria reads the higher count in blue boxes as a preference for blue, which holds only if color was the one difference between the two sets. The colleague shows another difference, sunlight, that could explain the result. How bees see color and what they eat are outside the text. The month applied to both sets equally, so it cannot explain the gap and is not what the remark challenges.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `For forty years, visitors to the Kessel Glacier have photographed it from the same marked overlook. Park naturalist Idris Vane lined up 300 of these snapshots by date and measured where the ice ended in each. From them he calculated that the glacier's front has retreated about 11 meters a year. Vane argues that tourist photographs could be used in the same way to track glaciers around the world at almost no cost.

Vane's argument about glaciers around the world assumes that many other glaciers:`,
    options: [
      `are retreating at about the same rate as the Kessel.`,
      `receive more visitors each year than the Kessel does.`,
      `have been photographed over time from a fixed spot.`,
      `cannot be measured accurately in any other way.`,
    ],
    correctAnswer: 2,
    explanation: `His method worked at the Kessel because hundreds of dated photographs were taken from one marked overlook. Extending it worldwide requires that other glaciers have comparable sets of photographs. If they did not, there would be nothing to line up. The method measures whatever rate a glacier has, so equal rates are not needed. "More visitors" and "no other way" are both stronger than the argument requires: he claims the method is cheap, not that it is the only one.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Historian Luz Arroyo argues that the harbor town of Sant Vey was wealthier in 1400 than in 1500. Her evidence is the town's tax rolls: the roll of 1400 lists 812 households paying the hearth tax, while the roll of 1500 lists only 540. "A town does not lose a third of its taxpayers," she writes, "and grow richer."

Arroyo's argument assumes that:`,
    options: [
      `the hearth tax was the town's only source of income.`,
      `households were larger in 1500 than in 1400.`,
      `both rolls counted households by the same rules.`,
      `other harbor towns also shrank during the 1400s.`,
    ],
    correctAnswer: 2,
    explanation: `She compares two counts made a century apart and treats the smaller number as a real loss of taxpayers. That is sound only if the two rolls counted in the same way. If the later roll exempted more households, the drop would show a change in the rules, not in the town. "Only source of income" is too strong, and other towns are outside the text. Larger households in 1500 would weaken her argument, so she cannot be assuming it.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Among the birds of the Tarn Islands, species that nest on open ground lay eggs speckled in grays and browns. This holds for the island plover, the tern, and the pipit. Species that nest in tree holes or burrows, such as the petrel and the island kingfisher, lay plain white eggs. One ground nester, the Tarn duck, also lays white eggs, but the female covers them with down and dead leaves whenever she leaves the nest.

Which generalization is best supported by the passage?`,
    options: [
      `Ground-nesting birds on the islands always lay speckled eggs.`,
      `Eggs on the islands are generally hidden in one way or another.`,
      `White eggs are laid only by birds that nest in holes or burrows.`,
      `Speckled eggs are more likely to hatch than plain white ones.`,
    ],
    correctAnswer: 1,
    explanation: `Speckled eggs blend with open ground, white eggs sit out of sight in holes, and the duck's white eggs are covered when left: every case, including the exception, involves eggs that are hard to see. "Always lay speckled eggs" and "only by birds that nest in holes" are both too strong, and the duck breaks each of them. The passage gives no hatching rates, so that choice is outside the text.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Economist Bram Deleon studied four mountain towns after each got its first paved road to the nearest city. In all four, the price of manufactured goods such as tools and cloth fell within two years, and most of the local workshops that had made those goods closed. In three of the towns, farmers began selling fruit and cheese in the city and earned more than before. The fourth town, which sat above the snow line and grew little, gained no new trade and lost a fifth of its people.

Based on the passage, a new paved road would most likely help a remote town's economy if the town:`,
    options: [
      `had many workshops making tools and cloth.`,
      `was located high above the snow line.`,
      `already paid low prices for city-made goods.`,
      `produced something that city buyers wanted.`,
    ],
    correctAnswer: 3,
    explanation: `The three towns that gained were the ones with fruit and cheese to sell in the city, and the one that lost had little to sell. The pattern is that a road helps a town that has goods the city wants. Workshops are reversed: they closed in all four towns. The snow-line town is the one that declined. Prices fell everywhere, including the town that lost people, so low prices do not separate the winners from the loser.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${SUPPER_PASSAGE}

It can reasonably be inferred that Marguerite set the second place:`,
    options: [`for her daughter, whom she expected at six o'clock.`, `from habit, having shared the table for years.`, `on purpose, as a quiet way to honor her husband.`, `in the hope that a neighbor would join her.`],
    correctAnswer: 1,
    explanation: `She sets the place "the way other people turn a key, without looking," and is surprised to see the second fork. "Thirty-one years of that across the table" tells whose place it was. The daughter had not called ahead, so the place was not for her, although she ends up sitting there. An act done without looking is not done on purpose, which rules out a deliberate tribute, and no neighbor is mentioned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${SUPPER_PASSAGE}

Marguerite asks to hear about the garden mainly because she:`,
    options: [`has begun to think that a smaller place might suit her.`, `hopes to prove that her own garden is the better one.`, `feels that she has been rude about her daughter's casserole.`, `wants to keep her daughter sitting there with the fork.`],
    correctAnswer: 3,
    explanation: `The passage says that "she wanted to go on sitting there, and the fork was going up and down": her daughter holds it exactly as Marguerite's husband did. She "did not plan to remember the answer," so she is not considering a move or comparing gardens. She does notice that her daughter's face has fallen, but what she said was about the gutters, and the casserole is never criticized.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${PORT_PASSAGE}

Fabrega's reasoning about the two ports depends on the assumption that:`,
    options: [`the ships that called at Dunmarrow were larger than the ones that called at Sarn.`, `the cranes at Sarn cost more to buy than the port's managers had promised.`, `nothing else that would speed up unloading changed at Dunmarrow in those years.`, `the shipping lines would not have merged if Sarn had kept its old cranes.`],
    correctAnswer: 2,
    explanation: `Fabrega uses Dunmarrow to show how much the stay falls from the change in ships alone. That works only if no other change there, such as a new way of unloading, caused part of the drop; if one did, the ships would explain less than she claims. She treats the ships at the two ports as alike, so a difference in size would hurt her argument. The price of the cranes and the cause of the mergers have no role in her comparison.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${PORT_PASSAGE}

Based on the passage, Fabrega would most likely say that the automated cranes account for about how much of the 12-hour drop at Sarn?`,
    options: [`None of it`, `2 hours`, `10 hours`, `All 12 hours`],
    correctAnswer: 1,
    explanation: `At Dunmarrow, which had the same new ships but kept its old cranes, the stay fell by 10 hours, from 31 to 21. That leaves about 2 of Sarn's 12 hours for the cranes, which matches her line "Two hours is two hours." Choosing 10 hours gives the cranes the share that belongs to the ships. All 12 is the claim in the brochures, and she "does not conclude that the cranes did nothing."`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-inferences-act')
