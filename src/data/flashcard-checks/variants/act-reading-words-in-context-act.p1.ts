import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-words-in-context-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A Reading stem asks what a word 'most nearly means' as it is used in the passage. What kind of word should you expect, and what is the real question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The planning committee had turned down every outside plan for the old rail yard, so the architects were surprised when its chair agreed to entertain their proposal for a public garden. She promised nothing. The committee, she said, would read the drawings, walk the site, and give the idea a fair hearing before its vote in May.

In which sentence is "entertain" used in the same sense as in the passage?`,
        options: [r`A juggler will entertain the guests at noon.`, r`They entertain friends at home on Sundays.`, r`She would not entertain any offer below cost.`, r`The band hopes to entertain a big crowd.`],
        correctAnswer: 2,
        explanation: r`In the passage the chair agrees to consider the proposal and give it a hearing, a less common sense of the word. Refusing to "entertain" an offer below cost uses that same sense: to consider. The juggler and the band use the everyday sense of amusing people, and entertaining friends at home is the sense of hosting guests.`,
      },
      {
        question: r`The old lighthouse on Gull Point stood on the highest rock of the island and commanded the whole eastern channel. From its gallery a keeper could follow every boat from the moment it rounded the cape until it tied up at the pier, and in fog the keeper's horn could be heard on both shores.

Which line of reasoning correctly finds what "commanded" most nearly means?`,
        options: [r`It usually means "ordered", so the tower gave orders to ships.`, r`It means "overlooked", since the keeper could see the whole channel.`, r`It means "led", since a lighthouse guides ships safely into port.`, r`It means "owned", since the keeper was in charge of the island.`],
        correctAnswer: 1,
        explanation: r`The next sentence says what the height gave the tower: a view of every boat in the channel, so "commanded" means overlooked. Reasoning from the usual meaning, "ordered", is exactly the trap these questions set. Nothing says the lighthouse guided ships into port or that the keeper owned or ran the island.`,
      },
    ],
  },
  [r`What are the four steps of substitute and reread on a words-in-context question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Grandfather's orchard had been failing for years. The spring after he retired, he attacked the overgrown trees with an energy none of us had seen in him: he cut out the dead wood, fed the soil, and propped up the oldest branches with forked poles. That autumn the trees bore their first full crop in a decade.

A student covers "attacked" and predicts a plain word for the gap. Which prediction fits the passage best?`,
        options: [r`damaged`, r`tackled`, r`criticized`, r`charged at`],
        correctAnswer: 1,
        explanation: r`Read on past the colon: he cut out dead wood, fed the soil and propped up branches, all work that helped the trees, so the plain word is "tackled" (took on with energy). "Damaged" and "charged at" are the literal senses of attack, contradicted by the full crop, and "criticized" is the sense of attacking an idea in words.`,
      },
      {
        question: r`At midnight the night nurse, Paul Ortega, relieved Hana Price, who had been on the ward since noon. She walked him from bed to bed, pointing out the patient who needed water every hour and the one who would try to get up alone. Then she signed the log, took her coat from the hook, and went home.

Substituted for "relieved" in the passage, which choice keeps what the passage means?`,
        options: [r`comforted`, r`freed from worry`, r`lightened`, r`took over from`],
        correctAnswer: 3,
        explanation: r`Put each choice back and reread: Ortega "took over from" Price fits, since she briefs him, signs out and goes home. "Comforted" and "freed from worry" are real senses of relieve, but nothing says Price was upset; the passage describes a change of shift. "Lightened" fits a load, not a nurse.`,
      },
    ],
  },
  [r`Rock is 'sound enough to carry a road'. The choices are noisy, solid, sensible and thorough. Why can you not answer from memory?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The forecast for the harbor regatta was fair, and by ten o'clock the bay was crowded with small boats under a cloudless sky. Only the oldest sailors watched the line of gray to the west and kept their spare sails close at hand. By two the wind had turned, and the race committee called everyone in.

