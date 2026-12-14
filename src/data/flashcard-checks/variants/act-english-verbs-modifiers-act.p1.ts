import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-verbs-modifiers-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Every choice is a form of the same verb (walks, walked, has walked, will walk). How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence shifts tense even though the time does not change?`,
        options: [
          r`The guests arrived at noon, and the band began to play.`,
          r`The guests arrive at noon, and the band begins to play.`,
          r`The guests arrived at noon, and the band starts to play.`,
          r`The guests will arrive at noon, and the band will play.`,
        ],
        correctAnswer: 2,
        explanation: r`"Arrived" is past, and nothing in the sentence says the time moves, so "starts" is an unexplained jump to the present. The version with "arrived ... began" stays in the past, the one with "arrive ... begins" stays in the present, and the one with "will arrive ... will play" stays in the future.`,
      },
      {
        question: r`A paragraph tells a story in the past tense. Its next sentence reads: "The crowd cheers as the runners cross the line." What is the best revision?`,
        options: [
          r`Change both verbs to the past: "cheered" and "crossed."`,
          r`Keep both verbs, since the sentence is correct by itself.`,
          r`Change only "cheers" to "cheered" and keep "cross" as is.`,
          r`Change both verbs to the future: "will cheer" and "will cross."`,
        ],
        correctAnswer: 0,
        explanation: r`The paragraph sets a past time frame, so both verbs in the new sentence must be past: "cheered" and "crossed." A sentence that is fine on its own can still be wrong in its paragraph. Changing only one verb leaves a present verb in a past story, and the future fits neither.`,
      },
    ],
  },
  [r`'The mill closed in 1970, but the building still stands today.' Why is the change from past to present correct?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"Researchers showed in 1912 that the disease spreads through water." Why is the present tense "spreads" correct?`,
        options: [
          r`The sentence describes an event that happened in 1912.`,
          r`Present tense always follows the word "that" in a report.`,
          r`The researchers are still running the same experiment.`,
          r`How the disease spreads is a fact that is still true.`,
        ],
        correctAnswer: 3,
        explanation: r`"Showed" is past because the showing happened in 1912, but how the disease spreads is still true today, so it stays in the present. An event from 1912 would take the past, not the present. Nothing requires the present after "that," and the sentence says nothing about the experiment still running.`,
      },
      {
        question: r`Which sentence should have its second verb changed?`,
        options: [
          r`The bridge opened in 1931 and is still in use today.`,
          r`The bell rang at noon, and the students hurry outside.`,
          r`The well dried up in 1990 and is now full of grass.`,
          r`The fort fell in 1781, but its walls still stand today.`,
        ],
        correctAnswer: 1,
        explanation: r`In the bell sentence nothing marks a change of time, so "hurry" should match "rang" and become "hurried." In the other three sentences a time clue ("still ... today" or "now") marks the move from then to now, so the present tense is right.`,
      },
    ],
  },
  [r`'By the time the bus arrived, the rain ___ stopped.' Which helping verb fills the blank, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The crowd groaned when the referee announced that the visiting team [scores] again in the final minute.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`will score`, r`has scored`, r`had scored`],
        correctAnswer: 3,
        explanation: r`The goal came before the referee "announced" it, and the announcement is itself past, so the earlier action takes "had scored." "Scores" is present and "will score" is future, which clash with "groaned" and "announced." "Has scored" ties the goal to the present instead of placing it before another past event.`,
      },
      {
        question: r`A sentence reads: "The museum had closed when we arrived." What does "had closed" tell the reader?`,
        options: [
          r`The museum closed before we arrived.`,
          r`The museum closed after we arrived.`,
          r`The museum closed just as we arrived.`,
          r`The museum will close once we arrive.`,
        ],
        correctAnswer: 0,
        explanation: r`"Had" marks the earlier of two past actions, so the closing came first and the arrival second. Reading it as "after" or "just as" ignores what "had" signals. The future reading ignores that both verbs are past.`,
      },
    ],
  },
  [r`'Rafael has lived here since 2019' but 'Rafael moved here in 2019.' What decides between has and the simple past?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which phrase correctly completes the sentence "The orchard has produced apples ___"?`,
        options: [r`forty years ago`, r`for forty years`, r`in the year 1980`, r`back in the 1980s`],
        correctAnswer: 1,
        explanation: r`"Has produced" needs a period that reaches the present, and "for forty years" is one: the orchard began then and still produces. "Forty years ago," "in the year 1980" and "back in the 1980s" name finished past times, which take the simple past "produced."`,
      },
      {
        question: r`A sentence reads: "Lena has studied French for three years." What does "has studied" tell the reader?`,
        options: [
          r`Lena studied it once, three years ago, and stopped.`,
          r`Lena will begin to study it three years from now.`,
          r`Lena began three years ago and still studies it.`,
          r`Lena studied it before another past event began.`,
        ],
        correctAnswer: 2,
        explanation: r`"Has" with "for" describes a period that started in the past and reaches the present, so Lena is still studying. A finished study would take the simple past "studied." Study before another past event would take "had studied," and a future start would take "will."`,
      },
    ],
  },
  [r`'The crew had went home' and 'They begun late.' What verb-form rule does each break?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence uses every verb form correctly?`,
        options: [
          r`The race had begun before the rain began.`,
          r`The race had began before the rain begun.`,
          r`The race had begun before the rain begun.`,
          r`The race had began before the rain began.`,
        ],
        correctAnswer: 0,
        explanation: r`After the helping verb "had," the participle "begun" is needed, and the verb that stands alone takes the simple past "began." "Had began" puts the simple past after a helping verb, and "the rain begun" lets the participle stand alone as the verb.`,
      },
      {
        question: r`Which sentence uses a form of the verb "see" correctly?`,
        options: [
          r`We seen the comet from the roof last night.`,
          r`We saw the comet from the roof last night.`,
          r`We have saw the comet from the roof last night.`,
          r`We had saw the comet from the roof last night.`,
        ],
        correctAnswer: 1,
        explanation: r`With no helping verb, the simple past "saw" is the verb. "We seen" uses the participle alone, which is never correct. "Have saw" and "had saw" put the simple past after a helping verb, where the participle "seen" belongs.`,
      },
    ],
  },
  [r`'If they had checked the forecast, they would of chose a different trail.' What are the two errors?`]: {
    kind: 'concept',
    more: [
      {
        question: r`If the bus had been on time, we [would have took] the earlier train.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`would of taken`, r`would have taken`, r`would has taken`],
        correctAnswer: 2,
        explanation: r`The helping verb is "would have," and after "have" the verb "take" becomes its participle, "taken." The original puts the simple past "took" after a helping verb. "Would of" writes the sound of "would've," and "would has" is not a helping verb at all.`,
      },
      {
        question: r`A student writes "should of" in an essay because it sounds right when spoken. Why is it wrong?`,
        options: [
          r`"Should of" is correct only in speech, never in formal writing.`,
          r`"Should" can never be followed by another helping verb.`,
          r`"Of" is right only before a past participle such as "gone."`,
          r`The sound is "should've," which is short for "should have."`,
        ],
        correctAnswer: 3,
        explanation: r`"Should've" is the spoken short form of "should have," so "should of" just writes down the sound, and it is never correct anywhere. "Should" is followed by the helping verb "have" all the time ("should have gone"). "Of" is never part of the verb, whatever follows it.`,
      },
    ],
  },
  [r`A sentence opens 'Hoping to win the scholarship,'. What must come right after the comma?`]: {
    kind: 'concept',
    more: [
      {
        question: r`As written, who or what finished the exam in "Having finished the exam early, the hallway was quiet for Omar"?`,
        options: [
          r`Omar, the only person named in the sentence`,
          r`The hallway, the first noun after the comma`,
          r`The exam, since it is the object of "finished"`,
          r`No one, because the phrase has no subject`,
        ],
        correctAnswer: 1,
        explanation: r`A reader attaches an opening phrase to the first noun after the comma, so as written the hallway finished the exam. That is why the modifier dangles. Omar is meant, but "Omar" comes too late to fix it, and the exam is what was finished, not who finished it.`,
      },
      {
        question: r`Which sentence attaches "Nervous about the speech" to the right person?`,
        options: [
          r`Nervous about the speech, Ravi's hands shook at the podium.`,
          r`Nervous about the speech, the podium was gripped by Ravi.`,
          r`Nervous about the speech, Ravi gripped the podium tightly.`,
          r`Nervous about the speech, the hands of Ravi shook badly.`,
        ],
        correctAnswer: 2,
        explanation: r`Ravi is the one who is nervous, so "Ravi" must be the first noun after the comma. "Ravi's hands" is the possessive trap: the noun is "hands." "The hands of Ravi" and "the podium" also make something other than Ravi nervous.`,
      },
    ],
  },
  [r`'The waiter served a steak to the customer that was undercooked.' What is wrong, and how is it fixed?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A coach wants to say that the team won all but two of its games. Which sentence says this?`,
        options: [
          r`The team nearly won every game this season.`,
          r`Nearly the team won every game this season.`,
          r`The team won every game nearly this season.`,
          r`The team won nearly every game this season.`,
        ],
        correctAnswer: 3,
        explanation: r`A limiting word goes right before what it limits, and the coach means nearly every game, so "won nearly every game." "Nearly won every game" says the team came close to winning each game and won none. The other two placements give "nearly" nothing sensible to limit.`,
      },
      {
        question: r`Which revision fixes "We bought a cake from the bakery covered in chocolate frosting"?`,
        options: [
          r`We bought a cake covered in chocolate frosting from the bakery.`,
          r`Covered in chocolate frosting, we bought a cake from the bakery.`,
          r`We bought from the bakery covered in chocolate frosting a cake.`,
          r`We, covered in chocolate frosting, bought a cake from the bakery.`,
        ],
        correctAnswer: 0,
        explanation: r`The cake is covered in frosting, so "covered in chocolate frosting" must sit right after "a cake." The original makes the bakery frosted. Moving the phrase to the front or after "We" makes the buyers frosted, and the version ending in "a cake" still sets the phrase next to "the bakery."`,
      },
    ],
  },
  [r`The choices differ only by -ly ('quick' or 'quickly'). How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In "The ferry moved steady through the fog," the word "steady" should be "steadily." Why?`,
        options: [
          r`It describes "ferry," a noun, so it takes the adverb.`,
          r`It describes "fog," a noun, so it takes the adverb.`,
          r`It describes "moved," a verb, so it takes the adverb.`,
          r`Any word that comes after a verb must end in -ly.`,
        ],
        correctAnswer: 2,
        explanation: r`The word tells how the ferry "moved," a verb, and a verb takes the adverb "steadily." A word describing a noun such as "ferry" or "fog" would take the adjective, not the adverb. Position alone does not decide: after a linking verb such as "is," the adjective is right.`,
      },
      {
        question: r`By late May the lake was still [unbearable] cold for swimming.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`unbearably`, r`unbearableness`, r`more unbearable`],
        correctAnswer: 1,
        explanation: r`The word tells how cold the lake was, so it describes the adjective "cold" and must be the adverb "unbearably." "Unbearable" and "more unbearable" are adjectives, which describe nouns, and "unbearableness" is a noun.`,
      },
    ],
  },
  [r`'The soup tastes good' or 'tastes well'? 'I feel bad' or 'I feel badly'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence uses a linking verb with the right describing word?`,
        options: [
          r`The cake tastes sweetly after it cools.`,
          r`The singer seems nervously before shows.`,
          r`The water feels coldly in early spring.`,
          r`The road becomes icy late in the night.`,
        ],
        correctAnswer: 3,
        explanation: r`"Becomes" is a linking verb, and "icy" describes the subject "road," a noun, so the adjective is right. "Tastes," "seems" and "feels" are linking verbs too, so "sweetly," "nervously" and "coldly" should be the adjectives "sweet," "nervous" and "cold."`,
      },
      {
        question: r`A student changes "The bread smells fresh" to "The bread smells freshly" because "smells" is a verb. What is the best evaluation?`,
        options: [
          r`Wrong: "smells" links to "bread," so the adjective stays.`,
          r`Right: any word that follows a verb must take the -ly.`,
          r`Right: "freshly" is needed because the bread is new.`,
          r`Wrong: it should be "more fresh," since it compares.`,
        ],
        correctAnswer: 0,
        explanation: r`"Smells" here is a linking verb: the word after it describes the bread, a noun, so the adjective "fresh" stays. A word after a linking verb does not take -ly. Nothing in the sentence is compared, so "more fresh" adds a comparison that is not there.`,
      },
    ],
  },
  [r`'Of the two routes, the coast road is the ___.' Shorter or shortest, and what is the rule?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence compares the two plans correctly?`,
        options: [
          r`Of the two plans, the second is usefuller.`,
          r`Of the two plans, the second is more useful.`,
          r`Of the two plans, the second is most useful.`,
          r`Of the two plans, the second is more usefuller.`,
        ],
        correctAnswer: 1,
        explanation: r`Two plans take the comparative, and a long word like "useful" forms it with "more": "more useful." "Usefuller" puts the short-word ending on a long word, "most useful" is for three or more, and "more usefuller" uses both "more" and "-er" at once.`,
      },
      {
        question: r`Which choice correctly completes "The second crew worked ___ than the first"?`,
        options: [r`carefuller`, r`more carefuller`, r`most carefully`, r`more carefully`],
        correctAnswer: 3,
        explanation: r`Two crews are compared, and an -ly adverb forms its comparative with "more": "more carefully." "Carefuller" adds an ending to a long word, "more carefuller" doubles up, and "most carefully" is the form for three or more.`,
      },
    ],
  },
  [r`'The camp offers hiking, swimming, and to canoe.' How do you fix a list?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The festival is known for its music, its food, and [because it has fireworks].

Which choice is correct?`,
        options: [r`NO CHANGE`, r`having fireworks`, r`its fireworks`, r`it has fireworks`],
        correctAnswer: 2,
        explanation: r`The items that are not bracketed, "its music" and "its food," are nouns with "its," so the last item must be "its fireworks." The original and "it has fireworks" turn the item into a clause, and "having fireworks" turns it into an "-ing" phrase.`,
      },
      {
        question: r`In "Guests can swim in the lake, hike the ridge, fishing the pond, and rent a canoe," which item breaks the pattern?`,
        options: [r`fishing the pond`, r`swim in the lake`, r`hike the ridge`, r`rent a canoe`],
        correctAnswer: 0,
        explanation: r`"Swim," "hike" and "rent" are plain verbs that follow "can," so they set the pattern. "Fishing the pond" is an "-ing" form and should be "fish the pond."`,
      },
    ],
  },
  [r`'Noor is not only a talented singer but also dances well.' What rule does it break?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new trail is both shorter [and it is less steep] than the old one.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`and less steep`, r`but less steep`, r`and being less steep`],
        correctAnswer: 1,
        explanation: r`"Both ... and" needs the same form after each part: "shorter" and "less steep" are both describing words. The original adds a new subject and verb after "and," and "and being less steep" adds an "-ing" form. "Both" must pair with "and," not "but."`,
      },
      {
        question: r`Which sentence keeps its comparison with "than" parallel?`,
        options: [
          r`Biking to work is cheaper than to drive.`,
          r`To bike to work is cheaper than driving.`,
          r`Biking to work is cheaper than you drive.`,
          r`Biking to work is cheaper than driving.`,
        ],
        correctAnswer: 3,
        explanation: r`The two things compared must have the same form, and "biking" with "driving" pairs two "-ing" words. "Than to drive" and "to bike ... than driving" pair an "-ing" word with a "to" verb, and "than you drive" sets a clause against an "-ing" word.`,
      },
    ],
  },
  [r`'The streets of Lisbon are steeper than Madrid.' What is wrong, and what fixes it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence compares like with like?`,
        options: [
          r`The windows of the new school are wider than the old school.`,
          r`The windows of the new school are wider than that of the old school.`,
          r`The windows of the new school are wider than those of the old school.`,
          r`The windows of the new school are wider than the old school is.`,
        ],
        correctAnswer: 2,
        explanation: r`Windows must be compared with windows, and "those of" stands for the plural "windows." "That of" is singular and cannot stand for "windows." The other two compare windows with a whole school.`,
      },
      {
        question: r`Why is "The price of a ticket today is triple that of a ticket in 1990" correct?`,
        options: [
          r`"That" stands for "price," so a price is compared with a price.`,
          r`"That" stands for "ticket," so a ticket is compared with a ticket.`,
          r`"That" stands for "today," so two different years are compared.`,
          r`"That of" may follow any comparison, whatever is compared.`,
        ],
        correctAnswer: 0,
        explanation: r`"That of" stands for the singular noun being compared, "the price," so a price today is set against the price of a ticket in 1990. It does not stand for "ticket," because the sentence compares prices, not tickets, and "today" is not what is compared. "That of" fixes a comparison only when it stands for the same kind of thing.`,
      },
    ],
  },
  [r`'Mia runs faster than any player on the team.' Mia is on the team. What word is missing?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Theo is a member of the hiking club. Which sentence is logical?`,
        options: [
          r`Theo knows the trail better than anyone in the club.`,
          r`Theo knows the trail better than everyone in the club.`,
          r`Theo knows the trail better than all of the club.`,
          r`Theo knows the trail better than anyone else in the club.`,
        ],
        correctAnswer: 3,
        explanation: r`Theo belongs to the club, so "else" must leave Theo out of the group: "anyone else in the club." The other three compare Theo with a group that includes Theo, so Theo would have to know the trail better than Theo does.`,
      },
      {
        question: r`Port Avel is a city in Norland, not in Sudra. Which sentence about Port Avel is correct?`,
        options: [
          r`Port Avel is larger than any other city in Sudra.`,
          r`Port Avel is larger than any city in Sudra.`,
          r`Port Avel is larger than any cities in Sudra.`,
          r`Port Avel is larger than any city's in Sudra.`,
        ],
        correctAnswer: 1,
        explanation: r`"Other" is needed only when the thing compared belongs to the group. Port Avel is not in Sudra, so "any city in Sudra" is correct, and "any other city in Sudra" wrongly suggests Port Avel is one of them. "Any cities" breaks the singular after "any," and "any city's" adds a possessive with nothing to own.`,
      },
    ],
  },
  [r`'Unlike most desert plants, the roots of the mesquite reach deep water.' What is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which opening phrase fits before "the new phone has a battery that can be swapped out"?`,
        options: [
          r`Unlike the earlier phone models,`,
          r`Unlike earlier models' batteries,`,
          r`Unlike the batteries in old ones,`,
          r`Unlike the earlier models' cases,`,
        ],
        correctAnswer: 0,
        explanation: r`The first noun after the comma is "the new phone," so the "Unlike" phrase must name other phones: "the earlier phone models." The phrases about batteries or cases compare those parts with a whole phone, which is not the same kind of thing.`,
      },
      {
        question: r`Like a bee, [a hummingbird's tongue] gathers nectar from flowers.

Which choice is correct?`,
        options: [r`NO CHANGE`, r`its tongue`, r`a hummingbird`, r`a hummingbird's beak`],
        correctAnswer: 2,
        explanation: r`"Like a bee" must be followed by another animal, so "a hummingbird" belongs right after the comma. The original and "a hummingbird's beak" compare a bee with a body part. "Its tongue" also compares a bee with a tongue and leaves "its" unclear.`,
      },
    ],
  },
}
