import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-words-in-context-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A Reading stem asks what a word 'most nearly means' as it is used in the passage. What kind of word should you expect, and what is the real question?`]: {
    question: r`By the fourth hour of the climb, the group's energy had begun to flag. Talk died away, the pace slowed, and two hikers sat down on a rock and refused to move until the guide passed round the last of the oranges. Twenty minutes later, fed and rested, they were climbing well again and joking about the view.

As it is used in the passage, the word "flag" most nearly means:`,
    options: [r`signal`, r`weaken`, r`label`, r`wave`],
    correctAnswer: 1,
    explanation: r`"Flag" is a common word in a less common sense here: energy that "had begun to flag" is followed by talk dying away and the pace slowing, so it means weaken. "Signal", "wave" and "label" come from the familiar senses of the noun (a banner you wave, a marker you attach), and none can describe a group's energy.`,
  },
  [r`What are the four steps of substitute and reread on a words-in-context question?`]: {
    question: r`The fire company's newest volunteers were still raw that spring. None of them had fought a real fire, and two could not unroll a hose in the drill yard without tangling it. Captain Ives paired each of them with a veteran and kept them off the ladders until August.

A student reads the choices first, picks "uncooked" for "raw" because it is the meaning they know best, and moves on. Which step of the method would most directly have caught this mistake?`,
    options: [r`Putting the choice back in the sentence`, r`Reading the question stem a second time`, r`Choosing the most familiar meaning`, r`Skimming ahead to the next question`],
    correctAnswer: 0,
    explanation: r`Substituting the choice and rereading would show at once that volunteers cannot be "uncooked"; the sentence needs a word like inexperienced. Rereading the stem tells you nothing new, skimming ahead skips the check altogether, and choosing the most familiar meaning is exactly the habit that produced the error.`,
  },
  [r`Rock is 'sound enough to carry a road'. The choices are noisy, solid, sensible and thorough. Why can you not answer from memory?`]: {
    question: r`Mayor Lund had a long list of projects for her second year, but one matter was more pressing than the rest. The town's only bridge had been closed to trucks since March, and the feed store, the lumber yard and the dairy were all running short of supplies. She asked the council to put the bridge ahead of everything else.

All four choices below are real meanings of "pressing". As it is used in the passage, the word most nearly means:`,
    options: [r`squeezing`, r`ironing`, r`urgent`, r`crowding`],
    correctAnswer: 2,
    explanation: r`Only the sentence decides: a matter that must come ahead of everything else, while businesses run short, is urgent. "Squeezing", "ironing" and "crowding" are real senses of "pressing" (pressing fruit, pressing a shirt, a crowd pressing forward), which is why memory alone cannot choose, but none describes a matter on a mayor's list.`,
  },
  [r`'Her reply was terse: three words.' What kind of clue follows the colon, and what other signals introduce it?`]: {
    question: r`It was a lean year for the Haskell farm: the corn came in short, the hay rotted in a wet August, and the family sold two of its cows to get through the winter. Nobody in the house complained aloud, but the children noticed that their mother stopped buying sugar.

As it is used in the passage, the word "lean" most nearly means:`,
    options: [r`slim in build`, r`tilted sideways`, r`low in fat`, r`poor in harvest`],
    correctAnswer: 3,
    explanation: r`The colon introduces a restatement: a short corn crop, rotted hay and cows sold to survive all describe a year that produced little, so "lean" means poor in harvest. "Slim in build" and "low in fat" are the familiar senses for a person or for meat, and "tilted sideways" confuses the adjective with the verb "to lean".`,
  },
  [r`'Although the first act dragged, the second was brisk.' What kind of clue is 'although', and how does it give you the meaning?`]: {
    question: r`Although Dr. Halvorsen's lectures were famously dry, her laboratory sessions were anything but. Students mixed solutions that changed color, built small electric motors, and once spent an afternoon chasing a beetle that had escaped from its jar. Enrollment in her course doubled in three years, and most students said the lab was the reason.

As it is used in the passage, the word "dry" most nearly means:`,
    options: [r`boring`, r`rainless`, r`thirsty`, r`alcohol-free`],
    correctAnswer: 0,
    explanation: r`"Although" sets the lectures against lab sessions full of color changes, motors and a runaway beetle, so "dry" must mean the opposite of lively: boring. "Rainless" and "thirsty" are the familiar senses for weather and for people, and "alcohol-free" (a dry town) has nothing to do with a lecture.`,
  },
  [r`'Thin' describes a person in one sentence and a piece of evidence in another. Which check does this show, and what does 'thin' mean each time?`]: {
    question: r`The new pastry chef at the Larch Hotel had a reputation for rich desserts, and her first menu kept the promise: a chocolate torte made with a pound of butter, a custard thick with cream and egg yolks, and a cheesecake so dense it was cut in slivers. Guests praised every dish, though few could finish one.

The word "rich" means wealthy when it describes a person. As it describes the desserts in the passage, it most nearly means:`,
    options: [r`wealthy in money`, r`fertile like soil`, r`heavy with fat`, r`vivid in color`],
    correctAnswer: 2,
    explanation: r`Ask what kind of thing is described: desserts made with butter, cream and egg yolks, which guests could not finish, so "rich" means heavy with fat. "Wealthy in money" is the sense for a person, "fertile like soil" is the sense for land, and "vivid in color" fits a rich red, not a torte or a custard.`,
  },
  [r`A passage praises a short book as 'economical', and readers 'wanted more'. A choice says 'stingy', a sense the dictionary does list. Keep it or reject it?`]: {
    question: r`Reviewers had worried that a first-time director would overload the film with special effects. Instead, Ana Ruiz was sparing with them: a single storm scene, one burning barn, and otherwise only the faces of her actors. Audiences left talking about those faces, and the film's quiet power won it the festival's top prize.

As it is used in the passage, the word "sparing" most nearly means:`,
    options: [r`merciful`, r`restrained`, r`miserly`, r`scarce`],
    correctAnswer: 1,
    explanation: r`The passage praises the director, so the word must point in a positive direction, and "restrained" fits her deliberate, limited use of effects. "Miserly" describes the same holding back but blames it, the wrong direction for praise. "Merciful" is the sense in sparing a life, and "scarce" describes the effects themselves, not how the director used them.`,
  },
  [r`A stem asks what a phrase such as 'the long way round' most nearly refers to. What kind of answer are you after, and where do you look?`]: {
    question: r`For years the bakery on Dock Street sold one thing: a plain white loaf, baked before dawn. When Ines Barro took it over, she added rye, then seeded rolls, then a dark bread from her grandmother's village. Regular customers grumbled at first. Within a year most of them bought at least one of her breads each week, and the old white loaf, once the whole business, filled a single shelf.

As it is used in the passage, the phrase "the whole business" most nearly refers to:`,
    options: [r`the new breads Barro added`, r`the bakery's grumbling customers`, r`the bread from Barro's village`, r`the bakery's only product`],
    correctAnswer: 3,
    explanation: r`Trace the phrase backward: the white loaf was "once" the whole business because for years it was the only thing the bakery sold. The new breads and the village bread are what came later, which reverses the time order, and the grumbling customers are a nearby noun that the phrase does not point to.`,
  },
  [r`What are the two traps on a 'the phrase X most nearly refers to' question?`]: {
    question: r`The first season of the Elm Street community garden went badly. Half the plots were abandoned by July, and the tomatoes rotted on the vine. In September the organizers met in the church hall and drew up new rules: smaller plots, a shared watering schedule, a waiting list. The next summer every plot was tended into October. By then the organizers had a name for the summer before: a dress rehearsal.

As it is used in the passage, the phrase "a dress rehearsal" most nearly refers to:`,
    options: [r`a costumed practice of a play`, r`the September meeting's rules`, r`a failed first try at the garden`, r`the second, well-tended summer`],
    correctAnswer: 2,
    explanation: r`The phrase names "the summer before", the failed first season, which served as practice for the successful one. A costumed practice of a play is the dictionary sense of the words read literally. The September rules and the second summer are nearby referents, but the phrase points back to the first season, not to either of them.`,
  },
  [r`A writer says 'the meeting was a storm'. What three steps turn a metaphor or simile into plain terms?`]: {
    question: r`The new manager's first staff meeting was a cold shower. She read out the store's losses for the year, line by line, and then listed the shifts she would be cutting. Nobody argued. Afterward, in the stockroom, two of the longest-serving clerks agreed that they had been thinking about other jobs for some time.

The description of the meeting as "a cold shower" most nearly means that the meeting:`,
    options: [r`was a shocking and sobering experience`, r`took place in an unheated stockroom`, r`was brief and ended with a vote`, r`made the staff angry and loud`],
    correctAnswer: 0,
    explanation: r`Really described: the meeting. Quality the image lends: a cold shower is a sudden, unpleasant jolt that wakes you up. Together, the meeting shocked and sobered the staff, as the losses and cut shifts show. The unheated room reads the image literally, "angry and loud" is contradicted by "Nobody argued", and no vote is mentioned.`,
  },
  [r`A captain says of a bridge report that he 'had seen this weather before'. One choice says he had sailed through many storms. Why is that choice tempting, and why is it wrong?`]: {
    question: r`When the shipyard closed, Teodor Nash spent a year applying for jobs that went to younger men. Then a neighbor asked him to fix a porch, another asked about a fence, and by spring he had more carpentry than he could handle. His wife liked to say that he had been looking for a door and found a window instead.

The wife's remark that Nash "had been looking for a door and found a window" most nearly means that he:`,
    options: [r`installed doors and windows for pay`, r`moved to a house with more light`, r`went back to work at the shipyard`, r`found work by a route he had not tried`],
    correctAnswer: 3,
    explanation: r`Really described: his search for work. A door is the expected way in and a window an unplanned one, so in plain words he found work by a route he had not tried, through neighbors' repairs. Installing doors and windows and moving to a brighter house reuse the image's own words literally, and the shipyard had closed.`,
  },
  [r`The same small room can be called 'cozy' or 'cramped'. What differs between the two words, and what does the ACT ask about it?`]: {
    question: r`Two ads described the same third-floor apartment on Vine Street. One called it "snug, with a view of the treetops." The other called it "compact, with windows facing the park." The rooms, the rent and the view were identical in every way. Only the second ad mentioned that the building had no elevator.

Compared with "compact", the word "snug" presents the apartment as:`,
    options: [r`smaller than the other ad said`, r`warm and comfortable to live in`, r`cheaper than nearby apartments`, r`crowded and unpleasant inside`],
    correctAnswer: 1,
    explanation: r`Both words describe the same small space, so the difference is connotation: "snug" carries warmth and comfort, while "compact" only reports the size. The apartment is not smaller in one ad, since the rooms were identical, and "crowded and unpleasant" is the feeling of a word like cramped, the wrong direction. Neither word is about rent.`,
  },
  [r`What is the swap test for a question such as 'the author's use of the word X most strongly suggests'?`]: {
    question: r`The flood reached the town on a Tuesday night. By Wednesday morning the water had swallowed the lower half of Main Street, the post office, the feed store and the first row of houses along the river. Volunteers in rowboats spent the day ferrying families to the school on the hill, where cots had been set up since Monday.

A reader swaps "swallowed" for the neutral word "covered". Which idea is lost in the swap?`,
    options: [r`that the flood consumed all it reached`, r`that the water arrived during the night`, r`that the volunteers rescued families`, r`that the water rose slowly over a week`],
    correctAnswer: 0,
    explanation: r`With "covered", the sentence still says where the water was, but the sense of a flood devouring the street, as if eating it, is gone; that is the idea the word adds. The night arrival and the rescue survive the swap because other words state them, and a slow rise over a week contradicts a flood that arrived overnight.`,
  },
  [r`A council 'processed forty residents' at a hearing. A choice says the word suggests the council kept a written record. What trap is this?`]: {
    question: r`The new owners of the Whitlow mill toured the floor on their first morning. They did not stop to speak with anyone. One of them carried a clipboard and, as they passed each loom, made a mark beside the weaver's name. By noon, the foreman told his wife that evening, the owners had tallied all ninety workers, and not one of them had asked what anybody did.

The foreman's use of the word "tallied" most strongly suggests that the owners:`,
    options: [r`kept a written count of the looms`, r`planned to hire ninety more workers`, r`treated the weavers as items to count`, r`praised each weaver's careful work`],
    correctAnswer: 2,
    explanation: r`Swap "tallied" for "met" and what is lost is the sense of people counted like stock: the owners spoke to no one and made a mark per name. "A written count of the looms" only defines the word, and wrongly, since the marks went beside weavers' names. Nothing suggests praise or new hiring.`,
  },
  [r`Two choices on a words-in-context question both seem close. What three tests separate them?`]: {
    question: r`The zoning committee gave the proposal for a riverside bike path a warm reception. Members thanked its authors, asked two polite questions about parking, and voted to take the plan up again in March. No one called it brilliant, and no one moved to adopt it that night.

As it is used in the passage, the word "warm" most nearly means:`,
    options: [r`heated`, r`rapturous`, r`hostile`, r`friendly`],
    correctAnswer: 3,
    explanation: r`Members were polite and willing to take the plan up again, but "No one called it brilliant", so "friendly" fits. "Rapturous" points the right way but fails on degree, since the praise was mild. "Hostile" fails on direction, and "heated" fails on fit: it reads "warm" as a temperature, or as an angry debate, not as a kind welcome.`,
  },
  [r`Mockery fades into 'guarded respect', and 'nobody praised him aloud'. Why is 'wholehearted' wrong even though it points in the right direction?`]: {
    question: r`The new principal's plan to start school an hour later met a mild response from teachers. At the first meeting a few nodded, one asked about bus schedules, and the rest took notes. Nobody objected, and nobody volunteered to help run the trial. "It might work," the union representative told a reporter. "We'll see in June."

As it is used in the passage, the word "mild" most nearly means:`,
    options: [r`gentle`, r`lukewarm`, r`thrilled`, r`furious`],
    correctAnswer: 1,
    explanation: r`Teachers nodded, took notes and waited to "see in June": interest held back, so "lukewarm" fits. "Thrilled" points the right way but is far too strong, since nobody even volunteered to help. "Furious" is the wrong direction (nobody objected), and "gentle" fits a mild person or mild weather, not a response to a plan.`,
  },
}
