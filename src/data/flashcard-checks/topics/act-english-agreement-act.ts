import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-agreement-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`The choices are one verb in different forms, such as 'is / are / was / have been'. What is being tested, and what do you do first?`]: {
    question: r`A student reads "The schedule for the spring concerts [were] posted on Monday" and keeps NO CHANGE because "concerts were" sounds right. Which step did the student skip?`,
    options: [
      r`Finding the subject, which is "schedule"`,
      r`Checking the tense of the verb "were"`,
      r`Reading the whole sentence aloud again`,
      r`Matching the verb to the nearest noun`,
    ],
    correctAnswer: 0,
    explanation: r`The choices would be forms of one verb, so the question tests agreement, and the first step is to find the subject. Crossing out "for the spring concerts" leaves "schedule," which is singular, so the verb should be "was." Matching the nearest noun is exactly what the ear did wrong, reading aloud repeats that mistake, and the tense was never the problem.`,
  },
  [r`'The box of old maps in the closets ___ heavy.' Which words do you cross out to find the subject?`]: {
    question: r`The crates of ripe peaches from the orchard beside the lake [is loaded] onto trucks before dawn.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`are loaded`, r`was loaded`, r`has been loaded`],
    correctAnswer: 1,
    explanation: r`Cross out the prepositional phrases "of ripe peaches," "from the orchard" and "beside the lake," and the subject is "crates," which is plural. A plural subject takes "are loaded." "Is loaded," "was loaded" and "has been loaded" are singular forms that agree with "orchard" or "lake," nouns inside the phrases.`,
  },
  [r`'The mayor, along with two aides, ___ at the opening.' Does 'along with' make the subject plural?`]: {
    question: r`Which version of this sentence about a flight crew is correct?`,
    options: [
      r`The pilot, together with the crew, check the plane before takeoff.`,
      r`The pilot, together with the crew, have checked the plane before takeoff.`,
      r`The pilot, together with the crew, checks the plane before takeoff.`,
      r`The pilot, together with the crew, are checking the plane before takeoff.`,
    ],
    correctAnswer: 2,
    explanation: r`"Together with the crew" is an add-on phrase, and add-on phrases never make a subject plural; only "and" does. The subject is "pilot," singular, so the verb is "checks." "Check," "have checked" and "are checking" are plural forms that count the crew as part of the subject.`,
  },
  [r`'There ___ several reasons' and 'Beside the dock ___ two warehouses': where is the subject in each?`]: {
    question: r`Under the floorboards of the old cabin [was hidden] two tin boxes full of letters.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`has been hidden`, r`is hidden`, r`were hidden`],
    correctAnswer: 3,
    explanation: r`The sentence opens with a place phrase, so the subject comes after the verb. Turn it around: "Two tin boxes full of letters were hidden under the floorboards." "Boxes" is plural, so the verb is "were hidden." "Was hidden," "has been hidden" and "is hidden" are singular forms that agree with "cabin," a noun inside the opening phrase.`,
  },
  [r`'The size of the crowd and the noise it made ___ a surprise.' Singular or plural verb?`]: {
    question: r`Which choice completes the sentence correctly?

"The cost of the tickets and the length of the drive ___ why so few fans travel to away games."`,
    options: [r`explain`, r`explains`, r`has explained`, r`is explaining`],
    correctAnswer: 0,
    explanation: r`Cross out "of the tickets" and "of the drive," and what is left is "The cost ... and the length," two things joined by "and." A compound subject joined by "and" is plural, so the verb is "explain." "Explains," "has explained" and "is explaining" are singular forms that agree with "drive," the nearest noun, or with only one half of the subject.`,
  },
  [r`'Either the two assistants or the professor ___ (unlock) the room each morning.' Which subject does the verb match, and which form is right?`]: {
    question: r`Which choice completes the sentence correctly?

"Either the principal or the two vice principals ___ the ribbon at noon."`,
    options: [r`is cutting`, r`are cutting`, r`has cut`, r`cuts`],
    correctAnswer: 1,
    explanation: r`With "either ... or," the verb matches the nearer subject. The nearer subject is "vice principals," plural, so the verb is "are cutting." "Is cutting," "has cut" and "cuts" are singular forms that match "principal," the farther subject.`,
  },
  [r`'The jury ___ reached ___ verdict.' Which verb and which pronoun does a collective noun take?`]: {
    question: r`Which version of this sentence about an orchestra is correct?`,
    options: [
      r`The orchestra have tuned their instruments.`,
      r`The orchestra has tuned their instruments.`,
      r`The orchestra has tuned its instruments.`,
      r`The orchestra have tuned its instruments.`,
    ],
    correctAnswer: 2,
    explanation: r`"Orchestra" is a collective noun, one group, so the ACT treats it as singular for both the verb and the pronoun: swap in "it" and you get "it has tuned its instruments." The other versions use the plural "have," the plural "their," or both, which counts the musicians one by one.`,
  },
  [r`Which indefinite pronouns are always singular on the ACT, and which are always plural?`]: {
    question: r`Which choice completes the sentence correctly?

"Several of the old maps in the town archive ___ signs of water damage."`,
    options: [r`shows`, r`has shown`, r`is showing`, r`show`],
    correctAnswer: 3,
    explanation: r`"Several" is always plural, so the verb is the plural "show"; the phrase "of the old maps in the town archive" is crossed out as usual. "Shows," "has shown" and "is showing" are singular forms that treat "several" like "each," or agree with "archive," the noun next to the verb.`,
  },
  [r`'Neither of the bridges ___ open' and 'Neither the bridge nor the roads ___ open': which verb goes in each?`]: {
    question: r`Which version of this sentence about office equipment is correct?`,
    options: [
      r`Neither of the two printers is working.`,
      r`Neither of the two printers are working.`,
      r`Neither the printer nor the scanners is working.`,
      r`Neither the printers nor the scanner are working.`,
    ],
    correctAnswer: 0,
    explanation: r`"Neither of" is always singular (neither one is), so "Neither of the two printers is working" is correct and "are" is wrong there. With "neither ... nor," the nearer noun decides: "scanners" is plural and needs "are," and "scanner" is singular and needs "is," so both of those versions have the wrong verb.`,
  },
  [r`'The museum, which holds nine thousand paintings, will close ___ east wing.' How do you pick the pronoun?`]: {
    question: r`Which choice completes the sentence correctly?

"The bakery, which sells hundreds of loaves every weekend, has raised ___ prices."`,
    options: [r`their`, r`its`, r`those`, r`our`],
    correctAnswer: 1,
    explanation: r`Put your finger on whose prices they are: the bakery's. "Bakery" is one thing, so the pronoun is "its." "Their" and "those" are plural and are pulled toward "loaves," the plural noun in between, and "our" shifts to first person.`,
  },
  [r`The bracket holds a pronoun and its verb, and the choices are 'it use / they uses / it uses / they use'. How do you choose?`]: {
    question: r`The orchard's oldest pear tree is still standing, and each fall [they produce] a few bushels of fruit.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`it produce`, r`they produces`, r`it produces`],
    correctAnswer: 3,
    explanation: r`The antecedent is "pear tree," one thing, so both words must be singular: "it produces." "They produce" treats the tree as plural. "It produce" and "they produces" each fix one word and leave the other with the wrong number.`,
  },
  [r`'When Priya called her aunt, she was at work.' What is wrong with 'she', and what is the fix?`]: {
    question: r`Ines mailed her grandmother a scarf, and a week later [she] wrote back to say thank you.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`that woman`, r`her grandmother`, r`the other one`],
    correctAnswer: 2,
    explanation: r`Two women have been named, so "she" could mean Ines or her grandmother, and the fix is a noun. The one who writes back to give thanks for a gift is the person who received it, "her grandmother." "That woman" and "the other one" are no clearer than "she," since each could still point to either person.`,
  },
  [r`'When hikers reach the summit, you can see three states.' Which pronoun belongs, and how do you tell?`]: {
    question: r`Visitors to the cave must stay on the marked path, because [you could] slip on the wet rocks.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`they could`, r`one could`, r`we could`],
    correctAnswer: 1,
    explanation: r`The sentence is about "visitors," third person plural, so the pronoun stays in that person: "they could slip." "You could" and "we could" shift to second or first person, and "one could" is third person but singular, so it does not match "visitors."`,
  },
  [r`'The coach asked Dario and I to carry the nets.' What test picks the right pronoun?`]: {
    question: r`Which choice completes the sentence correctly?

"___ and the twins carried the canoe down to the lake."`,
    options: [r`He`, r`Him`, r`Himself`, r`His`],
    correctAnswer: 0,
    explanation: r`Drop "and the twins": "He carried the canoe" works, and "Him carried the canoe" does not, so the pronoun takes the subject form "He." "Himself" only points back to a subject and cannot be one, and "His" is a possessive that needs a noun after it.`,
  },
  [r`'between you and I' and 'Send it to Jo or myself': what is wrong with each?`]: {
    question: r`Which choice completes the sentence correctly?

"Jordan will share the canoe with Nadia and ___ on the trip."`,
    options: [r`I`, r`myself`, r`we`, r`me`],
    correctAnswer: 3,
    explanation: r`"With" is a preposition, so the pronoun after it takes the object form; drop "Nadia and" and "share the canoe with me" works. "I" and "we" are subject forms that sound formal but are wrong here. "Myself" can only point back to a subject "I," and the subject here is "Jordan."`,
  },
  [r`The choices include 'who' and 'whom'. Which words in the sentence decide between them?`]: {
    question: r`Which choice completes the sentence correctly?

"The farmer ___ the town hired to run the orchard grew up near the coast."`,
    options: [r`who`, r`which`, r`whom`, r`whose`],
    correctAnswer: 2,
    explanation: r`A subject and its verb, "the town hired," come right after the blank, so the pronoun is the object: the town hired him. That calls for "whom." "Who" is the subject form, used when a verb comes next, "which" is for things, and "whose" shows possession.`,
  },
}
