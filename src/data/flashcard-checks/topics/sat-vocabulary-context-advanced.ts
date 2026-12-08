import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-vocabulary-context-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`The sentence defines the blank after a colon or dash. How do you use that definition?`]: {
    question: r`The ferry still runs twice a day, and its timetable is posted at both piers. Since the bridge opened, though, almost no one rides it except tourists taking photographs. For the island's commuters the ferry has become ______: it is still available, but it no longer figures in how they get to work.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`superfluous`, r`defunct`, r`indispensable`, r`hazardous`],
    correctAnswer: 0,
    explanation: r`The colon sets two clauses: the ferry is 'still available' and it 'no longer figures' in commuting. 'Superfluous' (more than is needed) satisfies both. 'Defunct' breaks the first clause, since the ferry still runs twice a day, and 'indispensable' reverses the second. Nothing in the text supports 'hazardous'.`,
  },
  [r`A defined blank has two options that point the right way, one of them harsher or more final than the other. Which do you take?`]: {
    question: r`After the second funding vote failed, the council ______ the stadium project: construction stops for now, but the plans and the money stay on file until the question returns to the agenda next spring.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`scrapped`, r`approved`, r`shelved`, r`revised`],
    correctAnswer: 2,
    explanation: r`The definition says work stops 'for now' while the plans and money are kept for a later vote, which is what 'shelved' means. 'Scrapped' points the same way but is more final, and keeping the plans on file forbids that extra notch. 'Approved' reverses the failed vote, and 'revised' would need the plans to change.`,
  },
  [r`Two choices both 'basically mean useless' on a colon-defined blank. How do you split them?`]: {
    question: r`The town figures in the guidebook were correct when it was printed in 1998, and the author made no errors in copying them. Since then the town has doubled in size. The figures are not wrong so much as ______: true of a town that no longer exists.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`inaccurate`, r`outdated`, r`fabricated`, r`inflated`],
    correctAnswer: 1,
    explanation: r`The definition names the defect: the figures were true when printed and describe a town 'that no longer exists,' so they are 'outdated.' 'Inaccurate' attacks the wrong target, since the text says they were correct and copied without error. 'Fabricated' contradicts 'correct,' and 'inflated' runs the wrong way, because a town that has doubled makes the old figures too low.`,
  },
  [r`The sentence reads '...has served to ______ the problem rather than to end it.' What does the scaffold tell you?`]: {
    question: r`The vaccination drive did not keep the outbreak from reaching the eastern towns. Cases arrived there in March instead of January, at roughly the same numbers as elsewhere. The drive served to ______ the outbreak's spread rather than to halt it.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`prevent`, r`accelerate`, r`document`, r`delay`],
    correctAnswer: 3,
    explanation: r`'Rather than to halt it' means the spread continued; the details say it came two months later at the same size, so the drive served to 'delay' it. 'Prevent' means the same as the rejected 'halt.' 'Accelerate' runs the wrong way, since cases arrived later, and 'document' describes no change at all.`,
  },
  [r`On a 'rather than X' item, one option is a synonym of X. Why is it there, and what else do you cross out?`]: {
    question: r`In its first season the new fence kept deer out of the orchard entirely, and growers declared the problem over. By the third season the deer had learned to jump the lowest section, though they now take a fraction of the fruit they once did. The fence has served to ______ the damage rather than to stop it.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`prevent`, r`reduce`, r`increase`, r`disguise`],
    correctAnswer: 1,
    explanation: r`The deer still get in but take 'a fraction of the fruit,' so the fence served to 'reduce' the damage. 'Prevent' is the planted synonym of the rejected 'stop,' built for the reader who stops at the first season. 'Increase' overshoots the other way, and 'disguise' would mean the damage continued unseen.`,
  },
  [r`Which wordings set up the same middle-move blank as 'rather than'?`]: {
    question: r`The new study does not overturn the old estimate of the glacier's age so much as ______ it, pushing the date back by about two centuries while keeping the same dating method.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`revise`, r`discard`, r`confirm`, r`publish`],
    correctAnswer: 0,
    explanation: r`'Does not overturn ... so much as' rejects an extreme and asks for a smaller move; moving the date by two centuries is to 'revise' the estimate. 'Discard' means the same as the rejected 'overturn.' 'Confirm' would mean nothing changed, which the new date denies, and 'publish' names no change at all.`,
  },
  [r`The sentence says something 'is not ______ in the way X is,' or calls it 'less a ______ than a Y.' Which distractor is deadliest?`]: {
    question: r`The orchestra's new hall is not ______ in the way a cathedral is, built to make visitors feel small; its seats sit close to the stage, and its walls are plain pale wood.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`intimate`, r`modest`, r`temporary`, r`imposing`],
    correctAnswer: 3,
    explanation: r`The blank is the quality denied, and the comparison defines it: 'built to make visitors feel small' is 'imposing.' 'Intimate' and 'modest' truly describe the hall, which is exactly why they fail: in the blank they would say the hall is not intimate. 'Temporary' cannot be completed by the cathedral comparison.`,
  },
  [r`The sentence reads '______, not X' or 'better called ______ than X,' and both words fit the surface fact. How do you choose?`]: {
    question: r`Neighbors called old Mr. Ferris stingy: he patched one coat for decades and never ate in a restaurant. When he died, his will left all of his savings to found the town library he had planned for thirty years. He had been ______, not stingy.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`greedy`, r`wasteful`, r`thrifty`, r`wealthy`],
    correctAnswer: 2,
    explanation: r`'Thrifty' and the denied 'stingy' both explain the patched coat, but the will shows he saved for a purpose, so careful saving is the reading the evidence supports. 'Greedy' sits on the same side as 'stingy,' 'wasteful' contradicts the patched coat, and 'wealthy' says nothing about how he spent, so it cannot stand opposite 'stingy.'`,
  },
  [r`The blank takes 'on'/'with'/'of' and three choices are idiomatic with that preposition. How do you decide?`]: {
    question: r`Whether the new bridge opens on schedule rests on one thing: the steel must arrive from the mill by May. Every other part of the work is finished or ahead of plan. The opening date is ______ on the steel delivery.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`insistent`, r`focused`, r`dependent`, r`modeled`],
    correctAnswer: 2,
    explanation: r`Every option takes 'on,' so the relation decides: the opening happens only if the steel arrives, which is 'depends on.' 'Dependent on' states that. 'Insistent on' would make the date a person demanding something, 'focused on' describes attention, and 'modeled on' means copied from, none of which is the relation shown.`,
  },
  [r`Two options differ in whether they claim one thing caused or shaped another. How do you choose?`]: {
    question: r`The late poems of two writers share long lists of plant names and a habit of ending mid-sentence. One lived in Lisbon and the other in Manila, they wrote in different languages, and neither was translated in their lifetimes. Their styles can be said only to ______ each other.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`resemble`, r`influence`, r`inspire`, r`imitate`],
    correctAnswer: 0,
    explanation: r`The text shows likeness and rules out contact (different languages, no translations), so only the weaker word fits: their styles 'resemble' each other. 'Influence,' 'inspire' and 'imitate' each require one poet to have read the other, which claims more than the text supports.`,
  },
  [r`No colon, no 'rather than': the blank in the last sentence names what the earlier sentences add up to. What is the method?`]: {
    question: r`The bakery's founder sold the business ten years ago, and the new owners pay a full kitchen staff. She still arrives at three every morning to start the dough, takes no wages, and refuses every suggestion that she rest. Her devotion to the bakery is ______.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`mercenary`, r`reluctant`, r`required`, r`unflagging`],
    correctAnswer: 3,
    explanation: r`List the facts: no need (a paid staff), no pay, no stopping. Together they describe commitment that never weakens, which is 'unflagging.' 'Mercenary' breaks 'takes no wages,' 'reluctant' breaks 'refuses every suggestion that she rest,' and 'required' breaks the fact that the owners already pay a staff to do the work.`,
  },
  [r`On a summary blank, each wrong option fits one of the facts. How do you catch it?`]: {
    question: r`The mayor's office answers every letter within a week, and each reply is courteous and personal. The replies never say what the office will do, however, and none of the problems residents raised last year has been fixed. Residents describe the office as ______.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`rude and ineffective`, r`polite but ineffective`, r`slow but effective`, r`polite and effective`],
    correctAnswer: 1,
    explanation: r`Test each option against every fact: courteous replies, sent within a week, with no action and nothing fixed. Only 'polite but ineffective' fits them all. 'Rude and ineffective' breaks 'courteous,' 'slow but effective' breaks 'within a week' and 'none ... has been fixed,' and 'polite and effective' fits the replies but breaks the unfixed problems.`,
  },
  [r`You want to eliminate 'appreciate' because it means 'be grateful.' What's the check first?`]: {
    question: r`The new drug does not reverse nerve damage already done. In trials, however, it ______ the disease, so patients who start it early keep most of the function they still have.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`arrests`, r`detains`, r`worsens`, r`reveals`],
    correctAnswer: 0,
    explanation: r`Patients keep the function they have, so the drug stops the disease from advancing: 'arrests' in its less common sense of halting a process. 'Detains' is planted for the reader who thinks of the police sense of 'arrest' and looks for its synonym. 'Worsens' contradicts keeping function, and 'reveals' describes diagnosis, not treatment.`,
  },
  [r`Two options point the same way and differ only in strength (suggests / establishes). How do you pick the rung?`]: {
    question: r`Of the twelve houses the team excavated, three held grain sealed in jars of a single design; the other nine held no grain at all, and no written record from the period survives. The finds ______ the view that the jars were made for storing grain.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`prove`, r`deny`, r`support`, r`assume`],
    correctAnswer: 2,
    explanation: r`Grain sealed inside three of the jars counts in favor of the storage view, but three houses out of twelve and no written record stop short of proof, so the finds 'support' it. 'Prove' is the top rung and claims more than this evidence carries. 'Deny' reverses the grain found in the jars, and 'assume' describes a reader, not evidence.`,
  },
  [r`Authors admit their result's weaknesses yet call for a follow-up study. Which wrong option is built for the critical reader?`]: {
    question: r`A pilot program gave tablets to one classroom, and that class's test scores rose more than any other in the school. The teacher volunteered, the class was small, and only one year was measured. The district calls the results ______ and plans a trial in twenty schools next fall.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`worthless`, r`definitive`, r`fraudulent`, r`encouraging`],
    correctAnswer: 3,
    explanation: r`The district lists real limits and still plans a larger trial, so it treats the result as worth pursuing but unproven: 'encouraging.' 'Worthless' is the trap for the critical reader who sees the flaws, but no one plans a twenty-school trial on a worthless result. 'Definitive' is the top rung that the listed limits forbid, and nothing suggests 'fraudulent.'`,
  },
  [r`Before checking answer choices on a hard fill-in, what should you predict?`]: {
    question: r`The park committee does not make decisions. It gathers residents' complaints about the park, sorts them by topic, and passes them to the city council, which decides what to do. Which phrase is the best prediction for the blank in 'The committee's role is ______'?`,
    options: [r`to make the final decisions itself`, r`to pass concerns on, not to decide`, r`to block plans made by the council`, r`to repair the park's problems itself`],
    correctAnswer: 1,
    explanation: r`The facts are that the committee gathers, sorts and passes complaints on while the council decides, and a phrase prediction keeps both halves: 'to pass concerns on, not to decide.' Making final decisions contradicts the first sentence, blocking the council's plans has no support, and repairing problems is something no one in the text is said to do.`,
  },
  [r`What counts as a legitimate elimination on a hard vocabulary item?`]: {
    question: r`'The old anthem was written for the town's hundredth anniversary by a composer whose other works are all lost. The council has twice asked for a replacement. The orchestra still plays it at every concert.' Which detail is the quotable reason to eliminate 'forgotten' as a description of the anthem?`,
    options: [r`It was written for the town's hundredth anniversary.`, r`Its composer's other works have all been lost.`, r`The orchestra still plays it at every concert.`, r`The council has twice asked for a replacement.`],
    correctAnswer: 2,
    explanation: r`An option is eliminated by a phrase it contradicts, and an anthem played 'at every concert' cannot be forgotten. The lost works belong to the composer, not to this anthem, and are planted for the reader who links 'lost' with 'forgotten.' The anniversary gives the anthem's origin, and the council's requests show dissatisfaction, not forgetting.`,
  },
  [r`A passage praises a method for three sentences, then pivots with 'however,' and the blank sits after the pivot. What is the trap?`]: {
    question: r`Reviewers praised the novel's opening chapters for their wit, their pace and their sharply drawn characters. The final third, however, abandons all three, and its long speeches leave the plot ______.

Which choice completes the text with the most logical and precise word or phrase?`,
    options: [r`stalled`, r`thrilling`, r`brisk`, r`vivid`],
    correctAnswer: 0,
    explanation: r`The blank sits after 'however' in a clause about what the final third abandons, so it must be negative: long speeches leave the plot 'stalled.' 'Thrilling,' 'brisk' and 'vivid' carry the praise of the earlier chapters past the pivot, which is the register-momentum trap. 'Brisk' also contradicts the statement that the final third abandons the pace.`,
  },
}
