import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-punctuation-marks-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`"Although the trail was steep; the view was worth it." What test shows the semicolon is wrong?`]: {
    question: r`Which version of the sentence about the rain delay is correct?`,
    options: [
      r`Once the rain stopped; the players returned to the field.`,
      r`Once the rain stopped, the players returned to the field.`,
      r`Once the rain stopped. The players returned to the field.`,
      r`Once the rain stopped: the players returned to the field.`,
    ],
    correctAnswer: 1,
    explanation: r`Swap the mark for a period: "Once the rain stopped" cannot stand alone, so the semicolon fails the test. The period fails the same way and leaves a fragment, and a colon also needs a complete sentence before it. A comma links the opening clause to the main sentence.`,
  },
  [r`"However" or "therefore" sits in the bracketed part. How do you choose between "X; however," and "X, however,"?`]: {
    question: r`Which version of the sentence about the icy road is correct?`,
    options: [
      r`The road was icy, therefore, the bus ran late.`,
      r`The road was icy; therefore the bus, ran late.`,
      r`The road was icy therefore, the bus ran late.`,
      r`The road was icy; therefore, the bus ran late.`,
    ],
    correctAnswer: 3,
    explanation: r`Cover "therefore" and two complete sentences remain: "The road was icy" and "the bus ran late." So the word takes a semicolon before it and a comma after. Commas on both sides make a comma splice, leaving out the mark before "therefore" runs the sentences together, and a comma between "bus" and "ran" splits a subject from its verb.`,
  },
  [r`"The kit holds: a wrench, a file, and a level." What test shows the colon is wrong?`]: {
    question: r`Which sentence uses a colon correctly?`,
    options: [
      r`The coach gave the whole team one rule: arrive early.`,
      r`The one rule the coach gave the team was: arrive early.`,
      r`The coach told the team that the rule was: arrive early.`,
      r`For the team, the coach's one firm rule: arrive early.`,
    ],
    correctAnswer: 0,
    explanation: r`Put a period where the colon is. "The coach gave the whole team one rule." stands alone, so the colon works. The two versions ending in "was" stop on a verb and are unfinished, and "For the team, the coach's one firm rule" has no verb at all, so none of them can come before a colon.`,
  },
  [r`"The winners are: Ana and Raj" and "herbs, including: basil and mint." After which words can a colon never come?`]: {
    question: r`Over the summer the band toured [through: Ohio,] Iowa, and Kansas.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`through; Ohio,`, r`through, Ohio,`, r`through Ohio,`],
    correctAnswer: 3,
    explanation: r`"Through" is a preposition, and it leads straight into the places that complete it, so no mark goes after it. A colon needs a complete sentence before it, and "Over the summer the band toured through" is unfinished. A semicolon fails the same test, and a comma cuts the preposition off from its objects.`,
  },
  [r`A complete sentence comes before the mark and a list with no verb comes after it. Semicolon or colon?`]: {
    question: r`In which sentence is the semicolon correct?`,
    options: [
      r`The museum has two wings; an east wing and a west wing.`,
      r`The museum has two wings; closed on Mondays in winter.`,
      r`The museum has two wings; one is closed for repairs.`,
      r`The museum has two wings; including one for sculpture.`,
    ],
    correctAnswer: 2,
    explanation: r`A semicolon needs a complete sentence on both sides, and only "one is closed for repairs" can stand alone. "An east wing and a west wing" is a list with no verb, so it calls for a colon, not a semicolon. "Closed on Mondays in winter" and "including one for sculpture" are phrases that cannot stand alone either.`,
  },
  [r`"Both sister's recipe's won ribbons." How do you decide which noun gets an apostrophe?`]: {
    question: r`Three of [Danas painting's] hang in the lobby of the town library.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`Dana's paintings`, r`Danas' paintings`, r`Dana's painting's`],
    correctAnswer: 1,
    explanation: r`Test each noun on its own. The paintings belong to Dana, one owner, so the name takes 's. The paintings own nothing (the next word is the verb "hang"), so "paintings" is a plain plural. "Danas'" makes the owner plural, and "painting's" puts an apostrophe on a noun that owns nothing.`,
  },
  [r`The maps belong to several pilots, and the coats belong to several children. How is each owner written?`]: {
    question: r`Which version of the sentence about the players' meeting is correct?`,
    options: [
      r`The players' meeting ended after all twelve of them spoke.`,
      r`The player's meeting ended after all twelve of them spoke.`,
      r`The players's meeting ended after all twelve of them spoke.`,
      r`The players meeting' ended after all twelve of them spoke.`,
    ],
    correctAnswer: 0,
    explanation: r`"All twelve of them" shows that several players own the meeting. Write the plural "players" first, then add only an apostrophe, since it ends in s. "Player's" gives the meeting to one player, "players's" adds an s that a plural ending in s does not take, and an apostrophe on "meeting" marks a noun that owns nothing.`,
  },
  [r`The choices are "farmer's," "farmers" and "farmers'." Where do you look to tell how many owners there are?`]: {
    question: r`Each [players'] locker has a name tag taped to its door.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`players`, r`player's`, r`players's`],
    correctAnswer: 2,
    explanation: r`"Each" means one owner at a time, so the singular owner takes 's: "player's locker." "Players'" treats the owner as plural, "players" shows no ownership at all, and "players's" is not a correct form.`,
  },
  [r`"The owl turned it's head." How do you choose between "its" and "it's"?`]: {
    question: r`Which version of the sentence about the company's move is correct?`,
    options: [
      r`The company moved its offices because it's lease ran out.`,
      r`The company moved it's offices because its lease ran out.`,
      r`The company moved its' offices because its lease ran out.`,
      r`The company moved its offices because its lease ran out.`,
    ],
    correctAnswer: 3,
    explanation: r`Expand each "it's" to "it is": "moved it is offices" and "because it is lease" make no sense, so both spots need the ownership form "its." The offices and the lease both belong to the company. "Its'" is never a word.`,
  },
  [r`"The guide, who's led this climb forty times, went first." Is "who's" correct?`]: {
    question: r`The baker, [whose] made bread on this street for thirty years, retired in June.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`who's`, r`which`, r`whom`],
    correctAnswer: 1,
    explanation: r`Expand the contraction: "who has made bread on this street for thirty years" makes sense, so "who's" is correct. "Whose" shows ownership and must be followed by the thing owned, but the next word is the verb "made." "Which" does not refer to a person, and "whom" cannot be the subject of "made."`,
  },
  [r`"The geese return in March, and their usually gone by the first frost." Which of there, their and they're fits?`]: {
    question: r`Which version of the sentence about the swallows is correct?`,
    options: [
      r`The swallows build their nests under the bridge, and they're back each May.`,
      r`The swallows build there nests under the bridge, and their back each May.`,
      r`The swallows build they're nests under the bridge, and there back each May.`,
      r`The swallows build their nests under the bridge, and their back each May.`,
    ],
    correctAnswer: 0,
    explanation: r`The nests belong to the swallows, so the first spot takes the ownership form "their." The second spot needs a subject and a verb: "they are back each May" makes sense, so it takes "they're." "There" names a place, and "they're nests" would read "they are nests."`,
  },
  [r`Extra information in the middle of a sentence opens with a dash and closes with a comma. What rule is broken?`]: {
    question: r`Which version of the sentence about the ferry is correct?`,
    options: [
      r`The ferry — the last one of the day, left at nine.`,
      r`The ferry (the last one of the day — left at nine.`,
      r`The ferry, the last one of the day — left at nine.`,
      r`The ferry (the last one of the day) left at nine.`,
    ],
    correctAnswer: 3,
    explanation: r`Extra information is fenced off by two matching marks, and only the version with two parentheses matches. Lifting out "the last one of the day" leaves "The ferry left at nine," a complete sentence. Each other version opens with one mark and closes with a different one.`,
  },
  [r`"The crew had one goal — reaching camp before dark." Why is a single dash correct here?`]: {
    question: r`Which version of the sentence about the dry garden is correct?`,
    options: [
      r`The garden needed only one thing — a week of steady rain.`,
      r`The garden needed — only one thing, a week of steady rain.`,
      r`The garden — needed only one thing, a week of steady rain.`,
      r`The garden needed only — one thing, a week of steady rain.`,
    ],
    correctAnswer: 0,
    explanation: r`A single dash near the end works like a colon: the words before it must be a complete sentence, and what follows explains it. "The garden needed only one thing" stands alone, and "a week of steady rain" names that thing. In the other versions the dash cuts off an unfinished thought, splitting a verb from its object, a subject from its verb, or "only" from the words it limits.`,
  },
  [r`"The bridge near the old mill — still carries trains." What is wrong with the dash?`]: {
    question: r`Which version of the sentence about the students is correct?`,
    options: [
      r`The students who finished early — went outside to read.`,
      r`The students who finished early went outside to read.`,
      r`The students — who finished early went outside to read.`,
      r`The students, who finished early — went outside to read.`,
    ],
    correctAnswer: 1,
    explanation: r`"Who finished early" tells which students are meant, so the whole subject is "The students who finished early," and its verb is "went." No mark belongs between them. A lone dash splits the subject from the verb, a dash after "students" opens something that never closes, and a comma paired with a dash is a mismatch.`,
  },
  [r`"The children asked where the river went?" Should it end with a question mark or a period?`]: {
    question: r`Which version of the sentence about the coach is correct?`,
    options: [
      r`The coach wondered how the team had lost by ten points?`,
      r`The coach wondered how had the team lost by ten points.`,
      r`The coach wondered how the team had lost by ten points.`,
      r`The coach wondered, how the team had lost by ten points?`,
    ],
    correctAnswer: 2,
    explanation: r`The sentence only reports what the coach wondered, so it is a statement and ends with a period. In "how the team had lost," the subject comes before the verb, which is statement word order. A question mark belongs only to a direct question, and "how had the team lost" puts question word order inside a statement.`,
  },
  [r`"The gates open at nine", the guard said. What is wrong?`]: {
    question: r`Which version of the sentence about the ranger is correct?`,
    options: [
      r`"Bring a jacket", the ranger warned the hikers.`,
      r`"Bring a jacket, the ranger warned the hikers.`,
      r`"Bring a jacket," the ranger warned the hikers.`,
      r`Bring a jacket," the ranger warned the hikers.`,
    ],
    correctAnswer: 2,
    explanation: r`A comma that ends a quotation goes inside the closing quotation mark, so "Bring a jacket," is correct. Putting the comma outside the mark breaks that rule. The other two versions each drop one quotation mark, and quotation marks come in pairs.`,
  },
}
