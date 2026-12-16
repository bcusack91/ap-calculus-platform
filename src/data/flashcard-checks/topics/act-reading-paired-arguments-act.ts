import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-paired-arguments-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A Reading set is a pair: Passage A, Passage B, and questions on A, on B and on both. In what order do you work it?`]: {
    question: r`A paired-passage set has ten questions: 1 to 3 ask about Passage A, 4 to 6 ask about Passage B, and 7 to 10 ask about both passages. Which plan follows the order that works best?`,
    options: [
      r`Read A and B, write notes, then answer 1 to 10 in order`,
      r`Read B, answer 4 to 10, then read A and answer 1 to 3`,
      r`Read A, answer 1 to 3, read B, answer 4 to 6, then 7 to 10`,
      r`Read A, answer 1 to 3 and 7 to 10, then read B for 4 to 6`,
    ],
    correctAnswer: 2,
    explanation: r`Work one passage at a time: read A and answer its questions while it is fresh, then do the same for B, and only then take the questions on both, after a short position note for each. Reading both first blurs which detail came from which passage. Answering questions on both before reading B, or starting with the both-passage questions, means answering without one of the two views.`,
  },
  [r`A question asks 'According to Passage A...'. One choice states a true detail, but it comes from Passage B. Keep it or cross it out?`]: {
    question: r`Passage A: Train stations should keep public pianos in their waiting rooms. In Westford, commuters have played the station piano every hour it has been open, and one nurse told a reporter it gave her the calmest ten minutes of her week.

Passage B: Station pianos are charming, but they do not last. Damp air and rough handling put the Westford piano out of tune within a month, and the town now pays a tuner 900 dollars a year to keep it playable.

