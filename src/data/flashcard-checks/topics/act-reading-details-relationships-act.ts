import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-details-relationships-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A stem begins 'According to the passage...'. What are the three steps of locate, then verify?`]: {
    question: r`The first public bathhouse in Kestrel Falls opened in 1902 beside the river mill, which supplied its hot water from the steam boilers. Workers from the mill paid two cents for a bath and a towel; everyone else paid five. The bathhouse drew its largest crowds on Saturday evenings, when the mill shut early. It closed in 1937, the year most homes in town were connected to city water.

According to the passage, the bathhouse got its hot water from:`,
    options: [
      r`a spring that ran beside the river.`,
      r`city water pipes connected in 1937.`,
      r`the steam boilers of the river mill.`,
      r`kettles heated by the bathhouse staff.`,
    ],
    correctAnswer: 2,
    explanation: r`The search words "hot water" lead to the first sentence: the mill "supplied its hot water from the steam boilers." City water arrived only in 1937, the year the bathhouse closed, so that choice is a real detail from the wrong time. No spring or kettles are mentioned, so neither can be pointed to in the text.`,
  },
  [r`On a detail question, a choice uses real words from the passage. How can it still be wrong?`]: {
    question: r`Running the Hadley community garden takes three people. Marisol keeps the waiting list and assigns each new member a plot. Her neighbor Tobias repairs the fences and the shared tools. On the first Saturday of each month, a retired nurse named Gene teaches a free class on composting, and he also checks the rain barrels after every storm.

