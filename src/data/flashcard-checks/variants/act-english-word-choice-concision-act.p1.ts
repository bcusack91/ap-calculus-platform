import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-word-choice-concision-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`All four choices say the same thing, some in more words and some in fewer. What is being tested, and which choice wins?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question brackets "moved quickly and rapidly." The other choices are "moved rapidly," "moved in a quick and rapid way" and "moved fast and quickly." What is the question testing?`,
        options: [
          r`Tone: matching the passage's voice`,
          r`Concision: saying the idea once`,
          r`Idiom: the verb's fixed preposition`,
          r`Precision: the exact word for the action`,
        ],
        correctAnswer: 1,
        explanation: r`Every choice means the same thing and reuses the same words in longer and shorter versions, which is the sign of a concision question. No preposition changes, none of the choices is slang or stiff, and no choice names a different action, so idiom, tone and precision are not being tested.`,
      },
      {
        question: r`The ferry leaves the dock [at noon] every Saturday from May to September.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`at 12 noon`, r`at noon, midday,`, r`at the noon hour`],
        correctAnswer: 0,
        explanation: r`"At noon" is grammatical, keeps the full meaning, and is already the shortest way to say it. "12 noon" and "noon, midday" each name the same time twice, and "the noon hour" adds words that say nothing new. When the original is already concise, keep it.`,
      },
    ],
  },
  [r`'returned back', 'first began', 'an annual event each year': what error do these share, and how do you fix it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these phrases is redundant, so that one of its words should be cut?`,
        options: [r`recent history`, r`family history`, r`past history`, r`local history`],
        correctAnswer: 2,
        explanation: r`History is always about the past, so "past" repeats what "history" already says; the fix is "history." "Recent," "family" and "local" each add new information about which history is meant, so none of them is a repeat.`,
      },
      {
        question: r`By morning, the water in the backyard pond had [frozen solid into ice].

Which choice is correct?`,
        options: [r`NO CHANGE`, r`frozen solid`, r`turned to frozen ice`, r`frozen as ice`],
        correctAnswer: 1,
        explanation: r`Water that has frozen has become ice, so "into ice," "frozen ice" and "as ice" repeat what "frozen" already says. "Frozen solid" keeps the one new detail, that the pond froze all the way through, and cuts the repeat.`,
      },
    ],
  },
  [r`'The barn was built in 1902. [More than a century old, the] building still shelters forty cows.' Why is 'The' the best choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The trail is three miles long. Hikers can finish the three-mile trail in about an hour.

Which words in the second sentence can be cut without losing any information?`,
        options: [r`Hikers`, r`finish`, r`about an hour`, r`three-mile`],
        correctAnswer: 3,
        explanation: r`The first sentence already gives the trail's length, so "three-mile" in the second sentence repeats it. "Hikers" is the subject and "finish" is the verb, so cutting either breaks the sentence. "About an hour" is new information that appears nowhere else.`,
      },
      {
        question: r`Kai planted the garden in April. [By July, the] tomato vines had reached the top of the fence.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`In April, the`, r`That April, the`, r`By April, the`],
        correctAnswer: 0,
        explanation: r`The first sentence gives the planting month, but "By July" is new: it tells how long the vines took to grow. Looking back shows nothing is repeated, so the phrase stays. The three April choices restate the first sentence's month and lose the July timing.`,
      },
    ],
  },
  [r`Give the concise form of 'due to the fact that', 'in order to', 'at this point in time', 'has the ability to' and 'the reason is because'.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence says the idea in the fewest words without losing any meaning?`,
        options: [
          r`The new pump can move 200 gallons a minute.`,
          r`The new pump has the ability to move 200 gallons a minute.`,
          r`The new pump is able to move 200 gallons a minute.`,
          r`The new pump has the capability of moving 200 gallons a minute.`,
        ],
        correctAnswer: 0,
        explanation: r`"Can" does the job of "has the ability to" in one word. "Is able to" and "has the capability of moving" are other padded forms of the same verb. All four versions mean the same thing, so the shortest grammatical one wins.`,
      },
      {
        question: r`Which version of the sentence uses "reason" correctly?`,
        options: [
          r`The reason the pool closed is because the heater broke.`,
          r`The reason why the pool closed is because the heater broke.`,
          r`The reason the pool closed is that the heater broke.`,
          r`The reason the pool closed is due to the heater breaking.`,
        ],
        correctAnswer: 2,
        explanation: r`"Reason" already carries the idea of "because," so "the reason ... is" is completed by "that" and a clause. "Is because" says the idea twice, adding "why" makes it worse, and "is due to" repeats the cause idea in different words.`,
      },
    ],
  },
  [r`One choice reads 'DELETE the bracketed portion.' How do you test it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The volunteers planted [forty] oak saplings along the creek.

The writer is considering deleting the bracketed word. Should the writer make this deletion?`,
        options: [
          r`Yes, because the sentence is complete without the number.`,
          r`No, because it tells how many saplings were planted.`,
          r`Yes, because it repeats information given earlier.`,
          r`No, because the sentence would lose its main verb.`,
        ],
        correctAnswer: 1,
        explanation: r`Taking the word out leaves a complete sentence, but the reader loses the number of saplings, so the deletion fails the "nothing is lost" half of the test. No earlier words give the number, so nothing is repeated, and the verb "planted" stays whether or not "forty" is cut.`,
      },
      {
        question: r`The bakery's oven [broke] on Friday, so the shop closed for the weekend.

The writer is considering deleting the bracketed word. Should the writer make this deletion?`,
        options: [
          r`Yes, because "closed" already says what happened.`,
          r`Yes, because the reason is given later in the sentence.`,
          r`No, because it tells the reader which day it happened.`,
          r`No, because the first clause would be left without a verb.`,
        ],
        correctAnswer: 3,
        explanation: r`Without "broke," the first half reads "The bakery's oven on Friday," which has no verb, so the sentence breaks and the deletion fails. "Closed" describes the shop, not the oven, and the sentence gives no other reason for the closing. "On Friday," not "broke," tells the day.`,
      },
    ],
  },
  [r`When is the shortest choice wrong on a concision question, and in what order do you check the choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On a concision question, two choices are grammatical and keep the full meaning. A third, the shortest of all four, leaves the sentence without a verb. Which choice should the student pick?`,
        options: [
          r`The shortest of the four choices`,
          r`The longer of the two that work`,
          r`The one that sounds most formal`,
          r`The shorter of the two that work`,
        ],
        correctAnswer: 3,
        explanation: r`Grammar is checked first, so the verbless choice is out however short it is. Meaning comes second, and both remaining choices keep it, so length decides last: the shorter of the two wins. Sounding formal is not one of the checks.`,
      },
      {
        question: r`On Sundays, the science museum is free [for children under twelve]; everyone else pays eight dollars.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`for children`, r`for minors`, r`for the young`],
        correctAnswer: 0,
        explanation: r`Every other choice is shorter and grammatical, but each drops the age limit the sentence needs: "everyone else pays" only makes sense once the reader knows who counts as free. "Minors" also changes the meaning, since it usually means anyone under eighteen. Meaning is checked before length.`,
      },
    ],
  },
  [r`'The drought had a lasting [affect] on the orchards.' Affect or effect, and what is the quick test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which sentence is "effect" used correctly?`,
        options: [
          r`The medicine began to effect the patient within minutes.`,
          r`The lights had a calming effect on the restless crowd.`,
          r`The loud thunder did not effect the sleeping puppy.`,
          r`How will the rain effect our plans for the picnic?`,
        ],
        correctAnswer: 1,
        explanation: r`"A calming ___" follows "a," so the blank is a noun, and "effect" is the noun meaning a result. In the other three sentences the word follows "to," "did not" or "will" and is used as a verb meaning "to influence," which is "affect."`,
      },
      {
        question: r`In which sentence is "affect" used correctly?`,
        options: [
          r`The heat wave had a strong affect on lettuce prices.`,
          r`The affect of the heat wave was higher lettuce prices.`,
          r`The heat wave will affect the price of lettuce.`,
          r`Shoppers soon felt the affect of the heat wave.`,
        ],
        correctAnswer: 2,
        explanation: r`After "will," the sentence needs a verb meaning "to influence," and that verb is "affect." In the other three sentences the word follows "a" or "the," so it is a noun meaning a result, which is "effect."`,
      },
    ],
  },
  [r`'fewer' or 'less', 'number' or 'amount': how do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence uses "number" and "amount" correctly?`,
        options: [
          r`A large amount of fans waited in a large number of snow.`,
          r`A large number of fans waited in a large number of snow.`,
          r`A large amount of fans waited in a large amount of snow.`,
          r`A large number of fans waited in a large amount of snow.`,
        ],
        correctAnswer: 3,
        explanation: r`Fans can be counted one by one, so they take "number." Snow cannot be counted, so it takes "amount." The other versions use "amount" for the countable fans, "number" for the uncountable snow, or both errors at once.`,
      },
      {
        question: r`This bag holds [less flour] than the green one, so buy two.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`fewer flour`, r`lesser flour`, r`fewer of flour`],
        correctAnswer: 0,
        explanation: r`Flour cannot be counted one grain at a time, so it takes "less," and the original is correct. "Fewer" belongs with things you can count, such as bags or cups. "Lesser" means lower in importance, not a smaller quantity.`,
      },
    ],
  },
  [r`'The river is wider then the creek' and 'They could of won': what is wrong with each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence uses "than" and "then" correctly?`,
        options: [
          r`The crew sanded the floor, and than they stained it darker then before.`,
          r`The crew sanded the floor, and than they stained it darker than before.`,
          r`The crew sanded the floor, and then they stained it darker than before.`,
          r`The crew sanded the floor, and then they stained it darker then before.`,
        ],
        correctAnswer: 2,
        explanation: r`"And then they stained it" tells what came next, so it takes "then." "Darker ___ before" is a comparison, so it takes "than." The other versions swap one or both words.`,
      },
      {
        question: r`Which version of the sentence is correct in standard written English?`,
        options: [
          r`If the bus would of come on time, we would have heard the first song.`,
          r`If the bus had come on time, we would have heard the first song.`,
          r`If the bus had come on time, we would of heard the first song.`,
          r`If the bus had of come on time, we would of heard the first song.`,
        ],
        correctAnswer: 1,
        explanation: r`"Would of" and "had of" are never correct; the helping verb is "have." The if-clause takes "had come," and the result clause takes "would have heard." Each other version keeps at least one "of" where a verb belongs.`,
      },
    ],
  },
  [r`The four choices differ only in a preposition (of, to, on, for). How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence uses the correct preposition after "capable"?`,
        options: [
          r`The new crane is capable to lift a city bus.`,
          r`The new crane is capable for lifting a city bus.`,
          r`The new crane is capable in lifting a city bus.`,
          r`The new crane is capable of lifting a city bus.`,
        ],
        correctAnswer: 3,
        explanation: r`"Capable" always takes "of," followed by an -ing word: capable of lifting. "Capable to lift" borrows the pattern of "able to," and "capable for" and "capable in" use prepositions that never go with this word.`,
      },
      {
        question: r`The night crew is responsible [for locking] every gate at the zoo.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`to lock`, r`of locking`, r`on locking`],
        correctAnswer: 0,
        explanation: r`"Responsible" always takes "for," followed by an -ing word: a crew is responsible for locking the gates. "Responsible to lock" borrows the pattern of "able to," and "of" and "on" are prepositions that never go with this word, so the sentence is correct as written. The word just before the brackets decides.`,
      },
    ],
  },
  [r`'The lighthouse lamp [emits] a beam.' The other choices are 'expels', 'ejects' and 'evicts'. How do you choose among near-synonyms?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The dentist [extracted] the cracked tooth in less than ten minutes.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`evicted`, r`expelled`, r`deported`],
        correctAnswer: 0,
        explanation: r`All four words mean removing something, but a dentist who pulls a tooth extracts it. A landlord evicts a tenant, a school expels a student, and a country deports a person. The original already fits, so there is no reason to swap it for a word that belongs with something else.`,
      },
      {
        question: r`Which choice best completes the sentence?

Within an hour, the firefighters had ______ the blaze in the warehouse.`,
        options: [r`abolished`, r`repealed`, r`dismissed`, r`extinguished`],
        correctAnswer: 3,
        explanation: r`All four words mean putting an end to something, but a fire is extinguished. A government abolishes a practice, a lawmaker repeals a law, and an employer dismisses a worker. Each of those words belongs with a different kind of thing.`,
      },
    ],
  },
  [r`'Over thousands of years, the river [made] a deep canyon.' The choices are 'made', 'carved', 'did' and 'chopped'. Which wins, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Over many centuries, the waves [got] the sea cliff into a smooth stone arch.

Which choice is most precise?`,
        options: [r`NO CHANGE`, r`shaped`, r`sliced`, r`punched`],
        correctAnswer: 1,
        explanation: r`Waves wear rock down slowly over centuries, and "shaped" names that action exactly. "Got" is vague: it says nothing about how the arch formed. "Sliced" and "punched" are specific but wrong: slicing needs a blade and punching is a sudden blow.`,
      },
      {
        question: r`For an hour, the class [talked about] the proposal, with each side presenting evidence and answering the other.

Which choice is most precise?`,
        options: [r`NO CHANGE`, r`mentioned`, r`debated`, r`chatted`],
        correctAnswer: 2,
        explanation: r`Two sides presenting evidence and answering each other is a debate, so "debated" names the exact action. "Talked about" is vague, "mentioned" clashes with a full hour of discussion, and "chatted" suggests a casual conversation, not an argument with evidence.`,
      },
    ],
  },
  [r`'Which choice best maintains the tone of the passage?' What are the two kinds of wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A light, joking first-person story begins: "My cousin Dev treats our cat like royalty, carrying it from room to room like a tiny king."

Which next sentence best maintains the tone of the passage?`,
        options: [
          r`Consequently, the feline now anticipates morning sustenance delivered bedside.`,
          r`The animal therefore demonstrates expectations of elevated provision.`,
          r`Naturally, the spoiled cat now expects its breakfast served in bed.`,
          r`As a result, the cat exhibits a heightened expectation of service.`,
        ],
        correctAnswer: 2,
        explanation: r`The story is relaxed and playful, and "the spoiled cat now expects its breakfast served in bed" keeps that voice. The other three choices are stiff and formal ("morning sustenance," "elevated provision," "heightened expectation of service"). Match the passage; do not upgrade it.`,
      },
      {
        question: r`An article explains bridge engineering in plain, factual sentences. Which phrase would break its tone by being too inflated?`,
        options: [
          r`the bridge's design`,
          r`the bridge's plan`,
          r`the way the bridge was built`,
          r`the span's architectonic essence`,
        ],
        correctAnswer: 3,
        explanation: r`"The span's architectonic essence" uses heavy, showy words for a simple idea, so it is too inflated for a plain article. "The bridge's design," "the bridge's plan" and "the way the bridge was built" are all plain and fit the article's voice.`,
      },
    ],
  },
  [r`'The coach admired how [stubborn] the players were.' Three choices have the right dictionary meaning. How do you pick?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Critics complained that the mayor was [thrifty], cutting the library's budget so deeply that two branches closed.

Which choice best conveys the critics' view?`,
        options: [r`NO CHANGE`, r`stingy`, r`economical`, r`frugal`],
        correctAnswer: 1,
        explanation: r`"Complained" shows the critics disapprove, so the word must criticize. "Stingy" criticizes someone for holding on to money. "Thrifty," "economical" and "frugal" describe the same saving but praise it as sensible, which clashes with the complaint.`,
      },
      {
        question: r`A writer describes a neighbor as "nosy" rather than "curious." What does this word choice show?`,
        options: [
          r`The writer admires the neighbor's interest.`,
          r`The writer is neutral about the neighbor.`,
          r`The writer is afraid of the neighbor.`,
          r`The writer disapproves of the neighbor.`,
        ],
        correctAnswer: 3,
        explanation: r`"Nosy" and "curious" both mean wanting to know things, but "nosy" criticizes it as prying into other people's business. Choosing it over the neutral "curious" shows disapproval, not admiration or neutrality. Nothing in the word suggests fear.`,
      },
    ],
  },
  [r`'Which choice most effectively combines the sentences?' What does the best answer do, and what four wrong-answer types do you check for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A choice combines two sentences as: "Trained as a nurse, the clinic hired Jo to run its night shift." Which wrong-answer type is it?`,
        options: [r`Comma splice`, r`Wordy chain`, r`Dangling opener`, r`Wrong link`],
        correctAnswer: 2,
        explanation: r`"Trained as a nurse" sits beside "the clinic," so the sentence says the clinic was trained as a nurse; that is a dangling opener. It is not a comma splice, since only one full clause follows the comma. It uses no "and ... and" chain and no linking word such as "because."`,
      },
      {
        question: r`The old mill stands beside the river. It now houses a pottery studio.

Which choice most effectively combines the two sentences?`,
        options: [
          r`The old mill beside the river now houses a pottery studio.`,
          r`Because it stands beside the river, the old mill now houses a pottery studio.`,
          r`The old mill stands beside the river, it now houses a pottery studio.`,
          r`The old mill stands beside the river, and it is a mill that now houses a pottery studio.`,
        ],
        correctAnswer: 0,
        explanation: r`Folding "beside the river" in next to "the old mill" says everything once in one correct sentence. "Because" invents a cause the original never states. Two full sentences joined by only a comma make a comma splice, and "and it is a mill that" repeats the subject in a wordy chain.`,
      },
    ],
  },
  [r`The two sentences to be combined state a contrast. What must a correct combination keep?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The prize went to Lena Ortiz. Ortiz is the town's only veterinarian.

Which choice most effectively combines the two sentences?`,
        options: [
          r`The prize went to Lena Ortiz and the town's only veterinarian.`,
          r`The prize went to Lena Ortiz, the town's only veterinarian.`,
          r`The prize went to the town's only veterinarian and to Lena Ortiz.`,
          r`Although the prize went to Lena Ortiz, Ortiz is the town's only veterinarian.`,
        ],
        correctAnswer: 1,
        explanation: r`The comma pair sets "the town's only veterinarian" beside the name, so the reader knows they are one person. Joining the two with "and" turns one winner into two people. "Although" adds a contrast the original sentences never state.`,
      },
      {
        question: r`The forecast called for sun. It rained all afternoon. A writer combines them as "______ the forecast called for sun, it rained all afternoon." Which word best fills the blank?`,
        options: [r`Because`, r`Since`, r`Although`, r`Once`],
        correctAnswer: 2,
        explanation: r`The rain went against the forecast, so the combination needs a contrast word, and "Although" keeps that link. "Because" and "Since" make the sunny forecast the cause of the rain. "Once" makes the forecast the starting point of the rain, which also misstates the relationship.`,
      },
    ],
  },
}
