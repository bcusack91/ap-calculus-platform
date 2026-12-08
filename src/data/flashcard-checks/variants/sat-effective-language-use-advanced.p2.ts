import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-effective-language-use-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Goal says 'emphasize the change in X between two times'. What must the sentence contain?`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- In 1950, people in a country lived to age 65 on average.
- In 2020, people there lived to age 81 on average.
- Fewer deaths from heart disease account for most of the gain.

The student wants to emphasize the change in the country's average life span. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`The country's average life span rose from 65 years in 1950 to 81 years in 2020.`,
          r`By 2020, people in the country lived to the age of 81 years on average.`,
          r`Fewer deaths from heart disease account for most of the gain in life span.`,
          r`In 1950, people in the country lived to the age of 65 years on average.`,
        ],
        correctAnswer: 0,
        explanation: r`A change needs the earlier and the later figure together, and only the 65-to-81 option gives both. The by-2020 option is the later state alone and the in-1950 option is the earlier state alone. The heart-disease option explains the gain instead of stating it.`,
      },
      {
        question: r`A student wants to emphasize the change in the amount of sediment a river carries. Which sentence does that?`,
        options: [
          r`In 2021, the river was the cleanest in its region, carrying very little sediment.`,
          r`In 2021, the river carried less sediment than the river in the next valley did.`,
          r`The river carried 9 tons of sediment a day in 2001 and 3 tons a day in 2021.`,
          r`A dam built upstream in 2008 trapped much of the sediment the river carried.`,
        ],
        correctAnswer: 2,
        explanation: r`A change compares the same river at two times, which only the 9-tons-to-3-tons sentence does. The next-valley sentence compares two rivers in one year, a difference rather than a change. The cleanest sentence gives one year only, and the dam sentence names a cause.`,
      },
    ],
  },
  [r`Goal says 'explain the connection between A and B'. One option mentions both A and B. Why can it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student's goal is to explain the connection between sleep and memory. The student picks: "People who slept 8 hours remembered more words than people who slept 4 hours." Why can this choice be wrong even though it mentions both sleep and memory?`,
        options: [
          r`It gives the result but never says who took part in the study.`,
          r`It brings in sleep, which the goal does not ask about at all.`,
          r`It compares two groups where the goal concerns only one group.`,
          r`It shows that the two go together but not what links them.`,
        ],
        correctAnswer: 3,
        explanation: r`Explaining a connection means stating the mechanism, and the chosen sentence only reports that more sleep and better recall go together. That association is the thing to be explained. The goal does name sleep, a comparison of groups is not the problem, and the study's participants are not what the goal requires.`,
      },
      {
        question: r`While researching a topic, a student has taken the following notes:
- Earthworms dig tunnels through soil.
- The tunnels let rainwater soak deep into the ground instead of running off.
- Fields with many earthworms flood less after heavy rain.

The student wants to explain the connection between earthworms and reduced flooding. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Fields that have many earthworms flood less after heavy rain than other fields do.`,
          r`Earthworm tunnels let rain soak deep into the soil, so fields with worms flood less.`,
          r`Tunnels in the soil let rainwater soak deep into the ground instead of running off.`,
          r`Earthworms dig tunnels through the soil of the fields where they live and feed.`,
        ],
        correctAnswer: 1,
        explanation: r`Only the earthworm-tunnels-so option starts at the worms, passes through the soaking rain, and ends at less flooding. The fields-that-have option holds both ends with no link, which is the association to be explained. The tunnels-in-the-soil option is a middle link with no worms, and the dig-tunnels option is the first link alone.`,
      },
    ],
  },
  [r`Goal says 'emphasize the tension between X and Y'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- A new museum building won three design awards.
- Visitors gave it the lowest comfort rating of any museum in the region.
- Its galleries are lit by skylights.
- It cost twice its planned budget.

The student wants to emphasize the tension between how experts and visitors judged the building. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`The building won three design awards, and its galleries are lit by skylights.`,
          r`The building cost twice its budget, and visitors gave it a low comfort rating.`,
          r`The building won three design awards, yet visitors rated it least comfortable.`,
          r`Visitors gave the building the lowest comfort rating of any museum in the region.`,
        ],
        correctAnswer: 2,
        explanation: r`A tension needs the experts' judgment and the visitors' judgment pulling apart, and only the awards-yet-least-comfortable option sets them side by side. The awards-and-skylights option and the budget-and-rating option each join two facts that point the same way. The lowest-rating option is one end alone.`,
      },
      {
        question: r`A student wants to emphasize a tension in a new blood-pressure drug's record. Which sentence does that?`,
        options: [
          r`The drug lowered blood pressure, yet many patients stopped it because of side effects.`,
          r`The drug lowered blood pressure, and it also lowered the patients' risk of stroke.`,
          r`The drug was approved in 2015, and doctors now prescribe it to millions of patients.`,
          r`The drug lowered blood pressure more in older patients than in younger patients.`,
        ],
        correctAnswer: 0,
        explanation: r`A tension joins two facts that pull against each other, and only the side-effects sentence sets a success against a problem. The stroke sentence joins two successes and the approval sentence joins two neutral facts, so neither pulls apart. The older-patients sentence is a comparison of groups, not a tension.`,
      },
    ],
  },
  [r`Goal says 'emphasize a cost of X rather than its benefit'. Which option is built to be picked?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student's goal is to emphasize a drawback of open-plan offices rather than their benefit. The student picks: "Open-plan offices make it easy for coworkers to talk, but their noise breaks concentration." Why is this choice wrong?`,
        options: [
          r`It names the drawback but gives no number that measures it.`,
          r`It includes the benefit, which the goal said to set aside.`,
          r`It gives the drawback of a different kind of office layout.`,
          r`It explains how an open-plan office is laid out and used.`,
        ],
        correctAnswer: 1,
        explanation: r`"Rather than" asks for the drawback alone, and this balanced sentence also carries the benefit, so it suits a trade-off goal instead. The drawback it names does belong to open-plan offices, and no number is required. It does not describe the layout.`,
      },
      {
        question: r`While researching a topic, a student has taken the following notes:
- Night trains let travelers sleep while they cover long distances.
- Taking one saves the cost of a hotel night.
- Their sleeping cabins are small and often shared.

The student wants to emphasize a benefit of night trains rather than a drawback. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`The sleeping cabins on night trains are small and often shared with strangers.`,
          r`Night trains save a hotel night, though their cabins are small and often shared.`,
          r`Night trains run through the night, and travelers sleep in cabins on board.`,
          r`Night trains let travelers sleep while covering long distances, saving a hotel night.`,
        ],
        correctAnswer: 3,
        explanation: r`The goal asks for the benefit alone, and only the saving-a-hotel-night option gives it without the drawback. The though-their-cabins option is the balanced trap, right for a trade-off but carrying the drawback this goal excludes. The small-cabins option is the drawback, and the run-through-the-night option only describes the service.`,
      },
    ],
  },
  [r`Goal says 'specify a limitation of method X'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Carbon-14 dating measures how much carbon-14 has decayed in once-living material.
- It has been used to date wood from ancient boats.
- It cannot date material older than about 50,000 years, because too little carbon-14 remains.
- Potassium-argon dating can date volcanic rock millions of years old.

The student wants to specify a limitation of carbon-14 dating. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Carbon-14 dating measures how much carbon-14 has decayed in once-living material.`,
          r`Potassium-argon dating can be used on volcanic rock that is millions of years old.`,
          r`Carbon-14 dating fails past about 50,000 years, since too little carbon-14 remains.`,
          r`Carbon-14 dating has been used to find the ages of wood from ancient boats.`,
        ],
        correctAnswer: 2,
        explanation: r`A limitation says where a method stops working and why, which only the fails-past-50,000-years option does. The decayed option explains how the method works and the ancient-boats option reports an achievement. The potassium-argon option describes a different method and leaves carbon-14's own limit unstated.`,
      },
      {
        question: r`A student's notes on weather radar include the four facts below. The goal is to specify a limitation of weather radar. Which note plays that role?`,
        options: [
          r`Its beam rises with distance, so it misses low rain far from the radar.`,
          r`It can track a storm's movement from one minute to the next.`,
          r`It detects rain by bouncing radio waves off the falling drops.`,
          r`Satellites watch the clouds over oceans, beyond any radar's reach.`,
        ],
        correctAnswer: 0,
        explanation: r`Only the rising-beam note says where radar stops working and why. The storm-tracking note is a strength and the radio-waves note explains how radar works. The satellites note is about another method, so it fills a different role.`,
      },
    ],
  },
  [r`Goal says 'emphasize a practical consequence of practice X'. One option reports the reform that later replaced X. Is that a consequence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Until the 1960s, many towns' telephone calls were connected by switchboard operators.
- An operator joined two lines by plugging a cable into a board.
- Callers had to wait for an operator to connect each call.
- Automatic exchanges later replaced the operators.

The student wants to emphasize a practical consequence of connecting calls by hand. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Automatic exchanges later replaced the operators who had connected calls by hand.`,
          r`Because operators connected each call by hand, callers had to wait for every call.`,
          r`Until the 1960s, many towns' telephone calls were connected by switchboard operators.`,
          r`A switchboard operator joined two lines by plugging a cable into a board.`,
        ],
        correctAnswer: 1,
        explanation: r`A consequence is what the practice caused while it lasted, and only the callers-had-to-wait option ties an effect to hand connection with because. The automatic-exchanges option is the reform trap, which says only that the practice ended. The until-the-1960s option states the practice, and the plugging option explains how it worked.`,
      },
      {
        question: r`A student's goal is to emphasize a practical consequence of a town's rule that all shops close on Sundays. The student picks: "In 2005, the town repealed the rule, and most shops now open on Sundays." Why is this choice wrong?`,
        options: [
          r`It gives a consequence for shoppers rather than for shop owners.`,
          r`It states the rule but never says who decided to adopt it.`,
          r`It reports that the rule ended, not what it caused while in force.`,
          r`It describes a benefit when the goal asks for a drawback.`,
        ],
        correctAnswer: 2,
        explanation: r`The repeal is a reform: it says the rule stopped, not what the rule caused while it applied. A consequence for either shoppers or owners would serve the goal, so that is not the flaw. The goal asks for no particular side, and who adopted the rule is not required.`,
      },
    ],
  },
  [r`Goal states a claim that one thing does not follow from another ('a similar X does not indicate Y')`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Koalas and giant pandas each eat almost nothing but one kind of plant.
- Koalas are marsupials, related to kangaroos.
- Giant pandas are bears.

The student wants to emphasize that a similar diet does not indicate a close relationship. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Koalas and giant pandas each eat almost nothing but a single kind of plant.`,
          r`Koalas are marsupials related to kangaroos, while giant pandas are bears.`,
          r`Giant pandas, which are bears, eat almost nothing but a single kind of plant.`,
          r`Koalas and pandas both live on one plant, yet one is a marsupial, one a bear.`,
        ],
        correctAnswer: 3,
        explanation: r`The claim needs the shared diet and the fact that defeats the expected kinship, together, which only the yet-one-is-a-marsupial option gives. The each-eat option is the likeness alone, and the marsupials option is the difference in kinship with no diet. The giant-pandas option covers only one animal.`,
      },
      {
        question: r`Notes: ostriches have larger brains than crows; crows solve puzzles that ostriches cannot; crows' brains pack their neurons densely. A student wants to emphasize that a larger brain does not indicate greater problem-solving ability. Which pair of facts must the sentence combine?`,
        options: [
          r`Ostriches' larger brains, and crows' better puzzle solving`,
          r`Crows' better puzzle solving, and their dense neurons`,
          r`Ostriches' larger brains, and crows' dense neurons`,
          r`Crows' dense neurons, and crows' smaller brains`,
        ],
        correctAnswer: 0,
        explanation: r`The claim pulls apart brain size and problem solving, so the sentence needs the larger ostrich brain and the better crow puzzle solving. The puzzle-solving-and-neurons pair explains crows' skill but drops the brain-size comparison. The other two pairs leave out problem solving, the very thing the claim is about.`,
      },
    ],
  },
  [r`Goal says 'emphasize the effect of action A' or 'the effectiveness of response R'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- In 2015, a school started its classes an hour later.
- Average attendance then rose from 88 percent to 94 percent.
- Students' average sleep rose from 6.5 to 7.5 hours a night.
- Test scores did not change.

The student wants to emphasize the effect of the later start on attendance. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`After the later start, students' average sleep rose from 6.5 to 7.5 hours a night.`,
          r`The school began classes an hour later in 2015, and its test scores did not change.`,
          r`After classes began an hour later, average attendance rose from 88 to 94 percent.`,
          r`After the later start in 2015, average attendance at the school was 94 percent.`,
        ],
        correctAnswer: 2,
        explanation: r`The goal names attendance, and only the 88-to-94-percent option gives the action with attendance measured before and after. The sleep option is an effect of the right action on a measure the goal did not name, and the test-scores option is another such measure. The was-94-percent option has no baseline.`,
      },
      {
        question: r`While researching a topic, a student has taken the following notes:
- In 2019, invasive mussels clogged a town's water intake pipes.
- In 2020, the town coated the pipes with copper, which mussels avoid.
- By 2022, mussel buildup in the pipes had fallen by 90 percent.
- The town also posted signs asking boaters to clean their hulls.

The student wants to emphasize the effectiveness of the town's response to the clogging. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`After the town coated its pipes with copper, mussel buildup fell by 90 percent.`,
          r`In 2019, invasive mussels clogged the water intake pipes that served the town.`,
          r`In 2020, the town coated its intake pipes with copper, a metal mussels avoid.`,
          r`The town posted signs asking boaters to clean their hulls to stop the mussels.`,
        ],
        correctAnswer: 0,
        explanation: r`Effectiveness needs the response and its result, which only the fell-by-90-percent option gives. The 2019 option states the problem, and the coated-with-copper option is the response with no outcome. The signs option names a different action, also with no outcome.`,
      },
    ],
  },
  [r`In what order should you read a hard notes-based synthesis item?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has 60 seconds for a hard notes item. They have read the goal: "The student wants to emphasize a similarity between two poets' themes." What should they do next?`,
        options: [
          r`Read every note slowly to find out which of the facts are true.`,
          r`Strike any option that does not name a theme from both poets.`,
          r`Choose the option that repeats the most striking of the notes.`,
          r`Pick the option with the most detail about either of the poets.`,
        ],
        correctAnswer: 1,
        explanation: r`After the goal comes the options, struck against its checklist: a similarity needs both poets and a shared theme. The notes are read only to break a tie, and all the options are accurate anyway. The most striking note and the most detail are the features of the planted wrong answer.`,
      },
      {
        question: r`In a hard notes item, all four options are accurate. At what point should the student read the notes closely?`,
        options: [
          r`First, before looking at the goal or at any of the four options`,
          r`Only when an option seems to contain a factual error to check`,
          r`After choosing, to confirm that the answer's facts are correct`,
          r`Only when two options both still fit the goal's checklist`,
        ],
        correctAnswer: 3,
        explanation: r`The goal and the options do most of the work, so the notes are read closely only to break a tie between options that both pass the checklist. Reading them first wastes time. Checking for factual errors or confirming facts is pointless when every option is accurate.`,
      },
    ],
  },
  [r`Goal says 'emphasize how unusual (or how isolated) X is'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- The dragon's blood tree grows on Socotra, an island in the Arabian Sea.
- Its umbrella-shaped crown can spread 10 meters across.
- It grows naturally nowhere else on Earth.
- Its red resin has long been used as a dye.

The student wants to emphasize how unusual the tree's range is. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`The dragon's blood tree grows naturally on Socotra and nowhere else on Earth.`,
          r`The dragon's blood tree has a crown that can spread as wide as 10 meters.`,
          r`The red resin of the dragon's blood tree has long been used as a dye.`,
          r`The dragon's blood tree grows on Socotra, where its crowns spread wide.`,
        ],
        correctAnswer: 0,
        explanation: r`How unusual a range is calls for the note that nothing else compares, and only the nowhere-else option uses it. The grows-on-Socotra option names the range but not that it is the only one. The 10-meters option and the resin option describe the tree in other roles.`,
      },
      {
        question: r`A student's goal is to emphasize how isolated a remote island is. The student picks: "The island covers 160 square kilometers and rises to 2,000 meters above the sea." Why does this choice fail?`,
        options: [
          r`It gives the island's area in kilometers instead of in miles.`,
          r`It names the island but does not say what rock it is made of.`,
          r`It describes the island but not how far it is from other land.`,
          r`It compares the island with another island of a different size.`,
        ],
        correctAnswer: 2,
        explanation: r`Isolation needs the fact that nothing else is near, such as the distance to other land, and the chosen sentence only describes the island. Large numbers about size or height play a different role. The units do not matter, the rock type is not part of isolation, and no second island is mentioned.`,
      },
    ],
  },
}
