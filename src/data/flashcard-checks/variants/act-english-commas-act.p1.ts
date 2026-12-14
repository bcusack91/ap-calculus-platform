import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-commas-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Every choice keeps the same words and only the commas move. How do you pick the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Read this sentence: "When the gallery reopened, visitors, saw paintings, sketches, and photographs from the collection." Which comma has no job and should be removed?`,
        options: [r`The comma after "reopened"`, r`The comma after "visitors"`, r`The comma after "paintings"`, r`The comma after "sketches"`],
        correctAnswer: 1,
        explanation: r`The comma after "reopened" ends the opener, and the commas after "paintings" and "sketches" separate a list of three. The comma after "visitors" has no rule behind it: "visitors" is the subject and "saw" is its verb, and a single comma may not split them.`,
      },
      {
        question: r`A student adds a comma after "season" in this sentence because a reader would pause there: "The orchard's best apples of the season, go to the county fair." What is the best evaluation?`,
        options: [
          r`Keep it, because a pause in speech marks where a comma goes.`,
          r`Keep it, because the subject is long enough to need a break.`,
          r`Remove it, because the sentence is too short to need commas.`,
          r`Remove it, because it splits the subject from the verb "go."`,
        ],
        correctAnswer: 3,
        explanation: r`A comma needs a job, and a pause is not one. "The orchard's best apples of the season" is the subject and "go" is its verb, so a comma between them has no rule behind it. A long subject does not earn a comma, and the length of the sentence is not the test either.`,
      },
    ],
  },
  [r`Where does the comma go after an opener such as 'After a long climb' or 'When the bell rang'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Painted by students from three local [schools the mural] covers the north wall of the library.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`schools, the mural,`, r`schools, the mural`, r`schools the mural,`],
        correctAnswer: 2,
        explanation: r`"Painted by students from three local schools" comes before the main clause's subject, "the mural," so it is an opener and one comma goes after "schools." A comma after "mural" splits the subject from its verb "covers," which rules out both choices that have one. With no comma at all, the opener runs straight into the subject.`,
      },
      {
        question: r`The library stays open [late, when] final exams are near.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`late when`, r`late; when`, r`late when,`],
        correctAnswer: 1,
        explanation: r`Here the "when" clause comes last, after the main clause "The library stays open late," and a clause placed last usually takes no comma; the opener rule applies only when the clause comes before the subject. A semicolon needs a complete sentence after it, and "when final exams are near" is not one. A comma after "when" splits it from the rest of its clause.`,
      },
    ],
  },
  [r`'The crew patched the roof, replaced two windows, and, painted the porch.' Where is the error?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence punctuates its list correctly?`,
        options: [
          r`The recipe calls for flour, sugar, eggs, and a pinch of salt.`,
          r`The recipe calls for flour, sugar, eggs and, a pinch of salt.`,
          r`The recipe calls for, flour, sugar, eggs, and a pinch of salt.`,
          r`The recipe calls for flour, sugar, eggs, and, a pinch of salt.`,
        ],
        correctAnswer: 0,
        explanation: r`The list has four items, so a comma follows each of the first three, including the one before "and," and nothing follows "and." Two versions put a comma after "and," which cuts the conjunction off from the last item. A comma after "for" separates the preposition from its objects, and no list rule calls for it.`,
      },
      {
        question: r`Checking the tires, filling the tank, and loading the [car, took] most of the morning.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`car took,`, r`car took`, r`car; took`],
        correctAnswer: 2,
        explanation: r`The three -ing phrases form a list that is the subject of "took," and no comma follows the last item of a list. A comma after "car" splits that subject from its verb, and a semicolon would need a complete sentence before it. A comma after "took" separates the verb from what completes it.`,
      },
    ],
  },
  [r`'The hiker packed a map, and a compass.' Does the comma before 'and' belong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Guests at the inn may pay with [cash, or] a check at the front desk.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`cash or,`, r`cash; or`, r`cash or`],
        correctAnswer: 3,
        explanation: r`"Or" joins only two things, cash and a check, so they are a pair and take no comma. A comma after "or" cuts the conjunction off from "a check." A semicolon needs a complete sentence on each side, and "a check at the front desk" is not one.`,
      },
      {
        question: r`Which sentence is missing a comma that a comma rule calls for?`,
        options: [
          r`The kit holds a flashlight and a whistle.`,
          r`The kit holds a light a whistle, and a map.`,
          r`The hikers carried water and two maps.`,
          r`The hikers drank the water and rested.`,
        ],
        correctAnswer: 1,
        explanation: r`A light, a whistle, and a map are three items, so a comma must separate "a light" from "a whistle" as well as come before "and." Each other sentence joins only two things with "and," two objects or two verbs with one subject, and a pair takes no comma.`,
      },
    ],
  },
  [r`What test decides whether two adjectives before a noun take a comma between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The restaurant hired a [famous, French] chef to design its new menu.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`famous French`, r`famous, French,`, r`famous French,`],
        correctAnswer: 1,
        explanation: r`Try the swap test: "a French famous chef" fails, and "a famous and French chef" sounds wrong, so the adjectives are not equal and take no comma. The choices with a comma after "French" separate the last adjective from its noun, which is never correct.`,
      },
      {
        question: r`Which phrase is punctuated correctly?`,
        options: [r`a cold, windy morning`, r`a steep winding, path`, r`a rich, chocolate cake`, r`a long, narrow, hallway`],
        correctAnswer: 0,
        explanation: r`"A windy, cold morning" works, so "cold" and "windy" swap and take a comma. "A chocolate rich cake" fails, because "chocolate" names what the cake is made of, so no comma belongs there. The other two phrases put a comma between the last adjective and its noun, which is never right.`,
      },
    ],
  },
  [r`'two old stone bridges': how many commas, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Written with no commas at all, which phrase is already correct?`,
        options: [r`a calm quiet lake`, r`a long tiring drive`, r`a loud cheerful crowd`, r`four green glass bottles`],
        correctAnswer: 3,
        explanation: r`"Four," "green," and "glass" are number, color, and material words, which keep their order and take no commas. In each other phrase the two adjectives swap ("a quiet, calm lake," "a tiring, long drive," "a cheerful, loud crowd"), so each needs a comma between them.`,
      },
      {
        question: r`The newest arrivals at the farm are [two, gray] ponies that follow the goats everywhere.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`two gray,`, r`two gray`, r`two, gray,`],
        correctAnswer: 2,
        explanation: r`"Two" is a number word and "gray" is a color word, so they keep their order: "gray two ponies" and "two and gray ponies" both fail the swap test, and no comma goes between them. The choices with a comma after "gray" also separate the last adjective from the noun "ponies."`,
      },
    ],
  },
  [r`'The Rialto, which opened in 1931, still shows films.' What test proves the two commas are right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Noor covers the words between the commas in "Players, who miss two practices, sit out the next game." What is left, "Players sit out the next game," now says that every player sits out. What should Noor conclude?`,
        options: [
          r`The rest is complete, so the clause is extra and keeps both commas.`,
          r`The rest is complete, so the clause keeps only its first comma.`,
          r`The meaning has changed, so the clause is essential and takes no commas.`,
          r`The rest is not a sentence, so the clause needs dashes instead.`,
        ],
        correctAnswer: 2,
        explanation: r`The lift-out test asks for a complete sentence with the same basic meaning. Without the clause the sentence claims that all players sit out, so "who miss two practices" tells which players and is essential, which means no commas. Being grammatically complete is not enough, and one comma opens a pair that never closes.`,
      },
      {
        question: r`Apply the lift-out test to each sentence. In which one is the pair of commas wrong?`,
        options: [
          r`Our coach, a former sprinter, times every lap.`,
          r`Anyone, who finishes early, may leave the room.`,
          r`The bridge, which opened in May, has two lanes.`,
          r`Mount Ash, the tallest peak, is closed today.`,
        ],
        correctAnswer: 1,
        explanation: r`Lift out "who finishes early" and the sentence says that anyone at all may leave, which changes its meaning, so the clause is essential and takes no commas. In each other sentence the words between the commas can go without changing the basic meaning, so the pair of commas is right.`,
      },
    ],
  },
  [r`Extra information comes at the very end of a sentence. How many commas does it need?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On the last day of the trip, the class toured the old [mill, which] still grinds flour by hand.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`mill which,`, r`mill, which,`, r`mill which`],
        correctAnswer: 0,
        explanation: r`"The old mill" already names one place, so "which still grinds flour by hand" is extra information. It ends the sentence, so the comma before "which" is the only one needed and the period closes the pair. A comma after "which" splits it from its verb "grinds," and leaving out the comma before "which" runs the extra clause into the noun.`,
      },
      {
        question: r`The award went to Lena Ortiz the youngest member of the crew. How many commas does this sentence need, and where?`,
        options: [
          r`None, because the name already says who`,
          r`Two, one after "Ortiz" and one after "member"`,
          r`Two, one after "Lena" and one after "Ortiz"`,
          r`One, after "Ortiz," since the period closes it`,
        ],
        correctAnswer: 3,
        explanation: r`"The youngest member of the crew" renames Lena Ortiz and could be lifted out, so it is extra information. It ends the sentence, so one comma before it is enough; the period closes the pair. A comma after "member" breaks up the phrase, commas around "Ortiz" split the name, and no comma treats the description as essential.`,
      },
    ],
  },
  [r`The choices move commas around a describing phrase in the middle of a sentence. Which wrong answer does the ACT offer most often?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Any [reader with a card,] may borrow a laptop for up to a week.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`reader, with a card,`, r`reader, with a card`, r`reader with a card`],
        correctAnswer: 3,
        explanation: r`"With a card" tells which readers may borrow a laptop, so it is essential and takes no commas. The two one-comma choices are the usual trap: one closes a pair that never opened and splits the subject from "may borrow," the other opens a pair that never closes. The two-comma choice treats essential information as extra.`,
      },
      {
        question: r`Which sentence opens a pair of commas that never closes?`,
        options: [
          r`Our neighbor, a retired teacher sells cider every fall.`,
          r`Our neighbor, a retired teacher, sells cider every fall.`,
          r`Our neighbor sells cider, a local favorite, every fall.`,
          r`Every fall, our neighbor sells cider, a local favorite.`,
        ],
        correctAnswer: 0,
        explanation: r`"A retired teacher" is extra information in the middle of the sentence, so it needs a comma before and after it; the sentence with only the first comma leaves the pair open. The sentence with two commas around "a retired teacher" and the one with two around "a local favorite" are complete pairs. At the end of a sentence one comma is enough, because the period closes the pair.`,
      },
    ],
  },
  [r`'The trail that follows the creek is closed.' Why are there no commas around 'that follows the creek'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The report that the council released after two years of [study, recommends] a second bridge.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`study recommends`, r`study; recommends`, r`study recommends,`],
        correctAnswer: 1,
        explanation: r`"That the council released after two years of study" tells which report is meant, so it is essential and takes no commas, however long it is. A comma or semicolon after "study" also splits the subject "The report" from its verb "recommends." A comma after "recommends" separates the verb from its object.`,
      },
      {
        question: r`Which sentence should have NO commas around its clause?`,
        options: [
          r`Mount Kell which is the tallest peak in the range draws climbers.`,
          r`My only brother who lives in Ohio visits every June.`,
          r`The trail that we hiked on Sunday was badly flooded.`,
          r`The Hudson River which flows past the city froze last winter.`,
        ],
        correctAnswer: 2,
        explanation: r`"That we hiked on Sunday" tells which trail is meant, so it is essential and takes no commas. Each other clause follows words that already point to one thing (a named peak, an only brother, a named river), so it is extra information and needs a comma on each side.`,
      },
    ],
  },
  [r`'the poet Mira Castellan' has no commas, but 'the festival's founder, Mira Castellan,' has two. Why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[Coach Imani] Brooks led the swim team to its first league title last spring.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`Coach, Imani`, r`Coach Imani,`, r`Coach; Imani`],
        correctAnswer: 0,
        explanation: r`"Coach" is a title right before the name, so it is part of the name and takes no comma. A comma after "Coach" separates the title from the name, and a comma after "Imani" splits the first name from the last. A semicolon needs a complete sentence before it.`,
      },
      {
        question: r`The school's longest-serving [coach Rita Allen] will retire at the end of June.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`coach, Rita Allen`, r`coach Rita Allen,`, r`coach, Rita Allen,`],
        correctAnswer: 3,
        explanation: r`"The school's longest-serving coach" already points to one person, so the name is extra and needs a comma on each side: "The school's longest-serving coach will retire" is complete. Each one-comma choice gives only half of the pair. No commas would treat the name as essential, as if the school had many longest-serving coaches.`,
      },
    ],
  },
  [r`'The trees along the river, lose their leaves early.' What is wrong, and how do you check a long subject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`No one on the repair crew could [explain, why] the engine stalled on cold mornings.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`explain why,`, r`explain why`, r`explain; why`],
        correctAnswer: 2,
        explanation: r`Explain what? "Why the engine stalled on cold mornings." That clause is the object of "explain," so no comma may separate the verb from it. A comma after "why" splits that word from the rest of its clause, and a semicolon needs a complete sentence on each side.`,
      },
      {
        question: r`Which sentence wrongly separates a subject from its verb?`,
        options: [
          r`The oak, which survived the storm, still shades the yard.`,
          r`Everyone who entered the contest, received a ribbon.`,
          r`After the storm, the old oak still shaded the yard.`,
          r`Our neighbors, the Lins, planted the oak in 1990.`,
        ],
        correctAnswer: 1,
        explanation: r`"Everyone who entered the contest" is the whole subject and "received" is its verb, so the single comma between them is wrong. In the oak and Lins sentences the two commas are a pair around extra information, which may stand between a subject and its verb. The comma after "After the storm" ends an opener.`,
      },
    ],
  },
  [r`One choice has no commas and the others put a comma in different places. What do you do first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`By the time the rain [stopped the] game had been called off for the night.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`stopped the,`, r`stopped; the`, r`stopped, the`],
        correctAnswer: 3,
        explanation: r`Testing the no-comma choice first shows a problem: "the rain stopped the game" misreads the sentence. "By the time the rain stopped" is an opener and "the game" is the subject of the main clause, so a comma with a real job goes after "stopped." A semicolon needs a complete sentence before it, and a comma after "the" splits that word from its noun.`,
      },
      {
        question: r`The crew loaded the [boxes onto] the truck before the sun came up.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`boxes, onto`, r`boxes onto,`, r`boxes; onto`],
        correctAnswer: 0,
        explanation: r`Start with the no-comma version, which is the original here, and name a rule for each comma the other choices add. A comma after "boxes" sits before a preposition that follows the word it describes, and a comma after "onto" splits the preposition from its object. A semicolon needs a complete sentence after it, so no added mark has a job.`,
      },
    ],
  },
  [r`'a basket, of apples' and 'fruits such as, plums': what rule does each break?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Joggers use the [path along, the] river every morning before work.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`path along the`, r`path, along the`, r`path along the,`],
        correctAnswer: 1,
        explanation: r`"Along the river" is a prepositional phrase that tells which path, so no comma goes before "along," and none goes after it either. A comma after "the" separates that word from its noun "river." Only "path along the" leaves the phrase whole.`,
      },
      {
        question: r`The food drive collected items, [including, blankets] and canned soup.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`including blankets,`, r`including blankets`, r`including; blankets`],
        correctAnswer: 2,
        explanation: r`No comma ever follows "including," because the examples complete the phrase, and a semicolon there would need a complete sentence on each side. "Blankets and canned soup" are only two examples, a pair, so no comma goes after "blankets" either.`,
      },
    ],
  },
  [r`'The shop was small, but, it was always busy.' Which comma must go?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence is punctuated correctly?`,
        options: [
          r`The game was delayed because the field was flooded.`,
          r`The game was delayed because, the field was flooded.`,
          r`The game was delayed, because, the field was flooded.`,
          r`The game was delayed because the field, was flooded.`,
        ],
        correctAnswer: 0,
        explanation: r`A comma never follows "because" on its own, which rules out two versions. A comma after "field" splits the subject "the field" from its verb "was flooded." The version with no commas has nothing that needs one.`,
      },
      {
        question: r`We could take the early [train or, we] could drive and stop for lunch on the way.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`train, or, we`, r`train or we,`, r`train, or we`],
        correctAnswer: 3,
        explanation: r`"Or" joins two complete sentences, "We could take the early train" and "we could drive," so a comma goes before "or," as in "The shop was small, but it was always busy." No comma ever follows "or" on its own, which rules out the original and the two-comma choice. A comma after "we" splits that subject from its verb "could drive."`,
      },
    ],
  },
  [r`'The crew sealed the cracks, and repainted the deck.' Does the comma before 'and' belong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which sentence is the comma before "and" correct?`,
        options: [
          r`Lena locked the door, and walked to the bus.`,
          r`The dog barked, and wagged its tail at us.`,
          r`Lena locked the door, and Omar started the car.`,
          r`The crew washed the deck, and coiled the ropes.`,
        ],
        correctAnswer: 2,
        explanation: r`Only in the sentence about Omar does "and" join two complete sentences, each with its own subject ("Lena" and "Omar"), so the comma belongs. In each other sentence one subject does two things, so "and" joins a pair of verbs and no comma goes before it.`,
      },
      {
        question: r`Students may submit the form [online or] bring a paper copy to the main office.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`online, or`, r`online or,`, r`online; or`],
        correctAnswer: 0,
        explanation: r`"Students" is the only subject, with two verbs, "submit" and "bring," so "or" joins a pair and no comma goes before it; the sentence is correct as written. A comma after "or" cuts the conjunction off from "bring," and a semicolon would leave "or bring a paper copy" without a subject.`,
      },
    ],
  },
}
