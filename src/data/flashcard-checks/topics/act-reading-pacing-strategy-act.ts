import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-pacing-strategy-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`ACT Reading gives 36 questions in 40 minutes on four passages. How long do you spend per passage, how does that time split, and when do you check the clock?`]: {
    question: r`A student finishes the first Reading passage when the section clock shows 13 minutes used. To finish all four passages on time, how many minutes can each of the other three passages get?`,
    options: [r`10 minutes each`, r`7 minutes each`, r`9 minutes each`, r`13 minutes each`],
    correctAnswer: 2,
    explanation: r`The section has 40 minutes, so 40 minus 13 leaves 27 minutes for three passages, or 9 minutes each. Keeping the usual 10 minutes ignores the 3 minutes already lost. Seven minutes is only the answering share of a passage, and 13 minutes repeats the first passage's time instead of dividing what is left.`,
  },
  [r`You have about 3 minutes to read a passage before its questions. What are you reading for, and what do you note after each paragraph?`]: {
    question: r`(1) For years, the empty lot behind Grove Street School collected only litter and weeds. (2) In 2019 a science teacher and twelve students cleared it and planted beans, squash and corn. (3) The garden now supplies the school kitchen each fall, and younger classes use it for lessons on soil.

A student writes a short note after each paragraph. Which set of notes is the most useful map?`,
    options: [
      r`1 = lot sits empty; 2 = garden planted; 3 = garden in use now`,
      r`1 = litter, weeds; 2 = beans, squash, corn; 3 = soil lessons`,
      r`1 = Grove Street; 2 = teacher and twelve students; 3 = kitchen`,
      r`1 = schools waste land; 2 = gardens teach; 3 = kitchens need food`,
    ],
    correctAnswer: 0,
    explanation: r`A map records each paragraph's job, so the notes that trace the lot from empty to planted to used tell you where everything is. Lists of crops, names and places are details pulled from each paragraph, not jobs, and they will not lead you to the right paragraph for most questions. The notes about schools and kitchens in general make claims the passage never makes.`,
  },
  [r`On your first read of a passage, one sentence makes no sense to you. Do you reread it until it does?`]: {
    question: r`Halfway through the third paragraph of a social science passage, a student meets a long sentence about tax law that makes no sense on first reading. Two of the three reading minutes are already gone. What is the best move?`,
    options: [
      r`Reread it slowly until its meaning becomes clear.`,
      r`Stop reading and go straight to all the questions.`,
      r`Guess what it means from the paragraph's first line.`,
      r`Note where it is, finish the passage, return if asked.`,
    ],
    correctAnswer: 3,
    explanation: r`Mark the sentence's place and keep reading; you need it only if a question points there. Rereading it now spends the minute meant for the rest of the passage. Abandoning the read leaves the last paragraphs unmapped, and guessing its meaning wastes effort on something that may never be asked.`,
  },
  [r`Main-idea question: one choice covers only paragraph 2, one makes a claim about small towns in general, and one covers every paragraph's job. Which is right, and what are the other two called?`]: {
    question: r`In 1960, the county of Lusk had no public library, and its farms were spread across 900 square miles.

A retired teacher, Opal Kiers, bought an old bread van, filled it with donated books, and drove a weekly route.

Her van became the county's library service. Today three vans follow her routes, and the county has never built a central library.

The main idea of the passage is that:`,
    options: [
      r`Lusk County had no public library at all in 1960.`,
      r`a teacher's book van grew into Lusk's library service.`,
      r`rural counties are better served by vans than libraries.`,
      r`Opal Kiers filled an old bread van with donated books.`,
    ],
    correctAnswer: 1,
    explanation: r`The map runs: no library, a teacher's van, the van becomes the service. Only the choice about the book van growing into the library service covers all three stages. The 1960 fact and the bread van each cover one paragraph (too narrow), and the claim about rural counties reaches past this one county (too broad).`,
  },
  [r`The four Reading passages usually come as literary narrative, social science, humanities, natural science. Must you work them in that order?`]: {
    question: r`A student reads science articles quickly but is slowest on literary narratives. The section prints literary narrative first, then social science, humanities and natural science. Which plan follows the lesson?`,
    options: [
      r`Work the passages in printed order, first to last.`,
      r`Start with the narrative to get the hardest one done.`,
      r`Start with natural science; leave the narrative last.`,
      r`Skip the narrative and give its time to the others.`,
    ],
    correctAnswer: 2,
    explanation: r`Passages may be worked in any order, so the student opens with the type read best (natural science) and saves the slow narrative for last. Starting with the narrative lets the slowest passage eat time meant for quicker points. Skipping it entirely throws away nine questions that could still be answered or guessed.`,
  },
  [r`Inside one passage, which questions do you answer first, and which do you leave for last?`]: {
    question: r`These four questions follow one passage. Which should a student answer first?`,
    options: [
      r`The main purpose of the passage as a whole is to:`,
      r`The author would most likely agree that the town:`,
      r`Overall, the passage is best described as a story of:`,
      r`In paragraph 3, the word "spare" most nearly means:`,
    ],
    correctAnswer: 3,
    explanation: r`The question that names paragraph 3 and quotes a word is a located question: quick to find and answer, and the trip back teaches more of the passage. Main purpose, the author's likely view and the overall description are whole-passage questions, which come last once the passage is better known.`,
  },
  [r`A question quotes a character's words and asks what they suggest. How much of the passage do you read, and which choices fail?`]: {
    question: r`Dev's father set the new bicycle in the driveway and stepped back. Dev walked around it twice, touching the bell, the seat, the bright red frame. "It's okay, I guess," he said. Then he was on it and gone down the street before his father could mention the helmet.

Dev's statement "It's okay, I guess" most strongly suggests that he is:`,
    options: [
      r`trying to hide how much he likes the new bicycle.`,
      r`disappointed by the color his father had chosen.`,
      r`unsure whether he knows how to ride a bicycle.`,
      r`angry that his father forgot to buy a helmet.`,
    ],
    correctAnswer: 0,
    explanation: r`Read the neighbors: before the quote he circles the bike touching every part, and after it he rides off at once. His flat words hide how much he likes it. Disappointment with the color fits the quoted words alone and nothing else (unsupported). Not knowing how to ride is contradicted by his ride, and the helmet is something his father meant to mention, not something forgotten.`,
  },
  [r`A detail question asks why something in the passage happened. What are the three steps of going back to the text?`]: {
    question: r`A student finds the stem's keyword in the passage and reads its sentence. Then the student goes straight to the four choices and is torn between two that both repeat words from that sentence. Which step of the return did the student skip?`,
    options: [
      r`Finding a keyword from the stem in the passage`,
      r`Saying the answer in own words before the choices`,
      r`Reading the whole sentence around the keyword`,
      r`Rereading the whole passage from the beginning`,
    ],
    correctAnswer: 1,
    explanation: r`The third step is to answer in your own words before reading the choices; without it, any choice that echoes the sentence looks right. The student did find the keyword and did read its sentence, so those steps were done. Rereading the whole passage is not a step of the return at all.`,
  },
  [r`A choice uses the passage's own words and states something the passage really says, but not what the stem asks. What is this trap, and what do you match instead?`]: {
    question: r`In 1889 the town of Kessel paved its main street with brick. The old dirt road had turned to mud each spring, and wagons sank to their axles outside the shops. Once the brick was down, merchants reported busier spring months, and two new hotels opened on the street within five years.

According to the passage, Kessel paved its main street because:`,
    options: [
      r`two new hotels were planned for the street.`,
      r`merchants wanted busier spring months.`,
      r`brick was cheap in the town at the time.`,
      r`the dirt road turned to mud each spring.`,
    ],
    correctAnswer: 3,
    explanation: r`The mud is the cause the passage gives: wagons sank outside the shops. The busier spring months and the new hotels are true but not asked; both came after the paving, so they are results offered as causes. The price of brick is never mentioned.`,
  },
  [r`A passage says a ferry first ran in 1948, 'six years after the bridge plan was dropped.' A question asks when the plan was dropped. What is the answer, and which wrong answers wait?`]: {
    question: r`The Brenner family planted its first pear trees in 1964. Eleven years later the family added a cider press, and the farm shop that sells the cider opened in 1990. Today the orchard covers forty acres.

According to the passage, the cider press was added in:`,
    options: [r`1953`, r`1990`, r`1975`, r`1964`],
    correctAnswer: 2,
    explanation: r`The press came eleven years after the 1964 planting, and 1964 plus 11 is 1975. The year 1964 is the printed number the sentence starts from, and 1953 comes from subtracting instead of adding. The year 1990 belongs to the farm shop, a different event.`,
  },
  [r`You know from a science class that a choice is true, but you cannot point to any words in the passage that support it. Do you pick it?`]: {
    question: r`Archaeologists opening a sealed jar in a 3,000-year-old tomb found honey inside. It had thickened and darkened with age, but the team's chemist reported that it showed no sign of spoiling.

Which statement is supported by the passage?`,
    options: [
      r`The honey in the sealed jar had not spoiled at all.`,
      r`Honey resists spoiling because it holds little water.`,
      r`The people who built the tomb kept bees for honey.`,
      r`The honey was still as pale and thin as fresh honey.`,
    ],
    correctAnswer: 0,
    explanation: r`The chemist found "no sign of spoiling," so the unspoiled honey is on the page. Low water content may be the real reason honey keeps, but the passage never says so, and outside knowledge does not count. Beekeeping by the tomb's builders is never mentioned, and the honey had thickened and darkened, which contradicts pale and thin.`,
  },
  [r`A stem reads 'The passage states all of the following EXCEPT that...'. How do you work it, and when in the passage do you do it?`]: {
    question: r`The Varga hut sits at 2,900 meters on the Tesh Glacier. It sleeps twenty climbers, has no heat beyond a wood stove, and is open only from July through September. Supplies arrive by helicopter once a month, and guests carry their own rubbish down.

The passage states all of the following about the Varga hut EXCEPT that it:`,
    options: [
      r`sleeps up to twenty climbers.`,
      r`is reached by a marked trail.`,
      r`is open three months a year.`,
      r`gets supplies by helicopter.`,
    ],
    correctAnswer: 1,
    explanation: r`Label each choice. Twenty climbers: yes. July through September is three months: yes. Helicopter supplies: yes. How climbers reach the hut is never stated, so the marked trail is the one no and the answer, however likely a trail may seem.`,
  },
  [r`A wrong choice is often nine-tenths right. Which kinds of words do you test first to find the one word that sinks it?`]: {
    question: r`A survey of the Brenna River in 2020 counted 40 pairs of nesting herons, up from 25 pairs in 2010. The count rose along the lower river, where a factory closed in 2012, but held steady upstream.

Which statement is supported by the passage?`,
    options: [
      r`Heron pairs on the river more than doubled from 2010 to 2020.`,
      r`Heron pairs rose along every stretch of the river by 2020.`,
      r`Heron pairs rose on the lower river while upstream held steady.`,
      r`Heron pairs rose because the factory on the lower river closed.`,
    ],
    correctAnswer: 2,
    explanation: r`Test the words that change. "More than doubled" fails on amount: 25 to 40 is less than double. "Every stretch" is extreme and fails because upstream held steady. "Because" claims a cause the passage only places side by side with the rise. The choice about the lower river and the steady upstream count matches word for word.`,
  },
  [r`You are stuck between two choices on one question. What do you do, and how long may it take?`]: {
    question: r`Mr. Ostby had run the hardware store for forty years. When his daughter suggested selling online, he said nothing for a week. Then he asked her to show him how to photograph the hammers.

It can reasonably be inferred that Mr. Ostby:`,
    options: [
      r`is eager to sell all his goods online.`,
      r`regrets not selling online years ago.`,
      r`refuses to change how the store works.`,
      r`is willing to try his daughter's idea.`,
    ],
    correctAnswer: 3,
    explanation: r`Two choices tempt: willing to try, or eager to sell everything online. Put a finger on the support: asking how to photograph the hammers shows willingness, but a silent week and one product do not show eagerness for all goods, so take the choice that claims less. Regret is never shown, and his request contradicts a refusal to change.`,
  },
  [r`Five minutes are left and one passage is still unread. What do you do?`]: {
    question: r`Five minutes remain and a natural science passage on glaciers is still unread. Which of its questions should the student answer first?`,
    options: [
      r`The main purpose of the passage as a whole is to:`,
      r`According to the passage, the Kirwan Glacier shrank by:`,
      r`The author's attitude toward the study is best called:`,
      r`Which choice best summarizes the passage overall?`,
    ],
    correctAnswer: 1,
    explanation: r`The Kirwan Glacier question carries a searchable keyword, a name, so the student can scan for it and read that sentence and its neighbors without a full read. Main purpose, the author's attitude and the summary all need the whole passage, so they come last, or get a guess in the final minute.`,
  },
  [r`The final minute of the Reading section is running and six questions are still blank. What do you do?`]: {
    question: r`Forty seconds remain in the Reading section. A student has four blank questions on the last passage and no time to read any of them. What is the best move?`,
    options: [
      r`Mark a guess for all four blank questions.`,
      r`Leave them blank to avoid losing points.`,
      r`Answer one with care; leave three blank.`,
      r`Guess only on questions that use numbers.`,
    ],
    correctAnswer: 0,
    explanation: r`A wrong answer costs nothing, so a guess on every blank can only add points. Leaving them blank to avoid a penalty misreads the scoring: a blank can never score. Answering one carefully or guessing on only some leaves the rest at zero for no reason.`,
  },
}
