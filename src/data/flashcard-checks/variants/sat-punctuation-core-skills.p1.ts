import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-punctuation-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is a clause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The words "my older sister" are not a clause yet. Which words could you add to the end to turn them into a clause?`,
        options: [r`plays the drums`, r`and her friend`, r`in the blue house`, r`with curly hair`],
        correctAnswer: 0,
        explanation: r`A clause needs a subject and a verb. "My older sister" is the subject, and "plays" gives it a verb. The other additions only add a person, a place or a detail, so there is still no verb.`,
      },
      {
        question: r`Read this sentence: "When the bell rang, the students packed their bags." How many clauses does it have, and why?`,
        options: [r`One, because it has only one period at the end`, r`One, because only the second part has a verb`, r`Two, because each part has a subject and a verb`, r`Three, because it names three different things`],
        correctAnswer: 2,
        explanation: r`"The bell rang" has a subject and a verb, and "the students packed" has a subject and a verb, so there are two clauses. A period marks the end of a sentence, not the number of clauses. Counting the things named does not work either, because a clause needs a verb.`,
      },
    ],
  },
  [r`What makes a clause independent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`These words are not an independent clause: "although the soup tasted salty." Which word could you remove to make them one?`,
        options: [r`soup`, r`although`, r`tasted`, r`salty`],
        correctAnswer: 1,
        explanation: r`Without "although," the words are "the soup tasted salty," which stands alone. Taking out "soup" removes the subject, and taking out "tasted" removes the verb. Taking out "salty" still leaves "although" at the front, so the thought stays unfinished.`,
      },
      {
        question: r`Read this sentence: "After the rain stopped, we walked to the park." Which part of it is an independent clause?`,
        options: [r`After the rain stopped`, r`walked to the park`, r`After the rain`, r`we walked to the park`],
        correctAnswer: 3,
        explanation: r`"We walked to the park" has a subject and a verb and can stand alone. "After the rain stopped" has both too, but "after" leaves the thought unfinished. "Walked to the park" has lost its subject, and "After the rain" has no verb.`,
      },
    ],
  },
  [r`What is a comma splice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote, "My phone died, I borrowed a charger." What is wrong with this sentence?`,
        options: [r`It joins two complete sentences with only a comma`, r`The first half of the sentence is missing a verb`, r`The comma should come after the word "borrowed"`, r`The second half of the sentence has no subject`],
        correctAnswer: 0,
        explanation: r`"My phone died" and "I borrowed a charger" can each stand alone, so a comma by itself is not enough. The first half does have a verb, "died," and the second half does have a subject, "I." Moving the comma after "borrowed" would split the verb from what was borrowed.`,
      },
      {
        question: r`The sentence "The lake froze, we skated on it" is a comma splice. Which version fixes it?`,
        options: [r`The lake froze we skated on it.`, r`The lake froze, so we skated on it.`, r`The lake, froze we skated on it.`, r`The lake froze so, we skated on it.`],
        correctAnswer: 1,
        explanation: r`A comma plus the joining word "so" correctly connects two complete sentences. Taking the comma out leaves nothing between the sentences. Moving the comma before "froze" splits the subject from its verb, and the comma must come before "so," not after it.`,
      },
    ],
  },
  [r`What are the three ways to join two complete sentences?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read these words: "The movie was long ______ nobody got bored." Three of these choices could correctly fill the blank. Which one could NOT?`,
        options: [r`A period, then a capital "N"`, r`A semicolon with no other word`, r`A comma with no joining word`, r`A comma and the word "but"`],
        correctAnswer: 2,
        explanation: r`Both sides are complete sentences, so a comma with no joining word makes a comma splice. A period, a semicolon, and a comma plus "but" are the three correct ways to join two complete sentences.`,
      },
      {
        question: r`Read this sentence: "The tent was small, ______ we all fit inside." Which word can follow the comma and join the two parts correctly?`,
        options: [r`also`, r`however`, r`therefore`, r`yet`],
        correctAnswer: 3,
        explanation: r`"Yet" is a FANBOYS word, so it can join two complete sentences after a comma. "Also," "however" and "therefore" are not FANBOYS words. Using one of them after only a comma leaves a comma splice.`,
      },
    ],
  },
  [r`What does a semicolon do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "The cake is in the oven; it will be done soon." Which change could replace the semicolon without making an error?`,
        options: [r`Use a comma and leave "it" as it is`, r`Use no mark and leave "it" as it is`, r`Use a period and change "it" to "It"`, r`Use a comma and change "it" to "It"`],
        correctAnswer: 2,
        explanation: r`A semicolon does the same job as a period between two complete sentences, so a period and a capital letter work. A comma alone makes a comma splice, with or without a capital letter. No mark at all makes a run-on.`,
      },
      {
        question: r`The semicolon is wrong in this sentence: "After the long hike; we were ready for a nap." Why is it wrong?`,
        options: [r`The words before it are not a complete sentence`, r`The words after it are not a complete sentence`, r`The words before it are too short for a semicolon`, r`The words after it should be in a list of items`],
        correctAnswer: 0,
        explanation: r`"After the long hike" has no subject and verb, so it cannot stand alone, and a semicolon needs a complete sentence on each side. "We were ready for a nap" is complete, so the second half is fine. Length does not matter, and a list is not needed after a semicolon.`,
      },
    ],
  },
  [r`What must come BEFORE a colon?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote, "My favorite sports are: soccer, tennis and golf." Why is the colon wrong?`,
        options: [r`The words after the colon are not a complete sentence`, r`The words before the colon are not a complete sentence`, r`The words after the colon should be joined by semicolons`, r`The words before the colon should be a list of sports`],
        correctAnswer: 1,
        explanation: r`"My favorite sports are" leaves the reader waiting, so it is not a complete sentence and no colon can follow it. The words after a colon do not need to be a sentence, because a list is allowed there. Simple lists like this one use commas, not semicolons.`,
      },
      {
        question: r`Read these words: "______: the power was out." Which choice could correctly go in front of the colon?`,
        options: [r`When we got to the house`, r`The reason for the dark was`, r`We quickly found the problem`, r`Because of the big storm`],
        correctAnswer: 2,
        explanation: r`"We quickly found the problem" is a complete sentence, so a colon can follow it and introduce the explanation. "When we got to the house" and "Because of the big storm" cannot stand alone. "The reason for the dark was" stops before finishing its thought.`,
      },
    ],
  },
  [r`Where does the comma go when a sentence starts with an opening phrase?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these sentences has its comma in the right place?`,
        options: [r`At the end, of the school year our class had a picnic.`, r`At the end of the school, year our class had a picnic.`, r`At the end of the school year our class, had a picnic.`, r`At the end of the school year, our class had a picnic.`],
        correctAnswer: 3,
        explanation: r`The opening phrase is "At the end of the school year," so the comma goes right after "year." Commas after "end" or "school" cut that phrase apart. A comma after "class" splits the subject from its verb, "had."`,
      },
      {
        question: r`This sentence needs a comma: "Covered in mud from the game the players headed home." The comma goes right before the main sentence starts. Which words start the main sentence?`,
        options: [r`the players`, r`from the game`, r`headed home`, r`in mud from`],
        correctAnswer: 0,
        explanation: r`The main sentence is "the players headed home," so the comma goes right before "the players." The words "in mud from" and "from the game" are still part of the opening phrase. "Headed home" is the verb part, and its subject comes before it.`,
      },
    ],
  },
  [r`How do you punctuate extra information dropped into the middle of a sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "Pine Park, which opened last spring ______ has two playgrounds." Which mark belongs in the blank?`,
        options: [r`A dash`, r`A comma`, r`A semicolon`, r`No mark`],
        correctAnswer: 1,
        explanation: r`"Which opened last spring" is extra information, and a comma opens it, so a comma must close it. A dash or a semicolon would not match the first mark. Leaving the blank empty never closes the extra part.`,
      },
      {
        question: r`Read this sentence: "Our bus driver, who loves country music, sings every morning." If you take out the extra information, which sentence is left?`,
        options: [r`Who loves country music sings every morning.`, r`Our bus driver loves country music.`, r`Our bus driver loves every morning.`, r`Our bus driver sings every morning.`],
        correctAnswer: 3,
        explanation: r`The two commas mark off "who loves country music," so removing it leaves "Our bus driver sings every morning." That still works as a sentence, which shows the commas are in the right places. The other versions keep some of the extra words or lose the main verb, "sings."`,
      },
    ],
  },
}
