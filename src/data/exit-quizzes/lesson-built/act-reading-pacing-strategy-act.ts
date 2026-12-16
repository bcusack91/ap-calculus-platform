/**
 * Exit-quiz pool for the ACT Reading Strategy & Pacing lesson (mapping a passage, located
 * questions and their neighbor sentences, going back to the text, EXCEPT/NOT questions,
 * eliminating on one wrong word, scanning for a keyword when time is short), written from
 * the 3-part lesson and tagged by exam-yield tier (see ../lesson-built.ts). Every item is a
 * real reading question on its own short passage; none asks about the test format.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — Plan the Forty Minutes ─────────────────────────
  {
    question: `For forty years, Lucía Ferrand repaired violins in a shop no wider than a hallway.

She never advertised. Players heard of her from other players, and some crossed the country to leave an instrument on her bench.

When she retired, the city's orchestra played a concert in her honor. Half the violins on the stage had passed through her hands.

The main idea of the passage is that Ferrand:`,
    options: [
      `worked for decades in a very narrow shop.`,
      `was a repairer whom musicians deeply valued.`,
      `retired after forty years of repairing violins.`,
      `was the finest violin maker of her century.`,
    ],
    correctAnswer: 1,
    explanation: `Note each paragraph's job: 1 = her shop, 2 = players sought her out, 3 = the orchestra honored her. Paragraphs 2 and 3 both show how much musicians valued her work, and that covers the whole passage. The narrow shop and the retirement are single details (too narrow). "Finest of her century" is extreme wording, and she repaired violins rather than made them.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Most owls hunt at night, but the burrowing owl is often out by day.

It also nests differently. Instead of using a tree, it raises its young underground, in tunnels dug by prairie dogs or ground squirrels.

Even its legs set it apart. They are long and bare, suited to running after insects across open ground.

The main idea of the passage is that the burrowing owl:`,
    options: [
      `differs from most other owls in several ways.`,
      `raises its young in tunnels dug by other animals.`,
      `is the only owl that is active during the day.`,
      `has long legs suited to running on open ground.`,
    ],
    correctAnswer: 0,
    explanation: `The three paragraphs give three differences: when it is active, where it nests, and its legs. Only the choice about differing in several ways covers all three. The tunnels and the legs are each one paragraph's detail (too narrow). "The only owl" is extreme wording: the passage says most owls hunt at night, not all.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The first bicycles had no pedals. A rider sat on the wooden frame and pushed along the ground with both feet, as if running while seated. That awkwardness ended in the 1860s, when a workshop in Paris fixed cranks to the front wheel. Within a few years, riders were racing one another between towns, and newspapers were complaining about the speed.

In the third sentence, "That awkwardness" refers to:`,
    options: [
      `fixing cranks to the front wheel.`,
      `racing other riders from town to town.`,
      `pushing along the ground with the feet.`,
      `reading complaints in the newspapers.`,
    ],
    correctAnswer: 2,
    explanation: `"That" points backward, so read the sentence before the phrase: the rider "pushed along the ground with both feet, as if running while seated." The cranks are what ended the awkwardness, in the words right after the phrase (contradicted). Racing and newspaper complaints come later still and describe what followed the change, not what came before it.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Nadia's little sister had spent the whole afternoon drawing the family on the back of an envelope: four stick figures and a dog the size of a horse. She held it up without a word and waited. "It's perfect," Nadia said. She found the tape and fixed the envelope to the refrigerator door, low down, right at her sister's eye level.

Nadia's statement "It's perfect" mainly shows that she:`,
    options: [
      `believes the drawing is skillfully made.`,
      `is quietly making fun of the drawing.`,
      `plans to draw the family herself.`,
      `wants her sister to feel proud.`,
    ],
    correctAnswer: 3,
    explanation: `Read the sentences around the quote. Before it, her sister holds up the drawing and waits; after it, Nadia tapes the drawing at her sister's eye level, where the sister will see it. Both actions are for the sister's sake. Stick figures and a horse-sized dog do not support real skill, and taping the drawing up with care contradicts mockery. A drawing of her own is never mentioned.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `In 1990, the town of Brill had one grocery store, and it was failing.

The owners planned to close. Instead, two hundred residents each bought a small share in the store and hired a manager to run it.

The store has turned a modest profit in most years since. It also houses the town's only post office counter, and its notice board serves as the local newspaper.

The main idea of the passage is that:`,
    options: [
      `residents saved Brill's store, which now serves the town in several ways.`,
      `Brill's only grocery store was failing by 1990 and its owners meant to close.`,
      `small towns everywhere should buy their local stores to keep them open.`,
      `the store in Brill now houses a post office counter and a notice board.`,
    ],
    correctAnswer: 0,
    explanation: `Map: 1 = store failing, 2 = residents buy it, 3 = it survives and does more than sell food. The answer has to hold the rescue and the result together. The failing store and the post office counter are each one paragraph (too narrow). The passage describes one town and recommends nothing, so the claim about small towns everywhere is too broad.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The composer Idris Vane wrote his best-known piece, a string quartet, in a single week. He liked to tell interviewers so. What he left out was that its main theme had sat in his notebooks for eleven years, tried and abandoned in a dozen forms. His sister, who kept the notebooks after his death, said the week was real enough; it was only the last week of a long job.

In the context of the passage, the second sentence ("He liked to tell interviewers so") mainly suggests that Vane:`,
    options: [
      `enjoyed giving interviews more than he enjoyed composing.`,
      `wanted his best-known piece to seem to have come easily.`,
      `was proud of the careful notebooks he had kept for years.`,
      `believed the quartet was a weaker piece than critics said.`,
    ],
    correctAnswer: 1,
    explanation: `The sentence before gives what he told people (one week), and the sentence after gives what he "left out" (eleven years of failed attempts). Telling one and hiding the other shows he wanted the piece to look effortless. Pride in the notebooks is contradicted, since the notebooks are what he left out. His feelings about interviews and about the quartet's quality are never described (unsupported).`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `For most of the last century, textbooks said that adult brains do not grow new nerve cells.

The belief rested on studies from the early 1900s, done with stains that could not mark newly formed cells.

In the 1990s, researchers using a new chemical label found fresh nerve cells in the brains of adult songbirds, then of rats, and later in a region of the adult human brain tied to memory.

How many such cells humans make, and what the cells do, is still argued over.

The main idea of the passage is that:`,
    options: [
      `a long-held belief about adult brains fell, though questions remain.`,
      `stains used in the early 1900s could not mark newly formed nerve cells.`,
      `new laboratory tools have shown that most textbook claims are mistaken.`,
      `researchers now understand how the adult human brain makes new cells.`,
    ],
    correctAnswer: 0,
    explanation: `Map: 1 = old belief, 2 = why it was held, 3 = new findings against it, 4 = open questions. The answer must carry the overturned belief and the closing doubt. The stain is one paragraph's detail (too narrow). "Most textbook claims" is too broad, since one claim is discussed, and "now understand" is contradicted by the last paragraph, which says the matter "is still argued over."`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The council's report on the new bridge ran to four hundred pages. It praised the engineers, the planners, and the firm that supplied the steel. On page 212, in a footnote, it mentioned that the bridge had cost three times the approved budget. "A triumph of public works," the mayor called it at the ribbon cutting. The auditor, standing at the back of the crowd, was seen to study her shoes.

The author most likely includes the mayor's phrase "A triumph of public works" in order to:`,
    options: [
      `show that the townspeople greatly admired the new bridge.`,
      `set official praise against a cost the report buried.`,
      `suggest the mayor had not been sent the report.`,
      `explain why the bridge ran so far over its budget.`,
    ],
    correctAnswer: 1,
    explanation: `Read alone, the phrase is simple praise. The sentence before it reveals a tripled budget hidden in a footnote, and the sentence after it shows the auditor looking at her shoes. Placed between those two, the praise is there to be contrasted with the cost. The townspeople's opinion and what the mayor had read are never given (unsupported), and no cause of the overrun is offered anywhere.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In 1912, a scientist proposed that the continents had once been joined and had slowly drifted apart. He had the matching coastlines, and he had matching fossils on both sides of an ocean. What he could not supply was a force strong enough to move a continent, and for fifty years most geologists dismissed the idea on that ground. Then surveys of the seafloor showed new rock forming along mid-ocean ridges and pushing the plates outward. The missing piece had been under water the whole time.

In the last sentence, "The missing piece" refers to:`,
    options: [
      `the fossils found on two matching coastlines.`,
      `a strip of coastline that had sunk into the sea.`,
      `the scientist's lost notes on the drifting plates.`,
      `a force able to move the continents apart.`,
    ],
    correctAnswer: 3,
    explanation: `The last sentence alone does not say what was missing, so read back. The third sentence names the one thing the scientist "could not supply": a force strong enough to move a continent, and the fourth sentence shows that force at work on the seafloor. The fossils are contradicted, because he had them. Sunken coastline takes "under water" literally, and lost notes appear nowhere (both unsupported).`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `When photography arrived in the 1840s, many painters feared for their trade. A camera could record a face in minutes, and portrait commissions did fall.

But the camera also freed painters from the duty to record. If a machine could show what a harbor looked like, a painter could show what it felt like to stand there at dawn.

Within a generation, painters were doing just that, in loose strokes and unmixed color that no camera of the day could match.

The main idea of the passage is that photography:`,
    options: [
      `put an end to portrait painting within a single generation.`,
      `was feared by painters because it reduced their commissions.`,
      `alarmed painters at first but pushed painting in a new direction.`,
      `showed what a harbor looked like more exactly than any paint could.`,
    ],
    correctAnswer: 2,
    explanation: `Map: 1 = painters fear the camera, 2 = "But" it frees them, 3 = a new kind of painting follows. The turn at "But" means the main idea must include both the fear and what came of it. Stopping at the fear covers paragraph 1 only (too narrow), as does the harbor detail from paragraph 2. "Put an end to" is extreme wording: commissions fell, and painting went on.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `(1) Monarch butterflies that emerge in late summer fly thousands of kilometers south to wintering grounds that none of them has ever seen. (2) Researchers suspected that the insects steer by the sun, a method that works only if an animal corrects for the sun's movement across the sky during the day. (3) In one experiment, monarchs whose internal daily clocks had been shifted by six hours under artificial lighting flew in the wrong direction when released. (4) The authors note that the experiment shows a clock is needed but not where in the body it runs, a question still under study.

Sentence 3 mainly serves to:`,
    options: [
      `introduce the puzzle that the passage sets out to explain`,
      `point out an open question that researchers have not solved`,
      `describe an experiment that tests the idea in Sentence 2`,
      `define a term that the author uses later in the passage`,
    ],
    correctAnswer: 2,
    explanation: `Sentence 2 proposes that monarchs steer by the sun with a clock correction, and Sentence 3 reports what happened when that clock was shifted, so it is a test of that idea. The puzzle of reaching never-seen wintering grounds is introduced in Sentence 1, and the unsolved question about where the clock runs appears in Sentence 4. No term is defined in Sentence 3.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2 — Go Back to the Text ─────────────────────────
  {
    question: `The Marlow Library lends more than books. Since 2016, members have been able to borrow tools, from drills to ladders, for a week at a time. The idea came from a librarian, Suda Chen, who noticed how many patrons asked her where they could rent a sewing machine. The tool shelf now holds more than three hundred items, most of them donated.

According to the passage, the idea of lending tools came from:`,
    options: [
      `a patron who needed to borrow a tall ladder.`,
      `a librarian who noticed what patrons asked.`,
      `a store that rented out sewing machines.`,
      `a member who donated a set of drills.`,
    ],
    correctAnswer: 1,
    explanation: `Find the keyword "idea" and read the whole sentence: it "came from a librarian, Suda Chen, who noticed how many patrons asked" about renting a sewing machine. The wrong choices are built from words in the passage (ladder, sewing machine, drills, donated), but none of them names where the idea came from. No store is mentioned at all (unsupported).`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Sourdough bread needs no packaged yeast. A baker mixes flour and water and leaves the mixture out on the counter, where wild yeast and bacteria already on the grain begin to grow. Fed with fresh flour each day, this mixture, called a starter, can be kept alive for years. Some bakeries use a starter that is older than any of the bakers.

The passage states all of the following about a sourdough starter EXCEPT that it:`,
    options: [
      `is made from flour and water.`,
      `can be kept alive for years.`,
      `must be stored in a cold place.`,
      `contains wild yeast and bacteria.`,
    ],
    correctAnswer: 2,
    explanation: `Check each choice. Flour and water: yes, in the second sentence. Kept alive for years: yes, in the third. Wild yeast and bacteria: yes, they "begin to grow" in the mixture. Cold storage is never mentioned; the passage says only that the mixture is left out on the counter. The choice not found in the passage is the answer to an EXCEPT question.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Sailors in the 1700s feared scurvy more than storms. In 1747 a ship's surgeon, Alder Finch, gave twelve sick sailors different daily additions to their food. The two who received oranges and lemons were fit for duty in six days; the others did not improve. Finch concluded that the sourness of the fruit was the cure, and for years afterward he recommended vinegar as a cheaper substitute.

According to the passage, Finch believed that the fruit cured scurvy because of its:`,
    options: [
      `sour taste.`,
      `vitamin content.`,
      `freshness.`,
      `low cost.`,
    ],
    correctAnswer: 0,
    explanation: `The question asks what Finch believed, and the passage says he "concluded that the sourness of the fruit was the cure." Vitamin content is outside knowledge: the passage never mentions vitamins, and Finch's switch to vinegar shows he had no such idea. Freshness is unsupported, and low cost is tied to the vinegar, not to the fruit (true but not asked).`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two high schools moved their first class from 7:30 to 8:45 for one year and surveyed the students who took part. At Ashby, 400 students took part, and a quarter of them reported sleeping at least eight hours on school nights by spring. At Corwen, 150 students took part, and three-fifths of them reported the same. Both principals called the trial a success and plan to continue it.

According to the passage, compared with Ashby, Corwen had:`,
    options: [
      `a larger share and a larger number of students sleeping eight hours.`,
      `a smaller share and a smaller number of students sleeping eight hours.`,
      `a smaller share but a larger number of students sleeping eight hours.`,
      `a larger share but a smaller number of students sleeping eight hours.`,
    ],
    correctAnswer: 3,
    explanation: `Go back and work out each side before reading the choices. Ashby: a quarter of 400 is 100 students. Corwen: three-fifths of 150 is 90 students. Three-fifths is a larger share than a quarter, but 90 is fewer than 100. Assuming the larger share means the larger number, or that the smaller school has less of everything, produces two of the wrong choices.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The lake's trout began to vanish in the 1970s, and anglers blamed the new cabins along the shore. A biologist, Wen Halloran, found the real chain of events. A bait fish dumped by anglers had spread through the lake. It ate the same tiny water fleas that young trout depend on, and it ate them faster. With fewer fleas grazing, algae thickened and the water turned green, which is what the cabin owners noticed first.

According to the passage, the trout declined most directly because:`,
    options: [
      `algae thickened and turned the water green.`,
      `new cabins were built along the shore.`,
      `young trout lost the water fleas they eat.`,
      `anglers caught too many adult trout.`,
    ],
    correctAnswer: 2,
    explanation: `Reread the chain in order: bait fish spread, the bait fish ate the water fleas "that young trout depend on," and separately, fewer fleas let algae thicken. The trout's loss comes from the missing fleas. The algae are a second result of the same cause, not the cause of the decline. The cabins are what anglers blamed before the "real chain" was found (contradicted), and overfishing is never mentioned.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The weaver Amara Diallo dyes her own thread. Her blues come from indigo leaves that she ferments in clay pots for two weeks; her browns come from boiled tree bark. She has never used a factory dye, although, she admits, her customers could not tell the difference when the cloth is new. What they pay for, she says, is cloth that fades slowly and evenly, the way her grandmother's did.

Which of the following is NOT given in the passage as a feature of Diallo's work?`,
    options: [
      `Her colors are brighter than factory colors.`,
      `She makes one dye over a period of weeks.`,
      `She colors her thread with materials from plants.`,
      `Her cloth loses its color gradually.`,
    ],
    correctAnswer: 0,
    explanation: `Label each choice. A dye made over weeks: yes, the indigo ferments "for two weeks." Plant materials: yes, leaves and bark. Gradual loss of color: yes, the cloth "fades slowly and evenly." Brighter colors: no. The passage says customers "could not tell the difference" from factory dye, so brightness is never claimed. The three stated features are reworded, which is why each needs a trip back.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The red-eyed tree frog spends its days asleep on the undersides of leaves, its bright colors tucked out of sight. At night it hunts insects, creeping along branches on sticky toe pads. If a predator comes near, the frog suddenly flashes its red eyes and orange feet, a display that may startle the attacker long enough for the frog to leap away.

The passage states all of the following about the red-eyed tree frog EXCEPT that it:`,
    options: [
      `sleeps on the undersides of leaves during the day`,
      `moves along branches using sticky toe pads`,
      `lays its eggs on leaves that hang over water`,
      `flashes bright colors when a predator comes near`,
    ],
    correctAnswer: 2,
    explanation: `Checking each choice against the text, the passage describes the frog's daytime sleep, its toe pads, and its startle display, but it never mentions eggs. Even if egg-laying over water is true of the species, the answer must come from the passage, not outside knowledge, so that is the choice the passage does not state.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The botanist Clara Voss published her first field guide in 1931, eight years after she began collecting ferns in the mountains near her home. Her second guide, on mosses, appeared in 1938. She kept collecting until 1952, when failing eyesight forced her to stop.

According to the passage, for how many years did Voss collect plants?`,
    options: [`21 years`, `29 years`, `14 years`, `37 years`],
    correctAnswer: 1,
    explanation: `The first guide came out in 1931, eight years after she began, so she started in 1923, and 1952 minus 1923 is 29 years. Twenty-one years counts only from the first guide, 14 years counts from the second guide, and 37 years comes from adding the eight years to 1931 instead of subtracting them.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two routes have been proposed for a new bike trail. The Ridge Route would run 12 miles, a quarter of them on existing roads, and would cost 3 million dollars. The Valley Route would run 9 miles, a third of them on existing roads, and would cost 2.5 million dollars.

According to the passage, compared with the Ridge Route, the Valley Route would have:`,
    options: [
      `fewer total miles and fewer miles on existing roads`,
      `fewer total miles but more miles on existing roads`,
      `more total miles and more miles on existing roads`,
      `fewer total miles but the same miles on existing roads`,
    ],
    correctAnswer: 3,
    explanation: `A quarter of 12 is 3 miles on existing roads, and a third of 9 is also 3, so the shorter Valley Route has the same road mileage. Seeing "a third" as larger than "a quarter" leads to the more-road-miles reading, assuming the shorter route has less of everything leads to the fewer-and-fewer reading, and 9 miles is fewer than 12, not more.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Each fall, the leaves of sugar maples turn yellow, orange, and red. As nights lengthen, the trees stop producing chlorophyll, the green pigment that normally masks other colors, so yellow and orange pigments already in the leaves become visible. The red comes from new pigments that some trees produce in autumn, especially after sunny days and cool nights.

According to the passage, yellow and orange colors appear in the fall because:`,
    options: [
      `the trees stop making the pigment that hid them`,
      `the trees produce new pigments after sunny days`,
      `cool autumn nights damage the cells of the leaves`,
      `yellow pigments are made faster than chlorophyll`,
    ],
    correctAnswer: 0,
    explanation: `The second sentence gives the cause: once chlorophyll production stops, the yellow and orange pigments already present are no longer masked. New pigments made after sunny days explain the red, a detail from the next sentence. The passage never mentions damaged cells, and it says the yellow pigments were already in the leaves rather than newly made.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `When beavers dam a stream, the water behind the dam spreads out and slows down. Slow water cannot carry as much silt, so the silt settles, and over many years it builds a broad, flat meadow behind the dam. These meadows soak up water like a sponge and release it gradually, which is why streams below beaver dams often keep flowing through dry summers after nearby undammed streams have dried up.

According to the passage, streams below beaver dams often keep flowing in dry summers because:`,
    options: [
      `beavers choose streams that already flow all summer`,
      `dams speed up the water so it carries away more silt`,
      `meadows of settled silt release water slowly`,
      `summer rains fill the ponds behind the dams each year`,
    ],
    correctAnswer: 2,
    explanation: `The passage builds a chain: the dam slows the water, the slow water drops its silt, the silt builds a meadow, and the meadow releases stored water gradually. Saying beavers pick streams that already flow all summer reverses the direction of cause and effect. The dam slows the water rather than speeding it up, and summer rain is never mentioned.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3 — Eliminate, Then Finish ─────────────────────────
  {
    question: `The Garrow Tunnel took nine years to build. Digging began from both ends in 1898, and the two crews met in the middle in 1905, less than a hand's width out of line. Track was laid over the next two years, and the first train ran through in 1907. At 14 kilometers, the Garrow was then the longest rail tunnel in the country.

According to the passage, the two digging crews met in:`,
    options: [`1898`, `1905`, `1907`, `1914`],
    correctAnswer: 1,
    explanation: `Scan for the keyword "crews" and read that sentence: they "met in the middle in 1905." 1898 is the year digging began, the first year a rushed eye meets, and 1907 is the year of the first train; both are true but not asked. 1914 is not in the passage at all and borrows the 14 from the tunnel's length.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The town pool in Edda is open from June through August. This year the council voted to add two weeks in September if the weather stays warm. Swimming lessons, which fill within a day of being posted, will still end in August, because the instructors are college students who leave town when the fall term begins.

Which statement is supported by the passage?`,
    options: [
      `The pool will stay open all year from now on.`,
      `Lessons will run into September this year.`,
      `Lessons at the Edda pool are rarely full.`,
      `The pool may stay open into September.`,
    ],
    correctAnswer: 3,
    explanation: `Test one word in each choice. "All year" fails: the council added two weeks (extreme wording). "Lessons ... into September" fails: lessons "will still end in August" (contradicted). "Rarely full" fails: they "fill within a day" (contradicted). "May" matches the condition "if the weather stays warm," so "may stay open into September" is supported in every word.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Three sisters ran the Hallam Press with help from one cousin. Greta set the type and Ilse ran the presses. Margit, the youngest, kept the accounts and dealt with the authors, while their cousin Dora bound the finished books. When the press nearly failed in 1931, it was Ilse who talked the bank into a loan.

According to the passage, the person who dealt with the authors was:`,
    options: [`Dora`, `Greta`, `Ilse`, `Margit`],
    correctAnswer: 3,
    explanation: `Scan for the keyword "authors" and read that sentence: "Margit, the youngest, kept the accounts and dealt with the authors." Dora is in the same sentence, but she bound the books. Greta set the type, and Ilse ran the presses and dealt with the bank, not the authors. Each wrong name is in the passage attached to a different job (true but not asked).`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `In a small study, twenty adults learned a list of word pairs and were tested the next day. Those who had taken a ninety-minute nap after learning recalled a few more pairs, on average, than those who had stayed awake. The authors point out that the nappers were volunteers who said they fall asleep easily, and they call for a trial in which naps are assigned by chance.

It can reasonably be inferred from the passage that the authors:`,
    options: [
      `are not yet sure the nap itself caused the gain.`,
      `have shown that napping improves adult memory.`,
      `think the results of the study are worthless.`,
      `believe volunteers recall more than other people.`,
    ],
    correctAnswer: 0,
    explanation: `Two choices tempt: the authors are unsure, or they have shown that naps work. Put a finger on the support. The authors point out a weakness and "call for a trial," which supports doubt. "Have shown" claims more than a twenty-person study with self-chosen nappers can (extreme wording). "Worthless" is also extreme, since they want a follow-up, and no claim about volunteers in general is made.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `When the mill at Sorby closed in 1982, a third of the town's jobs went with it. Many predicted that the town would empty. It did shrink, by about a tenth over the next decade, but then it steadied. Some former mill workers found jobs in the next valley and stayed. A furniture maker took over part of the mill building in 1990 and now employs sixty people, far fewer than the mill once did.

Which statement about Sorby is best supported by the passage?`,
    options: [
      `The town lost about a third of its people after the mill closed.`,
      `The town lost people for a time but did not empty as predicted.`,
      `The furniture maker has replaced the jobs the mill once provided.`,
      `Most of the former mill workers now work in the next valley.`,
    ],
    correctAnswer: 1,
    explanation: `Each wrong choice fails on one word. "A third of its people" swaps people for jobs: a third of the jobs went, and the population fell by a tenth. "Replaced" is contradicted by "far fewer than the mill once did." "Most" overstates "Some former mill workers." The remaining choice matches both halves of the third sentence: the town shrank, then steadied.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `I have taught the old grammar drills for twenty years, and I will not pretend they are fun. My students groan when the worksheets come out. Yet every June, the ones who groaned loudest write the cleanest sentences, and a few come back years later to say so. I have tried the newer methods, with their games and group projects. The students enjoyed them more. Their writing did not improve as much.

The narrator's attitude toward the old grammar drills is best described as:`,
    options: [
      `fondness, because students come to enjoy the work.`,
      `regret at having relied on them for so long.`,
      `respect for their results, despite their dullness.`,
      `certainty that newer methods have no value.`,
    ],
    correctAnswer: 2,
    explanation: `Test the words. "Enjoy" fails: the drills are not fun and students groan (contradicted). "Regret" fails: the narrator reports that the drills produce the cleanest sentences. "No value" is extreme wording: the narrator grants that students liked the newer methods and that their writing improved, only "not as much." Respect for results plus an admission of dullness matches every sentence.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Many desert plants open their pores, called *stomata*, only at night. This strategy, known as CAM photosynthesis, lets a plant take in carbon dioxide while the air is cool and humid, store it overnight as an acid, and use it for photosynthesis the next day with its stomata shut. Because closed stomata release almost no water vapor, a CAM plant may lose only a fraction of the water that a similar plant breathing by day would lose.

As it is used in the passage, the word *stomata* refers to:`,
    options: [
      `pores in a plant that it can open and close`,
      `acids that a plant stores overnight`,
      `the cool, humid hours of a desert night`,
      `plants that take in gas only by day`,
    ],
    correctAnswer: 0,
    explanation: `The passage defines the term in its first sentence: plants "open their pores, called stomata," and later keep the stomata "shut," so they are openings that can open and close. The stored acid is what the plant makes from carbon dioxide, not the pores themselves. The cool, humid night is when the pores open, and plants that breathe by day are contrasted with CAM plants rather than named stomata.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In a two-year study on three farms, fields bordered by strips of wildflowers had fewer crop-eating aphids than fields without such strips. The strips attract hoverflies, whose larvae feed on aphids. The researchers call their findings preliminary: all three farms grew the same crop in the same region, and the researchers caution that the effect may differ elsewhere.

Which statement is most consistent with the researchers' conclusions as described in the passage?`,
    options: [
      `Wildflower strips remove aphids from fields of every crop`,
      `Hoverflies are the only insects that eat aphids on farms`,
      `Wildflower strips raise aphid numbers where other crops grow`,
      `Wildflower strips may cut aphids, though more testing is needed`,
    ],
    correctAnswer: 3,
    explanation: `The researchers call the results "preliminary" and say the effect "may differ elsewhere," so the supported claim keeps both the benefit and the caution. Claiming the strips work on every crop drops those limits. The passage names hoverflies as one aphid predator without calling them the only one, and it says only that results elsewhere may differ, not that aphids would increase.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A new method uses satellite images to count elephants from space, and in two open grasslands it matched ground counts to within 5 percent. The result is genuinely impressive, and it could spare survey teams weeks of difficult fieldwork. Still, the method has been tried only where trees are scarce; in dense forest, where many elephants live, the canopy hides animals from above. Until it is tested there, calling it a replacement for ground surveys would be premature.

The author's attitude toward the satellite method is best described as:`,
    options: [
      `dismissive, because it failed in the grassland trials`,
      `impressed, but unsure it will work in every habitat`,
      `certain it should replace ground surveys right away`,
      `indifferent to whether it is ever tested in forests`,
    ],
    correctAnswer: 1,
    explanation: `The author calls the result "genuinely impressive" yet says calling it a replacement "would be premature" until it is tested in forests, which is approval tempered by caution. The method matched ground counts in the grasslands, so it did not fail there. "Premature" rules out certainty, and the author's concern about forest testing is the opposite of indifference.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Lichens are partnerships between a fungus and an alga, and they absorb water and nutrients directly from the air. In the 1800s, naturalists noticed that lichens were vanishing from tree trunks near industrial cities. Later studies tied the decline to sulfur dioxide, a gas released by burning coal, which damages the alga partner.

Based on this passage, a new survey finding many lichen species returning to city trees would most likely suggest that:`,
    options: [
      `the trees in the city had grown taller and older`,
      `the fungus partner no longer needs its alga partner`,
      `sulfur dioxide had begun to help lichens to grow`,
      `sulfur dioxide levels in city air had dropped`,
    ],
    correctAnswer: 3,
    explanation: `The passage links lichen loss to sulfur dioxide in the air, so lichens coming back points to cleaner air with less of that gas. Tree age is never connected to lichen survival in the passage. The passage describes the fungus and alga as partners, and it says sulfur dioxide damages lichens rather than helping them.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Why did the moa, giant flightless birds of New Zealand, disappear about 600 years ago? One camp has argued that a cooling climate shrank the forests the birds depended on. But moa had survived far colder periods during the last ice age, and their decline lines up closely with the arrival of the first human settlers. Bones from early settlement sites show the birds were hunted heavily, and models suggest that even small numbers of hunters could have wiped out a slow-breeding bird within a few centuries. The hunting explanation is not proven, but it fits the evidence far better.

The author's view of the two explanations for the moa's disappearance is best described as:`,
    options: [
      `both fit the evidence about equally well`,
      `climate change is better supported than hunting`,
      `hunting is the stronger one, though not yet proven`,
      `neither can be tested with current evidence`,
    ],
    correctAnswer: 2,
    explanation: `The author notes that moa survived colder ice-age periods and that their decline matches the arrival of hunters, then says hunting "is not proven, but it fits the evidence far better." That rules out treating the two as equal and reverses any claim that climate is better supported. The author cites bones and models as evidence, so the explanations are not treated as untestable.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-pacing-strategy-act')
