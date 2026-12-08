import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-words-in-context-blanks`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are the four steps for a 'Which choice completes the text' question with a blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Kofi predicted "brief" for a blank, uncovered the options and found that "concise" is the closest match. What is the last step of the method?`,
        options: [r`Search the text for a clue to each option`, r`Reread the sentence with "concise" in place`, r`Switch to the option that sounds most formal`, r`Replace "concise" with a word of his own`],
        correctAnswer: 1,
        explanation: r`The method ends by rereading the sentence with the chosen word in place to confirm that it fits. Searching for a clue to each option reverses the method, since the clue comes first. Choosing by how formal a word sounds, or going back to his own word, ignores the match he has already made.`,
      },
      {
        question: r`The café's menu is ______: it lists only soup, bread and tea. Before looking at the options, a student predicts "small". Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`varied`, r`costly`, r`popular`, r`limited`],
        correctAnswer: 3,
        explanation: r`The clue after the colon is a menu of only three items, so the prediction "small" matches "limited". "Varied" is the reverse of a three-item menu. Nothing in the text is about price or about how many customers come, so "costly" and "popular" are not supported.`,
      },
    ],
  },
  [r`An option matches the topic of the text, but no words in the text say it (for example, 'obsolete' for an old lighthouse that the text never says was replaced). Keep it or cut it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "The glacier is ______: it has lost a third of its length since 1950." A student likes "frigid" because glaciers are cold. What is wrong with "frigid"?`,
        options: [r`It suits the topic, but no clue in the text says it`, r`It says the reverse of what the clue describes`, r`It goes further than the clue in the text allows`, r`It cannot be used to describe a thing like ice`],
        correctAnswer: 0,
        explanation: r`The clue is the loss of a third of the glacier's length, which points to a word like "shrinking". "Frigid" is true of glaciers in general, but the text says nothing about temperature, so it is not supported. It is not the reverse of the clue, it is not a stronger version of it, and it can describe ice perfectly well.`,
      },
      {
        question: r`Marine biologist Tala Reyes describes the octopus she studies as ______: it has opened jars, unlatched its tank at night and learned to tell two of its keepers apart. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`aquatic`, r`venomous`, r`ingenious`, r`solitary`],
        correctAnswer: 2,
        explanation: r`Everything after the colon shows the octopus solving problems, so the blank means clever: "ingenious". "Aquatic", "venomous" and "solitary" are all things a reader might know about octopuses, but none is mentioned in the text. An option that fits the topic and not the clue is not supported.`,
      },
    ],
  },
  [r`A blank is followed by a colon, a dash, 'that is' or 'in other words'. Where is the clue?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Critics called the senator's speech ______; in other words, it took forty minutes to say what could have been said in five. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`heartfelt`, r`divisive`, r`improvised`, r`long-winded`],
        correctAnswer: 3,
        explanation: r`"In other words" restates the blank: far more time than the content needed, which is "long-winded". The restatement says nothing about sincere feeling, about splitting the audience or about speaking without notes, so the other three options have no clue behind them.`,
      },
      {
        question: r`The new alloy is ______, that is, it can be bent double and hammered flat without cracking, though it was first developed for jewelry. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`ornamental`, r`malleable`, r`brittle`, r`lustrous`],
        correctAnswer: 1,
        explanation: r`"That is" introduces a definition: the metal can be bent and hammered without cracking, which is what "malleable" means. "Brittle" is the reverse. "Ornamental" and "lustrous" come from the mention of jewelry, which is a side detail and not the definition of the blank.`,
      },
    ],
  },
  [r`A blank is followed by 'such as', 'for example' or 'including' and a list. How do you predict the word?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The festival features ______ instruments, including the theremin, the glass harmonica and the hurdy-gurdy, which few people in the audience have ever seen played. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`electronic`, r`stringed`, r`uncommon`, r`deafening`],
        correctAnswer: 2,
        explanation: r`The three examples share the quality named at the end: few people have seen them played, so they are "uncommon". "Electronic" is true only of the theremin and "stringed" only of the hurdy-gurdy, and a word must cover the whole list. Nothing is said about loudness.`,
      },
      {
        question: r`The chef builds her dishes around ______ ingredients, such as lemon, vinegar and green apple. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`tart`, r`rich`, r`rare`, r`mild`],
        correctAnswer: 0,
        explanation: r`Lemon, vinegar and green apple are all sharp and sour, so the blank is "tart". "Mild" is the reverse of what the three share, and "rich" describes heavy foods such as butter and cream. All three are ordinary kitchen items, so "rare" is contradicted.`,
      },
    ],
  },
  [r`Which words tell you the blank means the OPPOSITE of the clue?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Unlike her brother, who is ______ at parties, Dara talks to every guest and is usually the last to leave. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`withdrawn`, r`gregarious`, r`celebrated`, r`impatient`],
        correctAnswer: 0,
        explanation: r`"Unlike" makes the brother the opposite of Dara, who talks to everyone and stays late, so he keeps to himself: "withdrawn". "Gregarious" describes Dara and ignores the contrast word. Nothing in the text is about fame or about patience.`,
      },
      {
        question: r`In the sentence "The soil here looks rich, but farmers have found it ______", what does "but" tell you about the blank?`,
        options: [r`It agrees with "rich", so predict "fertile"`, r`It gives a cause of "rich", so predict "watered"`, r`It gives an example of "rich", so predict "dark"`, r`It goes against "rich", so predict "poor"`],
        correctAnswer: 3,
        explanation: r`"But" is a contrast word, so the blank is the opposite of the clue "rich", and "poor" is a good prediction. Predicting "fertile" treats "but" as if it were "and". "But" does not introduce a cause or an example, so "watered" and "dark" have nothing behind them.`,
      },
    ],
  },
  [r`'The new data served to ______ the theory rather than to overturn it.' What does 'rather than' tell you about the blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The editor did not so much rewrite the chapter as ______ it: she cut a few repeated phrases and fixed the punctuation, leaving every argument where it stood. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`overhaul`, r`polish`, r`abandon`, r`praise`],
        correctAnswer: 1,
        explanation: r`"Not so much rewrite as" rules out a large change and asks for a milder action. Cutting repeats and fixing punctuation is to "polish" the chapter. "Overhaul" is as strong as "rewrite", which the sentence rejects. She kept working on the chapter, so she did not abandon it, and editing is not praise.`,
      },
      {
        question: r`A text says: "The drought served to ______ the harvest rather than to destroy it." Before reading on, what can you already say about the blank?`,
        options: [r`It is a stronger action than "destroy"`, r`It means the same thing as "destroy"`, r`It is a milder action than "destroy"`, r`It names what brought on the drought`],
        correctAnswer: 2,
        explanation: r`"Rather than" rules out the stronger word, so the blank must be something short of destruction, such as "reduce" or "delay". A word equal to or stronger than "destroy" is exactly what the sentence rejects. The blank is an action done to the harvest, not a cause of the drought.`,
      },
    ],
  },
  [r`Which words tie a blank to a cause or a result, and what do you ask yourself?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The orchestra's lead violinist was ______ in rehearsal; as a result, the conductor never once had to stop and correct her. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`careless`, r`nervous`, r`absent`, r`flawless`],
        correctAnswer: 3,
        explanation: r`"As a result" gives the effect: no corrections were needed. The natural cause is playing without mistakes, so the violinist was "flawless". Careless or nervous playing would lead to more corrections, not fewer, and a player who was absent could not be said to need no correcting in rehearsal.`,
      },
      {
        question: r`The road crew spread salt before the storm, so the highway stayed ______ even as the temperature dropped well below freezing. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`passable`, r`slippery`, r`deserted`, r`crowded`],
        correctAnswer: 0,
        explanation: r`"So" links the salt to its result. Salt keeps ice from forming, and "even as the temperature dropped" shows the road stayed usable: "passable". "Slippery" is the reverse of what salting achieves. The text has no clue about how many cars were on the road.`,
      },
    ],
  },
  [r`'The effect was anything but ______.' The evidence shows the effect was good. What must the blank mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The witness's memory of the night was hardly ______: she could not recall the color of the car, the hour, or which way it had turned. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`vague`, r`painful`, r`precise`, r`recent`],
        correctAnswer: 2,
        explanation: r`The clue is a memory missing every detail. "Hardly" flips the blank, so the blank must be the opposite of fuzzy: "hardly precise". "Vague" matches the evidence directly, but "hardly vague" would mean her memory was sharp. The text has no clue about pain or about how long ago the night was.`,
      },
      {
        question: r`Without ______, the two teams accepted the new rules: no one raised an objection, and the meeting was over in ten minutes. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`consent`, r`dispute`, r`notice`, r`reason`],
        correctAnswer: 1,
        explanation: r`The clue after the colon is that no one objected. "Without" flips the blank, so the blank is what was missing: argument, or "dispute". "Without consent" would mean the teams did not agree, which is the reverse. Nothing in the text is about advance warning or about the teams' reasons.`,
      },
    ],
  },
  [r`What do 'not uncommon' and 'no one doubted' mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`No one on the jury failed to notice the gap in the witness's story. The flaw was ______ to all twelve. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`invisible`, r`apparent`, r`unfamiliar`, r`irrelevant`],
        correctAnswer: 1,
        explanation: r`"No one" and "failed to" cancel: every juror noticed the gap. A flaw that everyone sees is "apparent". "Invisible" comes from reading only one of the negatives. The text does not say the flaw was new to the jurors or that it did not matter.`,
      },
      {
        question: r`A reviewer writes that a new novel is "not without humor". What does the reviewer mean?`,
        options: [r`The novel has no humor in it`, r`The novel is nothing but humor`, r`The novel has some humor in it`, r`The novel needs far less humor`],
        correctAnswer: 2,
        explanation: r`"Not" and "without" cancel, so the novel is with humor: it has some. Reading only "without" gives a novel with no humor, the reverse. Two cancelled negatives make a modest positive, not "nothing but humor", and the phrase makes no complaint about the amount.`,
      },
    ],
  },
  [r`Two options mean nearly the same thing, but one is positive and one is negative (thrifty, stingy). How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Tenants have complained for years that the landlord is ______: he replaces nothing until it breaks and has cut the heating budget every winter. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`frugal`, r`prudent`, r`lavish`, r`miserly`],
        correctAnswer: 3,
        explanation: r`The tenants "have complained", so the word for his care with money must be negative: "miserly". "Frugal" and "prudent" describe the same habit with approval, which is the wrong attitude for a complaint. "Lavish" is the reverse of a landlord who cuts the heating budget.`,
      },
      {
        question: r`The young surgeon's colleagues resented him. In their view he was ______, sure of his own judgment and unwilling to hear anyone else's. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`arrogant`, r`assured`, r`hesitant`, r`decisive`],
        correctAnswer: 0,
        explanation: r`The colleagues "resented" him, and the blank reports their view of his sureness, so the negative word is needed: "arrogant". "Assured" and "decisive" present the same sureness as a strength, which resentful colleagues would not do. "Hesitant" is the reverse of someone sure of his own judgment.`,
      },
    ],
  },
  [r`Strength check: the trial was small and the data 'do not establish' the claim. Do the data suggest it, show it or prove it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new filter removed about 60 percent of the lead from the town's water. It ______ the contamination, but the water still fails the safety standard. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`eliminated`, r`increased`, r`reduced`, r`concealed`],
        correctAnswer: 2,
        explanation: r`Sixty percent is a large cut but not all of it, and the water "still fails", so the filter "reduced" the contamination. "Eliminated" is too strong, because lead remains. "Increased" is the reverse, and nothing suggests the lead was hidden instead of removed.`,
      },
      {
        question: r`In forty years of weekly counts, biologists have recorded the owl in the park just three times. Sightings of it there are ______. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`absent`, r`routine`, r`rising`, r`scarce`],
        correctAnswer: 3,
        explanation: r`Three sightings in forty years is very few but not none, so sightings are "scarce". "Absent" is too strong, because the owl has been seen. "Routine" is the reverse, and the text gives one total, not a trend, so "rising" is not supported.`,
      },
    ],
  },
  [r`Fit check: why can data not 'presume' anything or be 'reluctant'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new bridge is ______ carrying trucks twice as heavy as any that the old one could bear. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`capable of`, r`able to`, r`designed to`, r`equipped to`],
        correctAnswer: 0,
        explanation: r`All four phrases say the bridge can do the job, so the words after the blank decide. Only "capable of" connects to "carrying". "Able to", "designed to" and "equipped to" each need "carry", so they do not fit the sentence as written.`,
      },
      {
        question: r`For the sentence "The census figures ______ that the town is shrinking", a student is considering "suspect". Why does "suspect" fail?`,
        options: [r`It is too strong for a set of figures`, r`Figures cannot suspect; only people can`, r`It reverses what the figures point to`, r`It has too negative a tone for a census`],
        correctAnswer: 1,
        explanation: r`To suspect is to hold a belief, which takes a mind. Figures can show, indicate or suggest, but they cannot suspect, so the word fails the fit check with its subject. "Suspect" is a weak word, not a strong one, it points the same way as the shrinking town, and its tone is not the problem.`,
      },
    ],
  },
  [r`One or two of the options are words you do not know. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The instructions were ______: every step was numbered, and no one in the class needed to ask a question. A student knows only one of the options well. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`abstruse`, r`convoluted`, r`perfunctory`, r`clear`],
        correctAnswer: 3,
        explanation: r`The clue is instructions that nobody had trouble following. The known word "clear" fits that exactly, so it is the answer, however plain it looks. The three longer words should not be chosen for sounding impressive: "abstruse" and "convoluted" both mean hard to follow, and "perfunctory" means done with little care.`,
      },
      {
        question: r`On a blank question, Sam knows three of the options and is sure that none of them fits the clue. The fourth, "laconic", is a word he has never seen. What should he do?`,
        options: [r`Pick the known word that sounds the most formal`, r`Choose "laconic", since the known words all fail`, r`Skip "laconic", since he cannot say what it means`, r`Hunt for a second clue that fits a known word`],
        correctAnswer: 1,
        explanation: r`If every known word fails the clue, the unknown word is the answer, so Sam should choose "laconic". Rejecting a word only because it is unfamiliar is the mistake the method warns against. Picking by sound ignores the clue, and looking for a different clue means bending the text to fit a wrong option.`,
      },
    ],
  },
}
