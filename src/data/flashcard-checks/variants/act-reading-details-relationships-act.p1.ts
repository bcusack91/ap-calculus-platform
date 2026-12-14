import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-details-relationships-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A stem begins 'According to the passage...'. What are the three steps of locate, then verify?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each spring the Marlow Hiking Club repaints the blazes that mark the Gorse Ridge Trail. The work is slower than it sounds. Volunteers must first scrape off the old paint, because new paint peels quickly when it is laid over a faded mark. A single mile can take a full day, and the club has never finished the whole trail in one season.

According to the passage, the volunteers' first task when they repaint a blaze is to:`,
        options: [
          r`scrape away the faded old paint.`,
          r`measure out a mile of the trail.`,
          r`lay new paint over the old mark.`,
          r`choose a color for the new blaze.`,
        ],
        correctAnswer: 0,
        explanation: r`The search word "blazes" appears in the first sentence, but the answer comes two sentences later: volunteers "must first scrape off the old paint." Laying new paint over an old mark is what the passage warns against, since it peels. The mile is how much they cover in a day, and no color is ever mentioned.`,
      },
      {
        question: r`Many people picture the Venus flytrap growing in a steamy jungle, but the plant is found in the wild only in the coastal Carolinas, in boggy patches within about a hundred miles of the city of Wilmington. The soil there is so poor in nutrients that the plant feeds itself by trapping insects. Fires that sweep the bogs every few years help it by clearing away taller plants that would shade it.

According to the passage, the Venus flytrap grows in the wild:`,
        options: [
          r`in steamy jungles where insects are plentiful.`,
          r`in bogs found throughout North America.`,
          r`in areas cleared of tall trees by farmers.`,
          r`only in boggy parts of the coastal Carolinas.`,
        ],
        correctAnswer: 3,
        explanation: r`Searching for "wild" leads to the first sentence: the plant grows wild "only in the coastal Carolinas, in boggy patches." The jungle is what many people picture, so a reader answering from memory picks it. Bogs "throughout North America" stretches the stated area, and it is fire, not farmers, that clears the taller plants.`,
      },
    ],
  },
  [r`On a detail question, a choice uses real words from the passage. How can it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Calvert Street bridge has been rebuilt three times. The first bridge, of wood, washed out in a flood in 1889. Its stone replacement stood until 1952, when engineers judged it too narrow for trucks and replaced it with a steel span. That span was itself replaced in 2016 by the current concrete bridge, which has a separate lane for bicycles.

According to the passage, the Calvert Street bridge that stood in 1950 was made of:`,
        options: [
          r`the wood of the original bridge.`,
          r`the stone of the second bridge.`,
          r`the steel of the third bridge.`,
          r`the concrete of today's bridge.`,
        ],
        correctAnswer: 1,
        explanation: r`Put the dates in order: the stone bridge replaced the wooden one after 1889 and stood until 1952, so in 1950 it was still standing. Steel came in 1952 and concrete in 2016, and the wooden bridge was gone by 1889. Each wrong choice is a real detail from the wrong time.`,
      },
      {
        question: r`Grover Field was built in 1925 for the town's minor league baseball team, the Millers. Its wooden grandstand held four thousand fans. When the team moved to a larger city in 1958, the field sat empty for a decade. The high school bought it in 1969 and now uses it for football as well as baseball.

According to the passage, Grover Field sat empty for a decade after:`,
        options: [
          r`it was built for a minor league team.`,
          r`the high school decided to buy it.`,
          r`the Millers moved to a larger city.`,
          r`its wooden grandstand was torn down.`,
        ],
        correctAnswer: 2,
        explanation: r`The sentence with "empty" gives the answer: the field sat empty "when the team moved to a larger city in 1958." Being built for a minor league team is true but not asked, since it explains why the field exists, and the school bought it after the empty decade. The passage never says the grandstand was torn down.`,
      },
    ],
  },
  [r`'The passage mentions all of the following EXCEPT:' What is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Otters at the Rimrock Aquarium are fed five times a day, and their meals are puzzles. Keepers hide shrimp inside blocks of ice, tuck clams into hollow logs, and scatter fish across the pool so the otters must search for them. The keepers say the puzzles keep the animals active and curious.

A question reads: "The passage mentions all of the following ways the keepers feed the otters EXCEPT:" A student picks "clams tucked into hollow logs" because they clearly remember reading it. What went wrong?`,
        options: [
          r`They should have chosen the choice told earliest in the passage.`,
          r`They needed outside knowledge of what otters eat in the wild.`,
          r`They should have picked the choice that repeats the most words.`,
          r`They lost track of EXCEPT and picked a choice the passage states.`,
        ],
        correctAnswer: 3,
        explanation: r`Clams in hollow logs are stated in the passage, so that choice is a T, and on an EXCEPT question the answer is the single F. Picking a choice you clearly remember reading is the classic result of forgetting EXCEPT. Position in the passage, outside knowledge and word overlap play no part in the T and F method.`,
      },
      {
        question: r`Rangers at Copper Lake State Park keep a short list of rules for campers. Food must be stored in the steel lockers at each site, never in tents. Campfires are allowed only inside the stone rings, and quiet hours run from ten at night until seven in the morning. Dogs are welcome but must stay on a leash.

Which of the following is NOT one of the park's rules, according to the passage?`,
        options: [
          r`Campers may stay no more than seven nights.`,
          r`Food must be kept in the steel lockers.`,
          r`Campfires must stay inside the stone rings.`,
          r`Dogs in the park must stay on a leash.`,
        ],
        correctAnswer: 0,
        explanation: r`Marking each choice: food in lockers (T), campfires in stone rings (T), dogs on a leash (T). Nothing limits how many nights campers may stay; "seven" appears only in the quiet hours, so that choice is the lone F. The three stated rules are the wrong answers on a NOT question.`,
      },
    ],
  },
  [r`On an EXCEPT or NOT question, a choice's key word appears in the passage. Can that choice still be the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In 1911 the Halvorsen expedition set out to cross the northern ice sheet. Dogs hauled the team's wooden sledges, and the men slept in canvas tents. The team had planned to use two gasoline motor sledges as well, but both broke down before the team left the coast and were abandoned there. Each evening the men melted snow for drinking water.

The passage indicates that the team relied on all of the following during the crossing EXCEPT:`,
        options: [
          r`dogs that hauled the sledges.`,
          r`canvas tents for sleeping.`,
          r`two gasoline motor sledges.`,
          r`snow melted for drinking water.`,
        ],
        correctAnswer: 2,
        explanation: r`Dogs, tents and melted snow are each stated as part of the crossing, so each is a T. The motor sledges are mentioned, but both "broke down before the team left the coast," so the team never relied on them: that is the F. Spotting "motor sledges" in the passage and marking it T skips the rest of the sentence.`,
      },
      {
        question: r`Fort Barlow was once a busy army post. Today its stone barracks hold a history museum, and its old parade ground is a public park with a playground. The officers' houses along the north wall are rented out as apartments. Visitors sometimes ask to see the fort's cannons, but those were melted down for scrap during the First World War.

Which of the following does the passage NOT describe as something found at Fort Barlow today?`,
        options: [
          r`A history museum in the barracks`,
          r`The fort's original army cannons`,
          r`A playground on the parade ground`,
          r`Apartments in the officers' houses`,
        ],
        correctAnswer: 1,
        explanation: r`The museum, the playground and the apartments are all described as present "today," so each is a T. The cannons are mentioned, but they "were melted down for scrap," so they are the F. A reader who skims for the word "cannons" will wrongly mark that choice T.`,
      },
    ],
  },
  [r`A story is told in the past tense. What does a verb such as 'had learned' or 'had opened' signal about that event?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Mr. Okoro raked the leaves into a pile by the fence while the afternoon light faded. He had planted the oak the year his son was born, and now it dropped more leaves than he could keep up with. He waved to the neighbor across the street and carried the rake back into the garage.

Which part of the passage describes an event that took place before the story's main action?`,
        options: [
          r`"He had planted the oak the year his son was born"`,
          r`"raked the leaves into a pile by the fence"`,
          r`"He waved to the neighbor across the street"`,
          r`"carried the rake back into the garage"`,
        ],
        correctAnswer: 0,
        explanation: r`"Had planted" is a "had" verb, which places the planting before the story's main action, and "the year his son was born" confirms it was long ago. Raking, waving and carrying the rake are plain past verbs, so they are the main action of the story itself.`,
      },
      {
        question: r`The judges announced the winner of the bridge-building contest at noon. Kenji's bridge, made of four hundred craft sticks, held ninety pounds before it cracked. He had first seen the design in a library book about railway bridges two months before the contest, and he had spent the six weekends since then gluing it together.

Which of the following events happened first?`,
        options: [
          r`Kenji's bridge holds ninety pounds.`,
          r`The judges announce the winner.`,
          r`Kenji finds the design in a book.`,
          r`Kenji glues the craft sticks together.`,
        ],
        correctAnswer: 2,
        explanation: r`Two "had" verbs place both the book and the gluing before the contest, and "first seen ... two months before" with "the six weekends since then" puts the book first. The ninety-pound test and the announcement are the story's present, told first but happening last.`,
      },
    ],
  },
  [r`Besides 'had' verbs, which clues put events in order when a passage is not told in time order?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When Ama was six, her family moved from Accra to Toronto. She spoke no English yet, and at nine she was still the quietest student in her class. The year she turned fifteen, she won the city's spelling bee. Her older brother, who was twelve when they moved, now teaches English to families who have just arrived in Canada.

Which of the following happened second?`,
        options: [
          r`Ama wins the city spelling bee.`,
          r`Ama is the quietest in her class.`,
          r`The family moves to Toronto.`,
          r`Ama's brother teaches English.`,
        ],
        correctAnswer: 1,
        explanation: r`The ages set the order: the move at six, the quiet year at nine, the spelling bee at fifteen, and the brother's teaching "now." Being the quietest student at nine is therefore second. The move is first, the spelling bee third, and the brother's teaching is the present of the passage.`,
      },
      {
        question: r`The flood reached Main Street on a Tuesday in April. By then, most shop owners had already moved their goods upstairs, warned by a river gauge that the town had installed the summer before. Years earlier, after a smaller flood, the council had rejected a plan for a levee as too costly.

Which of the following events happened first?`,
        options: [
          r`The flood reaches Main Street.`,
          r`Shop owners move goods upstairs.`,
          r`The town installs a river gauge.`,
          r`The council rejects a levee plan.`,
        ],
        correctAnswer: 3,
        explanation: r`"Years earlier" places the council's rejection of the levee furthest back. The gauge came "the summer before" the flood, and "by then" shows the goods were moved just before the water reached Main Street, which is the story's present. Choosing the flood follows the order of telling.`,
      },
    ],
  },
  [r`On a 'Which event happened first?' question, why is the event in the passage's first sentence often the wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The crowd cheered as Dev crossed the finish line of his first marathon. Two years earlier he had not been able to run a mile without stopping. A coworker had talked him into joining a beginners' running club, and he had trained through a winter of icy mornings to get here.

Asked which event happened first, a student picks "Dev crosses the finish line" because the passage begins with it. What is wrong with this reasoning?`,
        options: [
          r`The finish line is not mentioned in the first sentence.`,
          r`The finish line is told first but is the latest event.`,
          r`The question asks for the last event, not the first.`,
          r`The first sentence describes an event that never happens.`,
        ],
        correctAnswer: 1,
        explanation: r`The story opens in its present, the finish line, and then looks back with "two years earlier" and "had" verbs, so the race is the last event, not the first. The finish line is in the first sentence and does happen, and the question really does ask for the first event. The earliest event is Dev being unable to run a mile.`,
      },
      {
        question: r`The new library opened its doors on a rainy Saturday in May. Building it had taken two years, and the town had raised the money with bake sales and a walkathon the summer before construction began. The idea itself had come from a fifth grader who wrote to the mayor after the old library flooded.

Which of the following events happened last?`,
        options: [
          r`The new library opens on a Saturday.`,
          r`A fifth grader writes to the mayor.`,
          r`The town raises money with a walkathon.`,
          r`The old library is damaged by a flood.`,
        ],
        correctAnswer: 0,
        explanation: r`The opening sentence is the story's present: the library opens after two years of building. The flood, the fifth grader's letter and the walkathon are all told later with "had" verbs, which place them before the opening. Reading the passage as if it ran in time order would make the flood the last event, when it was the first.`,
      },
    ],
  },
  [r`Which signal words introduce a cause, and which introduce an effect?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Weather records from the Ardell plains tell a linked story. In 2011 the summer winds shifted north; as a result, a drought set in. Because of the drought, many farm wells ran dry. The drought also led to the smallest wheat harvest in fifty years. Due to the drought, ranchers sold off much of their cattle.

In which part of the passage is the drought presented as an effect rather than a cause?`,
        options: [
          r`"Because of the drought, many farm wells ran dry"`,
          r`"The drought also led to the smallest wheat harvest"`,
          r`"the summer winds shifted north; as a result, a drought set in"`,
          r`"Due to the drought, ranchers sold off much of their cattle"`,
        ],
        correctAnswer: 2,
        explanation: r`"As a result" is followed by an effect, so in that sentence the drought is what the shifting winds caused. "Because of," "due to" and "led to" each mark the drought as the cause of dry wells, sold cattle or a smaller harvest.`,
      },
      {
        question: r`Monks at the hillside monastery of San Teo kept bees for six centuries. Since the hives supplied wax for the chapel's candles, the bees were treated almost as members of the household. Honey was a side benefit; it was sold at the gate, and therefore the monastery could pay for repairs to its roof.

According to the passage, the monastery could pay for roof repairs because:`,
        options: [
          r`the bees were treated as part of the household.`,
          r`the chapel needed candles made of beeswax.`,
          r`the monks had kept bees for six centuries.`,
          r`honey from the hives was sold at the gate.`,
        ],
        correctAnswer: 3,
        explanation: r`"Therefore" introduces the effect, the roof repairs, and what stands before it is the cause: honey was sold at the gate. The candles follow "Since" and explain why the bees were treated as household members, a different cause-and-effect pair. Six centuries of beekeeping is background, not the stated reason.`,
      },
    ],
  },
  [r`A passage describes a chain in which each effect becomes the next cause. The stem asks why one event in the middle happened. Which link do you pick?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the spring of 1932, a late frost killed the blossoms in the Ferris Valley apple orchards. With almost no fruit to pick, the orchards hired no seasonal workers that fall. The boarding houses in town, which depended on those workers, sat half empty, and two of them closed for good the next year.

According to the passage, the boarding houses sat half empty most directly because:`,
        options: [
          r`the orchards hired no seasonal workers.`,
          r`a late frost killed the apple blossoms.`,
          r`two of the boarding houses had closed.`,
          r`the town lost interest in apple picking.`,
        ],
        correctAnswer: 0,
        explanation: r`The chain runs frost → no fruit → no seasonal workers → empty boarding houses → closings. The link just before the empty rooms is that no seasonal workers were hired. The frost is further back, the closings came the next year as a result, and nothing is said about the town losing interest.`,
      },
      {
        question: r`A fungus wiped out most of the beech trees on Harrow Island in the 1980s. Beechnuts had been the main winter food of the island's mice, and the mouse population crashed. Hawks that hunted the mice left for the mainland, and with fewer hawks overhead, songbirds that had once avoided the island returned to nest there.

According to the passage, the crash in the mouse population led most directly to:`,
        options: [
          r`the loss of beechnuts as winter food.`,
          r`hawks leaving the island for the mainland.`,
          r`the return of songbirds to the island.`,
          r`the spread of a fungus among the beeches.`,
        ],
        correctAnswer: 1,
        explanation: r`The chain runs fungus → fewer beechnuts → mouse crash → hawks leave → songbirds return. The link just after the mouse crash is the hawks leaving. The beechnuts and the fungus come before the crash, so they are causes, and the songbirds' return is one step further on.`,
      },
    ],
  },
  [r`On a cause question, what is a 'reversed' choice, and what is a 'wrong cause'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After the Mendel Bakery began posting photos of its bread online, orders doubled within a month. To keep up, the owner hired three new bakers and stayed open an hour later each night. That same month, the street outside the bakery was repaved.

A question asks why orders doubled. One choice says "because the owner had hired three new bakers." How should that choice be classified?`,
        options: [
          r`Correct: the hiring is what made the orders double.`,
          r`A wrong cause: the passage never mentions the hiring.`,
          r`A wrong cause: the repaving explains the extra orders.`,
          r`Reversed: the hiring was a result of the extra orders.`,
        ],
        correctAnswer: 3,
        explanation: r`The owner hired the bakers "to keep up" with orders, so the hiring is an effect of the doubled orders, and offering it as the cause reverses the direction. The hiring is mentioned, so it is not unmentioned, and the repaving is the passage's wrong-cause bait, not an explanation it gives. The stated cause is the photos posted online.`,
      },
      {
        question: r`The Wexley marsh lost most of its frogs between 1995 and 2005. A pesticide sprayed on nearby cornfields washed into the marsh each spring, and tests showed it kept tadpoles from developing. During the same decade, a highway was widened along the marsh's eastern edge, and several new houses were built to the north.

A question asks why the marsh lost its frogs. Which choice would be a wrong cause, an event the passage mentions but never links to the frogs?`,
        options: [
          r`pesticide washing in from the cornfields`,
          r`tadpoles failing to develop in the marsh`,
          r`the widening of the highway beside it`,
          r`the spraying of the cornfields each spring`,
        ],
        correctAnswer: 2,
        explanation: r`The highway was widened "during the same decade," but the passage never connects it to the frogs, which makes it a wrong cause. The spring spraying, the pesticide washing in and its effect on tadpoles form the chain the passage does link to the loss. Happening at the same time is not the same as being named as a cause.`,
      },
    ],
  },
  [r`A passage gives two explanations for an event, and the stem asks for the cause 'according to' one person. Which explanation is the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Tour guides in Varno tell visitors that the town's clock tower leans because its builders tilted it on purpose toward the harbor. Historian Ada Lindqvist has a less romantic explanation. Records show, she says, that the builders skimped on the foundation, and the soft clay beneath it has been sinking unevenly for two hundred years.

According to the tour guides, the clock tower leans because:`,
        options: [
          r`the soft clay beneath it sank unevenly.`,
          r`it was tilted toward the harbor on purpose.`,
          r`its builders skimped on its foundation.`,
          r`a storm from the harbor knocked it askew.`,
        ],
        correctAnswer: 1,
        explanation: r`The stem asks for the tour guides' view, which is that the builders tilted the tower on purpose. The sinking clay and the skimped foundation are Lindqvist's explanation, so they answer a different question. No storm is mentioned.`,
      },
      {
        question: r`Most textbooks say that the island's giant tortoises grew large because they had no predators there. Ecologist Ruth Okafor thinks the textbooks have the order backward. In her view, the tortoises' ancestors were already large when they floated to the island, since only big animals could survive weeks at sea with no food or water.

According to Okafor, the tortoises are large because:`,
        options: [
          r`no predators on the island ever hunted them.`,
          r`they grew larger after reaching the island.`,
          r`they found plenty of food on the island.`,
          r`only large ancestors survived the sea trip.`,
        ],
        correctAnswer: 3,
        explanation: r`Okafor's view is that the ancestors were already large on arrival, because only big animals could survive weeks at sea. "No predators" is the textbook explanation she rejects, and growing larger after arrival restates that same view. Plentiful food on the island is never mentioned.`,
      },
    ],
  },
  [r`Which signal words mark a difference between two things, and which mark a similarity?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Arlen and Bray sit at opposite ends of Lake Corra, and visitors often compare them. Unlike Arlen, Bray grew up around a river mouth rather than a harbor. Arlen is the county seat, whereas Bray is known for its mills. Like Arlen, Bray is built on steep hills above the water. Arlen is large; Bray, by contrast, feels like a village.

Which part of the passage presents the two towns as similar?`,
        options: [
          r`"Unlike Arlen, Bray grew up around a river mouth"`,
          r`"Arlen is the county seat, whereas Bray is known for its mills"`,
          r`"Like Arlen, Bray is built on steep hills above the water"`,
          r`"Arlen is large; Bray, by contrast, feels like a village"`,
        ],
        correctAnswer: 2,
        explanation: r`"Like" signals a similarity: both towns are built on steep hills. "Unlike," "whereas" and "by contrast" each signal a difference, so those parts present the towns as different.`,
      },
      {
        question: r`The two oldest bridges in Calder were designed by different engineers. The North Bridge rests on three stone arches, while the Mill Bridge hangs from steel cables. The Mill Bridge was also built by convict labor, as the North Bridge had been. Each was paid for by a tax on the town's breweries.

Which word in the passage signals a difference between the two bridges?`,
        options: [
          r`"while," in the second sentence`,
          r`"also," in the third sentence`,
          r`"Each," in the fourth sentence`,
          r`"oldest," in the first sentence`,
        ],
        correctAnswer: 0,
        explanation: r`"While" sets the North Bridge's stone arches against the Mill Bridge's steel cables, a difference. "Also" and "Each" mark things true of both bridges, the convict labor and the brewery tax. "Oldest" describes both bridges together and contrasts nothing.`,
      },
    ],
  },
  [r`'One difference between X and Y is...' or 'X and Y are alike in that both...' What is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two neighbors on Fell Street grow tomatoes. Mrs. Ochoa starts hers from seed indoors in March and waters them by hand every morning. Mr. Lund buys young plants in May and runs a drip hose along his rows. Each of them, though, pinches off the lower leaves to keep the plants healthy.

According to the passage, one difference between the neighbors is that Mrs. Ochoa:`,
        options: [
          r`grows her tomatoes from seed.`,
          r`pinches off the lower leaves.`,
          r`waters her rows with a drip hose.`,
          r`buys her young plants in May.`,
        ],
        correctAnswer: 0,
        explanation: r`In the columns, Mrs. Ochoa starts from seed and waters by hand, while Mr. Lund buys plants and uses a drip hose, so growing from seed is her own trait. Pinching off the lower leaves is true of both ("Each of them"), so it cannot be a difference. The drip hose and the May plants are Mr. Lund's traits.`,
      },
      {
        question: r`Lowland and mountain gorillas are close relatives. Lowland gorillas live in warm rainforests and eat a great deal of fruit. Mountain gorillas live higher up, where fruit is scarce, and eat mainly leaves and stems; their thicker fur keeps them warm in the cold. Both live in family groups led by a single adult male.

A student sorts the passage into two columns, lowland and mountain. Which row is filled in correctly?`,
        options: [
          r`Diet: lowland mostly leaves; mountain much fruit`,
          r`Home: lowland high and cold; mountain warm forest`,
          r`Fur: lowland the thicker coat; mountain the thinner`,
          r`Groups: lowland and mountain both led by one male`,
        ],
        correctAnswer: 3,
        explanation: r`The last sentence uses "Both" for family groups led by one adult male, so that row matches on both sides. The diet, home and fur rows each swap the two columns: mountain gorillas eat mainly leaves, live higher and colder, and have the thicker fur.`,
      },
    ],
  },
  [r`On a difference question, what is a 'swap' choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the 1920s two composers ruled the dance halls of Vienna. Karl Feder wrote slow waltzes for full orchestra and refused to let his music be recorded. Anton Pell wrote quick polkas for small bands and sold the rights to his songs to any record company that asked.

On a question about one difference between the composers, a choice reads "Feder wrote quick polkas, while Pell wrote slow waltzes." What is wrong with it?`,
        options: [
          r`It names a similarity on a question about a difference.`,
          r`It gives each composer the other composer's style of music.`,
          r`It mentions music that the passage never describes at all.`,
          r`It is true of Feder but says nothing at all about Pell.`,
        ],
        correctAnswer: 1,
        explanation: r`Feder wrote slow waltzes and Pell quick polkas, so the choice swaps the two composers' traits. It does not name a shared trait, the waltzes and polkas are both in the passage, and it is not true of Feder, since he wrote waltzes.`,
      },
      {
        question: r`In the 1950s the town of Milbrook had two radio stations. KMB broadcast farm prices at dawn and went off the air at sunset. KRV stayed on until midnight and was known for its live jazz from the Starlight Hotel. Unlike KRV, KMB was owned by a farmers' cooperative rather than by a single family.

According to the passage, one difference between the stations is that KMB:`,
        options: [
          r`stayed on the air until midnight.`,
          r`played live jazz from a hotel.`,
          r`was owned by a farmers' cooperative.`,
          r`broadcast both farm prices and jazz.`,
        ],
        correctAnswer: 2,
        explanation: r`"Unlike" sets KMB's ownership by a farmers' cooperative against KRV's family ownership, so that trait belongs to KMB alone. Staying on until midnight and playing live jazz are KRV's traits swapped onto KMB. Nothing says KMB played jazz, so the blended choice also hands it the other station's trait.`,
      },
    ],
  },
  [r`On a detail question, why should you distrust a choice that copies the passage's exact words?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each autumn the Trell River salmon run draws bears down from the hills. A bear may catch forty fish a day but eat only the fattiest parts, leaving the rest on the bank. Those scraps feed eagles and foxes, and as they rot, they carry nitrogen from the ocean into the soil, where it fertilizes the trees along the river.

The passage states that the leftover salmon help the riverside trees by:`,
        options: [
          r`bringing bears down from the hills to fish.`,
          r`carrying nitrogen from the soil to the ocean.`,
          r`feeding the eagles and foxes on the bank.`,
          r`enriching the ground with nutrients from the sea.`,
        ],
        correctAnswer: 3,
        explanation: r`As the scraps rot, they bring ocean nitrogen into the soil, which the right choice restates as enriching the ground with nutrients from the sea. The nitrogen choice reuses the passage's exact words but runs the direction backward. The bears and the eagles and foxes are in the passage but do not explain how the trees benefit.`,
      },
      {
        question: r`Mei Lin's grandfather never learned to read, but he could recite hundreds of poems. He had memorized them as a boy, listening to his own grandfather chant them in the evenings. When Mei Lin began school, he asked her to read to him from her books, and he corrected her when she stumbled over poems he knew.

Which choice reuses the passage's words to say something the passage does NOT say about the grandfather?`,
        options: [
          r`He learned to read so that he could recite poems.`,
          r`He knew many poems by heart without reading them.`,
          r`He heard poems chanted by his grandfather as a boy.`,
          r`He listened while his granddaughter read to him.`,
        ],
        correctAnswer: 0,
        explanation: r`The passage says he "never learned to read," so the choice built from "learned," "read" and "recite" contradicts it while looking familiar. The other three restate the passage in new words: he knew hundreds of poems by heart, heard his grandfather chant them, and had Mei Lin read to him.`,
      },
    ],
  },
  [r`When you check a paraphrase choice piece by piece, which pieces must match the passage?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At the Linwood animal shelter, volunteers walk the dogs twice a day, and a staff veterinarian examines every new arrival. The shelter's director, Opal Grant, decides which animals are ready for adoption. Last year she placed 340 dogs and cats in new homes, the most in the shelter's history.

The passage states that the decision about which animals can be adopted is made by:`,
        options: [
          r`the volunteers who walk the dogs.`,
          r`the shelter's staff veterinarian.`,
          r`the person who directs the shelter.`,
          r`the families who adopt the animals.`,
        ],
        correctAnswer: 2,
        explanation: r`"The shelter's director, Opal Grant, decides which animals are ready for adoption" becomes the person who directs the shelter. The volunteers and the veterinarian are real people in the passage doing other jobs, so those choices fail the "who" check. Adopting families are never said to decide anything.`,
      },
      {
        question: r`Sandpipers on the Merrow mudflats feed mostly at low tide, probing the mud for worms with their long bills. When the tide comes in, they often gather on a sandbar to rest, though some fly inland to flooded fields. In late summer, most of them leave for South America.

According to the passage, when the tide comes in, the sandpipers:`,
        options: [
          r`always fly inland to the flooded fields.`,
          r`frequently gather on a sandbar to rest.`,
          r`probe the mud of the sandbar for worms.`,
          r`set off together for South America.`,
        ],
        correctAnswer: 1,
        explanation: r`"They often gather on a sandbar to rest" is restated as frequently gather on a sandbar to rest, matching who, what and how often. The inland choice turns "some" into "always," the worm choice moves low-tide feeding to high tide, and leaving for South America happens in late summer, not with each tide.`,
      },
    ],
  },
}