"Just" is a real meaning of "fair". Why is it wrong here?`,
        options: [r`A forecast describes weather, and weather is not just or unjust.`, r`It is too rare a meaning for the word to have on this test.`, r`It is a negative word, and the passage is entirely positive.`, r`The forecast later proved wrong, so it was not fair to sailors.`],
        correctAnswer: 0,
        explanation: r`Only the sentence decides: a fair forecast followed by a cloudless sky means clear, pleasant weather, and weather cannot be just or unjust, so that real meaning fails here. "Just" is neither rare nor negative, and whether the forecast later proved wrong has nothing to do with what the word means in its sentence.`,
      },
      {
        question: r`Ruth kept her kitchen knives sharp enough to slice a tomato as thin as paper. She was just as careful with money, which is why the sharp rise in flour prices that winter worried her: in three weeks the cost of a sack doubled, and she began baking two loaves a day instead of four.

As it is used in the second sentence, the word "sharp" most nearly means:`,
        options: [r`keen-edged`, r`quick-witted`, r`sudden and steep`, r`loud and shrill`],
        correctAnswer: 2,
        explanation: r`The word carries two senses in one passage, so only its own sentence decides: a rise that doubles a price in three weeks is sudden and steep. "Keen-edged" is the sense from the first sentence about knives, and "quick-witted" and "loud and shrill" are other real senses (a sharp mind, a sharp cry) that cannot describe a price rise.`,
      },
    ],
  },
  [r`'Her reply was terse: three words.' What kind of clue follows the colon, and what other signals introduce it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The old ferry was spent; it could no longer cross the bay without a tug beside it. Even so, the town voted to keep it running through the summer, although several council members called the decision foolish. A new ferry, they pointed out, would cost less than a single year of tugboat fees.

