import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-boundaries-supplements`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the lift-out test for a supplement, and what does passing it mean for punctuation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ada Okoro's first ______ sold out its opening run in a week.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`play, a comedy set in a Lagos bus depot`, r`play, a comedy set in a Lagos bus depot,`, r`play a comedy set in a Lagos bus depot,`, r`play; a comedy set in a Lagos bus depot,`],
        correctAnswer: 1,
        explanation: r`"Ada Okoro's first play sold out its opening run" works without the description, and "first play" already says which play, so the description lifts out and takes a pair of commas. One comma on either side leaves the pair incomplete, and a semicolon would need a complete sentence before it.`,
      },
      {
        question: r`Which sentence is punctuated correctly?`,
        options: [r`The bridge, built in 1911 still carries trains.`, r`The bridge built in 1911, still carries trains.`, r`The bridge; built in 1911, still carries trains.`, r`The bridge, built in 1911, still carries trains.`],
        correctAnswer: 3,
        explanation: r`"Built in 1911" lifts out and leaves "The bridge still carries trains," so it is fenced on both sides. A comma on only one side leaves the fence half built and puts a single mark between subject and verb. A semicolon needs a complete sentence before it, and "The bridge" is not one.`,
      },
    ],
  },
  [r`A supplement can be fenced with commas, dashes or parentheses. What is the rule about pairs, and what if the supplement ends the sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The ______ narrow boat poled through shallow marsh channels) is still built by hand in the delta.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`pirogue (a`, r`pirogue, a`, r`pirogue—a`, r`pirogue: a`],
        correctAnswer: 0,
        explanation: r`The closing parenthesis after "channels" is outside the blank, so the supplement must open with a parenthesis to match. A comma or a dash would be a mixed pair, and a colon needs a complete sentence before it, which "The pirogue" is not.`,
      },
      {
        question: r`The expedition's cook was Lena ______ baker from Tromsø who had never been to sea.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`Varga a`, r`Varga; a`, r`Varga, a`, r`Varga. A`],
        correctAnswer: 2,
        explanation: r`The description of Lena Varga runs to the end of the sentence, so it needs only an opening comma; the period closes it. With no mark the name runs into the description. A semicolon or a period needs a complete sentence after it, and "a baker from Tromsø who had never been to sea" is not one.`,
      },
    ],
  },
  [r`Commas or not? "Medicines that must be kept cold are shipped in insulated boxes."`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Pell ______ opened in 1904, is the oldest covered market in the province.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`Arcade which`, r`Arcade; which`, r`Arcade, which`, r`Arcade, which,`],
        correctAnswer: 2,
        explanation: r`The name already says which market, so the "which" description is extra, and the comma after "1904" shows it closing. It must open with a matching comma before "which." No mark leaves the pair half open, a semicolon needs a complete sentence before it, and a comma after "which" splits it from its verb.`,
      },
      {
        question: r`The marathon was stopped at noon by lightning. ______ received medals, and the others were offered a place in next year's race.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`Runners who had crossed the line by then`, r`Runners, who had crossed the line by then,`, r`Runners who had crossed the line by then,`, r`Runners who, had crossed the line by then`],
        correctAnswer: 0,
        explanation: r`"The others" shows that only some runners got medals, so "who had crossed the line by then" tells which runners and is essential. Essential descriptions take no punctuation. A pair of commas would say every runner had finished, and a single comma would split the subject from "received" or break the description.`,
      },
    ],
  },
  [r`A name follows a description, as in "the city's first mayor Ada Lim served two terms." What one question decides whether the name takes commas?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Composer Dao Minh wrote nine symphonies. His ______ is the one that orchestras perform most often.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`symphony, Lanterns,`, r`symphony, Lanterns`, r`symphony Lanterns,`, r`symphony Lanterns`],
        correctAnswer: 3,
        explanation: r`He wrote nine symphonies, so "his symphony" does not point to exactly one work. The title is needed to say which, so it is essential and takes no punctuation. A pair of commas would imply he wrote only one, and a single comma leaves an unpaired mark next to the verb.`,
      },
      {
        question: r`Jupiter has dozens of moons. Its largest ______ is bigger than the planet Mercury.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`moon Ganymede,`, r`moon, Ganymede,`, r`moon, Ganymede`, r`moon Ganymede`],
        correctAnswer: 1,
        explanation: r`There are many moons but only one largest moon, so the words before the name already pick out exactly one. The name is extra and takes a pair of commas. Leaving both out treats the name as essential, and a single comma leaves the pair half open.`,
      },
    ],
  },
  [r`Comma or not? "The painter__ Frida Kahlo__ worked in Mexico City."`]: {
    kind: 'concept',
    more: [
      {
        question: r`______ spent a decade mapping the caves beneath the Yucatán.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`Ilan Peretz, a geologist,`, r`Ilan Peretz a geologist,`, r`Ilan Peretz, a geologist`, r`Ilan Peretz a geologist`],
        correctAnswer: 0,
        explanation: r`Here the name comes first and already says who, so the description after it is extra and takes a pair of commas. The rule against commas applies only to a label in front of a name. One comma leaves the pair incomplete, and none runs the name into the description.`,
      },
      {
        question: r`A study led by ______ found that city foxes sleep closer to roads than rural foxes do.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`biologist, Mara Quinn,`, r`biologist Mara Quinn`, r`biologist, Mara Quinn`, r`biologist Mara Quinn,`],
        correctAnswer: 1,
        explanation: r`"Biologist" is a label in front of a name, and a label never takes a comma: the name is needed to say which biologist. Commas around the name would mark it as extra, and a single comma on either side is an unpaired mark.`,
      },
    ],
  },
  [r`Where does the comma go after an opener such as "Hoping to save fuel" or "In the spring of 1858"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On the windy plateau above the ______ grow no taller than a person's knee.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`village pines`, r`village, pines,`, r`village, pines`, r`village; pines`],
        correctAnswer: 2,
        explanation: r`"On the windy plateau above the village" tells where, and the main statement starts at "pines grow," so a single comma goes before "pines." A second comma after "pines" splits the subject from its verb. No comma blurs the boundary, and a semicolon needs a complete sentence before it.`,
      },
      {
        question: r`______ the potter dried each bowl in the shade for a week.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`To keep the clay from cracking`, r`To keep, the clay from cracking,`, r`To keep the clay from cracking;`, r`To keep the clay from cracking,`],
        correctAnswer: 3,
        explanation: r`The opener ends at "cracking," just before the subject "the potter," so that is where the one comma goes. With no comma the opener runs into the main statement, an extra comma after "To keep" breaks the opener apart, and a semicolon needs a complete sentence before it.`,
      },
    ],
  },
  [r`Where do commas go in a list of three or more simple items, and where do they never go?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For the dye, the weavers ______ in a copper vat.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`boil, bark, roots, and lichen`, r`boil bark, roots, and, lichen`, r`boil bark roots and lichen`, r`boil bark, roots, and lichen`],
        correctAnswer: 3,
        explanation: r`Three simple items take a comma after each of the first two, including the one before "and," and nothing else. A comma before the first item cuts the verb "boil" off from the list, a comma after "and" splits off the last item, and no commas at all run the items together.`,
      },
      {
        question: r`Visitors to the hot springs may swim, ______ in the cedar lodge.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`hike, or, rest`, r`hike or, rest`, r`hike, or rest`, r`hike; or rest`],
        correctAnswer: 2,
        explanation: r`The list has three items (swim, hike, rest), so a comma follows "hike," before "or." A comma after "or" never belongs. A semicolon is used only when the items have commas inside them, and these do not.`,
      },
    ],
  },
  [r`When do semicolons replace commas between the items of a list?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The grant paid for two sonar units; a boat, which the team named ______ a year of fuel.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`Heron, and`, r`Heron; and`, r`Heron and`, r`Heron; and,`],
        correctAnswer: 1,
        explanation: r`The semicolon after "units" is fixed, and the second item carries its own comma, so every boundary takes a semicolon, including the one before "and." A comma there would make the fuel look like part of the boat's description, no mark does the same, and a comma after "and" never belongs.`,
      },
      {
        question: r`A writer is punctuating four lists. Which one needs semicolons between its items?`,
        options: [r`A list of three ports, each with its country`, r`A list of three ports with very long names`, r`A list of three ports joined by the word or`, r`A list of five ports with one-word names`],
        correctAnswer: 0,
        explanation: r`Semicolons take over only when items have commas inside them, and a port written with its country (for example a city, then a comma, then the country) does. Long names, the word "or," and the number of items do not matter: simple items are divided by commas.`,
      },
    ],
  },
  [r`When does a comma go between two adjectives in front of a noun?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The museum's newest piece is a ______ bowl from the 1920s.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`pale, green, glass`, r`pale green glass`, r`pale green, glass`, r`pale, green glass`],
        correctAnswer: 1,
        explanation: r`"And" does not fit anywhere here: the bowl is not "pale and green," because "pale" describes the shade of green, and "green and glass" makes no sense. So no commas go between these words.`,
      },
      {
        question: r`Her essay makes a ______ argument for keeping the canal open.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`clear, persuasive`, r`clear, persuasive,`, r`clear persuasive,`, r`clear; persuasive`],
        correctAnswer: 0,
        explanation: r`"Clear and persuasive argument" works, so one comma goes between the adjectives. A comma after "persuasive" would stand between the last adjective and its noun, which is never allowed, and a semicolon does not separate adjectives.`,
      },
    ],
  },
  [r`A long subject finally reaches its verb, and you feel a pause. What mark goes between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The wooden boats built each winter in the sheds along the ______ sold to buyers as far away as Norway.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`harbor, are`, r`harbor; are`, r`harbor—are`, r`harbor are`],
        correctAnswer: 3,
        explanation: r`"The wooden boats built each winter in the sheds along the harbor" is one long subject, and "are sold" is its verb. No comma outside the blank opens a supplement, so nothing goes between subject and verb. A comma, semicolon or dash there is a single mark with no rule behind it.`,
      },
      {
        question: r`Students who finish the two-year welding course at the technical ______ work within a month.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`institute, find`, r`institute: find`, r`institute find`, r`institute; find`],
        correctAnswer: 2,
        explanation: r`"Who finish the two-year welding course at the technical institute" says which students, so it is essential and is part of the subject. The verb "find" follows with no mark. A comma, colon or semicolon would split the subject from its verb.`,
      },
    ],
  },
  [r`Comma or not? "She found__ that the ice had thinned" and "tools such as__ saws and drills."`]: {
    kind: 'concept',
    more: [
      {
        question: r`The reserve protects wading birds ______ herons, ibises, and spoonbills.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`including`, r`including,`, r`including:`, r`including—`],
        correctAnswer: 0,
        explanation: r`Nothing goes between "including" and the examples it introduces. A comma, colon or dash after it cuts the word off from its list, and a colon or dash would also need a complete sentence before it, which a sentence ending at "including" is not.`,
      },
      {
        question: r`The exhibit displays a collection ______ bone tools made by nineteenth-century whalers.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`of, carved`, r`of: carved`, r`of—carved`, r`of carved`],
        correctAnswer: 3,
        explanation: r`"Of" must run straight into the words it introduces, so no mark follows it. A comma, colon or dash after "of" breaks the phrase "a collection of carved bone tools" in two, and nothing before the blank is a complete sentence that a colon or dash could follow.`,
      },
    ],
  },
  [r`In a long sentence, how do you find a supplement whose opening mark is far from the blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The festival's founder—a retired schoolteacher who had sold tickets, swept floors, and painted sets for forty ______ honored at the closing concert.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`years, was`, r`years was`, r`years—was`, r`years; was`],
        correctAnswer: 2,
        explanation: r`A dash after "founder" opens the supplement, and the commas inside it only divide a list. The blank must close the fence with the same mark, a dash, before the verb "was honored." A comma does not match, no mark leaves the fence open, and a semicolon needs a complete sentence before it.`,
      },
      {
        question: r`The harbor's three working cranes (two built in the 1960s and one added, after long debate, in ______ all be replaced by 2030.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`1994, will`, r`1994) will`, r`1994), will`, r`1994 will`],
        correctAnswer: 1,
        explanation: r`An open parenthesis after "cranes" has no partner outside the blank, so the blank must close it. Nothing else is needed: with the supplement lifted out, "The harbor's three working cranes will all be replaced" has no comma between subject and verb. A comma alone does not match, and no mark leaves the parenthesis open.`,
      },
    ],
  },
  [r`Comma or not? "On the top shelf__ sat__ three clay jars."`]: {
    kind: 'concept',
    more: [
      {
        question: r`Among the letters in the trunk ______ unsigned notes written in green ink.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
        options: [r`were: two`, r`were, two`, r`were two`, r`were—two`],
        correctAnswer: 2,
        explanation: r`"Were" is the verb and "two unsigned notes" is its subject, placed after it. No mark goes between a verb and its subject. A colon or dash would also need a complete sentence before it, and "Among the letters in the trunk were" is not one.`,
      },
      {
        question: r`Which version of this turned-around sentence is punctuated correctly?`,
        options: [r`Beside the forge, hung a row of iron tongs.`, r`Beside the forge hung a row of iron tongs.`, r`Beside the forge hung, a row of iron tongs.`, r`Beside the forge hung: a row of iron tongs.`],
        correctAnswer: 1,
        explanation: r`The subject, "a row of iron tongs," follows the verb "hung," and the two still take no mark between them. A comma in front of the verb is wrong as well, because "Beside the forge" belongs with "hung." The colon fails because the words before it are not a complete sentence.`,
      },
    ],
  },
}
