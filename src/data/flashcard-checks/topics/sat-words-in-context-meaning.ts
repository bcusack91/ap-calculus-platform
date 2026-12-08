import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-words-in-context-meaning`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`'As used in the text, what does the word most nearly mean?' What is the method for this question?`]: {
    question: r`The orchard's owner asked the pickers to handle the pears with care, since the fruit is tender and marks at the slightest knock. As used in the text, what does the word "tender" most nearly mean?`,
    options: [r`loving`, r`young`, r`delicate`, r`sore`],
    correctAnswer: 2,
    explanation: r`Cover the word and the text supplies "easily damaged", since the fruit marks at a knock. Substituting "delicate" keeps that meaning. "Loving" and "sore" are real meanings of "tender" (a tender look, a tender spot) that make no sense of fruit being picked, and "young" (a tender age) says nothing about why care is needed.`,
  },
  [r`In a 'most nearly means' question, which wrong answer is the most common?`]: {
    question: r`The company's chief rival folded after only two years, leaving its customers to look elsewhere for parts and repairs. As used in the text, what does the word "folded" most nearly mean?`,
    options: [r`collapsed`, r`creased`, r`wrapped`, r`expanded`],
    correctAnswer: 0,
    explanation: r`Customers had to look elsewhere, so the rival went out of business: it "collapsed". "Creased" is the everyday meaning of folding paper or cloth, and "wrapped" is close to it; a company cannot be creased or wrapped. "Expanded" is the reverse of a firm that left its customers stranded.`,
  },
  [r`What is a 'context word' trap in a 'most nearly means' question?`]: {
    question: r`The mayor's critics read her silence as guilt, but her friends knew it as a kind of discipline: she would not speak until she had every fact in hand. As used in the text, what does the word "discipline" most nearly mean?`,
    options: [r`punishment`, r`specialty`, r`admission`, r`self-control`],
    correctAnswer: 3,
    explanation: r`Refusing to speak until the facts are in is holding oneself back: "self-control". "Punishment" is the everyday meaning and "specialty" is another real one (an academic discipline), but neither describes her silence. "Admission" is a context word built on "guilt", the critics' view that the text corrects, and it is not a meaning of "discipline".`,
  },
  [r`A text from the 1800s uses a familiar word such as 'fortune'. Which meaning is probably the trap?`]: {
    question: r`The watchmaker's trade demanded a nice judgment: a spring wound a hair too tight would snap, and one a hair too loose would stop the hands. As used in the text, what does the word "nice" most nearly mean?`,
    options: [r`pleasant`, r`exact`, r`kind`, r`quick`],
    correctAnswer: 1,
    explanation: r`The margin is "a hair" in either direction, so the judgment must be precise: "exact". "Pleasant" and "kind" are the modern meanings of "nice", and a pleasant judgment would not keep a spring from snapping. "Quick" is a context word; the text is about precision, not speed.`,
  },
  [r`In older or formal writing, what can 'want' and 'sensible of' mean?`]: {
    question: r`The garrison surrendered at last, and not for want of courage: the men had fought for ninety days, and it was the empty storehouse that defeated them. As used in the text, what does the word "want" most nearly mean?`,
    options: [r`shortage`, r`craving`, r`request`, r`surplus`],
    correctAnswer: 0,
    explanation: r`The men fought for ninety days, so courage was not what they were missing: "want" means "shortage". "Craving" and "request" come from the modern meaning of wishing for something, and men do not surrender because they wish for courage. "Surplus" is the reverse.`,
  },
  [r`In older writing, what can 'intelligence', 'humour' and 'discover' mean?`]: {
    question: r`The colonel would not move the column until a rider had brought him intelligence of the enemy's position beyond the ridge. As used in the text, what does the word "intelligence" most nearly mean?`,
    options: [r`cleverness`, r`reasoning`, r`information`, r`espionage`],
    correctAnswer: 2,
    explanation: r`A rider "brought" it, and it is "of the enemy's position", so it is news: "information". "Cleverness" and "reasoning" come from the modern meaning, and a rider cannot carry someone's cleverness back to camp. "Espionage" is the act of spying, not the report that a rider brings.`,
  },
  [r`Literal or figurative? What do you ask before you test the options?`]: {
    question: r`The new evidence cemented the detective's belief that the fire had been set on purpose, and she closed her other lines of inquiry that afternoon. As used in the text, what does the word "cemented" most nearly mean?`,
    options: [r`plastered`, r`confirmed`, r`attached`, r`weakened`],
    correctAnswer: 1,
    explanation: r`The word is attached to "belief", an idea, so the use is figurative: the evidence made the belief firm, or "confirmed" it. "Plastered" and "attached" are physical meanings that belong to bricks and glue. "Weakened" is the reverse, since she was sure enough to close her other inquiries.`,
  },
  [r`In a science text, which meaning of a word like 'culture' or 'fault' is often the right one?`]: {
    question: r`The technician stirred salt into warm water until the solution could hold no more, then left the beaker to cool overnight. As used in the text, what does the word "solution" most nearly mean?`,
    options: [r`answer`, r`remedy`, r`puzzle`, r`mixture`],
    correctAnswer: 3,
    explanation: r`The word is attached to salt stirred into water in a beaker, so the technical meaning applies: a "mixture". "Answer" and "remedy" are the idea meanings of solving a problem, and an answer cannot hold salt. "Puzzle" is tied to solving, not a meaning of the word.`,
  },
  [r`Tone blank: the options share one core meaning (firm, stubborn, determined). How do you choose?`]: {
    question: r`The union's newsletter praises its chief negotiator as ______: in six months of talks, she never once gave ground on the safety rules. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`obstinate`, r`resolute`, r`inflexible`, r`hesitant`],
    correctAnswer: 1,
    explanation: r`The newsletter "praises" her, so the word for never giving ground must carry a plus sign: "resolute". "Obstinate" and "inflexible" describe the same firmness as a fault, which is the wrong sign for praise. "Hesitant" is the reverse of the core meaning.`,
  },
  [r`Two options point the same way, but one goes further (weakened, destroyed; suggests, proves). How do you choose?`]: {
    question: r`After the cannery closed, the town's population ______: the census counted 9,400 residents in 2010 and 9,100 in 2020. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`plunged`, r`vanished`, r`swelled`, r`dipped`],
    correctAnswer: 3,
    explanation: r`A loss of 300 residents out of 9,400 is a small decline, so the mild word fits: the population "dipped". "Plunged" and "vanished" point the same way but go much further than the numbers allow. "Swelled" is the reverse.`,
  },
  [r`What do 'not X but ______' and 'less X than ______' ask for?`]: {
    question: r`The reviewers were not hostile to the proposal but ______: they asked for two more experiments and offered to read a revised version. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`cautious`, r`scornful`, r`thrilled`, r`apathetic`],
    correctAnswer: 0,
    explanation: r`"Not hostile but" rejects a word that goes too far and asks for its milder neighbor. Asking for more experiments while offering to read again is careful doubt: "cautious". "Scornful" is as strong as "hostile". "Thrilled" does not fit reviewers who want more proof, and "apathetic" does not fit reviewers who offer to read a new version.`,
  },
  [r`What is register, and how does it rule out an option?`]: {
    question: r`The laboratory's annual summary states that the instrument's error rate rose from 1.0 to 1.2 percent, a ______ increase that staff will continue to monitor. Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`horrifying`, r`teeny`, r`slight`, r`glorious`],
    correctAnswer: 2,
    explanation: r`A calm annual summary reporting a rise of two tenths of a percent needs a calm word: "slight". "Horrifying" is far too dramatic for the figures and the tone, and "teeny" is too casual for a formal summary. "Glorious" praises a rise in errors, which makes no sense.`,
  },
}