According to the passage, Tobias is responsible for:`,
    options: [
      r`repairing the fences and the shared tools.`,
      r`assigning plots from the waiting list.`,
      r`teaching a monthly class on composting.`,
      r`checking the rain barrels after storms.`,
    ],
    correctAnswer: 0,
    explanation: r`The sentence that names Tobias says he "repairs the fences and the shared tools." The other three choices are real tasks from the passage attached to the wrong person: Marisol assigns the plots, and Gene teaches composting and checks the rain barrels. Each uses the passage's words, which is why matching words alone is not enough.`,
  },
  [r`'The passage mentions all of the following EXCEPT:' What is the method?`]: {
    question: r`The bus that serves the town of Wyeth does more than carry riders. Its driver drops off library books at the senior center, picks up prescriptions from the pharmacy for people who cannot drive, and carries the town's mail to the post office in Larkin. On snowy mornings the bus is often the first vehicle to reach the outlying farms.

The passage states that the Wyeth bus driver does all of the following EXCEPT:`,
    options: [
      r`drop off books at the senior center.`,
      r`pick up prescriptions at the pharmacy.`,
      r`carry mail to the post office in Larkin.`,
      r`take students to and from the high school.`,
    ],
    correctAnswer: 3,
    explanation: r`Mark each choice: books to the senior center (T), prescriptions from the pharmacy (T), mail to Larkin (T). The passage never mentions students or a high school, so that choice is the single F and the answer. Choosing any of the other three means forgetting the word EXCEPT, since each is stated in the passage.`,
  },
  [r`On an EXCEPT or NOT question, a choice's key word appears in the passage. Can that choice still be the answer?`]: {
    question: r`The Pinecrest youth orchestra rehearses in the old train depot every Thursday evening. Its forty members play violins, cellos, flutes and trumpets. The director had hoped to add a harp this year, but the only one available cost more than the orchestra's entire budget. Parents take turns bringing snacks, and older students tutor the younger ones in reading music.

According to the passage, the orchestra currently includes all of the following instruments EXCEPT:`,
    options: [
      r`violins.`,
      r`a harp.`,
      r`flutes.`,
      r`trumpets.`,
    ],
    correctAnswer: 1,
    explanation: r`Violins, flutes and trumpets are all listed among what the members play, so each is a T. The harp appears in the passage, but only as something the director "had hoped to add" before finding it cost too much, so it is the F. A reader who marks it T because the word "harp" is there has confused mentioned with true.`,
  },
  [r`A story is told in the past tense. What does a verb such as 'had learned' or 'had opened' signal about that event?`]: {
    question: r`Rosa tied on her apron and unlocked the bakery at five. She had baked the wedding cake the night before, and it now waited in the cooler, three tiers tall. By six the first customers were lined up at the door, and at seven her assistant arrived to run the register.

Which of the following events happened first?`,
    options: [
      r`Rosa unlocks the bakery door.`,
      r`Rosa bakes the wedding cake.`,
      r`Customers line up at the door.`,
      r`Rosa's assistant arrives at work.`,
    ],
    correctAnswer: 1,
    explanation: r`"Had baked" marks an event earlier than the story's main action, and "the night before" confirms it came before Rosa unlocked the door at five. The unlocking is told first but happens after the baking, and the line of customers and the assistant's arrival come later still, at six and seven.`,
  },
  [r`Besides 'had' verbs, which clues put events in order when a passage is not told in time order?`]: {
    question: r`The Harmon family has run the Blue Gate diner for three generations. Ruth Harmon's grandson added a breakfast menu in 2004. Ruth bought the building in 1958, when it was still a hardware store, and her son replaced the counter stools in 1979, the year he took over. Before Ruth, the store belonged to her uncle for twenty years.

Which of the following happened first?`,
    options: [
      r`Ruth's grandson adds a breakfast menu.`,
      r`Ruth's son takes over running the diner.`,
      r`Ruth buys the hardware store building.`,
      r`Ruth's uncle owns the hardware store.`,
    ],
    correctAnswer: 3,
    explanation: r`The dates put the purchase in 1958, the son's takeover in 1979 and the breakfast menu in 2004. The phrase "Before Ruth" places the uncle's twenty years of ownership ahead of 1958, so it comes first even though the passage tells it last. Picking the purchase stops at the earliest date and misses the time phrase.`,
  },
  [r`On a 'Which event happened first?' question, why is the event in the passage's first sentence often the wrong answer?`]: {
    question: r`Marguerite pinned the blue ribbon to her quilt and stepped back to look at it. She had started the quilt three winters ago, using scraps from her children's outgrown clothes. Halfway through, she had set it aside for a year when her eyesight worsened, and only after an operation had she picked up the needle again.

Which of the following happened first?`,
    options: [
      r`Marguerite starts the quilt from old clothes.`,
      r`Marguerite pins a ribbon to the quilt.`,
      r`Marguerite has an operation on her eyes.`,
      r`Marguerite sets the quilt aside for a year.`,
    ],
    correctAnswer: 0,
    explanation: r`The first sentence, the ribbon, is the story's present and the last event. "Three winters ago" puts the start of the quilt earliest, followed by the year it was set aside and then the operation that let her sew again. Picking the ribbon follows the order of telling, not the order of events.`,
  },
  [r`Which signal words introduce a cause, and which introduce an effect?`]: {
    question: r`Owls in the Brennan woods had nested in hollow trees for decades. In 2010 a storm toppled most of the old trees, so the owls began nesting in the wooden boxes that a scout troop had nailed up the year before. Due to the boxes' height, fewer owl chicks were lost to raccoons, and the population has grown since.

According to the passage, the owls began nesting in boxes because:`,
    options: [
      r`fewer of their chicks were lost to raccoons.`,
      r`the owl population had grown for decades.`,
      r`a storm had toppled most of the old trees.`,
      r`the scouts had placed the boxes very high.`,
    ],
    correctAnswer: 2,
    explanation: r`"So" introduces an effect, and the cause stands just before it: the storm toppled the old trees. Fewer chicks lost to raccoons follows "Due to the boxes' height," so it is an effect of nesting in the boxes, not a cause of it. The boxes' height explains that later result, and the population grew afterward, not before.`,
  },
  [r`A passage describes a chain in which each effect becomes the next cause. The stem asks why one event in the middle happened. Which link do you pick?`]: {
    question: r`When the Corliss dam was built in 1964, it stopped the spring floods that had spread fresh silt across the valley each year. Without new silt, the farmland slowly lost its richness. Farmers turned to chemical fertilizer to keep their yields up, and runoff from the fertilizer fed thick blooms of algae in the lake below the farms.

According to the passage, the most direct reason farmers began using chemical fertilizer was that:`,
    options: [
      r`algae blooms had spread in the lake below.`,
      r`the dam had been built across the river.`,
      r`spring floods had spread silt each year.`,
      r`the farmland had slowly lost its richness.`,
    ],
    correctAnswer: 3,
    explanation: r`The chain runs dam → no spring floods → no new silt → poorer soil → fertilizer → algae. The link just before the fertilizer is the soil losing its richness. The dam is further back in the chain, the algae blooms are a later effect of the fertilizer, and the floods had stopped, not continued.`,
  },
  [r`On a cause question, what is a 'reversed' choice, and what is a 'wrong cause'?`]: {
    question: r`In 2018 the town of Elsdon planted two hundred street trees along its busiest avenue. Summer temperatures on the avenue dropped by several degrees, so shoppers began lingering on the sidewalks. Store owners, seeing more foot traffic, put out benches and café tables. A new parking garage also opened downtown that year.

According to the passage, shoppers began lingering on the avenue's sidewalks because:`,
    options: [
      r`store owners had put out benches and café tables.`,
      r`the trees had made the avenue several degrees cooler.`,
      r`a new parking garage had opened downtown that year.`,
      r`the town had planted trees along its quieter streets.`,
    ],
    correctAnswer: 1,
    explanation: r`The cause comes before "so": the trees made the avenue several degrees cooler. Benches and tables are reversed, since owners put them out after seeing the foot traffic. The parking garage is a wrong cause, mentioned nearby but never linked to the lingering, and the trees went on the busiest avenue, not quieter streets.`,
  },
  [r`A passage gives two explanations for an event, and the stem asks for the cause 'according to' one person. Which explanation is the answer?`]: {
    question: r`Many residents of Gaskell believe the town's oak trees are dying because of last summer's drought. Arborist Felix Nwosu disagrees. The drought was hard on every kind of tree, he points out, yet only the oaks are failing. He traces the damage to a beetle that bores under oak bark and that was first found in the county three years ago.

According to Nwosu, the oaks are dying mainly because of:`,
    options: [
      r`last summer's severe drought.`,
      r`the stress of a crowded forest.`,
      r`a beetle that bores under the bark.`,
      r`disease spreading from other trees.`,
    ],
    correctAnswer: 2,
    explanation: r`Nwosu "disagrees" with the drought explanation and traces the damage to a beetle that bores under oak bark. The drought is the residents' view, which he rejects because other trees survived it, so it is a wrong cause for a question about his view. Crowding and disease from other trees are never mentioned.`,
  },
  [r`Which signal words mark a difference between two things, and which mark a similarity?`]: {
    question: r`Two kinds of seals share the rocky coast of Wren Island. Harbor seals stay near shore all year and rarely dive deeper than 150 feet. Elephant seals, by contrast, spend months at sea and dive more than a mile down to hunt squid. Both species, however, come ashore on the same beaches to give birth.

According to the passage, one difference between harbor seals and elephant seals is that harbor seals:`,
    options: [
      r`stay close to shore throughout the year.`,
      r`give birth on the beaches of Wren Island.`,
      r`dive more than a mile down to hunt squid.`,
      r`spend several months at a time at sea.`,
    ],
    correctAnswer: 0,
    explanation: r`"By contrast" marks the difference: harbor seals stay near shore all year, while elephant seals spend months at sea. Giving birth on the island's beaches follows "Both," so it is a similarity, not a difference. Deep dives and months at sea are the elephant seals' traits, not the harbor seals'.`,
  },
  [r`'One difference between X and Y is...' or 'X and Y are alike in that both...' What is the method?`]: {
    question: r`Gray squirrels and red squirrels both live in the Hollins Forest, but they prepare for the cold differently. Gray squirrels bury nuts one at a time in hundreds of scattered spots. Red squirrels pile all their cones in one large heap and defend it fiercely. Both species, however, stay active all winter rather than hibernating.

According to the passage, gray squirrels and red squirrels are alike in that both:`,
    options: [
      r`remain active through the winter.`,
      r`store food in a single large heap.`,
      r`bury nuts in many separate spots.`,
      r`defend their stored food fiercely.`,
    ],
    correctAnswer: 0,
    explanation: r`Sorted into columns, gray squirrels scatter nuts and red squirrels keep one guarded heap, but the "Both" sentence gives the shared trait: they stay active all winter. The single heap and the fierce defense belong only to red squirrels, and scattered burying only to grays, so each of those is true of one side.`,
  },
  [r`On a difference question, what is a 'swap' choice?`]: {
    question: r`Two cousins ran food trucks in Dayton for a decade. Lucia sold tacos and parked outside the same office tower every weekday. Ben sold barbecue and drove to a different festival or ballgame each weekend. Lucia paid for her truck with a bank loan, whereas Ben bought his with money saved from twelve years as a cook.

According to the passage, one difference between the cousins is that:`,
    options: [
      r`Lucia sold barbecue, while Ben sold tacos downtown.`,
      r`Lucia went to festivals, while Ben kept to one spot.`,
      r`Lucia used a bank loan, while Ben paid from savings.`,
      r`Lucia worked weekends, while Ben worked weekdays.`,
    ],
    correctAnswer: 2,
    explanation: r`Lucia "paid for her truck with a bank loan, whereas Ben bought his" with savings, so each side keeps its own trait. The other three choices are swaps: Lucia sold tacos and parked at one tower on weekdays, while Ben sold barbecue and drove to weekend events.`,
  },
  [r`On a detail question, why should you distrust a choice that copies the passage's exact words?`]: {
    question: r`The painter Hugo Brandvold spent his last decade nearly blind. Unable to see fine detail, he gave up the small portraits that had made his name and began painting huge canvases in broad bands of color. Critics at first called the new work careless. Today those late canvases sell for ten times the price of his portraits.

The passage states that after his eyesight failed, Brandvold:`,
    options: [
      r`painted small portraits in broad bands of color.`,
      r`switched to large works made of wide color strips.`,
      r`made his name with careless, colorful canvases.`,
      r`sold his portraits for ten times their old price.`,
    ],
    correctAnswer: 1,
    explanation: r`"Gave up the small portraits" and "began painting huge canvases in broad bands of color" become switched to large works made of wide color strips. The other choices rearrange the passage's own words into claims it never makes: the portraits were small and detailed, the portraits (not the careless-seeming canvases) made his name, and it is the late canvases that sell for ten times as much.`,
  },
  [r`When you check a paraphrase choice piece by piece, which pieces must match the passage?`]: {
    question: r`A survey of Calloway's 4,000 households found that about a third had a vegetable garden. Of those gardeners, most grew tomatoes, some grew beans and squash, and a few kept chickens as well. Nearly every gardener said they gave away part of their harvest to neighbors.

The passage indicates that the gardeners in Calloway:`,
    options: [
      r`all grew tomatoes along with beans and squash.`,
      r`made up nearly all of the town's households.`,
      r`mostly kept chickens as well as a garden plot.`,
      r`nearly all shared some produce with neighbors.`,
    ],
    correctAnswer: 3,
    explanation: r`"Nearly every gardener said they gave away part of their harvest to neighbors" is restated with the same amount, nearly all. The other choices change how much: only some grew beans and squash, about a third of households gardened, and only a few kept chickens.`,
  },
}
