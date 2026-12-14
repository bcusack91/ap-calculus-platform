import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-transitions-organization-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`All four choices are transition words with the same punctuation (However / Therefore / Moreover / For example). What decides the answer, and what is your first move?`]: {
    question: r`The corner bakery ran out of rye flour by noon. [Similarly,] it could not bake any more of its dark rye loaves that day.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`However,`, r`As a result,`, r`For instance,`],
    correctAnswer: 2,
    explanation: r`Cover the bracketed word and name the relationship: no flour, so no more rye loaves. That is cause, and "As a result" signals it. "Similarly" sounds fine because it is read first, but it treats the two facts as parallel. "However" claims the facts clash, and the missing loaves are not an example of running out of flour.`,
  },
  [r`Which plain test words tell you whether two sentences show contrast, addition or cause?`]: {
    question: r`Which version of the sentence is correct?`,
    options: [
      r`The trail was steep and icy; still, all six hikers reached the top before noon.`,
      r`The trail was steep and icy; thus, all six hikers reached the top before noon.`,
      r`The trail was steep and icy; also, all six hikers reached the top before noon.`,
      r`The trail was steep and icy; similarly, all six hikers reached the top before noon.`,
    ],
    correctAnswer: 0,
    explanation: r`Try the plain tests: "The trail was steep and icy, but all six hikers reached the top" fits, so the relationship is contrast and "still" is right. "Thus" is a cause word, which would mean the ice helped them reach the top. "Also" and "similarly" are addition words that treat a hard trail and a success as matching facts.`,
  },
  [r`Two of the four choices are 'Therefore' and 'Consequently.' What can you conclude about them?`]: {
    question: r`A transition question offers these four choices: "As a result," "Consequently," "Likewise," and "Instead,". Which two can be crossed out before the student even reads the passage?`,
    options: [
      r`"Likewise" and "Instead"`,
      r`"As a result" and "Instead"`,
      r`"Consequently" and "Likewise"`,
      r`"As a result" and "Consequently"`,
    ],
    correctAnswer: 3,
    explanation: r`"As a result" and "Consequently" both mean "so," and two choices that mean the same thing cannot both be the one right answer, so neither is. "Likewise" (addition) and "Instead" (contrast) mean different things, so either of them could be the answer. Every other pair crosses out at least one of those two.`,
  },
  [r`The second sentence is more specific than the first, so 'For example' tempts. What must you check before choosing it?`]: {
    question: r`Which pair of sentences uses "For example" correctly?`,
    options: [
      r`Crows bend wires into hooks. For example, many kinds of birds use tools.`,
      r`Many kinds of birds use tools. For example, crows bend wires into hooks.`,
      r`Many kinds of birds use tools. For example, birds use objects as tools.`,
      r`Many kinds of birds use tools. For example, pigeons have never used one.`,
    ],
    correctAnswer: 1,
    explanation: r`"For example" needs a general claim right before it and one case of that claim after it: birds use tools, and crows bending wire is one case. The pair that starts with crows puts the case before the claim. "Birds use objects as tools" says the claim again, which calls for "in other words," and the pigeons are an exception, which calls for "however."`,
  },
  [r`'Ines unlocked the workshop at dawn. [Therefore, she] swept the bench.' One choice is the plain 'She.' When is the plain choice right?`]: {
    question: r`Which version of the sentences is correct?`,
    options: [
      r`The lifeguard climbed down from the tower. However, she waded into the surf to check the depth.`,
      r`The lifeguard climbed down from the tower. As a result, she waded into the surf to check the depth.`,
      r`The lifeguard climbed down from the tower. She waded into the surf to check the depth.`,
      r`The lifeguard climbed down from the tower. For instance, she waded into the surf to check the depth.`,
    ],
    correctAnswer: 2,
    explanation: r`Wading in is simply the lifeguard's next action, so no transition is needed and the plain version is correct. "However" claims that wading in clashes with climbing down. Climbing down does not cause wading in, so "As a result" fails, and wading in is not an example of climbing down, so "For instance" fails.`,
  },
  [r`'Although' and 'however' both signal contrast. How is each one built into a sentence?`]: {
    question: r`Which version of the sentence about the team is correct?`,
    options: [
      r`However the gym was closed, the team practiced in the parking lot.`,
      r`Although the gym was closed. The team practiced in the parking lot.`,
      r`The gym was closed, however the team practiced in the parking lot.`,
      r`Although the gym was closed, the team practiced in the parking lot.`,
    ],
    correctAnswer: 3,
    explanation: r`"Although" begins a clause that cannot stand alone, and here that clause is attached to the main clause with a comma, which is correct. "However" cannot open a dependent clause, so "However the gym was closed" fails. Ending the "Although" clause with a period leaves it as a fragment, and "however" after only a comma joins two complete sentences with a comma splice.`,
  },
  [r`'Although the soup was cold, however, we finished it.' What is wrong, and how is it fixed?`]: {
    question: r`Which version of the sentence about the parade is correct?`,
    options: [
      r`Even though rain fell all morning, the parade went on as planned.`,
      r`Even though rain fell all morning, however, the parade went on.`,
      r`Even though rain fell all morning, but the parade went on as planned.`,
      r`Even though rain fell all morning, yet the parade went on as planned.`,
    ],
    correctAnswer: 0,
    explanation: r`The sentence has one contrast, rain against the parade going on, so it needs one contrast signal, and "Even though" is already there. Adding "however," "but" or "yet" gives the same contrast a second signal. Only the version with "Even though" alone is correct.`,
  },
  [r`'Which choice most effectively introduces the paragraph?' What are the steps?`]: {
    question: r`[Opening sentence] At 4 a.m. he checks the tide tables and the wind. By six he has rowed past the breakwater, and by noon his boat holds a hundred pounds of mackerel. He sells the whole catch at the dock before the restaurants open.

Which choice most effectively introduces the paragraph?`,
    options: [
      r`Fishing has fed the towns along this coast for centuries.`,
      r`Tomas Reyes follows the same routine every fishing day.`,
      r`Mackerel swim in large schools close to the surface.`,
      r`The harbor's breakwater was rebuilt with granite in 1994.`,
    ],
    correctAnswer: 1,
    explanation: r`In a few words of your own, the paragraph is one fisherman's working day, and the sentence about Tomas Reyes's routine says that and gives "he" someone to refer to. Fishing along the coast for centuries is too broad. The mackerel's schools are one narrow detail, and the rebuilt breakwater is a side topic the paragraph never develops.`,
  },
  [r`The stem asks for 'the best transition from the preceding paragraph.' What two jobs must the sentence do?`]: {
    question: r`...For thirty years, the Delgado family's orchard grew nothing but apples.

[Opening sentence] The trees now produce peaches, plums and three kinds of cherries, and the farm stand stays busy from June to October.

Which choice provides the best transition from the preceding paragraph?`,
    options: [
      r`Apples are one of the most widely grown fruits in the world.`,
      r`Many farm stands now stay open well into the autumn months.`,
      r`The orchard covers about forty acres on a south-facing hill.`,
      r`Those apple-only years ended when new kinds of fruit were planted.`,
    ],
    correctAnswer: 3,
    explanation: r`"Those apple-only years" looks back at the thirty years of apples, and "new kinds of fruit" names the peaches, plums and cherries of the new paragraph, so it does both jobs. The sentence about apples only looks back, and the one about farm stands only looks forward. The size of the orchard connects to neither topic.`,
  },
  [r`'Which choice best concludes the paragraph?' Which three checks must the right choice pass?`]: {
    question: r`Derek had never cooked anything harder than toast. Over the winter, he worked through his grandfather's recipe cards one at a time, burning the first batch of biscuits and oversalting the soup. By March, he was making dinner for the whole family twice a week. [Closing sentence]

Which choice best concludes the paragraph?`,
    options: [
      r`His grandfather wrote the cards in pencil in 1962.`,
      r`Even now, he cannot cook a meal without help.`,
      r`Months of mistakes had turned him into a real cook.`,
      r`His sister, meanwhile, was learning the cello.`,
    ],
    correctAnswer: 2,
    explanation: r`The paragraph is about learning to cook through mistakes, and "Months of mistakes had turned him into a real cook" stays on that idea and agrees with everything said. The date the cards were written is a new fact, and the sister's cello is a new topic. Saying he still cannot cook without help contradicts the family dinners.`,
  },
  [r`The stem says 'concludes the paragraph and leads into the next,' and the next paragraph begins 'The answer lay in the soil.' What must the closing do?`]: {
    question: r`The Rivera Theater lost money for six straight seasons. Ticket sales fell each year, and the roof leaked onto the balcony seats. [Closing sentence]

That decision saved the theater. Within two years, the student shows were selling out, and the roof had been repaired with the profits.

Which choice best concludes the first paragraph and leads into the next?`,
    options: [
      r`At last, the owners decided to give the stage over to student shows.`,
      r`The balcony seats were covered in red velvet when the theater opened.`,
      r`Many small theaters across the country have struggled in recent years.`,
      r`The roof had first started leaking during a storm in the winter of 2012.`,
    ],
    correctAnswer: 0,
    explanation: r`The next paragraph begins "That decision" and goes on to student shows, so the closing must state a decision about student shows, and only the choice about the owners does. The velvet seats and the date of the first leak are new details with no decision in them. The sentence about theaters across the country is too broad and also sets up no decision.`,
  },
  [r`A paragraph reports mixed results. Which closing sentences are wrong, and which words warn you?`]: {
    question: r`For one year, the Maple Grove library lent e-readers to its patrons. Checkouts of e-books tripled. However, many devices came back with cracked screens, and repairs used up most of the program's budget. [Closing sentence]

Which choice best concludes the paragraph?`,
    options: [
      r`The program drew readers but cost more than the library had hoped.`,
      r`The program proved that e-readers are always worth the money.`,
      r`Clearly, the program was a failure that no patron wanted to use.`,
      r`The library's main branch was built of yellow brick in 1908.`,
    ],
    correctAnswer: 0,
    explanation: r`The results are mixed: more e-book checkouts, but costly repairs. The closing that names both sides matches what the paragraph showed. "Proved" and "always" claim a success the repair costs do not support, and "Clearly" a failure "no patron wanted" ignores the tripled checkouts. The building's brick is a new topic.`,
  },
  [r`'For the sake of logic and cohesion, Sentence 4 should be placed:' Which words in Sentence 4 tell you where it goes?`]: {
    question: r`[1] Omar's family adopted a retired racing greyhound named Comet. [2] At first, Comet refused to climb the stairs to the bedrooms. [3] Omar set a treat on the lowest step, then one step higher each day. [4] Now Comet races up the stairs every night. [5] That trick worked in less than a week.

For the sake of logic and cohesion, Sentence 5 should be placed:`,
    options: [r`where it is now.`, r`after Sentence 1.`, r`after Sentence 2.`, r`after Sentence 3.`],
    correctAnswer: 3,
    explanation: r`"That trick" points to the treats on the steps, which appear only in Sentence 3, so Sentence 5 belongs right after it, and "Now" then ends the story. After Sentence 1 or 2 no trick has been described. Where it is now, the paragraph jumps back to the training week after "Now," and "That trick" is cut off from the treats.`,
  },
  [r`A moved or added sentence links well to the sentence before it. What else must you check before you choose that spot?`]: {
    question: r`[1] The Hollis family decided to build a treehouse in their old oak. [2] They drew plans for a platform, a ladder and a small roof. [3] Over three weekends, they built the platform and the ladder. [4] The roof went on last, just before the first snow.

The writer wants to add the following sentence to the paragraph:

Gathering the lumber for those plans took most of a month.

The sentence would most logically be placed after Sentence:`,
    options: [r`1`, r`2`, r`3`, r`4`],
    correctAnswer: 1,
    explanation: r`"Those plans" points to Sentence 2, and gathering lumber must come before the building in Sentence 3, so the sentence goes after Sentence 2. After Sentence 3 or 4 it still looks back at the plans, but it breaks the time order by gathering wood after the building is done. After Sentence 1 no plans have been drawn yet.`,
  },
  [r`'Which sequence of sentences makes the paragraph most logical?' What are the two cuts?`]: {
    question: r`[1] Lucia painted a mural of the river for her school's art contest. [2] They agreed to hang it in the front hall for a month. [3] The judges awarded it first prize. [4] After that month, the mural moved to the town library.

Which sequence of sentences makes the paragraph most logical?`,
    options: [r`1, 2, 3, 4`, r`3, 1, 2, 4`, r`1, 3, 2, 4`, r`1, 3, 4, 2`],
    correctAnswer: 2,
    explanation: r`Sentence 1 names Lucia and the mural with no pointing words, so it opens, which removes the order starting with 3. "They" in Sentence 2 needs the judges of Sentence 3, so 3 must come right before 2, which removes 1, 2, 3, 4. "That month" in Sentence 4 needs Sentence 2 first, which removes 1, 3, 4, 2 and leaves 1, 3, 2, 4.`,
  },
  [r`'Paragraph 3 should be placed:' What do you read, and which clues decide the order?`]: {
    question: r`[1] Lin's first design, a dam of woven reeds, washed away in the spring flood.

[2] In 1987, the engineer Rosa Lin moved to a village that had no reliable water in the dry season.

[3] After that failure, she built with stone, and her second dam has held for thirty years.

[4] Today, the village's fields stay green even in August.

For the sake of logic and cohesion, Paragraph 2 should be placed:`,
    options: [r`where it is now.`, r`before Paragraph 1.`, r`after Paragraph 3.`, r`after Paragraph 4.`],
    correctAnswer: 1,
    explanation: r`Paragraph 2 names "the engineer Rosa Lin" in full and gives the earliest date, so it is the introduction and goes before Paragraph 1, which calls her just "Lin." Where it is now, it splits "that failure" in Paragraph 3 from the washed-out dam it points to. After Paragraph 3 or 4, the full introduction would come after she has already been called "Lin" and "she."`,
  },
}
