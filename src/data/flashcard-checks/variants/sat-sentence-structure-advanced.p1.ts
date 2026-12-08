import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-sentence-structure-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const variants: Record<string, CardCheckVariants> = {
  [r`Sentence opens with a descriptive phrase ('Having restocked the shelves before dawn,') and the blank is the entire main clause`]: {
    kind: 'concept',
    more: [
      {
        question: r`Trained for months to sniff out a single species of invasive beetle, ______

` + STEM,
        options: [
          r`the beetles were found by the dogs in three orchards within a week.`,
          r`the search for the beetles reached three orchards within a week.`,
          r`the dogs found the beetles in three separate orchards within a week.`,
          r`the handlers used the dogs to find the beetles in three orchards.`,
        ],
        correctAnswer: 2,
        explanation: r`What was trained to sniff out the beetle is the dogs, so the main clause must begin with "the dogs." The clause beginning "the beetles were found" makes the beetles the trained animals, the object of the action instead of its doer. "The search" is an abstract noun, and "the handlers" are people who were not the ones sniffing.`,
      },
      {
        question: r`A student checks this sentence: "Having studied the tide tables for a month, the crossing to the island was planned for the lowest tide of the year." What is wrong with it?`,
        options: [
          r`No noun after the comma could have studied the tide tables.`,
          r`The opening phrase must end with a semicolon, not a comma.`,
          r`The verb "was planned" should be in the present perfect.`,
          r`The phrase "of the year" belongs after "the tide tables."`,
        ],
        correctAnswer: 0,
        explanation: r`The opener describes someone who studied the tide tables, but the first noun after the comma is "the crossing," which studied nothing, so the clause needs a person as its subject. A semicolon cannot follow a phrase that is not a complete clause. Nothing links the planning to the present, so the present perfect is not needed, and moving "of the year" changes nothing about the modifier.`,
      },
    ],
  },
  [r`Opener describes a person, and an option begins with that person's name as a possessive ('Mendez's survey...'). Why is it wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which revision corrects the sentence "After touring the flooded villages, the governor's statement promised federal aid"?`,
        options: [
          r`After touring the flooded villages, the statement of the governor promised federal aid.`,
          r`After touring the flooded villages, the governor's own statement promised federal aid.`,
          r`After touring the flooded villages, it was the governor's statement that promised aid.`,
          r`After touring the flooded villages, the governor promised federal aid in a statement.`,
        ],
        correctAnswer: 3,
        explanation: r`The person who toured the villages is the governor, so "the governor" must be the subject; only the revision with "the governor promised" does that. "The governor's own statement" and "the statement of the governor" both keep "statement" as the subject, and a statement toured nothing. The "it was…that" version puts a placeholder first and still leaves the statement as the doer.`,
      },
      {
        question: r`In the sentence "Fluent in four languages by the age of twelve, Halvorsen's translations won every major prize," which word is the grammatical subject that the opening phrase now describes?`,
        options: [r`Halvorsen`, r`translations`, r`languages`, r`prize`],
        correctAnswer: 1,
        explanation: r`"Halvorsen's" is a possessive that only labels the noun after it, so the subject is "translations," and the sentence says the translations were fluent by age twelve. "Halvorsen" is the person the writer meant, but a possessive is never the subject. "Languages" sits inside the opener and "prize" is the object of the verb.`,
      },
    ],
  },
  [r`Opener describes a thing that people act on ('Carved from a single block of oak,'). Which main clause works?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Built from salvaged ship timbers in 1870 and moved twice since then, ______

` + STEM,
        options: [
          r`the barn now holds a small museum of farm tools run by a family.`,
          r`the museum of farm tools that a family runs is housed in the barn.`,
          r`housing a museum of farm tools is the current use of the barn.`,
          r`a local family now runs a small museum of farm tools in the barn.`,
        ],
        correctAnswer: 0,
        explanation: r`The thing built from ship timbers and moved is the barn, so the clause must begin with "the barn"; here an active verb works because the barn is the subject either way. The clause beginning "a local family" says the family was built from timbers, and "the museum of farm tools" was not moved twice since 1870. "Housing a museum" is an -ing action, not the building.`,
      },
      {
        question: r`A sentence opens "Painted over by a later owner and rediscovered under ultraviolet light," and the writer wants to name the people who did the restoring. Which main clause correctly completes it?`,
        options: [
          r`a team of conservators restored the mural over two years.`,
          r`the mural was restored by a team of conservators over two years.`,
          r`restoring the mural took a team of conservators two years.`,
          r`the conservators' team restored the mural over two years.`,
        ],
        correctAnswer: 1,
        explanation: r`The opener describes the mural, so the mural must come first, and the passive "was restored by a team of conservators" still names the people. The active clause beginning "a team of conservators" says the team was painted over. "The conservators' team" has the same problem, and "restoring the mural" is an action, not the painting.`,
      },
    ],
  },
  [r`After an opening modifier, options that begin with the placeholder 'it', an abstract noun ('the discovery'), or an -ing word ('measuring the wall')`]: {
    kind: 'concept',
    more: [
      {
        question: r`Stretched across the gorge on steel cables anchored in bare rock, ______

` + STEM,
        options: [
          r`the footbridge sways noticeably whenever the wind is strong.`,
          r`it is no surprise that the footbridge sways in strong wind.`,
          r`the sway of the footbridge alarms most first-time visitors.`,
          r`building the footbridge took the village nearly four years.`,
        ],
        correctAnswer: 0,
        explanation: r`What is stretched across the gorge is the footbridge, so the main clause must begin with "the footbridge." "Building the footbridge" is an -ing action, and an action is not stretched on cables. "It" is a placeholder that refers to nothing, and "the sway" is an abstract noun that names a motion, not the bridge.`,
      },
      {
        question: r`A student checks this sentence: "Having spent a decade on the manuscript, the publication of the novel finally came in 1962." What is the error?`,
        options: [
          r`"The publication" is an abstract noun, so nothing in the clause spent the decade.`,
          r`"Having spent" should be "Spending," because the decade of writing is over.`,
          r`"Came" should be "had come," because the decade happened before 1962.`,
          r`A semicolon is needed after "manuscript" to separate the two clauses.`,
        ],
        correctAnswer: 0,
        explanation: r`The opener describes the novelist, but the first noun after the comma is the abstract "the publication," which spent no time on anything, so the clause needs the writer as its subject. Changing "Having spent" to "Spending" or "came" to "had come" leaves the modifier with nothing to describe. A semicolon cannot follow the opener, which is a phrase and not a clause.`,
      },
    ],
  },
  [r`Verb blank 20 words from its subject, plural nouns crowding the blank`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the sentence "The cost of the repairs to the three bridges damaged in the spring floods ______ the county's entire road budget," which word must the verb in the blank agree with?`,
        options: [r`repairs`, r`bridges`, r`floods`, r`cost`],
        correctAnswer: 3,
        explanation: r`Strike the prepositional phrases "of the repairs" and "to the three bridges" and the participle phrase "damaged in the spring floods," and the subject left is "cost," so the verb must be singular. "Repairs" and "bridges" sit inside prepositional phrases, and "floods" sits inside the participle phrase, so none of them can be the subject.`,
      },
      {
        question: r`The mural painted by the students who volunteered at the animal shelter last summer ______ visitors as soon as they walk into the lobby.

` + STEM,
        options: [r`greet`, r`greets`, r`have greeted`, r`are greeting`],
        correctAnswer: 1,
        explanation: r`Strike the participle phrase "painted by the students" and the "who" clause, and the sentence reads "The mural ______ visitors," so the singular "greets" is correct. "Greet," "have greeted" and "are greeting" are plural forms that agree with "students," a noun inside the phrase that describes the mural.`,
      },
    ],
  },
  [r`Agreement item: three options are plural verb forms and one is singular. What does that pattern suggest?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An agreement item offers "was," "were," "has been" and "is" for the blank. After striking the phrases, a student finds that the head noun is plural. Which option is then the only one left?`,
        options: [r`was`, r`has been`, r`were`, r`is`],
        correctAnswer: 2,
        explanation: r`Three of the options, "was," "has been" and "is," are singular, so they are wrong for the same reason once the head noun is plural. The odd one out, "were," is the only plural form and so the only one that can agree. The tense still has to be checked, but no singular form can survive.`,
      },
      {
        question: r`The schedule of the late-night buses serving the airport and both of the city's rail stations ______ on the transit authority's website.

` + STEM,
        options: [r`appear`, r`have appeared`, r`appears`, r`are appearing`],
        correctAnswer: 2,
        explanation: r`Three options are plural and only "appears" is singular, and striking "of the late-night buses serving the airport and both of the city's rail stations" shows the singular head noun "schedule." So the odd one out is right. "Appear," "have appeared" and "are appearing" all agree with "buses" or "stations."`,
      },
    ],
  },
  [r`'Each of', 'every one of', 'either of', 'neither of' + a plural noun: singular or plural verb?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Every one of the paintings that hang in the museum's east gallery ______ a label in three languages.

` + STEM,
        options: [r`carry`, r`have carried`, r`are carrying`, r`carries`],
        correctAnswer: 3,
        explanation: r`The subject is "one," so "Every one of" is singular and takes "carries." "Of the paintings" is a prepositional phrase, and "that hang in the museum's east gallery" is a clause describing the paintings. "Carry," "have carried" and "are carrying" agree with "paintings" and echo the plural verb "hang."`,
      },
      {
        question: r`Which sentence uses the verb correctly?`,
        options: [
          r`Each of the runners were given a numbered bib.`,
          r`Neither of the keys opens the cellar door.`,
          r`Either of the routes are safe in dry weather.`,
          r`Every one of the windows have been replaced.`,
        ],
        correctAnswer: 1,
        explanation: r`"Neither of the keys opens" pairs the always-singular "Neither" with a singular verb. "Each of the runners were," "Either of the routes are" and "Every one of the windows have" all let the plural noun inside the "of" phrase choose the verb, though the subjects "Each," "Either" and "one" are singular.`,
      },
    ],
  },
  [r`'The number of [plural noun]...' is the subject: which verb form?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Over the last ten years, the number of students who choose to study Latin at the two high schools ______ steadily.

` + STEM,
        options: [r`have fallen`, r`has fallen`, r`fall`, r`are falling`],
        correctAnswer: 1,
        explanation: r`"The number" is one figure and takes a singular verb, and "over the last ten years" is a span that reaches the present, so "has fallen" is correct. "Have fallen," "fall" and "are falling" are plural forms that agree with "students" and echo the plural verb "choose" in the "who" clause.`,
      },
      {
        question: r`One verb in this sentence is wrong: "The number of seabirds that nest on the island's cliffs have doubled since the rats were removed." Which change fixes it?`,
        options: [
          r`Change "nest" to "nests."`,
          r`Change "were" to "was."`,
          r`Change "doubled" to "double."`,
          r`Change "have" to "has."`,
        ],
        correctAnswer: 3,
        explanation: r`The subject is "The number," which is singular, so the main verb must be "has doubled." "Nest" correctly agrees with "seabirds" inside the "that" clause, and "were" correctly agrees with "rats." "Have double" is not a verb form, and the plural "have" would remain wrong anyway.`,
      },
    ],
  },
  [r`Group or quantity noun as the subject ('a committee of judges', 'a series of storms', 'a range of options'): which verb form?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The range of dishes offered at the night market's forty food stalls ______ visitors from towns all across the region.

` + STEM,
        options: [r`draw`, r`have drawn`, r`draws`, r`are drawing`],
        correctAnswer: 2,
        explanation: r`"The range" names one group, so it takes the singular "draws"; "of dishes" is a prepositional phrase and "offered at the night market's forty food stalls" is a participle phrase. "Draw," "have drawn" and "are drawing" are plural forms that agree with "dishes" or "stalls," which cannot be the subject.`,
      },
      {
        question: r`Which of these subjects takes a plural verb?`,
        options: [
          r`The collection of old maps`,
          r`The maps and the old atlas`,
          r`A series of short lectures`,
          r`The variety of local birds`,
        ],
        correctAnswer: 1,
        explanation: r`"The maps and the old atlas" joins two subjects with "and," which builds a plural subject. "The collection of old maps," "A series of short lectures" and "The variety of local birds" each name one group, so the plural noun after "of" does not count and each takes a singular verb.`,
      },
    ],
  },
  [r`Which tense fills 'By the time the inspectors returned in 1990, the roof ___'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`By the time the museum reopened after its two-year renovation, the curators ______ every painting in the main hall.

` + STEM,
        options: [r`have rehung`, r`will rehang`, r`rehang`, r`had rehung`],
        correctAnswer: 3,
        explanation: r`"By the time the museum reopened" fixes a past moment, and the rehanging was finished before it, so the past perfect "had rehung" is correct. "Have rehung" measures up to the present rather than up to the reopening. "Will rehang" and "rehang" place a completed past task in the future or the present.`,
      },
      {
        question: r`Which sentence uses "had" with a past participle correctly?`,
        options: [
          r`The creek had flooded the lower field in the spring of 1998.`,
          r`Since 1998, the creek had flooded the lower field four times.`,
          r`By the time the rain stopped, the creek had flooded the field.`,
          r`So far this year, the creek had flooded the lower field twice.`,
        ],
        correctAnswer: 2,
        explanation: r`The past perfect needs a later past moment to look back from, and "By the time the rain stopped" supplies one. "In the spring of 1998" is a closed past period with no second moment, so it takes the simple past. "Since 1998" and "So far this year" reach the present and take "has flooded."`,
      },
    ],
  },
}
