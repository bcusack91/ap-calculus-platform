import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-cross-text-positions`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Cross-text: after you read each text, what one line should you say to yourself?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Many gardeners say that talking to houseplants helps them grow, pointing to plants that thrived after daily chats.

**Text 2:** Botanist Irene Falk grew ferns beside a speaker playing recorded speech and ferns in silence. The two groups grew at the same rate.

Based on the texts, how would Falk (Text 2) most likely respond to the gardeners in Text 1?`,
        options: [r`By noting that ferns in her test grew no faster with speech than without it`, r`By agreeing that daily speech makes ferns grow faster than silence does`, r`By arguing that recorded speech slows the growth of most houseplants`, r`By urging gardeners to play music for their plants instead of talking`],
        correctAnswer: 0,
        explanation: r`One line per text: the gardeners claim that talk helps plants, based on plants that thrived; Falk found equal growth with and without speech. So she would point to that result. Agreement ignores her finding, "slows the growth" goes past "the same rate," and she never mentions music.`,
      },
      {
        question: r`**Text 1:** Librarian Rosa Kim argues that ending late fines brings lapsed borrowers back: card renewals rose 20 percent the year her branch dropped fines.

**Text 2:** Analyst Bo Hollis notes that a large housing complex opened beside Kim's branch that same year.

A one-line summary of Text 1 reads: "Kim claims that ending late fines brings borrowers back, based on ____." Which choice completes it?`,
        options: [r`a housing complex that opened beside her branch that year`, r`a survey of borrowers who said that fines kept them away`, r`a rise in card renewals the year her branch dropped fines`, r`a drop in card renewals at branches that kept their fines`],
        correctAnswer: 2,
        explanation: r`The "based on what" part of the line is the evidence Kim herself gives: renewals rose 20 percent the year fines ended. The housing complex is Hollis's point in Text 2, not her basis. No survey of borrowers and no other branches appear in either text.`,
      },
    ],
  },
  [r`What five things can Text 2 do with Text 1's claim?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** A toothpaste maker says its product whitens teeth, citing customers who rated their own smiles as brighter after a month of use.

**Text 2:** Dentist Paul Arce notes that people who expect a change tend to report one, so self-ratings cannot show that the teeth actually became whiter.

Which choice best describes what Text 2 does with the claim in Text 1?`,
        options: [r`It extends the claim by applying it to other dental products.`, r`It questions whether the evidence cited supports the claim.`, r`It rejects the claim by showing that the teeth grew darker.`, r`It qualifies the claim by limiting it to a month of use.`],
        correctAnswer: 1,
        explanation: r`Arce's target is the self-ratings: they cannot show real whitening, so the evidence does not support the claim. He does not say the teeth darkened, which would be a rejection. He mentions no other products and does not grant that the paste works for a limited time.`,
      },
      {
        question: r`**Text 1:** A travel guide states that the town's clock tower was built in 1640.

**Text 2:** The tower's cornerstone and the town's building ledger both give the year as 1712. The guide's date is simply an error.

Which choice best describes what Text 2 does with the statement in Text 1?`,
        options: [r`It qualifies the statement by limiting it.`, r`It extends the statement with a new detail.`, r`It explains the same date in another way.`, r`It rejects the statement as mistaken.`],
        correctAnswer: 3,
        explanation: r`This is the rare flat rejection: Text 2 says the date is "simply an error" and gives two records for 1712. It does not accept 1640 for part of the tower, so it is not a qualification. It adds nothing to the 1640 date and does not accept that date at all.`,
      },
    ],
  },
  [r`Extends or qualifies: what is the difference?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Teacher Lou Ames reports that keeping a class pet makes her students more eager to come to school.

**Text 2:** Researcher Kai Moran found the same rise in attendance in classes with pets. He also found that students in those classes argued with one another less often.

Which choice best describes how Text 2 relates to Text 1?`,
        options: [r`Text 2 accepts Text 1's claim but limits it to certain classes.`, r`Text 2 accepts the attendance rise but gives another cause for it.`, r`Text 2 accepts Text 1's claim and adds a further benefit to it.`, r`Text 2 doubts that the attendance reports can be relied upon.`],
        correctAnswer: 2,
        explanation: r`Moran confirms the attendance effect and then adds a second one, fewer arguments, so Text 2 extends the claim. It sets no limit on which classes benefit, so it does not qualify. It gives no rival cause and raises no doubt about the reports.`,
      },
      {
        question: r`**Text 1:** Chef Nan Ortiz claims that salting the cooking water makes pasta taste better.

Which sentence, if it were Text 2, would qualify Ortiz's claim instead of extending it?`,
        options: [r`Tasters preferred salted pasta, and they also found it firmer.`, r`Tasters preferred salted pasta, but only when it was served plain.`, r`Tasters preferred salted pasta, and cooks found it easier to time.`, r`Tasters could not tell salted pasta from unsalted in any test.`],
        correctAnswer: 1,
        explanation: r`"But only when it was served plain" accepts the claim and limits when it holds, which is what qualifying means. The two sentences with "and" accept the claim and add a benefit, so they extend it. Tasters who cannot tell the difference would reject the claim outright.`,
      },
    ],
  },
  [r`In most pairs, what does Text 2 accept from Text 1, and what does it challenge?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Students at Harlow School who joined the chess club earned higher math grades than their classmates. The principal concludes that chess sharpens math skills.

**Text 2:** The club's adviser invited only students who already had top math grades.

Which statement from Text 1 would the author of Text 2 most likely accept?`,
        options: [r`Chess club members earned higher math grades than classmates.`, r`Playing chess sharpened the math skills of the club's members.`, r`Any student who joins the chess club will see math grades rise.`, r`Chess club members had weak math grades before they joined.`],
        correctAnswer: 0,
        explanation: r`Text 2 does not dispute the fact that members had higher grades. It explains that fact: they were invited because their grades were already high. That undercuts the conclusion that chess sharpened their skills and the promise that any joiner will improve. Weak grades before joining is the reverse of what Text 2 says.`,
      },
      {
        question: r`**Text 1:** After a bakery began playing classical music, its morning sales rose 15 percent. The owner says the music puts customers in a buying mood.

**Text 2:** That same month, the coffee shop next door closed, sending its morning crowd to the bakery.

Which choice best describes how Text 2 relates to Text 1?`,
        options: [r`It shows the sales figure is wrong and supplies a corrected number.`, r`It supports the owner's reason by adding a second effect of the music.`, r`It grants the owner's reason but limits it to the morning hours.`, r`It lets the sales figure stand and undercuts the owner's reason for it.`],
        correctAnswer: 3,
        explanation: r`Text 2 never questions the 15 percent rise. It gives a different source for it, the crowd from the closed coffee shop, which weakens the step from "sales rose" to "the music did it." It corrects no number, says nothing more about the music, and does not grant the owner's reason.`,
      },
    ],
  },
  [r`Position map: which three things do you note for each text?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Historian Jo Reed argues that most medieval bridges in the region were paid for by merchants, citing donor lists carved on six of them.

**Text 2:** Archivist Sam Pell found town tax records showing that two of the bridges on Reed's list were funded by a levy on all households.

In a position map of Text 1, which choice gives the scope of Reed's claim?`,
        options: [r`The six bridges with carved donor lists`, r`All bridges that merchants ever crossed`, r`The two bridges in the town tax records`, r`Most of the region's medieval bridges`],
        correctAnswer: 3,
        explanation: r`Scope is how far the claim reaches, and Reed's claim is about "most medieval bridges in the region." The six bridges with donor lists are her evidence, which is narrower than her claim. The two bridges in the tax records come from Text 2, and "all bridges" is in neither text.`,
      },
      {
        question: r`**Text 1:** Many hikers believe that moss grows only on the north side of trees.

**Text 2:** Forester Hal Stroud surveyed 300 trunks in a shaded valley and found moss on every side, so he argues that moss follows moisture and not compass direction.

In a position map of Text 2, which part is the claim?`,
        options: [r`Moss follows moisture and not compass direction`, r`Moss was found on every side of 300 valley trunks`, r`Moss grows only on the north side of the trees`, r`Moss cannot grow on trunks in a shaded valley`],
        correctAnswer: 0,
        explanation: r`The claim is what Stroud says is true: moss follows moisture, not direction. The 300 trunks with moss on every side are the evidence he bases it on. Moss growing only on the north side is the hikers' belief in Text 1, and Text 2 shows moss growing in a shaded valley.`,
      },
    ],
  },
  [r`Scope words: Text 1 says X is "the main cause." Text 2 says X is "one cause among several." What exactly is in dispute?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Geologist Finn Aldo states that the crater was certainly made by a meteorite, citing melted glass found in its rim.

**Text 2:** Geologist Mei Sato agrees that the glass points toward an impact. Volcanic heat can form similar glass, she adds, so an impact is likely but not proven.

Which choice best states the point on which Sato differs from Aldo?`,
        options: [r`Whether melted glass was really found in the crater's rim`, r`How sure one can be that a meteorite made the crater`, r`Whether a meteorite is the likeliest source of the crater`, r`How long ago the crater and its rim of glass were formed`],
        correctAnswer: 1,
        explanation: r`Aldo says "certainly" and Sato says "likely but not proven," so they differ only on the degree of certainty. Sato accepts the glass and agrees that it points toward an impact, so she does not dispute the evidence or that an impact is the likeliest source. Neither text discusses the crater's age.`,
      },
      {
        question: r`**Text 1:** Critic Dee Lang writes that all of composer Ruth Vane's symphonies borrow folk melodies.

**Text 2:** Scholar Abe Koll traced folk tunes in five of Vane's eight symphonies and found none in the other three.

Based on the texts, which statement would Koll most likely make about Lang's claim?`,
        options: [r`It is false, since Vane never used any folk melodies.`, r`It is right, since each symphony borrows a folk tune.`, r`It fits most of the symphonies but not all of them.`, r`It fits just one of the symphonies that Vane composed.`],
        correctAnswer: 2,
        explanation: r`Koll found folk tunes in five of eight symphonies, so the borrowing is real and the word "all" is what fails. Saying Vane never used folk melodies ignores the five. Saying each symphony borrows ignores the three without folk tunes, and "just one" misstates the count.`,
      },
    ],
  },
  [r`What is the hinge, and which four parts of Text 1 does it usually fall on?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Because road salt melts ice quickly, engineer Tia Voss recommends that the county salt every road before each storm.

**Text 2:** Salt does clear ice fast, hydrologist Ben Obuya writes, but it washes into groundwater. Three county wells already exceed the sodium limit for drinking water.

Based on the texts, how would Obuya (Text 2) most likely respond to Voss's recommendation in Text 1?`,
        options: [r`By disputing her statement that salt melts the ice on roads quickly`, r`By proposing that the county close all of its roads during storms`, r`By pointing to a cost of the plan that her recommendation leaves out`, r`By agreeing that the county ought to salt every road before storms`],
        correctAnswer: 2,
        explanation: r`The hinge is the recommendation: Obuya grants that salt works and raises a cost Voss leaves out, sodium in the wells. He says salt "does clear ice fast," so he does not dispute her data. He proposes no road closures, and his "but" rules out simple agreement.`,
      },
      {
        question: r`**Text 1:** A poll found that 70 percent of residents rarely visit the city park. Council member Ray Cobb reads this as proof that residents do not value the park.

**Text 2:** In the same poll, 85 percent of residents said they would oppose selling the park, and many wrote that they like knowing it is there.

Which choice best describes how Text 2 bears on Text 1?`,
        options: [r`It challenges what Cobb takes the poll result to mean.`, r`It challenges the accuracy of the 70 percent figure.`, r`It challenges a plan that Cobb offers for the park.`, r`It challenges how many cities the result applies to.`],
        correctAnswer: 0,
        explanation: r`Text 2 uses the same poll, so the 70 percent figure stands. What it hits is Cobb's reading of that figure: people who rarely visit can still value the park. That makes the hinge the interpretation. Cobb offers no plan in Text 1, and neither text discusses other cities.`,
      },
    ],
  },
  [r`Narrow hinge, narrow answer: Text 2 calls Text 1's result "real" but doubts it would hold everywhere. What must the right choice say?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Window shades that close on their own cut summer cooling bills by a fifth in a trial on twelve office towers in Phoenix. The sponsors say buildings anywhere would save as much.

**Text 2:** The Phoenix savings are well measured. Phoenix, though, runs air conditioning eight months a year; in a mild coastal city there is far less cooling cost to cut.

Which choice names the exact point that the author of Text 2 disputes?`,
        options: [r`That the Phoenix towers cut cooling bills by a fifth`, r`That automatic shades are worth what they cost to buy`, r`That office towers use more cooling than houses do`, r`That buildings in other climates would save as much`],
        correctAnswer: 3,
        explanation: r`Text 2 calls the Phoenix savings "well measured" and questions only whether a mild city would save as much, so the dispute is about reach. The one-fifth cut is accepted. The price of the shades and a comparison between towers and houses appear in neither text.`,
      },
      {
        question: r`**Text 1:** A mentoring program halved staff turnover at a small design firm, and its founder says it would do the same at companies of any size.

**Text 2:** At a firm of thirty people, every new hire could be paired with a senior partner. The drop in turnover is not in question; whether a company of ten thousand could arrange such pairings is.

Based on the texts, how would the author of Text 2 most likely respond to the founder's claim in Text 1?`,
        options: [r`By granting the drop in turnover while doubting that mentoring is of use to any company`, r`By granting the drop in turnover while doubting it would carry over to far larger companies`, r`By questioning whether staff turnover at the small design firm really fell by half`, r`By urging large companies to pair each new hire with one of their senior partners`],
        correctAnswer: 1,
        explanation: r`Text 2 says the drop "is not in question" and doubts one thing: whether very large companies could arrange the same pairings. The choice that doubts mentoring for any company is too broad for that narrow point. Questioning the drop contradicts Text 2, and Text 2 urges nothing.`,
      },
    ],
  },
  [r`Response question ("how would the author of Text 2 most likely respond to..."): what are the four steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Night markets draw thousands of visitors to the Old Quarter each weekend. Since visitors spend money, every shop in the quarter gains from the markets.

**Text 2:** Receipts from Old Quarter shops show that cafes and food stalls earn more on market nights. Hardware and furniture stores earn less, because their regular customers cannot park.

Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 that "every shop in the quarter gains from the markets"?`,
        options: [r`By denying that the night markets draw thousands of visitors`, r`By noting that some kinds of shops earn less on market nights`, r`By arguing that the markets cut earnings for all of the shops`, r`By agreeing that each shop in the quarter earns more from them`],
        correctAnswer: 1,
        explanation: r`No author is named, and the stem quotes the target: "every shop ... gains." Text 2's receipts bear on it directly, since hardware and furniture stores earn less. Text 2 does not dispute the visitor numbers. "All of the shops" lose ignores the cafes that gain, and agreement ignores the stores that lose.`,
      },
      {
        question: r`**Text 1:** Baker Ines Roca says that sourdough keeps longer than yeast bread because its acids slow mold.

**Text 2:** Food chemist Dan Wyeth stored loaves of both breads for two weeks. Mold appeared on the yeast loaves on day five and on the sourdough on day nine. Tasters also found the sourdough chewier.

Step 2 of the method is to find what Text 2 says that bears on the target. Which detail bears on Roca's claim?`,
        options: [r`Tasters in the study found the sourdough loaves chewier to eat`, r`Wyeth is a food chemist who stored both breads for two weeks`, r`Sourdough contains acids that slow the growth of mold on bread`, r`Mold appeared on the yeast loaves four days before the sourdough`],
        correctAnswer: 3,
        explanation: r`Roca's claim is about how long each bread keeps, and the mold dates (day five against day nine) bear on exactly that. Chewiness is about texture, not keeping. Who Wyeth is and how long he stored the loaves describe the study, and the point about acids is Roca's own reason in Text 1.`,
      },
    ],
  },
  [r`What three pieces make up your prediction for a response question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Many pilots hold that hours in a simulator prepare trainees as well as hours in the air.

**Text 2:** Instructor Lea Fonda tracked 200 trainees. Those trained mostly in simulators passed their final flight checks at the same rate as those trained mostly in aircraft.

Based on the texts, how would Fonda (Text 2) most likely respond to the view described in Text 1?`,
        options: [r`By agreeing, since her two groups of trainees passed at equal rates`, r`By disagreeing, since her simulator trainees passed less often`, r`By qualifying it, since simulators helped only her weakest trainees`, r`By agreeing, since her simulator trainees logged the most hours`],
        correctAnswer: 0,
        explanation: r`A prediction needs the right "because": Fonda's two groups passed at the same rate, which supports the pilots' view. Her simulator trainees did not pass less often, and nothing limits the result to weak trainees. The other "agreeing" choice gives a reason, hours logged, that Text 2 never reports.`,
      },
      {
        question: r`**Text 1:** Conservator Ali Reza says the lobby mural is fading because of sunlight and urges the hotel to tint its windows.

**Text 2:** The mural hangs on a wall that no direct sun reaches. Inspector Joy Stern found steam from the kitchen vent beside it condensing on the paint.

A student predicts: "Stern disagrees about the cause, because no sun reaches the mural and steam does." Which choice says that prediction in other words?`,
        options: [r`By tracing the fading to sunlight that tinted glass would block`, r`By denying that the paint of the lobby mural has faded at all`, r`By tracing the fading to moisture from a vent, not to sunlight`, r`By urging the hotel to hang the mural on a different lobby wall`],
        correctAnswer: 2,
        explanation: r`The prediction has three pieces: disagree, about the cause, because steam and not sun reaches the paint. The choice about moisture from a vent restates all three. The sunlight choice is Reza's own view, Stern never denies the fading, and she urges nothing about moving the mural.`,
      },
    ],
  },
  [r`The stem asks how the person in Text 1 would respond to the reasoning in Text 2. What changes, and what do you check first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Coach Ida Kettler argues that young swimmers should train in several strokes, noting that single-stroke specialists suffer more shoulder injuries.

**Text 2:** Coach Tom Vail has young swimmers focus on one stroke, reasoning that early focus yields faster race times by age fourteen.

Based on the texts, how would Kettler (Text 1) most likely respond to Vail's reasoning in Text 2?`,
        options: [r`By noting that early focus on one stroke yields faster times by fourteen`, r`By denying that focused training has any effect on young swimmers' times`, r`By urging young swimmers to give up racing until after they turn fourteen`, r`By noting that training in a single stroke carries a higher risk of injury`],
        correctAnswer: 3,
        explanation: r`The stem makes Kettler the responder, and her text supplies one point: single-stroke specialists are injured more often. The choice about faster times by fourteen is Vail's reasoning handed back to him. Kettler never denies that focus affects times, and she never says to stop racing.`,
      },
      {
        question: r`**Text 1:** Mayor Lin Ortega favors a toll on the harbor bridge, saying it would pay for overdue repairs.

**Text 2:** Drivers' advocate Cy Dolan opposes the toll, saying it would push traffic onto narrow side streets.

In which stem is Text 1's view the one being applied to Text 2?`,
        options: [r`How would Dolan most likely respond to Ortega's proposal?`, r`How would the author of Text 2 respond to the plan in Text 1?`, r`How would Ortega most likely respond to Dolan's objection?`, r`What would Dolan most likely say about the toll Ortega favors?`],
        correctAnswer: 2,
        explanation: r`Text 1's view is Ortega's, so the reversed stem is the one in which Ortega responds to Dolan. In the other three stems Dolan, the person in Text 2, is the one responding or speaking, which is the usual direction. Checking who responds comes before anything else.`,
      },
    ],
  },
  [r`Reverse-direction question: where do you find the responder's answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`**Text 1:** Linguist Oda Kemp writes that few place names in the valley come from the old Celtic language; nearly all are Saxon.

**Text 2:** A guidebook notes that the river name Avon is Celtic and concludes that the valley's place names are mainly Celtic.

Based on the texts, how would Kemp (Text 1) most likely respond to the guidebook's conclusion in Text 2?`,
        options: [r`By insisting that no place name in the valley can be traced to Celtic`, r`By noting that one Celtic name does not show that such names are common`, r`By agreeing that the valley's place names come mainly from Celtic`, r`By arguing that the river name Avon in fact comes from Saxon`],
        correctAnswer: 1,
        explanation: r`Kemp says "few," not "none," so her text allows for a Celtic name such as Avon while denying that such names are common. "No place name" is stronger than "few." Agreeing with the guidebook contradicts "nearly all are Saxon," and she never disputes where the name Avon comes from.`,
      },
      {
        question: r`**Text 1:** Farmer Gil Sturgis grazes sheep under his solar panels. The sheep keep the grass short, he says, and while they do sometimes rub against the frames, the mounts are built to bear far heavier loads.

**Text 2:** An installer warns that livestock must be kept away from solar arrays, because animals leaning on the frames will damage them.

Which part of Text 1 would Sturgis most likely use to answer the installer's warning?`,
        options: [r`The mounts are built to bear far heavier loads`, r`The sheep keep the grass under the panels short`, r`The sheep do sometimes rub against the frames`, r`Animals that lean on the frames will damage them`],
        correctAnswer: 0,
        explanation: r`The installer's point is damage from leaning animals, and Sturgis's side remark already answers it: the mounts are built for far heavier loads. Short grass is a benefit that does not address damage. That the sheep rub the frames is the concession, not the answer, and "Animals that lean on the frames will damage them" is the installer's warning itself.`,
      },
    ],
  },
}
