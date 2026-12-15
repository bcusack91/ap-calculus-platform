import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-vocabulary-context-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * All concept cards: 2 more each. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Why should you cover the answer choices before reading the paragraph?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Cover the choices and read this: "There had been no rain for three months. The soil was completely ______; it turned to dust in our hands."

Which word of your own would be a good one to have in mind before you look?`,
        options: [
          r`dry`,
          r`wet`,
          r`rich`,
          r`cold`,
        ],
        correctAnswer: 0,
        explanation: r`No rain for three months and soil that turns to dust both point to "dry." Once you have that word, you can match it to a choice. "Wet" is the opposite, and nothing in the paragraph says the soil is rich or cold.`,
      },
      {
        question: r`Ella covers the choices and reads the whole paragraph. The choices are still covered.

What should she do before she looks at them?`,
        options: [
          r`guess which of the choices is right`,
          r`count the hard words she has seen`,
          r`think of a title for the paragraph`,
          r`decide on her own word for the blank`,
        ],
        correctAnswer: 3,
        explanation: r`Ella covered the choices so that she could work out what the blank needs by herself. Now she should put her own word in the blank, and then look for the choice that matches it. She cannot judge choices she has not seen, and hard words or a title will not fill the blank.`,
      },
    ],
  },
  [r`What should you do if you do not know some of the words in the choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Jada crosses out two choices that she knows are wrong. She does not know what either of the last two words means. A wrong guess costs nothing.

What should she do now?`,
        options: [
          r`go back to a word she crossed out`,
          r`choose one of the two that are left`,
          r`leave the question with no answer`,
          r`spend ten minutes on the two words`,
        ],
        correctAnswer: 1,
        explanation: r`Getting down to two choices is a good result, since a guess now has a one in two chance. The crossed-out words are ones she knows are wrong. Leaving it empty gives her no chance at all, and ten minutes would take time from other questions.`,
      },
      {
        question: r`The old bridge was ______, so the city closed it before anyone got hurt.

