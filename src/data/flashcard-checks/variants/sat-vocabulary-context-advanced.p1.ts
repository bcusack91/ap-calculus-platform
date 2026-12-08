import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-vocabulary-context-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The sentence defines the blank after a colon or dash. How do you use that definition?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The botanists' study centers on the plant's ______, its ability to grow a complete new stem from a single fragment of root left in the soil.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`germination`, r`pollination`, r`dormancy`, r`regeneration`],
        correctAnswer: 3,
        explanation: r`The appositive after the comma defines the noun: growing a whole new stem from a root fragment is 'regeneration.' 'Germination' is the near miss, but it means sprouting from a seed, and the definition specifies a fragment of root. 'Pollination' and 'dormancy' describe reproduction and rest, neither of which the definition mentions.`,
      },
      {
        question: r`In the trial, the new syrup merely ______ the illness, that is, it eased the cough and the fever while leaving the infection itself untouched.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`cured`, r`alleviated`, r`aggravated`, r`diagnosed`],
        correctAnswer: 1,
        explanation: r`The clause after 'that is' is the contract: the syrup eased the symptoms and left the infection 'untouched.' 'Alleviated' (made less severe) fits both parts. 'Cured' points the right way but breaks the second part, because a cure ends the infection. 'Aggravated' reverses 'eased,' and 'diagnosed' describes identifying an illness, not treating it.`,
      },
    ],
  },
  [r`A defined blank has two options that point the right way, one of them harsher or more final than the other. Which do you take?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Mira's review of the novel is ______: she grants that the plot is gripping, but she spends most of the piece on its flat dialogue and its careless ending.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`critical`, r`scathing`, r`glowing`, r`admiring`],
        correctAnswer: 0,
        explanation: r`The definition gives one concession and mostly complaints, so the review is 'critical.' 'Scathing' points the same way but is harsher than the definition allows, because a scathing review would not grant that the plot is gripping. 'Glowing' and 'admiring' keep only the concession and ignore most of the piece.`,
      },
      {
        question: r`The survey of the valley ______ the idea that the lake was once much larger, that is, the old shoreline sediments fit that history, though seasonal floods could also have laid them down.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`establishes`, r`refutes`, r`supports`, r`ignores`],
        correctAnswer: 2,
        explanation: r`The clause after 'that is' says the sediments 'fit' the larger-lake history while another cause remains possible, so the survey 'supports' the idea. 'Establishes' points the right way but claims proof, which the flood possibility forbids. 'Refutes' reverses 'fit that history,' and 'ignores' contradicts a survey that tested the idea.`,
      },
    ],
  },
  [r`Two choices both 'basically mean useless' on a colon-defined blank. How do you split them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A hiking club asked only its own members whether the town should build more trails, and 90 percent said yes. Nobody disputes the count. The result is ______: it accurately reports what one interested group thinks and says little about the town as a whole.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`miscalculated`, r`unverifiable`, r`unrepresentative`, r`contradictory`],
        correctAnswer: 2,
        explanation: r`The colon names the defect: an accurate count of one group that 'says little about the town.' That is a sampling problem, so the result is 'unrepresentative.' 'Miscalculated' attacks the arithmetic, which 'nobody disputes,' and 'unverifiable' is ruled out by the same phrase. Nothing in the result contradicts itself.`,
      },
      {
        question: r`The new translation renders every sentence of the poem correctly, and scholars have found no mistranslated word. Readers still find it lifeless: the jokes fall flat and the rhythm of the verse is gone. The translation is faithful but ______.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`inaccurate`, r`abridged`, r`unfaithful`, r`stilted`],
        correctAnswer: 3,
        explanation: r`The defect the text names is style, not content: jokes that fall flat and lost rhythm in a correct translation, so it is 'stilted' (stiff and unnatural). 'Inaccurate' and 'unfaithful' attack accuracy, which 'no mistranslated word' and 'faithful' rule out. 'Abridged' attacks completeness, and every sentence is rendered.`,
      },
    ],
  },
  [r`The sentence reads '...has served to ______ the problem rather than to end it.' What does the scaffold tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The renovation was meant to end the library's noise complaints. Patrons still report noise, but now only from the children's corner, where the old floor remains. The renovation has served to ______ the problem rather than to solve it.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`eliminate`, r`confine`, r`spread`, r`explain`],
        correctAnswer: 1,
        explanation: r`The problem continues but in one corner only, a narrower change, so the renovation served to 'confine' it. 'Eliminate' is a synonym of the rejected 'solve.' 'Spread' reverses the narrowing, and 'explain' says nothing about the change in where the noise is heard.`,
      },
      {
        question: r`The editor did not cut the critic's harshest paragraph. She kept every point it made but replaced each insult with a plain statement of the fault. She chose to ______ the paragraph rather than remove it.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`tone down`, r`delete`, r`sharpen`, r`publish`],
        correctAnswer: 0,
        explanation: r`The paragraph stays with every point, and only its harshness is reduced, so she chose to 'tone down' the paragraph. 'Delete' is a synonym of the rejected 'remove.' 'Sharpen' runs the wrong way, since insults became plain statements, and 'publish' would mean nothing about it changed.`,
      },
    ],
  },
  [r`On a 'rather than X' item, one option is a synonym of X. Why is it there, and what else do you cross out?`]: {
    kind: 'concept',
    more: [
      {
        question: r`'The new contract did not end the dispute over overtime pay; it ______ it, sending each claim to an arbitrator instead of the shop floor.' Before weighing the options for this blank, which one can be crossed out on the sentence's structure alone?`,
        options: [r`transferred`, r`redirected`, r`postponed`, r`settled`],
        correctAnswer: 3,
        explanation: r`'Did not end the dispute' rejects the extreme, so any synonym of 'end' is wrong on structure alone, and 'settled' is that synonym. 'Transferred,' 'redirected' and 'postponed' are all middle moves that leave the dispute alive, so they stay in play until the detail about the arbitrator decides among them.`,
      },
      {
        question: r`The new tax on sugary drinks did not stop people from buying them. Sales fell by about a fifth in the first year and have stayed at that lower level since. The tax has served to ______ consumption rather than to end it.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`halt`, r`boost`, r`curb`, r`hide`],
        correctAnswer: 2,
        explanation: r`Sales fell by a fifth and held there, a real but partial change, so the tax served to 'curb' consumption. 'Halt' means the same as the rejected 'end.' 'Boost' is the overshoot the other way, a change the falling sales deny, and 'hide' would mean people kept buying as much in secret.`,
      },
    ],
  },
  [r`Which wordings set up the same middle-move blank as 'rather than'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence sets up its blank the same way 'rather than' does, asking for a smaller move than one the sentence rejects?`,
        options: [r`The museum has not closed the east wing; it has ______ it.`, r`The museum's east wing, ______ in 1910, holds the textiles.`, r`Visitors to the east wing often find its lighting ______.`, r`Because the east wing is ______, guards check it hourly.`],
        correctAnswer: 0,
        explanation: r`'Has not closed ... it has ______ it' rejects an extreme (closing) and asks what smaller thing was done, the same frame as 'rather than.' The sentence with 'in 1910' asks for a past event, the lighting sentence asks for a description, and the 'because' sentence asks for a cause. None of those three rejects anything.`,
      },
      {
        question: r`The new trail guide seems written less to replace the old one than to ______ it, adding the paths opened since 2010 and sending readers back to the old edition for everything else.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`supplant`, r`extend`, r`contradict`, r`summarize`],
        correctAnswer: 1,
        explanation: r`'Less to replace ... than to' rejects the extreme, and the guide adds new paths while relying on the old edition, so it is meant to 'extend' it. 'Supplant' is a synonym of the rejected 'replace.' 'Contradict' would put the two guides in conflict, and 'summarize' would shorten the old edition rather than add to it.`,
      },
    ],
  },
  [r`The sentence says something 'is not ______ in the way X is,' or calls it 'less a ______ than a Y.' Which distractor is deadliest?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After the loss, the players braced for the coach's anger. Her speech turned out to be less a ______ than a lesson: she walked calmly through each missed assignment and named what should have happened instead.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`tutorial`, r`tirade`, r`apology`, r`farewell`],
        correctAnswer: 1,
        explanation: r`The blank is on the denied side of 'less a ______ than a lesson,' and the players 'braced for the coach's anger,' so it names the angry speech they expected: a 'tirade.' 'Tutorial' truly describes the speech and only repeats 'lesson,' so it cannot be the thing denied. 'Apology' and 'farewell' are not what anyone braced for.`,
      },
      {
        question: r`The handwriting in the old ledger is not ______ in the way a forger's is, copying another person's hand stroke for stroke; it is plainly the clerk's own careless scrawl, and every entry is his.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`untidy`, r`authentic`, r`legible`, r`imitative`],
        correctAnswer: 3,
        explanation: r`'Is not ______ in the way a forger's is' names a denied quality, defined as 'copying another person's hand': 'imitative.' 'Untidy' and 'authentic' are the deadly options, because both truly describe the clerk's own careless scrawl, and putting either in the blank would deny it. 'Legible' has nothing to do with copying another hand.`,
      },
    ],
  },
  [r`The sentence reads '______, not X' or 'better called ______ than X,' and both words fit the surface fact. How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The climbing team turned back two hundred meters below the summit. Critics called the decision timid, but the leader had watched a storm build all morning, and the two teams that kept climbing were trapped on the ridge overnight. The decision was ______, not timid.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`fearful`, r`reckless`, r`prudent`, r`hasty`],
        correctAnswer: 2,
        explanation: r`Both the blank and 'timid' explain turning back, and the evidence (a storm watched all morning, the other teams trapped) gives the cause: good judgment, so 'prudent.' 'Fearful' means the same as the denied 'timid.' 'Reckless' describes the teams that kept climbing, and 'hasty' is ruled out by a decision weighed all morning.`,
      },
      {
        question: r`The agency's report is often called dull. Its prose is plain, but every sentence carries a fact, no word is wasted, and the whole runs to twelve pages. It is better called ______ than dull.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`economical`, r`tedious`, r`ornate`, r`lengthy`],
        correctAnswer: 0,
        explanation: r`Plain prose fits both readings; the evidence ('no word is wasted,' twelve pages) shows sparing, efficient use of words, which is 'economical.' 'Tedious' means the same as the denied 'dull.' 'Ornate' contradicts 'plain,' and 'lengthy' contradicts both 'no word is wasted' and a twelve-page report.`,
      },
    ],
  },
  [r`The blank takes 'on'/'with'/'of' and three choices are idiomatic with that preposition. How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Across ten winters, the owls nested in the same number of trees whether snowfall was light or heavy, though they raised fewer chicks in the coldest years. The number of nests appears ______ to the amount of snowfall.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`unrelated`, r`essential`, r`harmful`, r`similar`],
        correctAnswer: 0,
        explanation: r`The nest count held steady as snowfall changed, so the relation is 'unaffected by,' and 'unrelated to' states it. 'Essential to' and 'harmful to' both claim a link the steady count rules out; the chick numbers changed, but the blank is about nests. 'Similar to' compares two things and is not a relation between a count and the weather.`,
      },
      {
        question: r`Polished grooves line the floor of the cave entrance, worn smooth at the height of a large animal's shoulder, and the chamber behind them is full of cave bear bones. The grooves are likely ______ of bears passing in and out over many generations.

Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`independent`, r`critical`, r`ignorant`, r`evidence`],
        correctAnswer: 3,
        explanation: r`The relation is 'points to': the grooves are a product and sign of the bears' traffic, so they are 'evidence of' it. 'Independent of' reverses the relation that the shoulder height and the bones establish. 'Critical of' and 'ignorant of' take 'of' idiomatically but describe attitudes, which grooves in rock cannot have.`,
      },
    ],
  },
}
