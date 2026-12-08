import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-sentence-structure-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const checks: Record<string, CardCheck> = {
  [r`Sentence opens with a descriptive phrase ('Having restocked the shelves before dawn,') and the blank is the entire main clause`]: {
    question: r`Having walked the full length of the abandoned rail line twice in one week, ______

` + STEM,
    options: [
      r`the surveyor's report recommended turning the line into a bike path.`,
      r`it seemed wise to the surveyor to turn the line into a bike path.`,
      r`the surveyor recommended turning the old line into a bike path.`,
      r`turning the line into a bike path was what the surveyor advised.`,
    ],
    correctAnswer: 2,
    explanation: r`Only a person can have walked the rail line, so the first noun after the comma must be "the surveyor." In "the surveyor's report recommended," the subject is "report," which walked nowhere. The placeholder "it" refers to nothing, and "turning the line" is an action, not the walker.`,
  },
  [r`Opener describes a person, and an option begins with that person's name as a possessive ('Mendez's survey...'). Why is it wrong?`]: {
    question: r`Raised on a sheep farm in the high desert and trained as a veterinarian in the city, ______

` + STEM,
    options: [
      r`Ortega now studies diseases that pass between livestock and wildlife.`,
      r`Ortega's research covers diseases that pass between livestock and wildlife.`,
      r`the research of Ortega covers diseases that pass between livestock and wildlife.`,
      r`the diseases Ortega studies pass between livestock and the local wildlife.`,
    ],
    correctAnswer: 0,
    explanation: r`Only a person can be raised on a farm and trained as a veterinarian, so the subject must be "Ortega" itself. In "Ortega's research covers," the possessive only labels "research," which is the real subject and was never raised anywhere. "The research of Ortega" has the same subject in another form, and "the diseases Ortega studies" makes the diseases the veterinarian.`,
  },
  [r`Opener describes a thing that people act on ('Carved from a single block of oak,'). Which main clause works?`]: {
    question: r`Cast in bronze from a clay model that the sculptor destroyed after the pour, ______

` + STEM,
    options: [
      r`the city council installed the statue in the main square in 1908.`,
      r`installing the statue in the main square took the council until 1908.`,
      r`it was 1908 before the council installed the statue in the main square.`,
      r`the statue was installed in the main square by the city council in 1908.`,
    ],
    correctAnswer: 3,
    explanation: r`The thing cast in bronze is the statue, so the clause must begin with "the statue," which here needs the passive "was installed." The active clause beginning "the city council" says the council was cast in bronze. "Installing the statue" is an action and "it" is a placeholder, and neither was cast.`,
  },
  [r`After an opening modifier, options that begin with the placeholder 'it', an abstract noun ('the discovery'), or an -ing word ('measuring the wall')`]: {
    question: r`Grown in the shade of taller trees and picked only by hand, ______

` + STEM,
    options: [
      r`the price of the estate's coffee runs to twice the regional average.`,
      r`the estate's coffee sells for twice the regional average price.`,
      r`it is no surprise that the estate's coffee sells for twice the average.`,
      r`selling the estate's coffee brings in twice the regional average price.`,
    ],
    correctAnswer: 1,
    explanation: r`What was grown and picked is the coffee, so the main clause must begin with "the estate's coffee." "The price" is an abstract noun, and a price is not grown in shade. "It" is a placeholder that refers to nothing, and "selling the estate's coffee" is an action, not the crop.`,
  },
  [r`Verb blank 20 words from its subject, plural nouns crowding the blank`]: {
    question: r`The stack of field notebooks, sketches, and pressed plants that the botanist left to the college in her will ______ in a single locked cabinet in the library basement.

` + STEM,
    options: [r`are kept`, r`is kept`, r`have been kept`, r`were kept`],
    correctAnswer: 1,
    explanation: r`Strike "of field notebooks, sketches, and pressed plants" and the "that" clause, and the sentence reads "The stack ______ in a single locked cabinet," so the singular "is kept" is correct. "Are kept," "have been kept" and "were kept" are plural forms that agree with the listed nouns or with "plants" beside the blank.`,
  },
  [r`Agreement item: three options are plural verb forms and one is singular. What does that pattern suggest?`]: {
    question: r`The handwritten labels on the top drawer of the museum's oldest specimen cabinet ______ the initials of the collector who founded the museum.

` + STEM,
    options: [r`bears`, r`bear`, r`has borne`, r`is bearing`],
    correctAnswer: 1,
    explanation: r`Here three options are singular and one is plural, so the lone plural "bear" is the odd one out, and it matches the head noun "labels" once "on the top drawer of the museum's oldest specimen cabinet" is struck. "Bears," "has borne" and "is bearing" all agree with "drawer" or "cabinet," nouns inside prepositional phrases.`,
  },
  [r`'Each of', 'every one of', 'either of', 'neither of' + a plural noun: singular or plural verb?`]: {
    question: r`Either of the two trails that climb the eastern face of the ridge ______ hikers to the summit hut in about four hours.

` + STEM,
    options: [r`brings`, r`bring`, r`have brought`, r`are bringing`],
    correctAnswer: 0,
    explanation: r`The subject is "Either," which is always singular; "of the two trails" is a prepositional phrase and "that climb the eastern face" is a clause describing the trails. "Brings" agrees. "Bring," "have brought" and "are bringing" are plural forms that agree with "trails" and echo the plural verb "climb."`,
  },
  [r`'The number of [plural noun]...' is the subject: which verb form?`]: {
    question: r`The number of languages spoken in the city's public schools, which enroll students from more than sixty countries, ______ the district's translation budget every year.

` + STEM,
    options: [r`strain`, r`have strained`, r`strains`, r`are straining`],
    correctAnswer: 2,
    explanation: r`"The number" is one figure, so it takes the singular "strains"; "of languages" is a prepositional phrase and the "which" clause describes the schools. "Strain," "have strained" and "are straining" are plural forms that agree with "languages" or "countries," and the plural verb "enroll" makes them sound right.`,
  },
  [r`Group or quantity noun as the subject ('a committee of judges', 'a series of storms', 'a range of options'): which verb form?`]: {
    question: r`A series of letters exchanged by the two astronomers over four decades ______ how often they disagreed about the ages of the oldest stars.

` + STEM,
    options: [r`reveal`, r`have revealed`, r`are revealing`, r`reveals`],
    correctAnswer: 3,
    explanation: r`"A series" names one group, so it takes the singular "reveals"; "of letters" is a prepositional phrase and "exchanged by the two astronomers" is a participle phrase. "Reveal," "have revealed" and "are revealing" are plural forms that agree with "letters" or "astronomers," neither of which is the subject.`,
  },
  [r`Which tense fills 'By the time the inspectors returned in 1990, the roof ___'?`]: {
    question: r`By the time the rescue boat reached the stranded hikers, the river ______ more than two meters above its normal level.

` + STEM,
    options: [r`had swelled`, r`swells`, r`has swelled`, r`will swell`],
    correctAnswer: 0,
    explanation: r`"By the time the rescue boat reached" fixes a past moment, and the river's rise was complete before it, so the past perfect "had swelled" is correct. "Has swelled" measures up to the present, not up to the moment the boat arrived. "Swells" and "will swell" put a finished past event in the present or the future.`,
  },
  [r`'Since the quota was introduced in 2012, the stock ___' — which tense?`]: {
    question: r`Since the town replaced its streetlights with LED fixtures in 2015, its yearly lighting bill ______ by almost half.

` + STEM,
    options: [r`shrank`, r`had shrunk`, r`has shrunk`, r`shrinks`],
    correctAnswer: 2,
    explanation: r`"Since…2015" opens a span that runs from 2015 to the present, so the present perfect "has shrunk" is correct. "Shrank" is simple past, which would close the period that "since" keeps open. "Had shrunk" needs a later past moment to look back from, and "shrinks" cannot reach back to 2015.`,
  },
  [r`A closed past period ('in 1834', 'in the two years after the vote') with no link to the present: which tense?`]: {
    question: r`In the three winters after the new breakwater was completed, ice ______ the lower harbor to shipping only twice.

` + STEM,
    options: [r`has closed`, r`closed`, r`had closed`, r`closes`],
    correctAnswer: 1,
    explanation: r`"In the three winters after the new breakwater was completed" is a closed past period with no link to the present, so the simple past "closed" is correct. "Has closed" needs a span that reaches now, and "had closed" needs a later past moment that the sentence never gives. "Closes" puts a finished count in the present.`,
  },
  [r`Series item blank after 'asked the volunteers to sort..., to label..., and ___'`]: {
    question: r`The museum's guidelines ask visitors to leave large bags at the front desk, to silence their phones in the galleries, and ______ from touching the frames.

` + STEM,
    options: [r`to refrain`, r`refraining`, r`they refrain`, r`the refraining`],
    correctAnswer: 0,
    explanation: r`The frame is "ask visitors," and the first two items are "to leave" and "to silence," so the third must be the infinitive "to refrain." "Refraining" is an -ing word that cannot follow "ask visitors." "They refrain" starts a new clause inside the list, and "the refraining" is a noun that matches nothing.`,
  },
  [r`Series of past-tense verbs ('The pilot checked..., radioed..., and ___'). Why do 'was circling' and 'would circle' fail?`]: {
    question: r`Before the storm reached the coast, the harbor master closed the breakwater gate, moved the smaller boats inland, and ______ the fuel dock at the end of the pier.

` + STEM,
    options: [r`was locking`, r`locked`, r`would lock`, r`locking`],
    correctAnswer: 1,
    explanation: r`The frame is "the harbor master," and the first two verbs are the simple past "closed" and "moved," so the third is "locked." "Was locking" and "would lock" are real past forms but change the form of the list. "Locking" is a participle and cannot be the third verb of the subject.`,
  },
  [r`Sentence opens with a place phrase: 'Inside the cellar ___ the barrels of last year's cider.'`]: {
    question: r`Along the north wall of the old customs house, beneath a row of narrow windows, ______ three iron rings that once held the mooring lines of barges.

` + STEM,
    options: [r`hangs`, r`has hung`, r`is hanging`, r`hang`],
    correctAnswer: 3,
    explanation: r`The sentence is inverted. Turned round, it reads "Three iron rings…hang along the north wall," so the subject is the plural "rings" and the verb is "hang." "Hangs," "has hung" and "is hanging" are singular forms that agree with "wall," "house" or "row," each of which sits inside a prepositional phrase.`,
  },
  [r`'Neither the coaches nor the referee ___': which subject controls the verb?`]: {
    question: r`At the end of each school year, either the two elected student representatives or the principal ______ the closing speech at the graduation ceremony.

` + STEM,
    options: [r`deliver`, r`have delivered`, r`delivers`, r`are delivering`],
    correctAnswer: 2,
    explanation: r`With "either…or," the verb agrees with the nearer subject, the singular "principal," so "delivers" is correct. "Deliver," "have delivered" and "are delivering" are plural forms that agree with "representatives," the farther half of the pair. "Each school year" also calls for a habitual present, not a present perfect.`,
  },
  [r`'The pilot, along with three engineers and a navigator, ___': singular or plural verb?`]: {
    question: r`The ship's captain, in addition to the six deckhands who had signed on in Lisbon, ______ enough Portuguese to bargain with the harbor officials.

` + STEM,
    options: [r`speak`, r`have spoken`, r`speaks`, r`are speaking`],
    correctAnswer: 2,
    explanation: r`"In addition to" does not build a compound subject, so strike the phrase between the commas: "The ship's captain ______ enough Portuguese." The singular "speaks" agrees. "Speak," "have spoken" and "are speaking" are plural forms that count the six deckhands as part of the subject.`,
  },
  [r`'Every one of the five wells ___ dry since the drought began': two checks stacked on one blank`]: {
    question: r`Every one of the three lighthouses on the cape ______ without a resident keeper since the coast guard closed its last staffed station in 1990.

` + STEM,
    options: [r`has operated`, r`have operated`, r`operated`, r`operates`],
    correctAnswer: 0,
    explanation: r`"Every one of" is singular, and "since…1990" is a span that reaches the present, so the verb must be singular and present perfect: "has operated." "Have operated" fails on number. "Operated" and "operates" pass on number but fail on tense, because neither covers a span from 1990 to now.`,
  },
  [r`'Not only for X but also ___' / 'less for X than ___' — what must follow the second half?`]: {
    question: r`Visitors to the observatory can either buy a ticket at the gate on the night of a viewing or ______ one online up to a week in advance.

` + STEM,
    options: [r`reserving`, r`to reserve`, r`they reserve`, r`reserve`],
    correctAnswer: 3,
    explanation: r`After "either" comes the base verb "buy," so after "or" must come the same form: "reserve." "Reserving" switches to an -ing word and "to reserve" to an infinitive, so the halves no longer match. "They reserve" begins a new clause in the second half of a pair whose first half is a bare verb.`,
  },
  [r`'thanked the crew not only for its speed but also ___': why does 'its care' fail when 'for its care' works?`]: {
    question: r`The critics admired the orchestra not only for its precision but also ______ it brought to a symphony the players had learned in a single week.

` + STEM,
    options: [r`the energy`, r`for the energy`, r`because of the energy`, r`with the energy`],
    correctAnswer: 1,
    explanation: r`"For" stands after "not only," so it belongs to the first half alone and must be repeated after "but also": "for the energy." "The energy" drops the preposition, which would carry over only if it stood before the pair. "Because of the energy" has the right sense in the wrong form, and "with the energy" uses a preposition the first half does not.`,
  },
}