The choices are "sturdy," "hazardous," "ornate" and "lucrative." Leo knows only "sturdy," which means strong. What can he do right away?`,
        options: [
          r`Pick "sturdy," since it is a word he knows.`,
          r`Cross out all the words that he does not know.`,
          r`Cross out "sturdy," since strong does not fit.`,
          r`Pick "lucrative," since it sounds important.`,
        ],
        correctAnswer: 2,
        explanation: r`The city closed the bridge so no one would get hurt, so "strong" does not fit and "sturdy" can go. That leaves three choices, and the answer is one of them: "hazardous," which means dangerous. Not knowing a word is no reason to cross it out, and knowing a word or liking how it sounds is no reason to pick it.`,
      },
    ],
  },
  [r`What is a "vocabulary in context" question asking you to do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`My grandmother is very ______. She uses the same foil again and again, cuts out coupons, and never buys what she can borrow.

What meaning does the blank need?`,
        options: [
          r`unkind to other people`,
          r`often late for dinner`,
          r`careful with her money`,
          r`good at telling jokes`,
        ],
        correctAnswer: 2,
        explanation: r`You do not need to know a special word first, because the paragraph gives you the meaning. Saving foil, using coupons and borrowing all show someone who is careful with money. A word such as "thrifty" would fit. Nothing here is about being unkind, being late or telling jokes.`,
      },
      {
        question: r`The directions for the desk were ______. Every step was short and had its own picture, so my little brother put the desk together by himself.

Which word belongs in the blank?`,
        options: [
          r`secret`,
          r`clear`,
          r`clumsy`,
          r`costly`,
        ],
        correctAnswer: 1,
        explanation: r`Short steps, pictures and a little brother who could follow them all show that the directions were easy to understand, so "clear" fits. "Clumsy" directions would have been hard to follow. The paragraph does not say that anything was hidden or cost a lot, so "secret" and "costly" do not fit.`,
      },
    ],
  },
  [r`What are the three steps for a vocab-in-context question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For the sentence "Mr. Lee is ______ with his time; he helps anyone who asks," Sam finds the clue and thinks of "giving." Then he matches it to the choice "generous."

What is the last step?`,
        options: [
          r`Cover the choices and begin the steps again.`,
          r`Look for a harder word that means "giving."`,
          r`Change the sentence so that "generous" fits.`,
          r`Read the sentence with "generous" in the blank.`,
        ],
        correctAnswer: 3,
        explanation: r`After matching a choice, read it back into the sentence to make sure it sounds right and fits the meaning. "Mr. Lee is generous with his time" works. Sam already has a good match, so he does not need to start over or find a harder word, and the sentence itself cannot be changed.`,
      },
      {
        question: r`The streets were ______ at dawn. Not one car went by, and no one was outside.

A student finds the clue in the second sentence and thinks of the word "empty." Which choice is the closest match?`,
        options: [
          r`deserted`,
          r`crowded`,
          r`slippery`,
          r`repaired`,
        ],
        correctAnswer: 0,
        explanation: r`"Deserted" means empty, with no people around, so it matches the student's own word and the clue. "Crowded" is the opposite. Streets can be slippery or repaired, but neither word means empty, and nothing in the sentence about cars and people points to them.`,
      },
    ],
  },
  [r`What is the "plus or minus" shortcut?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Coach Bell's advice was always ______. Years later, her players still thanked her for it.

The blank needs a plus word. Which choice is a plus word that fits?`,
        options: [
          r`helpful`,
          r`harmful`,
          r`useless`,
          r`hurtful`,
        ],
        correctAnswer: 0,
        explanation: r`Players thank a coach for good advice, so the blank needs a positive word, and "helpful" is the only one here. "Harmful," "useless" and "hurtful" are all minus words. Marking the blank with a plus lets you cross them all out.`,
      },
      {
        question: r`In which sentence does the blank need a minus (negative) word?`,
        options: [
          r`We all cheered for the singer's ______ voice.`,
          r`Ana smiled and thanked us for the ______ gift.`,
          r`The ______ view made us stop and smile at it.`,
          r`The ______ smell made us all run out of the room.`,
        ],
        correctAnswer: 3,
        explanation: r`People run out of a room to get away from a bad smell, so that blank needs a negative word such as "awful." Cheering, thanking and smiling show that people were pleased. The blanks about the voice, the gift and the view all need plus words.`,
      },
    ],
  },
  [r`What do the words but, however, although, and yet tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The math test looked very hard. ______, Rosa finished it in ten minutes and got every answer right.

Which word belongs in the blank?`,
        options: [
          r`Therefore`,
          r`However`,
          r`Similarly`,
          r`For example`,
        ],
        correctAnswer: 1,
        explanation: r`A hard test makes you expect a slow, difficult time, but Rosa did it fast and got everything right. That is a turn, so "However" fits. "Therefore" would mean she did well because the test looked hard. "Similarly" and "For example" also keep going in the same direction.`,
      },
      {
        question: r`Although Mr. Grant looks strict, ______.

Which ending fits the word "Although"?`,
        options: [
          r`he hardly ever smiles or tells a joke`,
          r`his classroom has many tough rules`,
          r`his students find him warm and funny`,
          r`he gets angry when students are late`,
        ],
        correctAnswer: 2,
        explanation: r`"Although" warns you that the two halves go in opposite directions. "Looks strict" is one direction, so the ending should be something like "warm and funny." Not smiling, tough rules and getting angry all match "strict," so there would be no turn.`,
      },
    ],
  },
  [r`What do the words because, since, in fact, and for example tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The picnic was called off because the weather was ______.

Which word belongs in the blank?`,
        options: [
          r`lovely`,
          r`sunny`,
          r`stormy`,
          r`pleasant`,
        ],
        correctAnswer: 2,
        explanation: r`"Because" means the second half explains the first. Stormy weather is a good reason to call off a picnic. "Lovely," "sunny" and "pleasant" weather would be reasons to have the picnic, so they would not explain why it was called off.`,
      },
      {
        question: r`Otters are playful animals. For example, ______.

Which ending fits best after "For example"?`,
        options: [
          r`they almost never play with one another`,
          r`they slide down muddy banks over and over`,
          r`they have thick fur that keeps them warm`,
          r`they can be found in rivers and in the sea`,
        ],
        correctAnswer: 1,
        explanation: r`"For example" means the next part should back up what came before. Sliding down banks over and over shows that otters are playful. Almost never playing goes against the first sentence. Thick fur and where otters live may be true, but they do not show play.`,
      },
    ],
  },
  [r`What is the "clue" in a vocab-in-context question, and where is it usually found?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The attic was ______; dust covered every box. We went up there to find a lamp. My aunt had asked us for it.

Which words are the clue for the blank?`,
        options: [
          r`"We went up there"`,
          r`"to find a lamp"`,
          r`"My aunt had asked us"`,
          r`"dust covered every box"`,
        ],
        correctAnswer: 3,
        explanation: r`The clue comes right after the semicolon. Dust on every box tells you what the attic was like, so the blank means something like "dirty." Going up there, looking for a lamp and the aunt's request tell you why they went, not what the attic was like.`,
      },
      {
        question: r`Carlos is very ______. He takes clocks apart to see what is inside, and he asks "why" about everything.

Use the clue in the second sentence. Which word belongs in the blank?`,
        options: [
          r`curious`,
          r`clumsy`,
          r`jealous`,
          r`bashful`,
        ],
        correctAnswer: 0,
        explanation: r`The clue is in the next sentence: he takes things apart to look inside and asks "why" about everything. That is a "curious" person. Nothing shows him dropping things, wanting what others have, or being shy, so "clumsy," "jealous" and "bashful" have no clue behind them.`,
      },
    ],
  },
}
