import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-transitions-organization-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`All four choices are transition words with the same punctuation (However / Therefore / Moreover / For example). What decides the answer, and what is your first move?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The festival's posters promised a famous headliner. [Transition] the band cancelled two days before the show.

Before looking at the choices, how should a student name the relationship between these sentences?`,
        options: [
          r`Cause, because "so" fits between them`,
          r`Contrast, because "but" fits between them`,
          r`Addition, because "and" fits between them`,
          r`Example, because it shows one case of it`,
        ],
        correctAnswer: 1,
        explanation: r`The posters promised a headliner, but the band cancelled: the second fact goes against what the first led readers to expect, so the relationship is contrast. The posters did not cause the cancellation, so "so" fails. The cancellation is not one more promise of the same kind, and it is not one case of a general claim.`,
      },
      {
        question: r`Lena kept NO CHANGE for a bracketed "Moreover," because the sentence sounded right when she read it, and the answer was wrong. What should she have done first?`,
        options: [
          r`Picked the longest choice, since it is usually the most precise one`,
          r`Checked which choice has the correct punctuation around the word`,
          r`Kept NO CHANGE, since the printed word is right most of the time`,
          r`Covered the word and named the relationship before reading choices`,
        ],
        correctAnswer: 3,
        explanation: r`A wrong transition is still good grammar, and the printed word sounds fine because it is read first, so she needed to cover it and name the relationship in one plain word before looking. When every choice has the same punctuation, punctuation cannot decide anything. Length says nothing about meaning, and the printed word has no special claim to being right.`,
      },
    ],
  },
  [r`Which plain test words tell you whether two sentences show contrast, addition or cause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum closed its east wing for repairs. [Transition] the dinosaur hall will stay open all summer.

Which plain word fits between these sentences, and which transition matches it?`,
        options: [
          r`"so" fits, so "therefore" matches`,
          r`"and" fits, so "similarly" matches`,
          r`"but" fits, so "however" matches`,
          r`"so" fits, so "thus" is the match`,
        ],
        correctAnswer: 2,
        explanation: r`One wing closes, but another hall stays open: "but" fits, so the relationship is contrast and "however" matches. Closing one wing does not cause the dinosaur hall to stay open, so the two "so" choices with "therefore" and "thus" fail. "Similarly" would treat a closing and an opening as matching facts.`,
      },
      {
        question: r`Which pair of sentences is correctly joined by "Consequently"?`,
        options: [
          r`The pond froze solid in January. Consequently, the town held a skating race.`,
          r`The pond froze solid in January. Consequently, the creek nearby froze as well.`,
          r`The pond froze solid in January. Consequently, it thawed in only a day.`,
          r`The pond froze solid in January. Consequently, the winter before was mild.`,
        ],
        correctAnswer: 0,
        explanation: r`"Consequently" is a cause word, so "so" must fit: the pond froze, so the town could hold a skating race. The frozen pond did not make the creek freeze; both froze for the same reason, which calls for an addition word. A quick thaw goes against the freezing, which is contrast, and a frozen pond cannot cause the winter before it.`,
      },
    ],
  },
  [r`Two of the four choices are 'Therefore' and 'Consequently.' What can you conclude about them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The orchestra's tour was planned for twenty cities. [Transition] it was cut to six after the lead violinist fell ill.

Which transition best fits here?`,
        options: [r`Thus,`, r`Hence,`, r`However,`, r`Also,`],
        correctAnswer: 2,
        explanation: r`"Thus" and "Hence" both mean "so," so they are twins and neither can be the single right answer. A tour planned for twenty cities but cut to six is a contrast, which "However" signals. "Also" would add the cut as one more fact of the same kind as the plan.`,
      },
      {
        question: r`A student narrows a transition question to "Nevertheless," and "Still," and picks "Nevertheless," because it sounds more formal. What is wrong with this reasoning?`,
        options: [
          r`"Still" is too informal to begin a sentence in an essay.`,
          r`Both mean "but," so neither can be the one right answer.`,
          r`Nothing: longer transition words are the more precise ones.`,
          r`"Still" signals a cause, so it was the better of the two.`,
        ],
        correctAnswer: 1,
        explanation: r`"Nevertheless" and "Still" both mean "but," and two choices with the same meaning cannot both be the one right answer, so the student should have crossed out both. "Still" can begin a sentence in formal writing, so its tone is not the problem. Length does not make a transition more precise, and "Still" signals contrast, not cause.`,
      },
    ],
  },
  [r`The second sentence is more specific than the first, so 'For example' tempts. What must you check before choosing it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Most of the cabins at Camp Ridley have electric lights. [For example,] the old cabin by the lake still uses oil lamps.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`However,`, r`In other words,`, r`Likewise,`],
        correctAnswer: 1,
        explanation: r`The cabin by the lake is the exception to the claim that most cabins have electric lights, so the contrast word "However" is correct. "For example" tempts because one cabin is singled out, but a cabin with oil lamps is not a case of electric lighting. "In other words" would restate the claim, and "Likewise" would treat the oil lamps as matching the lights.`,
      },
      {
        question: r`The first sentence of a paragraph is "Many desert plants store water." Which next sentence should begin with "In other words" rather than "For example"?`,
        options: [
          r`The saguaro cactus swells its trunk after each rain.`,
          r`Barrel cacti hold water in their thick, ribbed stems.`,
          r`The aloe holds water in its fat and fleshy leaves.`,
          r`They keep water inside their bodies for dry times.`,
        ],
        correctAnswer: 3,
        explanation: r`"They keep water inside their bodies for dry times" says the same idea again in plainer words, so it calls for "In other words." The saguaro, the barrel cactus and the aloe are each one case of desert plants storing water, so each of those would follow "For example." A restatement names no single case.`,
      },
    ],
  },
  [r`'Ines unlocked the workshop at dawn. [Therefore, she] swept the bench.' One choice is the plain 'She.' When is the plain choice right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which pair do the sentences need NO transition word in the blank?`,
        options: [
          r`The storm cut the power. ___ the school closed early.`,
          r`Kim opened the box. ___ she lifted out a brass key.`,
          r`The coat was costly. ___ Ari bought it all the same.`,
          r`Owls hunt at night. ___ the barn owl hunts after dusk.`,
        ],
        correctAnswer: 1,
        explanation: r`Lifting out the key is simply Kim's next action, so no signal word is needed. The storm causes the early closing, so that pair needs a cause word such as "As a result." Buying a costly coat anyway needs a contrast word, and the barn owl is one case of owls hunting at night, so that pair needs "For example."`,
      },
      {
        question: r`Which version of the sentences about the mechanic is correct?`,
        options: [
          r`Dev lifted the hood of the old truck. He checked the oil and the belts.`,
          r`Dev lifted the hood of the old truck. In other words, he checked the oil and the belts.`,
          r`Dev lifted the hood of the old truck. Nevertheless, he checked the oil and the belts.`,
          r`Dev lifted the hood of the old truck. For example, he checked the oil and the belts.`,
        ],
        correctAnswer: 0,
        explanation: r`Checking the oil and belts is the next thing Dev does after opening the hood, so the plain version with no transition is correct. "In other words" would mean checking the oil restates lifting the hood. "Nevertheless" claims the two actions clash, and "For example" treats the checking as one case of lifting the hood.`,
      },
    ],
  },
  [r`'Although' and 'however' both signal contrast. How is each one built into a sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the ferry uses "however" correctly?`,
        options: [
          r`The ferry was late, however, we reached the concert on time.`,
          r`However the ferry was late, we reached the concert on time.`,
          r`The ferry was late however we reached the concert on time.`,
          r`The ferry was late; however, we reached the concert on time.`,
        ],
        correctAnswer: 3,
        explanation: r`"However" must begin a complete sentence after a period or a semicolon, and "we reached the concert on time" is complete, so the semicolon version is correct. With only commas, the sentence becomes a comma splice, and with no punctuation it runs two sentences together. "However" cannot open a clause the way "although" does.`,
      },
      {
        question: r`Which word correctly fills the blank?

___ the museum was free, few people visited it on weekdays.`,
        options: [r`Though`, r`However`, r`Therefore`, r`Moreover`],
        correctAnswer: 0,
        explanation: r`The blank begins a clause that is attached to the main clause "few people visited it on weekdays," and only "Though" can begin that kind of clause. "However" signals contrast but must begin a complete sentence, not a clause hung on another. "Therefore" and "Moreover" signal cause and addition, and a free museum with few visitors is a contrast.`,
      },
    ],
  },
  [r`'Although the soup was cold, however, we finished it.' What is wrong, and how is it fixed?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student reads this sentence: "Despite the long delay, but the passengers stayed calm." What is the problem?`,
        options: [
          r`It needs a semicolon in place of the comma.`,
          r`"Despite" signals cause, so use "Because of."`,
          r`It uses two signals for one contrast; drop "but."`,
          r`Nothing; the contrast needs to be stressed twice.`,
        ],
        correctAnswer: 2,
        explanation: r`"Despite" already signals the contrast between the delay and the calm passengers, so "but" is a second signal for the same contrast and must go. A semicolon needs a complete sentence before it, and "Despite the long delay" is not one. "Despite" signals contrast, not cause, and one contrast never needs two signals.`,
      },
      {
        question: r`Which revision of the sentence about the hardware shop is correct?`,
        options: [
          r`Although the shop was small; yet it carried every tool the farmers needed.`,
          r`Although the shop was small, it carried every tool the farmers needed.`,
          r`Although the shop was small, yet, it carried every tool the farmers needed.`,
          r`The shop was small, although yet it carried every tool the farmers needed.`,
        ],
        correctAnswer: 1,
        explanation: r`A small shop that carried every tool is one contrast, and "Although" signals it, so the version without "yet" is correct. Each other version keeps both "although" and "yet," two signals for one contrast. The semicolon version also leaves the "Although" clause standing alone before the semicolon.`,
      },
    ],
  },
  [r`'Which choice most effectively introduces the paragraph?' What are the steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A paragraph describes how one beekeeper, Mae Olsen, checks her forty hives each week, treats them for mites and harvests the honey in August. A proposed opening sentence reads "Honeybees are found on every continent except Antarctica." Why is it the wrong opening?`,
        options: [
          r`It is too broad: it is about all honeybees.`,
          r`It is too narrow: it is one detail of her work.`,
          r`It is wrong because it is not a true statement.`,
          r`It is a side topic: the paragraph is about mites.`,
        ],
        correctAnswer: 0,
        explanation: r`The paragraph is about one beekeeper's work, and a sentence about honeybees everywhere is wider than that, so it is too broad. It is not one detail of Mae's work, and it is true; a true sentence can still be the wrong opening. Mites are one detail of the paragraph, not its topic.`,
      },
      {
        question: r`A student reads a paragraph and sums it up in a few words: "how volunteers rebuilt the bridge." Which opening sentence matches that summary?`,
        options: [
          r`Bridges have connected river towns since ancient times.`,
          r`The new bridge's railings were painted a dark green.`,
          r`Volunteers spent two summers rebuilding the Mill Creek bridge.`,
          r`The town council meets on the first Monday of each month.`,
        ],
        correctAnswer: 2,
        explanation: r`The summary is about volunteers rebuilding a bridge, and only the sentence about two summers of rebuilding the Mill Creek bridge says that. Bridges since ancient times is wider than the paragraph. The green railings are one narrow detail, and the council's meetings are a side topic.`,
      },
    ],
  },
  [r`The stem asks for 'the best transition from the preceding paragraph.' What two jobs must the sentence do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`One paragraph ends with the shoe factory on Dock Street closing in 1982. The next describes the artists who now rent studios in the building. A student picks this opening for the new paragraph: "Artists now rent studios on all four floors of the building." What is wrong with it?`,
        options: [
          r`It only looks back; it does not name the new topic.`,
          r`It is too broad for a paragraph about one building.`,
          r`It adds a new date that neither paragraph mentions.`,
          r`It only looks forward; it never looks back at the closing.`,
        ],
        correctAnswer: 3,
        explanation: r`The sentence names the new topic, the artists' studios, but says nothing about the factory closing, so it does only one of its two jobs. It is not about the old topic at all, so it does not only look back. It is about one building and contains no date.`,
      },
      {
        question: r`...For most of the 1900s, the Corrin Valley was known only for its coal mines.

[Opening sentence] Hikers now follow the old rail beds through the hills, and the mining museum draws ten thousand visitors a year.

Which choice provides the best transition from the preceding paragraph?`,
        options: [
          r`Coal was the main fuel for most homes in the early 1900s.`,
          r`Since the last mine closed, the valley has become known for tourism.`,
          r`Hiking is one of the fastest-growing hobbies in the country.`,
          r`The valley lies about ninety miles north of the state capital.`,
        ],
        correctAnswer: 1,
        explanation: r`"Since the last mine closed" looks back at the coal mines, and "known for tourism" sets up the hikers and the museum, so it does both jobs. The sentence about coal as a fuel only looks back, and the one about hiking only looks forward and is too broad. The valley's distance from the capital links to neither paragraph.`,
      },
    ],
  },
  [r`'Which choice best concludes the paragraph?' Which three checks must the right choice pass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A paragraph describes how a city's new bike lanes cut accidents and drew more riders. The proposed closing sentence reads "The first bicycle was built in Germany in 1817." Which check does it fail?`,
        options: [
          r`It contradicts what the paragraph already said.`,
          r`It claims more than the paragraph has shown.`,
          r`It repeats the paragraph's opening sentence.`,
          r`It brings in a new fact instead of wrapping up.`,
        ],
        correctAnswer: 3,
        explanation: r`The date and place of the first bicycle are a new fact, and a new date in a final sentence is a warning sign: the closing should finish the point about the bike lanes. The sentence does not contradict the paragraph or claim anything about the lanes, and it does not repeat the opening.`,
      },
      {
        question: r`The village of Tarn had never had a doctor. For years, sick residents rode a bus two hours to the nearest clinic. In 2020, Dr. Ama Boateng opened a small office above the post office, and now she sees twenty patients a day. [Closing sentence]

Which choice best concludes the paragraph?`,
        options: [
          r`The post office was built in 1931 and repainted in 2015.`,
          r`Most residents still ride the bus to the clinic every week.`,
          r`Residents no longer need that long bus ride to see a doctor.`,
          r`Dr. Boateng's brother runs a bakery in the capital city.`,
        ],
        correctAnswer: 2,
        explanation: r`The paragraph moves from no doctor to a busy local office, and the sentence about no longer needing the long bus ride finishes that point. The dates of the post office are new facts, and the doctor's brother is a new topic. Saying most residents still ride the bus contradicts the twenty patients a day.`,
      },
    ],
  },
  [r`The stem says 'concludes the paragraph and leads into the next,' and the next paragraph begins 'The answer lay in the soil.' What must the closing do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Seabirds once nested by the thousands on Kell Island. Old photographs show the cliffs white with gannets and puffins. [Closing sentence]

The problem was rats. Escaped from a supply ship in the 1890s, they had been eating the eggs for a century.

Which choice best concludes the first paragraph and leads into the next?`,
        options: [
          r`Gannets can dive into the sea at sixty miles per hour.`,
          r`The photographs were taken by a lighthouse keeper's wife.`,
          r`Many islands in the region are popular with birdwatchers.`,
          r`Yet by 1990, almost no chicks hatched on the island at all.`,
        ],
        correctAnswer: 3,
        explanation: r`The next paragraph begins "The problem was rats," so the closing must state a problem for the rats to explain, and only the sentence about chicks no longer hatching does. The diving speed and the photographer are new details that set up nothing. The sentence about birdwatchers is too broad and raises no problem.`,
      },
      {
        question: r`The next paragraph of an essay begins "Her answer was a recipe." What must the closing sentence of the paragraph before it do?`,
        options: [
          r`Give the full recipe so the next paragraph can explain it`,
          r`Raise a question or a problem that a recipe could answer`,
          r`Introduce a new person who appears in a later paragraph`,
          r`Sum up the paragraph without looking ahead to the next`,
        ],
        correctAnswer: 1,
        explanation: r`"Her answer" needs a question or problem just before it, so the closing must raise one. Giving the recipe would answer before the next paragraph does. A new person would leave "Her" unclear, and a closing that ignores the next paragraph fails the "leads into" part of the stem.`,
      },
    ],
  },
  [r`A paragraph reports mixed results. Which closing sentences are wrong, and which words warn you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A paragraph reports that a new reading program raised scores at two of five schools and changed nothing at the other three. A student proposes this closing: "The program clearly works in every school that tries it." What is the best evaluation?`,
        options: [
          r`It is right, because "clearly" makes the closing stronger.`,
          r`It is right, because two of the schools did raise scores.`,
          r`It is wrong only because it adds a new topic at the end.`,
          r`It claims more than the paragraph showed, so it is wrong.`,
        ],
        correctAnswer: 3,
        explanation: r`The program helped two schools and not three, so "clearly works in every school" claims far more than the paragraph showed; "clearly" and "every" are the warning words. Two successes do not make a claim about all schools true. The closing stays on the program, so it brings in no new topic.`,
      },
      {
        question: r`To slow drivers, a town painted its crosswalks bright yellow. Speeds near the school dropped slightly, but speeds on Main Street did not change, and the paint wore off within six months. [Closing sentence]

Which choice best concludes the paragraph?`,
        options: [
          r`The bright paint had a small effect in one place but did not last.`,
          r`The yellow paint proved that drivers never notice crosswalks.`,
          r`Clearly, painted crosswalks always make every street safer.`,
          r`The town's first traffic light went up on Main Street in 1951.`,
        ],
        correctAnswer: 0,
        explanation: r`The results are mixed: a small drop near the school, none on Main Street, and paint that wore off, and only the sentence about a small effect that did not last keeps all of that. "Proved" and "never" overstate the failure, ignoring the drop near the school, and "Clearly" and "always" overstate the success. The first traffic light is a new fact.`,
      },
    ],
  },
  [r`'For the sake of logic and cohesion, Sentence 4 should be placed:' Which words in Sentence 4 tell you where it goes?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[1] In 2018, the town of Pell bought an old steam tractor at auction. [2] A retired mechanic, Hal Ennis, offered to repair it for free. [3] Today the tractor leads the town's summer parade. [4] The job took him all winter and most of the spring.

For the sake of logic and cohesion, Sentence 4 should be placed:`,
        options: [r`where it is now.`, r`after Sentence 1.`, r`after Sentence 2.`, r`before Sentence 1.`],
        correctAnswer: 2,
        explanation: r`"Him" needs the mechanic, and "the job" needs the repair he offered, both in Sentence 2, so Sentence 4 goes right after it and "Today" then ends the paragraph. After Sentence 1 or before it, "him" has no one to refer to. Where it is now, the repair comes after the parade that it made possible.`,
      },
      {
        question: r`A writer wants to place this sentence in a paragraph about a book club: "That rule ended the arguments at once." Which sentence should it follow?`,
        options: [
          r`The members argued every week over who would pick the next book.`,
          r`So the president made a rule: members would take turns choosing.`,
          r`The club now reads twelve books a year, one each month.`,
          r`The book club first met in Ana's living room in 2016.`,
        ],
        correctAnswer: 1,
        explanation: r`"That rule" points to a rule the reader already knows, and only the sentence about taking turns supplies one, so the new sentence goes right after it. The sentence about weekly arguments mentions arguments but no rule, so "That rule" would point to nothing. The reading schedule and the first meeting contain no rule either.`,
      },
    ],
  },
  [r`A moved or added sentence links well to the sentence before it. What else must you check before you choose that spot?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[1] Nadia entered the city's science fair in March. [2] She spent February designing a water filter. [3] She built it from sand, gravel and charcoal. [4] At the fair, the judges poured muddy river water through it.

The writer wants to add the following sentence to the paragraph:

Before the fair, she tried it at home with water from a puddle.

The sentence would most logically be placed after Sentence:`,
        options: [r`1`, r`2`, r`3`, r`4`],
        correctAnswer: 2,
        explanation: r`Trying the filter at home must come after it is built in Sentence 3 and before the fair in Sentence 4, so the sentence goes after Sentence 3. After Sentence 4, "it" still points to the filter, but the time order breaks, since "Before the fair" would follow the fair. After Sentence 2 the filter is only designed, not yet built, and after Sentence 1 "it" would mean the fair.`,
      },
      {
        question: r`A student places a new sentence after Sentence 2 because its "they" points to the volunteers named in Sentence 2. What must the student still check?`,
        options: [
          r`That Sentence 3 still connects to the new sentence now before it`,
          r`That the new sentence is the longest sentence in the paragraph`,
          r`That the new sentence does not repeat the word "volunteers"`,
          r`That "where it is now" is not one of the answer choices given`,
        ],
        correctAnswer: 0,
        explanation: r`A sentence can link well to what comes before it and still break the link to what comes after, so the student must reread the join with Sentence 3, including the time order. Sentence length and repeated words do not decide placement. "Where it is now" is right about as often as any other choice, so its presence proves nothing.`,
      },
    ],
  },
  [r`'Which sequence of sentences makes the paragraph most logical?' What are the two cuts?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[1] She soon learned the names of every regular customer. [2] After a month, she was running the counter alone. [3] By August, the owner asked her to stay through the school year. [4] At sixteen, Bea Torres took a summer job at a hardware store.

Which sentence must open the paragraph?`,
        options: [r`Sentence 1`, r`Sentence 2`, r`Sentence 3`, r`Sentence 4`],
        correctAnswer: 3,
        explanation: r`The opener names the subject in full and has no pointing words, and only Sentence 4 names Bea Torres and the store. Sentences 1 and 2 begin with "She," which needs a name before it. Sentence 3 uses "her" and "the owner," which need Bea and the store to be introduced first.`,
      },
      {
        question: r`[1] It held 300 letters written by soldiers during the Civil War. [2] In 2010, a museum in Ohio received a dusty wooden box from an estate sale. [3] Within a month, volunteers had typed up every one of them. [4] The museum put scans of the letters online and asked the public for help.

Which sequence of sentences makes the paragraph about the letters most logical?`,
        options: [r`2, 1, 4, 3`, r`2, 4, 1, 3`, r`1, 2, 4, 3`, r`2, 1, 3, 4`],
        correctAnswer: 0,
        explanation: r`Sentence 2 names the museum and the box with no pointing words, so it opens, which removes the order starting with 1. "It" in Sentence 1 needs the box, so 1 must come right after 2, which removes 2, 4, 1, 3. The public is asked for help before the volunteers finish typing, so 4 comes before 3, which removes 2, 1, 3, 4 and leaves 2, 1, 4, 3.`,
      },
    ],
  },
  [r`'Paragraph 3 should be placed:' What do you read, and which clues decide the order?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Here are the first sentences of four paragraphs from one essay. Which paragraph is the introduction?`,
        options: [
          r`"Dunn's second bridge, built of steel, opened in 1931."`,
          r`"That collapse made Dunn famous for the wrong reason."`,
          r`"The engineer Clara Dunn designed her first bridge in 1922."`,
          r`"Today, the steel bridge carries 20,000 cars a day."`,
        ],
        correctAnswer: 2,
        explanation: r`The introduction names the subject in full, "The engineer Clara Dunn," and gives the earliest date. The other paragraphs call her only "Dunn," and "That collapse" and "the steel bridge" point back to things already described. "Today" marks the last paragraph, not the first.`,
      },
      {
        question: r`[1] The chef Marco Bellini opened his first restaurant, a ten-table cafe, in 1995.

[2] Its success let him open a larger place across town five years later.

[3] That second restaurant earned the city's highest food award in 2004.

[4] Today, Bellini teaches cooking classes in the kitchen where he started.

For the sake of logic and cohesion, Paragraph 3 should be placed:`,
        options: [r`where it is now.`, r`before Paragraph 1.`, r`after Paragraph 1.`, r`after Paragraph 4.`],
        correctAnswer: 0,
        explanation: r`"That second restaurant" points to the larger place in Paragraph 2, and the dates run 1995, five years later, 2004, then "Today," so Paragraph 3 is already in the right place. After Paragraph 1 or before it, "That second restaurant" comes before any second restaurant exists. After Paragraph 4, the essay would jump back to 2004 after reaching "Today."`,
      },
    ],
  },
}
