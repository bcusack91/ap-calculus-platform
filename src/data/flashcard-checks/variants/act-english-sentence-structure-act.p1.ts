import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-sentence-structure-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What three things must a group of words have to be a complete sentence (an independent clause)?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each group below is punctuated as a sentence. Which one has a subject and a main verb but still fails the test for a complete sentence?`,
        options: [
          r`Since the pianist practiced daily.`,
          r`The pianist practicing daily.`,
          r`Practiced daily for the recital.`,
          r`The pianist practiced daily.`,
        ],
        correctAnswer: 0,
        explanation: r`"Since the pianist practiced daily" has the subject "the pianist" and the verb "practiced," but "Since" leaves the reader waiting, so it fails the complete-thought part. "The pianist practicing daily" has no main verb, and "Practiced daily for the recital" has no subject. "The pianist practiced daily" passes all three parts.`,
      },
      {
        question: r`"The pottery class on the third floor of the arts center." Which part of the test for a complete sentence does this group of words fail?`,
        options: [r`It is a run-on.`, r`It lacks a subject.`, r`It is a comma splice.`, r`It lacks a main verb.`],
        correctAnswer: 3,
        explanation: r`"The pottery class" is a subject, and "on the third floor of the arts center" only tells where it is, so nothing says what the class does or is. With no main verb, the group is a fragment. Run-ons and comma splices need two complete clauses, and this group does not have even one.`,
      },
    ],
  },
  [r`'The ferry leaving at noon.' and 'To carry forty cars.' Why is neither one a sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these groups of words contains a main verb?`,
        options: [
          r`The goalie diving for the ball.`,
          r`The goalie to dive for the ball.`,
          r`The goalie dove for the ball.`,
          r`The goalie having dived for it.`,
        ],
        correctAnswer: 2,
        explanation: r`"Dove" is a main verb that goes with "The goalie," so that group is a complete sentence. "Diving" and "having dived" are -ing forms with no helper, and "to dive" is a to + verb form; none of them is a main verb, so each of those groups is a fragment.`,
      },
      {
        question: r`A student wants to fix the fragment "The twins planning a surprise party." Which revision is a complete sentence?`,
        options: [
          r`The twins, planning a surprise party.`,
          r`The twins are planning a surprise party.`,
          r`The twins to plan a surprise party.`,
          r`The twins having planned a party.`,
        ],
        correctAnswer: 1,
        explanation: r`An -ing word becomes part of a main verb when a helper comes before it, so "are planning" gives the twins a main verb. A comma does not change "planning" into a main verb. "To plan" is a to + verb form, and "having planned" is still an -ing form with no helper, so both leave fragments.`,
      },
    ],
  },
  [r`The choices differ only in the mark at one spot: 'spring. Covering', 'spring; covering', 'spring, covering'. How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A writer uses a semicolon here: "The ice storm lasted two days; coating every branch in the park." What is the best evaluation?`,
        options: [
          r`Wrong: the part after it is not a complete sentence.`,
          r`Right: a semicolon can attach any describing phrase.`,
          r`Wrong: the part before it is not a complete sentence.`,
          r`Right: both parts have a subject and a verb in them.`,
        ],
        correctAnswer: 0,
        explanation: r`A semicolon needs a complete sentence on both sides. "The ice storm lasted two days" is complete, but "coating every branch in the park" has no subject and no main verb, so the semicolon is wrong and a comma should attach the phrase. A semicolon cannot attach a describing phrase, and the problem is on the right side, not the left.`,
      },
      {
        question: r`After a week of steady [rain. The] creek overflowed its banks.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`rain; the`, r`rain, the`, r`rain, and the`],
        correctAnswer: 2,
        explanation: r`"After a week of steady rain" is a phrase with no subject and no main verb, so it cannot stand before a period or a semicolon. A comma attaches it to the sentence "the creek overflowed its banks." "And" would join the phrase to a full clause as if both were sentences, which the phrase is not.`,
      },
    ],
  },
  [r`'The river froze.' is a sentence. Why is 'When the river froze.' not, and how is it fixed?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these groups of words can stand alone as a sentence?`,
        options: [
          r`Unless the printer jams again.`,
          r`The printer jammed again.`,
          r`While the printer warmed up.`,
          r`If the printer jams again.`,
        ],
        correctAnswer: 1,
        explanation: r`"The printer jammed again" has a subject, a main verb, and a complete thought. "Unless," "While," and "If" each make the clause that follows dependent, so those groups leave the reader waiting and cannot stand alone, even though each has a subject and a verb.`,
      },
      {
        question: r`Adding which word to the front of "the cat slept on the windowsill" would turn it into a group of words that cannot stand alone?`,
        options: [r`Suddenly`, r`Yesterday`, r`Outside`, r`Whenever`],
        correctAnswer: 3,
        explanation: r`"Whenever" makes the clause dependent: "Whenever the cat slept on the windowsill" leaves the reader waiting for the rest. "Suddenly," "Yesterday," and "Outside" only add when, how or where, so each version is still a complete sentence.`,
      },
    ],
  },
  [r`'The old mill that stands beside the river, grinding corn.' The choices swap verb forms (grinding, which grinds, grinds). What check finds the error?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the robot is a complete sentence?`,
        options: [
          r`The students who built the robot, testing it every Friday.`,
          r`The students who built the robot, who tested it every Friday.`,
          r`The students who built the robot tested it every Friday.`,
          r`The students who built the robot and testing it every Friday.`,
        ],
        correctAnswer: 2,
        explanation: r`Cross out "who built the robot" and the subject "The students" still needs a main verb; "tested" supplies it. "Testing" has no helper, after a comma or after "and," so it is not a main verb. "Who tested" starts a second describing clause and leaves the students with no verb of their own.`,
      },
      {
        question: r`Which of these long groups of words is a complete sentence?`,
        options: [
          r`The gardener has tended the roses along the east wall since 1998.`,
          r`The gardener who has tended the roses along the east wall since 1998.`,
          r`The roses that the gardener has tended along the east wall since 1998.`,
          r`The east wall, where the gardener has tended roses since 1998.`,
        ],
        correctAnswer: 0,
        explanation: r`Length proves nothing, so ask what the subject did. In the complete sentence, "has tended" is the gardener's main verb. In the other three, "has tended" belongs to "who," "that," or "where," and crossing out that clause leaves "The gardener," "The roses," or "The east wall" with no verb at all.`,
      },
    ],
  },
  [r`'The bell rang the hall filled.' and 'The bell rang, the hall filled.' Name each error.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these sentences is a comma splice?`,
        options: [
          r`The gate opened, and the crowd rushed in.`,
          r`The gate opened, the crowd rushed in.`,
          r`As the gate opened, the crowd rushed in.`,
          r`The gate opened; the crowd rushed in.`,
        ],
        correctAnswer: 1,
        explanation: r`"The gate opened" and "the crowd rushed in" are both complete sentences, and joining them with only a comma is a comma splice. Adding "and" after the comma makes a legal join, and so does a semicolon. "As" makes the first clause dependent, so its comma is correct.`,
      },
      {
        question: r`A student reads "Our team scored early, the fans never sat down again" aloud and says it sounds fine. What is the best response?`,
        options: [
          r`It is correct: the comma marks the natural pause.`,
          r`It is a run-on: nothing separates the two clauses.`,
          r`It is a fragment: the second clause lacks a verb.`,
          r`It is a comma splice: both sides are full sentences.`,
        ],
        correctAnswer: 3,
        explanation: r`"Our team scored early" and "the fans never sat down again" are both complete, so a comma alone between them is a comma splice. A splice often sounds fine aloud, which is why the rule, not the ear, decides. It is not a run-on because a comma is present, and "sat" is a main verb, so nothing is a fragment.`,
      },
    ],
  },
  [r`What are the four legal ways to join two independent clauses?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version does NOT legally join "The rink closed early" and "the staff held a meeting"?`,
        options: [
          r`The rink closed early; the staff held a meeting.`,
          r`The rink closed early, so the staff held a meeting.`,
          r`Because the rink closed early, the staff held a meeting.`,
          r`The rink closed early, thus the staff held a meeting.`,
        ],
        correctAnswer: 3,
        explanation: r`"Thus" is not a FANBOYS word, so a comma before it joins two complete sentences with only a comma, a comma splice. The semicolon, the comma plus "so," and the version that makes the first clause dependent with "Because" are three of the four legal joins.`,
      },
      {
        question: r`A writer wants to fix the splice "The rain stopped, the game resumed" without adding a period, a semicolon or a FANBOYS word. Which revision does that?`,
        options: [
          r`Once the rain stopped, the game resumed.`,
          r`The rain stopped, then the game resumed.`,
          r`The rain stopped, the game then resumed.`,
          r`The rain stopped, the game had resumed.`,
        ],
        correctAnswer: 0,
        explanation: r`The fourth legal join makes one clause dependent: "Once the rain stopped" cannot stand alone, so a comma can attach it to "the game resumed." Adding "then" in either place does not make a legal join, because "then" is not a FANBOYS word. Changing the verb to "had resumed" leaves two complete sentences joined by a comma alone.`,
      },
    ],
  },
  [r`'The pools are shallow, they warm quickly.' Why is this error easy to miss?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which ending, placed after "The old radio still works," with the comma kept, makes a correct sentence?`,
        options: [
          r`it plays only one station.`,
          r`this surprises every visitor.`,
          r`although its dial is cracked.`,
          r`its dial is badly cracked.`,
        ],
        correctAnswer: 2,
        explanation: r`"Although its dial is cracked" is a dependent clause, so a comma can attach it to the sentence. "It plays only one station" and "this surprises every visitor" open with pronouns, which are full subjects, so each is a complete sentence and the comma would make a splice. "Its dial is badly cracked" is complete too, with "dial" as its subject.`,
      },
      {
        question: r`A student says the comma in "The bridge was closed for repairs, this added an hour to the commute" is fine, because "this" is not a real subject. What is the best evaluation?`,
        options: [
          r`Right: "this" only points back, so the second half is a phrase.`,
          r`Wrong: "this" is a full subject, so the comma joins two sentences.`,
          r`Wrong: "this" is a full subject, so the sentence is a fragment.`,
          r`Right: a comma is enough before a clause that opens with "this."`,
        ],
        correctAnswer: 1,
        explanation: r`"This" is the subject of "added," so "this added an hour to the commute" is a complete sentence, and a comma alone between two complete sentences is a comma splice. A pronoun does not turn the clause into a phrase. The sentence is not a fragment, because both halves have a subject and a main verb.`,
      },
    ],
  },
  [r`'Dana tuned the guitar, and began to play.' Does the comma before 'and' belong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The sun came [out and the] snow on the porch began to melt.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`out, and the`, r`out and, the`, r`out; and the`],
        correctAnswer: 1,
        explanation: r`Cover "and": "The sun came out" and "the snow on the porch began to melt" are both complete sentences, because a new subject follows the conjunction. Two sentences joined by "and" need a comma before it, so no punctuation makes a run-on. A comma after "and" splits it from its clause, and a semicolon followed by "and" is not a legal join.`,
      },
      {
        question: r`In which sentence does the comma before "but" belong?`,
        options: [
          r`Lena wrote the song, but never recorded it.`,
          r`Lena wrote the song, but forgot the last verse.`,
          r`Lena wrote the song, but kept it a secret.`,
          r`Lena wrote the song, but the band recorded it.`,
        ],
        correctAnswer: 3,
        explanation: r`Only "the band recorded it" brings a new subject and verb, so only there does "but" join two complete sentences and take a comma. In the other three, Lena is the subject of both verbs ("never recorded," "forgot," "kept"), so "but" joins two verbs and no comma belongs before it.`,
      },
    ],
  },
  [r`'The trail was steep, however the view was worth it.' What is wrong, and where does the semicolon go?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version punctuates the sentence about the soup and the bread correctly?`,
        options: [
          r`The soup was cold; the bread, however, was fresh.`,
          r`The soup was cold; the bread however, was fresh.`,
          r`The soup was cold, the bread, however, was fresh.`,
          r`The soup was cold the bread, however, was fresh.`,
        ],
        correctAnswer: 0,
        explanation: r`The first sentence ends at "cold," so the semicolon goes there, and "however," which only interrupts the second sentence, takes a comma on each side. With a comma at "cold," the version is a comma splice, and with no mark at all it is a run-on. Dropping the comma before "however" leaves one comma of the pair alone.`,
      },
      {
        question: r`Which of these sentences needs a semicolon in place of its comma?`,
        options: [
          r`The dog barked, yet nobody woke up.`,
          r`The dog barked, so the neighbors woke.`,
          r`The dog barked, moreover the cat hissed.`,
          r`The dog barked, and the cat hissed.`,
        ],
        correctAnswer: 2,
        explanation: r`"Moreover" is not a FANBOYS word, so the comma before it joins two complete sentences with a comma alone, a comma splice; it needs a semicolon before "moreover." "Yet," "so," and "and" are FANBOYS words, so a comma before each of them makes a legal join.`,
      },
    ],
  },
  [r`'Because the road flooded, the bus was late.' has a comma, but 'The bus was late because the road flooded.' has none. What is the rule?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The hikers rested [there until] the ranger arrived with the permits.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`there; until`, r`there. Until`, r`there, until,`],
        correctAnswer: 0,
        explanation: r`"Until the ranger arrived with the permits" is a dependent clause that comes last, so it needs no punctuation. A semicolon or a period would leave the "until" clause standing alone as a fragment. A comma after "until" splits the connector from its own clause.`,
      },
      {
        question: r`A writer moves the "when" clause in "The geese fly south when the days grow short" to the front of the sentence. Which version is correct?`,
        options: [
          r`When the days grow short; the geese fly south.`,
          r`When the days grow short, the geese fly south.`,
          r`When the days grow short the geese, fly south.`,
          r`When the days, grow short the geese fly south.`,
        ],
        correctAnswer: 1,
        explanation: r`A dependent clause that comes first takes a comma after it, just before the main subject "the geese." A semicolon after the opener is wrong, because the "When" clause is not a complete sentence. The other two put a comma inside a clause, splitting a subject from its verb.`,
      },
    ],
  },
  [r`'Although the road flooded, but the bus arrived on time.' What is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which revision of "Because the concert sold out, so the band added a show" is correct?`,
        options: [
          r`Because the concert sold out; so the band added a show.`,
          r`Because the concert sold out so, the band added a show.`,
          r`Because the concert sold out, and the band added a show.`,
          r`The concert sold out, so the band added a show.`,
        ],
        correctAnswer: 3,
        explanation: r`Two clauses need exactly one connector, and dropping "Because" leaves "so" as the only one, joined with a comma. The semicolon version and the version with the comma moved after "so" still have both connectors. Swapping "so" for "and" keeps two connectors, so no clause can stand alone.`,
      },
      {
        question: r`Which of these sentences has one connector too many?`,
        options: [
          r`While the kettle heated, Jo set out the cups.`,
          r`The kettle heated while Jo set out the cups.`,
          r`While the kettle heated, so Jo set out the cups.`,
          r`The kettle heated, so Jo set out the cups.`,
        ],
        correctAnswer: 2,
        explanation: r`"While" and "so" are both connectors, so in that sentence no clause is left to stand alone. Each of the other sentences has exactly one connector: "While" at the front, "while" in the middle, or "so" after a comma, and each leaves one independent clause.`,
      },
    ],
  },
  [r`'The orchard has forty trees, most of them are pears.' Name two ways to fix this splice by changing words.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which revision fixes the splice in "The shelf holds ten jars, each of them is labeled by hand"?`,
        options: [
          r`The shelf holds ten jars, each of them labeled by hand.`,
          r`The shelf holds ten jars, each of them was labeled by hand.`,
          r`The shelf holds ten jars; each of which is labeled by hand.`,
          r`The shelf holds ten jars, each of them, is labeled by hand.`,
        ],
        correctAnswer: 0,
        explanation: r`Removing "is" leaves "each of them labeled by hand," a phrase with no main verb, which a comma can attach. "Each of them was labeled" is still a complete sentence, so that version is still a splice. "Each of which" is dependent and cannot follow a semicolon, and a comma after "them" does not change the splice.`,
      },
      {
        question: r`A writer fixes "The farm raises forty goats, many of them are dairy goats" by writing "The farm raises forty goats. Many of which are dairy goats." What is the best evaluation?`,
        options: [
          r`Right: a period always fixes a comma splice.`,
          r`Wrong: the second part is now a fragment.`,
          r`Wrong: "which" must be changed to "that" here.`,
          r`Right: "which" makes the second part a sentence.`,
        ],
        correctAnswer: 1,
        explanation: r`"Which" makes "many of which are dairy goats" dependent, so after a period it is a fragment. The writer used both fixes at once; either one alone works ("goats. Many of them are" or "goats, many of which are"). "That" cannot follow "many of," and "which" makes the clause dependent, not complete.`,
      },
    ],
  },
  [r`Only the connecting word changes across the choices (and, so, because, even though). How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A school rule says that a student who passes every quiz does not have to take the final. Which sentence states that rule?`,
        options: [
          r`Students may skip the final because they pass every quiz.`,
          r`Students may skip the final although they pass every quiz.`,
          r`Students may skip the final, so they pass every quiz.`,
          r`Students may skip the final if they pass every quiz.`,
        ],
        correctAnswer: 3,
        explanation: r`Passing every quiz is a requirement that must be met first, which is a condition, and "if" names a condition. "Because" says the students already pass every quiz, which the rule does not claim. "Although" signals a contrast that is not there, and "so" makes passing the quizzes a result of skipping the final.`,
      },
      {
        question: r`Which word most logically completes "Keep stirring the sauce ___ it thickens, and then take the pan off the heat"?`,
        options: [r`because`, r`unless`, r`until`, r`so`],
        correctAnswer: 2,
        explanation: r`The stirring goes on up to the moment the sauce thickens, which is a time relationship, and "until" marks the point where an action stops. "Because" would make the thickening the reason for stirring, and "so" would make it the result. "Unless" sets a condition that reverses the instructions: stir only if it does not thicken.`,
      },
    ],
  },
  [r`'Because' and 'so' both signal cause. Which introduces the cause and which the result?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The roads were [icy, because school] opened two hours late.

Which choice most logically connects the two parts of the sentence?`,
        options: [r`NO CHANGE`, r`icy, so school`, r`icy, for school`, r`icy, yet school`],
        correctAnswer: 1,
        explanation: r`The icy roads are the cause and the late opening is the result, and "so" introduces the result. "Because" and "for" both introduce a cause, so they make the late opening the reason the roads were icy. "Yet" signals a contrast, but a late start is what icy roads would lead to.`,
      },
      {
        question: r`A student writes "The crops failed, so the drought lasted all summer." What is wrong with the sentence?`,
        options: [
          r`"So" introduces the result, making the drought a result of the crops.`,
          r`"So" introduces the cause, so it must come before the drought clause.`,
          r`It is a comma splice, because "so" cannot join two complete sentences.`,
          r`Nothing: "so" and "because" mean the same thing between two clauses.`,
        ],
        correctAnswer: 0,
        explanation: r`"So" introduces the result, so the sentence says the failed crops caused the drought, which reverses the real direction. It should read "The crops failed because the drought lasted all summer." "So" is a FANBOYS word, so the comma join is legal, and "because" and "so" point in opposite directions.`,
      },
    ],
  },
  [r`'The lights stayed on; although the game had ended.' The connector means the right thing. Why is it still wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the gym is correct?`,
        options: [
          r`The gym stayed closed; even though the weather was warm.`,
          r`The gym stayed closed. Even though the weather was warm.`,
          r`The gym stayed closed even though the weather was warm.`,
          r`The gym stayed closed; even though, the weather was warm.`,
        ],
        correctAnswer: 2,
        explanation: r`"Even though the weather was warm" is a dependent clause, so it attaches to the end of the main clause. After a semicolon or a period nothing in it can stand alone, so both of those versions leave a fragment. A comma after "even though" splits the connector from its clause and does not fix the semicolon.`,
      },
      {
        question: r`Which group of words could correctly follow "The rehearsal ran late;" after the semicolon?`,
        options: [
          r`although the cast was tired`,
          r`which annoyed the director`,
          r`because the lights failed twice`,
          r`when the lights failed, we waited`,
        ],
        correctAnswer: 3,
        explanation: r`A semicolon needs a complete sentence after it. "When the lights failed, we waited" opens with a dependent clause but then has the independent clause "we waited," so it can stand alone. The "although," "which," and "because" groups are dependent clauses with nothing else, so each would leave a fragment after the semicolon.`,
      },
    ],
  },
}
