import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-inferences`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What must be true of the right answer to an SAT inference question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`All twelve letters in an archive are written in the same green ink, and the only shop that ever made that ink opened in 1903.

Which statement has to be true if both of these facts are true?`,
        options: [
          r`The letters were written by one person.`,
          r`The letters were written in 1903 or later.`,
          r`The letters were written in the ink shop.`,
          r`The letters were written within one year.`,
        ],
        correctAnswer: 1,
        explanation: r`Ink that did not exist before 1903 cannot have been used before 1903, so the letters date from 1903 or later: that joins the two facts and adds nothing. Several people can share an ink, ink can be carried anywhere, and nothing limits the letters to a single year.`,
      },
      {
        question: r`Marine biologist Ana Reis tagged 40 turtles at a nesting beach. Every tagged turtle that was later recorded at sea was found within 50 kilometers of the beach, although good feeding grounds lie much farther away. Reis's records suggest that the tagged turtles ______

Which choice most logically completes the text?`,
        options: [
          r`stayed fairly close to their nesting beach.`,
          r`could not swim as far as other turtles can.`,
          r`found more food near the beach than far off.`,
          r`were driven back by currents farther out.`,
        ],
        correctAnswer: 0,
        explanation: r`Every sighting was within 50 kilometers, so the records show the turtles staying near the beach, and the correct option says only that. Being unable to swim far, finding more food nearby and being pushed back by currents are all explanations the records do not contain.`,
      },
    ],
  },
  [r`What are the three steps of the inference method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text says: "Ferns returned to the burned hillside within a year. Oaks, whose acorns are carried in by jays, took a decade."

Which choice is an accurate restatement of this evidence, the first step of the method?`,
        options: [
          r`Ferns came back quickly, and oaks came back slowly.`,
          r`Ferns came back because jays carried them in.`,
          r`Oaks came back before the ferns were able to.`,
          r`Fire helps ferns but does lasting harm to oaks.`,
        ],
        correctAnswer: 0,
        explanation: r`A restatement keeps the facts and their order: ferns in a year, oaks in ten. Jays carry acorns, which belong to the oaks, not the ferns. "Oaks before ferns" reverses the order, and "lasting harm" is a new claim, since the oaks did return.`,
      },
      {
        question: r`A student reads an inference text and goes straight to the four options. All four sound reasonable, and the student cannot choose.

