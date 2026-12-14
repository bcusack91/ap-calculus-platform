import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-structure-function-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`As you finish each paragraph of a passage, what goes in your passage map, and what should you leave out?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: Lighthouse keepers once lived at every major light on the Strand coast, tending the lamps through the night.

Paragraph 2: Automatic lamps, installed between 1950 and 1975, made the keepers unnecessary, and the last one left in 1978.

Paragraph 3: Volunteers now staff three of the old towers as small museums each summer.

A student's map of the passage includes the four notes below. Which note does NOT follow the passage-map method?`,
        options: [
          r`lamps automated 1950 to 1975, last keeper 1978`,
          r`introduces the keepers' old way of life`,
          r`complicates: machines replace keepers`,
          r`concludes: towers given a new use`,
        ],
        correctAnswer: 0,
        explanation: r`A map note names a paragraph's job in a few words starting with a job verb, and the note listing years and the last keeper only copies facts. The other three notes each open with a job verb (introduces, complicates, concludes) and say what the paragraph does. Facts can be looked up again later; the job is what structure questions ask about.`,
      },
      {
        question: r`Paragraph 1: Coaches have long believed that stretching before a race prevents injury.

Paragraph 2: In a study of fifteen hundred runners, those who stretched before races were injured just as often as those who did not.

Paragraph 3: Some coaches reply that the study ignored how long the runners stretched.

Paragraph 4: On balance, the author writes, a short warm-up jog is the safer habit to teach.

A student's map so far reads: P1 introduces old belief. P2 complicates it with a study. P3 coaches object. Which note best completes the map for Paragraph 4?`,
        options: [
          r`warm-up jog, short, safer habit`,
          r`gives an example of a coach`,
          r`introduces a second study`,
          r`concludes with author's judgment`,
        ],
        correctAnswer: 3,
        explanation: r`Paragraph 4 ends the passage with the author's own verdict, so its job is to conclude. The note listing the jog and the safer habit records facts rather than the job. No coach is offered as an example and no second study appears, so those job notes do not match the paragraph.`,
      },
    ],
  },
  [r`A 'best described as moving from' choice gets the first two paragraphs right, then puts the last two in the wrong order. Keep or reject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: Harbor seals had vanished from the Lune estuary by 1960, driven off by waste from the factories upstream.

Paragraph 2: A 1972 law closed the last of the factories' drain pipes.

Paragraph 3: About ten years later, fishers began reporting seals near the river mouth.

Paragraph 4: A count last spring found more than six hundred animals.

Which description of the passage includes every link, in the right order, and nothing more?`,
        options: [
          r`a loss, a cleanup, a return, a debate over the count`,
          r`a loss, a cleanup, early sightings, a full count`,
          r`a loss, early sightings, a cleanup, a full count`,
          r`a cleanup, a loss, early sightings, a full count`,
        ],
        correctAnswer: 1,
        explanation: r`The map reads: seals lost, pipes closed, first sightings, a count of six hundred. The choice ending in a debate adds a link the passage does not contain. The other two choices use the right pieces but move the cleanup or the loss out of order, and one link out of place sinks a choice.`,
      },
      {
        question: r`Paragraph 1: Rosa Ilves opened a one-room bicycle repair shop in 1981.

Paragraph 2: When a chain store opened across town, her business fell by half in a single year.

Paragraph 3: Rather than compete on price, she began teaching weekend repair classes.

Paragraph 4: The classes filled so quickly that she hired two former students as teachers.

A student describes the passage as "a small business, then a threat, then the owner's success." What is wrong with this description?`,
        options: [
          r`It places the threat before the shop's opening`,
          r`It adds a rival business that never appears`,
          r`It leaves out the owner's response to the threat`,
          r`It ends with an outcome that the passage denies`,
        ],
        correctAnswer: 2,
        explanation: r`The description skips Paragraph 3, the repair classes that turned the threat into success, so a link in the chain is missing. Its order is otherwise right, the chain store is a real rival in the passage, and the success is reported, not denied. A missing link sinks a choice just as a misplaced one does.`,
      },
    ],
  },
  [r`Which organization patterns do these signals mark: 'first, then, finally' and 'shortage, answered, as a result'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Clara Penn first sailed alone at fourteen, crossing the bay in her uncle's dinghy. At twenty she joined a racing crew, then spent six years as its navigator. In 1994 she bought a boat of her own, and two years later she finally completed the solo voyage around the cape that she had planned since childhood.

Which pattern does the passage follow, and what signals it?`,
        options: [
          r`problem-solution, signaled by 'planned since childhood'`,
          r`compare-contrast, signaled by 'alone' and 'crew'`,
          r`chronological, signaled by 'first', 'then', 'finally'`,
          r`claim-evidence, signaled by 'of her own' and 'solo'`,
        ],
        correctAnswer: 2,
        explanation: r`"First," "then" and "finally," along with the ages and years, carry Clara's sailing life forward in time order, so the passage is chronological. No difficulty is answered, so problem-solution does not fit. "Alone" and "crew" describe stages of one life rather than two things set side by side, and no claim is argued.`,
      },
      {
        question: r`By 2010 the reservoir that served the city of Corran had fallen to a third of its capacity, and summer water rationing had become routine. Engineers answered the shortage with an unusual plan: treat the city's wastewater until it was clean enough to drink. Residents objected at first, but the plant opened in 2016, and as a result rationing has not been needed since.

In this problem-solution passage, which phrase first marks the move from the difficulty to the response?`,
        options: [
          r`"Engineers answered the shortage"`,
          r`"had become routine"`,
          r`"Residents objected at first"`,
          r`"rationing has not been needed"`,
        ],
        correctAnswer: 0,
        explanation: r`"Answered" is the problem-solution signal that turns from the shrinking reservoir to the engineers' plan. "Had become routine" still describes the problem. The residents' objection comes after the response is proposed, and "rationing has not been needed" gives the result, the last stage of the pattern.`,
      },
    ],
  },
  [r`Which organization patterns do these signals mark: 'for example, consider, in one study' and 'while, whereas, both, unlike'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Crows can recognize individual human faces. Consider an experiment in which researchers wearing one kind of mask trapped and banded a few crows on a college campus, then let them go. For years afterward, crows there scolded and dived at anyone wearing that mask, while ignoring people in a different mask. Even crows that had never been trapped joined in.

The passage is organized primarily as:`,
        options: [
          r`two kinds of masks compared feature by feature`,
          r`the steps of an experiment in time order`,
          r`a problem with crows followed by a solution`,
          r`a claim followed by a study that supports it`,
        ],
        correctAnswer: 3,
        explanation: r`The first sentence states a claim, and "Consider" brings in the masked-researcher study as support, the claim-evidence pattern. The single "while" contrasts the masks inside the example; it does not organize the passage. The study is not laid out step by step, and nothing in the passage is treated as a problem to solve.`,
      },
      {
        question: r`Group projects may teach less than teachers hope. In one study, researchers tracked who did the work in forty student teams and found that in most teams one or two members wrote nearly all of the final report. Students who did little scored no better on a later test than students who had worked alone.

What does the phrase "In one study" signal about the passage's organization?`,
        options: [
          r`a contrast between two kinds of students is coming`,
          r`support for the opening claim is about to follow`,
          r`the events will now be told in the order they happened`,
          r`a solution to the problem of group work is next`,
        ],
        correctAnswer: 1,
        explanation: r`"In one study" is a claim-evidence signal: the study's findings back the opening claim that group projects teach less than hoped. The comparison with students who worked alone is part of the evidence, not the pattern of the whole passage. No events are narrated in sequence, and no fix for group work is offered.`,
      },
    ],
  },
  [r`A passage that argues one claim mentions three dates along the way. Is it organized chronologically?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The two bridges over the Dace River could hardly differ more. The north bridge, finished in 1889, is a heavy stone arch with five spans, while the south bridge, opened in 1962, hangs from two thin steel cables. The stone bridge has needed almost no repair; the cable bridge is inspected every month. Both, however, carry the same four lanes of traffic.

A student calls the passage chronological because of its dates. What is the best reply?`,
        options: [
          r`Most sentences set one bridge against the other`,
          r`The dates show the bridges were built in sequence`,
          r`The passage follows a problem through to its fix`,
          r`The passage traces one bridge from plan to opening`,
        ],
        correctAnswer: 0,
        explanation: r`The pattern is set by what most sentences do, and here sentence after sentence compares the stone bridge with the cable bridge, joined by "while" and "Both." The two dates sit inside that comparison; the passage is not held together by time order. No problem is fixed and no single bridge is followed from plan to opening.`,
      },
      {
        question: r`In 1903 the Ortiz family planted the first vines on the hill above Selva. A frost in 1921 killed half of them, and the family replanted with a hardier grape. By 1950 the vineyard covered the whole slope. In 1978 a granddaughter opened a small winery in the old barn. It may be the finest wine in the valley. Today her son runs it.

One sentence gives an opinion, and one tells of a frost and a fix. Which description fits the passage as a whole?`,
        options: [
          r`a claim about a wine, backed by evidence of its quality`,
          r`a comparison of two grapes planted on the same hillside`,
          r`a vineyard's history told in order across several decades`,
          r`a frost that damaged vines, followed by the remedy for it`,
        ],
        correctAnswer: 2,
        explanation: r`Nearly every sentence moves the vineyard forward in time, from 1903 to today, so the passage is chronological. The opinion about the wine is one sentence with no evidence after it, and the frost and replanting fill one sentence, so neither sets the pattern. The two grapes are never compared.`,
      },
    ],
  },
  [r`'The main function of the second paragraph is to...' What should the right answer look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: Foresters in the Kell hills once cleared all dead wood from the forest floor to prevent fires.

Paragraph 2: After the practice stopped in 2005, beetles and fungi returned to the fallen logs, and several kinds of woodpecker that feed on them came back.

Paragraph 3: The foresters now leave about a third of the dead wood in place.

Asked for the main function of the second paragraph, a student writes: "It says that beetles and fungi returned to the logs." What is the main weakness of this answer?`,
        options: [
          r`It describes the first paragraph, not the second`,
          r`It repeats the paragraph's facts but names no job`,
          r`It states a fact that the paragraph contradicts`,
          r`It puts the paragraph's events in the wrong order`,
        ],
        correctAnswer: 1,
        explanation: r`The student's sentence is accurate about Paragraph 2, but it only restates content instead of naming what the paragraph does, which is to show the benefits that followed when clearing stopped. It does describe the second paragraph, the fact is true, and it lists no events out of order.`,
      },
      {
        question: r`Paragraph 1: In 1990 the town of Wynn banned cars from its main street.

Paragraph 2: Shop owners predicted ruin, and in the first year three stores closed.

Paragraph 3: By the fifth year, every storefront was rented and foot traffic had doubled.

Paragraph 4: The ban succeeded, the author argues, because the town was patient enough to wait out a bad first year.

The main function of the fourth paragraph is to:`,
        options: [
          r`introduce the street ban the passage describes`,
          r`give an example of a store that closed`,
          r`report that foot traffic later doubled`,
          r`offer the author's judgment of the outcome`,
        ],
        correctAnswer: 3,
        explanation: r`Paragraph 4 is where the author weighs the story and explains why the ban worked, so its job is to give a judgment. Introducing the ban is Paragraph 1's job and the closed stores belong to Paragraph 2. Doubled foot traffic is a fact from Paragraph 3, not what Paragraph 4 does.`,
      },
    ],
  },
  [r`You are unsure what a paragraph does for the passage. How does the deletion test find its job?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: For decades, dentists told patients to brush right after every meal.

Paragraph 2: Newer research found that brushing within half an hour of an acidic drink, such as orange juice, wears away enamel the acid has softened.

Paragraph 3: Many dentists now advise waiting thirty minutes after such drinks before brushing.

Imagine the first paragraph deleted. What would the reader lose, and so what is that paragraph's job?`,
        options: [
          r`the reason to wait; it gives the current advice`,
          r`the study's details; it supplies the evidence`,
          r`the old advice; it sets up the view later revised`,
          r`the drink's name; it gives an example of acid`,
        ],
        correctAnswer: 2,
        explanation: r`Without Paragraph 1 the reader would not know the brush-right-away advice that the research overturns, so its job is to set up the old view. The reason to wait and today's advice are in Paragraph 3, the research is in Paragraph 2, and orange juice is named in Paragraph 2 as a detail.`,
      },
      {
        question: r`Every morning Mr. Abara swept the sidewalk in front of his shop, though no one asked him to. Customers stepped around him without a word. Then one winter he fell ill, and for a month the walk filled with leaves and wrappers. When he returned, he found it already swept and a note taped to his door: "Our turn."

If the third sentence ("Then one winter he fell ill...") were deleted, what would the passage lose?`,
        options: [
          r`the description of Mr. Abara's daily habit`,
          r`the event that lets the neighbors repay him`,
          r`the neighbors' message to Mr. Abara`,
          r`the reason he began sweeping in the first place`,
        ],
        correctAnswer: 1,
        explanation: r`Without his illness there is no month of litter and no reason for the neighbors to sweep for him, so the sentence supplies the turn that makes their repayment possible. His habit is in the first sentence and the note is in the last. The passage never says why he began sweeping.`,
      },
    ],
  },
  [r`On a paragraph-function question, how does the neighbor test work?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: Pilots on long flights are told to nap in the cockpit for no more than forty minutes.

Paragraph 2: The rule seems odd. A longer nap, one might think, would leave a pilot more rested.

Paragraph 3: Sleep researchers explain that after about forty minutes the brain enters deep sleep, and a person woken from it can stay groggy for half an hour, too long for someone who may need to land a plane.

In relation to the second paragraph, the third paragraph:`,
        options: [
          r`repeats its doubt about the forty-minute rule`,
          r`gives a second example of an odd rule for pilots`,
          r`moves back in time to explain where the rule began`,
          r`answers the puzzle it raises about the nap rule`,
        ],
        correctAnswer: 3,
        explanation: r`Paragraph 2 ends by wondering why a longer nap would not be better, and Paragraph 3 opens with the researchers' explanation, so it resolves that puzzle. It does not repeat the doubt, it adds no second rule, and it explains how sleep works rather than going back to the rule's origin.`,
      },
      {
        question: r`Paragraph 1: The fennel growers of Asper call their crop the best in the region, and buyers from three cities agree.

Paragraph 2: The secret, growers say, is the valley's chalky soil.

Paragraph 3: Yet fennel grown from Asper seed, in Asper soil carried to a greenhouse two hundred miles away, tasted no different from ordinary fennel. The valley's cool sea fog, not its soil, may be what matters.

The third paragraph's relationship to the second is best described as:`,
        options: [
          r`a test that casts doubt on the growers' explanation`,
          r`an example that confirms the growers' explanation`,
          r`a summary of the praise from buyers in three cities`,
          r`a history of how the growers came to the valley`,
        ],
        correctAnswer: 0,
        explanation: r`Paragraph 2 credits the soil, and Paragraph 3, opening with "Yet," reports a greenhouse test in which the soil alone made no difference. That undercuts the growers' claim rather than confirming it. The buyers' praise is in Paragraph 1, and no history of the growers is given.`,
      },
    ],
  },
  [r`On a paragraph-function question, a choice is a true statement about the passage. Why is it still the most common wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: The village of Tarn sits at the end of a mountain road that closes with snow each winter.

Paragraph 2: For years, families stocked up in October and hoped their supplies would last until April.

Paragraph 3: In 2016 the village built a small greenhouse heated by a nearby hot spring, and it now grows fresh greens through the coldest months.

The main function of the third paragraph is to:`,
        options: [
          r`present a solution to the hardship already described`,
          r`explain how families prepared for the closed road`,
          r`establish why the village is cut off each winter`,
          r`argue that other mountain villages should copy Tarn`,
        ],
        correctAnswer: 0,
        explanation: r`Paragraph 3 answers the winter shortage of the first two paragraphs with the greenhouse. Stocking up in October is true of the passage but belongs to Paragraph 2, and the snowbound road belongs to Paragraph 1. No other villages are mentioned, so nothing argues that they should copy Tarn.`,
      },
      {
        question: r`Paragraph 1: When the composer Ilka Moro first performed her symphony in 1931, half the audience walked out before the end.

Paragraph 2: She had written it without a melody, using only rhythm and the changing color of the instruments, a method she had worked out over ten years.

Paragraph 3: Critics mocked it, and those who stayed booed.

Asked for the main function of the second paragraph, a student chooses "to describe how the audience reacted to the symphony." Why is this choice wrong?`,
        options: [
          r`It names a reaction that the passage never reports`,
          r`It is true of the passage but describes other paragraphs`,
          r`It reverses the order in which the events took place`,
          r`It claims more certainty than the passage expresses`,
        ],
        correctAnswer: 1,
        explanation: r`The audience's walkout and booing are real, but they appear in Paragraphs 1 and 3. Paragraph 2 explains how Moro wrote the piece, which accounts for the reaction around it. The reaction is reported, so the choice is not invented, and it neither reverses events nor overstates anything.`,
      },
    ],
  },
  [r`'The third sentence mainly serves to...' How much of the passage do you reread, and what is the usual trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum's oldest clock has not run since 1890. Its keepers left it that way on purpose. A working clock must be oiled and cleaned, and each cleaning wears away a little of the original brass. By letting it stand still, the museum has kept the parts exactly as their maker cut them.

The second sentence ("Its keepers left it that way on purpose") mainly serves to:`,
        options: [
          r`explain how cleaning wears away a clock's brass`,
          r`signal that the stopped clock is a deliberate choice`,
          r`state the year in which the clock was last running`,
          r`suggest that the keepers neglected the old clock`,
        ],
        correctAnswer: 1,
        explanation: r`The sentence before says the clock stopped in 1890, and the sentences after explain why stopping protects it, so this sentence tells the reader the stillness is intended. The wear from cleaning is in the next sentence, the usual trap, and the year is in the sentence before. "On purpose" rules out neglect.`,
      },
      {
        question: r`Lena had practiced the speech for weeks, and on the night of the debate she forgot the first line. The room went quiet. She looked down at her notes, then set them aside and began to talk about her grandmother's farm, which had nothing to do with the topic. By the end, three judges were smiling. She lost the debate and has never told a better story.

The last sentence of the passage mainly serves to:`,
        options: [
          r`explain why the judges were smiling at the end`,
          r`describe the farm that Lena talked about instead`,
          r`show that Lena regrets setting her notes aside`,
          r`give the result and suggest what she gained instead`,
        ],
        correctAnswer: 3,
        explanation: r`After the smiling judges, the last sentence reports the loss and adds that she has never told a better story, so it gives the outcome and what she gained. The smiling judges come in the sentence before, and the farm is never described in the last sentence. "Never told a better story" points to pride, not regret.`,
      },
    ],
  },
  [r`A sentence opens 'Most people think...' and the next begins 'In fact'. Later, a short sentence begins 'Yet'. What job does each of these two sentences do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new highway cut the drive from Albin to the coast from three hours to one. Tourists poured in, and hotels filled every weekend. Yet the town's main street, which the old road had run along, lost half its shops within five years. Travelers now sped past it without stopping.

The third sentence, which begins with "Yet," mainly serves to:`,
        options: [
          r`add a further benefit that the highway brought`,
          r`describe how the highway was planned and built`,
          r`turn from the road's gains to a cost it brought`,
          r`give the reason that tourists came to the town`,
        ],
        correctAnswer: 2,
        explanation: r`The first two sentences give the highway's benefits, and "Yet" pivots to the shops lost on the main street. Reading it as one more benefit misses the turn. The highway's planning is never described, and the tourists are explained by the shorter drive in the first sentence.`,
      },
      {
        question: r`Many gardeners believe that a new earthworm is born when a worm is cut in two. The real story is less dramatic. A worm cut in half usually dies, though the head end can sometimes regrow a short tail. New worms come from small cocoons, each holding a few eggs, that adults leave in the soil.

Which sentence does the job of setting up a view that the passage will correct?`,
        options: [
          r`"Many gardeners believe that"`,
          r`"The real story is less dramatic"`,
          r`"A worm cut in half usually dies"`,
          r`"New worms come from small cocoons"`,
        ],
        correctAnswer: 0,
        explanation: r`"Many gardeners believe" works like "Most people think": it states a common view, and the next sentence begins the correction. "The real story is less dramatic" is that turn, and the sentences about dying worms and cocoons supply the corrected facts rather than the view being corrected.`,
      },
    ],
  },
  [r`One sentence begins 'It is true that...'. Another is a question that the rest of the passage answers. What job does each do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`How can a spider that weighs less than a paper clip cross a river? It does not swim. On a breezy day it climbs to a high stem, lets out a long silk thread, and waits until the wind lifts it away. Some spiders travel hundreds of miles this way, and sailors have found them on ships far out at sea.

The opening question of the passage mainly serves to:`,
        options: [
          r`state the conclusion that the passage supports`,
          r`concede a point before the author's argument`,
          r`introduce a debate between two groups of scientists`,
          r`raise a puzzle that the following sentences solve`,
        ],
        correctAnswer: 3,
        explanation: r`The question sets up a puzzle, and the next sentences answer it with the silk thread and the wind. A question is not a conclusion, and nothing is granted to an opponent, so it does not concede. No scientists or debate appear in the passage.`,
      },
      {
        question: r`Libraries that drop late fines lose a small source of money; that much is not in doubt. But the town of Rell found that the fines cost more than they raised. Staff spent hours collecting coins and arguing with patrons, and many children stopped borrowing after a single overdue notice. A year after the fines ended, children's borrowing had risen by a quarter.

The first sentence of the passage mainly serves to:`,
        options: [
          r`state the author's main reason for keeping fines`,
          r`present a question that the passage then answers`,
          r`admit a drawback that the author then outweighs`,
          r`report the result of the town's decision on fines`,
        ],
        correctAnswer: 2,
        explanation: r`"That much is not in doubt" grants the lost money as a real cost, and "But" turns to the author's case that fines cost more than they raise. That is a concession even without the words "It is true that." The author favors dropping fines, the sentence is not a question, and the result comes in the last sentence.`,
      },
    ],
  },
  [r`'The passage shifts from...' How do you find the shift and build the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The coat hangs in a glass case at the county museum: gray wool, brass buttons, one sleeve patched at the elbow. A small card gives its owner's name and the year 1918. But the coat is more than old clothing. It belonged to a nurse who walked twelve miles through snow to reach a town where the flu had left no doctor standing, and it is the only trace of her that survives.

Where does the passage turn, and what does it turn toward?`,
        options: [
          r`at "But the coat," toward what the coat stands for`,
          r`at "A small card," toward the nurse's long walk`,
          r`at "It belonged to," toward the coat's patched sleeve`,
          r`at "gray wool," toward the museum's other displays`,
        ],
        correctAnswer: 0,
        explanation: r`"But" marks the pivot: before it, the coat's look and its label; after it, the nurse's walk and what the coat now represents. The card sentence still describes the display, and the sentence about the nurse comes after the turn and says nothing about the sleeve. The museum's other displays are never mentioned.`,
      },
      {
        question: r`Supporters of daylight saving time say the later sunset saves energy, since people switch on their lights an hour later in the evening. The argument made sense in an age of light bulbs. Today, however, most household power goes to heating and cooling, and studies in several states have found that the time change saves little energy or even raises use slightly.

Which choice best describes the shift in the passage?`,
        options: [
          r`from a study's findings to the history of clocks`,
          r`from a general rule to one family's experience`,
          r`from energy savings to the dangers of dark mornings`,
          r`from a supporting argument to evidence against it`,
        ],
        correctAnswer: 3,
        explanation: r`"However" is the pivot: before it, the supporters' energy argument; after it, studies showing little or no saving. That is a shift from one view to opposing evidence. The studies come second, not first, no single family appears, and dark mornings are never discussed.`,
      },
    ],
  },
  [r`A shift choice names two real parts of the passage, but in the opposite order. Keep or reject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paragraph 1: Students at Linden High once spent lunch in a loud, crowded cafeteria, and many skipped the meal entirely.

Paragraph 2: Last fall the school opened the courtyard for lunch and added a second serving line. Teachers report that more students now eat, and fewer arrive late to afternoon classes.

A student says the passage shifts "from a calmer lunch period to the crowded cafeteria that came before it." What is wrong with this answer?`,
        options: [
          r`It names a part of the passage that is not there`,
          r`It has the two right parts in the wrong order`,
          r`It gets the first part right and the second wrong`,
          r`It describes one paragraph instead of the whole`,
        ],
        correctAnswer: 1,
        explanation: r`The crowded cafeteria and the calmer lunch both appear, but the passage goes from the crowded past to the calmer present, so the student's answer is reversed. Both pieces are real, so nothing is invented, and neither half is wrong on its own; they are swapped. The answer does cover both paragraphs.`,
      },
      {
        question: r`Paragraph 1: Each June, the salmon of the Orra River swim upstream past the town's old mill dam, leaping the falls below it by the thousands.

Paragraph 2: It was not always so. For sixty years the dam blocked the run completely, until a fish ladder was cut into the rock beside it in 1984.

In moving from the first paragraph to the second, the passage turns from:`,
        options: [
          r`the present salmon run to the years the dam blocked it`,
          r`the years the dam blocked the run to the present run`,
          r`the present salmon run to a plan for removing the dam`,
          r`the building of the dam to the years it blocked the run`,
        ],
        correctAnswer: 0,
        explanation: r`Paragraph 1 describes the run today, and "It was not always so" steps back to the decades when the dam stopped it. The choice that starts with the blocked years has the right halves in reverse order. The dam is not removed and its building is never described, so each of the other choices has a wrong half.`,
      },
    ],
  },
  [r`In a narrative, what do 'had stood', 'now' and 'would later' each signal about time?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The bell tower in Lisk square chimes every hour. Few visitors know that it had stood silent for forty years before 1990, after its bell cracked in a hard frost. A schoolteacher had raised the money for a new bell by selling pies at the market each Saturday. Today a plaque beneath the tower carries her name.

Which pair of phrases marks the passage's step back into the past and its return to the present?`,
        options: [
          r`"chimes every hour" and "Few visitors know"`,
          r`"cracked in a hard frost" and "each Saturday"`,
          r`"had stood silent" and "Today a plaque"`,
          r`"Few visitors know" and "had raised the money"`,
        ],
        correctAnswer: 2,
        explanation: r`"Had stood" is the "had" plus verb signal that steps back in time, and "Today" brings the passage back to the present. "Chimes every hour" and "Few visitors know" are both present. "Had raised the money" also looks back, so pairing it with a present phrase reverses the two jobs, and "each Saturday" does not mark a return.`,
      },
      {
        question: r`Ruth knelt in the garden and pulled the first carrots of the year. The soil was still cold. Her mother had planted this bed every spring for forty years, always in the same three rows, always on the first warm Sunday. Ruth had laughed at the rule as a girl. Now she found herself pulling carrots from three straight rows.

A student marks sentences 3, 4 and 5 of the passage NOW or THEN. Which marking is correct?`,
        options: [
          r`sentence 3 NOW, sentence 4 THEN, sentence 5 NOW`,
          r`sentence 3 THEN, sentence 4 THEN, sentence 5 NOW`,
          r`sentence 3 THEN, sentence 4 NOW, sentence 5 NOW`,
          r`sentence 3 THEN, sentence 4 THEN, sentence 5 THEN`,
        ],
        correctAnswer: 1,
        explanation: r`Sentences 3 and 4 use "had planted" and "had laughed," so both step back to the past (THEN), and "Now" in sentence 5 returns to the garden scene. Marking sentence 3 NOW ignores its "had" verb, marking sentence 4 NOW ignores "as a girl," and marking sentence 5 THEN ignores "Now."`,
      },
    ],
  },
  [r`A story opens on a porch today, recalls a childhood summer, then returns to the porch. Why is 'events told in the order they occurred' wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Today the Pemberton salt marsh is a protected refuge, home to herons and the rare marsh sparrow. A century ago it was a city dump. Trash was burned there until 1931, when a fire spread to nearby homes and the city closed the site. Over the next fifty years, tides slowly buried the ash in mud, and grasses took root.

In what order does the passage present the marsh's story?`,
        options: [
          r`in the order lived, from dump to refuge`,
          r`as a forecast of what the marsh will become`,
          r`as two marshes compared side by side`,
          r`present state first, then back to how it began`,
        ],
        correctAnswer: 3,
        explanation: r`The passage opens with the refuge today and then goes back a century to explain how the dump became a marsh again. The order lived runs from dump to refuge, but the order told starts with the refuge. Nothing is forecast, and only one marsh is described.`,
      },
      {
        question: r`Amara handed the trophy to the new champion and stepped back into the crowd. Ten years earlier she had stood on that same stage, shaking so hard she nearly dropped her own trophy. The night before that first win, she had almost quit the team. She smiled now, remembering, and joined the applause.

Of the events in the passage, which happened earliest in time?`,
        options: [
          r`Amara hands the trophy to the new champion`,
          r`Amara stands shaking on stage with her trophy`,
          r`Amara nearly quits the team the night before`,
          r`Amara smiles and joins in with the applause`,
        ],
        correctAnswer: 2,
        explanation: r`The night she almost quit came before her first win, which came ten years before the opening scene, so it is the earliest event even though it is told third. The trophy handoff and the applause belong to the present scene, and the shaking on stage came the day after she almost quit.`,
      },
    ],
  },
}
