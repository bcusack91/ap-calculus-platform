import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-verbs-modifiers-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Every choice is a form of the same verb (walks, walked, has walked, will walk). How do you choose?`]: {
    question: r`The power failed just after dinner. Grandpa found a flashlight in the drawer, and the family [gathers] around the kitchen table to play cards.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`gathered`, r`had gathered`, r`will gather`],
    correctAnswer: 1,
    explanation: r`The nearby verbs "failed" and "found" are simple past, and no time clue says the time changes, so the family "gathered." "Gathers" is fine on its own but shifts to the present in a past story. "Had gathered" would put the gathering before the power failed, and "will gather" jumps to the future.`,
  },
  [r`'The mill closed in 1970, but the building still stands today.' Why is the change from past to present correct?`]: {
    question: r`Which sentence shifts tense correctly?`,
    options: [
      r`The school opened in 1962 and still serves the town today.`,
      r`The school opens in 1962 and still serves the town today.`,
      r`The school opened in 1962 and still served the town today.`,
      r`The school opens in 1962 and still served the town today.`,
    ],
    correctAnswer: 0,
    explanation: r`"In 1962" marks a finished past time, so the opening takes the past "opened," and "still ... today" marks the present, so the serving takes "serves." The version with "served" ignores the clue "still ... today," and the versions with "opens" put a 1962 event in the present.`,
  },
  [r`'By the time the bus arrived, the rain ___ stopped.' Which helping verb fills the blank, and why?`]: {
    question: r`Which sentence correctly shows that one past action happened before another?`,
    options: [
      r`Before the ferry had docked, the fog lifts from the bay.`,
      r`Before the ferry docked, the fog has lifted from the bay.`,
      r`Before the ferry docks, the fog had lifted from the bay.`,
      r`Before the ferry docked, the fog had lifted from the bay.`,
    ],
    correctAnswer: 3,
    explanation: r`The fog lifted first and the ferry docked later, both in the past, so the earlier action takes "had lifted" and the later one the simple past "docked." The version with "has lifted" ties the fog to the present. The other two mix a present verb ("lifts" or "docks") into a past scene and, in one of them, put "had" on the later action.`,
  },
  [r`'Rafael has lived here since 2019' but 'Rafael moved here in 2019.' What decides between has and the simple past?`]: {
    question: r`A town finished its new library in 2015. Which sentence uses the correct verb tense?`,
    options: [
      r`The town has built a new library in 2015.`,
      r`The town builds a new library in 2015.`,
      r`The town built a new library in 2015.`,
      r`The town will build a new library in 2015.`,
    ],
    correctAnswer: 2,
    explanation: r`"In 2015" is a finished time, so it takes the simple past "built." "Has built" is for a period that reaches the present (with "since" or "for"), so it cannot sit with a past date. "Builds" and "will build" put a 2015 event in the present or the future.`,
  },
  [r`'The crew had went home' and 'They begun late.' What verb-form rule does each break?`]: {
    question: r`The choir [had sang] the anthem twice before the game started.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`has sung`, r`had sung`, r`sung`],
    correctAnswer: 2,
    explanation: r`After the helping verb "had," the verb takes its past participle, "sung," and "had" fits because the singing came before the game "started." "Had sang" puts the simple past after a helping verb. "Has sung" ties a finished past action to the present, and "sung" alone is a participle standing as the verb.`,
  },
  [r`'If they had checked the forecast, they would of chose a different trail.' What are the two errors?`]: {
    question: r`Which sentence uses the helping verb and the verb form correctly?`,
    options: [
      r`With more time, the crew could have finished the roof.`,
      r`With more time, the crew could of finished the roof.`,
      r`With more time, the crew could have finish the roof.`,
      r`With more time, the crew could of finish the roof.`,
    ],
    correctAnswer: 0,
    explanation: r`The helping verb is "could have," and after "have" the verb takes its past participle, "finished." Both versions with "could of" write the sound of "could've" instead of the word "have." "Could have finish" fixes the helping verb but leaves the base form where the participle belongs.`,
  },
  [r`A sentence opens 'Hoping to win the scholarship,'. What must come right after the comma?`]: {
    question: r`Which sentence attaches its opening phrase to the right person?`,
    options: [
      r`Searching for the keys, the phone in Ana's bag rang.`,
      r`Searching for the keys, Ana's phone began to ring.`,
      r`Searching for the keys, a ringing phone startled Ana.`,
      r`Searching for the keys, Ana heard the phone ring.`,
    ],
    correctAnswer: 3,
    explanation: r`Ana is the one searching, so "Ana" must be the first noun after the comma. "The phone in Ana's bag" and "a ringing phone" make the phone do the searching. "Ana's phone" is the possessive trap: the noun is the phone, not Ana.`,
  },
  [r`'The waiter served a steak to the customer that was undercooked.' What is wrong, and how is it fixed?`]: {
    question: r`Which sentence places its describing phrase correctly?`,
    options: [
      r`The clerk sold a lamp to the couple with a cracked shade.`,
      r`The clerk sold the couple a lamp with a cracked shade.`,
      r`With a cracked shade, the clerk sold a lamp to the couple.`,
      r`The clerk with a cracked shade sold the couple a lamp.`,
    ],
    correctAnswer: 1,
    explanation: r`The lamp has the cracked shade, so "with a cracked shade" must sit right next to "a lamp." In the other versions the phrase touches "the couple" or "the clerk," so a person seems to have the cracked shade.`,
  },
  [r`The choices differ only by -ly ('quick' or 'quickly'). How do you decide?`]: {
    question: r`Which sentence uses the adjective and the adverb correctly?`,
    options: [
      r`The guide gave a clear answer and spoke slowly.`,
      r`The guide gave a clear answer and spoke slow.`,
      r`The guide gave a clearly answer and spoke slowly.`,
      r`The guide gave a clearly answer and spoke slow.`,
    ],
    correctAnswer: 0,
    explanation: r`"Clear" describes "answer," a noun, so it takes the adjective. "Slowly" tells how the guide "spoke," a verb, so it takes the adverb. Each wrong version swaps at least one of these: "a clearly answer" puts an adverb on a noun, and "spoke slow" puts an adjective on a verb.`,
  },
  [r`'The soup tastes good' or 'tastes well'? 'I feel bad' or 'I feel badly'?`]: {
    question: r`The plan seemed [reasonably] to everyone on the board.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`more reasonably`, r`reason`, r`reasonable`],
    correctAnswer: 3,
    explanation: r`"Seemed" is a linking verb, so the word after it describes the subject, "the plan," a noun, and takes the adjective "reasonable." "Reasonably" and "more reasonably" are adverbs, which cannot describe a noun, and "more" adds a comparison the sentence does not make. "Reason" is a noun, not a describing word.`,
  },
  [r`'Of the two routes, the coast road is the ___.' Shorter or shortest, and what is the rule?`]: {
    question: r`Of the three paths up the hill, the north path is the [narrower].

Which choice is correct?`,
    options: [r`NO CHANGE`, r`narrowest`, r`more narrow`, r`most narrowest`],
    correctAnswer: 1,
    explanation: r`Three paths are compared, so the superlative "narrowest" is needed. "Narrower" and "more narrow" are comparatives, the forms for two things. "Most narrowest" uses both "most" and "-est" at once, which is always wrong.`,
  },
  [r`'The camp offers hiking, swimming, and to canoe.' How do you fix a list?`]: {
    question: r`Which sentence keeps every item in its list in the same form?`,
    options: [
      r`The class learned to sketch, to paint, and carve.`,
      r`The class learned to sketch, paint, and to carve.`,
      r`The class learned to sketch, paint, and carve.`,
      r`The class learned sketching, to paint, and carve.`,
    ],
    correctAnswer: 2,
    explanation: r`An opening "to" can carry through the list, so "to sketch, paint, and carve" keeps every item in the same form. The versions with "to" on only two of the three items use the word unevenly. "Sketching, to paint, and carve" mixes an "-ing" word, a "to" verb and a plain verb.`,
  },
  [r`'Noor is not only a talented singer but also dances well.' What rule does it break?`]: {
    question: r`Which sentence uses the pair 'either ... or' correctly?`,
    options: [
      r`The guide will meet us either at the gate or at the lodge.`,
      r`The guide will either meet us at the gate or at the lodge.`,
      r`The guide will meet us either at the gate or the lodge.`,
      r`Either the guide will meet us at the gate or at the lodge.`,
    ],
    correctAnswer: 0,
    explanation: r`"Either ... or" needs the same form after each part, and "either at the gate or at the lodge" puts a matching phrase after each. Placing "either" before "meet" or before "the guide" pairs a verb or a whole clause with the phrase "at the lodge." "Either at the gate or the lodge" drops the second "at," so the halves no longer match.`,
  },
  [r`'The streets of Lisbon are steeper than Madrid.' What is wrong, and what fixes it?`]: {
    question: r`The population of Denver is larger than [Boulder].

Which choice is correct?`,
    options: [r`NO CHANGE`, r`those of Boulder`, r`that of Boulder`, r`Boulder's people`],
    correctAnswer: 2,
    explanation: r`The sentence compares a population, so the other side must be a population too: "that of Boulder," with the singular "that" standing for "population." The original compares a population with a city. "Those of" is plural, and "Boulder's people" compares a population with people.`,
  },
  [r`'Mia runs faster than any player on the team.' Mia is on the team. What word is missing?`]: {
    question: r`Jada plays for the Hawks. Which sentence is logical?`,
    options: [
      r`Jada scored more goals than any player on the Hawks.`,
      r`Jada scored more goals than all players on the Hawks.`,
      r`Jada scored more goals than any players on the Hawks.`,
      r`Jada scored more goals than any other player on the Hawks.`,
    ],
    correctAnswer: 3,
    explanation: r`Jada is one of the Hawks, so the comparison must leave Jada out of the group with "other." The other versions compare Jada with a group that includes Jada, and Jada cannot score more goals than Jada.`,
  },
  [r`'Unlike most desert plants, the roots of the mesquite reach deep water.' What is wrong?`]: {
    question: r`Which sentence makes a logical comparison after its opening phrase?`,
    options: [
      r`Like a bat, the ears of the dolphin find prey by echoes.`,
      r`Like a bat, the dolphin finds its prey by echoes.`,
      r`Like a bat's, the dolphin finds its prey by echoes.`,
      r`Like a bat, the dolphin's ears find prey by echoes.`,
    ],
    correctAnswer: 1,
    explanation: r`"Like a bat" must be followed by another animal, so "the dolphin" belongs right after the comma. "The ears of the dolphin" and "the dolphin's ears" compare a bat with ears. "Like a bat's" compares something belonging to a bat with a whole dolphin.`,
  },
}
