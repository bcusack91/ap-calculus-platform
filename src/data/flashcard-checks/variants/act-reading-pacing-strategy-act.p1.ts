import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-pacing-strategy-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`ACT Reading gives 36 questions in 40 minutes on four passages. How long do you spend per passage, how does that time split, and when do you check the clock?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At the 30-minute clock check, a student has finished exactly two Reading passages. By the plan of about 10 minutes a passage, how far behind schedule is the student?`,
        options: [r`10 minutes behind`, r`5 minutes behind`, r`20 minutes behind`, r`right on schedule`],
        correctAnswer: 0,
        explanation: r`The plan has three passages done at 30 minutes, so two finished passages match where the student should have been at 20 minutes: 10 minutes behind. Five minutes halves the gap, 20 minutes counts the time used for two passages, and calling it on schedule ignores the 30-minute check.`,
      },
      {
        question: r`After two passages, the section clock shows 24 minutes used. How many minutes can each of the last two passages get if the student is to finish on time?`,
        options: [r`10 minutes each`, r`8 minutes each`, r`16 minutes each`, r`6 minutes each`],
        correctAnswer: 1,
        explanation: r`Forty minus 24 leaves 16 minutes, and 16 split over two passages is 8 minutes each. Sixteen forgets to split the time, 10 keeps the usual plan as if nothing were lost, and 6 takes the whole 4-minute overrun from each passage instead of sharing it.`,
      },
      {
        question: r`A student plans to spend 3 minutes reading each of the four passages. How many minutes does that leave for answering all 36 questions in the section?`,
        options: [r`37 minutes`, r`36 minutes`, r`28 minutes`, r`7 minutes`],
        correctAnswer: 2,
        explanation: r`Four passages at 3 minutes each use 12 minutes, and 40 minus 12 is 28 minutes for answering. Thirty-seven subtracts only one passage's reading time, 36 confuses the number of questions with minutes, and 7 is the answering time for a single passage.`,
      },
      {
        question: r`A student finishes the third passage when the section clock shows 33 minutes used. How many minutes are left for the fourth passage?`,
        options: [r`10 minutes`, r`3 minutes`, r`13 minutes`, r`7 minutes`],
        correctAnswer: 3,
        explanation: r`Forty minus 33 leaves 7 minutes. Ten minutes is the plan's share, which the student no longer has; 3 minutes is how far behind the 30-minute check the student is, and 13 adds that lag to the plan instead of taking it away.`,
      },
      {
        question: r`A student's first passage takes 15 minutes. If the second and third passages then take exactly 10 minutes each, how many minutes remain for the fourth?`,
        options: [r`10 minutes`, r`5 minutes`, r`15 minutes`, r`25 minutes`],
        correctAnswer: 1,
        explanation: r`Fifteen plus 10 plus 10 is 35 minutes used, and 40 minus 35 leaves 5 minutes. Ten assumes the slow first passage costs nothing later, 15 repeats the first passage's time, and 25 subtracts only the first passage from 40.`,
      },
      {
        question: r`On the plan of about 10 minutes for each nine-question passage, how many Reading questions should a student have finished at the 30-minute clock check?`,
        options: [r`30 questions`, r`18 questions`, r`36 questions`, r`27 questions`],
        correctAnswer: 3,
        explanation: r`At 30 minutes, three passages should be done, and three passages of nine questions is 27 questions. Thirty assumes one question a minute, 18 counts only two passages, and 36 is the whole section, which should be done at 40 minutes.`,
      },
    ],
  },
  [r`You have about 3 minutes to read a passage before its questions. What are you reading for, and what do you note after each paragraph?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After the 3-minute read, a student can recite every name and date in paragraph 2 but cannot say what paragraph 4 is about. What went wrong with the read?`,
        options: [
          r`The student read the passage too fast to catch details.`,
          r`The student should have read the questions first.`,
          r`The student memorized details instead of mapping jobs.`,
          r`The student should have reread paragraph 2 twice.`,
        ],
        correctAnswer: 2,
        explanation: r`The first read is for structure: a few words on each paragraph's job, since the details stay on the page to look up. This student spent the time memorizing paragraph 2 and never mapped paragraph 4. Reading faster for details or rereading paragraph 2 makes the same mistake worse, and reading the questions first does not fix a missing map.`,
      },
      {
        question: r`A student's map of a five-paragraph passage reads: 1 = old method; 2 = its flaws; 3 = new method; 4 = trial results; 5 = critics' doubts. A question asks why some scientists question the new method. Where should the student look first?`,
        options: [
          r`paragraph 5, the critics' doubts`,
          r`paragraph 2, the old method's flaws`,
          r`paragraph 4, the trial results`,
          r`paragraph 3, the new method`,
        ],
        correctAnswer: 0,
        explanation: r`Scientists questioning the new method are critics with doubts, and the map files them under paragraph 5. Paragraph 2 holds flaws, but of the old method. Paragraphs 3 and 4 describe the new method and how it performed, not the objections to it.`,
      },
    ],
  },
  [r`On your first read of a passage, one sentence makes no sense to you. Do you reread it until it does?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On the first read, a student marks a confusing sentence and keeps going. When should the student go back to that sentence?`,
        options: [
          r`before reading the next sentence`,
          r`only when a question asks about it`,
          r`whenever the clock shows time to spare`,
          r`as soon as that paragraph ends`,
        ],
        correctAnswer: 1,
        explanation: r`The sentence matters only if a question points to it, so the student returns only then. Going back at once, at the end of the paragraph or with spare time all spend minutes on a sentence that may never be asked about.`,
      },
      {
        question: r`Two students read equally well. On the first read, one rereads every hard sentence until it is clear; the other marks each one and moves on. What is the most likely difference at the 10-minute check?`,
        options: [
          r`The rereader has missed more main-idea questions.`,
          r`The marker has misread more located questions.`,
          r`Both have reached the same point in the section.`,
          r`The rereader has answered fewer of the questions.`,
        ],
        correctAnswer: 3,
        explanation: r`Rereading on the first pass costs time and not understanding, so the rereader reaches the clock check with fewer questions done. Nothing suggests more main-idea errors for the rereader or more located-question errors for the marker, who rereads a sentence when a question asks. The two cannot be at the same point if one spent extra minutes.`,
      },
    ],
  },
  [r`Main-idea question: one choice covers only paragraph 2, one makes a claim about small towns in general, and one covers every paragraph's job. Which is right, and what are the other two called?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student's map of a three-paragraph passage reads: 1 = bridge built; 2 = flood cracks it; 3 = rebuilt stronger. Which main idea fits the map?`,
        options: [
          r`The bridge was damaged by a flood and rebuilt stronger.`,
          r`A flood cracked the bridge that the town had built.`,
          r`Every bridge should be designed to withstand floods.`,
          r`The bridge was first built across the river.`,
        ],
        correctAnswer: 0,
        explanation: r`The main idea must cover all three stages, and only the choice about damage and a stronger rebuild does. The flood crack covers paragraph 2 and the first building covers paragraph 1, so both are too narrow. A rule for every bridge is too broad for a passage about one bridge.`,
      },
      {
        question: r`A passage tells how one bakery in Ferro switched to solar ovens, cut its fuel bills in half, and now advises two other bakeries. Why is "Solar ovens will soon replace fuel ovens in bakeries everywhere" wrong as the main idea?`,
        options: [
          r`It is too narrow: it covers only one paragraph.`,
          r`It is contradicted by the bakery's lower bills.`,
          r`It is too broad: it reaches past the one bakery.`,
          r`It is true but answers a different question.`,
        ],
        correctAnswer: 2,
        explanation: r`The passage is about one bakery and the two it advises, so a claim about bakeries everywhere is too broad. It is not too narrow, since it claims more, not less. The lower bills fit it rather than contradict it, and nothing in the passage says it is true.`,
      },
    ],
  },
  [r`The four Reading passages usually come as literary narrative, social science, humanities, natural science. Must you work them in that order?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Why does the plan leave a student's slowest passage type for last?`,
        options: [
          r`Its questions count for fewer points at the end.`,
          r`The last passage is always the shortest one.`,
          r`Its questions get easier once you are warmed up.`,
          r`A slow passage then cannot eat time for easy points.`,
        ],
        correctAnswer: 3,
        explanation: r`Every question is worth the same, so the slow passage goes last, where any overrun cannot steal time from passages the student answers quickly. Questions do not count less at the end, the last passage is not reliably shorter, and warming up does not make a weak passage type easy.`,
      },
      {
        question: r`A student is fastest on humanities, next fastest on natural science, then social science, and slowest on literary narrative. Which order fits the plan?`,
        options: [
          r`Literary narrative, social science, humanities, natural science`,
          r`Humanities, natural science, social science, literary narrative`,
          r`Literary narrative, humanities, natural science, social science`,
          r`Social science, literary narrative, humanities, natural science`,
        ],
        correctAnswer: 1,
        explanation: r`Work from the fastest type to the slowest: humanities, natural science, social science, then literary narrative. The first order is just the printed order, which puts this student's slowest type first. The other two also start with a slower type or bury the fastest one in the middle.`,
      },
    ],
  },
  [r`Inside one passage, which questions do you answer first, and which do you leave for last?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these questions on one passage should a student leave for last?`,
        options: [
          r`As used in paragraph 2, the word "plain" means:`,
          r`According to the last sentence, the mill closed because:`,
          r`The passage as a whole mainly suggests that the mill:`,
          r`The phrase "a lucky few" in paragraph 4 refers to:`,
        ],
        correctAnswer: 2,
        explanation: r`The question about the passage as a whole has no place to go back to, so it waits until the located questions have taught the student the passage. The word in paragraph 2, the last sentence and the quoted phrase in paragraph 4 each name a spot, so they are quick and come first.`,
      },
      {
        question: r`Besides being quick, what else does a student gain by working a passage's located questions first?`,
        options: [
          r`Each trip back teaches more of the passage.`,
          r`They are worth more points than other questions.`,
          r`Their answers always sit in the first paragraph.`,
          r`They never include the usual trap answers.`,
        ],
        correctAnswer: 0,
        explanation: r`Every located question sends the student back to a part of the passage, so by the time the whole-passage questions come up, the student knows the passage better. Located questions are worth the same as any other, can point to any paragraph, and carry trap answers like the rest.`,
      },
    ],
  },
  [r`A question quotes a character's words and asks what they suggest. How much of the passage do you read, and which choices fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The first trial of the new wheat looked like a failure: the plants were short and the heads were small. Dr. Wren Halloran was pleased anyway. Her short plants had stood upright through a storm that flattened every other field on the station.

Halloran's reaction to the trial is best explained by the fact that the new wheat:`,
        options: [
          r`grew short plants with small heads of grain.`,
          r`gave more grain than any other field nearby.`,
          r`was planted in the best field at the station.`,
          r`stayed upright in a storm that flattened others.`,
        ],
        correctAnswer: 3,
        explanation: r`The sentence after "pleased anyway" gives the reason: her plants stood through a storm that flattened the other fields. Short plants with small heads come from the sentence before and explain why the trial looked like a failure, not why she was pleased. More grain and the best field are never mentioned.`,
      },
      {
        question: r`Rain had soaked through Lena's shoes by the time the bus pulled away without her. "Wonderful," she said, and sat down on the wet bench to wait an hour for the next one.

A student reads only the quoted word and picks the choice "Lena is pleased with how her day is going." That choice is:`,
        options: [
          r`supported by the sentence just before the quote`,
          r`a fit for the quote but contradicted by its neighbors`,
          r`too broad, since it covers the whole passage`,
          r`unsupported, since the weather is never described`,
        ],
        correctAnswer: 1,
        explanation: r`"Wonderful" alone sounds pleased, but the sentences around it (soaked shoes, a missed bus, an hour's wait on a wet bench) show she is being sarcastic, so the choice is contradicted. The sentence before the quote works against it, not for it. The rain is described, and "too broad" is a main-idea label that does not apply here.`,
      },
    ],
  },
  [r`A detail question asks why something in the passage happened. What are the three steps of going back to the text?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A stem reads: "According to the passage, the Merrow Dam was raised because:" Which part of the stem is the best keyword to scan the passage for?`,
        options: [r`the name "Merrow Dam"`, r`the word "according"`, r`the word "because"`, r`the word "raised"`],
        correctAnswer: 0,
        explanation: r`A good keyword is easy to spot, and a name like Merrow Dam stands out on the page. "According" and "because" are common words that appear everywhere or not at all in the passage. "Raised" is an ordinary verb that the passage may phrase differently, such as "made taller".`,
      },
      {
        question: r`The Kellet glassworks moved from the riverbank to the hill in 1874. Floods had reached the furnace floor twice in one decade, and insurers refused to cover the works where it stood. On the hill, the furnaces were farther from the railway, which raised the cost of shipping sand.

According to the passage, the glassworks moved because:`,
        options: [
          r`the hill was nearer to the railway line.`,
          r`shipping sand cost less from the hill.`,
          r`floods had made the old site uninsurable.`,
          r`the old furnaces had grown too small.`,
        ],
        correctAnswer: 2,
        explanation: r`Keyword "moved", then the next sentence: floods twice in a decade and insurers refusing cover. In your own words, the riverbank site could not be insured. The hill was farther from the railway and sand cost more to ship from there, so those two choices are contradicted, and furnace size is never mentioned.`,
      },
    ],
  },
  [r`A choice uses the passage's own words and states something the passage really says, but not what the stem asks. What is this trap, and what do you match instead?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Ardley Orchestra gave its first free concert in Hale Park in the summer of 1995. The concert hall's roof was being repaired that summer, and the orchestra had nowhere else to play. The park concerts drew crowds three times larger than the hall could seat, and the orchestra has played there every summer since.

A question asks why the orchestra first played in the park. A student picks "The park drew crowds three times larger than the hall could seat." Why is that choice wrong?`,
        options: [
          r`It is contradicted by the size of the crowds.`,
          r`It is a later result, not the reason asked for.`,
          r`It is never mentioned anywhere in the passage.`,
          r`It is too broad for a question about one summer.`,
        ],
        correctAnswer: 1,
        explanation: r`The big crowds are true, but they came after the move; the reason given is the roof repair that left the orchestra nowhere to play. It is not contradicted and it is stated in the passage, which is exactly why it tempts. "Too broad" describes main-idea choices, not this one.`,
      },
      {
        question: r`The cheetah can reach 100 kilometers per hour, but only for about 20 seconds. Its body heats up so fast during a sprint that it must stop and rest afterward, and lions or hyenas often take its kill while it recovers.

According to the passage, cheetahs often lose their kills to lions or hyenas because:`,
        options: [
          r`they can reach 100 kilometers per hour.`,
          r`lions and hyenas can sprint for longer.`,
          r`their prey heats up during the chase.`,
          r`they must rest after a short sprint.`,
        ],
        correctAnswer: 3,
        explanation: r`The kill is taken "while it recovers," so the cause is the rest the cheetah needs after its sprint. Its top speed is true but not asked. The heating choice reuses the passage's words but moves the heat to the prey, and the sprinting of lions and hyenas is never described.`,
      },
    ],
  },
  [r`A passage says a ferry first ran in 1948, 'six years after the bridge plan was dropped.' A question asks when the plan was dropped. What is the answer, and which wrong answers wait?`]: {
    kind: 'calc',
    more: [
      {
        question: r`When the Corlan Youth Choir gave its first concert in 1998, it had 14 singers. The director added a younger group in 2006. Today the choir has three times as many singers as it had at that first concert, and it tours each summer.

According to the passage, how many singers does the choir have today?`,
        options: [r`14 singers`, r`17 singers`, r`42 singers`, r`28 singers`],
        correctAnswer: 2,
        explanation: r`Three times the 14 singers of the first concert is 42. Fourteen is the printed number, 17 adds 3 instead of multiplying by it, and 28 doubles instead of tripling.`,
      },
      {
        question: r`The potter Ines Rook turned 19 on New Year's Day 1972, the year she opened her first studio. She moved the studio to the harbor town of Kell in 1985 and still works there.

According to the passage, Rook was born in:`,
        options: [r`1953`, r`1991`, r`1985`, r`1972`],
        correctAnswer: 0,
        explanation: r`She was 19 in 1972, so she was born in 1972 minus 19, which is 1953. The year 1972 is the printed number, 1991 adds the age instead of subtracting it, and 1985 is the year of the move, a different event.`,
      },
      {
        question: r`The reading room of the Ashby Library was finished in 1931, a decade before the east wing. The east wing was meant to hold maps, but during the war it served as a school, and the maps did not move in until 1950.

According to the passage, the east wing was finished in:`,
        options: [r`1921`, r`1931`, r`1950`, r`1941`],
        correctAnswer: 3,
        explanation: r`The reading room came a decade before the east wing, so the wing was finished in 1931 plus 10, which is 1941. Subtracting because of the word "before" gives 1921. The year 1931 belongs to the reading room, and 1950 is when the maps moved in.`,
      },
      {
        question: r`In 1900 the Fenwick Marsh covered 800 acres. By 1950, half of it had been drained for farms, and by 2000, half of what remained had been drained as well. A trust bought the rest in 2004 and has drained nothing since.

According to the passage, how many acres of marsh remained in 2000?`,
        options: [r`400 acres`, r`200 acres`, r`100 acres`, r`600 acres`],
        correctAnswer: 1,
        explanation: r`Half of 800 left 400 acres in 1950, and half of those 400 left 200 in 2000. Four hundred stops after the first draining, 100 halves one time too many, and 600 subtracts only a quarter of the original.`,
      },
      {
        question: r`The Dunlow Folk Festival was first held in 1960 and has been held every four years since, never missing a year it was due. Its largest crowd came in 1984.

According to the passage, the fifth Dunlow Folk Festival was held in:`,
        options: [r`1976`, r`1980`, r`1964`, r`1984`],
        correctAnswer: 0,
        explanation: r`Count the festivals: 1960 is the first, then 1964, 1968, 1972, and 1976 is the fifth. Adding five gaps of four years to 1960 gives 1980, one festival too far. The year 1964 is the second festival, and 1984 is the printed year of the largest crowd.`,
      },
      {
        question: r`When the Harlan Museum opened in 1952, it owned 120 paintings. In 1970 it sold a quarter of them to pay for a new roof, and over the next decade it bought 15 more.

According to the passage, after those purchases the museum owned how many paintings?`,
        options: [r`135 paintings`, r`90 paintings`, r`105 paintings`, r`120 paintings`],
        correctAnswer: 2,
        explanation: r`A quarter of 120 is 30, so the sale left 90, and buying 15 more brings the total to 105. Ninety forgets the purchases, 135 adds them while ignoring the sale, and 120 is the printed number from the opening.`,
      },
    ],
  },
  [r`You know from a science class that a choice is true, but you cannot point to any words in the passage that support it. Do you pick it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each year a tree in a temperate forest adds one ring of wood. In wet years the ring is wide; in dry years it is narrow. By matching the pattern of wide and narrow rings, researchers can date a beam in an old building to the year its tree was cut.

A student knows from class that tree rings also record past forest fires. Should the student pick a choice saying that, according to the passage, rings record fires?`,
        options: [
          r`Yes, since it is true of real tree rings.`,
          r`Yes, since it follows from the ring widths.`,
          r`No, since the passage says rings show only rain.`,
          r`No, since the passage never mentions fires.`,
        ],
        correctAnswer: 3,
        explanation: r`Only the passage counts, and it never mentions fires, so the choice has no support however true it is. Being true of real trees is outside knowledge, and ring widths are tied to wet and dry years, not fires. The passage also never says rings show only rain, so that reason is invented.`,
      },
      {
        question: r`In 1871 the town of Marrow lit its streets with gas lamps for the first time. Shopkeepers began staying open two hours later in the evening, and the town council cut its night watch from six men to four.

According to the passage, after the gas lamps were installed:`,
        options: [
          r`crime in the town fell sharply at night.`,
          r`the town kept fewer men on night watch.`,
          r`gas lamps were safer than oil lamps.`,
          r`shops closed two hours earlier than before.`,
        ],
        correctAnswer: 1,
        explanation: r`The council cut the night watch from six men to four, which is on the page. Falling crime and safer lamps are things a reader might expect from history, but the passage never states them. Shops stayed open later, so closing earlier is contradicted.`,
      },
    ],
  },
  [r`A stem reads 'The passage states all of the following EXCEPT that...'. How do you work it, and when in the passage do you do it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On an EXCEPT question, a student checks the first choice, finds it stated in the passage, picks it, and gets the question wrong. What caused the wrong answer?`,
        options: [
          r`The student lost track of the EXCEPT in the stem.`,
          r`The student should have used outside knowledge.`,
          r`The student should have read one sentence more.`,
          r`The student worked it before the located ones.`,
        ],
        correctAnswer: 0,
        explanation: r`A stated choice is a yes, and on an EXCEPT question the answer is the one no, so picking a stated choice means the EXCEPT was forgotten. Outside knowledge never counts, an extra sentence would not change a yes into the answer, and working it early costs time but does not cause this error.`,
      },
      {
        question: r`A passage's nine questions include two EXCEPT questions and three that name a paragraph. In what order should the student take them?`,
        options: [
          r`EXCEPT questions first, since they take longest`,
          r`Main-idea questions first, EXCEPT ones next`,
          r`Paragraph questions first, EXCEPT ones later`,
          r`Printed order, since order makes no difference`,
        ],
        correctAnswer: 2,
        explanation: r`Questions that name a paragraph are quick, while an EXCEPT question needs four trips back, so the EXCEPT questions wait. Starting with the slowest questions, or with whole-passage main-idea questions, spends time before the easy points are banked. The order does matter when time is short.`,
      },
    ],
  },
  [r`A wrong choice is often nine-tenths right. Which kinds of words do you test first to find the one word that sinks it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Since the Orly Museum began opening free on Sundays in 2019, its attendance has risen in most months compared with the year before. The largest gains came in the winter months, when few tourists visit.

A choice reads "Attendance at the museum has risen in every month since 2019." Which word sinks it, and why?`,
        options: [
          r`"risen": attendance fell after free Sundays began.`,
          r`"every": the rise came in most months, not all.`,
          r`"2019": free Sundays began in a later year.`,
          r`"museum": the passage counts tourists only.`,
        ],
        correctAnswer: 1,
        explanation: r`The passage says attendance rose in "most months," so the extreme word "every" fails. Attendance did rise, free Sundays did begin in 2019, and the passage is about the museum's attendance, so the other three words all match. One unsupported word is enough to sink the choice.`,
      },
      {
        question: r`Jonah read the letter twice, folded it, and slipped it into his coat pocket. He finished drying the dishes before he said anything. "They want me to start in March," he told his mother, and his voice was steady.

Which statement about Jonah's reaction is supported by the passage?`,
        options: [
          r`Jonah is furious about the news in the letter.`,
          r`Jonah is delighted and cannot hide his joy.`,
          r`Jonah is ashamed to tell his mother the news.`,
          r`Jonah takes the news in a calm, quiet way.`,
        ],
        correctAnswer: 3,
        explanation: r`Test the feeling words. Folding the letter, finishing the dishes and a steady voice all show calm. "Furious" and "delighted" are strong feelings with no support, and "ashamed" fails because he tells his mother plainly. Only the calm, quiet reaction matches every clue.`,
      },
    ],
  },
  [r`You are stuck between two choices on one question. What do you do, and how long may it take?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The chess club at Linden High meets on Tuesdays and Thursdays in Room 12. Last spring, for the first time in its history, it had to borrow a second room for its meetings.

It can reasonably be inferred that the chess club:`,
        options: [
          r`is the most popular club at Linden High.`,
          r`plays its matches against other schools.`,
          r`had more members last spring than before.`,
          r`meets once a week in a single room.`,
        ],
        correctAnswer: 2,
        explanation: r`The tempting pair is more members or most popular club. Needing a second room for the first time supports a bigger club, but nothing compares it with other clubs, so take the choice that claims less. Matches against other schools are never mentioned, and Tuesday and Thursday meetings contradict once a week.`,
      },
      {
        question: r`A student has spent about a minute torn between two choices and has found words on the page for neither. What is the best move?`,
        options: [
          r`Take the one that claims less, mark it, move on.`,
          r`Reread the whole passage to settle the question.`,
          r`Leave it blank and come back at the very end.`,
          r`Pick the one using more words from the passage.`,
        ],
        correctAnswer: 0,
        explanation: r`About a minute is the limit, so the student takes the more modest choice, marks the question and moves on. Rereading the whole passage costs minutes, a blank can be forgotten and never scores, and a choice full of the passage's words is often a trap built from its vocabulary.`,
      },
    ],
  },
  [r`Five minutes are left and one passage is still unread. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`With four minutes left, a student scans this unread passage for the keyword "car deck":

The Kestrel Line ran three ferries across the sound. The Alma, the oldest, carried 60 passengers. The Brisa, launched in 1931, carried 140 and was the only one with a car deck. The Corra, built after the war, carried 90 and was the fastest, crossing in 40 minutes.

According to the passage, the ferry with a car deck carried:`,
        options: [r`60 passengers`, r`90 passengers`, r`40 passengers`, r`140 passengers`],
        correctAnswer: 3,
        explanation: r`The keyword "car deck" sits in the sentence about the Brisa, which carried 140. Sixty is the first number a rushed eye meets, but it belongs to the Alma. Ninety is the Corra's load, and 40 is minutes of crossing time, not passengers.`,
      },
      {
        question: r`With five minutes left, a student starts reading the last passage from its first line. What is the mistake?`,
        options: [
          r`Not reading the passage twice before the questions.`,
          r`Reading it all instead of scanning for keywords.`,
          r`Not mapping each paragraph's job while reading.`,
          r`Not underlining every date while reading it.`,
        ],
        correctAnswer: 1,
        explanation: r`Five minutes is too little for a full read, so the student should take the questions with a place or keyword, scan for it and read only that sentence and its neighbors. Reading twice, mapping carefully or underlining every date all spend even more time on the full read.`,
      },
    ],
  },
  [r`The final minute of the Reading section is running and six questions are still blank. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student guesses at random on 8 blank questions, each with four choices. On average, how do the guesses change the score compared with leaving all 8 blank?`,
        options: [
          r`about 2 more questions right`,
          r`about 2 points lost to penalty`,
          r`no change to the score at all`,
          r`about 8 more questions right`,
        ],
        correctAnswer: 0,
        explanation: r`Each random guess has a 1 in 4 chance, so 8 guesses earn about 2 correct answers on average, and wrong answers cost nothing. There is no penalty to lose points to, leaving them blank is what changes nothing, and 8 more right would need every guess to land.`,
      },
      {
        question: r`Why should a student's final minute go to filling every blank rather than to one more careful answer?`,
        options: [
          r`Guessed answers are scored more leniently.`,
          r`Late careful answers earn less credit.`,
          r`Each filled blank may score; a blank never can.`,
          r`Blank answers each lose a point at the end.`,
        ],
        correctAnswer: 2,
        explanation: r`A guess has a chance to score and costs nothing if wrong, while a blank scores zero, so several quick guesses beat one careful answer. Guesses are not scored more leniently, late answers count fully, and blanks do not lose points; they simply earn none.`,
      },
    ],
  },
}