According to Passage B, the Westford station piano:`,
    options: [
      r`went out of tune within about a month`,
      r`has been played every hour the station is open`,
      r`gave a nurse the calmest minutes of her week`,
      r`costs 900 dollars a month to keep in tune`,
    ],
    correctAnswer: 0,
    explanation: r`The stem names Passage B, and B says damp air and rough handling put the piano "out of tune within a month." The hourly playing and the nurse's calm minutes are true details, but they come from Passage A, the wrong passage. The 900 dollars is a yearly cost in B, so "a month" attaches the number to the wrong thing.`,
  },
  [r`'Both authors would most likely agree that...' How do you test each choice?`]: {
    question: r`Passage A: Grocery self-checkout lanes save shoppers time. A store can fit six machines in the space of two staffed lanes, so lines move faster, and a shopper with a few items is out the door in minutes.

Passage B: Self-checkout does shorten the wait for small baskets. But stores report far more missed scans at the machines, and older shoppers often stand waiting for the one attendant to clear an error. Stores should keep at least half their lanes staffed.

Both authors would most likely agree that self-checkout lanes:`,
    options: [
      r`fit six machines where two staffed lanes stood`,
      r`lead to more items that are never scanned`,
      r`should fill no more than half of a store's lanes`,
      r`speed things up for shoppers with few items`,
    ],
    correctAnswer: 3,
    explanation: r`Passage A says a shopper with a few items is out in minutes, and Passage B grants that self-checkout "does shorten the wait for small baskets," so the choice passes both tests. Six machines in the space of two lanes appears only in A. Missed scans and the half-staffed rule appear only in B, and A is silent on them, so they fail the second test.`,
  },
  [r`On an agreement question, where in the passages does the shared point usually sit?`]: {
    question: r`Passage A: Schools should run all year, with short breaks in place of one long summer. Over a ten-week summer, students forget much of the math they learned.

Passage B: It is true that students lose some math over the summer. But summer is when many teenagers earn money their families count on, and a calendar of short breaks would leave them no time for a seasonal job.

Which words from Passage B mark the point on which the two authors agree?`,
    options: [
      r`"summer is when many teenagers earn money"`,
      r`"It is true that students lose some math"`,
      r`"a calendar of short breaks would leave them"`,
      r`"no time for a seasonal job"`,
    ],
    correctAnswer: 1,
    explanation: r`"It is true that" is a concession: the author of Passage B grants Passage A's point about forgetting math before disagreeing, so that is where the two meet. The words about teenagers earning money and the seasonal job are B's own objection, which A never mentions. The words about short breaks describe A's plan in order to argue against it.`,
  },
  [r`'Which concern is raised in Passage B but not in Passage A?' How do you sort the choices?`]: {
    question: r`Passage A: Close Front Street to cars. Pedestrian streets in other towns have drawn more shoppers, and our cafes could set their tables out in the roadway all summer.

Passage B: A car-free Front Street would draw shoppers and fill the cafes, as such streets have elsewhere. But fire trucks from Station 2 use Front Street as their shortest route, and a detour would add four minutes to every call.

Which point is raised in Passage B but not in Passage A?`,
    options: [
      r`The number of shoppers that car-free streets draw`,
      r`The route fire trucks take to reach emergencies`,
      r`Cafe tables set out in the roadway in summer`,
      r`The record of pedestrian streets in other towns`,
    ],
    correctAnswer: 1,
    explanation: r`Sort the details: only Passage B mentions the fire trucks and the four-minute detour, so that point is B only. Drawing shoppers and the record of other towns appear in both passages ("as such streets have elsewhere"). Cafe tables in the roadway appear only in Passage A.`,
  },
  [r`'Which choice best describes the relationship between the passages?' Name the four moves Passage B can make and what each means.`]: {
    question: r`Passage A: Town composting programs keep food scraps out of landfills, where the scraps rot and give off methane.

Passage B: Composting does keep scraps out of landfills, and it does more. The finished compost goes back to city parks and school gardens, so the town buys less fertilizer each spring and the soil holds water better in dry summers.

Which choice best describes the relationship between the passages?`,
    options: [
      r`B challenges A's claim about scraps in landfills`,
      r`B qualifies A by limiting where composting works`,
      r`B offers another cause for the methane in landfills`,
      r`B extends A by adding further benefits of composting`,
    ],
    correctAnswer: 3,
    explanation: r`Passage B accepts A's point ("does keep scraps out of landfills") and adds to it with "it does more," naming fertilizer savings and better soil, so B extends A. B never disputes A, so "challenges" is wrong, and B sets no limit on where composting works. B says nothing about what causes landfill methane.`,
  },
  [r`Passage B grants one of A's points, then turns with 'but'. How do you tell whether B qualifies A or challenges it?`]: {
    question: r`Passage A: The city should allow small backyard cottages on every residential lot. They add homes without new roads, and they let older owners earn rent or house a grown child.

Passage B: Backyard cottages are a sensible way to add homes, and the city should allow them. But on the narrow lots of the Old Quarter, a cottage would leave no room for trees or parking. Allow them everywhere except there.

Which choice best describes the relationship between the passages?`,
    options: [
      r`B accepts A's plan but limits where it applies`,
      r`B rejects A's plan for building backyard cottages`,
      r`B extends A's plan to the Old Quarter's lots`,
      r`B gives another reason cottages add new homes`,
    ],
    correctAnswer: 0,
    explanation: r`B's first sentence grants A's plan ("the city should allow them"), and the "but" only carves out the Old Quarter, so B qualifies A. Reading the "but" as a rejection ignores that first sentence. B keeps cottages out of the Old Quarter, the reverse of extending the plan there, and B adds no new reason that cottages add homes.`,
  },
  [r`Passage B says A's result really happened but credits it to a different cause. Which relationship is that, and what are the traps?`]: {
    question: r`Passage A: Beekeepers in the Sallow Valley lost half their hives in 2023. The cause was the new pesticide sprayed on the valley's orchards that spring.

Passage B: The Sallow Valley hives did die off in 2023. But losses were just as heavy in hives forty miles from any orchard, and inspectors found those hives full of mites. Mites, not spray, explain the losses.

Which choice best describes the relationship between the passages?`,
    options: [
      r`B denies that the hives died off in 2023`,
      r`B gives further proof that spray killed the bees`,
      r`B agrees the hives died but blames mites instead`,
      r`B extends A's finding to hives far from orchards`,
    ],
    correctAnswer: 2,
    explanation: r`B accepts A's fact ("did die off in 2023") and names a different cause, mites, so B offers another explanation. "Denies" is contradicted by that opening. The distant hives are evidence against the spray, so "further proof" is reversed, and B mentions them to weaken A's cause, not to extend A's finding.`,
  },
  [r`'The author of Passage B would most likely respond to Passage A's claim that... by...' What are the three steps?`]: {
    question: r`Passage A: Libraries should stop charging late fines. Fines keep poorer families away, and the money they bring in is small.

Passage B: Fines are small, but they are the main reason many books come back at all. When the Hale library dropped its fines, a fifth of its children's books were never returned. A library that loses its books serves no one.

The author of Passage B would most likely respond to Passage A's point that the fine money is small by arguing that:`,
    options: [
      r`fines matter because they get books returned`,
      r`fines should be raised to bring in more money`,
      r`poorer families seldom pay their fines on time`,
      r`libraries should charge for each book borrowed`,
    ],
    correctAnswer: 0,
    explanation: r`The named claim is that the money is small, and B's sentence on it is "Fines are small, but they are the main reason many books come back," backed by the Hale library's lost books. Raising fines, late payment by poorer families and charging for every loan might sound like replies, but none appears anywhere in Passage B.`,
  },
  [r`Passage B concedes part of A's point and disputes the rest. How strong should the right 'how would B respond' answer be?`]: {
    question: r`Passage A: Schools should ban phones from the first bell to the last. Students who keep phones in their pockets check them dozens of times a day, and their grades suffer.

Passage B: Phones in class are a distraction; any teacher can tell you so. But a ban that runs through lunch and the walk home leaves parents unable to reach their children. Collect phones at the classroom door and hand them back when each class ends.

The author of Passage B would most likely respond to Passage A's proposed ban by:`,
    options: [
      r`rejecting the idea that phones distract students`,
      r`agreeing the ban should last from bell to bell`,
      r`accepting it for class time but not for all day`,
      r`arguing that grades are not affected by phones`,
    ],
    correctAnswer: 2,
    explanation: r`B concedes that phones distract in class and wants them collected there, but opposes a ban through lunch and the walk home, so the right answer concedes part. Rejecting the distraction claim or denying any effect on grades goes further than B does. Agreeing to a bell-to-bell ban ignores B's objection.`,
  },
  [r`'The author of Passage A would most likely approve of...' and the choices are four new situations. What do you do first?`]: {
    question: r`Passage A: Mountain bikes should be kept off the Ridge Trail. A trail should serve the people who built it, and the Ridge Trail was cut by hikers, for hikers, with money they raised themselves.

Passage B: Trails belong to everyone who will care for them. The bike club has offered to rebuild the washed-out switchbacks; let its members ride.

Based on Passage A, its author would most likely approve of:`,
    options: [
      r`opening a hikers' trail to riders who repair it`,
      r`a swim club keeping its self-built pool for members`,
      r`letting a bike club rebuild washed-out switchbacks`,
      r`charging every hiker a fee to use the Ridge Trail`,
    ],
    correctAnswer: 1,
    explanation: r`A's principle is that a thing should serve the people who built and paid for it, and a swim club keeping the pool it built for its own members fits that. Opening a trail to riders who repair it, and letting the bike club rebuild, follow Passage B's principle that trails belong to those who care for them. A fee for hikers has nothing to do with A's principle.`,
  },
  [r`In an argument, what are the claim, the evidence and the reasoning?`]: {
    question: r`The town should build raised crosswalks on Mill Road. On Fern Avenue, where three were built in 2022, average speeds fell from 34 to 24 miles per hour. Slower cars give a driver time to see a child stepping off the curb, and a person struck at 24 miles per hour is far more likely to survive.

Which part of the passage is the reasoning that links the evidence to the claim?`,
    options: [
      r`the town should build raised crosswalks`,
      r`speeds on Fern Avenue fell from 34 to 24`,
      r`three crosswalks were built there in 2022`,
      r`slower cars give drivers time to see a child`,
    ],
    correctAnswer: 3,
    explanation: r`The reasoning explains why the evidence supports the claim: slower cars give a driver time to see a child, so falling speeds mean safer crossings. Building crosswalks on Mill Road is the claim. The drop in speeds and the three crosswalks built in 2022 are facts offered as evidence.`,
  },
  [r`A question asks which finding would most weaken an argument. Where do you aim?`]: {
    question: r`Ms. Tran argues that the new reading app raised her class's reading scores. After her students used it for one semester, the class's average reading level rose by a full grade.

Which finding, if true, would most weaken Ms. Tran's argument?`,
    options: [
      r`Students said they enjoyed using the app each day`,
      r`The app's makers say teachers helped design it`,
      r`Scores rose most for students who used it most`,
      r`A reading tutor joined the class that semester`,
    ],
    correctAnswer: 3,
    explanation: r`The rise in scores can stay true while the app gets no credit if a tutor arrived the same semester, since the tutor could have caused the gain. Bigger gains for the heaviest users would strengthen her link instead. Whether students enjoyed the app, or who designed it, says nothing about what caused the scores to rise.`,
  },
  [r`'Forty minutes is far too long to wait.' The statement contains a number. Fact or opinion, and what is the test?`]: {
    question: r`The Harbor City Marathon drew 9,200 runners on Sunday, its largest field yet. This year the course was moved to the waterfront, and the winner finished in 2 hours 14 minutes, a disappointing result for a field that size. The old route through the parks was better.

Which statement from the passage is an opinion rather than a fact?`,
    options: [
      r`The race drew 9,200 runners on Sunday.`,
      r`A 2-hour-14 finish was a disappointing result.`,
      r`The winner finished in 2 hours 14 minutes.`,
      r`The course now runs along the waterfront.`,
    ],
    correctAnswer: 1,
    explanation: r`"Disappointing" is a judgment, so that statement is an opinion even though it contains a time. The number of runners, the winning time and the new course can each be checked against the race records or a map. Choosing one of those because it sounds confident misses the test, which is whether the statement could be checked.`,
  },
  [r`A question begins 'According to the table...', and the passage also gives numbers. Where do you get the answer, and what do you read first?`]: {
    question: r`Student council member Jo Park argues that the cafeteria's new compost bins are cutting trash. In a speech, Park said the school sent about 900 pounds of trash to the landfill in September.

| Month | Trash sent to landfill (pounds) | Food scraps composted (pounds) |
|---|---|---|
| September | 760 | 140 |
| October | 640 | 260 |
| November | 590 | 310 |

According to the table, how much trash did the school send to the landfill in September?`,
    options: [r`900 pounds`, r`640 pounds`, r`760 pounds`, r`140 pounds`],
    correctAnswer: 2,
    explanation: r`Go to the September row and the landfill column: 760 pounds. The 900 pounds is Park's figure from the passage, and the question asks what the table shows. The 640 comes from the October row, and 140 is the compost column, not trash.`,
  },
  [r`'Do the data in the table support the author's claim?' What three verdicts are possible, and what is the common trap?`]: {
    question: r`Swim coach Ray Imani says his team's times improved this season because the swimmers began lifting weights twice a week in January.

| Month | Team's average 100-meter time (seconds) |
|---|---|
| October | 68 |
| December | 67 |
| February | 64 |
| April | 62 |

Which statement about the table is accurate?`,
    options: [
      r`It shows times falling but not why they fell`,
      r`It shows that lifting caused times to fall`,
      r`It contradicts the claim that times improved`,
      r`It shows how often each swimmer lifted weights`,
    ],
    correctAnswer: 0,
    explanation: r`The table measures only the team's average time, which falls from 68 to 62 seconds, so it supports the result but says nothing about lifting, Imani's reason. Claiming it shows that lifting caused the drop reads support for a result as support for its cause. Falling times are improvement, not a contradiction, and no column records lifting.`,
  },
}
