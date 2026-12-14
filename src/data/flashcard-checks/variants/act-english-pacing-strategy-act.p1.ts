import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-pacing-strategy-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The four choices are the same verb in different tenses, and each is good English on its own. Where is the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the winter of 1927, the bridge crew worked high above the frozen river. Each morning they [clear] ice from the steel beams before anyone climbed out onto them.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`will clear`, r`cleared`, r`have cleared`],
        correctAnswer: 2,
        explanation: r`The sentences around the bracket are in the simple past: "worked" and "climbed" tell a story set in 1927. "Cleared" matches them. "Clear" is present, "will clear" is future, and "have cleared" ties the action to the present, so each breaks the past-tense passage even though each is a real verb form.`,
      },
      {
        question: r`Read: "The bakers rose at four. They mixed the dough, shaped the loaves and [slide] them into the ovens by six." Which words outside the bracket show that the verb must be "slid"?`,
        options: [r`"rose," "mixed" and "shaped"`, r`"the dough" and "the loaves"`, r`"at four" and "by six"`, r`"them into the ovens"`],
        correctAnswer: 0,
        explanation: r`Tense is decided by the other verbs in the passage, and "rose," "mixed" and "shaped" are all simple past, so the bracketed verb must be "slid" to match. The nouns "the dough" and "the loaves" carry no tense. The clock times and "them into the ovens" do not say whether the action is past or present.`,
      },
    ],
  },
  [r`The choices are 'it,' 'they,' 'this' and 'one.' Where do you look to decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The clock in the old courthouse tower stopped in 1990. Last winter, volunteers cleaned and oiled [their gears], and the hands have kept time ever since.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`it's gears`, r`its gears`, r`they're gears`],
        correctAnswer: 2,
        explanation: r`The gears belong to "the clock," a singular noun in the sentence before, so the singular possessive "its" is needed. "Their" is plural and would make the gears belong to the volunteers. "It's" means "it is," and "they're" means "they are," so neither shows ownership.`,
      },
      {
        question: r`Read: "The farmers' market moved from a parking lot to Riverside Park last year. Because [they] offered more shade, more shoppers came." Which noun must the bracketed pronoun stand for, and which pronoun fits?`,
        options: [r`"farmers," so "they"`, r`"Riverside Park," so "it"`, r`"shoppers," so "they"`, r`"parking lot," so "it"`],
        correctAnswer: 1,
        explanation: r`Look back to the sentence before: the place that offered more shade is Riverside Park, the market's new home, so the pronoun is the singular "it." "They" for "farmers" or "shoppers" names people, who do not offer shade. The parking lot is where the market moved from, so it cannot be the reason shoppers came.`,
      },
    ],
  },
  [r`A bracketed transition word opens a sentence. What must you read before you choose it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`That spring was the driest the valley had seen in fifty years. [Even so,] the town asked residents to water their lawns only on weekends.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`Therefore,`, r`For instance,`, r`Similarly,`],
        correctAnswer: 1,
        explanation: r`The first sentence gives a cause, the dry spring, and the second gives what the town did because of it, so a cause-and-effect word is needed: "Therefore." "Even so" signals a contrast, as if the watering limit happened in spite of the drought. "For instance" would make the limit an example of a dry spring, and "Similarly" would make it a parallel fact.`,
      },
      {
        question: r`The first sentence is "The Ridge Trail is short and mostly flat." Which second sentence uses its transition correctly?`,
        options: [
          r`Even so, it takes most hikers a full afternoon.`,
          r`Even so, most hikers finish it in under an hour.`,
          r`Even so, it is a good choice for young children.`,
          r`Even so, the path has very few steep sections.`,
        ],
        correctAnswer: 0,
        explanation: r`"Even so" promises a contrast with the sentence before. A short, flat trail that still takes a full afternoon is a surprise, so that sentence fits. Finishing in under an hour, suiting young children and having few steep sections all follow naturally from "short and mostly flat," so they need a word like "So" or "In fact," not a contrast.`,
      },
    ],
  },
  [r`Before you decide which choice sounds best, what one question do you ask about the four choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At a bracket, the four choices are "its," "it's," "their" and "they're." The words around them are the same. What is the question testing?`,
        options: [
          r`Whether each side is a complete sentence`,
          r`How this sentence relates to the last`,
          r`Which choice says it in the fewest words`,
          r`A pronoun and whether it shows ownership`,
        ],
        correctAnswer: 3,
        explanation: r`Only the pronoun and its apostrophe change, so the question tests which noun the pronoun stands for and whether it shows possession. A complete sentence on each side is the check when only punctuation changes. How sentences relate is the check for linking words, and length matters only when the choices mean the same thing, which these four do not.`,
      },
      {
        question: r`Which set of four choices tests sentence boundaries, where your check is whether a complete sentence sits on each side?`,
        options: [
          r`was / were / is / have been`,
          r`rain; the / rain, the / rain. The / rain the`,
          r`However, / Thus, / Also, / For example,`,
          r`its / it's / their / they're`,
        ],
        correctAnswer: 1,
        explanation: r`In the set built on "rain," the words stay the same and only the punctuation between "rain" and "the" changes, which is the sign of a sentence-boundary question. The set of verb forms tests agreement or tense. The linking words test a transition, and the pronoun set tests pronouns and possession.`,
      },
    ],
  },
  [r`Three choices use a plural verb ('are,' 'were,' 'have been') and one uses a singular verb. What is tested, and what is your one job?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The flowers in the window box on the third-floor [balcony needs] water every morning in July.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`balcony need`, r`balcony has needed`, r`balcony is needing`],
        correctAnswer: 1,
        explanation: r`Here three choices are singular and one is plural, so this is agreement again. Cross out "in the window box on the third-floor balcony" and the subject is "flowers," which is plural: "The flowers need water." "Needs," "has needed" and "is needing" all agree with "box" or "balcony," nouns inside the phrase.`,
      },
      {
        question: r`In "The sound of the drums from the three marching bands [were] heard across the valley," which word must the bracketed verb agree with?`,
        options: [r`bands`, r`drums`, r`valley`, r`sound`],
        correctAnswer: 3,
        explanation: r`Cross out the phrases "of the drums" and "from the three marching bands," and the subject left is "sound," which is singular, so the verb should be "was." "Drums" and "bands" sit inside the phrases and only seem to be the subject because they are near the verb. "Valley" comes after the verb, in a phrase of its own.`,
      },
    ],
  },
  [r`The choices differ in two places, such as an apostrophe and a verb. How do you work through them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The coach, along with her two [assistants plan] the practice schedule each week.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`assistants, plan`, r`assistants, plans`, r`assistants plans`],
        correctAnswer: 2,
        explanation: r`Settle the comma first: "along with her two assistants" opens with a comma, so it must close with one, which removes the two choices without a comma. Then the verb: the subject is "coach," which is singular, because "along with" does not join subjects the way "and" does. Of the two choices left, only "assistants, plans" has the singular verb.`,
      },
      {
        question: r`In "Neither of the [hikers, were] ready for the storm," a student picks "hikers, was." Which problem is still left?`,
        options: [
          r`The verb should agree with "hikers," not "Neither"`,
          r`The sentence needs a semicolon after "hikers"`,
          r`The comma still splits the subject from its verb`,
          r`Neither takes a plural verb in formal English`,
        ],
        correctAnswer: 2,
        explanation: r`The choices differ in two places, and the student settled only one. "Was" fixes the verb, since "Neither" is singular, but the comma still separates the subject from its verb, so "hikers was" is the answer. The verb does not agree with "hikers," "Neither" is not plural, and a semicolon needs a complete sentence on each side.`,
      },
    ],
  },
  [r`NO CHANGE is offered. How often is it the answer, and when do you choose it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has chosen NO CHANGE on four of the last five questions. On the next one, the original passes the rule the choices test, and no other choice says it in fewer words. What should the student do?`,
        options: [
          r`Choose NO CHANGE, since it is right as often as any`,
          r`Pick another choice, since NO CHANGE is now overused`,
          r`Look for a second error the choices might be hiding`,
          r`Choose the shortest of the three other choices`,
        ],
        correctAnswer: 0,
        explanation: r`NO CHANGE is right about as often as any other choice, and each question is decided on its own, so a passing original is the answer however many came before it. Avoiding it because of a streak is the "never choose it" mistake. Hunting for a hidden error wastes time on a problem the choices never offer to fix, and shortest only breaks ties among choices that work.`,
      },
      {
        question: r`The pair of hiking boots by the back door [belong] to my aunt.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`belongs`, r`are belonging`, r`have belonged`],
        correctAnswer: 1,
        explanation: r`The original sounds fine because "boots" and "door" sit next to the verb, which is the other way to lose points on NO CHANGE: trusting the ear. Test it: the subject is "pair," which is singular, so the verb is "belongs." "Belong," "are belonging" and "have belonged" all agree with "boots."`,
      },
    ],
  },
  [r`The original sounds stiff, like 'Had the rain stopped earlier' or 'the neighbor to whom the letter was addressed.' What do you ask?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence is correct?`,
        options: [
          r`Should you needing a ride, call the front desk by noon.`,
          r`Should you needed a ride, call the front desk by noon.`,
          r`Should you to need a ride, call the front desk by noon.`,
          r`Should you need a ride, call the front desk by noon.`,
        ],
        correctAnswer: 3,
        explanation: r`"Should you need a ride" sounds formal, but it is a correct way to say "If you need a ride," and it breaks no rule. "Should" is always followed by the base form of a verb, so "needing," "needed" and "to need" each break a rule you can name.`,
      },
      {
        question: r`A student changes "Not until the rain stopped did the game resume" to "Not until the rain stopped the game resumed," because the original sounds odd. What is the best evaluation?`,
        options: [
          r`Wrong: the original is a correct inverted form`,
          r`Right: "did" is never used in a statement`,
          r`Right: the original has two main verbs`,
          r`Wrong: the change creates a comma splice`,
        ],
        correctAnswer: 0,
        explanation: r`A sentence that opens with "Not until" puts "did" before the subject, so the original is correct formal English and the change breaks it. "Did" is used in statements like this one, and "did ... resume" is a single verb, not two. The change is wrong, but not because of a comma splice: there is no comma at all.`,
      },
    ],
  },
  [r`All four choices are grammatical and mean the same thing. Which one wins, and which choice do you test first when it is offered?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sentence reads "The rooster crows every morning at sunrise in the early hours of the day." The words "in the early hours of the day" are underlined, and "DELETE the underlined portion" is offered. What should you do?`,
        options: [
          r`Delete them: the sentence still works and loses nothing`,
          r`Keep them: they tell the reader when the rooster crows`,
          r`Keep them: deleting them leaves a fragment`,
          r`Delete only "of the day" and keep the rest`,
        ],
        correctAnswer: 0,
        explanation: r`Test DELETE first: "The rooster crows every morning at sunrise" is a complete sentence, and "at sunrise" already says when, so nothing is lost. The underlined words repeat that time rather than add it. Cutting only "of the day" leaves a shorter repetition, and no fragment is created.`,
      },
      {
        question: r`The two old friends [shared a mutual] love of silent films.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`shared a`, r`mutually shared a`, r`shared a common`],
        correctAnswer: 1,
        explanation: r`All four choices say that both friends loved silent films, and all are grammatical, so the shortest wins. "Shared" already means that both have it, so "mutual," "mutually" and "common" each repeat that idea. "Shared a" says it once.`,
      },
    ],
  },
  [r`A shorter choice is available. What three checks must it pass before you take it over a longer one?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The swing bridge over the canal opened [many years ago].

Which choice gives the most precise date for the opening?`,
        options: [r`NO CHANGE`, r`on May 4, 1932`, r`in the 1930s`, r`in spring`],
        correctAnswer: 1,
        explanation: r`The stem sets a goal, the most precise date, so length does not decide. Only "on May 4, 1932" gives a day, a month and a year. "Many years ago," "in the 1930s" and "in spring" are shorter or similar in length, but each leaves the date vague.`,
      },
      {
        question: r`A student picks "DELETE the bracketed portion" in "The hikers [who reached the summit] signed a notebook kept in a metal box," because it is the shortest choice. Which check does that choice fail?`,
        options: [
          r`It drops which hikers signed the notebook`,
          r`It leaves the sentence without a main verb`,
          r`It ignores a goal set in the question stem`,
          r`It joins two sentences with only a comma`,
        ],
        correctAnswer: 0,
        explanation: r`"The hikers signed a notebook kept in a metal box" is still a sentence, but it no longer says which hikers signed, so it fails the "same information" check. "Signed" is still the main verb, the question has no stem with a goal, and no comma joins two sentences.`,
      },
    ],
  },
  [r`ACT English gives 50 questions in 35 minutes. How long is that per question, and where should you be at 17 minutes?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At the ACT English pace of 42 seconds per question, how long should a block of 10 questions take?`,
        options: [r`4.2 minutes`, r`10 minutes`, r`7 minutes`, r`3.5 minutes`],
        correctAnswer: 2,
        explanation: r`10 questions at 42 seconds each is 420 seconds, and 420 ÷ 60 = 7 minutes. "4.2 minutes" treats 420 seconds as if a minute had 100 seconds. "10 minutes" assumes one minute per question, and "3.5 minutes" divides 35 minutes by 10 instead.`,
      },
      {
        question: r`A student has just reached question 40 of the English section. At 42 seconds per question, about how many minutes should have gone?`,
        options: [r`40 minutes`, r`16.8 minutes`, r`35 minutes`, r`28 minutes`],
        correctAnswer: 3,
        explanation: r`40 questions at 42 seconds is 1,680 seconds, and 1,680 ÷ 60 = 28 minutes. "40 minutes" assumes one minute per question, "16.8 minutes" divides the seconds by 100 instead of 60, and "35 minutes" is the time for the whole section, not for 40 questions.`,
      },
      {
        question: r`A student finishes the first pass through all 50 English questions in 30 minutes, with 5 questions circled. If the time that is left is split evenly, how long does each circled question get?`,
        options: [r`60 seconds`, r`42 seconds`, r`300 seconds`, r`100 seconds`],
        correctAnswer: 0,
        explanation: r`35 − 30 = 5 minutes are left, which is 300 seconds, and 300 ÷ 5 = 60 seconds each. "42 seconds" is the normal pace, not the time left. "300 seconds" forgets to share the time among the five questions, and "100 seconds" treats 5 minutes as 500 seconds.`,
      },
      {
        question: r`When 20 minutes have gone, a student has just finished question 25. At 42 seconds per question, how far ahead of or behind pace are they?`,
        options: [r`2.5 minutes ahead`, r`2.5 minutes behind`, r`5 minutes ahead`, r`3 minutes behind`],
        correctAnswer: 1,
        explanation: r`25 questions at 42 seconds is 1,050 seconds, or 17.5 minutes, so the student should have reached question 25 at 17.5 minutes and is 2.5 minutes behind. "Ahead" flips the comparison. "5 minutes ahead" assumes one question per minute, and "3 minutes behind" uses the rounded 17-minute checkpoint instead of the exact time.`,
      },
      {
        question: r`A student spends 20 seconds on each of 30 rule questions in the English section. How many minutes of the 35 are left for the other 20 questions?`,
        options: [r`14 minutes`, r`25 minutes`, r`10 minutes`, r`15 minutes`],
        correctAnswer: 1,
        explanation: r`30 × 20 = 600 seconds, which is 10 minutes, and 35 − 10 = 25 minutes are left for the other 20 questions. "10 minutes" is the time already spent. "14 minutes" is what 20 questions take at the normal 42-second pace, and "15 minutes" subtracts 20 minutes from 35 as if each rule question took 40 seconds.`,
      },
      {
        question: r`With 8 minutes left in the English section, a student still has 16 questions to answer. How many seconds can each one get?`,
        options: [r`42 seconds`, r`50 seconds`, r`60 seconds`, r`30 seconds`],
        correctAnswer: 3,
        explanation: r`8 minutes is 480 seconds, and 480 ÷ 16 = 30 seconds per question. "42 seconds" is the normal pace, which the student can no longer afford. "50 seconds" treats 8 minutes as 800 seconds, and "60 seconds" assumes a full minute for each.`,
      },
    ],
  },
  [r`On your first pass, a question still has you stuck after a minute. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`With 30 seconds left in the English section, a student has five questions at the end that they have not read. What is the best move?`,
        options: [
          r`Leave them blank so wrong answers do not count against`,
          r`Fill in a guess for all five before time is called`,
          r`Read the first one carefully and leave the rest blank`,
          r`Spend the time checking answers already marked`,
        ],
        correctAnswer: 1,
        explanation: r`There is no penalty for a wrong answer, so a guess can only gain points and a blank never does: mark all five. Leaving them blank to avoid wrong answers misreads the scoring. Reading one carefully still leaves four blanks, and rechecking marked answers gains less than five free guesses.`,
      },
      {
        question: r`A student finishes the first pass with six minutes left and three circled questions. How should they use the six minutes?`,
        options: [
          r`Reread the whole passage from the start`,
          r`Recheck every NO CHANGE answer they chose`,
          r`Return to the three circled questions`,
          r`Change any answer that now feels uncertain`,
        ],
        correctAnswer: 2,
        explanation: r`The second pass is for the circled questions, the ones that needed more than a minute, so the time goes there. Rereading the whole passage spends the six minutes on questions already settled. NO CHANGE answers need no special recheck, and changing answers on a feeling undoes work that was done with a rule.`,
      },
    ],
  },
  [r`A question has a stem, such as 'Which choice best shows that the repair was difficult work?' How do you choose among three good sentences?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Grandpa's 1965 pickup truck still runs.

The writer wants to add a sentence that shows the truck has been well cared for. Which sentence best does that?`,
        options: [
          r`It is painted a bright shade of turquoise.`,
          r`He bought it new the year he married.`,
          r`It can carry a full load of firewood.`,
          r`He waxes it and checks the oil every week.`,
        ],
        correctAnswer: 3,
        explanation: r`The goal words are "well cared for," and only weekly waxing and oil checks describe care. The paint color, the year it was bought and the size of the load it can carry are all reasonable details about a truck, but none of them shows anyone looking after it.`,
      },
      {
        question: r`The outdoor concert was moved into the school gym at the last minute.

The writer wants to add a sentence that explains why the concert was moved. Which sentence best does that?`,
        options: [
          r`The orchestra played a dazzling piece by Ravel.`,
          r`A thunderstorm was forecast for that evening.`,
          r`More than three hundred people filled the gym.`,
          r`The gym had been freshly painted that week.`,
        ],
        correctAnswer: 1,
        explanation: r`The goal word is "why," and only a forecast thunderstorm gives a reason to bring an outdoor concert inside. The dazzling Ravel piece is the most interesting sentence, which is the trap, but it says nothing about the move. The size of the crowd and the fresh paint describe the gym, not the cause.`,
      },
    ],
  },
  [r`'Me and my sister went,' 'could of' and 'the reason is because' all sound right. How do you check forms like these?`]: {
    kind: 'concept',
    more: [
      {
        question: r`If we had left ten minutes earlier, we [could of] caught the last ferry to the island.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`could had`, r`could be`, r`could have`],
        correctAnswer: 3,
        explanation: r`"Could of" is how "could've" sounds in speech, but "of" is never a verb, so the written form is "could have caught." "Could" is always followed by a base form, which rules out "could had," and "could be caught the last ferry" is not a sentence at all.`,
      },
      {
        question: r`[Her and Jamal] painted the mural that now covers the hallway outside the gym.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`Jamal and her`, r`She and Jamal`, r`Herself and Jamal`],
        correctAnswer: 2,
        explanation: r`Drop the other person: "Her painted the mural" fails, and "She painted the mural" works, because the pronoun is part of the subject. "Jamal and her" only changes the order and keeps the object form. "Herself" needs an earlier "she" in the sentence to point back to.`,
      },
    ],
  },
  [r`You spot an error and find a choice that fixes it. What must you do before moving on?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The keys to the old [barn, is] hanging on a nail beside the kitchen door.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`barn, are`, r`barn is`, r`barn are`],
        correctAnswer: 3,
        explanation: r`There are two errors: the subject "keys" is plural, so the verb is "are," and no comma may separate the subject from its verb. "Barn, are" fixes the verb and keeps the comma, and "barn is" removes the comma and keeps the wrong verb. Reread each to the period and only "barn are" passes both checks.`,
      },
      {
        question: r`A student fixes the verb in "Each of the runners [were tired, they] had run ten miles" by choosing "was tired, they." What does rereading to the period show?`,
        options: [
          r`The verb should agree with "runners" instead`,
          r`The sentence now has no subject for "was"`,
          r`Nothing: the choice fixes the only error`,
          r`The comma still joins two complete sentences`,
        ],
        correctAnswer: 3,
        explanation: r`"Was" is right, since "Each" is singular, but "Each of the runners was tired" and "they had run ten miles" are both complete sentences, and a comma alone cannot join them. The verb should not agree with "runners," which sits inside a phrase, and "Each" is a subject for "was," so the only problem left is the comma splice.`,
      },
    ],
  },
  [r`'Should the writer add this sentence?' You decide the answer is No, and two choices say No. How do you pick?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Harlow Street library began lending tools in 2018. Residents can borrow drills, ladders and garden shears for a week at a time. Last year, more than two thousand tools went out. Many borrowers say the program saved them from buying equipment they would use only once.

The writer is considering deleting the last sentence. Should the writer make this deletion?`,
        options: [
          r`Yes, because it repeats the number of tools lent last year`,
          r`Yes, because it moves away from the library's tool program`,
          r`No, because it shows how the program helps the residents`,
          r`No, because it lists the kinds of tools a person can borrow`,
        ],
        correctAnswer: 2,
        explanation: r`The sentence shows what the program does for borrowers, so it belongs and the verdict is No. The other No reason is false: the sentence lists no tools; the second sentence does that. It does not repeat the number lent last year, and it stays on the tool program, so both Yes reasons misdescribe it.`,
      },
      {
        question: r`Few jobs are as harsh as running the weather station on Mount Calder. The station sits at 6,200 feet, and the staff must climb an outside ladder twice a day to read the instruments, whatever the weather.

The writer is considering adding this sentence at the end: "In winter, gusts there often top 100 miles per hour." Should the writer make this addition?`,
        options: [
          r`Yes, because it supports the claim that the job is harsh`,
          r`Yes, because it explains how the instruments measure wind`,
          r`No, because it repeats the station's height given earlier`,
          r`No, because it shifts the focus away from the station staff`,
        ],
        correctAnswer: 0,
        explanation: r`The paragraph claims the job is harsh, and 100-mile-per-hour gusts on an outside ladder support that claim, so the verdict is Yes. The other Yes reason is false: the sentence reports wind speed but says nothing about how it is measured. It does not repeat the height, and it stays on the conditions the staff work in.`,
      },
    ],
  },
}
