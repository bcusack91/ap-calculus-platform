import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-paired-arguments-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A Reading set is a pair: Passage A, Passage B, and questions on A, on B and on both. In what order do you work it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student working a paired-passage set has just read Passage A and answered the three questions about it. What should the student do next?`,
        options: [
          r`Start on the questions that ask about both passages`,
          r`Read Passage B and answer only the Passage B questions`,
          r`Reread Passage A to write a fuller summary of it`,
          r`Skim Passage B and answer every remaining question`,
        ],
        correctAnswer: 1,
        explanation: r`After A and its questions comes B and its questions, so each passage is handled while it is fresh. The questions on both passages come last, once both views are known and noted. A full rewrite of A wastes time, and answering every remaining question after a skim mixes the B questions with the comparison questions.`,
      },
      {
        question: r`Passage A: Our town should replace its volunteer fire company with paid firefighters. Volunteers now take eleven minutes on average to reach a fire, and the number signing up has fallen every year since 2015.

Before the questions on both passages, a student writes a position note for Passage A. Which note does the job?`,
        options: [
          r`A: volunteers take 11 minutes`,
          r`A: sign-ups down since 2015`,
          r`A: fires are a danger to towns`,
          r`A: switch to paid firefighters`,
        ],
        correctAnswer: 3,
        explanation: r`A position note records what the author wants in a few words, and this author wants paid firefighters in place of volunteers. The eleven-minute average and the falling sign-ups are evidence for that position, not the position itself. "Fires are a danger" is too general and is not what the author argues.`,
      },
    ],
  },
  [r`A question asks 'According to Passage A...'. One choice states a true detail, but it comes from Passage B. Keep it or cross it out?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: Snow days should become online school days. Every student in Brayton already has a school laptop, and last winter the switch spared the district from adding five days in June.

Passage B: Online snow days look tidy on a calendar. But in rural Brayton a third of homes lack reliable internet, and the power often fails in the same storms that close the roads.

According to Passage A, switching to online snow days in Brayton:`,
        options: [
          r`kept the district from adding days in June`,
          r`failed in homes that lack reliable internet`,
          r`was cut short when storms knocked out power`,
          r`gave each student a new school laptop`,
        ],
        correctAnswer: 0,
        explanation: r`Passage A says the switch "spared the district from adding five days in June." Homes without reliable internet and storms that knock out power are real details, but they come from Passage B, the wrong passage. A says students already had laptops, so a new laptop for each student is not what the switch did.`,
      },
      {
        question: r`Passage A: Youth soccer referees should not use video replay. Matches would stop for minutes at a time, and young players learn more from accepting a bad call than from arguing over one.

Passage B: Replay need not slow a match. In the Corwin league, reviews take under a minute, and wrong calls on goals fell by half in a single season.

The main point of Passage A is that video replay in youth soccer:`,
        options: [
          r`cut wrong calls on goals by half in a season`,
          r`takes less than a minute for each review`,
          r`should not be used by the referees`,
          r`would teach players to accept bad calls`,
        ],
        correctAnswer: 2,
        explanation: r`Passage A opens with its position: referees "should not use video replay." Halving wrong calls and reviews under a minute come from Passage B, so they answer a question about the wrong passage. A says players learn from accepting a bad call, which replay would take away, so saying replay teaches that lesson reverses A.`,
      },
    ],
  },
  [r`'Both authors would most likely agree that...' How do you test each choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: Districts should replace diesel school buses with electric ones. Electric buses cost more to buy, but they need no fuel and few repairs, and children no longer breathe exhaust at the bus stop.

Passage B: Electric buses do cost more to buy, and in northern winters their batteries lose a third of their range. Districts with long rural routes should wait for better batteries before they switch.

