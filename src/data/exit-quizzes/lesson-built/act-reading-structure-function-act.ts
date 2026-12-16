/**
 * Exit-quiz pool for the ACT Reading lesson Text Structure & Function (passage maps and
 * organization patterns, the function of a paragraph or sentence, shifts in focus and
 * time), written from the 3-part lesson and tagged by exam-yield tier (see
 * ../lesson-built.ts). Items that share a passage sit next to each other and each
 * repeats the passage in full.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const BUS = `Paragraph 1: In the 1990s, the bus system in the city of Harlan was losing riders every year. Buses came once an hour, and a missed connection could add fifty minutes to a trip.\n\nParagraph 2: A new director, Wen Otieno, made an unpopular choice. She cut eleven lightly used routes and put their buses on the six busiest lines, so that one arrived every ten minutes.\n\nParagraph 3: Riders on the cut routes protested, and for a year total ridership fell further.\n\nParagraph 4: Then the numbers turned. People who would never plan a trip around an hourly bus began riding one that simply showed up, and by 2005 ridership had doubled.`

const BRAIN = `For most of the twentieth century, textbooks described the adult brain as fixed: a person was born with all the nerve cells they would ever have, and injury could only subtract from that number. Studies of songbirds began to unsettle this view in the 1980s, when researchers found that male canaries grow new nerve cells each spring as they learn that year's songs. Skeptics replied that birds are not people. But later work with human tissue found newly formed cells in a region tied to memory. How many such cells adults make, and how much they matter, is still debated; that the brain is not simply fixed is now widely accepted.`

const WEAVERS = `The two great weavers of the Aldine valley, Marta Voss and her student Ilse Hahn, worked at looms set ten feet apart and could hardly have been less alike. Voss planned every rug on paper before threading a single strand, and her finished pieces match her sketches line for line. Hahn began with a color and no plan, letting each row suggest the next. Voss's rugs are admired for their balance; Hahn's, for their surprises. Collectors today tend to prefer one or the other, rarely both. Yet the two women shared a workshop for thirty years, and each kept one of the other's rugs on her own wall.`

const SPELLING = `The auditorium was already half full when Priya found her seat in the second row. On stage, a boy she did not know was adjusting the microphone, lowering it, raising it again. She had stood at that microphone herself in eighth grade, the spelling list gone from her head the moment the judge said her name. She had managed three letters of "rhythm" before the bell. Her mother had bought her ice cream anyway and never mentioned it again. The boy on stage cleared his throat. Priya, now one of the judges, uncapped her pen and gave him the most encouraging nod she could manage.`

const GLACIER = `A glacier begins as snow that does not melt. In high valleys where more snow falls each winter than summer can remove, the layers pile up year after year. The weight of new snow presses the old into grainy ice, squeezing out the air. Once the ice is about a hundred and fifty feet thick, it grows heavy enough to bend and creep downhill under its own weight. At that point it is no longer a snowfield but a glacier, and it will keep flowing until it reaches air warm enough to melt it as fast as it arrives.`

const MUG = `Economists have long noted that people value a thing more once they own it. The pattern has a name, the endowment effect, and it shows up nearly everywhere researchers look. In one classroom study, half the students were handed a coffee mug and asked what price they would sell it for; the other half were asked what they would pay for the same mug. The owners wanted about twice what the buyers offered. Nothing about the mug had changed in the minutes since it was handed out. Only its place, on one side of a desk or the other, was different.`

const KITCHEN = `My grandmother's kitchen had one window, and under it a table scarred by fifty years of knives. She rolled dough there every Friday, flour to her elbows, a radio murmuring on the sill. I used to think I remembered those mornings for the bread. I am no longer sure. What I can call back most exactly is not any taste but the sound of her humming a half-beat behind the radio, and the way she would stop, mid-phrase, to ask what I thought about something: a neighbor's quarrel, a line from the news. Nobody else asked a seven-year-old what she thought.`

const RAIL = `Paragraph 1: The Tamber rail, a small marsh bird of the Tamber delta, was for most of a century known only from museum drawers. After 1912 no living bird was reliably recorded, and many ornithologists listed it as probably extinct.\n\nParagraph 2: In 2013 a naturalist who had spent years searching the reed beds produced photographs of a live bird. Since then, recorders left out overnight have picked up its calls at several sites, and researchers have fitted a few birds with tiny tracking tags.\n\nParagraph 3: The tags show that the rails feed only in the two hours before dawn and spend the day deep in the reeds, which may explain how the birds stayed hidden for so long.`

const FOURDAY = `Supporters of the four-day school week point to savings: one fewer day of buses, heating and cafeteria staff. In the rural districts that have tried it, the savings are real, though smaller than promised, usually about two percent of the budget. The stronger case may be one supporters rarely make. Districts on the shorter week report that far more teachers apply for each opening, and fewer leave. Critics are right that the long days tire young children and that a free Friday is a burden for working parents. But a district that cannot keep its teachers has problems no schedule can fix, and for such districts the trade may be worth making.`

const FERRY = `By the time the ferry cleared the breakwater, Odile had stopped looking back. She would regret that later, in the first winter, when she tried to recall the exact color of the harbor roofs and could not. But on the morning itself she kept her eyes on the gulls and counted them, as she had counted fence posts as a child on the drive to her aunt's, to keep from crying. There were fourteen. Her brother, beside her, was already asleep against the rail. She counted the gulls again, more slowly, and did not turn around.`

const BANJO = `The banjo's story is usually told as an American one, and it is. But it begins elsewhere. Instruments with a skin-covered gourd body and a long neck were played in West Africa centuries ago, and enslaved Africans rebuilt them from memory in the Caribbean and the American South. By the 1840s white stage performers had taken up the instrument, and factories soon gave it a wooden rim and metal strings. In the twentieth century it became the sound of bluegrass. Each stage changed the banjo, yet a player from any one of them would recognize the instrument in another's hands.`

const ZEBRA = `Why do zebras have stripes? Two explanations have drawn the most study. The first holds that stripes confuse predators: in a running herd, the moving lines make it hard for a lion to single out one animal. The second holds that stripes deter biting flies, which prefer to land on solid-colored surfaces. Tests of the first idea have been disappointing; lions seem to catch zebras about as easily as they catch plainer prey. Tests of the second have gone better. In field trials, horses dressed in striped coats received far fewer fly landings than horses in plain ones. The matter is not closed, but the flies are, for now, ahead.`

const MILL = `Paragraph 1: When the textile mill in Dunmore closed in 1998, nearly a third of the town's workers lost their jobs.\n\nParagraph 2: The town council first tried to attract another large factory, offering free land and low taxes. No company accepted.\n\nParagraph 3: A second plan worked better. The council divided the empty mill into small workshops and rented them cheaply to local craftspeople and repair businesses.\n\nParagraph 4: Today the building holds sixty small firms, which together employ more people than the mill did.`

const PAINTER = `Paragraph 1: Critics in 1962 were not kind to the first show by the painter Lena Sorvino. One called her huge canvases of laundry lines and kitchen sinks "a waste of good paint," and only two pieces sold.\n\nParagraph 2: Sixty years on, those same canvases hang in national museums. Younger painters name her as the artist who showed them that ordinary rooms were worth painting, and a 2021 exhibition of her work drew the largest crowds in the gallery's history.`

const LAKE = `Paragraph 1: Every August the whole Castillo family drove to the lake, nine people in two cars, and every August my uncle Rafa lost his hat to the wind within the first hour on the water. We kept count. By the time I was twelve the lake had taken eleven hats.\n\nParagraph 2: I went back alone last summer. The dock has been rebuilt in pale new wood, and the store that sold us bait is a coffee shop now. I rented a rowboat anyway, and a hundred yards out I took off my own hat and held it in my lap, just in case.`

const OCTOPUS = `Octopuses are far better problem solvers than their relatives the clams and snails would suggest. In laboratory tanks, they have learned to unscrew jar lids to reach crabs inside. They have been observed carrying coconut shell halves across the seafloor and assembling them into shelters when needed. Aquarium keepers tell of animals that slip out of their tanks at night, cross the floor to a neighboring tank, eat the fish there, and return before morning. None of this proves that an octopus thinks as we do, but it is hard to call such an animal simple.`

const TREES = `When a city plants trees along a street, crime on that street tends to fall. The finding has been repeated in several cities, and it is tempting to conclude that greenery calms people. Perhaps it does. But trees are not planted at random. Cities tend to plant first where neighborhood groups ask for them, and a block organized enough to ask for trees may be organized enough to watch its own sidewalks. One study tried to separate the two by comparing blocks that requested trees and received them with blocks that requested trees and were still waiting. Crime fell on both, though somewhat more where the trees had arrived.`

const BRIDGE_PASSAGE = `The bridge over the Anselm was supposed to be boring. That was the word its designer, Mirela Toth, used in her proposal, and she meant it as a promise. The town had lost two handsome bridges in thirty years, one to ice and one to debt.

Toth's drawings show a low concrete deck on five plain piers. There is nothing to admire in them. A newspaper at the time compared the design to a loading dock, and the town council approved it by one vote, mostly because it was cheap. What the drawings do not show, because Toth mentioned it only in a footnote, is that the piers are hollow. Each contains a shaft wide enough for a worker with a lamp.

For decades no one had reason to care about the shafts. Then, in 1987, engineers inspecting every river bridge in the province found that most needed divers, closures and months of drilling before anyone could say whether they were sound. At the Anselm, an inspector went down a ladder on a Tuesday morning and was finished by lunch. She found a crack the length of her hand, and it was repaired that week. Four of the province's more admired bridges were closed the same year, and two were never reopened.

The town has lately begun to put the bridge on its postcards. It is photographed from above, at sunset, with the river doing most of the work.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────── Kept from the earlier Reading Strategy pool (its Part 1) ─────────────
  {
    question: `Paragraph 1: Every autumn, growers in the town of Bellport flood their cranberry bogs so the floating berries can be gathered.\n\nParagraph 2: For most of the twentieth century, this harvest supplied nearly every job in town.\n\nParagraph 3: In the 1990s, falling cranberry prices forced several of the largest growers to sell their land.\n\nParagraph 4: Some of those bogs have since been restored as wetlands, and birdwatchers now outnumber pickers on autumn weekends.\n\nWhich choice best describes the function of the second paragraph?`,
    options: [
      `It explains what caused cranberry prices to fall`,
      `It establishes how central the harvest once was to the town`,
      `It describes how the bogs are flooded each autumn`,
      `It shows how the town's visitors have changed`,
    ],
    correctAnswer: 1,
    explanation: `The second paragraph's job is to show how much the town once depended on the harvest, which sets up the loss described next. Falling prices appear in the third paragraph, and even there the passage reports them without explaining their cause. The flooding belongs to the first paragraph and the birdwatchers to the fourth.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Paragraph 1: Songbirds that migrate at night were long thought to steer by the stars alone.\n\nParagraph 2: In one classic experiment, researchers placed caged birds under a planetarium sky, and the birds faced the direction the projected stars indicated.\n\nParagraph 3: Later studies, however, found that the same species could orient under heavy cloud cover, apparently by sensing Earth's magnetic field.\n\nParagraph 4: Today most researchers believe migrating birds combine several cues, relying on whichever is available.\n\nThe passage as a whole is best described as moving from:`,
    options: [
      `an early explanation, to a complication, to a revised current view`,
      `a field researcher's memoir, to a single study, to a plea for protection`,
      `a problem, to two rival solutions, to a final recommendation`,
      `a present theory, to its historical roots, to a forecast`,
    ],
    correctAnswer: 0,
    explanation: `A one-line map of each paragraph shows the shape: the old star-only view, a study that fits it, the word "however" introducing evidence that complicates it, and the multiple-cue view held today. The passage contains no memoir or plea, presents no problem with competing solutions, and ends with today's view rather than a forecast about the future.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `(1) Some historians describe the town's first library as a gift from a wealthy mill owner. (2) "Without his fortune," one of them writes, "the town would have had no library at all." (3) Records from the period tell a different story. (4) The mill owner paid for the building, but the books were bought with small donations collected by the town's schoolteachers over eleven years.\n\nThe quotation in sentence 2 mainly serves to:`,
    options: [
      `state the author's own judgment of the mill owner's gift`,
      `show that the teachers raised money for the books`,
      `explain why the library's records were preserved`,
      `present a view the author then challenges`,
    ],
    correctAnswer: 3,
    explanation: `The quoted historian is not the author: sentence 3 answers the quotation with "a different story," so the quotation sets up a view the author then disputes. The author's own judgment comes in sentences 3 and 4, the teachers' fundraising is reported in sentence 4 rather than the quotation, and the passage never says why records survived.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Paragraph 1: Historians have long credited the canal, opened in 1852, with the town's rapid growth.\n\nParagraph 2: Ellen Ruiz, a local archivist, agrees, pointing to the jump in census figures after the canal opened.\n\nParagraph 3: Economist David Park disputes this, noting that the railroad arrived the same year and carried far more freight.\n\nParagraph 4: Park's freight figures are hard to argue with, though Ruiz is right that the canal brought the first settlers who stayed.\n\nWhich choice best describes the function of the fourth paragraph?`,
    options: [
      `It offers a cause of growth that neither expert raised`,
      `It adopts Ruiz's view and dismisses Park's freight figures`,
      `It summarizes Park's argument without judging it`,
      `It credits part of each expert's case`,
    ],
    correctAnswer: 3,
    explanation: `The last paragraph is where the author's own voice appears: it accepts Park's freight evidence while crediting Ruiz on settlement. It raises no new cause, it calls Park's figures "hard to argue with" rather than dismissing them, and that same phrase is a judgment, so the paragraph does more than summarize Park.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `When we moved onto Alder Lane, I decided within a week that Mr. Hale next door was unfriendly. He never waved, and his curtains stayed shut even at noon. Then came the January storm. I woke before dawn to the scrape of a shovel and looked out to find him clearing our walk, then our car, then the walk of the widow across the street, before he went home without knocking on a single door.\n\nThe first two sentences mainly serve to:`,
    options: [
      `explain why the narrator's family moved to Alder Lane`,
      `record an impression that the narrator later revises`,
      `show that Mr. Hale disliked the narrator's family`,
      `describe the damage the January storm caused`,
    ],
    correctAnswer: 1,
    explanation: `The narrator's early verdict that Mr. Hale was "unfriendly" is the view the storm scene overturns, as he quietly shovels for three households. The passage never gives a reason for the move, his kindness contradicts the idea that he disliked the family, and the storm is not mentioned until after these sentences.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Bus system (social science) ─────────────
  {
    question: `${BUS}\n\nThe passage is best described as:`,
    options: [
      `a comparison of the bus systems in two different cities`,
      `an argument that city buses ought to run less often`,
      `an account of a problem, a response, and its results`,
      `a description of how a new bus route is planned`,
    ],
    correctAnswer: 2,
    explanation: `Paragraph 1 gives the problem (falling ridership), paragraph 2 the director's response, and paragraphs 3 and 4 the results, first bad and then good. Only Harlan appears, so the comparison is unsupported. The argument answer is contradicted, since the change that worked made buses run more often on the busy lines.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${BUS}\n\nThe main function of the third paragraph is to:`,
    options: [
      `show that the change at first appeared to fail`,
      `explain why riders later returned to the buses`,
      `describe the system before the new director came`,
      `prove that cutting the routes was a mistake`,
    ],
    correctAnswer: 0,
    explanation: `The third paragraph reports protests and a further drop in riders, a setback that the fourth paragraph ("Then the numbers turned") reverses. The reason riders came back is in paragraph 4 and the earlier state of the system is in paragraph 1, so those answers describe other paragraphs. "Prove… a mistake" is too strong and is contradicted by the doubled ridership.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Adult brain (natural science) ─────────────
  {
    question: `${BRAIN}\n\nWhich of the following best describes the organization of the passage?`,
    options: [
      `A new theory is proposed, supported by two studies, and then set aside as unproven by skeptics`,
      `Two rival theories are described in turn, and the author declines to say which is better supported`,
      `An established view is presented, tested in birds, confirmed in humans, and then restated`,
      `An established view is presented, challenged, defended by doubters, and then undermined further`,
    ],
    correctAnswer: 3,
    explanation: `The fixed-brain view comes first, the canary studies challenge it, skeptics defend it ("birds are not people"), and the human-tissue work weakens it again. The answer ending "confirmed in humans, and then restated" starts correctly but reverses the outcome: the human evidence counts against the old view. The author does take a side, saying the fixed view is no longer widely held.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${BRAIN}\n\nThe sentence "Skeptics replied that birds are not people" mainly serves to:`,
    options: [
      `state the conclusion that the author finally reaches`,
      `raise an objection that the next sentence answers`,
      `show that the canary research was badly designed`,
      `introduce the passage's discussion of birdsong`,
    ],
    correctAnswer: 1,
    explanation: `The sentence gives the doubters' objection to the canary evidence, and the next sentence ("But later work with human tissue…") answers it. The author's conclusion is in the final sentence, so that answer names a different sentence's job. The skeptics question whether the finding applies to people, not the design of the research, and birdsong was introduced a sentence earlier.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Two weavers (humanities) ─────────────
  {
    question: `${WEAVERS}\n\nThe passage is organized mainly by:`,
    options: [
      `contrasting two artists' ways of working`,
      `tracing one artist's career from start to end`,
      `explaining the steps involved in weaving a rug`,
      `presenting a problem that collectors solved`,
    ],
    correctAnswer: 0,
    explanation: `Sentence after sentence sets Voss against Hahn: a plan versus no plan, balance versus surprise. No single career is followed through time, so the career answer is unsupported. Planning and threading are mentioned, but only as points of contrast, which makes the steps answer too narrow.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${WEAVERS}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `extend the contrast by adding one further difference`,
      `explain why collectors prefer one weaver to the other`,
      `complicate the contrast by showing the pair's mutual regard`,
      `show that Hahn in time took up Voss's planned method`,
    ],
    correctAnswer: 2,
    explanation: `After five sentences of differences, "Yet" turns the other way: the two shared a workshop for thirty years and each kept the other's rug. That complicates the picture of opposites. The "one further difference" answer reverses the turn, and nothing says Hahn changed her method or explains the collectors' preferences, so those are unsupported.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Spelling contest (literary narrative) ─────────────
  {
    question: `${SPELLING}\n\nWhich of the following best describes the structure of the passage?`,
    options: [
      `A series of contests is described from the first to the last`,
      `A present scene frames a memory of a similar earlier moment`,
      `A memory of the past is followed by plans for the future`,
      `Two judges give differing accounts of a single contest`,
    ],
    correctAnswer: 1,
    explanation: `The passage opens in the auditorium, steps back with "She had stood at that microphone herself in eighth grade," and returns with "The boy on stage cleared his throat." "From the first to the last" assumes the events are told in the order they happened, but the older contest is told in the middle. No plans for the future and no second judge's account appear.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${SPELLING}\n\nThe last sentence of the passage mainly serves to:`,
    options: [
      `reveal that Priya still resents the judge who rang the bell`,
      `establish that the boy on stage will misspell his word`,
      `explain why Priya's mother never mentioned the contest`,
      `show the recalled failure shaping how Priya acts now`,
    ],
    correctAnswer: 3,
    explanation: `The sentence returns to the present and shows Priya, now a judge, offering the nervous boy the encouragement her memory tells her he needs. That links the two halves of the passage. Resentment toward the old judge and the boy's coming failure are plausible guesses with no support in the text, and the mother's silence is never explained.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Glacier (natural science) ─────────────
  {
    question: `${GLACIER}\n\nThe passage is organized primarily by:`,
    options: [
      `weighing the evidence for two competing theories`,
      `describing a problem and then its solution`,
      `following the stages of a process in sequence`,
      `contrasting glaciers and snowfields point by point`,
    ],
    correctAnswer: 2,
    explanation: `The passage follows one process from start to finish: snow that does not melt, layers piling up, pressure turning snow to ice, and the ice beginning to flow. No theories are weighed and no problem is posed. Snowfields are mentioned once, as the stage before a glacier, so the point-by-point contrast is too narrow to describe the whole.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${GLACIER}\n\nThe first sentence of the passage mainly serves to:`,
    options: [
      `name the starting point of the process described`,
      `summarize how a glacier finally melts away`,
      `give the thickness at which ice starts to flow`,
      `compare the snow in valleys with snow on peaks`,
    ],
    correctAnswer: 0,
    explanation: `"A glacier begins as snow that does not melt" names where the process starts, and each later sentence adds the next stage. Melting and the thickness of about a hundred and fifty feet are in the passage, but in later sentences, so those answers describe the wrong sentence. Valleys and peaks are never compared.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Coffee mug study (social science) ─────────────
  {
    question: `${MUG}\n\nThe passage shifts from:`,
    options: [
      `one study's results to a general pattern`,
      `a general pattern to one study that shows it`,
      `an old theory to the theory that replaced it`,
      `a description of mugs to advice for sellers`,
    ],
    correctAnswer: 1,
    explanation: `The first two sentences state the general pattern (people value what they own), and "In one classroom study" turns to a single case that shows it. The answer with the study first has the same two pieces reversed. No theory is replaced, and the passage gives no advice.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${MUG}\n\nThe last two sentences of the passage mainly serve to:`,
    options: [
      `suggest that the classroom study was poorly designed`,
      `introduce a second experiment that involved desks`,
      `stress that ownership alone accounts for the price gap`,
      `define the term "endowment effect" for the reader`,
    ],
    correctAnswer: 2,
    explanation: `By pointing out that the mug itself had not changed, only which side of the desk it sat on, the sentences rule out every explanation for the price gap except ownership. The author treats the study as sound, so the poor-design answer is contradicted. The desk is part of the same study, not a second experiment, and the term was introduced in the second sentence.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Grandmother's kitchen (humanities memoir) ─────────────
  {
    question: `${KITCHEN}\n\nThe passage shifts from:`,
    options: [
      `describing a remembered place to rethinking why the memory matters`,
      `describing a remembered place to recounting how the bread was made`,
      `doubting a childhood memory to describing a place with confidence`,
      `portraying a grandmother to portraying the neighbors she knew`,
    ],
    correctAnswer: 0,
    explanation: `The first two sentences describe the kitchen; "I used to think… I am no longer sure" turns to the narrator's second thoughts about what made those mornings matter (being asked for an opinion, not the bread). The answer that puts doubt first reverses the order. The bread answer gets the first half right, but the second half is contradicted: the narrator says it was not the bread.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${KITCHEN}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `criticize the narrator's other relatives as unkind`,
      `show that the narrator disliked being questioned`,
      `return to the opening description of the kitchen`,
      `explain why the grandmother's questions stayed vivid`,
    ],
    correctAnswer: 3,
    explanation: `The sentence before describes the grandmother stopping to ask the child's opinion; the last sentence says no one else did, which explains why that habit is what the narrator recalls most exactly. Calling other relatives unkind is too extreme for "nobody else asked." Nothing suggests the narrator disliked the questions, and the kitchen's furnishings are not mentioned again.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Rediscovered marsh bird (natural science) ─────────────
  {
    question: `${RAIL}\n\nThe passage shifts from:`,
    options: [
      `the bird's rediscovery to the long years in which it went unrecorded`,
      `a debate about the bird's diet to a study of its nighttime calls`,
      `the long years in which the bird went unrecorded to its rediscovery`,
      `a naturalist's early training to the same naturalist's later career`,
    ],
    correctAnswer: 2,
    explanation: `Paragraph 1 covers the century when the bird was known only from museum specimens; "In 2013" turns to the photographs, recordings and tags that followed. The answer beginning with the rediscovery has the right pieces in reverse order. The passage contains no debate about diet and says nothing of the naturalist's training.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${RAIL}\n\nThe main function of the first paragraph is to:`,
    options: [
      `describe the tools researchers use to follow the bird`,
      `establish how little was known before the bird was found`,
      `explain where the bird spends the daylight hours`,
      `argue that the delta should be protected by law`,
    ],
    correctAnswer: 1,
    explanation: `The first paragraph sets the starting point: museum drawers, no reliable record after 1912, and a presumption of extinction. That background is what makes the 2013 photographs matter. The tools belong to paragraph 2 and the bird's daytime habits to paragraph 3, and the passage makes no argument about legal protection.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${RAIL}\n\nThe third paragraph mainly serves to:`,
    options: [
      `offer a possible reason for the absence described in the first paragraph`,
      `cast doubt on the photographs described in the second paragraph`,
      `summarize the search methods described in the second paragraph`,
      `prove that the bird was common throughout the previous century`,
    ],
    correctAnswer: 0,
    explanation: `The tags show the birds feed briefly before dawn and hide all day, which "may explain how the birds stayed hidden for so long," the puzzle set up in paragraph 1. The paragraph uses the tags' results; it does not summarize the methods or question the photographs. "Prove… common" is too strong: the passage offers a possible explanation and says nothing about the birds' numbers.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Four-day school week (social science) ─────────────
  {
    question: `${FOURDAY}\n\nWhich of the following best describes the organization of the passage?`,
    options: [
      `A familiar argument is rejected outright, a stronger one is offered, objections are dismissed, and a firm conclusion follows`,
      `A policy is described in detail, its history is traced, its critics are quoted, and the author declines to take a side`,
      `Two districts are compared on cost, their teachers are surveyed, objections are conceded, and the policy is condemned`,
      `A familiar argument is granted limited force, a stronger one is offered, objections are conceded, and a qualified conclusion follows`,
    ],
    correctAnswer: 3,
    explanation: `The savings argument is accepted but called "smaller than promised"; the teacher-hiring argument is offered as "the stronger case"; "Critics are right" concedes two drawbacks; and "may be worth making" for some districts is a qualified conclusion. The answer with "rejected outright" and "dismissed" follows the same order but overstates every step. The author does take a side, and the policy is not condemned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${FOURDAY}\n\nThe sentence beginning "Critics are right" mainly serves to:`,
    options: [
      `reverse the author's earlier support for the policy`,
      `concede drawbacks before the author's final judgment`,
      `introduce the central claim of the whole passage`,
      `supply evidence that the savings are in fact real`,
    ],
    correctAnswer: 1,
    explanation: `The sentence admits two real costs (tired children, a burden on working parents), and the next sentence, beginning "But," gives the author's judgment anyway. A concession is not a reversal: the author still concludes the trade may be worth making. The savings were discussed in the second sentence, and the central claim comes last.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${FOURDAY}\n\nThe sentence "The stronger case may be one supporters rarely make" marks a shift from:`,
    options: [
      `the benefits of the policy to its drawbacks`,
      `the views of critics to those of supporters`,
      `an argument about cost to one about staffing`,
      `rural school districts to urban districts`,
    ],
    correctAnswer: 2,
    explanation: `Before the sentence, the passage weighs the savings argument; after it, the passage turns to teacher applications and departures. Both are arguments in favor, so "benefits to drawbacks" places the shift two sentences too early; the drawbacks arrive with "Critics are right." Critics have not yet appeared at this point, and urban districts are never discussed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },

  // ───────────── Ferry departure (literary narrative) ─────────────
  {
    question: `${FERRY}\n\nThe second sentence ("She would regret that later…") differs from the rest of the passage in that it:`,
    options: [
      `looks ahead to a time after the morning being narrated`,
      `looks back to the drives of Odile's early childhood`,
      `presents the brother's view of the family's departure`,
      `describes the harbor as Odile sees it from the ferry`,
    ],
    correctAnswer: 0,
    explanation: `"Would regret that later, in the first winter" jumps forward, past the morning of the ferry, to a time when Odile tries and fails to remember the roofs. The look back to childhood is in the next sentence (the fence posts), so that answer describes a different sentence. The brother's view is never given, and Odile is specifically not looking at the harbor.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${FERRY}\n\nWhich of the following best describes how the passage handles time?`,
    options: [
      `Events are narrated strictly in the order in which they took place`,
      `A childhood memory is narrated first and a later winter follows it`,
      `One morning is narrated, with a glance forward and a glance back`,
      `A winter scene is interrupted by the memory of an earlier departure`,
    ],
    correctAnswer: 2,
    explanation: `The main line is the morning on the ferry. It is broken twice: once forward ("She would regret that later, in the first winter") and once backward ("as she had counted fence posts as a child"). The strict-order answer ignores both breaks. The winter-scene answer makes the winter the main time, when it is only a brief look ahead from the morning.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },

  // ───────────── Banjo (humanities) ─────────────
  {
    question: `${BANJO}\n\nThe passage is organized mainly by:`,
    options: [
      `comparing the banjo with other stringed instruments`,
      `presenting a problem for musicians and its solution`,
      `arguing for one theory of the banjo's origin over another`,
      `tracing an instrument's development through time`,
    ],
    correctAnswer: 3,
    explanation: `After the opening, the passage moves through time: West Africa "centuries ago," the Caribbean and the South, "By the 1840s," then "In the twentieth century." The second sentence ("But it begins elsewhere") may suggest a debate about origins, but the passage accepts the American story ("and it is") and no rival theory is argued against. No other instrument is compared.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${BANJO}\n\nThe second sentence ("But it begins elsewhere") mainly serves to:`,
    options: [
      `turn the reader from a familiar account to an earlier origin`,
      `deny that the banjo has any real place in American music`,
      `summarize the changes that factories made to the banjo`,
      `introduce the role of the banjo in bluegrass music`,
    ],
    correctAnswer: 0,
    explanation: `The first sentence gives the usual American story and accepts it; "But it begins elsewhere" turns the reader back to West Africa, where the next sentence picks up. The denial answer is too extreme and is contradicted by "and it is." Factories and bluegrass come several sentences later, so those answers describe other parts of the passage.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${BANJO}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `introduce one further change made to the instrument`,
      `balance the changes described with a claim of continuity`,
      `argue that the earliest banjos were the best made`,
      `repeat the opening claim that the banjo is American`,
    ],
    correctAnswer: 1,
    explanation: `"Each stage changed the banjo" gathers up everything before it, and "yet a player from any one of them would recognize the instrument" adds that something stayed the same. No new change is introduced and no period's banjos are ranked above another's. The sentence spans West Africa to bluegrass, so it does not simply repeat the claim that the story is American.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Zebra stripes (natural science) ─────────────
  {
    question: `${ZEBRA}\n\nWhich of the following best describes the organization of the passage?`,
    options: [
      `One explanation is introduced, tested, and then replaced by a second`,
      `A single experiment is followed from its design through to its results`,
      `Two explanations are introduced, and then the tests of each are weighed`,
      `The history of an idea is traced from its first statement to today`,
    ],
    correctAnswer: 2,
    explanation: `Both explanations are laid out first ("The first holds… The second holds…"), and only then does the passage turn to the tests of each. The "introduced, tested, and then replaced" answer describes a one-at-a-time order the passage does not use, and the first idea is called disappointing, not replaced. Several tests are mentioned briefly; no single experiment is followed through.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${ZEBRA}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `give a cautious verdict on the two explanations`,
      `declare that the question is permanently settled`,
      `introduce a third explanation for zebra stripes`,
      `describe how the field trials with horses were run`,
    ],
    correctAnswer: 0,
    explanation: `"The matter is not closed" keeps the question open, while "the flies are, for now, ahead" says which explanation the evidence currently favors: a verdict, but a cautious one. "Permanently settled" is extreme and contradicted by "not closed." No third explanation appears, and the trials were described in the sentence before.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Closed mill (social science) ─────────────
  {
    question: `${MILL}\n\nThe passage as a whole can best be described as moving from:`,
    options: [
      `a success, to a loss, to a failed attempt at recovery, to a second loss`,
      `a loss, to a failed attempt at recovery, to a better one, to the result`,
      `a present result, to its causes, to a warning, to a proposed new law`,
      `a loss, to a debate over who was to blame, to a protest, to the result`,
    ],
    correctAnswer: 1,
    explanation: `Map the paragraphs: the mill closes, the factory plan fails, the workshop plan works, and today the building employs more people than before. The answer that begins with a success adds a first step the passage does not have and ends with a second loss that contradicts paragraph 4. No one debates blame or protests.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${MILL}\n\nThe main function of the second paragraph is to:`,
    options: [
      `report how many firms now fill the old mill`,
      `explain why the textile mill had to shut down`,
      `introduce the craftspeople who rented space`,
      `describe a first response that did not succeed`,
    ],
    correctAnswer: 3,
    explanation: `"First tried" and "No company accepted" show the paragraph's job: the council's opening attempt, which failed and so sets up the second plan. The number of firms is in paragraph 4 and the craftspeople are in paragraph 3, so those answers are true of the passage but describe other paragraphs. The passage never says why the mill closed.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${MILL}\n\nThe sentence "A second plan worked better" signals a shift from:`,
    options: [
      `an unsuccessful effort to a successful one`,
      `a successful effort to an unsuccessful one`,
      `the town's past to forecasts of its future`,
      `the council's view to the workers' view`,
    ],
    correctAnswer: 0,
    explanation: `Before the sentence, the factory plan fails ("No company accepted"); after it, the workshop plan fills the mill. The answer with the same pieces in the opposite order is reversed. The passage reaches the present in paragraph 4 but forecasts nothing, and the workers' view is never given.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },

  // ───────────── Painter's reception (humanities) ─────────────
  {
    question: `${PAINTER}\n\nThe passage shifts from:`,
    options: [
      `the later acclaim for Sorvino's work to its early rejection`,
      `Sorvino's paintings of rooms to her paintings of people`,
      `the early rejection of Sorvino's work to its later acclaim`,
      `one critic's harsh opinion to a rival critic's reply`,
    ],
    correctAnswer: 2,
    explanation: `Paragraph 1 reports the unkind reviews and poor sales of 1962; "Sixty years on" turns to museums, admirers and record crowds. The answer that starts with acclaim has the two halves reversed. The same canvases are discussed throughout, and no second critic replies to the first.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${PAINTER}\n\nThe main function of the first paragraph is to:`,
    options: [
      `list the museums that now own Sorvino's canvases`,
      `establish the poor reception that later acclaim is set against`,
      `explain why Sorvino chose to paint kitchens and laundry`,
      `argue that the critics of 1962 judged the work correctly`,
    ],
    correctAnswer: 1,
    explanation: `The first paragraph gives the starting point, a show that critics mocked and buyers ignored, so that the reversal in paragraph 2 stands out. The museums belong to paragraph 2 and are not listed by name. The passage never explains Sorvino's choice of subject, and the later acclaim contradicts the idea that the author sides with the 1962 critics.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Lake trips (literary narrative) ─────────────
  {
    question: `${LAKE}\n\nThe second paragraph differs from the first in that it:`,
    options: [
      `turns from one recent visit to repeated childhood trips`,
      `turns from the narrator's view to Uncle Rafa's view`,
      `turns from the lake itself to the family's home`,
      `turns from repeated childhood trips to one recent visit`,
    ],
    correctAnswer: 3,
    explanation: `"Every August" in paragraph 1 describes a routine repeated over years; "I went back alone last summer" narrows to a single recent trip. The answer with the visit first has the order reversed. The narrator tells both paragraphs, and both are set at the lake.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${LAKE}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `tie the present visit back to the family memory`,
      `show that the narrator dislikes the rebuilt dock`,
      `explain how Uncle Rafa came to lose his hats`,
      `reveal that the narrator regrets returning alone`,
    ],
    correctAnswer: 0,
    explanation: `Taking off the hat "just in case" only makes sense because of the eleven hats in paragraph 1, so the sentence connects the solitary visit to the old family joke. The narrator notes the new dock without judging it, and no regret is expressed; both answers are unsupported. How the hats were lost (the wind) was explained in paragraph 1.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Octopus (natural science) ─────────────
  {
    question: `${OCTOPUS}\n\nThe passage is organized primarily as:`,
    options: [
      `a sequence of events told in the order they occurred`,
      `a general claim supported by a series of examples`,
      `a comparison of octopuses and clams point by point`,
      `a problem followed by a proposed solution to it`,
    ],
    correctAnswer: 1,
    explanation: `The first sentence claims that octopuses are strong problem solvers, and the next three sentences each give an example: jar lids, coconut shells, night raids. The examples are not steps in one story, so the time-order answer does not fit. Clams and snails appear only once, in passing, which makes the comparison answer too narrow.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${OCTOPUS}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `withdraw the claim made in the first sentence`,
      `add a fourth example of octopus problem solving`,
      `qualify the passage's claim without giving it up`,
      `compare octopus and human thinking in detail`,
    ],
    correctAnswer: 2,
    explanation: `"None of this proves that an octopus thinks as we do" sets a limit on the claim, and "but it is hard to call such an animal simple" keeps the main point. Withdrawing the claim is too strong and is contradicted by the second half of the sentence. No new example is given, and human thinking is mentioned only to mark the limit, not compared in detail.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },

  // ───────────── Street trees and crime (social science) ─────────────
  {
    question: `${TREES}\n\nWhich of the following best describes the organization of the passage?`,
    options: [
      `A finding is reported, one reading of it is questioned, and a study testing both readings is described`,
      `A finding is reported, shown by a later study to be false, and replaced with a different finding`,
      `A study is described, its method is criticized, and the author calls for more careful research`,
      `A theory is proposed, two cities are compared, and the theory is confirmed without reservation`,
    ],
    correctAnswer: 0,
    explanation: `The passage reports the link between trees and lower crime, questions the "greenery calms people" reading by raising a second one (organized blocks), and then describes a study built to separate the two. The finding itself is never shown to be false; only its explanation is in doubt, so the "false and replaced" answer goes too far. The study's method is not criticized, and nothing is confirmed without reservation.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${TREES}\n\nThe sentence "But trees are not planted at random" mainly serves to:`,
    options: [
      `deny that crime falls on streets where trees are planted`,
      `describe the method used in the study that follows`,
      `argue that cities should spread their trees more evenly`,
      `introduce a reason to doubt the explanation just offered`,
    ],
    correctAnswer: 3,
    explanation: `The sentence comes right after "Perhaps it does" and opens the case for a second explanation: the blocks that get trees may differ from other blocks to begin with. It does not deny the drop in crime, which the passage accepts as repeated in several cities. The study's method comes two sentences later, and the passage makes no recommendation about where to plant.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${TREES}\n\nThe final sentence of the passage mainly serves to:`,
    options: [
      `show that trees alone explain the drop in crime`,
      `indicate that each explanation has some support`,
      `show that trees have no effect on crime at all`,
      `indicate that the study could not compare the blocks`,
    ],
    correctAnswer: 1,
    explanation: `Crime fell even on blocks still waiting for trees, which supports the organized-neighbors explanation; it fell "somewhat more" where trees had arrived, which supports an effect of the trees themselves. Each of the "trees alone" and "no effect at all" answers takes one half of the sentence and ignores the other. The study did compare the two kinds of blocks; the sentence reports the outcome.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${BRIDGE_PASSAGE}

The main function of the third paragraph is to:`,
    options: [`show the value of a feature that few people had noticed.`, `explain why the province decided to inspect its river bridges.`, `cast doubt on Toth's promise that the bridge would be boring.`, `describe the methods engineers use to repair cracked concrete.`],
    correctAnswer: 0,
    explanation: `The second paragraph leaves the hollow piers as an odd detail in a footnote. The third pays that detail off: the shafts allow an inspection before lunch while other bridges need divers and months, and the admired bridges close. The paragraph does not say why the inspections were ordered. An uneventful inspection fits Toth's promise rather than casting doubt on it, and the repair gets only half a sentence.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BRIDGE_PASSAGE}

The last sentence of the passage mainly serves to:`,
    options: [`show that the town has finally improved the look of its bridge.`, `warn that the river may one day bring the bridge down.`, `blame the photographer for leaving out the repaired crack.`, `suggest, with humor, that the bridge is still plain.`],
    correctAnswer: 3,
    explanation: `On the postcards, the sunset and the river supply the beauty, "doing most of the work," so the joke is that the bridge is as plain as ever. That fits a passage in which its value lies in what cannot be seen. Nothing was done to its appearance, "work" refers to the picture and not to damage by the river, and the crack was fixed long before and has nothing to do with the photograph.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BRIDGE_PASSAGE}

Which of the following best describes how the passage is organized?`,
    options: [`A problem is stated, two solutions are compared, and the cheaper one is chosen`, `A plain design is shown, an overlooked detail is noted, and a later event proves its value`, `A designer's promise is quoted, tested by engineers, and shown to have been mistaken`, `Several bridges are described one after another, in the order in which they were built`],
    correctAnswer: 1,
    explanation: `The links are the "boring" design, the hollow piers mentioned "only in a footnote," and the 1987 inspections in which those piers matter. No second design is compared, although cheapness is one reason for the vote. The promise of a boring bridge turns out to be kept, not mistaken. Other bridges appear only as background, and the passage does not move through them in order.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-structure-function-act')
