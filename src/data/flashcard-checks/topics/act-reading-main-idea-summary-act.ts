import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-main-idea-summary-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`'Lichens' or 'Lichens show how clean the air is': which one is a main idea, and why?`]: {
    question: r`Along the Sundra coast, villages sheltered behind wide belts of mangrove trees came through last year's cyclone with far less damage than villages on open shore. The trees' tangled roots slow incoming water, and a band of forest a few hundred meters deep can cut the height of a storm surge by half. Several districts have since begun replanting mangroves that had been cleared for shrimp ponds.

Which of the following states the main idea of the passage, rather than only its topic?`,
    options: [
      r`mangrove trees and the stretch of coast where they grow`,
      r`mangrove forests shield coastal villages from storm surges`,
      r`the shrimp ponds that replaced some of the coastal mangroves`,
      r`storm surges and the damage they do to coastal villages`,
    ],
    correctAnswer: 1,
    explanation: r`A main idea joins a topic to a claim. Only "mangrove forests shield coastal villages from storm surges" says something about its topic, and it covers the cyclone, the roots and the replanting. The other three name subjects (the trees and the coast, the shrimp ponds, storm damage) without saying what the passage claims about them.`,
  },
  [r`A main-idea question appears. What do you do before reading the choices, and how do you test each choice (the umbrella test)?`]: {
    question: r`When the river town of Haddon Ford lost its only grocery store, residents had to drive forty minutes for fresh food. A group of retirees started a weekly truck that brought produce from nearby farms and parked in the church lot. Within a year the truck was running three days a week, farmers had a new place to sell, and the town council voted to lend the group money for a permanent market building.

Before looking at the choices, four students each predict the main idea in about ten words. Which prediction covers every part of the passage and reaches no further?`,
    options: [
      r`Losing its grocery store forced the town to drive for food.`,
      r`Small towns everywhere can solve food shortages with trucks.`,
      r`Local farmers found a new place to sell all of their produce.`,
      r`A retirees' produce truck filled the gap and grew into a market.`,
    ],
    correctAnswer: 3,
    explanation: r`The passage runs from the lost store to the retirees' truck to its growth and the planned market building, and only the prediction about the truck filling the gap and growing covers all of it. The prediction about driving for food stops at the opening problem. "Small towns everywhere" reaches past this one town, and the farmers' new outlet is one detail from the last sentence.`,
  },
  [r`A main-idea choice is true and comes straight from one sentence of the passage, such as 'leafy lichens die first.' What is the usual verdict?`]: {
    question: r`During a summer heat wave, the city of Corvel painted the roofs of two hundred apartment buildings bright white. The pale surface reflects sunlight instead of soaking it up. Top-floor apartments under the white roofs stayed about five degrees cooler than those under dark roofs, and the buildings used noticeably less electricity for air conditioning. Corvel now offers to pay half the cost for any owner who repaints.

Which choice is true according to the passage but too narrow to be its main idea?`,
    options: [
      r`Top-floor rooms under white roofs stayed about five degrees cooler.`,
      r`Painting roofs white kept Corvel's buildings cooler and cheaper to run.`,
      r`Pale colors keep all buildings cool in every kind of climate.`,
      r`Corvel should require every owner in the city to paint roofs white.`,
    ],
    correctAnswer: 0,
    explanation: r`The five-degree difference is stated in the passage, but it is one result among several, so a choice built on it alone is too narrow. The choice about cooler, cheaper buildings is the main idea, not a narrow detail. The claim about all buildings in every climate is not stated anywhere, and the passage reports an offer to share costs, not a requirement.`,
  },
  [r`A passage about one city's lichen survey. One choice says 'living things reveal their surroundings'; another says 'cities should replace their air monitors.' Verdicts?`]: {
    question: r`Each year the Arctic tern flies from the far north to Antarctica and back, a round trip of more than seventy thousand kilometers. Tracking devices fitted to terns nesting in Greenland showed that the birds do not fly straight. They zigzag across the Atlantic, riding winds that push them along, and stop for weeks in food-rich waters off Africa. Their route is longer than a straight line but costs them far less energy.

Which choice is too broad to be the main idea of the passage?`,
    options: [
      r`Arctic terns follow a long, winding route that saves them energy.`,
      r`Terns nesting in Greenland were fitted with tracking devices.`,
      r`Migrating birds always choose the routes that save them energy.`,
      r`Tracking devices harm the terns that are made to carry them.`,
    ],
    correctAnswer: 2,
    explanation: r`The passage is about one bird, the Arctic tern, so a claim about all migrating birds reaches past it and is too broad. The winding, energy-saving route is the passage's actual main idea. The tracking devices are one detail of the method, and the passage never says the devices harm the birds, so that choice is unsupported rather than too broad.`,
  },
  [r`A passage opens with what people used to think, then turns on 'yet', 'but', 'however' or 'still'. Where is the main idea, and what is a choice that restates the opening view?`]: {
    question: r`For most of the last century, doctors told patients with back pain to stay in bed until it eased. Rest seemed only sensible: movement hurt, so movement must be doing harm. Yet trials that compared bed rest with gentle activity found that patients who kept walking recovered sooner and had fewer relapses. Most guidelines now advise staying as active as the pain allows.

The main idea of the passage is that people with back pain:`,
    options: [
      r`should rest in bed until the pain has eased completely.`,
      r`were treated by doctors for most of the last century.`,
      r`recover better by staying active than by resting in bed.`,
      r`can cure any kind of pain by walking a little each day.`,
    ],
    correctAnswer: 2,
    explanation: r`The passage turns on "Yet": everything after it supports staying active, so that is the main idea. The advice to rest in bed is the opening view the passage corrects, so that choice is reversed. The century of treatment is background, and curing any kind of pain reaches far past back pain.`,
  },
  [r`The author grants a cost, answers it, and ends: 'a later start pays off, but only where districts also shift their bus schedules.' What must the right main-idea choice keep?`]: {
    question: r`Some schools have replaced printed textbooks with tablets, expecting students to learn more. The devices are costly, and screens can distract. Education researcher Tomasz Wilk compared eighty classrooms over three years. Scores rose where teachers had been trained to build lessons around the tablets; where the devices were simply handed out, scores stayed flat. Wilk concludes that tablets can help, but only when schools pay for teacher training as well as for the hardware.

The main point of the passage is that classroom tablets:`,
    options: [
      r`raise scores when schools also train teachers to use them.`,
      r`raise scores in every classroom that receives a set of them.`,
      r`cost too much and distract students more than they help.`,
      r`are costly devices whose screens can distract students.`,
    ],
    correctAnswer: 0,
    explanation: r`Wilk's conclusion carries a condition ("only when schools pay for teacher training"), and the right answer keeps it. "Every classroom" drops the condition, and the passage says scores stayed flat where tablets were simply handed out. The claim that tablets cost more than they help reverses the conclusion, and the cost and distraction are the points granted before it.`,
  },
  [r`Which words in a main-idea choice signal the extreme trap, and when can such a word still be right?`]: {
    question: r`In a study of forty city parks, ecologist Hana Brook found that parks with a pond hosted more kinds of birds than parks without one, on average about a third more. Ponds supply drinking water and insects, and their reedy edges offer cover. Brook cautions that size also mattered: a few large parks without ponds still drew many species. She suggests that a pond is one of the cheapest ways to make a small park welcoming to birds.

Which choice states the passage's claim more strongly than the passage does?`,
    options: [
      r`Parks with ponds drew about a third more kinds of birds on average.`,
      r`Ponds supply the water, insects and cover that attract many birds.`,
      r`Park size also affected how many kinds of birds a park attracted.`,
      r`Brook's study proves that every park needs a pond to attract birds.`,
    ],
    correctAnswer: 3,
    explanation: r`"Proves" and "every park needs" are stronger than Brook's own words: she reports an average, notes that some large parks without ponds drew many species, and only "suggests" ponds as a cheap step. The other three choices restate what the passage says at the strength it says it: the average gain, the reasons ponds help, and the role of size.`,
  },
  [r`'The main idea of the second paragraph is that...' One choice is true but comes from the first paragraph. Keep or reject, and what is the method?`]: {
    question: r`Before refrigerators, many farms in cold regions kept an icehouse, a windowless shed with thick walls. Each winter, workers sawed blocks from a frozen pond and packed them in sawdust inside it.

Packed well, the ice lasted into August. Families used it to chill milk and butter, to make ice cream on summer holidays, and to cool the sick during fevers. Neighbors without an icehouse traded eggs or labor for a share.

The main idea of the first paragraph is that an icehouse:`,
    options: [
      r`kept ice frozen into August and supplied many summer needs.`,
      r`was a thick-walled shed filled with packed ice each winter.`,
      r`made farm life in cold regions easier before refrigerators.`,
      r`used sawdust as its only means of keeping the ice from melting.`,
    ],
    correctAnswer: 1,
    explanation: r`Fence off the first paragraph: it says what an icehouse was and how it was filled each winter. Lasting into August and serving summer needs is true, but it is the second paragraph, so it was not asked. Easing farm life is the point of the whole passage, and nothing says sawdust was the only means of keeping the ice cold.`,
  },
  [r`'Which of the following best summarizes the passage?' What three checks must the right summary pass?`]: {
    question: r`In 1998 the village of Marrow Bay banned fishing in a small cove where the catch had nearly vanished. Fishers protested, since the cove was the easiest water to reach. Within six years, fish had grown so plentiful inside the cove that they spilled into the surrounding waters, and catches just outside the boundary rose higher than they had been in decades. The fishers who had opposed the ban now patrol its edges themselves.

Which of the following best summarizes the passage?`,
    options: [
      r`Fishers protested when Marrow Bay closed its cove to fishing in 1998.`,
      r`Fishers reopened a cove after catches outside it rose, and the village agreed.`,
      r`Every fishing village should close some of its waters to restore catches.`,
      r`A fishing ban met resistance, but it restored the catch and won support.`,
    ],
    correctAnswer: 3,
    explanation: r`The right summary is complete (ban, protest, recovery, the fishers' change of heart), accurate and adds nothing. The protest alone is only the beginning, so it fails the complete check. No cove was reopened, so that choice fails the accurate check, and advice to every fishing village is added: the passage gives no advice.`,
  },
  [r`A passage moves through a chain of events: a market opens, the city orders it closed, the vendors win a permit, the market thrives. A summary choice covers only the closing order. Verdict?`]: {
    question: r`A woman in Fenwick noticed that the lot behind the bus depot flooded after every storm. She asked the city to test the soil and learned that the lot sat over a buried creek. Engineers proposed uncovering the creek rather than draining it. Once it ran in the open, the flooding stopped, and the city planted its banks with willows. The lot is now a park where children wade in summer.

Which of the following best summarizes the passage?`,
    options: [
      r`A lot behind a bus depot in Fenwick flooded after every storm.`,
      r`A flooded lot was traced to a buried creek, uncovered, and made a park.`,
      r`Children in Fenwick now wade in a creek that runs through a park.`,
      r`Engineers drained a buried creek so that a lot would stop flooding.`,
    ],
    correctAnswer: 1,
    explanation: r`Each event leads to the next: flooding, the buried creek found, the creek uncovered, the park. Only the choice that carries that chain from start to finish is a summary. The flooding alone is the first stage and the wading children are the last stage, so both are incomplete, and the engineers uncovered the creek rather than draining it.`,
  },
  [r`A summary choice covers every stage of the passage but says one thing caused another when the passage says the reverse. Which check does it fail?`]: {
    question: r`Glassmakers in the town of Lessing once dumped their broken scraps in a river gully. In the 1950s a flood scoured the gully, and children began finding smooth, colored glass along the shore downstream. Collectors followed. Within a decade the beach had become a tourist draw, and the town, long embarrassed by the dump, now holds a sea-glass festival every June.

Which summary is accurate in every part?`,
    options: [
      r`Old glass scraps, washed out by a flood, made a beach the town now celebrates.`,
      r`A sea-glass festival drew collectors, who later dumped their scraps in a gully.`,
      r`A flood caused by the glass dump scoured a gully and ruined a popular beach.`,
      r`Glass scraps, washed out by a flood, made a beach the town has tried to hide.`,
    ],
    correctAnswer: 0,
    explanation: r`Every stage is right in the summary about scraps washed out by a flood making a beach the town celebrates. The festival choice reverses the order: the dumping came first and the festival last. The dump did not cause the flood or ruin a beach, and the town was embarrassed by the dump, not by the beach it now celebrates.`,
  },
  [r`How do you tell whether an example, number, name or quotation is the main point or a supporting detail?`]: {
    question: r`In Rennick County, where the nearest doctor may be an hour's drive away, pharmacists have begun giving routine vaccines and checking blood pressure. Visits for these services tripled in two years, and fewer residents skipped their yearly checkups. "People already trust us with their prescriptions," said one pharmacist, Jo Amari. County health officials credit the pharmacies with closing much of the gap left by the shortage of doctors.

A main-idea choice is built entirely on Jo Amari's remark. How should it be judged?`,
    options: [
      r`Correct, since a quotation states what the passage is about`,
      r`Reversed, since the remark is the view the passage corrects`,
      r`Too narrow, since the passage makes its point without it`,
      r`Too broad, since the remark covers every rural county`,
    ],
    correctAnswer: 2,
    explanation: r`Remove the quotation and the passage still makes its point: pharmacists are filling the gap left by too few doctors. So the remark is a supporting detail, and a choice built on it alone is too narrow. A quotation is not automatically the main idea, the passage never corrects Amari, and her remark is about her own customers, not every county.`,
  },
  [r`A literary narrative has no thesis sentence. For 'The passage mainly focuses on...', what two questions find the answer?`]: {
    question: r`Since the move, Tariq had eaten standing at the counter. The new kitchen faced a brick wall, and he had left his old table behind with the house. On Sunday the woman downstairs knocked with a pot of soup and two folding chairs. "I hate eating alone," she said, and set them up at his counter without asking. The soup was too salty. He told her it was the best he had eaten in years, and meant it.

The passage mainly focuses on:`,
    options: [
      r`Tariq's loneliness easing through a neighbor's visit.`,
      r`the view from the kitchen of Tariq's new apartment.`,
      r`a neighbor's skill at cooking soup for new residents.`,
      r`Tariq's regret at leaving his old table at the house.`,
    ],
    correctAnswer: 0,
    explanation: r`The details point to a man alone (standing to eat, a brick wall, no table), and what changes him is the neighbor's company, which makes salty soup "the best" in years. The kitchen view is setting. The soup is too salty, which contradicts a choice about cooking skill, and the table is one detail with no regret shown.`,
  },
  [r`In a story-focus question, which three kinds of wrong choice appear?`]: {
    question: r`On the drive to the regional swim meet, Ben's sister read aloud every result from last year, including his last-place finish. At the pool he stretched apart from the team. In the final heat he touched the wall fifth of eight, his best time by two seconds. His sister was the loudest one in the stands, and on the drive home she read nothing at all; she asked him to describe the race, twice.

Which choice names a single moment of the passage rather than its main focus?`,
    options: [
      r`Ben's worry before the meet giving way to pride`,
      r`the way the heats of a swim meet are organized`,
      r`Ben's anger at his team for leaving him alone`,
      r`Ben's sister reading last year's results aloud`,
    ],
    correctAnswer: 3,
    explanation: r`The sister reading last year's results is one moment on the drive there, true but too narrow. Ben's worry giving way to pride is the focus that the whole passage builds. How heats are organized is a surface topic the passage never explains, and Ben chooses to stretch apart, so anger at his team is a feeling the details never show.`,
  },
  [r`How does a story's central theme differ from its focus, and what three steps find it?`]: {
    question: r`Theo's grandfather wanted to teach him chess, and Theo, at eleven, wanted to play video games. He learned the moves to be polite. Two winters later, with his grandfather in a hospital bed, Theo brought the board and found he remembered everything. They played every afternoon that week. His grandfather won each game and said, each time, "Better."

Which of the following best states a central theme of the passage?`,
    options: [
      r`Grandparents always win the games they teach to the young.`,
      r`A skill learned reluctantly can later become a bond.`,
      r`Chess is a better pastime than playing video games.`,
      r`Theo brought a chess board to the hospital that week.`,
    ],
    correctAnswer: 1,
    explanation: r`What changes: Theo, who learned chess only to be polite, uses it to spend his grandfather's hospital week with him. Without the names, a skill learned unwillingly becomes a way to connect. "Always win" is too sweeping for one story, the story never ranks chess above video games, and bringing the board is a plot detail.`,
  },
  [r`A theme question offers a fact from the story, a moral with 'always' or 'guarantees', and a familiar saying. Why is each wrong?`]: {
    question: r`Inez saved for two years for a used cello and was told at her audition that she played too stiffly for the youth orchestra. She kept practicing anyway, now in the laundromat downstairs, where the dryers drowned her mistakes. An old man began to bring a folding stool on Thursdays. When she was accepted the next spring, she played him the audition piece first, there among the dryers.

A theme question offers the following choices. Which one is a plot detail rather than an idea about life?`,
    options: [
      r`Persistence after rejection can lead to success.`,
      r`Talent always wins out over every obstacle in life.`,
      r`Inez practiced her cello in the laundromat downstairs.`,
      r`Encouragement can come from unexpected places.`,
    ],
    correctAnswer: 2,
    explanation: r`Practicing in the laundromat is something that happens in the story, a plot detail, not an idea about life. Persistence after rejection and unexpected encouragement are both ideas the story shows. "Talent always wins" is a sweeping moral, and the story is about practice after Inez was judged not good enough, not about talent.`,
  },
}