A student answers that both authors would agree districts should replace their diesel buses with electric ones now. Why does that answer fail?`,
        options: [
          r`Passage A never makes that recommendation`,
          r`Neither passage mentions diesel school buses`,
          r`Passage B argues some districts should wait`,
          r`Passage B says electric buses cost less to buy`,
        ],
        correctAnswer: 2,
        explanation: r`An agreement answer must pass the test against both passages. Passage A does recommend the switch, but Passage B says districts with long rural routes should wait, so B does not support it. A clearly makes the recommendation, both passages name diesel or electric buses, and B agrees that electric buses cost more.`,
      },
      {
        question: r`Passage A: Since wolves returned to Crestline Park in 2005, the elk that once stripped the riverbanks bare no longer linger by the water. Willows have grown back along the streams, and the wolves deserve the credit.

Passage B: Willows have indeed come back along Crestline's streams. Yet the same years brought deep snowpacks and beavers whose dams raised the water table. The wolves likely helped, but they are one cause among several.

Both authors would most likely agree that:`,
        options: [
          r`willows have grown back along the park's streams`,
          r`the wolves are the main reason the willows returned`,
          r`beaver dams raised the water table near the streams`,
          r`elk no longer linger near the water in the park`,
        ],
        correctAnswer: 0,
        explanation: r`A says willows "have grown back along the streams," and B grants that they "have indeed come back," so the choice passes both tests. Wolves as the main reason is A's view, and B calls them one cause among several. Beaver dams appear only in B, and the elk no longer lingering appears only in A, so B is silent on it.`,
      },
    ],
  },
  [r`On an agreement question, where in the passages does the shared point usually sit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The country should stop changing its clocks twice a year. The spring change costs people an hour of sleep, and hospitals report more heart attacks in the week that follows it.

Passage B: Certainly the spring change is hard on sleep for a few days. But permanent standard time would put summer sunsets before eight, and evening sunlight is what keeps parks and ballfields busy.

Both authors would most likely agree that the spring clock change:`,
        options: [
          r`is followed by a week of more heart attacks`,
          r`should be ended along with the fall change`,
          r`keeps parks and ballfields busy at night`,
          r`costs people sleep in the days after it`,
        ],
        correctAnswer: 3,
        explanation: r`B's concession, "Certainly the spring change is hard on sleep," matches A's point about lost sleep, so that is the shared ground. Heart attacks and ending the clock changes are A's points only. Busy parks come from evening sunlight in B's argument, not from the spring change, and A never mentions them.`,
      },
      {
        question: r`Passage A argues that food trucks should be allowed to park on Main Street at lunchtime because they bring crowds downtown. Which opening sentence for Passage B concedes a point to A before disagreeing?`,
        options: [
          r`Food trucks bring nothing to Main Street but litter and fumes.`,
          r`Food trucks do bring lunch crowds, but they crowd the curb too.`,
          r`Main Street shops, not food trucks, draw the lunchtime crowds.`,
          r`Food trucks belong in the lot behind the public library.`,
        ],
        correctAnswer: 1,
        explanation: r`"Food trucks do bring lunch crowds" grants A's point before the "but" introduces the objection, so it is a concession and marks where the authors would agree. Saying the trucks bring nothing but litter, or that the shops draw the crowds, denies A's point. Sending the trucks to the library lot states a different plan without granting anything.`,
      },
    ],
  },
  [r`'Which concern is raised in Passage B but not in Passage A?' How do you sort the choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The county should restore the Gull Rock lighthouse. Built in 1871, it is the oldest standing tower on the coast, and its restored keeper's house could be rented to visitors.

Passage B: Gull Rock is the oldest tower on the coast, but storms have cracked its base, and engineers price the repair at 2 million dollars. That money would keep three branch libraries open for a decade.

Which point appears in Passage A but not in Passage B?`,
        options: [
          r`Renting the keeper's house to visitors`,
          r`The tower's age compared with others`,
          r`Storm cracks in the base of the tower`,
          r`The repair price given by engineers`,
        ],
        correctAnswer: 0,
        explanation: r`Sorted, renting the keeper's house is A only. The tower being the oldest on the coast appears in both passages, so it is not unique to A. The storm cracks and the engineers' price appear only in Passage B, which reverses the direction the question asks about.`,
      },
      {
        question: r`Passage A: Every third grader should learn to swim at school. Drowning is a leading cause of death among young children, and lessons cost the district about 80 dollars a child.

Passage B: Swimming lessons save lives; I do not dispute it. My worry is the pool. The district has one, the high school teams book it every afternoon, and busing third graders across town would eat an hour of the school day.

Compared with Passage A, Passage B places more emphasis on:`,
        options: [
          r`the danger that drowning poses to children`,
          r`the cost of swimming lessons for each child`,
          r`the skills of the high school swim teams`,
          r`the practical problems of pool time and travel`,
        ],
        correctAnswer: 3,
        explanation: r`Only Passage B discusses the single booked pool and the hour lost to busing, so pool time and travel are B only. Drowning and the cost per child are A's points; B only nods to the first ("save lives"). The high school teams appear in B only as the reason the pool is booked, and nothing is said about their skills.`,
      },
    ],
  },
  [r`'Which choice best describes the relationship between the passages?' Name the four moves Passage B can make and what each means.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: Paper textbooks should give way to digital ones. Students would carry lighter bags, and a school could update a chapter the day a fact changes.

Passage B: Digital textbooks are no improvement. Students who read on screens tend to skim, and in tests they remember less of a chapter than students who read it on paper. Schools should keep paper books.

Which choice best describes the relationship between the passages?`,
        options: [
          r`B accepts A's point and adds a benefit`,
          r`B disputes A's main claim outright`,
          r`B accepts part of A and limits the rest`,
          r`B accepts A's facts but names a new cause`,
        ],
        correctAnswer: 1,
        explanation: r`B grants nothing: it opens "Digital textbooks are no improvement" and ends by keeping paper, so B challenges A's main claim. Adding a benefit would be extending, and accepting part would be qualifying, but B accepts none of A's case. B is not explaining a result A reported, so "names a new cause" does not fit.`,
      },
      {
        question: r`Passage A: Every child under sixteen should wear a helmet on a bike, and the state should make it the law.

Passage B: Helmets protect children, and parents should insist on them. A law is another matter: in states that passed one, police stopped young riders far more often in poorer neighborhoods. Give helmets away; do not ticket children.

Which choice best describes the relationship between the passages?`,
        options: [
          r`B rejects A's view that helmets protect riders`,
          r`B extends A's law to riders of every age`,
          r`B accepts part of A and opposes the rest`,
          r`B credits another cause for riders' injuries`,
        ],
        correctAnswer: 2,
        explanation: r`B accepts that helmets protect children but opposes making them the law, so B qualifies A. B says outright that helmets protect, so "rejects" is contradicted. B argues against the law rather than widening it, and B never discusses what causes injuries.`,
      },
    ],
  },
  [r`Passage B grants one of A's points, then turns with 'but'. How do you tell whether B qualifies A or challenges it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The Friday night market has revived downtown. Stalls that once sat empty are rented every week, and the shops around the square now stay open late.

Passage B: The market's backers say it revived downtown. But the stalls are rented by the same twelve vendors who sold there before, and the shops that stay open late report no gain in sales. Downtown is as quiet as ever.

Which choice best describes the relationship between the passages?`,
        options: [
          r`B grants the revival but limits how far it goes`,
          r`B accepts the revival and credits another cause`,
          r`B extends the revival to the shops nearby`,
          r`B denies that the market revived downtown`,
        ],
        correctAnswer: 3,
        explanation: r`B's first sentence only reports what the backers say; it grants nothing. The "but" then leads to "Downtown is as quiet as ever," a denial of A's main claim, so here B challenges A. Granting or accepting the revival misreads that opening, and B reports no gain for the nearby shops.`,
      },
      {
        question: r`Passage A: Our school should require uniforms. Students would stop judging each other by brand names, and mornings would go faster for families.

Passage B: Uniforms would likely end the contest over brand names; I grant that much. But families must pay for them, often 200 dollars a year. A required uniform should come with a free set for any family that asks.

Which words in Passage B show that it qualifies Passage A rather than challenging it?`,
        options: [
          r`"I grant that much"`,
          r`"But families must pay"`,
          r`"often 200 dollars a year"`,
          r`"any family that asks"`,
        ],
        correctAnswer: 0,
        explanation: r`"I grant that much" is the concession: B accepts A's point about brand names before turning, which makes the relationship a qualification. "But families must pay" and the 200 dollars begin the objection, which alone would look like a challenge. "Any family that asks" is part of B's added condition, not the sign that B grants anything.`,
      },
    ],
  },
  [r`Passage B says A's result really happened but credits it to a different cause. Which relationship is that, and what are the traps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The Ridgeway pottery shop doubled its sales last year because it began selling online.

Which of these openings for a Passage B would offer another explanation for the result?`,
        options: [
          r`Sales did not double; the shop's books show a small rise.`,
          r`Online selling doubled sales and also found buyers abroad.`,
          r`Sales did double, but a new highway brought in tourists.`,
          r`Online selling helps, though only for shops with a website.`,
        ],
        correctAnswer: 2,
        explanation: r`"Sales did double, but a new highway brought in tourists" accepts A's fact and names a different cause, which is offering another explanation. Denying the doubling challenges A's fact. Agreeing that online selling worked and adding buyers abroad extends A, and limiting the benefit to shops with websites qualifies A.`,
      },
      {
        question: r`Passage A: The hilltop village of Dorran was built high above the river for defense. Its people feared raids from the coast.

Passage B: Dorran does sit high above the river. But no wall, weapon or burned house has ever been found there, and the valley floor floods every spring. The villagers climbed to stay dry.

How does Passage B treat A's point that Dorran sits high above the river?`,
        options: [
          r`It denies the village ever stood on a hilltop`,
          r`It accepts the fact and explains it by flooding`,
          r`It cites the fact as proof of raids from the coast`,
          r`It calls the height a reason the walls were built`,
        ],
        correctAnswer: 1,
        explanation: r`B says Dorran "does sit high above the river," then gives the spring floods as the reason, so B keeps the fact and changes the cause. "Denies" is contradicted by B's first sentence. Raids are A's cause, which B rejects, and B says no wall has ever been found there.`,
      },
    ],
  },
  [r`'The author of Passage B would most likely respond to Passage A's claim that... by...' What are the three steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The park's skating rink should get a refrigeration system. Natural ice in our town now lasts only six weeks a winter, down from ten a generation ago.

Passage B: Refrigeration would cost about 60,000 dollars a winter to run. For that sum the town could bus skaters to the indoor rink in Corby twice a week all season.

Asked how the author of Passage B would respond to A's proposal, a student chooses "by saying that natural ice lasts longer than A claims." What went wrong?`,
        options: [
          r`B never questions A's facts about the ice`,
          r`B agrees that the rink should be refrigerated`,
          r`B's main point is how long natural ice lasts`,
          r`The stem asks about Passage A's own view`,
        ],
        correctAnswer: 0,
        explanation: r`The answer must be built from B's own reasoning, and B's reasoning is about cost and buses to Corby; B never disputes how long the ice lasts. B does not agree to refrigeration, and the length of the ice season is A's point, not B's. The stem plainly asks for B's response.`,
      },
      {
        question: r`Passage A: City museums should be free. Free entry brings in families who would never pay 20 dollars a head, and a museum full of children is doing its job.

Passage B: Free entry does bring new families, at first. In the two cities that tried it, visits jumped the first year and fell back within three. What kept families coming was programs: Saturday workshops and late openings.

The author of Passage B would most likely respond to Passage A's claim that free entry brings in new families by noting that:`,
        options: [
          r`families will gladly pay 20 dollars a head`,
          r`children learn more at school than in museums`,
          r`free entry has never been tried in any city`,
          r`the rise in visits did not last for long`,
        ],
        correctAnswer: 3,
        explanation: r`The named claim is that free entry brings new families, and B's sentence on it is that visits "jumped the first year and fell back within three." B never says families will pay, and B reports two cities that tried free entry. A comparison of school and museums appears nowhere in B, however sensible it sounds.`,
      },
    ],
  },
  [r`Passage B concedes part of A's point and disputes the rest. How strong should the right 'how would B respond' answer be?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: A tax on sugary drinks would cut how much soda people buy. Where such taxes exist, sales fell by about a fifth within a year.

Passage B: Sales did fall, but often only inside the city line. Shoppers drove to stores just outside the city and bought their soda there, so the tax cut drinking less than the city's figures suggest.

The author of Passage B would most likely say that Passage A's figure on falling sales:`,
        options: [
          r`proves that the tax works just as planned`,
          r`overstates how much people really cut back`,
          r`was made up by the soft drink companies`,
          r`shows a drop in sales that never happened`,
        ],
        correctAnswer: 1,
        explanation: r`B grants that sales fell but says shoppers bought soda outside the city, so the figure overstates the real cut. Saying the drop never happened goes past B, who says "Sales did fall." Saying it proves the tax works ignores B's objection, and nothing in B accuses the drink companies.`,
      },
      {
        question: r`Passage A: Every new house in the county should be built with solar panels on its roof. Panels cut a family's power bill by about a third.

Passage B: Solar roofs make sense for most new houses, and the county is right to want them. But a house in the shade of tall pines gains little from panels. Require them, but excuse lots where the roof is shaded.

Which phrase best describes the attitude of the author of Passage B toward Passage A's proposal?`,
        options: [
          r`complete rejection of the plan`,
          r`full support with no conditions`,
          r`support with a single exception`,
          r`doubt about the savings it claims`,
        ],
        correctAnswer: 2,
        explanation: r`B says the county "is right to want them" and would require panels, excusing only shaded lots, so B supports the plan with one exception. "Complete rejection" and "no conditions" each miss half of what B says. B never questions the one-third savings.`,
      },
    ],
  },
  [r`'The author of Passage A would most likely approve of...' and the choices are four new situations. What do you do first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Passage A: The town should allow backyard hens. Families get fresh eggs, and a few hens make less noise than one barking dog.

Passage B: Rules should follow the harm, not the animal. A clean coop bothers no one; a dirty one draws rats. Allow hens, and fine any owner whose coop draws a complaint.

The author of Passage B would most likely approve of a rule that:`,
        options: [
          r`bans every kind of pet bird from backyards`,
          r`allows hens only for families that eat eggs`,
          r`limits each house to two dogs, no matter what`,
          r`fines a dog owner when barking draws complaints`,
        ],
        correctAnswer: 3,
        explanation: r`B's principle is "Rules should follow the harm, not the animal," and fining a dog owner only when the barking causes complaints punishes the harm. Banning all pet birds and capping dogs regardless of behavior target the animal, not the harm. Allowing hens only for egg-eaters follows A's reason, fresh eggs, rather than B's principle.`,
      },
      {
        question: r`Passage A: Our district should teach Delan, the language once spoken in this valley, in its middle schools. A language lives only while children speak it, and the last fluent speakers here are in their eighties.

Passage B: Recordings and dictionaries can preserve Delan for scholars. School hours are better spent on languages students will use at work.

Which principle underlies the argument in Passage A?`,
        options: [
          r`A language survives only if young people use it`,
          r`Schools should teach the most widely used languages`,
          r`A language is best kept in books and recordings`,
          r`Older people should teach every subject in school`,
        ],
        correctAnswer: 0,
        explanation: r`A's reason for teaching Delan is that "a language lives only while children speak it," which is the principle in one line. Teaching widely used languages and preserving a language in recordings are Passage B's views. A mentions the elderly speakers only to show the urgency, not to say who should teach.`,
      },
    ],
  },
  [r`In an argument, what are the claim, the evidence and the reasoning?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Last summer the artificial turf at Lowell Park reached 150 degrees on a 90-degree day, and two players were treated for burns. Turf also sheds rubber crumbs that wash into the creek. Grass stays near the temperature of the air. When the turf wears out next year, the city should replace it with natural grass.

The author's central claim is that:`,
        options: [
          r`the turf reached 150 degrees on a hot day`,
          r`grass stays near the temperature of the air`,
          r`the city should replace the turf with grass`,
          r`rubber crumbs from turf wash into the creek`,
        ],
        correctAnswer: 2,
        explanation: r`The claim is what the author wants the reader to accept, and here it comes last: the city "should replace it with natural grass." The 150-degree reading, the crumbs in the creek and the temperature of grass are facts offered as evidence for that claim. A claim does not have to be the first sentence.`,
      },
      {
        question: r`Our school should start a chess club. Chess trains students to plan several moves ahead, and that habit carries over to math. At Brook Middle School, club members raised their math scores twice as much as nonmembers over one year.

Which part of the passage is evidence offered for the claim?`,
        options: [
          r`the school should start a chess club`,
          r`club members raised math scores twice as much`,
          r`the habit of planning carries over to math`,
          r`students who play chess enjoy school more`,
        ],
        correctAnswer: 1,
        explanation: r`Evidence is a fact or number offered for the claim, and the Brook Middle School result is a checkable figure. Starting a club is the claim itself. Planning carrying over to math is the reasoning that links the evidence to the claim, and enjoying school appears nowhere in the passage.`,
      },
    ],
  },
  [r`A question asks which finding would most weaken an argument. Where do you aim?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Councilor Ruiz argues that the town's ban on gas leaf blowers caused noise complaints to fall by half last fall.

Which finding, if true, would most strengthen Ruiz's argument?`,
        options: [
          r`Complaints in nearby towns without a ban held steady`,
          r`Many residents say they dislike leaf blowers`,
          r`The ban passed the town council by a vote of 5 to 2`,
          r`Electric leaf blowers cost more than gas models`,
        ],
        correctAnswer: 0,
        explanation: r`The weak point is the link: something else, such as a quieter season everywhere, might have cut complaints. Steady complaints in towns without a ban rule that out and leave the ban as the cause. Residents' dislike, the council vote and the price of electric blowers say nothing about why complaints fell.`,
      },
      {
        question: r`Bakery owner Lise Moreau credits her new hand-painted sign for doubling her weekday customers in March. A student plans to weaken her argument by showing that her customer count was wrong. What would a stronger weakener do instead?`,
        options: [
          r`show that a professional painted the sign`,
          r`show that the sign cost more than she planned`,
          r`show that customers praised the sign's colors`,
          r`accept the count and show another cause for it`,
        ],
        correctAnswer: 3,
        explanation: r`The strongest weakener leaves the evidence standing and breaks the link: customers really did double, but something else, such as a new office building nearby, brought them. Who painted the sign and what it cost have no bearing on the cause. Customers praising the sign would, if anything, support Moreau.`,
      },
    ],
  },
  [r`'Forty minutes is far too long to wait.' The statement contains a number. Fact or opinion, and what is the test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new Bay ferry, launched in April, carries 400 passengers and crosses in 22 minutes. A ticket costs 6 dollars, which is too much for a ride that short. The ferry's 12 million dollar price was a waste; the old boat was good enough.

Which statement from the passage is a fact rather than an opinion?`,
        options: [
          r`Six dollars is too much for the crossing.`,
          r`The ferry crosses the bay in 22 minutes.`,
          r`The 12 million dollar price was a waste.`,
          r`The old boat was good enough for the bay.`,
        ],
        correctAnswer: 1,
        explanation: r`The crossing time can be checked with a clock, so it is a fact. "Too much" and "a waste" are judgments even though each sentence carries a number, and "good enough" is a judgment as well. A number in a sentence does not make the sentence checkable.`,
      },
      {
        question: r`A writer wants to turn the opinion "The Route 6 bus is far too slow" into a statement of fact. Which revision does that?`,
        options: [
          r`The bus is slower than any rider should accept.`,
          r`The bus takes 50 minutes, which is far too slow.`,
          r`The bus takes 50 minutes to travel six miles.`,
          r`Fifty minutes on the bus is an unfair burden.`,
        ],
        correctAnswer: 2,
        explanation: r`A time and a distance can both be measured, so "50 minutes to travel six miles" is a fact. Adding the number but keeping "far too slow" or "an unfair burden" leaves a judgment in the sentence, so it is still an opinion. "Should accept" is a judgment word as well.`,
      },
    ],
  },
  [r`A question begins 'According to the table...', and the passage also gives numbers. Where do you get the answer, and what do you read first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Park ranger Ama Lowe argues that the new trail signs have brought more hikers to Pine Gap.

| Year | Trail signs posted | Hikers (thousands) |
|---|---|---|
| 2019 | 4 | 31 |
| 2020 | 4 | 33 |
| 2021 | 8 | 48 |
| 2022 | 8 | 52 |

According to the table, how many hikers visited Pine Gap in 2021?`,
        options: [r`8`, r`48`, r`52,000`, r`48,000`],
        correctAnswer: 3,
        explanation: r`The column heading says the hiker counts are in thousands, so the 48 in the 2021 row means 48,000 hikers. Reading 48 without the unit skips the heading. The 8 is the number of signs, the wrong column, and 52,000 comes from the 2022 row.`,
      },
      {
        question: r`Superintendent Dana Cole says that snow closed the district's schools for about a week in the winter of 2019.

A line graph accompanies the passage. Its x-axis shows the winters of 2017, 2018, 2019 and 2020. One line, read on the left axis, shows total snowfall in inches: 40, 62, 55 and 30. A second line, read on the right axis, shows the number of days schools were closed: 3, 7, 5 and 2.

According to the graph, how many days were schools closed in the winter of 2019?`,
        options: [r`5 days`, r`55 days`, r`7 days`, r`3 days`],
        correctAnswer: 0,
        explanation: r`Find the line for days closed and read its 2019 value: 5 days. The 55 is the snowfall in inches for 2019, read from the other line. The 7 matches Cole's "about a week" and the 2018 value, and 3 is the 2017 value.`,
      },
    ],
  },
  [r`'Do the data in the table support the author's claim?' What three verdicts are possible, and what is the common trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Parks director Lena Ortiz says that attendance at the Saturday concerts has risen every year since the new bandstand opened in 2019.

| Year | Total concert attendance |
|---|---|
| 2019 | 1,200 |
| 2020 | 1,450 |
| 2021 | 1,300 |
| 2022 | 1,600 |

Do the data in the table support Ortiz's claim?`,
        options: [
          r`Yes, because 2022 was higher than 2019`,
          r`No, because the table does not list the bandstand`,
          r`No, because attendance fell from 2020 to 2021`,
          r`Yes, because attendance topped 1,000 each year`,
        ],
        correctAnswer: 2,
        explanation: r`The claim is a rise every year, so compare each year with the one before: 1,450 fell to 1,300 in 2021, which contradicts it. A higher total in 2022 than in 2019 shows overall growth, not growth every year, and topping 1,000 is beside the point. The bandstand does not need to appear in the table for the table to test attendance.`,
      },
      {
        question: r`Principal Omar Haddad says that students who eat the free school breakfast are less tired in first period.

| Month | Breakfasts served per day |
|---|---|
| September | 210 |
| October | 240 |
| November | 260 |
| December | 230 |

Does the table support Haddad's claim?`,
        options: [
          r`Yes, because breakfasts served rose through November`,
          r`It says nothing, since it counts only meals served`,
          r`No, because fewer meals were served in December`,
          r`Yes, because hundreds of students eat each day`,
        ],
        correctAnswer: 1,
        explanation: r`The claim is about tiredness, and the table measures only how many breakfasts were served, so it neither supports nor contradicts the claim. Rising or falling meal counts and the number of students eating say nothing about how tired anyone is in first period.`,
      },
    ],
  },
}
