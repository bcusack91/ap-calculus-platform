import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-main-idea-summary-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`'Lichens' or 'Lichens show how clean the air is': which one is a main idea, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Hospitals have long scheduled night nurses on rotating shifts, three nights one week and three days the next. A study at Brightwater General found that nurses on rotating schedules made nearly twice as many medication errors as those who worked nights only. Their sleep never settled into a pattern. The hospital has since let nurses choose fixed shifts, and errors on its night wards have fallen by a third.

A student writes "nurses' shift schedules" as the main idea. Which revision adds the claim the passage makes about that topic?`,
        options: [
          r`Rotating shifts lead nurses to make more errors than fixed shifts.`,
          r`Nurses' shift schedules on the night wards of Brightwater General.`,
          r`Nurses' shift schedules are planned by hospital administrators.`,
          r`Nurses on every kind of shift make frequent medication errors.`,
        ],
        correctAnswer: 0,
        explanation: r`"Nurses' shift schedules" is only a topic; the main idea adds what the passage claims about it, that rotating shifts lead to more errors than fixed ones. The choice naming the night wards of Brightwater General is still just a topic with a place attached. The passage never says who plans the schedules, and it reports fewer errors on fixed shifts, not frequent errors on every shift.`,
      },
      {
        question: r`Across much of England, farmers once tore out hedgerows to make larger fields for machines. Ecologists now see those strips of shrubs differently. A hedgerow links one patch of woodland to the next, so dormice, hedgehogs and many insects can travel between them without crossing open ground, where predators wait. Where hedges were removed, these animals often vanished from woods that were otherwise unchanged.

A main idea names a topic and a claim. Which pairing gives this passage's topic and its claim?`,
        options: [
          r`Topic: dormice; claim: they avoid crossing open ground`,
          r`Topic: farm machines; claim: they need larger fields`,
          r`Topic: hedgerows; claim: they let animals move between woods`,
          r`Topic: hedgerows; claim: farmers tore them out for fields`,
        ],
        correctAnswer: 2,
        explanation: r`The passage is about hedgerows, and what it claims is that they link woods so animals can move between them, which is why animals vanished where hedges were removed. Tearing hedges out for fields is the opening background, not the claim. Dormice are one of several animals named, and farm machines appear only as the reason for the old practice.`,
      },
    ],
  },
  [r`A main-idea question appears. What do you do before reading the choices, and how do you test each choice (the umbrella test)?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When a crack appeared in the dome of the Merrow library in 1931, the city could not afford a new roof. A local engineer, Ada Kell, proposed a lining of thin steel bands fitted inside the dome. Builders doubted it would hold. It did, through two earthquakes, and when the dome was restored in 2019, inspectors found the bands still sound. Her method has since been used on domes in three countries.

The passage is primarily concerned with:`,
        options: [
          r`the history of public libraries built during the 1930s.`,
          r`how an engineer's repair saved a dome and was later copied.`,
          r`the doubts of builders who thought the steel bands would fail.`,
          r`the 2019 inspection that found the steel bands still sound.`,
        ],
        correctAnswer: 1,
        explanation: r`Predict first: a cheap fix by one engineer held for decades and spread. Only the choice about a repair that saved the dome and was later copied covers the crack, the bands, the earthquakes and the three countries. The builders' doubts and the 2019 inspection are each one part (too narrow), and the passage is about one library's dome, not libraries of the 1930s.`,
      },
      {
        question: r`The town of Ellery planted fig trees along its school routes in 2015, hoping to give walking children shade. The trees did that, and more. Older students began picking the fruit on the way home, a science teacher built a unit around the trees, and a parents' group now runs a fig-jam sale that pays for field trips. Several children who first picked figs now tend the trees as summer volunteers.

A student proposes "Ellery's fig trees gave walking children shade" as the main idea. The umbrella is too small. Which part of the passage does it leave out?`,
        options: [
          r`the kind of tree that the town chose to plant`,
          r`the shade the trees gave to walking children`,
          r`the town where the trees were planted`,
          r`the benefits that went beyond giving shade`,
        ],
        correctAnswer: 3,
        explanation: r`The passage turns on "The trees did that, and more", and most of it is about the "more": fruit, a science unit, a jam sale and student volunteers. The proposed main idea stops at shade, so it leaves out those further benefits. It already names the town, the kind of tree (figs) and the shade, so those parts are covered.`,
      },
    ],
  },
  [r`A main-idea choice is true and comes straight from one sentence of the passage, such as 'leafy lichens die first.' What is the usual verdict?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Tide pools along the Kesh shore hold far more kinds of animals than the open sand beside them. Twice a day the sea refills each pool, bringing food and fresh oxygen, while the rock walls shelter animals from waves. A single pool a meter across can hold forty species, among them starfish, anemones and tiny crabs. Survey teams count the pools' life each spring to track the health of the coast.

A student chooses "A pool a meter across can hold forty species" as the main idea. Why is this choice wrong?`,
        options: [
          r`It contradicts what the passage says about the pools`,
          r`It reaches past the shore to tide pools everywhere`,
          r`It is true but gives only one detail of the passage`,
          r`It adds a recommendation the passage never makes`,
        ],
        correctAnswer: 2,
        explanation: r`The forty-species figure is stated in the passage, so it is true, but it is one example supporting the larger point that tide pools hold far more life than the sand, for reasons the passage gives. That makes it too narrow. It does not contradict the passage, it stays on the Kesh shore, and it recommends nothing.`,
      },
      {
        question: r`Stone walls that run through the forests of New England mark farms that are long gone. In the 1800s, farmers cleared most of the region's land and piled the stones they plowed up along field edges. When better farmland opened in the West, many families left, and trees reclaimed the fields. Today hikers can trace the outlines of old pastures by following walls through woods that look untouched.

Each choice below is true according to the passage. Which one is its main idea?`,
        options: [
          r`Forest stone walls are traces of farms that families abandoned.`,
          r`Farmers piled up the stones they plowed along their field edges.`,
          r`Many farm families moved west when better land opened there.`,
          r`Hikers can follow old walls to trace the outlines of pastures.`,
        ],
        correctAnswer: 0,
        explanation: r`All four are true, so the test is which one the rest supports. The walls as traces of abandoned farms is the umbrella: the stone piling explains how the walls began, the move west explains why the farms were abandoned, and the hikers show what remains. Each of those three is one step of the story, so each alone is too narrow.`,
      },
    ],
  },
  [r`A passage about one city's lichen survey. One choice says 'living things reveal their surroundings'; another says 'cities should replace their air monitors.' Verdicts?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Cotton grown in the Velta valley needs about twice the water of the region's traditional crop, sorghum. As cotton fields spread in the 1990s, wells across the valley had to be drilled deeper each decade. A survey last year found that a quarter of the village wells had run dry in summer. Farmers who switched back to sorghum on part of their land reported lower profits but steady water.

A main-idea choice reads "The government should ban cotton farming in the Velta valley." Why is it wrong?`,
        options: [
          r`It is too narrow: it repeats one detail of the survey`,
          r`It reverses what the passage says about water use`,
          r`It reaches past the valley to farming everywhere`,
          r`It adds advice that the passage never gives`,
        ],
        correctAnswer: 3,
        explanation: r`The passage reports cotton's water use, the falling wells and the trade-off of switching back, but it never recommends a ban or any other action. A choice that adds advice is unsupported. The ban is not a detail from the survey, it does not reverse the passage's account of water, and it stays within the Velta valley.`,
      },
      {
        question: r`Bakers at the Oreford bakery once worked through the night, finishing at dawn and sleeping through the town's daytime life. In 2016 the owner moved baking to the afternoon and began selling bread warm at dinnertime. Sales rose, since more people bought bread for the evening meal, and two bakers who had quit over the hours came back. The owner now calls the change the best business decision she has made.

The main idea of the passage is that the Oreford bakery:`,
        options: [
          r`found that every business does better when it changes its hours.`,
          r`gained sales and staff by moving its baking to the afternoon.`,
          r`should open more shops so that it can sell bread at dinnertime.`,
          r`lost two bakers who had quit because of its overnight hours.`,
        ],
        correctAnswer: 1,
        explanation: r`Every part of the passage fits one bakery's change of hours and its two payoffs, more sales and returning bakers. "Every business" is too broad, since the passage is about one bakery. Opening more shops is advice the passage never gives (unsupported), and the two bakers who quit are one detail, and they came back.`,
      },
    ],
  },
  [r`A passage opens with what people used to think, then turns on 'yet', 'but', 'however' or 'still'. Where is the main idea, and what is a choice that restates the opening view?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Visitors to the Tarrow marshes have long assumed that the herons nesting there are year-round residents, since a few birds can be seen in every season. Bands placed on the chicks, however, tell another story. The birds seen in winter are newcomers from the north, while the summer nesters leave each autumn for the coast of Africa. The marsh hosts two separate groups, not one.

Which word or phrase marks the point after which the passage's main idea is developed?`,
        options: [r`however`, r`long assumed`, r`since`, r`while`],
        correctAnswer: 0,
        explanation: r`"However" turns the passage from the visitors' belief to what the bands show, and everything after it builds the main idea: two separate groups of herons. "Long assumed" introduces the opening view being corrected. "Since" gives the reason for that old belief, and "while" links two details inside the new finding.`,
      },
      {
        question: r`Many people believe that cracking your knuckles leads to arthritis. One doctor tested the idea on himself, cracking the knuckles of one hand for decades and never those of the other; neither hand developed arthritis. Larger studies agree. The popping sound comes from gas bubbles in the fluid of the joint, and although habitual cracking may cause mild swelling, researchers have found no link to arthritis.

A student chooses "Cracking one's knuckles leads to arthritis" as the main idea. What kind of wrong answer is this?`,
        options: [
          r`Too narrow: it covers one doctor's test`,
          r`Too broad: it reaches past knuckles to all joints`,
          r`Extreme: it says "every" where the passage hedges`,
          r`Reversed: it states the belief the passage corrects`,
        ],
        correctAnswer: 3,
        explanation: r`The passage opens with the popular belief and then knocks it down with the doctor's test and larger studies. A choice that repeats the opening belief is reversed. It does not describe the doctor's test, it says nothing about all joints, and it contains no extreme word such as "every".`,
      },
    ],
  },
  [r`The author grants a cost, answers it, and ends: 'a later start pays off, but only where districts also shift their bus schedules.' What must the right main-idea choice keep?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Planting a single kind of tree in rows is the fastest way to reforest bare hills, and the method is cheap. Ecologist Nia Odum spent a decade comparing such plantations with mixed forests planted by hand. The rows grew faster, but they drew fewer birds and burned more easily. Odum concludes that rows are worth planting where speed matters most, as on slopes that are washing away, but that mixed planting is better elsewhere.

Which phrase from the passage limits Odum's conclusion about planting trees in rows?`,
        options: [
          r`the fastest way to reforest bare hills`,
          r`where speed matters most`,
          r`spent a decade comparing`,
          r`they drew fewer birds`,
        ],
        correctAnswer: 1,
        explanation: r`Odum's conclusion is qualified: rows are worth planting "where speed matters most", and mixed planting is better elsewhere. That phrase is the condition a correct main-idea choice must keep. "The fastest way" is the point granted at the start, "spent a decade comparing" describes her method, and "they drew fewer birds" is one of her findings, not a limit on the conclusion.`,
      },
      {
        question: r`Four-day school weeks have spread across rural districts, chiefly to save on buses and heating. The savings are real but small, often under three percent of a budget. Studies of test scores are mixed. Where districts kept total class hours the same by lengthening each day, scores held steady; where they simply dropped the fifth day, scores slipped. Researcher Lena Holt concludes that the shorter week does little harm if instruction time is protected.

Based on the passage, which statement would Holt most likely reject?`,
        options: [
          r`Lengthening each school day can protect a four-day week's scores.`,
          r`The money a four-day week saves is real but usually small.`,
          r`A four-day week does little harm in any district that adopts it.`,
          r`Dropping the fifth day without longer days tends to lower scores.`,
        ],
        correctAnswer: 2,
        explanation: r`Holt's conclusion holds only "if instruction time is protected", so she would reject the version that drops that condition and says the shorter week is harmless in any district. The passage itself reports slipping scores where the fifth day was simply dropped. The other three statements match the passage: longer days kept scores steady, the savings are small, and dropping a day without longer days lowered scores.`,
      },
    ],
  },
  [r`Which words in a main-idea choice signal the extreme trap, and when can such a word still be right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a five-year trial on the Darrow coast, engineers tested twelve designs of seawall against winter storms. Every design built with a curved face, which turns waves back on themselves, outlasted every flat-faced design. None of the curved walls needed major repair, while all six flat walls cracked within three winters. The engineers write that the result left them no doubt about which shape to build.

The main idea of the passage is that, in the Darrow trial, curved seawalls:`,
        options: [
          r`probably held up somewhat better than a few of the flat walls.`,
          r`will survive any storm on any coast for as long as they stand.`,
          r`outlasted every flat wall tested, leaving engineers in no doubt.`,
          r`cracked within three winters, just as the flat walls had done.`,
        ],
        correctAnswer: 2,
        explanation: r`Strong words are right when the passage is just as strong, and here it is: every curved wall outlasted every flat one, and the engineers had "no doubt". "Probably" and "a few" are weaker than the passage. "Any storm on any coast" goes beyond a single trial on one coast, and the curved walls needed no major repair, so they did not crack.`,
      },
      {
        question: r`Marine biologist Ken Ota noticed that dolphins in one bay often carry sea sponges on their snouts while they forage along the sandy bottom. He suspects the sponges protect their snouts from sharp shells and stinging animals. Nearly all the sponge carriers are daughters of sponge-carrying mothers, which leads Ota to think, though he cannot yet show it, that the habit is taught rather than inherited.

Which word best completes a main-idea statement that fits the passage: "Ota's observations ___ that dolphins teach the sponge habit to their young"?`,
        options: [r`prove`, r`suggest`, r`guarantee`, r`establish`],
        correctAnswer: 1,
        explanation: r`Ota "suspects" and "thinks", and the passage says he "cannot yet show it", so the main idea must be just as tentative: his observations suggest teaching. "Prove", "guarantee" and "establish" all claim the question is settled, which is stronger than anything the passage says.`,
      },
    ],
  },
  [r`'The main idea of the second paragraph is that...' One choice is true but comes from the first paragraph. Keep or reject, and what is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paper money was first used widely in China more than a thousand years ago. Merchants had grown tired of hauling strings of heavy iron coins between cities, so they left the coins with trusted shops in exchange for written receipts.

The receipts soon changed hands as if they were the coins themselves. Before long, the government took over printing them. Later rulers printed far more notes than the treasury could back, and the notes lost much of their value.

The main idea of the second paragraph is that the paper receipts:`,
        options: [
          r`replaced iron coins that merchants were tired of hauling around.`,
          r`showed that paper money is more useful than coins of any metal.`,
          r`were given by trusted shops to merchants who left their coins.`,
          r`became money, but printing too many of them cost them their value.`,
        ],
        correctAnswer: 3,
        explanation: r`Fence off the second paragraph: the receipts start to work as money, the government prints them, and overprinting ruins their value. The choice about becoming money and losing value covers that. The heavy coins and the shops' receipts belong to the first paragraph, so they were not asked, and the passage never compares the usefulness of paper money with that of coins.`,
      },
      {
        question: r`The Kerrin Bridge opened in 1932 as the longest suspension span in the state. Crowds walked across it on opening day, and a brass band played at each end.

By the 1990s, the bridge was failing. Salt from winter roads had eaten into its cables, and engineers closed one lane after finding broken wires. A ten-year repair replaced every cable, and the bridge reopened fully in 2008.

A question asks for the main idea of the second paragraph. Which choice is true but belongs to the first paragraph, and so was not asked?`,
        options: [
          r`The bridge opened as the state's longest suspension span.`,
          r`Road salt damaged the bridge's cables over many decades.`,
          r`Engineers closed a lane after finding broken cable wires.`,
          r`A long repair replaced the cables, and the bridge reopened.`,
        ],
        correctAnswer: 0,
        explanation: r`The opening as the state's longest span is stated in the first paragraph, so it cannot answer a question about the second, however true it is. The road salt, the closed lane and the long repair all come from the second paragraph. Fencing off the named paragraph first makes the out-of-bounds choice easy to spot.`,
      },
    ],
  },
  [r`'Which of the following best summarizes the passage?' What three checks must the right summary pass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In 2012 the city of Ostrin turned an unused rail line into a walking path. Within three years, more than a thousand people a day were using it. Shops opened along its length, and empty warehouses beside it became apartments. Some longtime residents, however, say rents nearby have risen so fast that they can no longer afford to live near the path they once welcomed.

Consider this summary: "Ostrin's rail path drew walkers and shops but raised rents, so cities should avoid such paths." Which check does it fail?`,
        options: [
          r`Nothing added: it gives advice the passage never gives`,
          r`Complete: it leaves out the rise in rents near the path`,
          r`Accurate: it reverses the order of the path and the shops`,
          r`Accurate: it changes how many people used the path daily`,
        ],
        correctAnswer: 0,
        explanation: r`The summary covers the path, the walkers, the shops and the rents, and it gets each right, so it passes the complete and accurate checks. Its last clause, that cities should avoid such paths, is advice the passage never gives, so it fails the nothing-added check. It mentions the rents, keeps the order, and states no number of users.`,
      },
      {
        question: r`Beekeepers in the Corran hills had long lost hives to black bears, which rip open boxes for the honey and the larvae. In 2019 a wildlife officer lent them solar-powered electric fences. A bear that touches the wire gets a sharp but harmless shock and learns to stay away. In two seasons, hive losses fell from about thirty a year to three, and the officer was asked to bring fences to the next valley.

Which summary passes all three checks: complete, accurate and nothing added?`,
        options: [
          r`Corran beekeepers lost about thirty hives a year to bears that wanted honey.`,
          r`Electric fences harmed the bears, and hive losses in the hills rose as a result.`,
          r`Lent electric fences, beekeepers cut bear damage to hives, and the idea spread.`,
          r`Lent electric fences, beekeepers cut losses, proving fences beat every remedy.`,
        ],
        correctAnswer: 2,
        explanation: r`The right summary carries the problem, the fences, the drop in losses and the spread to the next valley, with nothing changed or added. The thirty hives a year is only the starting problem (not complete). The shock is harmless and losses fell, so the choice about harmed bears and rising losses fails the accurate check, and "beat every remedy" adds a comparison the passage never makes.`,
      },
    ],
  },
  [r`A passage moves through a chain of events: a market opens, the city orders it closed, the vendors win a permit, the market thrives. A summary choice covers only the closing order. Verdict?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When a fungus killed most of the banana plants on Lirra Island, growers had nothing to sell. A plant scientist from the island's college found one wild banana that had survived untouched. She crossed it with the farmed kind, and after eight years of trials the new plant was both resistant and sweet. Growers replanted their fields with it, and banana exports have returned to their old level.

The summary "A fungus killed Lirra's bananas, growers replanted with a new kind, and exports recovered" skips a link in the chain. Which one?`,
        options: [
          r`the fungus that killed most of the island's banana plants`,
          r`the breeding of a resistant plant from a surviving wild one`,
          r`the growers' replanting of their fields with a new kind`,
          r`the recovery of the island's banana exports`,
        ],
        correctAnswer: 1,
        explanation: r`The chain runs fungus, surviving wild banana, eight years of breeding, replanting, recovered exports. The summary jumps from the fungus to the replanting, so it skips the link that explains where the new kind came from: breeding it from the surviving wild plant. The fungus, the replanting and the exports are all already in the summary.`,
      },
      {
        question: r`Spiders spin silk from liquid proteins stored in glands in their abdomens. As the liquid is drawn out through tiny spigots, its proteins line up and harden into a thread that is, for its weight, stronger than steel. Because spiders are too territorial to farm, researchers have put the silk genes into bacteria and goats, which produce the proteins in bulk, and the silk is being tested for stitches and armor.

Which of the following best summarizes the passage?`,
        options: [
          r`Spider silk is stronger than steel for its weight and is tested for armor.`,
          r`Spiders are too territorial to be farmed in large numbers for their silk.`,
          r`Researchers farm spiders in bulk so that their silk can be used for stitches.`,
          r`Spiders turn proteins into strong silk, and other organisms now make them.`,
        ],
        correctAnswer: 3,
        explanation: r`The passage has two halves: how spiders make silk, and how researchers get the same proteins from other organisms. Only the summary about spiders turning proteins into silk and other organisms now making them covers both. The strength and the armor tests are pieces of the story, territorial spiders explain one step, and researchers do not farm spiders at all.`,
      },
    ],
  },
  [r`A summary choice covers every stage of the passage but says one thing caused another when the passage says the reverse. Which check does it fail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Wolves were returned to Selby Forest in 2003 after sixty years away. Deer, which had grazed freely along the rivers, began avoiding open banks where they could be ambushed. Willows that the deer had kept chewed to stubs grew tall again, and beavers, which need willows for food and dams, came back to the streams.

What is wrong with the summary "Willows grew back along Selby's rivers, so deer moved away and wolves returned"?`,
        options: [
          r`It leaves out the wolves' return to the forest`,
          r`It adds advice that the passage never gives`,
          r`It runs the chain of causes in reverse order`,
          r`It names only the first stage of the passage`,
        ],
        correctAnswer: 2,
        explanation: r`In the passage the wolves came first, which drove the deer off the banks, which let the willows grow. The summary makes the willows the cause and the wolves the result, so it fails the accurate check by reversing the chain. It does mention the wolves, it gives no advice, and it names several stages, not one.`,
      },
      {
        question: r`Marta Ruiz trained as a nurse, but after a hospital fire in 1961 she began to study why patients died in fires. She found that most were trapped by smoke in corridors, not burned. Her report led the state to require fire doors that close by themselves, and hospitals that installed them saw deaths from fires fall sharply. Ruiz later taught fire safety to nurses for thirty years.

Which summary of the passage is accurate?`,
        options: [
          r`After a fire, a nurse showed smoke was the killer, and her report led to safer doors.`,
          r`A nurse's report on self-closing doors came first, and a hospital fire followed it.`,
          r`After a fire, a nurse showed that burns, not smoke, killed most patients in fires.`,
          r`After a fire, a nurse's report led to doors that stay open so patients can escape.`,
        ],
        correctAnswer: 0,
        explanation: r`The accurate summary keeps the order (fire, study, report, doors) and the facts (smoke, not burns). The choice with the report first and the fire after reverses the order. The burns choice swaps the finding, and the doors close by themselves to hold back smoke, so doors that stay open changes a fact.`,
      },
    ],
  },
  [r`How do you tell whether an example, number, name or quotation is the main point or a supporting detail?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Libraries in the Wendham system lend far more than books. Patrons can borrow a fishing rod, a sewing machine, a telescope or a cake pan shaped like a dinosaur. Last year the telescopes alone went out four hundred times. Director Paul Asante says the goal is to lend whatever a family might need once and could not easily afford to buy.

In the passage, the figure of four hundred telescope loans serves mainly to:`,
        options: [
          r`state the main point that the rest of the passage supports`,
          r`introduce a new subject that the passage then goes on to discuss`,
          r`challenge the director's account of the libraries' purpose`,
          r`support the claim that the libraries lend more than books`,
        ],
        correctAnswer: 3,
        explanation: r`Remove the figure and the passage still says the libraries lend more than books and explains why, so the figure is a supporting detail that shows the claim in action. It is not the main point, it does not open a new subject (telescopes were already listed), and nothing in it disputes the director's explanation.`,
      },
      {
        question: r`Kestrel Valley's farmers' market began accepting food-assistance cards in 2018, and the change brought in a whole new group of customers. A retired bus driver, Lou Pena, says he now buys all his vegetables there. Sales to card holders reached forty thousand dollars in the first year. One farmer added a second stall to keep up.

By the remove test, which part of the passage is its main point rather than a supporting detail?`,
        options: [
          r`Lou Pena's remark that he buys all his vegetables there`,
          r`the market's change that brought in a new set of customers`,
          r`the forty thousand dollars in sales to card holders that year`,
          r`the farmer who added a second stall to keep up with demand`,
        ],
        correctAnswer: 1,
        explanation: r`Take away Lou Pena, the sales figure or the second stall and the passage still makes its point; take away the first sentence and nothing is left for them to support. So the change that brought in new customers is the main point. The name, the number and the extra stall are details, and a choice built on any one of them alone is too narrow.`,
      },
    ],
  },
  [r`A literary narrative has no thesis sentence. For 'The passage mainly focuses on...', what two questions find the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Every morning Joon walked his little brother to school and every morning complained about it, half a block behind, eyes on his phone. On Thursday the boy stopped at the crosswalk and waited, though the light had changed, until Joon looked up. "You always say look both ways," the boy said. Joon could not remember saying it. He put the phone in his pocket and took his brother's hand for the last block.

What changes for Joon in the passage, and what causes the change?`,
        options: [
          r`He becomes attentive after seeing that his brother looks up to him.`,
          r`He becomes careless after his brother crosses against the light.`,
          r`He grows annoyed after his brother repeats a rule back to him.`,
          r`He becomes cautious after nearly being hit by a car at the crossing.`,
        ],
        correctAnswer: 0,
        explanation: r`Joon starts distracted and resentful and ends with the phone away and his brother's hand in his, because the boy waits for him and credits him with a safety rule. That is attention prompted by learning his brother looks up to him. The boy waits rather than crossing, Joon shows no annoyance at the end, and no car comes near him.`,
      },
      {
        question: r`My father kept the garage exactly as it was the summer he stopped driving: the oil can on the shelf, the calendar on May. When I offered to clear it out, he said there was no hurry. Each time I visited, I found the car's cover folded back a little and the keys moved from one hook to another. He never mentioned it, and I never asked.

The details of the passage keep pointing to:`,
        options: [
          r`the narrator's plan to clear out the father's crowded garage`,
          r`the father's anger at the narrator for offering to sell the car`,
          r`the care that the father gave to his car's engine over the years`,
          r`the father's quiet difficulty in letting go of his driving days`,
        ],
        correctAnswer: 3,
        explanation: r`The frozen calendar, "no hurry", the cover folded back and the moved keys all point the same way: the father cannot let go of driving, and neither of them says so. The plan to clear the garage is one moment that the father turns aside. No one offers to sell the car and no anger appears, and the engine is never mentioned.`,
      },
    ],
  },
  [r`In a story-focus question, which three kinds of wrong choice appear?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The hotel kitchen at dinner was all steam and shouting, and Rosa, on her first night, dropped a tray of glasses before the first order went out. The head cook said nothing. At midnight, when the others had gone, he showed her how to carry a tray on her shoulder, loaded and then empty, twenty times. She walked home with her arm aching and caught herself whistling.

A student chooses "the busy kitchen of a hotel at dinnertime" as the passage's main focus. Why is that choice wrong?`,
        options: [
          r`It names one moment instead of the whole story`,
          r`It names the setting rather than what changes`,
          r`It names a feeling that the details never show`,
          r`It names a theme rather than the story's focus`,
        ],
        correctAnswer: 1,
        explanation: r`The busy kitchen is where the story happens, its setting. The focus is what changes for Rosa: a bad first night turned around by the head cook's quiet lesson, ending with her whistling. The kitchen is not a single event, it is not a feeling, and it is not an idea about life, so the other labels do not fit.`,
      },
      {
        question: r`Asha's grandmother had made the same lemon cake for every birthday for forty years, and this year Asha made it alone. She followed the card exactly. It sank in the middle. She frosted it anyway, set it on the table, and lit the candles. Her mother, seeing it, laughed until she cried, then said it looked just like her own mother's first attempt.

Which choice names a feeling that the details of the passage never show?`,
        options: [
          r`Asha's wish to carry on her grandmother's birthday custom`,
          r`her mother's mixed laughter and grief at the sunken cake`,
          r`Asha's shame, which leads her to throw the failed cake away`,
          r`Asha's resolve to serve the cake even though it has sunk`,
        ],
        correctAnswer: 2,
        explanation: r`Asha frosts the sunken cake, sets it out and lights the candles, so shame that makes her throw it away is contradicted by the details. Her wish to carry on the custom shows in making the cake alone, her resolve shows in serving it anyway, and her mother laughs until she cries at a reminder of the grandmother.`,
      },
    ],
  },
  [r`How does a story's central theme differ from its focus, and what three steps find it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`All season Ana had run the relay's anchor leg as if she ran alone: no handoffs to worry about, no one to blame. At the final meet her teammate fumbled the baton, and Ana, already moving, reached back and caught it low. They lost by a step. On the bus the teammate apologized, and Ana found she was not angry. She asked if they could practice handoffs together on Monday.

A student states the focus as "Ana learns to rely on her teammate." Which statement turns that focus into a theme?`,
        options: [
          r`Ana should have practiced handoffs with her teammate much sooner.`,
          r`Teams always lose a close race because of one member's mistake.`,
          r`Teamwork means meeting others' mistakes with help, not blame.`,
          r`Ana's relay team lost the final race of the season by a step.`,
        ],
        correctAnswer: 2,
        explanation: r`A theme drops the names and says what the experience suggests in general: Ana catches the fumbled baton, is not angry, and asks to practice together, so teamwork means meeting mistakes with help, not blame. The handoff choice still names Ana and gives advice, "always lose" is too sweeping for one race, and the lost race is a plot detail.`,
      },
      {
        question: r`I spent the summer I turned twelve building a birdhouse that no bird would use. I measured the hole twice, sanded every edge, and painted it the blue of my bedroom wall. It hung empty through June and July. In August my neighbor nailed up a rough box made of scrap boards, and wrens moved in within a week. I took my birdhouse down, cut its hole smaller, and let the paint peel.

Which of the following best states a central theme of the passage?`,
        options: [
          r`Hard work is always rewarded if a person is patient enough.`,
          r`Something made for others must suit them, not just its maker.`,
          r`Wrens prefer boxes built of rough boards to painted ones.`,
          r`Neighbors are always more skilled than they first appear.`,
        ],
        correctAnswer: 1,
        explanation: r`The narrator's careful, painted birdhouse stays empty while a rough box fills, and the narrator responds by fixing the hole and letting the paint go: what matters is what suits the birds. "Hard work is always rewarded" is a familiar saying the story contradicts, the wrens' taste is a narrow claim about birds, and "neighbors are always" is too sweeping.`,
      },
    ],
  },
  [r`A theme question offers a fact from the story, a moral with 'always' or 'guarantees', and a familiar saying. Why is each wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When Kofi's car broke down on the way to his first job interview, his grandmother told him to call the office, explain, and ask to come the next day. He was sure this would end his chances. The manager said yes, and at the interview the next morning she mentioned that his call had shown her he could handle a problem. He got the job.

A theme question includes the choice "Older relatives always give the best advice." Why is that choice wrong?`,
        options: [
          r`It is a plot detail, a fact rather than an idea`,
          r`It is contradicted by the way the story ends`,
          r`It names the setting rather than an idea`,
          r`It claims more than one story can show`,
        ],
        correctAnswer: 3,
        explanation: r`One piece of good advice from one grandmother cannot show that older relatives "always" give the best advice, so the choice is too sweeping. It is an idea, not a plot detail, and it is not contradicted, since the grandmother's advice works. It does not name a place, so it is not the setting.`,
      },
      {
        question: r`Lena's science-fair volcano was the plainest in the gym: a cone of gray clay with no paint. The other volcanoes had lights and smoke machines. Lena had spent her time measuring how much baking soda made the highest foam, and she had a chart of twelve trials. The judges stopped at the flashy tables for a minute each. At hers they stayed twenty, asking about the chart.

Which choice is a familiar saying that this story does not show?`,
        options: [
          r`Fortune always favors those who take bold risks.`,
          r`Careful work can outweigh an impressive look.`,
          r`Real substance holds attention longer than show.`,
          r`Lena's volcano was a plain cone of gray clay.`,
        ],
        correctAnswer: 0,
        explanation: r`The saying about fortune favoring bold risks sounds wise, but Lena takes no bold risk; the flashy displays are the showy gamble, and the judges pass them by. Careful work outweighing an impressive look and substance holding attention are both ideas the story does show. The gray clay cone is a plot detail, not a saying.`,
      },
    ],
  },
}