Which step of the method, done before reading the options, would have helped most?`,
        options: [
          r`Looking up background facts about the topic`,
          r`Underlining the longest sentence in the text`,
          r`Deciding which option sounds most scientific`,
          r`Finishing the text's thought in their own words`,
        ],
        correctAnswer: 3,
        explanation: r`Predicting the ending first gives the student something to match the options against, so a merely reasonable option stands out as an extra assumption. Background facts are outside the text, and sentence length and a scientific sound say nothing about what the text supports.`,
      },
    ],
  },
  [r`An inference option gives a sensible reason for the result, but the text never states that reason. Keep or reject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text says only this: "Sales of the novel tripled in the month after the film version opened."

Which option needs an assumption that the text does not supply?`,
        options: [
          r`Sales of the novel rose after the film opened.`,
          r`The novel sold more copies that month than before.`,
          r`Viewers liked the film better than the novel.`,
          r`The film opened before the novel's sales rose.`,
        ],
        correctAnswer: 2,
        explanation: r`The text gives sales figures and timing. It says nothing about what viewers thought of the film or the book, so that option needs an added assumption. The other three options restate the rise in sales or the order of the two events.`,
      },
      {
        question: r`A text reports that students who ate breakfast at school scored higher on a morning quiz than students who did not. One option reads: "breakfast raises blood sugar, which improves attention." The text never mentions blood sugar or attention.

How should this option be judged?`,
        options: [
          r`Wrong: it gives a reason that the text does not.`,
          r`Right: it states a well-known scientific fact.`,
          r`Right: it explains the result most completely.`,
          r`Wrong: it reverses the result of the study.`,
        ],
        correctAnswer: 0,
        explanation: r`The option may well be true, but the text reports only the scores, so the reason is an extra assumption: true but unsupported. Being a known fact or a full explanation does not make it something the text says. It does not reverse the result, which it accepts.`,
      },
    ],
  },
  [r`The text says 'many', 'some', 'may' or 'tends to'. Which option words are then too strong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text says: "Some of the clay tablets found at the site record deliveries of grain."

Which option matches the strength of the text?`,
        options: [
          r`The whole archive was a record of grain deliveries.`,
          r`Every tablet found at the site listed some delivery.`,
          r`None of the tablets dealt with goods besides grain.`,
          r`At least part of the archive concerned grain.`,
        ],
        correctAnswer: 3,
        explanation: r`"Some of the tablets" supports "at least part of the archive" and nothing stronger. "The whole archive", "every tablet" and "none of the tablets" each turn "some" into a claim about all of them, which the text does not make.`,
      },
      {
        question: r`A text says that a new drug "tended to shorten" patients' recovery. An option reads: "the drug always shortens recovery."

What is the problem with this option?`,
        options: [
          r`"Shortens" reverses what the text found.`,
          r`"Always" is stronger than "tended to".`,
          r`"Recovery" is a subject outside the text.`,
          r`"Drug" is a detail the text never gives.`,
        ],
        correctAnswer: 1,
        explanation: r`"Tended to" means it often happened, not that it happened every time, so "always" claims more than the evidence. The direction is the same as in the text (shorter recovery), and both the drug and recovery are what the text is about.`,
      },
    ],
  },
  [r`'What does the text most strongly suggest about X?' How do you use the words after 'about'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text compares the 1850 and 1890 editions of a dictionary. The stem asks: "Based on the text, what does the text most strongly suggest about the 1890 edition?"

Which facts should a student restate first?`,
        options: [
          r`The facts the text gives about the 1890 edition`,
          r`The facts the text gives about the 1850 edition`,
          r`The facts in the first sentence of the text`,
          r`The facts they know about dictionaries in general`,
        ],
        correctAnswer: 0,
        explanation: r`The words after "about" name the subject of the answer, so the facts to restate are the ones about the 1890 edition. Facts about the 1850 edition lead to options that are true of the wrong edition. The first sentence may be about either one, and outside knowledge is not evidence.`,
      },
      {
        question: r`Glacier A has retreated 2 kilometers since 1950. Glacier B, in the next valley, ends in a deep gorge that is shaded for most of the day, and it has retreated only 200 meters.

Based on the text, what does the text most strongly suggest about Glacier B?`,
        options: [
          r`It has retreated about 2 kilometers since 1950.`,
          r`It will outlast Glacier A by many centuries.`,
          r`Its shaded position may have slowed its melting.`,
          r`It is the larger and the colder of the two glaciers.`,
        ],
        correctAnswer: 2,
        explanation: r`The facts about Glacier B are its shaded gorge and its much smaller retreat, and joining them gives a cautious link between shade and slower melting. Two kilometers is true of Glacier A, the wrong subject. The text predicts nothing about centuries ahead and gives no sizes or temperatures.`,
      },
    ],
  },
  [r`A study tested only one group (for example, adults aged 65 to 80). What can it not show?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A reading program raised scores in a trial that enrolled only second graders.

Which claim does the trial support?`,
        options: [
          r`The program can help students in every grade.`,
          r`The program does not help any older students.`,
          r`The program works better than other methods.`,
          r`The program can help second graders read better.`,
        ],
        correctAnswer: 3,
        explanation: r`Only second graders were tested, so the trial supports a claim about second graders and nothing wider. "Every grade" stretches the result to groups that were not tested, and "does not help older students" is just as unsupported in the other direction. No other method was part of the trial.`,
      },
      {
        question: r`A survey finds that 90 percent of respondents favor a proposed bike lane. All of the respondents were recruited at a cycling shop.

What limits what this result can show about the town as a whole?`,
        options: [
          r`The survey asked about only one bike lane.`,
          r`Ninety percent is too high to be believed.`,
          r`Everyone surveyed was likely to be a cyclist.`,
          r`Surveys cannot measure opinions about roads.`,
        ],
        correctAnswer: 2,
        explanation: r`Ask who was studied: people found at a cycling shop, a group likely to favor bike lanes, so the result may not hold for residents who do not cycle. Asking about one lane is not a flaw, a high figure is not wrong in itself, and surveys can measure opinions when the people asked represent the town.`,
      },
    ],
  },
  [r`Two things differ between the groups in a study (a new coach and a new stadium). What follows about the cause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A gym added a swimming pool and lowered its monthly fee in the same month, and its membership then grew.

Which conclusion goes too far?`,
        options: [
          r`Either change might explain the growth.`,
          r`The pool played no part in the growth.`,
          r`The growth cannot be tied to the pool alone.`,
          r`The lower fee may have drawn new members.`,
        ],
        correctAnswer: 1,
        explanation: r`With two changes at once, either could be the cause, so the cautious statements all hold. "Played no part" goes too far: the lower fee being a possible cause does not cancel the pool as one.`,
      },
      {
        question: r`Orchards that used a new netting lost less fruit to birds than orchards without it. The netted orchards were also the only ones beside a busy highway.

What does the second fact do to the finding?`,
        options: [
          r`It proves the netting had no effect on the birds.`,
          r`It shows the netting works best beside highways.`,
          r`It confirms that the netting caused lower losses.`,
          r`It offers another possible cause of lower losses.`,
        ],
        correctAnswer: 3,
        explanation: r`The netted orchards differed from the others in two ways, netting and a nearby highway, and traffic noise could also keep birds away. So the second fact adds a possible cause. It does not prove the netting useless, it does not confirm the netting as the cause, and no orchard had netting without a highway to compare.`,
      },
    ],
  },
  [r`The sentence with the blank says a researcher 'cautions', 'warns' or 'objects'. What kind of answer should you expect?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text ends: "Pollster Elena Rivas objects that the poll, which reached only people with landline telephones, ______"

Before reading the options, what should a student expect the blank to say?`,
        options: [
          r`That the poll proves landline owners are older`,
          r`That the poll's findings are certain to be right`,
          r`That the poll may not reflect people without landlines`,
          r`That polls taken by telephone should be made illegal`,
        ],
        correctAnswer: 2,
        explanation: r`After "objects", expect a limit, and "only" marks it: the poll reached one kind of person, so it may not speak for the rest. A claim about the age of landline owners is a new assertion, "certain to be right" is no objection, and a ban on telephone polls is far bolder than the text.`,
      },
      {
        question: r`A text reads: "The vaccine protected all 60 calves in the trial. Only calves older than six months were enrolled, however. Veterinarian Lin Zhao cautions that ______"

Which words mark the fact that the answer must build on?`,
        options: [
          r`"Only" and "however" in the second sentence`,
          r`"All 60 calves" in the first sentence`,
          r`"Vaccine" and "trial" in the first sentence`,
          r`"Veterinarian Lin Zhao" in the last sentence`,
        ],
        correctAnswer: 0,
        explanation: r`"Only" and "however" flag the limiting fact: no calf under six months was tested, so the caution will be that the result may not hold for younger calves. "All 60 calves" is the result being limited, and the other words name the topic and the speaker, not a limit.`,
      },
    ],
  },
  [r`A text gives a hypothesis, then 'If so, we should see Y', then a result. How do you decide what the result suggests?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A historian proposed that a church bell was cast in Lyon. If so, its metal should match the tin-rich bronze that only Lyon's foundries used. Tests show that the bell's bronze is tin-rich in just that way. The tests ______

Which choice most logically completes the text?`,
        options: [
          r`are consistent with a Lyon origin for the bell.`,
          r`weaken the claim that the bell was cast in Lyon.`,
          r`show that all tin-rich bronze was made in Lyon.`,
          r`reveal that the bell is older than Lyon itself.`,
        ],
        correctAnswer: 0,
        explanation: r`The result matches the expectation, so the hypothesis is supported, and "consistent with" states that at the right strength. "Weaken" gets the comparison backwards. The tests examined one bell, not all tin-rich bronze, and they say nothing about the bell's age.`,
      },
      {
        question: r`A text says: "Linguists think the island's dialect was brought by sailors. If so, its oldest words should concern ships. In fact, its oldest words concern farming."

What should a student decide before reading the options?`,
        options: [
          r`The result matches, so the idea is supported.`,
          r`The result is unclear, so no option can be right.`,
          r`The result proves that farmers brought the dialect.`,
          r`The result does not match, so the idea is weakened.`,
        ],
        correctAnswer: 3,
        explanation: r`Expected: old words about ships. Observed: old words about farming. They do not match, so the sailor hypothesis is weakened. "Proves that farmers brought the dialect" goes beyond the evidence, which shows only what the oldest words concern.`,
      },
    ],
  },
  [r`A result weakens a hypothesis. Which wrong option should you expect to see?`]: {
    kind: 'concept',
    more: [
      {
        question: r`It was assumed that shoppers chose a store's own brand of rice because it was cheaper. If so, raising its price to equal that of the name brand should have cut its sales. After the price was raised, sales held steady. This suggests that shoppers ______

Which choice most logically completes the text?`,
        options: [
          r`chose the store brand mainly for its low price.`,
          r`chose the store brand for reasons besides price.`,
          r`stopped buying rice once the price was raised.`,
          r`believed the name brand had become cheaper.`,
        ],
        correctAnswer: 1,
        explanation: r`Sales should have fallen if price were the reason, and they did not, so something besides price is keeping shoppers. "Mainly for its low price" restates the assumption the result weakened. Sales held steady, so shoppers did not stop buying, and nothing is said about what they believed of the name brand.`,
      },
      {
        question: r`Hypothesis: a night-blooming flower is pollinated by moths. Expectation: covering the flowers at night should stop seeds from forming. Result: the covered flowers formed just as many seeds. One option reads: "the flower depends on moths for pollination."

Why is this option wrong?`,
        options: [
          r`It adds a subject the text never raises.`,
          r`It is weaker than the evidence allows.`,
          r`It repeats the idea the result weakened.`,
          r`It gives the result with no conclusion.`,
        ],
        correctAnswer: 2,
        explanation: r`The covered flowers still set seed, which does not match what the moth hypothesis predicted, so the hypothesis is weakened. The option states that same hypothesis as if it had been confirmed, which is reversed. Moths are the text's own subject, and the option is a conclusion, only the wrong one.`,
      },
    ],
  },
  [r`What are the four wrong-answer families on inference questions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text describes how a new canal changed the price of grain in one market town. An option reads: "Railways were safer for passengers than canal boats were."

Which wrong-answer family does this option belong to?`,
        options: [
          r`The too strong family`,
          r`The reversed family`,
          r`The true but unsupported family`,
          r`The outside the text family`,
        ],
        correctAnswer: 3,
        explanation: r`The text is about a canal and grain prices. Railways and passenger safety are subjects it never discusses, so the option is outside the text. It does not strengthen or reverse anything the text says, because it is not about the text's subject at all.`,
      },
      {
        question: r`A text says only this: "Sea ice in the bay now forms three weeks later in the year than it did in 1980." An option reads: "Warmer ocean currents have delayed the formation of the ice."

Which wrong-answer family does this option belong to?`,
        options: [
          r`Too strong: it turns a limited claim into a sweeping one`,
          r`Reversed: it says the opposite of what the text says`,
          r`True but unsupported: a sensible reason the text never gives`,
          r`Outside the text: a subject the text does not discuss at all`,
        ],
        correctAnswer: 2,
        explanation: r`The option is about the text's subject, the later ice, and it offers a sensible cause, but the text names no cause at all, so it is true but unsupported. It agrees with the direction of the text, so it is not reversed, and it contains no word such as "all" or "proves".`,
      },
    ],
  },
  [r`The sentence with the blank contains 'while not invented', 'though exaggerated' or 'for now'. What does the phrase tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two fossil jaws found in one quarry may belong to the same species, but the skull that would settle the matter has not been found. For now, paleontologist Ken Abe says, the two fossils ______

Which choice most logically completes the text?`,
        options: [
          r`are proven to belong to a single species.`,
          r`cannot be firmly assigned to one species.`,
          r`are certain to be two different species.`,
          r`will never be identified by any scientist.`,
        ],
        correctAnswer: 1,
        explanation: r`"For now" says the question is still open, and the missing skull is why, so the answer must leave it open. "Proven" and "certain" each close the question, in opposite directions. "Will never be identified" turns "for now" into forever.`,
      },
      {
        question: r`The sentence with the blank reads: "The legend of the flood, though exaggerated, ______"

What must the right option do?`,
        options: [
          r`Reject the legend as wholly made up`,
          r`Confirm the legend in all its details`,
          r`Set the legend aside for a new topic`,
          r`Accept the legend in part, with limits`,
        ],
        correctAnswer: 3,
        explanation: r`"Though exaggerated" grants that the legend goes too far and implies that something in it is real, so the blank will accept part of it. Rejecting it entirely ignores what the phrase keeps, confirming every detail ignores "exaggerated", and the sentence is still about the legend.`,
      },
    ],
  },
  [r`In a story excerpt, what is the evidence for an inference?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from an original short story.

Jonah checked the mailbox at noon, at two, and again at four. When the carrier finally came, he took the envelope inside and left it unopened on the stairs until dark.

Based on the text, what does the text most strongly suggest about Jonah?`,
        options: [
          r`He has no interest in the letter that has arrived.`,
          r`He already knows exactly what the letter will say.`,
          r`He is eager for the letter yet uneasy about opening it.`,
          r`He waits for the carrier in order to make a complaint.`,
        ],
        correctAnswer: 2,
        explanation: r`Restate the actions: three trips to the mailbox show eagerness, and leaving the envelope sealed for hours shows reluctance to learn what it says. No interest does not fit the three trips. Nothing shows that he knows the contents, and he says nothing to the carrier.`,
      },
      {
        question: r`A story never says how Elda feels about leaving her village.

Which of these would count as evidence for an inference about her feeling?`,
        options: [
          r`Many people feel sad when they leave their villages.`,
          r`She walks past her packed bag three times without lifting it.`,
          r`The author grew up in a village much like Elda's own.`,
          r`Villages of that period were losing their young people.`,
        ],
        correctAnswer: 1,
        explanation: r`In a story the evidence is what the character does and leaves unsaid, and passing the bag three times without picking it up is an action of Elda's in the text. What many people feel, the author's childhood and the history of villages are all outside the excerpt.`,
      },
    ],
  },
  [r`Which three kinds of additions make a story-inference option wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from an original short story.

Rafi slipped the blue ribbon from the fair into his coat and walked out to the garage, where his father lay under a truck. He stood by the workbench, handed over a wrench when asked, and went back inside with the ribbon still in his pocket.

Based on the text, what does the text most strongly suggest about Rafi?`,
        options: [
          r`He has not yet shown his father the ribbon.`,
          r`He plans to throw the ribbon away tonight.`,
          r`He fears that his father will mock the ribbon.`,
          r`He once lost a ribbon his father gave him.`,
        ],
        correctAnswer: 0,
        explanation: r`The ribbon goes out to the garage in his pocket and comes back in his pocket, so he has not shown it. The other options each add something no line shows: a future plan to throw it away, a motive of fearing mockery, and a past event with another ribbon.`,
      },
      {
        question: r`A story excerpt shows Tess closing her sketchbook each time her sister comes into the room. An option reads: "Tess will enter her drawings in a contest next month."

What does this option add to the text?`,
        options: [
          r`A past quarrel that no line shows`,
          r`A future plan that no line shows`,
          r`An action the text plainly shows`,
          r`A feeling the narrator has named`,
        ],
        correctAnswer: 1,
        explanation: r`Entering a contest next month is something Tess would do later, and the excerpt shows only her closing the sketchbook, so the option adds a future plan. It mentions no quarrel, it is not one of the actions shown, and the narrator names no feeling.`,
      },
    ],
  },
}
