import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-pacing-strategy-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`The four choices are the same verb in different tenses, and each is good English on its own. Where is the answer?`]: {
    question: r`Every spring, the river floods the low fields along its banks. Farmers move their cattle to higher ground, and [they waited] until the water drains away.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`they wait`, r`they had waited`, r`they were waiting`],
    correctAnswer: 1,
    explanation: r`The verbs around the bracket set the tense: "floods," "move" and "drains" describe something that happens every spring, in the present. "They wait" matches them. "Waited," "had waited" and "were waiting" are all correct past forms on their own, but each breaks the present-tense passage.`,
  },
  [r`The choices are 'it,' 'they,' 'this' and 'one.' Where do you look to decide?`]: {
    question: r`The library received forty rare atlases last spring. Because [it is] fragile, the staff keeps them in a locked, climate-controlled room.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`this is`, r`they are`, r`one is`],
    correctAnswer: 2,
    explanation: r`The pronoun stands for "forty rare atlases," back in the first sentence, and "them" later in the sentence confirms that more than one thing is meant, so the plural "they are" is needed. "It is" and "this is" are singular, and "one is" would make only a single atlas fragile while the staff locks all of them away.`,
  },
  [r`A bracketed transition word opens a sentence. What must you read before you choose it?`]: {
    question: r`Many foods eaten around the world today were first grown in the Americas. [However,] tomatoes, potatoes and cacao all come from plants first farmed there.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`As a result,`, r`Instead,`, r`For example,`],
    correctAnswer: 3,
    explanation: r`Read the sentence before and the sentence after: the first makes a general claim and the second names three foods that fit it, so the second is a set of examples. "However" signals a contrast that is not there. "As a result" would make the three crops an effect of the first sentence, and "Instead" would make them a replacement for it.`,
  },
  [r`Before you decide which choice sounds best, what one question do you ask about the four choices?`]: {
    question: r`At a bracket, the four choices are "Meanwhile," (the original), "Therefore," "For instance," and "Even so,". The words after each one are the same. What should you check to answer it?`,
    options: [
      r`How the sentences before and after it relate`,
      r`Whether each side is a complete sentence`,
      r`Which noun is the subject of the verb`,
      r`Whether a shorter choice says the same`,
    ],
    correctAnswer: 0,
    explanation: r`Only the linking word changes from choice to choice, so the question tests a transition, and a transition is settled by how the sentences on either side relate. Checking for a complete sentence on each side is the test when only punctuation changes. Finding the subject is the test when verb forms change, and length matters only when the choices say the same thing, which these four do not.`,
  },
  [r`Three choices use a plural verb ('are,' 'were,' 'have been') and one uses a singular verb. What is tested, and what is your one job?`]: {
    question: r`The list of names on the memorial [wall grow] longer each year.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`wall are growing`, r`wall have grown`, r`wall grows`],
    correctAnswer: 3,
    explanation: r`Three choices use plural verbs and one uses a singular verb, so the question is agreement. Cross out "of names on the memorial wall" and the subject is "list," which is singular: "The list grows." "Grow," "are growing" and "have grown" all agree with "names" or "wall," nouns inside the phrases rather than the subject.`,
  },
  [r`The choices differ in two places, such as an apostrophe and a verb. How do you work through them?`]: {
    question: r`The museum and [it's gardens draws] thousands of visitors each spring.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`its gardens draw`, r`it's gardens draw`, r`its gardens draws`],
    correctAnswer: 1,
    explanation: r`Settle the apostrophe first: the gardens belong to the museum, so the possessive "its" is needed, and "it's" means "it is." That removes two choices. Then the verb: "The museum and its gardens" is a plural subject, so "draw" is right and "its gardens draws" fails.`,
  },
  [r`NO CHANGE is offered. How often is it the answer, and when do you choose it?`]: {
    question: r`Neither of the two [keys fits] the lock on the garden shed.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`keys fit`, r`keys have fit`, r`keys do fit`],
    correctAnswer: 0,
    explanation: r`The choices test agreement, and the subject is "Neither," which is singular, so "fits" is already right and NO CHANGE is the answer. "Fit," "have fit" and "do fit" are plural forms that agree with "keys," which sits inside the phrase "of the two keys." Once the original passes the rule, there is nothing else for the choices to fix.`,
  },
  [r`The original sounds stiff, like 'Had the rain stopped earlier' or 'the neighbor to whom the letter was addressed.' What do you ask?`]: {
    question: r`[Were the bridge] any narrower, the delivery trucks would not fit across it.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`Was the bridge`, r`If the bridge`, r`Being the bridge`],
    correctAnswer: 0,
    explanation: r`The original sounds formal, but it breaks no rule: "Were the bridge any narrower" is the standard inverted form of "If the bridge were any narrower," and it pairs with "would not fit." "If the bridge any narrower" has no verb, "Being the bridge" makes no sense, and "Was" is not the form used for an imagined condition.`,
  },
  [r`All four choices are grammatical and mean the same thing. Which one wins, and which choice do you test first when it is offered?`]: {
    question: r`Each version below is grammatical and gives the same facts. Which version of the sentence is best?`,
    options: [
      r`The three-day festival lasts three days each June.`,
      r`The festival lasts three days in length each June.`,
      r`The festival lasts three days each June.`,
      r`The festival lasts three days each June every year.`,
    ],
    correctAnswer: 2,
    explanation: r`All four say the same thing and all are correct sentences, so the shortest wins: "The festival lasts three days each June." "Three-day" repeats "three days," "in length" repeats what "lasts three days" already says, and "every year" repeats "each June."`,
  },
  [r`A shorter choice is available. What three checks must it pass before you take it over a longer one?`]: {
    question: r`Built in 1890, the lighthouse on Gull Rock [stands 112 feet tall] and can be seen from twenty miles away.

Which choice gives the most specific information?`,
    options: [r`NO CHANGE`, r`stands tall`, r`is tall`, r`stands quite tall`],
    correctAnswer: 0,
    explanation: r`The two shorter choices are correct sentences, but they fail the "same information" check: "stands tall" and "is tall" drop the height. "Stands quite tall" is longer and still vague. The original is the only choice that keeps the fact, so NO CHANGE is right.`,
  },
  [r`ACT English gives 50 questions in 35 minutes. How long is that per question, and where should you be at 17 minutes?`]: {
    question: r`A student keeps to the ACT English pace of 42 seconds per question. About which question should they be on when 21 minutes have gone?`,
    options: [r`Question 25`, r`Question 30`, r`Question 36`, r`Question 21`],
    correctAnswer: 1,
    explanation: r`21 minutes is 1,260 seconds, and 1,260 ÷ 42 = 30, so the student should be near question 30. "Question 25" is the 17-minute checkpoint, "Question 36" comes from dividing by 35 instead of 42, and "Question 21" assumes one question per minute.`,
  },
  [r`On your first pass, a question still has you stuck after a minute. What do you do?`]: {
    question: r`On the first pass, a student has spent a full minute on question 14 and has ruled out two of the four choices. What should they do now?`,
    options: [
      r`Leave 14 blank and come back to it on pass two`,
      r`Keep working on 14 until one choice is clearly right`,
      r`Mark the better of the two, circle 14 and move on`,
      r`Skip ahead to the rule questions near the end`,
    ],
    correctAnswer: 2,
    explanation: r`After a minute, cross out what you can, mark your best guess, circle the number and move on; the second pass is for circled questions. Leaving it blank risks running out of time with nothing marked, and there is no penalty for a wrong guess. Staying on it spends time that easier questions need, and jumping around the test breaks the read-as-you-go order.`,
  },
  [r`A question has a stem, such as 'Which choice best shows that the repair was difficult work?' How do you choose among three good sentences?`]: {
    question: r`The ranger station sits at the end of a long gravel road.

The writer wants to add a sentence after this one that shows how remote the station is. Which sentence best does that?`,
    options: [
      r`It was built by a work crew in 1936.`,
      r`The nearest town is forty miles away.`,
      r`Its green roof was replaced last summer.`,
      r`Two rangers live there from May to October.`,
    ],
    correctAnswer: 1,
    explanation: r`The goal words are "how remote." Only a town forty miles away tells the reader how far the station is from other people. The building date, the new roof and the rangers' season are all sensible details about the station, but none of them says anything about its distance from anywhere.`,
  },
  [r`'Me and my sister went,' 'could of' and 'the reason is because' all sound right. How do you check forms like these?`]: {
    question: r`The last slice of pie is to be shared between my cousin and [I].

Which choice is correct?`,
    options: [r`NO CHANGE`, r`myself`, r`me`, r`we`],
    correctAnswer: 2,
    explanation: r`"Between my cousin and I" sounds polished, but test it with a rule: drop the other person and "between I" fails, while "between me" works, because the pronoun is the object of "between." "We" is a subject form like "I," and "myself" needs an earlier "I" in the sentence to point back to.`,
  },
  [r`You spot an error and find a choice that fixes it. What must you do before moving on?`]: {
    question: r`Which version of the sentence is correct?`,
    options: [
      r`The visiting players was tired, they had driven all night.`,
      r`The visiting players were tired, they had driven all night.`,
      r`The visiting players was tired; they had driven all night.`,
      r`The visiting players were tired; they had driven all night.`,
    ],
    correctAnswer: 3,
    explanation: r`There are two problems: "players" is plural, so the verb is "were," and two complete sentences need more than a comma between them, so a semicolon is needed. "Were tired, they" fixes the verb and keeps the comma splice, and "was tired; they" fixes the joint and keeps the wrong verb. Only the version with "were" and a semicolon passes when you reread it to the period.`,
  },
  [r`'Should the writer add this sentence?' You decide the answer is No, and two choices say No. How do you pick?`]: {
    question: r`Every fall, volunteers at the Pine Hollow nature center count the hawks that fly south along the ridge. They stand on a rocky lookout from dawn until dusk and record each bird by species. Last year they counted more than nine thousand hawks in eight weeks.

The writer is considering adding this sentence at the end: "The center's gift shop sells field guides and binoculars." Should the writer make this addition?`,
    options: [
      r`Yes, because it shows where the volunteers buy their gear`,
      r`Yes, because it explains how the hawks are told apart`,
      r`No, because it repeats an earlier point about binoculars`,
      r`No, because it turns from the hawk count to the gift shop`,
    ],
    correctAnswer: 3,
    explanation: r`The paragraph is about the hawk count, and the shop is off that subject, so the verdict is No. The other No reason is false: the paragraph never mentions binoculars, so nothing is repeated. The sentence does not say the volunteers buy anything there, and it does not explain how species are told apart, so both Yes reasons misread it.`,
  },
}
