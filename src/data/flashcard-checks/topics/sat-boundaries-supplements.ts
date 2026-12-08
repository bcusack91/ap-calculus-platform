import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-boundaries-supplements`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the lift-out test for a supplement, and what does passing it mean for punctuation?`]: {
    question: r`The ______ grows only on the windward cliffs of two islands.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`silversword, a plant with stiff silver leaves`, r`silversword a plant with stiff silver leaves,`, r`silversword, a plant with stiff silver leaves,`, r`silversword a plant with stiff silver leaves`],
    correctAnswer: 2,
    explanation: r`Lift out "a plant with stiff silver leaves" and "The silversword grows only on the windward cliffs" still stands with the same meaning, so the description is nonessential and needs a fence on both sides. The other versions leave one side or both sides open.`,
  },
  [r`A supplement can be fenced with commas, dashes or parentheses. What is the rule about pairs, and what if the supplement ends the sentence?`]: {
    question: r`The town's oldest building—a stone granary raised in ______ now houses the public library.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`1742—`, r`1742,`, r`1742`, r`1742;`],
    correctAnswer: 0,
    explanation: r`The dash after "building" opens the supplement, so a dash must close it before the verb "now houses." A comma does not match the opening dash, no mark leaves the fence open, and a semicolon needs a complete sentence before it.`,
  },
  [r`Commas or not? "Medicines that must be kept cold are shipped in insulated boxes."`]: {
    question: r`The orchard sells most of its fruit at the Saturday market. ______ are pressed into cider instead.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`Apples, that fall before the harvest,`, r`Apples that fall before the harvest,`, r`Apples that, fall before the harvest`, r`Apples that fall before the harvest`],
    correctAnswer: 3,
    explanation: r`Only some apples go to cider, so "that fall before the harvest" says which apples and is essential: no punctuation. A pair of commas would make the sentence say all the apples are pressed. A single comma after "harvest" splits subject from verb, and a comma after "that" splits the description itself.`,
  },
  [r`A name follows a description, as in "the city's first mayor Ada Lim served two terms." What one question decides whether the name takes commas?`]: {
    question: r`The Varela family ran the vineyard for a century. Its ______ sold the land in 1988.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`last owner Inés Varela,`, r`last owner, Inés Varela,`, r`last owner, Inés Varela`, r`last owner Inés Varela`],
    correctAnswer: 1,
    explanation: r`A vineyard has only one last owner, so "its last owner" already points to exactly one person and the name is extra: a pair of commas. No commas would treat the name as needed to say which owner, and one comma on either side leaves the pair incomplete.`,
  },
  [r`Comma or not? "The painter__ Frida Kahlo__ worked in Mexico City."`]: {
    question: r`In 2004 the ______ designed a library whose roof doubles as a public garden.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`architect, Sora Tanaka,`, r`architect Sora Tanaka`, r`architect Sora Tanaka,`, r`architect, Sora Tanaka`],
    correctAnswer: 1,
    explanation: r`Lift out the name and "the architect designed a library" no longer says who, so the name is essential and takes no commas. A pair of commas treats the name as extra. A single comma after the name splits the subject from "designed," and a single comma before it opens a pair that never closes.`,
  },
  [r`Where does the comma go after an opener such as "Hoping to save fuel" or "In the spring of 1858"?`]: {
    question: r`Hoping to finish the survey before the monsoon ______ team worked through two weekends.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`arrived the`, r`arrived; the`, r`arrived. The`, r`arrived, the`],
    correctAnswer: 3,
    explanation: r`The opener runs from "Hoping" to "arrived," and the main statement starts at its subject, "the team," so one comma goes between them. No mark runs the opener into the main statement. A semicolon or period needs a complete sentence in front of it, and the opener is not one.`,
  },
  [r`Where do commas go in a list of three or more simple items, and where do they never go?`]: {
    question: r`A hand lens, a notebook, and a ______ in the kit's smallest pocket.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`pencil fit`, r`pencil, fit`, r`pencil; fit`, r`pencil: fit`],
    correctAnswer: 0,
    explanation: r`"Pencil" is the last item of the list, and no comma goes after the last item: the three things together are the subject of "fit." A comma, semicolon or colon there would split the subject from its verb.`,
  },
  [r`When do semicolons replace commas between the items of a list?`]: {
    question: r`The choir will sing in Graz, Austria; Brno, Czech ______ and Gdansk, Poland.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`Republic,`, r`Republic`, r`Republic;`, r`Republic:`],
    correctAnswer: 2,
    explanation: r`Each item is a city with its country, so the items have commas inside them, and the semicolon after "Austria" shows that semicolons divide this list. The boundary before "and" must match. A comma would blur into the city-country commas, no mark runs two places together, and a colon introduces a list but does not divide one.`,
  },
  [r`When does a comma go between two adjectives in front of a noun?`]: {
    question: r`The climbers spent a ______ on the ledge before the weather cleared.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`cold sleepless, night`, r`cold, sleepless, night`, r`cold; sleepless night`, r`cold, sleepless night`],
    correctAnswer: 3,
    explanation: r`"Cold and sleepless night" reads naturally, so a comma goes between the two adjectives. No comma ever goes between the last adjective and its noun, which rules out a comma after "sleepless." A semicolon cannot divide two adjectives.`,
  },
  [r`A long subject finally reaches its verb, and you feel a pause. What mark goes between them?`]: {
    question: r`The theory that the standing stones on the northern moor once marked the edges of grazing ______ gained support from a recent soil survey.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`land, has`, r`land—has`, r`land has`, r`land: has`],
    correctAnswer: 2,
    explanation: r`The subject is "The theory" with everything attached to it as far as "land," and "has gained" is its verb. The "that" description is essential, so there is no supplement to fence. Subject meets verb with nothing between them; a single comma, dash or colon is wrong there.`,
  },
  [r`Comma or not? "She found__ that the ice had thinned" and "tools such as__ saws and drills."`]: {
    question: r`The rider survey ______ most commuters would pay more for a faster train.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`showed that`, r`showed, that`, r`showed that,`, r`showed: that`],
    correctAnswer: 0,
    explanation: r`What the survey showed is the whole "that" statement, so nothing goes between the verb and "that." A comma or colon before "that" splits the verb from what was shown, and a comma after "that" splits it from the statement it introduces.`,
  },
  [r`In a long sentence, how do you find a supplement whose opening mark is far from the blank?`]: {
    question: r`The valley's irrigation channels, dug by hand over three generations and lined with clay, slate, and river ______ still in use today.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`stone are`, r`stone, are`, r`stone—are`, r`stone; are`],
    correctAnswer: 1,
    explanation: r`The comma after "channels" opens a supplement, and the commas after "clay" and "slate" belong to a list inside it. Lift out "dug by hand ... river stone" and "The valley's irrigation channels are still in use today" remains, so a comma must close the fence. No mark leaves it open, a dash does not match, and a semicolon needs a complete sentence on each side.`,
  },
  [r`Comma or not? "On the top shelf__ sat__ three clay jars."`]: {
    question: r`At the end of the gravel ______ a stone well that no one in the village remembers digging.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
    options: [r`lane, stands`, r`lane stands,`, r`lane stands`, r`lane stands:`],
    correctAnswer: 2,
    explanation: r`The sentence is turned around: the subject, "a stone well," comes after the verb "stands." Verb and subject take nothing between them, so a comma or colon after "stands" is wrong, and a comma before "stands" cuts the verb off from the words that say where.`,
  },
}
