import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-punctuation-marks-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`"Although the trail was steep; the view was worth it." What test shows the semicolon is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The library closed at [noon; its] staff spent the afternoon sorting donations.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`noon, its`, r`noon its`, r`noon; and its`],
        correctAnswer: 0,
        explanation: r`Swap the semicolon for a period: "The library closed at noon." and "Its staff spent the afternoon sorting donations." both stand alone, so the semicolon is correct. A comma cannot join two complete sentences, and no mark at all runs them together. A semicolon is never followed by "and."`,
      },
      {
        question: r`A student tests the semicolon in "The orchard was quiet; picking the last apples before the frost." by putting a period in its place. What should the student conclude?`,
        options: [
          r`The semicolon is right, because the left side can stand alone.`,
          r`The semicolon is right, because both sides are about the orchard.`,
          r`The semicolon is wrong, because the right side cannot stand alone.`,
          r`The semicolon is wrong, because the left side cannot stand alone.`,
        ],
        correctAnswer: 2,
        explanation: r`A semicolon needs a complete sentence on both sides. "The orchard was quiet." stands alone, but "Picking the last apples before the frost." has no subject and no main verb, so the semicolon fails the test. One complete side is not enough, and sharing a subject matter does not turn a phrase into a sentence.`,
      },
    ],
  },
  [r`"However" or "therefore" sits in the bracketed part. How do you choose between "X; however," and "X, however,"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the museum in the storm is correct?`,
        options: [
          r`The museum, however, stayed open during the storm.`,
          r`The museum; however, stayed open during the storm.`,
          r`The museum however; stayed open during the storm.`,
          r`The museum, however; stayed open during the storm.`,
        ],
        correctAnswer: 0,
        explanation: r`Cover "however" and only one sentence remains: "The museum stayed open during the storm." So the word is an interruption and takes a comma on each side. A semicolon on either side fails, because "The museum" cannot stand alone as a sentence.`,
      },
      {
        question: r`A writer covers "instead" in "The team skipped the parade; instead, it held a picnic." What does the test show about the punctuation?`,
        options: [
          r`Use a comma before "instead," because the word joins the two parts.`,
          r`Use commas on both sides, because "instead" is only an interruption.`,
          r`Drop the comma after "instead," because the semicolon does the joining.`,
          r`Keep both marks, because two complete sentences remain when it is covered.`,
        ],
        correctAnswer: 3,
        explanation: r`Covering "instead" leaves "The team skipped the parade" and "it held a picnic," two complete sentences, so "instead" takes a semicolon before it and a comma after, as written. "Instead" is not a joining word, so a comma before it makes a comma splice. Two commas fit only when one sentence remains, and the comma after the word stays.`,
      },
    ],
  },
  [r`"The kit holds: a wrench, a file, and a level." What test shows the colon is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A writer puts a period where the colon is in "Every camper must bring: a sleeping bag and a flashlight." What does the test show?`,
        options: [
          r`The colon is right, because a list of two items follows it.`,
          r`The colon is wrong, because "Every camper must bring." is unfinished.`,
          r`The colon is right, because "Every camper must bring." is a sentence.`,
          r`The colon is wrong, because a colon may come only before a sentence.`,
        ],
        correctAnswer: 1,
        explanation: r`The words before a colon must be a complete sentence, and "Every camper must bring." leaves out what must be brought, so the colon is wrong. A list after the mark does not earn a colon on its own. A colon can introduce a list or a phrase, not only a sentence.`,
      },
      {
        question: r`Which sentence about the pond uses a colon correctly?`,
        options: [
          r`The animals that live in the pond: frogs, turtles, and carp.`,
          r`The pond is home to animals such as: frogs, turtles, and carp.`,
          r`Living in the pond are: frogs, turtles, and a few small carp.`,
          r`Three kinds of animals live in the pond: frogs, turtles, and carp.`,
        ],
        correctAnswer: 3,
        explanation: r`"Three kinds of animals live in the pond" is a complete sentence, so a colon can introduce the list after it. "The animals that live in the pond" has no main verb, so it is not a sentence. The other two put the colon right after "such as" and right after the verb "are," where the words before it are unfinished.`,
      },
    ],
  },
  [r`"The winners are: Ana and Raj" and "herbs, including: basil and mint." After which words can a colon never come?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the soup is correct?`,
        options: [
          r`The ingredients for the soup are: leeks, potatoes, and cream.`,
          r`The ingredients for the soup are leeks, potatoes, and cream.`,
          r`The ingredients for the soup are, leeks, potatoes, and cream.`,
          r`The ingredients for the soup are; leeks, potatoes, and cream.`,
        ],
        correctAnswer: 1,
        explanation: r`"Are" is a verb, and it leads straight into the list that completes it, so no mark goes after it. A colon needs a complete sentence before it, and "The ingredients for the soup are" is unfinished. A comma or a semicolon also cuts the verb off from what completes it.`,
      },
      {
        question: r`In which sentence about the tool shop is the colon correct?`,
        options: [
          r`The shop sells old tools, such as: planes and chisels.`,
          r`The shop sells old tools, including: planes and chisels.`,
          r`The shop sells two kinds of old tools: planes and chisels.`,
          r`The shop's best sellers are: old planes and old chisels.`,
        ],
        correctAnswer: 2,
        explanation: r`Only "The shop sells two kinds of old tools" is a complete sentence that ends right at the colon, so its list can follow a colon. "Such as" and "including" lead straight into their examples and never take a colon. "Are" is a verb, and a colon never comes directly after a verb.`,
      },
    ],
  },
  [r`A complete sentence comes before the mark and a list with no verb comes after it. Semicolon or colon?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the savings plan is correct?`,
        options: [
          r`The plan was simple; saving half of every paycheck.`,
          r`The plan was: simple, saving half of every paycheck.`,
          r`The plan was simple saving half of every paycheck.`,
          r`The plan was simple: saving half of every paycheck.`,
        ],
        correctAnswer: 3,
        explanation: r`"The plan was simple" is a complete sentence, and "saving half of every paycheck" explains it but has no subject or verb of its own, so a colon fits. A semicolon would need a complete sentence after it too. A colon right after the verb "was" breaks the colon rule, and no mark at all runs the explanation into the sentence.`,
      },
      {
        question: r`In which sentence could the colon be replaced by a semicolon without creating an error?`,
        options: [
          r`The road was closed: a tree had fallen across it.`,
          r`The road was closed for one reason: a fallen tree.`,
          r`The road crew had two tools: a saw and a heavy winch.`,
          r`The road was blocked by one thing: a fallen oak.`,
        ],
        correctAnswer: 0,
        explanation: r`A semicolon needs a complete sentence on both sides, and only "a tree had fallen across it" can stand alone after its colon. "A fallen tree," "a saw and a heavy winch" and "a fallen oak" are phrases or lists with no verb, so only a colon can introduce them.`,
      },
    ],
  },
  [r`"Both sister's recipe's won ribbons." How do you decide which noun gets an apostrophe?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the city's parks is correct?`,
        options: [
          r`The city's parks close at dusk during the winter months.`,
          r`The citys parks' close at dusk during the winter months.`,
          r`The city's park's close at dusk during the winter months.`,
          r`The cities park's close at dusk during the winter months.`,
        ],
        correctAnswer: 0,
        explanation: r`The parks belong to the city, so the first noun takes 's. The parks own nothing (the next word is the verb "close"), so "parks" is a plain plural. The other versions put an apostrophe on "parks," which owns nothing, or leave it off the owner.`,
      },
      {
        question: r`A student is fixing "The gardens flower's bloomed early this year." Which reasoning leads to the correct fix?`,
        options: [
          r`"Flower's" comes right before the verb, so it is the noun that owns something.`,
          r`Both nouns come before the verb, so both nouns should take an apostrophe.`,
          r`The verb "bloomed" follows "flowers," so it owns nothing; only the first noun owns.`,
          r`A garden is not a person and cannot own anything, so neither noun needs one.`,
        ],
        correctAnswer: 2,
        explanation: r`Test each noun on its own. "Flowers" is followed by the verb "bloomed," so it owns nothing and stays a plain plural, while the first noun owns the flowers and takes the apostrophe. Coming right before the verb is the sign of a plain plural, not of an owner, and things as well as people can own in this sense, as in "the garden's flowers."`,
      },
    ],
  },
  [r`The maps belong to several pilots, and the coats belong to several children. How is each owner written?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The [mens'] choir rehearses every Thursday night in the church hall.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`mens`, r`mans'`, r`men's`],
        correctAnswer: 3,
        explanation: r`"Men" is a plural that does not end in s, so it shows ownership with 's: "men's." "Mens'" adds an s that the plural does not have, "mens" shows no ownership and is not a word, and "mans'" is not a form of the word at all.`,
      },
      {
        question: r`Several families share the community gardens behind the school. Which phrase names the gardens correctly?`,
        options: [r`the family's gardens`, r`the families' gardens`, r`the familys' gardens`, r`the families's gardens`],
        correctAnswer: 1,
        explanation: r`Write the plural first, "families," then add the apostrophe; since that plural ends in s, it takes only an apostrophe. "Family's" names a single owner, "familys'" builds on a misspelled plural, and "families's" adds an s that a plural ending in s does not take.`,
      },
    ],
  },
  [r`The choices are "farmer's," "farmers" and "farmers'." Where do you look to tell how many owners there are?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the prize garden is correct?`,
        options: [
          r`The two neighbor's garden won a prize at the county fair.`,
          r`The two neighbors garden won a prize at the county fair.`,
          r`The two neighbors' garden won a prize at the county fair.`,
          r`The two neighbors's garden won a prize at the county fair.`,
        ],
        correctAnswer: 2,
        explanation: r`"Two" cannot describe the single "garden," so it describes the owners: two neighbors share it. Several owners ending in s take only an apostrophe: "neighbors'." "Neighbor's" names one owner, "neighbors" shows no ownership, and "neighbors's" adds an extra s.`,
      },
      {
        question: r`Which version of the sentence about the bakery's rent is correct?`,
        options: [
          r`The bakery's owner worried that its rent would rise again.`,
          r`The bakeries' owner worried that its rent would rise again.`,
          r`The bakeries owner worried that its rent would rise again.`,
          r`The bakerys' owner worried that its rent would rise again.`,
        ],
        correctAnswer: 0,
        explanation: r`The later word "its" refers back to the owner and is singular, so there is one bakery: "bakery's." "Bakeries'" would mean several bakeries, which does not match "its." "Bakeries" shows no ownership, and "bakerys'" builds on a misspelled plural.`,
      },
    ],
  },
  [r`"The owl turned it's head." How do you choose between "its" and "it's"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which sentence does the blank need "it's" rather than "its"?`,
        options: [
          r`The river changed ___ course after the spring flood.`,
          r`The bridge lost most of ___ paint over the winter.`,
          r`The town has kept ___ old stone wall for centuries.`,
          r`Nobody knows whether ___ safe to cross the ice yet.`,
        ],
        correctAnswer: 3,
        explanation: r`Expand the contraction in each blank: "whether it is safe to cross the ice" makes sense, so that sentence needs "it's." In the others, "changed it is course," "lost most of it is paint" and "kept it is old stone wall" make no sense, because each blank comes before something owned and needs "its."`,
      },
      {
        question: r`A student checks "The museum opened it's doors at nine." Which reasoning leads to the correct fix?`,
        options: [
          r`The doors belong to the museum, so "it's" is the right form.`,
          r`"It is doors" makes no sense, so the word should be "its."`,
          r`"It has doors" makes sense, so the word should stay "it's."`,
          r`The doors belong to the museum, so the word should be "its'."`,
        ],
        correctAnswer: 1,
        explanation: r`The expand test reads "it's" as "it is" or "it has." "Opened it is doors" and "opened it has doors" make no sense, so the ownership form "its" is needed. A pronoun never uses an apostrophe to show ownership, and "its'" is not a word.`,
      },
    ],
  },
  [r`"The guide, who's led this climb forty times, went first." Is "who's" correct?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which version of the sentence about the singer is correct?`,
        options: [
          r`The singer whose voice filled the hall bowed twice.`,
          r`The singer who's voice filled the hall bowed twice.`,
          r`The singer whom voice filled the hall bowed twice.`,
          r`The singer who voice filled the hall bowed twice.`,
        ],
        correctAnswer: 0,
        explanation: r`The voice belongs to the singer, so the ownership form "whose" is needed, followed by the thing owned. Expanding "who's" gives "who is voice" or "who has voice," which make no sense. "Whom" and "who" cannot show ownership.`,
      },
      {
        question: r`In which sentence is "who's" correct?`,
        options: [
          r`The coach, who's team won the title, spoke briefly.`,
          r`The poet, who's poems we read, visited our class.`,
          r`Ask the clerk who's on duty for a parking permit.`,
          r`Nobody knew who's bag was left behind on the bus.`,
        ],
        correctAnswer: 2,
        explanation: r`Expand each one: "the clerk who is on duty" makes sense, so "who's" is correct there. "Who is team," "who is poems" and "who is bag" make no sense; each is followed by a thing owned and needs "whose."`,
      },
    ],
  },
  [r`"The geese return in March, and their usually gone by the first frost." Which of there, their and they're fits?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which pair of words fills the blanks correctly? "___ coats are hanging by the door, and ___ waiting in the car."`,
        options: [r`There / their`, r`Their / they're`, r`They're / there`, r`Their / there`],
        correctAnswer: 1,
        explanation: r`The coats belong to them, so the first blank takes the ownership form "Their." The second blank needs a subject and a verb, "they are waiting," so it takes "they're." "There" names a place and leaves the second clause without a subject, and "They're coats" would read "They are coats."`,
      },
      {
        question: r`In which sentence is "their" used correctly?`,
        options: [
          r`Their are two trails that lead to the summit.`,
          r`Their sure the upper trail is open this week.`,
          r`Their is a small ranger station at the top.`,
          r`Their tents were set up beside the lake.`,
        ],
        correctAnswer: 3,
        explanation: r`"Their" means belongs to them, so it must come before something owned, as in "Their tents." The sentences that open "Their are" and "Their is" need "There," which starts "there is" and "there are." "Their sure" needs "They're," because the sentence means "They are sure."`,
      },
    ],
  },
  [r`Extra information in the middle of a sentence opens with a dash and closes with a comma. What rule is broken?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence fences off its extra information with a mismatched pair?`,
        options: [
          r`The canal, dug by hand in 1840, still carries barges.`,
          r`The canal (dug by hand in 1840) still carries barges.`,
          r`The canal — dug by hand in 1840, still carries barges.`,
          r`The canal — dug by hand in 1840 — still carries barges.`,
        ],
        correctAnswer: 2,
        explanation: r`The version that opens with a dash and closes with a comma mixes two marks, and pairs must match. Two commas, two parentheses and two dashes are all correct, since lifting out "dug by hand in 1840" leaves "The canal still carries barges."`,
      },
      {
        question: r`Which version passes the lift-out test, leaving a complete sentence when the words between the dashes are removed?`,
        options: [
          r`The mayor — a former teacher — opened the new school.`,
          r`The mayor — a former teacher opened — the new school.`,
          r`The mayor a — former teacher — opened the new school.`,
          r`The — mayor a former teacher — opened the new school.`,
        ],
        correctAnswer: 0,
        explanation: r`Lifting out "a former teacher" leaves "The mayor opened the new school," a complete sentence. The other versions leave "The mayor the new school," "The mayor a opened the new school" and "The opened the new school," none of which is a sentence. The dashes must fence off exactly the extra information.`,
      },
    ],
  },
  [r`"The crew had one goal — reaching camp before dark." Why is a single dash correct here?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which sentence could the dash be replaced by a colon without creating an error?`,
        options: [
          r`The team's best player — scored in every game.`,
          r`The team had one clear weakness — its defense.`,
          r`The team, which had — one weakness, lost often.`,
          r`The team had — one weakness and a slow defense.`,
        ],
        correctAnswer: 1,
        explanation: r`A single dash near the end works like a colon only after a complete sentence. "The team had one clear weakness" stands alone, and "its defense" names the weakness, so a colon fits there too. In the other sentences the words before the dash are unfinished: a subject without its verb, or a verb without its object.`,
      },
      {
        question: r`Why is the dash wrong in "The best seat in the theater is — the one in the front row."?`,
        options: [
          r`A dash can never come near the end of a sentence.`,
          r`A dash must always be followed by a list of items.`,
          r`The words after the dash form a complete sentence.`,
          r`The words before the dash are not a complete sentence.`,
        ],
        correctAnswer: 3,
        explanation: r`A single dash works like a colon, so the words before it must stand alone, and "The best seat in the theater is" stops on the verb. A single dash may come near the end of a sentence, it can introduce an explanation as well as a list, and "the one in the front row" is not a sentence.`,
      },
    ],
  },
  [r`"The bridge near the old mill — still carries trains." What is wrong with the dash?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence has a dash that must be removed?`,
        options: [
          r`The old bridge — built in 1890 — still carries cars.`,
          r`The bridge had one flaw — a crack in the east pier.`,
          r`The bridge across the river — still carries cars.`,
          r`The bridge — the town's oldest — still carries cars.`,
        ],
        correctAnswer: 2,
        explanation: r`In "The bridge across the river — still carries cars," the lone dash splits the subject "The bridge across the river" from its verb "carries." Nothing was opened and nothing can be lifted out, so no mark belongs there. The paired dashes in two other sentences fence off extra information, and the single dash after "one flaw" follows a complete sentence.`,
      },
      {
        question: r`A student defends the dash in "The map in the glove box — shows every trail." by saying that a long subject needs a pause. What is the best response?`,
        options: [
          r`A long subject earns no mark, so nothing goes before "shows."`,
          r`The dash is fine, because a long subject needs a break.`,
          r`A comma should replace the dash to give the needed break.`,
          r`A colon should replace the dash to lead into the verb.`,
        ],
        correctAnswer: 0,
        explanation: r`The subject is "The map in the glove box" and its verb is "shows," and no single mark may split them, however long the subject is. A pause in speech is not a reason for a mark. A comma splits the subject from the verb just as the dash does, and a colon needs a complete sentence before it.`,
      },
    ],
  },
  [r`"The children asked where the river went?" Should it end with a question mark or a period?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence should end with a question mark?`,
        options: [
          r`The guide asked whether anyone had seen the markers`,
          r`Nobody could say why the trail markers were removed`,
          r`The hikers wondered where the trail markers had gone`,
          r`Has anyone seen the trail markers since the last bend`,
        ],
        correctAnswer: 3,
        explanation: r`"Has anyone seen the trail markers" puts the verb "Has" before the subject "anyone," so it asks a direct question and ends with a question mark. The other three only report a question or an unknown fact, with the subject before the verb ("anyone had seen," "the trail markers were removed," "the trail markers had gone"), so they end with periods.`,
      },
      {
        question: r`A visitor asks, "When does the museum open?" Which sentence reports this as an indirect question?`,
        options: [
          r`The visitor asked when did the museum open.`,
          r`The visitor asked when the museum opened.`,
          r`The visitor asked when the museum opened?`,
          r`The visitor asked, when did the museum open.`,
        ],
        correctAnswer: 1,
        explanation: r`An indirect question uses statement word order, with the subject "the museum" before the verb, and ends with a period. "When did the museum open" keeps question word order inside a statement. A question mark belongs only to a direct question, so it is wrong after a reported one.`,
      },
    ],
  },
  [r`"The gates open at nine", the guard said. What is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence punctuates the poem title correctly?`,
        options: [
          r`Kai read "Lake Song", a short poem, to the class.`,
          r`Kai read "Lake Song, a short poem, to the class.`,
          r`Kai read "Lake Song," a short poem, to the class.`,
          r`Kai read "Lake Song," a short poem", to the class.`,
        ],
        correctAnswer: 2,
        explanation: r`A comma at the end of a quotation goes inside the closing quotation mark, so "Lake Song," is correct. Putting the comma outside breaks that rule. One version never closes the opening quotation mark, and another adds a second closing mark that has no opening partner.`,
      },
      {
        question: r`A student wrote "Turn left at the mill", the farmer said. What change fixes the punctuation?`,
        options: [
          r`Move the comma so that it follows the word said.`,
          r`Move the comma inside the closing quotation mark.`,
          r`Delete the closing quotation mark after the word mill.`,
          r`Replace the comma with a period after the word mill.`,
        ],
        correctAnswer: 1,
        explanation: r`A comma that ends a quotation goes inside the closing quotation mark: "Turn left at the mill," the farmer said. Deleting the closing mark leaves the opening one without a partner. A period would end the sentence before "the farmer said," and a comma after "said" has no job there.`,
      },
    ],
  },
}
