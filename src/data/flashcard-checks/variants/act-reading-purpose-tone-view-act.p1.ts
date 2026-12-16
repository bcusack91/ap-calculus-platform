import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-purpose-tone-view-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A main-purpose choice is a verb plus a subject. How do you pick the right verb family?`]: {
    kind: 'concept',
    more: [
      {
        question: r`It is widely repeated that a goldfish forgets everything within three seconds. Fish kept in laboratory tanks tell a different story. Goldfish trained to push a lever for food at a set hour kept arriving at the lever at that hour for weeks, and fish taught to swim through a gap in a net found the gap again months later. Whatever their limits, a three-second memory is not one of them.

The main purpose of the passage is to:`,
        options: [
          r`defend a popular belief about goldfish memory.`,
          r`describe how a belief about goldfish memory began.`,
          r`challenge a popular belief about goldfish memory.`,
          r`recount one goldfish's escape through a fishing net.`,
        ],
        correctAnswer: 2,
        explanation: r`The passage opens with what "is widely repeated" and then answers it with evidence, ending "a three-second memory is not one of them," so it pushes back on a common belief: the challenge family. "Defend" reverses the author's direction. The passage never says how the belief began, and the net is one example in a lab, not a story of an escape.`,
      },
      {
        question: r`A pressure cooker cooks food faster because it raises the boiling point of water. In an open pot at sea level, water cannot get hotter than 100 degrees Celsius; extra heat only makes it boil away faster. Sealing the pot traps the steam, and the trapped steam nearly doubles the pressure inside. At that pressure water stays liquid up to about 120 degrees, and food cooks in roughly a third of the usual time.

The main purpose of the passage is to:`,
        options: [
          r`explain why a sealed pot cooks food more quickly.`,
          r`argue that every kitchen needs a pressure cooker.`,
          r`recount how the first pressure cooker was invented.`,
          r`describe the dangers of cooking in a sealed pot.`,
        ],
        correctAnswer: 0,
        explanation: r`The passage informs without taking a side, walking through cause and effect, so the verb is "explain" and the subject is why sealed pots cook faster. Nothing says anyone should buy one, so "argue" is the wrong verb family. No invention story is told, and no dangers are mentioned.`,
      },
    ],
  },
  [r`A purpose choice has a fitting verb, but its subject matches only one sentence of the passage. Keep it or reject it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When the Lindgren Library opened in 1904, it lent books only to men who owned property. Within ten years it had dropped that rule, opened a children's room, and begun sending a horse-drawn wagon of books to farms too far out for a weekly trip to town. By 1930 a third of its borrowers lived outside the town limits. The building has changed little since, but the people it serves have changed almost entirely.

Which statement of the passage's purpose is wrong because its subject is too narrow?`,
        options: [
          r`show how one library came to serve a far wider public`,
          r`describe the wagon that carried books out to farms`,
          r`argue that libraries should close their children's rooms`,
          r`trace a library's change from closed to open lending`,
        ],
        correctAnswer: 1,
        explanation: r`The book wagon fills part of one sentence, so a purpose built on it is too narrow, even though "describe" is a fitting verb. "Serve a far wider public" and "change from closed to open lending" both cover the whole passage. The statement about closing children's rooms is wrong too, but because it is unsupported and reverses the passage, not because it is narrow.`,
      },
      {
        question: r`Moving a whole house sounds impossible, but towns do it more often than people think. Crews first dig around the foundation and slide steel beams under the floor. Hydraulic jacks, all run from one pump so they rise together, lift the house a few inches at a time. The house is then rolled onto wheeled dollies and towed, often at walking pace, to its new lot. In 2019 the town of Evers moved eleven houses to make room for a levee.

The main purpose of the passage is to:`,
        options: [
          r`explain how jacks lift every corner of a house evenly.`,
          r`describe why the town of Evers needed to build a levee.`,
          r`argue that towns move far too many houses each year.`,
          r`explain the process by which a whole house is moved.`,
        ],
        correctAnswer: 3,
        explanation: r`The passage walks through the whole job, from digging to towing, so the subject that covers it all is the process of moving a house. The jacks fill one sentence, so that choice is too narrow despite its fitting verb. Evers is a closing example whose reasons are not explained, and nothing argues that towns move too many houses.`,
      },
    ],
  },
  [r`'The author most likely mentions X in order to...' What is the deletion test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Today a bag of white sugar costs less than a bag of coffee and sits on every grocery shelf. In the 1500s, sugar was so costly in Europe that wealthy families kept it in locked chests and set out sugar sculptures at banquets to show off their wealth. The change came with large plantations and, later, with sugar beets that could be grown in cold climates.

If the sentence about locked chests and sugar sculptures were deleted, the passage would chiefly lose:`,
        options: [
          r`an example of how sugar is grown in cold climates.`,
          r`a contrast that makes sugar's cheapness stand out.`,
          r`a concession to readers who think sugar is unhealthy.`,
          r`a reason that sugar from plantations cost so much.`,
        ],
        correctAnswer: 1,
        explanation: r`Without the 1500s sentence, the cheap bag of sugar has nothing to be measured against, so the sentence's job is contrast. Cold-climate beets appear in a different sentence, and no one's health worries are raised or answered. The plantations are what made sugar cheaper, not a reason it was costly.`,
      },
      {
        question: r`The Atacama Desert is drier than almost anywhere on Earth. Some of its weather stations have never recorded a drop of rain. Scientists testing equipment for Mars have used its soil because so little lives in it. Even so, when a rare storm does arrive, seeds that have waited in the ground for years bloom within days, and parts of the desert turn pink and purple.

The author most likely mentions that some weather stations "have never recorded a drop of rain" in order to:`,
        options: [
          r`stress just how extreme the desert's dryness is.`,
          r`prove that no storm has ever reached the desert.`,
          r`contrast the desert's soil with the soil of Mars.`,
          r`explain how seeds there survive for so many years.`,
        ],
        correctAnswer: 0,
        explanation: r`The sentence just before claims the desert is "drier than almost anywhere," and the rainless stations give that claim a striking measure, so the job is emphasis. "No storm has ever reached" is contradicted by the rare storms later in the passage. Mars is compared in a different sentence, and the detail says nothing about how seeds survive.`,
      },
    ],
  },
  [r`A passage states a cost or drawback, and the next sentence begins 'Yet' and lists benefits. What job does the drawback do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[1] Studies of children under ten find almost no link between time spent on homework and later test scores. [2] It is true that homework can teach a young child to plan and to work alone. [3] But those habits can be taught in class, and an hour of evening worksheets costs families time they cannot get back. [4] Schools should drop homework for young children.

Which statement from the passage is a concession that the author then answers?`,
        options: [
          r`Studies find no link to test scores.`,
          r`Schools should drop homework for children.`,
          r`Those habits can be taught in class.`,
          r`Homework can teach planning and working alone.`,
        ],
        correctAnswer: 3,
        explanation: r`Sentence 2 begins "It is true that" and grants a point for homework, and Sentence 3 answers it with "But," so the planning point is the concession. The study finding is the author's own evidence, the call to drop homework is the conclusion, and "taught in class" is the answer to the concession, not the concession itself.`,
      },
      {
        question: r`The Rennick dam blocks the spring run of river herring, and the count of fish above it has fallen by nine-tenths since 1960. The dam also produces a little electricity, about enough for four hundred homes. That is a real benefit. But four hundred homes can be powered by one small solar field, while the herring have nowhere else to go. The dam should come down.

The author most likely mentions the electricity the dam produces in order to:`,
        options: [
          r`argue that the dam should be kept for its power.`,
          r`explain why the herring count has fallen so far.`,
          r`acknowledge what the dam offers before rejecting it.`,
          r`prove that solar fields cost less to build than dams.`,
        ],
        correctAnswer: 2,
        explanation: r`"That is a real benefit" grants the point, and "But" answers it on the way to "The dam should come down," so the electricity is a concession. Keeping the dam for its power mistakes the concession for the conclusion. The power has nothing to do with why the herring declined, and no building costs are compared.`,
      },
    ],
  },
  [r`A choice for 'The author mentions the 1953 storm in order to...' reads 'give the date of a storm'. Why is it a trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Lighthouses once needed a keeper on site every night of the year. The keeper trimmed the wick, wound the clockwork that turned the lens, and logged every passing ship. At Skerry Point, a single family kept the light for ninety-two years, across three generations. Automation ended the job, and by 1990 the last keepers had handed over their keys.

Asked why the author mentions the Skerry Point family, a student answers: "to tell how long one family kept the light." What is wrong with this answer?`,
        options: [
          r`It says what the detail is, not what it does.`,
          r`It gets the number of years kept wrong.`,
          r`It is too extreme for the passage's tone.`,
          r`It names a detail the passage never gives.`,
        ],
        correctAnswer: 0,
        explanation: r`The student's answer only restates the detail's content; a purpose answer must name its job, here showing how fully the work could fill a family's life. The answer's facts are accurate, the passage does give the detail, and nothing in it is extreme, so the other diagnoses do not fit.`,
      },
      {
        question: r`Early in a fever outbreak in 1870, the town of Ardley closed its schools and theaters within two days of the first cases. The nearby town of Brisco waited three weeks, and in the meantime held its spring fair, which drew crowds from across the county. Over the next months, Brisco lost about twice as many people per thousand as Ardley did.

The author most likely mentions the spring fair in order to:`,
        options: [
          r`record the date of a fair held in Brisco.`,
          r`show the delay that set Brisco apart from Ardley.`,
          r`argue that fairs should be banned in epidemics.`,
          r`explain how the fever spread from town to town.`,
        ],
        correctAnswer: 1,
        explanation: r`Ardley closed things down at once, while Brisco gathered crowds; the fair is the detail that makes the contrast in timing concrete. "Record the date" only describes content, and the passage gives no date for the fair anyway. No ban is proposed, and the passage never explains how the fever moved between towns.`,
      },
    ],
  },
  [r`A tone question asks for the author's attitude. What two things do you judge, and in what order?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The cargo ship Halden sank in the North Channel on March 3, 1951, with a crew of twenty-two aboard. A storm with winds above sixty miles an hour had been forecast the day before. The ship left port on schedule. Eleven crew members reached a lifeboat and were picked up the next morning; the others were not found. The inquiry recommended that captains be given the authority to delay a departure.

The tone of the passage is best described as:`,
        options: [
          r`grieving and mournful`,
          r`angry and accusing`,
          r`hopeful and upbeat`,
          r`factual and objective`,
        ],
        correctAnswer: 3,
        explanation: r`The subject is a tragedy, but the passage uses no charged words: dates, wind speeds and the inquiry's finding are reported plainly, so the direction is neutral and the tone objective. Grief and anger would need words like "tragic" or "reckless," which never appear. Nothing in it is upbeat.`,
      },
      {
        question: r`The town's new skate park opened in May, and it has been a triumph. On weekday afternoons, dozens of teenagers who once had nowhere to go fill its ramps until dusk. Neighbors who feared the noise now stop to watch. The park cost less than a single traffic circle, and it has proved a bargain for the town.

Which pair of words from the passage most clearly sets the direction of the author's attitude?`,
        options: [
          r`"May" and "afternoons"`,
          r`"ramps" and "dusk"`,
          r`"triumph" and "bargain"`,
          r`"teenagers" and "neighbors"`,
        ],
        correctAnswer: 2,
        explanation: r`Direction comes from charged words: "a triumph" and "a bargain" judge the park, and both point positive. Dates, times, objects and groups of people are neutral facts that would appear in any report, so they set no direction.`,
      },
    ],
  },
  [r`An author praises someone calmly, through plain facts. Two choices are 'quiet admiration' and 'breathless worship'. Which fits, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The company says its new battery will let an electric car travel a thousand miles on one charge. The claim may prove true. So far, though, the only test was run by the company itself, on a closed track, at a steady thirty miles an hour. Drivers who use highways in winter may want to wait for an outside test before planning a long trip.

The author's attitude toward the company's claim is best described as:`,
        options: [
          r`harsh contempt`,
          r`cautious doubt`,
          r`eager belief`,
          r`grave alarm`,
        ],
        correctAnswer: 1,
        explanation: r`"May prove true" and the gentle advice to wait show doubt held at a mild strength: cautious doubt. "Harsh contempt" has the right direction but too much strength, since the author never attacks the company. Eager belief has the wrong direction, and nothing in the passage signals danger or alarm.`,
      },
      {
        question: r`I have heard the Oriel Quartet perhaps forty times, and Thursday's concert was the finest chamber music I have ever attended. From the first note, the hall went utterly still. The slow movement was so beautiful that the man beside me forgot to turn his program page for ten minutes. I would cross an ocean to hear them play it again.

The author's attitude toward the concert is best described as:`,
        options: [
          r`rapturous enthusiasm`,
          r`polite approval`,
          r`measured interest`,
          r`faint disappointment`,
        ],
        correctAnswer: 0,
        explanation: r`Here the passage's own words are extreme ("the finest I have ever attended," "utterly still," "cross an ocean"), so a strong positive choice is right. "Polite approval" and "measured interest" have the right direction but too little strength, and nothing in the passage is disappointed.`,
      },
    ],
  },
  [r`A tone choice is a pair, such as 'admiring, with reservations'. How do you test it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new reading program at Lark Elementary is working: second graders who read below grade level in September gained, on average, a full year by June. Teachers praise its short daily lessons, and parents report children reading at bedtime without being asked. The program's grant, however, runs out next summer, and the district has not said whether it will pay to continue.

The author's attitude toward the program is best described as:`,
        options: [
          r`doubtful of its results, and uneasy about funding`,
          r`pleased with its results, and sure of its future`,
          r`doubtful of its results, and sure of its future`,
          r`pleased with its results, but uneasy about funding`,
        ],
        correctAnswer: 3,
        explanation: r`"Is working" and the year of gains supply the pleased half, and "however" turns to the grant running out with no promise from the district, which supplies the uneasy half. "Sure of its future" fails its second half, and any choice beginning "doubtful of its results" fails its first half.`,
      },
      {
        question: r`My brother's first loaf of bread came out closer to a doorstop. He named it Gerald. He kept Gerald on the windowsill for a month, introduced it to guests, and finally buried it in the garden with a short speech. His second loaf was excellent. I still miss Gerald.

A student describes the narrator's attitude as "amused, yet bitter." Which evaluation of that description is correct?`,
        options: [
          r`Both halves fit the jokes and the complaints.`,
          r`The second half fits, but nothing is amused.`,
          r`The first half fits, but nothing is bitter.`,
          r`Neither half fits, since the tone is neutral.`,
        ],
        correctAnswer: 2,
        explanation: r`The naming, the introductions and the garden speech are plainly amused, so the first half fits. "I still miss Gerald" is a joke told fondly, and the narrator complains about nothing, so "bitter" fails, and one wrong half sinks the description. The passage has no complaints and is far from neutral.`,
      },
    ],
  },
  [r`An author writes 'Admittedly, the plan is expensive' and spends the rest of the passage backing the plan. What is the main attitude?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Granted, a highway bypass would take trucks off Millbrook's main street, and the noise there is real. Yet the proposed route crosses the only wetland in the county, where more than a hundred bird species nest, and the state's own study predicts that truck traffic on the old road would fall by just a fifth. A fifth is not worth a wetland. The bypass should not be built.

The author's main attitude toward the bypass is best described as:`,
        options: [
          r`reasoned opposition`,
          r`eager support`,
          r`open uncertainty`,
          r`amused indifference`,
        ],
        correctAnswer: 0,
        explanation: r`"Granted" marks the noise relief as a concession, and the author ends on "The bypass should not be built," backed by evidence, so the main attitude is reasoned opposition. "Eager support" takes the concession for the conclusion. The final sentence settles the question, and nothing about the wetland is treated as a joke.`,
      },
      {
        question: r`Of course, a four-day festival on the town green will leave the grass torn up, and residents nearby will lose some sleep. The organizers have promised to reseed the green and to end the music at ten each night. Last year's festival drew more visitors than any weekend since the mill closed, and the cafes on Front Street did a month's business in four days. The town should welcome it back.

Which statement from the passage expresses the author's main attitude toward the festival?`,
        options: [
          r`The festival will leave the green torn up.`,
          r`Residents nearby will lose some sleep.`,
          r`The organizers will reseed the green.`,
          r`The town should welcome the festival back.`,
        ],
        correctAnswer: 3,
        explanation: r`"Of course" introduces the torn grass and lost sleep as concessions, and the passage ends on the side the author takes: the town should welcome the festival back. The two drawbacks are points granted to the other side, and the reseeding promise is a reply to them, not the author's overall judgment.`,
      },
    ],
  },
  [r`A narrator jokes about a relative's odd habits but has kept every note the relative wrote. Mockery or affection?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Aunt Rosalind could not cook, and she knew it. Her lasagna was famous in our family for being burnt and frozen at the same time. She served it every Christmas anyway, announcing each year that this time she had figured it out. We ate every bite. Last December, years after she died, my cousin served a lasagna that was burnt and frozen at once, and the whole table stood up and cheered.

Which detail most clearly shows that the narrator's humor is affectionate rather than mocking?`,
        options: [
          r`The lasagna was burnt and frozen at once.`,
          r`She said each year she had figured it out.`,
          r`The family cheered a copy of her lasagna.`,
          r`She could not cook, and she knew she couldn't.`,
        ],
        correctAnswer: 2,
        explanation: r`Cheering a deliberately ruined lasagna years after her death is a tribute, which shows the jokes come from fondness. The burnt-and-frozen dish, her yearly announcement and her poor cooking are the jokes themselves; on their own they could be read as teasing, so they do not settle the direction.`,
      },
      {
        question: r`Mr. Ferraro, our neighbor, mowed his lawn every Saturday at seven in the morning, rain or shine, and once during a light snowfall. He measured the grass with a ruler first. We children called him the Colonel and timed his laps from behind the curtains. When he moved away, the new owners let the grass grow long, and my father, who had complained about the mower for twenty years, began setting his own alarm for seven.

The narrator's attitude toward Mr. Ferraro is best described as:`,
        options: [
          r`harsh, mocking scorn`,
          r`warm, teasing fondness`,
          r`nervous, fearful respect`,
          r`flat, uninterested calm`,
        ],
        correctAnswer: 1,
        explanation: r`The snowfall mowing, the ruler and the nickname are jokes, and the father missing the mower enough to set an alarm shows the family's fondness, so humor plus fondness is warm, teasing affection. "Mocking scorn" keeps the jokes but has the wrong direction. The children's game is playful, not fearful, and the vivid detail is not uninterested.`,
      },
    ],
  },
  [r`A writer calls a parking plan 'a masterpiece', then notes nine thousand fans and four thousand spaces. How do you read 'masterpiece'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The county's new permit office is, according to its website, "built for efficiency." Applicants take a number at the door, wait to be told which window to visit, and then wait again at that window to be handed a form that is also available online. The form must be printed, signed and returned to the first window. On Tuesday, the efficient part of my visit took four hours.

In the last sentence, the author uses the word "efficient" to suggest that the office:`,
        options: [
          r`works slowly, whatever its website claims.`,
          r`is truly faster than the old office was.`,
          r`has a website that saves applicants time.`,
          r`should hire more staff for the windows.`,
        ],
        correctAnswer: 0,
        explanation: r`"Efficient" clashes with four hours of waiting and a form sent back to the first window, so the word is ironic and means the opposite: the office is slow. "Truly faster" takes the word at face value. The website is mentioned only as the source of the slogan, and no remedy such as hiring is proposed.`,
      },
      {
        question: r`The new footbridge over the Calla River is a masterpiece. It took eight months to build and came in under budget. Its single arch carries cyclists and walkers above the floodline, and since it opened, the walk from the east side to the hospital has shrunk from forty minutes to twelve. On clear evenings, half the town seems to be standing on it to watch the sun go down.

How should "a masterpiece" be read in this passage?`,
        options: [
          r`as irony, since the details contradict it`,
          r`as a quotation of the builders' own boast`,
          r`as mild doubt about the bridge's design`,
          r`as sincere praise, since the details fit it`,
        ],
        correctAnswer: 3,
        explanation: r`Irony needs a clash, and here every detail (under budget, a shorter walk, crowds at sunset) backs the praise, so the details set a positive direction and the word is sincere. Reading it as irony ignores those details. The word is the author's own, not a quotation, and nothing doubts the design.`,
      },
    ],
  },
  [r`An adult narrator recalls being fifteen. A question asks how the narrator felt at fifteen. What is the trap, and what marks the gap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At sixteen I thought my father's garage, with its jars of sorted screws and its pegboard of outlined tools, was the dullest place on earth, and I avoided it. I am forty now. Last month I bought a pegboard, and I spent a whole Sunday tracing each tool's outline onto it with a marker, and I enjoyed every minute.

How does the narrator NOW regard the kind of order the father kept in his garage?`,
        options: [
          r`with the boredom felt at sixteen`,
          r`with a wish to avoid the garage`,
          r`with appreciation, even sharing it`,
          r`with embarrassment for the father`,
        ],
        correctAnswer: 2,
        explanation: r`"I am forty now" marks the present, and copying the pegboard and enjoying "every minute" show the narrator now shares the father's taste for order. Boredom and avoiding the garage belong to the narrator at sixteen, so they answer for the wrong time. Nothing suggests embarrassment.`,
      },
      {
        question: r`For years I believed my older sister had left our town because she thought she was too good for it. I was twelve when she went, and I told my friends she had abandoned us. Only after I moved away myself, and sent home half of every paycheck as she had, did I understand that leaving was the only way she could help.

Which choice best describes how the narrator's view of the sister's leaving changes?`,
        options: [
          r`sympathetic then; bitter now`,
          r`bitter then; sympathetic now`,
          r`admiring then; admiring now`,
          r`bitter then; still bitter now`,
        ],
        correctAnswer: 1,
        explanation: r`"I was twelve" and "abandoned us" give the narrator then: bitter. "Only after I moved away myself... did I understand" marks the narrator now: sympathetic. "Sympathetic then; bitter now" reverses the two times, "still bitter" ignores the shift, and the child never admired the leaving.`,
      },
    ],
  },
  [r`A passage uses 'she' throughout and reports only one character's thoughts, while other people's feelings are only guessed at. What point of view is it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Oskar had rehearsed the apology on the bus, but when Lena opened the door, the words left him. She looked tired, or maybe angry; he could never tell with her. He held out the borrowed camera, cleaned and back in its case. She took it, turned it over, and said nothing for a long moment. He wondered whether she had already decided not to forgive him.

Which detail best shows that the narration is limited to Oskar's point of view?`,
        options: [
          r`He had rehearsed the apology on the bus.`,
          r`Lena looked tired, or maybe angry.`,
          r`He held out the camera in its case.`,
          r`She took it and turned it over.`,
        ],
        correctAnswer: 1,
        explanation: r`"Tired, or maybe angry" is a guess at Lena's feelings, which shows the narrator cannot see inside her mind, only Oskar's. The rehearsed apology is Oskar's own thought, so it shows access to him but not a limit. Handing over the camera and Lena turning it over are outward actions any narrator could report.`,
      },
      {
        question: r`The night before the auction, Hattie walked through the barn one last time. She ran her hand along the stall where the gray mare had stood and tried to remember the year her father built it. Outside, her nephew was loading boxes into the truck, whistling. Hattie could not decide whether he was glad to be done with the farm or only whistling to keep busy.

The narrator of the passage is best described as:`,
        options: [
          r`a third-person narrator inside Hattie's mind only`,
          r`a third-person narrator inside both of their minds`,
          r`Hattie herself, telling her story in the first person`,
          r`the nephew, recalling his aunt's last night at the farm`,
        ],
        correctAnswer: 0,
        explanation: r`The passage uses "she" and reports Hattie's memories, while the nephew's feelings are only guessed at ("could not decide whether"), so it is third person limited to Hattie. A narrator in both minds would tell us why the nephew whistles. No "I" appears, so neither Hattie nor the nephew is telling it.`,
      },
    ],
  },
  [r`A character calls a family quilt 'just an old blanket' but will not let anyone else fold it. Which shows the real attitude, the words or the actions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"I'm thrilled for you," Dev told his roommate when the acceptance letter from the conservatory came. "Really. You earned it." He said it twice more at dinner. Then he went to his room, closed the door, and played the opening of his own audition piece, the one the conservatory had turned down, until long after midnight. He did not come out to see his roommate off in the morning.

The passage suggests that Dev's real feeling about his roommate's news is:`,
        options: [
          r`pure joy, exactly as he says`,
          r`relief that he did not apply`,
          r`anger at his roommate's family`,
          r`envy that he does not voice`,
        ],
        correctAnswer: 3,
        explanation: r`His words say "thrilled," but shutting himself away with the piece the conservatory rejected and skipping the goodbye show envy, and the actions outweigh the words. "Pure joy" takes his words at face value. He did apply and was turned down, which contradicts relief, and the roommate's family never appears.`,
      },
      {
        question: r`Grandpa Felix insisted he had no interest in the new baby. "Babies all look the same," he said, and went back to his newspaper. But he was the first to arrive at the hospital, an hour before visiting hours began, and the newspaper under his arm was still folded to the page he had been reading at breakfast. When the nurse asked who wanted to hold her first, his arms were already out.

Which detail is the strongest evidence of Felix's real attitude toward the baby?`,
        options: [
          r`He said that babies all look alike.`,
          r`He went back to reading his paper.`,
          r`He came an hour before visiting time.`,
          r`He carried a newspaper with him.`,
        ],
        correctAnswer: 2,
        explanation: r`Arriving first, an hour early, is an action that shows eagerness, and actions outweigh what a character says. "Babies all look alike" and going back to the paper are the show of indifference that his actions contradict. Merely carrying a newspaper reveals nothing about the baby.`,
      },
    ],
  },
  [r`On an author's-view question, a choice repeats a claim that appears almost word for word in the passage. Why might it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Many runners believe that stretching before a race prevents injury, and the coach Ada Brennan has told generations of students never to skip it. Large studies of runners, however, have not found that stretching beforehand reduces injuries. A gentle warm-up, a few minutes of easy jogging, does seem to help. The ritual most runners trust is not the one that protects them.

Which statement best expresses the author's own view?`,
        options: [
          r`Stretching before a race prevents most injuries.`,
          r`An easy jog protects runners better than stretching.`,
          r`Runners should give up stretching at all times.`,
          r`Coaches like Brennan should stop training runners.`,
        ],
        correctAnswer: 1,
        explanation: r`After the turn at "however," the author's unnamed judgments are that stretching has not been shown to help and that a warm-up jog does, ending "the ritual most runners trust is not the one that protects them." "Stretching prevents injuries" is the runners' and Brennan's reported view. Giving up stretching altogether and firing coaches are extreme claims the author never makes.`,
      },
      {
        question: r`It is often said that cats are aloof and care little for their owners. One research team placed seventy kittens in a room with their owners, had each owner leave for two minutes, and watched what happened on the owner's return. Most kittens greeted the owner and then went back to exploring, the same pattern seen in securely attached human infants. Aloofness, it seems, is in the eye of the beholder.

In the passage, the claim that cats "care little for their owners" is presented as:`,
        options: [
          r`a common belief that the author goes on to doubt`,
          r`the author's own conclusion from the kitten study`,
          r`a finding of the research team the author accepts`,
          r`a view the author shares but is unable to prove`,
        ],
        correctAnswer: 0,
        explanation: r`"It is often said" tags the claim as someone else's, and the study and the closing line ("in the eye of the beholder") show the author doubting it. The kittens' behavior points the other way, so it is neither the author's conclusion nor the team's finding, and the author does not share it.`,
      },
    ],
  },
  [r`In a passage that reports other people's opinions, where does the author's own view usually appear, and what do you ask about each reported view?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Supporters of school uniforms say uniforms end competition over clothes and save families money. The second claim holds up: in the districts studied, families spent less on school clothing after uniforms arrived. The first does not. Students simply competed over shoes, bags and haircuts instead. Uniforms may be worth adopting for their cost, but not as a cure for rivalry over who wears what.

With which statement would the author most likely agree?`,
        options: [
          r`Uniforms end students' contests over clothes.`,
          r`Uniforms should be dropped in every district.`,
          r`Uniforms have no effect on students at all.`,
          r`Uniforms do lower what families spend on clothes.`,
        ],
        correctAnswer: 3,
        explanation: r`The author accepts one of the supporters' claims ("The second claim holds up") and rejects the other ("The first does not"), so the author agrees uniforms save families money. Ending clothing contests is the rejected half. The author calls uniforms possibly "worth adopting," which contradicts dropping them, and students moving their rivalry to shoes and bags is itself an effect, so "no effect at all" is contradicted.`,
      },
      {
        question: r`Residents who want the old Bexley mill torn down make a strong case. The building is empty, its roof leaks, and repairs would cost more than a new library. Developers have offered to clear the site at no charge. Yet the mill is the last building in the county from its founding years, and towns that restored such buildings have turned them into markets and halls that pay for themselves. The mill should be saved.

Which choice best describes the author's view of the mill?`,
        options: [
          r`It should be cleared, since repairs cost too much.`,
          r`It should be sold to the developers at no charge.`,
          r`It should be restored rather than torn down.`,
          r`It should stand empty until the roof is fixed.`,
        ],
        correctAnswer: 2,
        explanation: r`Most of the passage reports the residents' case, but the turn at "Yet" and the last sentence, "The mill should be saved," give the author's view, which points to restoration. Clearing the mill is the residents' reported view. The developers offered to clear the site, not to buy it, and no one proposes leaving it empty.`,
      },
    ],
  },
}