Which words in the passage most directly restate the meaning of "spent"?`,
        options: [r`"the town voted to keep it running"`, r`"it could no longer cross the bay"`, r`"called the decision foolish"`, r`"would cost less than a single year"`],
        correctAnswer: 1,
        explanation: r`The semicolon signals a restatement: what follows it says the same thing as "spent" in other words, so a ferry that can no longer cross unaided is worn out. The vote and the council's objection come after "Even so" and "although", which mark contrasts, not restatements, and the cost of tug fees is a separate point.`,
      },
      {
        question: r`The transit committee's report was exhaustive, that is, it covered every bus route, every stop and every schedule change of the past ten years, down to the minute. Council members who had asked for a short summary received four hundred pages and a note apologizing for the delay.

As it is used in the passage, the word "exhaustive" most nearly means:`,
        options: [r`tired out`, r`quickly written`, r`badly organized`, r`fully complete`],
        correctAnswer: 3,
        explanation: r`"That is" introduces a restatement: the report covered every route, stop and change for ten years, so "exhaustive" means fully complete. "Tired out" confuses the word with exhausted, "quickly written" clashes with the apology for the delay, and nothing in the passage says the report was badly organized.`,
      },
    ],
  },
  [r`'Although the first act dragged, the second was brisk.' What kind of clue is 'although', and how does it give you the meaning?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Most of the hikers who reached the ridge that afternoon were worn out, sitting on rocks and passing water bottles back and forth. Nadia, by contrast, was fresh. She walked to the edge, studied the trail down the far side, and asked the guide whether there was time to climb the next peak before dark.

As it is used in the passage, the word "fresh" most nearly means:`,
        options: [r`newly made`, r`full of energy`, r`rude and bold`, r`cool and clean`],
        correctAnswer: 1,
        explanation: r`"By contrast" sets Nadia against hikers so tired they sat on rocks, so "fresh" means the opposite of worn out: full of energy, which her wish to climb another peak confirms. "Newly made" fits fresh bread, "cool and clean" fits fresh air, and "rude and bold" is the sense of a fresh remark; none describes a hiker set against tired ones.`,
      },
      {
        question: r`Lena Holloway's first draft of the graduation speech wandered from topic to topic for twenty minutes, and her teacher sent it back with a single note. The version she delivered in June was tight, though, and the audience, who heard three points in seven minutes, stood to applaud before she had left the stage.

As it is used in the passage, the word "tight" most nearly means:`,
        options: [r`closely focused`, r`firmly fastened`, r`short of money`, r`strict and harsh`],
        correctAnswer: 0,
        explanation: r`"Though" sets the delivered speech against a draft that wandered from topic to topic, so "tight" means the opposite of wandering: closely focused, which three points in seven minutes confirms. "Firmly fastened" is the literal sense (a tight knot), "short of money" is the sense in "money is tight", and "strict and harsh" describes a person, not a speech.`,
      },
    ],
  },
  [r`'Thin' describes a person in one sentence and a piece of evidence in another. Which check does this show, and what does 'thin' mean each time?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The kitchen of the old inn was bright, with tall windows facing south and white tiles on every wall. The new cook was bright too: within a week she had reorganized the pantry, worked out why the bread kept failing, and cut the grocery bill by a third without a single guest noticing.

As it describes the new cook, the word "bright" most nearly means:`,
        options: [r`well lit`, r`vivid`, r`clever`, r`shining`],
        correctAnswer: 2,
        explanation: r`The kind of thing described decides the sense: a bright kitchen is well lit, but a cook who works out why the bread keeps failing and cuts the bill is clever. "Well lit" and "shining" carry the kitchen's sense over to a person, and "vivid" fits a bright color, not a cook.`,
      },
      {
        question: r`Sales of new cars were soft all spring. Dealers cut prices, offered free oil changes for a year, and still had lots full of unsold models in June. By July the factory managers in Kendrick had begun talking openly about closing the night shift until the market recovered.

As it is used in the passage, the word "soft" most nearly means:`,
        options: [r`gentle`, r`quiet`, r`sluggish`, r`tender`],
        correctAnswer: 2,
        explanation: r`Ask what kind of thing is described: sales, not a pillow or a voice. Soft sales are sluggish, as the price cuts and lots full of unsold cars show. "Gentle", "quiet" and "tender" are the senses of soft for a touch, a voice and a sore spot, and none can describe a market.`,
      },
    ],
  },
  [r`A passage praises a short book as 'economical', and readers 'wanted more'. A choice says 'stingy', a sense the dictionary does list. Keep it or reject it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Critics expected the former mayor's memoir to be one long boast. Instead it was candid: she admitted that the stadium deal had been a mistake, described the night she nearly resigned, and printed the angry letter her own father sent after she lost the 2019 election. Readers who had never voted for her found themselves recommending it to friends.

As it is used in the passage, the word "candid" most nearly means:`,
        options: [r`blunt and tactless`, r`honest and open`, r`taken unposed`, r`boastful and vain`],
        correctAnswer: 1,
        explanation: r`The passage praises the memoir: readers who opposed her recommended it, so the word points in a positive direction, and "honest and open" fits her admissions. "Blunt and tactless" describes the same frankness but blames it, the wrong direction. A candid photo is unposed, which does not fit a book, and "boastful" is what critics expected and did not get.`,
      },
      {
        question: r`The renovation of the old library was meant to take one year. It took four. The architect's ambitious design called for a glass dome that leaked in the first rain, a spiral staircase that failed its safety inspection, and a reading room so loud that patrons brought earplugs. The city is still paying the bills.

As the author uses the word, "ambitious" most nearly means:`,
        options: [r`admirably bold`, r`hardworking`, r`carefully planned`, r`overreaching`],
        correctAnswer: 3,
        explanation: r`The passage is critical: the dome leaked, the staircase failed and the room was too loud, so the word points in a negative direction, and "overreaching" fits a design that tried more than it could deliver. "Admirably bold" is the usual positive sense, wrong for this passage. "Hardworking" fits a person, not a design, and "carefully planned" is contradicted by every failure listed.`,
      },
    ],
  },
  [r`A stem asks what a phrase such as 'the long way round' most nearly refers to. What kind of answer are you after, and where do you look?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For three summers the Kessler twins ran a lemonade stand at the end of their lane and made almost nothing. The fourth summer they moved it to the trailhead, where hikers came off the mountain hot and thirsty, and they sold out every afternoon. Their father, who had suggested the trailhead the first summer, said only that the lemons had finally found their customers.

As it is used in the passage, the phrase "found their customers" most nearly refers to:`,
        options: [r`the twins' new recipe for lemonade`, r`the father's first-summer advice`, r`the hikers' climb down the mountain`, r`selling at a spot with thirsty buyers`],
        correctAnswer: 3,
        explanation: r`Trace the phrase back: what changed in the fourth summer was the stand's location, a trailhead full of hot, thirsty hikers, so the lemons "found their customers" by being sold where the buyers were. No new recipe is mentioned. The father's advice and the hikers' climb are nearby details, but the phrase names the successful sales, not either of them.`,
      },
      {
        question: r`On her first day at the newspaper, Rosa wrote a long story about a school board meeting and handed it in at five. The editor cut it to four sentences, all from her last paragraph, where she had mentioned that the board voted to close two schools. Rosa never forgot that lesson. For the next thirty years, the most important fact went first.

As it is used in the passage, the phrase "that lesson" most nearly refers to the idea that:`,
        options: [r`a reporter must hand stories in by five`, r`board meetings are seldom worth covering`, r`the key fact belongs at a story's start`, r`editors should cut long stories in half`],
        correctAnswer: 2,
        explanation: r`Look backward: the editor kept only the sentences about the vote that Rosa had buried at the end, and the next sentence confirms that ever after the most important fact went first. Handing the story in at five is a nearby detail, not what she learned. Nothing says meetings are not worth covering, and the cut was to four sentences, not by half.`,
      },
    ],
  },
  [r`What are the two traps on a 'the phrase X most nearly refers to' question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Morrow family had farmed the same valley for five generations. When the highway came through in 1962, it split their land in two, and the family's younger son took a job at the gas station built on the old north pasture. His mother called the station "the toll we paid", and she never once bought gas there.

A student says "the toll we paid" refers to a fee drivers paid to use the new highway. Which trap has the student fallen into?`,
        options: [r`Reading one word in its literal, dictionary sense`, r`Grabbing the nearest noun instead of the referent`, r`Choosing a meaning that is too strong in degree`, r`Treating the mother's view as positive praise`],
        correctAnswer: 0,
        explanation: r`The mother's phrase names the station itself, built on the family's lost pasture, as the price the family paid for the highway. Reading "toll" as a road fee takes one word in its dictionary sense and misses what the phrase stands for. The student did not pick a nearby noun, a degree word, or a positive reading.`,
      },
      {
        question: r`Old Mr. Pell had kept the hardware store open through two floods and a fire. When his granddaughter took over, she added a paint counter and a website, and sales doubled in a year. At the anniversary party, Pell raised his glass to her and said the store had finally outlived its stubborn old owner. Everyone laughed, and he laughed loudest.

As it is used in the passage, the phrase "its stubborn old owner" most nearly refers to:`,
        options: [r`the granddaughter who added a website`, r`Pell himself, joking about his own ways`, r`the fire that once damaged the store`, r`a former owner who sold the store to Pell`],
        correctAnswer: 1,
        explanation: r`The phrase points back to the man who kept the store going for decades, Pell himself, and his laughing loudest shows he is joking about his own old-fashioned ways. The granddaughter is the nearest person named, the wrong-referent trap, and she is new, not old. No earlier owner is mentioned, and a fire is not an owner.`,
      },
    ],
  },
  [r`A writer says 'the meeting was a storm'. What three steps turn a metaphor or simile into plain terms?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Engineer Imani Price describes the city's old water pipes as a sleeping giant. For decades they have done their work out of sight, and most residents never think about them. But many were laid before 1920, and Price warns that when they begin to fail, they will fail together, flooding streets and cutting off water to whole neighborhoods within weeks.

What quality does the image of "a sleeping giant" lend to the pipes?`,
        options: [r`slow, working only in the dark hours`, r`quiet now, but able to do great harm`, r`huge, and so easy to find and inspect`, r`old, and gentle in their long service`],
        correctAnswer: 1,
        explanation: r`Really described: the old pipes. A sleeping giant is calm for now but enormously dangerous once it wakes, and Price warns of failures that will flood streets all at once. "Easy to find" contradicts "out of sight", working only at night reads "sleeping" literally, and "gentle" drops the threat the image is there to convey.`,
      },
      {
        question: r`After the factory closed, the main street of Darrow was like a stage after the play has ended. The shop signs were still up and the benches still faced the square, but the bakery's ovens were cold, the hardware store's windows were papered over, and the people who had filled the sidewalks at noon had gone.

The comparison of the main street to "a stage after the play has ended" most nearly means that the street:`,
        options: [r`was used for plays and concerts`, r`was being rebuilt for a new purpose`, r`drew crowds of curious visitors`, r`looked complete but was empty of life`],
        correctAnswer: 3,
        explanation: r`Really described: the street after the closing. A stage after the play keeps its sets but has lost its actors and audience. Together: the signs and benches remain, but the life is gone. "Plays and concerts" reads the image literally, and nothing mentions rebuilding or curious crowds; the people "had gone".`,
      },
    ],
  },
  [r`A captain says of a bridge report that he 'had seen this weather before'. One choice says he had sailed through many storms. Why is that choice tempting, and why is it wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Coach Ferris told reporters that her young team had finally learned to swim in deep water. In the first half of the season they had won only games they led from the opening whistle. In the second half they came back from behind four times, twice in the final minute, and reached the regional final.

Which choice reads the coach's image literally instead of naming what it stands for?`,
        options: [r`the players had learned to win close games`, r`the players began winning after trailing`, r`the players had taken up swimming to train`, r`the players stopped giving up when behind`],
        correctAnswer: 2,
        explanation: r`The coach is really describing her team under pressure: deep water stands for games in which they were behind. Saying the players took up swimming reuses the image's own word and misses its subject, which is the literal trap. The other three choices each restate what the image stands for: winning after trailing, in close games, without giving up.`,
      },
      {
        question: r`Lena's first months at the law firm were spent at the foot of a mountain of paper. Each morning a clerk wheeled in another cart of old case files, and her task was to read every page and note anything the partners might need. By spring she knew the firm's history better than most of the partners did.

The statement that Lena worked "at the foot of a mountain of paper" most nearly means that she:`,
        options: [r`had an office at the base of a hill`, r`was given the firm's least important cases`, r`filed papers for hikers and climbers`, r`faced a huge amount of reading`],
        correctAnswer: 3,
        explanation: r`Really described: her workload. A mountain is huge and is climbed bit by bit, so she faced an enormous amount of reading, cart after cart. An office at the base of a hill and work for hikers reuse the image's words literally. Nothing says the cases were unimportant; she learned the firm's whole history from them.`,
      },
    ],
  },
  [r`The same small room can be called 'cozy' or 'cramped'. What differs between the two words, and what does the ACT ask about it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two neighbors described the same man. Mrs. Abbott said Mr. Lowe was thrifty: he patched his own coat, grew his own beans, and never ate at the diner. Mr. Cole, who had once asked Lowe for a loan and been refused, said the man was cheap. Both descriptions rested on exactly the same habits.

Compared with "thrifty", the word "cheap" presents Lowe's habits as:`,
        options: [r`more careful than they really were`, r`a sign that he was very poor`, r`a fault rather than a virtue`, r`a recent change in his habits`],
        correctAnswer: 2,
        explanation: r`The facts are the same, so the difference is connotation: "thrifty" praises careful spending, while "cheap" blames it as stinginess, presenting the habits as a fault. Neither word says how poor he is or that the habits are new, and "cheap" makes him sound worse, not more careful.`,
      },
      {
        question: r`The guidebook describes Ostrel Lane as quaint: cobbled streets, a stone well in the square, shops that close at noon for a long lunch, and no cash machine within ten miles. Visitors arrive with cameras and leave with jars of plum jam, and most say they plan to come back.

If the guidebook had called the lane "backward" instead of "quaint", what would change?`,
        options: [r`The facts about the lane, which would now be different`, r`Nothing, since the two words mean exactly the same`, r`The size: the lane would now seem smaller than before`, r`The attitude: the same traits would seem a drawback`],
        correctAnswer: 3,
        explanation: r`The facts stay the same: cobbles, a well, noon closing, no cash machine. What changes is connotation: "quaint" makes those traits charming, while "backward" makes the same traits a drawback. The two words are not interchangeable, and neither says anything about the lane's size.`,
      },
    ],
  },
  [r`What is the swap test for a question such as 'the author's use of the word X most strongly suggests'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The senator did not answer the reporter's question about the budget. She sidestepped it, praising the city's new library and the volunteers who had built its shelves, and then thanked everyone for coming. The reporter wrote down her words and noted the time: the press conference had lasted four minutes.

If "sidestepped" is swapped for the neutral word "handled", which idea is lost?`,
        options: [r`that she avoided the question on purpose`, r`that the question concerned the budget`, r`that the reporter wrote down her words`, r`that the press conference was short`],
        correctAnswer: 0,
        explanation: r`With "handled", the sentence still says she dealt with the question, but the idea of dodging it deliberately, as if stepping around an obstacle, is lost; her turn to the library confirms it. The budget topic, the reporter's notes and the four-minute length are all stated by other words, so the swap leaves them in place.`,
      },
      {
        question: r`The new office manager's first memo did not suggest changes. It decreed them: lunch would be thirty minutes, not forty-five; desks would be cleared each evening; and every report would pass through her office before it went to a client. Nobody had been asked. The memo was signed and posted on the break-room door before nine.

The author's use of the word "decreed" most strongly suggests that the manager:`,
        options: [r`issued orders without asking anyone`, r`wrote a law for the city council`, r`asked staff to vote on the changes`, r`explained each change in detail`],
        correctAnswer: 0,
        explanation: r`Swap in the neutral "announced" and what is lost is command: a decree is an order from someone with power, and "Nobody had been asked" agrees. "Wrote a law for the city council" is a dictionary sense of decree with no support here. A vote and a careful explanation are both reversed by a memo posted without consultation.`,
      },
    ],
  },
  [r`A council 'processed forty residents' at a hearing. A choice says the word suggests the council kept a written record. What trap is this?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each year the Lindqvist Prize went to a scientist chosen by a committee that met in secret. In 1998 the committee crowned a young chemist whose work had been published only months before. Older researchers grumbled, but within ten years her method was used in nearly every laboratory in Europe.

Which reading of the word "crowned" takes it too literally and misses what it adds to the passage?`,
        options: [r`It shows the committee placed a crown on her head`, r`It makes the prize sound like the highest honor`, r`It raises her above the older researchers`, r`It treats the award as almost royal in grandeur`],
        correctAnswer: 0,
        explanation: r`Placing a crown on her head is what "crowned" means in the dictionary, and nothing in the passage describes a crown: that reading defines the word instead of saying what it adds. The other readings each name an idea the word brings to a prize: grandeur, the highest honor, and her rise above rivals.`,
      },
      {
        question: r`The library's new director inherited forty years of donated books, many of them stacked in the basement in boxes no one had opened. She spent her first summer pruning the collection. Duplicate copies, water-damaged volumes and outdated manuals went to recycling, and by September the shelves upstairs had room for the books readers actually asked for.

The author's use of the word "pruning" most strongly suggests that the director:`,
        options: [r`cut away excess so the useful could thrive`, r`trimmed the trees outside the library`, r`threw out books without looking at them`, r`added hundreds of new books to the shelves`],
        correctAnswer: 0,
        explanation: r`Swap in "sorting" and what is lost is the gardener's idea: pruning removes dead growth so the healthy plant can flourish, just as she cleared damaged and duplicate books to make room for wanted ones. Trimming trees is the dictionary sense with nothing to support it. She chose which books to remove, and she made room rather than adding books.`,
      },
    ],
  },
  [r`Two choices on a words-in-context question both seem close. What three tests separate them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When the board voted to cut the art program, Principal Yates did not raise her voice. She simply returned to every meeting that spring with the same folder of test scores and the same request, until the board agreed to fund the program for another three years. The teachers, who had given up on the vote, praised her as unbending.

As it is used in the passage, the word "unbending" most nearly means:`,
        options: [r`stubborn`, r`resolute`, r`stiff`, r`ruthless`],
        correctAnswer: 1,
        explanation: r`The teachers praise her, so the word points in a positive direction: "resolute" fits a principal who calmly kept coming back. "Stubborn" describes the same refusal to give up but blames it, the wrong direction. "Stiff" fits a body or a board that will not bend, and "ruthless" is far too strong for someone who never raised her voice.`,
      },
      {
        question: r`The museum's director wanted the new wing to feel open, so the architect gave it glass walls, a ceiling of skylights and no inner doors at all. Visitors could stand at the entrance and see the far gallery, a hundred yards away, with nothing in between but sculpture and light.

As it is used in the passage, the word "open" most nearly means:`,
        options: [r`candid and honest`, r`ready for business`, r`not yet decided`, r`free of barriers`],
        correctAnswer: 3,
        explanation: r`Test fit: the word describes a building's space, and glass walls with no inner doors make a space free of barriers. "Candid and honest" fits an open person, "ready for business" fits an open shop, and "not yet decided" fits an open question; each is a real sense that does not fit a museum wing.`,
      },
    ],
  },
  [r`Mockery fades into 'guarded respect', and 'nobody praised him aloud'. Why is 'wholehearted' wrong even though it points in the right direction?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Over the season, the fishermen of Port Ellery warmed to the new harbor master. They still grumbled about her rules on net sizes and docking fees, but by October they had begun to bring her coffee in the mornings and to ask her advice about the weather before they put out.

As it is used in the passage, the phrase "warmed to" most nearly means:`,
        options: [r`came to like`, r`came to worship`, r`heated up near`, r`grew to resent`],
        correctAnswer: 0,
        explanation: r`The fishermen bring her coffee and ask her advice, yet they "still grumbled" about her rules, so their liking grew but stayed limited: "came to like". "Came to worship" points the right way but is far too strong for men who still grumble. "Grew to resent" is the wrong direction, and "heated up near" reads "warmed" as temperature.`,
      },
      {
        question: r`The crowd at the county fair greeted the new mayor's speech with scattered applause. A few people near the stage clapped for a long time; most clapped once or twice and went back to their corn dogs. A reporter called the reception respectful, and the mayor, who had expected boos, looked relieved.

The reporter's word "respectful" suggests that the crowd's response was:`,
        options: [r`wildly enthusiastic and loud`, r`openly hostile to the mayor`, r`polite but far from eager`, r`silent and completely still`],
        correctAnswer: 2,
        explanation: r`Scattered applause, most people clapping once or twice, and no boos describe a response that was polite but not warm, which is what "respectful" carries. "Wildly enthusiastic" points the right way but is far too strong for scattered applause. "Openly hostile" is the wrong direction, since the expected boos never came, and the crowd was not silent: people clapped.`,
      },
    ],
  },
}
