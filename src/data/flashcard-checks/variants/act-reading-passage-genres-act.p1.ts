import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-passage-genres-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Every passage is original.
 * Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`In a literary narrative, characters rarely name their feelings. What counts as evidence for what a person feels or wants?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Every evening that week, Dev found a reason to walk past the community garden: a library book to return, a stamp he suddenly needed. Each time he slowed beside the empty plot near the fence, the one with the "Available" sign, and read the sign as if it might have changed. On Friday he went in and asked the woman at the shed how much a season cost.

Dev's actions suggest that what he wants most is to:`,
        options: [
          r`claim the empty garden plot for himself`,
          r`return his overdue library book on time`,
          r`make friends with the woman at the shed`,
          r`find a shorter route to the post office`,
        ],
        correctAnswer: 0,
        explanation: r`Dev never says what he wants, but his actions do: he invents errands to pass the garden, slows at the empty plot, rereads its sign, and finally asks what a season costs. The library book and the stamp are his excuses, not his goal, and the book is never said to be overdue. He asks the woman a price, not for friendship, and no shorter route is mentioned.`,
      },
      {
        question: r`Grandma Bea had not driven in two years, but she still kept the car keys on the hook by the door. When Marcus offered to sell the car for her, she said, "Fine, fine, whatever you think." Then she added, "The tires are new, you know. Hardly a mile on them. Someone could drive it all the way to the coast."

Bea's words to Marcus most strongly suggest that she:`,
        options: [
          r`is eager to be rid of the old car.`,
          r`wants Marcus to buy new tires for it.`,
          r`plans to drive to the coast next week.`,
          r`is reluctant to part with the car.`,
        ],
        correctAnswer: 3,
        explanation: r`Her first words agree, but what she says next keeps praising the car and imagining it on a long drive, and she still keeps the keys on their hook: her speech and habits show reluctance. Eagerness takes "Fine, fine" at face value and ignores the rest. The tires are already new, and the trip to the coast is something "someone" could do, not a plan of hers.`,
      },
    ],
  },
  [r`A character says he is done with the family orchard, then is out before sunrise wrapping the young trees against frost. What does the gap tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"It's only a practice race," Theo told his mother after he finished fifth. "Nobody even keeps the times." That night she found him in the backyard with the kitchen timer, running the length of the fence again and again until the porch light came on, and the next morning his shoes were by the door an hour before the bus.

Which detail most clearly shows that Theo cares about the result more than he says?`,
        options: [
          r`He finished the practice race in fifth place.`,
          r`He runs the fence line with a timer at night.`,
          r`He says that nobody keeps the times at all.`,
          r`His mother speaks with him after the race.`,
        ],
        correctAnswer: 1,
        explanation: r`Theo's words shrug the race off, but timing himself along the fence until dark is an action that contradicts them, and the gap reveals how much he cares. His fifth-place finish is the event, not his reaction to it. "Nobody keeps the times" is the claim the action undercuts, and his mother's conversation shows nothing about his feelings.`,
      },
      {
        question: r`"Of course I'll help you paint," Odette said, and she smiled at her brother as she said it. She arrived two hours late, spent twenty minutes choosing a brush, and painted one narrow strip beside the window, very slowly. When he said the job was almost done, she was already pulling on her coat.

Taken together, Odette's words and actions most strongly suggest that she:`,
        options: [
          r`is skilled at painting and likes to work slowly`,
          r`is angry at her brother for his choice of color`,
          r`agreed to help but did not truly want to`,
          r`wanted to paint the whole room by herself`,
        ],
        correctAnswer: 2,
        explanation: r`Her words promise help, but arriving late, stalling over a brush, painting one strip and leaving early show she did not want to do it. Here the gap runs the other way from a hidden kindness: warm speech, reluctant action. Nothing shows skill, anger about a color is a feeling with no evidence, and wanting the whole room is contradicted by how little she paints.`,
      },
    ],
  },
  [r`An inference question on a story offers a plan for the future, a feeling nobody showed, and another character's feeling. What do these wrong choices have in common?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Halfway through dinner, Aunt Rosa set down her fork and asked Leo about his new job. He answered in a few short words and looked at his plate. His sister kicked him under the table. Rosa nodded, took a long sip of water, and began talking about the weather in Lisbon, where she had lived for a year.

Each choice is a possible inference about the scene. Which one goes further than the passage allows?`,
        options: [
          r`Leo is reluctant to talk about his job.`,
          r`Rosa notices Leo's discomfort and changes topic.`,
          r`Leo plans to quit the job within the month.`,
          r`Rosa once lived in Lisbon for a year.`,
        ],
        correctAnswer: 2,
        explanation: r`Quitting within the month is a plan for the future, and the scene never looks ahead, so that inference goes too far. Leo's short answer and lowered eyes support his reluctance. Rosa's nod and sudden turn to the weather support her noticing and changing the subject. Lisbon is stated outright.`,
      },
      {
        question: r`When the bakery's oven failed on the morning of the fair, June paced and phoned three repair shops, her voice rising with each call. Her partner, Sam, pulled flour sacks onto the counter, lit the old wood stove in the back, and began shaping loaves in batches of four, humming. By noon the shelves were half full.

Which statement about Sam is best supported by the passage?`,
        options: [
          r`He responds to the problem calmly and practically.`,
          r`He grows more upset with each phone call he makes.`,
          r`He plans to buy a new oven once the fair is over.`,
          r`He resents June for failing to fix the oven.`,
        ],
        correctAnswer: 0,
        explanation: r`Sam's actions (lighting the old stove, shaping loaves, humming) show a calm, practical response. Growing more upset with each call is June's reaction, given to the wrong character. A new oven after the fair is a future plan the scene never mentions, and resentment is a feeling Sam never shows.`,
      },
    ],
  },
  [r`A story told as 'I' includes signals such as 'years later' or 'I think now'. What kind of narrator is this, and what does it mean for the questions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When I was twelve, my father made me practice the trumpet in the garage, where the neighbors could hear every cracked note. I was sure he did it to shame me. Years later, cleaning out that garage, I found the old egg cartons he had glued to the walls for soundproofing one summer, the summer I complained most.

Which phrase from the passage most clearly marks the move to the narrator's adult understanding?`,
        options: [
          r`"When I was twelve, my father"`,
          r`"where the neighbors could hear"`,
          r`"I was sure he did it to shame me"`,
          r`"Years later, cleaning out that garage"`,
        ],
        correctAnswer: 3,
        explanation: r`"Years later" is the looking-back signal: from there the adult discovers the soundproofing and sees that the father was trying to spare the child, not shame them. "When I was twelve" and "where the neighbors could hear" set up the child's time and place. "I was sure he did it to shame me" is the twelve-year-old's view, the "then" attitude the adult later revises.`,
      },
      {
        question: r`In seventh grade I was sure Mr. Hollis graded harder than any teacher alive. He wrote "Say more" in the margin of every essay, and I took it as an insult. I teach high school English now. I write "Say more" so often that my students have started drawing it on the board before I arrive, and I have never once meant it as an insult.

The narrator, as an adult, most likely views Mr. Hollis's comment "Say more" as:`,
        options: [
          r`an insult meant to discourage a weak writer`,
          r`a useful push to develop ideas more fully`,
          r`a habit that students now mock unkindly`,
          r`a sign that the teacher had not read closely`,
        ],
        correctAnswer: 1,
        explanation: r`The narrator now writes "Say more" constantly and never as an insult, so the adult sees it as a useful push. Taking it as an insult was the seventh grader's "then" attitude, which the question does not ask about. The students' drawing on the board is affectionate teasing, not unkind mockery, and nothing suggests Mr. Hollis read carelessly.`,
      },
    ],
  },
  [r`'Over the course of the passage, the narrator's attitude shifts from...' What three things do you find, and how do you catch a reversed shift?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For most of high school I thought my brother's chess club was a waste of good afternoons. I said so at dinner, often and loudly. Then, the spring he was sick, I sat with him through a hospital week, and he taught me the openings on a magnetic board. Now I play him every Sunday, and I lose with real pleasure.

Which words from the passage mark the turning point in the narrator's attitude toward chess?`,
        options: [
          r`"Then, the spring he was sick, I sat with him"`,
          r`"I thought my brother's chess club was a waste"`,
          r`"I said so at dinner, often and loudly"`,
          r`"Now I play him every Sunday, and I lose"`,
        ],
        correctAnswer: 0,
        explanation: r`"Then" opens the hospital week, the event that changes the narrator's mind, so it is the turn. "A waste" and the loud dinner complaints are the before, and the Sunday games are the after. Finding all three is what makes a shift question safe to answer.`,
      },
      {
        question: r`At ten I thought my cousin Ray could do anything: he rebuilt bicycles, he knew the names of the stars, he had been to Chicago. I followed him everywhere that summer. The next summer I watched him sell a neighbor a bike built from stolen parts, and lie about it with an easy smile. I stopped following him after that.

Over the course of the passage, the narrator's view of Ray shifts from:`,
        options: [
          r`distrust to admiration.`,
          r`envy to admiration.`,
          r`admiration to distrust.`,
          r`admiration to pity.`,
        ],
        correctAnswer: 2,
        explanation: r`Before: Ray "could do anything," which is admiration. Turn: the stolen parts and the easy lie. After: the narrator stops following him, which is distrust. Distrust to admiration is the right pair reversed, envy fails at the first word, and pity is a feeling the ending never shows.`,
      },
    ],
  },
  [r`A tone question offers two-word pairs such as 'wry and fond' or 'playful and carefree'. How do you judge a pair?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The diner on Route 9 closed last spring after fifty-one years. I ate there most Fridays of my childhood, in the corner booth with the cracked red seat. The owner, Mrs. Pell, knew every order by heart and never once wrote one down. I drove past the empty lot last week. I would give a great deal for one more slice of her lemon pie.

The tone of the passage is best described as:`,
        options: [
          r`wistful and angry.`,
          r`wistful and fond.`,
          r`cheerful and fond.`,
          r`detached and formal.`,
        ],
        correctAnswer: 1,
        explanation: r`Driving past the empty lot and wishing for "one more slice" is wistful, and the remembered booth and Mrs. Pell's memory for orders are fond. Wistful and angry fails on its second word, since nobody is blamed for the closing. Cheerful and fond fails on its first, because the passage mourns a loss. Detached and formal fits neither half of this personal voice.`,
      },
      {
        question: r`Dr. Amos Lund claims that his new memory game can raise a child's test scores in a month. His study included eleven children, all from one school, and no group that skipped the game. Lund is a careful scientist, and the game may well help. But eleven children and no comparison group cannot yet tell us so.

The author's tone toward Lund's claim is best described as:`,
        options: [
          r`admiring and convinced.`,
          r`doubtful and mocking.`,
          r`respectful and convinced.`,
          r`doubtful but respectful.`,
        ],
        correctAnswer: 3,
        explanation: r`The author doubts the claim ("cannot yet tell us so") but calls Lund "a careful scientist" and grants the game "may well help," so both words of doubtful but respectful fit. Doubtful and mocking fails on its second word, since nothing ridicules Lund. Respectful and convinced fails on its second word, and admiring and convinced fails on both.`,
      },
    ],
  },
  [r`What is the usual shape of an ACT social science passage, and what do you note for each sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Economists long believed that raising tolls on a crowded bridge simply shifts drivers to other routes. Urban researcher Lina Choi argues that many drivers instead change the time they travel. In her study of one bridge, rush-hour traffic fell 15 percent after a toll increase, while traffic on nearby routes rose only 2 percent. Critics reply that one bridge is a small sample.

Which choice best describes the order in which the passage presents its ideas?`,
        options: [
          r`a claim, then an older view, then a critic's reply`,
          r`evidence, then a claim, then an older view`,
          r`an older view, a claim, evidence, then a critic's reply`,
          r`an older view, evidence, then the author's own story`,
        ],
        correctAnswer: 2,
        explanation: r`Giving each sentence its job: the economists' belief is the older view, Choi's argument is the claim, the 15 and 2 percent figures are the evidence, and "Critics reply" is the reply. The other orders either shuffle these jobs or invent a personal story, and the passage has no "I" in it.`,
      },
      {
        question: r`Many teachers assume that students who doodle in class are not paying attention. Psychologist Arjun Rao found the reverse in a lab test: people who doodled while listening to a phone message recalled 29 percent more of it than people who sat still. A colleague, Maya Ortiz, suspects the effect depends on the message being dull. Rao thinks it holds more widely.

In the passage, the idea that doodling helps only when the material is dull is presented as the view of:`,
        options: [
          r`Maya Ortiz, a colleague with doubts`,
          r`Arjun Rao, who ran the lab test`,
          r`the teachers described at the start`,
          r`the people who took part in the test`,
        ],
        correctAnswer: 0,
        explanation: r`Ortiz "suspects the effect depends on the message being dull," so the limited view is hers. Rao "thinks it holds more widely," the opposite position. The teachers hold the older view that doodlers are not paying attention, and the test subjects give no opinion at all.`,
      },
    ],
  },
  [r`A researcher 'grants' or 'admits' a point, and the next sentence begins with 'But' or 'Still'. Has the researcher changed their mind?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Archaeologist Neema Sato argues that the stone circles on Kell Island were built as calendars, since three stones in each line up with the summer sunrise. She concedes that other alignments might be chance, given how many stones there are. Still, she notes, the sunrise line appears at every one of the island's six circles.

In the passage, the word "Still" signals that Sato is:`,
        options: [
          r`giving up her claim about the island's circles`,
          r`adding a new limitation to her own evidence`,
          r`agreeing that all the alignments are chance`,
          r`returning to her claim after a concession`,
        ],
        correctAnswer: 3,
        explanation: r`"Concedes" gives ground (some alignments may be chance), and "Still" takes it back by pointing to the sunrise line at all six circles. That is a return to her claim, not a change of mind. Giving up the claim and calling every alignment chance both misread the concession, and the sentence after "Still" strengthens her evidence rather than limiting it.`,
      },
      {
        question: r`Wildlife biologist Carl Imoto argues that wolves returning to a valley helped its streamside willows recover, because deer and elk stopped lingering by the water, where wolves could trap them. Willow cover along the streams doubled in the twelve years after the wolves arrived.

Which sentence, if added at the end, would be a concession that leaves Imoto's claim standing?`,
        options: [
          r`Imoto now thinks the wolves played no part at all.`,
          r`Imoto grants that a wetter decade also helped.`,
          r`Imoto adds that the willow cover doubled again.`,
          r`Imoto argues the elk had nothing to do with it.`,
        ],
        correctAnswer: 1,
        explanation: r`Granting that a wetter decade also helped gives some ground to another cause while leaving the wolves' role in place, which is what a concession does. Saying the wolves played no part is a change of mind, not a concession. More willow growth is new evidence for the claim, and dismissing the elk would contradict the reason Imoto gives.`,
      },
    ],
  },
  [r`'The researcher would most likely agree with which statement?' How do you pick the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Linguist Hana Brook studied 200 children raised speaking two languages. By age eight, they switched between tasks slightly faster than children who spoke one language. Brook notes that the gap was small and that the bilingual children's families also read to them more often, which may explain part of it.

Which statement claims more than Brook herself does?`,
        options: [
          r`The bilingual children switched tasks a bit faster.`,
          r`Speaking two languages makes children far smarter.`,
          r`Reading at home may explain some of the gap.`,
          r`The gap Brook found between the groups was small.`,
        ],
        correctAnswer: 1,
        explanation: r`Brook reports a small gap in task switching and warns that reading at home may explain part of it, so "far smarter" is much stronger than her words and turns a narrow skill into general intelligence. The other three statements stay within what she says: a slightly faster switch, a small gap, and reading as a possible partial cause.`,
      },
      {
        question: r`Marine ecologist Tavi Mora studied a bay where fishing was banned in 2010. By 2020, the bay held three times as many large snapper as nearby open waters. Local fishers argue that the ban has hurt their income. Mora agrees that the first years were hard, but she found that catches just outside the bay have risen since 2016, as fish spill over the boundary.

Mora would most likely agree that the fishing ban:`,
        options: [
          r`has harmed local fishers more than it has helped`,
          r`should be extended to every bay along the coast`,
          r`has begun to benefit fishing just outside the bay`,
          r`had no effect on the number of large snapper`,
        ],
        correctAnswer: 2,
        explanation: r`Mora's own finding is that catches just outside the bay have risen since 2016, so the ban has begun to help nearby fishing. More harm than help is the fishers' view, which she answers. Extending the ban to every bay goes far beyond anything she says, and "no effect" is contradicted by the threefold snapper count.`,
      },
    ],
  },
  [r`What are the five stages of a natural science research passage, with a signal word or two for each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Honeybees that forage on city flowers often seem healthier than country bees. Entomologist Ruth Alvarez proposed that city gardens offer a greater variety of pollen. To test this, she compared hives fed pollen from one plant with hives fed pollen from ten. The ten-plant hives raised 20 percent more young bees. Alvarez notes that her hives were kept indoors.

The sentence beginning "To test this" belongs to which stage of the research?`,
        options: [
          r`method, how the idea was put to the test`,
          r`hypothesis, the idea the study proposes`,
          r`result, what the comparison found`,
          r`limitation, why the finding may not hold`,
        ],
        correctAnswer: 0,
        explanation: r`"To test" and "compared" are method signals: the sentence describes how Alvarez checked her idea. The hypothesis is the "proposed" sentence about pollen variety. The result is the 20 percent figure, and the limitation is the note that the hives were kept indoors.`,
      },
      {
        question: r`Some sea stars regrow a lost arm within months, while others never do. Biologist Omar Haidari suspected that the difference depends on water temperature. He kept injured sea stars of one species in cold tanks and in warm tanks. In the warm tanks, new arms appeared in half the time. Haidari cautions that he tested only young animals.

In the passage, the sentence containing the word "suspected" presents the study's:`,
        options: [
          r`question, the puzzle that starts the study`,
          r`method, the way the idea was tested`,
          r`limitation, a reason to be cautious`,
          r`hypothesis, the idea to be tested`,
        ],
        correctAnswer: 3,
        explanation: r`"Suspected" is a hypothesis signal: Haidari's idea that water temperature explains the difference. The puzzle is the opening contrast between sea stars that regrow arms and those that do not. The cold and warm tanks are the method, and "cautions" marks the limitation about young animals.`,
      },
    ],
  },
  [r`A researcher raises two groups the same way in every respect but one (same eggs, food and temperature; different day length). Why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Food scientist Ada Okoye wondered whether music affects how sweet people find a dessert. She served the same chocolate cake, from the same batch and at the same temperature, to two groups of 50 diners in the same room. One group ate while high-pitched piano music played; the other ate while low-pitched cello music played. The piano group rated the cake 18 percent sweeter.

Which factor was allowed to differ between Okoye's two groups?`,
        options: [
          r`the batch the cake was baked in`,
          r`the room where the diners sat`,
          r`the temperature of the cake`,
          r`the pitch of the music playing`,
        ],
        correctAnswer: 3,
        explanation: r`Okoye kept the cake, its batch, its temperature and the room the same, so the pitch of the music was the one difference. That is why the 18 percent gap can be traced to the music. The batch, the room and the temperature were all held constant, so none of them can explain the result.`,
      },
      {
        question: r`A gardening club wanted to know whether coffee grounds help roses bloom. Members spread grounds around the roses in the sunny front garden and left the roses in the shaded back garden without them. By July, the front roses had twice as many blooms as the back roses.

Why can the club not conclude from this that the coffee grounds caused the extra blooms?`,
        options: [
          r`The club did not count the blooms until July.`,
          r`The two gardens also differed in their sunlight.`,
          r`Coffee grounds are known to harm many plants.`,
          r`The back roses had more blooms than the front.`,
        ],
        correctAnswer: 1,
        explanation: r`The groups differed in two ways, coffee grounds and sunlight, so the extra blooms could come from either. A fair test would change only the grounds. Counting in July is not a flaw in itself, harm to plants is outside knowledge the passage never gives, and the back roses had fewer blooms, not more.`,
      },
    ],
  },
  [r`A natural science passage introduces a new term such as 'torpor'. Where do you find what it means?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When ocean water drops below about 10°C, sea turtles can become cold-stunned: too chilled to swim, they float helplessly at the surface. Each winter, volunteers walk the beaches after storms, collecting stranded turtles. Researcher Pia Lowell found that most stunned turtles recover if they are warmed slowly, a few degrees a day.

As it is used in the passage, "cold-stunned" describes a turtle that:`,
        options: [
          r`has been warmed slowly back to health`,
          r`is stranded on a beach after a storm`,
          r`is too chilled to swim and so floats`,
          r`was stunned by a blow in rough seas`,
        ],
        correctAnswer: 2,
        explanation: r`The definition follows the colon where the term first appears: "too chilled to swim, they float helplessly at the surface." Slow warming is the treatment Lowell studied, and stranding on a beach is what can happen afterward. A blow in rough seas borrows the everyday meaning of "stunned" instead of the passage's definition.`,
      },
      {
        question: r`Some lizards can drop their tails when grabbed, a defense called autotomy: the tail breaks off at a weak point, keeps twitching, and draws the predator's eye while the lizard escapes. Biologist Sam Ferro found that lizards that had recently lost a tail ran more slowly for weeks, until a shorter new tail grew back.

Based on the passage's definition, which of the following would be an example of autotomy?`,
        options: [
          r`a crab dropping a seized claw to get away`,
          r`a snake shedding its old skin as it grows`,
          r`a lizard running slowly after an injury`,
          r`a lizard growing back a shorter new tail`,
        ],
        correctAnswer: 0,
        explanation: r`The passage defines autotomy as dropping a body part when grabbed so the animal can escape, and a crab letting go of a seized claw fits that definition. A snake's skin is shed for growth, not in defense. Slow running and regrowing a tail are results Ferro found after autotomy, not the defense itself.`,
      },
    ],
  },
  [r`'Which finding most directly supports the hypothesis?' The choices include the starting puzzle, a background fact, a limitation and a test result. What is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Why do some mushrooms glow in the dark? Mycologist Rosa Nkemelu proposed that the glow attracts insects that spread the spores. She placed glowing and non-glowing fake mushrooms in a forest at night. The glowing ones drew five times as many insects. She cautions that fake mushrooms lack the scent of real ones.

Which statement from the passage identifies a limitation of Nkemelu's study?`,
        options: [
          r`Glowing fakes drew five times as many insects.`,
          r`The fake mushrooms lacked a real mushroom's scent.`,
          r`The glow may attract insects that spread spores.`,
          r`Some mushrooms glow in the dark in the forest.`,
        ],
        correctAnswer: 1,
        explanation: r`"Cautions" marks the limitation: fake mushrooms lack scent, so real ones might draw insects differently. The fivefold insect count is the result, the glow attracting spore-spreading insects is the hypothesis, and glowing mushrooms are the puzzle. All are true statements from the passage, each from a different stage.`,
      },
      {
        question: r`Why do zebra finches raised alone sing poorly? Neuroscientist June Kim proposed that young finches must hear an adult's song during a set window of weeks. She played recorded song to isolated chicks, starting at different ages. Chicks that heard it before day 60 sang normally as adults; later starters did not. Kim notes that recordings may teach less than a live tutor.

Which choice states Kim's hypothesis, as opposed to another stage of her study?`,
        options: [
          r`Chicks that heard song before day 60 sang normally.`,
          r`Recordings may teach less than a live adult tutor.`,
          r`Finches raised alone in isolation sing poorly.`,
          r`Chicks must hear adult song in a set window.`,
        ],
        correctAnswer: 3,
        explanation: r`"Proposed" marks the hypothesis: chicks must hear adult song within a set window. The day-60 finding is the result that supports it, the note about recordings is a limitation, and poor singing by isolated finches is the puzzle the study begins with. Each is true but belongs to a different stage.`,
      },
    ],
  },
  [r`A humanities passage quotes reviewers calling an artist's work 'pleasant', then the author writes 'I stood in front of one last winter'. Where is the author's attitude?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When Mara Quist's first novel appeared in 1974, a famous critic called it "too quiet to last," and most readers agreed. Her publisher let it go out of print. I found a copy in a used bookstore at nineteen and read it twice that night. Fifty years later it is still quiet, and it has outlasted the critic's own books.

The author's own view of Quist's novel is that it:`,
        options: [
          r`is quiet but has proved itself lasting`,
          r`is too quiet to hold readers for long`,
          r`was rightly allowed to go out of print`,
          r`is less impressive on a second reading`,
        ],
        correctAnswer: 0,
        explanation: r`The author's voice starts at "I found a copy": reading it twice in one night, then noting it "is still quiet" and has outlasted the critic's books. So the author grants the quiet but rejects "too quiet to last," which is the critic's opinion. The publisher's choice is not endorsed, and reading it twice that night points the other way from a weaker second reading.`,
      },
      {
        question: r`Architects of the 1960s praised the Hale Library as "honest concrete," and the city's mayor called it the future of public building. Most residents called it the bunker. I worked there for ten summers. The concrete is honest, I suppose. But the reading room had no windows, and in ten summers I never once saw a child stay longer than they had to.

The author's view of the library is closest to that of:`,
        options: [
          r`the architects, who praised its honest concrete`,
          r`the mayor, who called it the future of building`,
          r`the residents, who called it the bunker`,
          r`the children, who stayed in it for hours`,
        ],
        correctAnswer: 2,
        explanation: r`The author speaks after "I worked there": a windowless reading room and children who never stayed longer than they had to, which matches the residents' dislike. The author grants "honest" with a grudging "I suppose," then turns away from the architects' praise with "But." The mayor's view is not the author's, and the children are described as leaving, not staying for hours.`,
      },
    ],
  },
  [r`A personal essay tells a short story from the author's life (an editor's note, a lesson from a teacher). How should you read that anecdote?`]: {
    kind: 'concept',
    more: [
      {
        question: r`I learned to read music late, at forty, from a woman who ran a choir in a church basement. On my first night, I apologized for being so slow. She said only, "Slow is how everyone starts. Fast is just slow that kept going." I have taught beginners for twelve years since, and I have never said it better.

The author most likely includes the choir director's remark in order to:`,
        options: [
          r`show that the director was impatient with adults`,
          r`explain why the choir met in a church basement`,
          r`suggest that music is easiest to learn as a child`,
          r`convey the view of learning the author still holds`,
        ],
        correctAnswer: 3,
        explanation: r`The anecdote's point comes in the last sentence: after twelve years of teaching beginners, the author has "never said it better," so the remark states the author's own view of learning. The director is patient, not impatient. The basement is setting, and the author learned at forty, which argues against the claim that childhood is the only easy time.`,
      },
      {
        question: r`When I was nine, I spent a week building a birdhouse and painted it bright purple. My grandfather said nothing about the color. He just hung it on the oak outside his kitchen. It sat empty all spring. The next year a pair of wrens moved in, and he called me that night to tell me. I think of that call whenever I am tempted to judge something too soon.

The anecdote about the birdhouse mainly illustrates the author's belief that:`,
        options: [
          r`a thing's worth may take time to show`,
          r`bright colors keep birds away from nests`,
          r`grandparents should praise children's work`,
          r`wrens prefer oak trees to other trees`,
        ],
        correctAnswer: 0,
        explanation: r`The last sentence gives the point: the author remembers the call "whenever I am tempted to judge something too soon," because the empty birdhouse was filled a year later. The wrens moved into the purple house, which contradicts the idea that bright colors keep birds away. The grandfather "said nothing," so praise is not the lesson, and no comparison of trees is made.`,
      },
    ],
  },
  [r`'The passage is best described as...' How do you answer this question for any of the four passage types?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Kenji had promised his little sister he would teach her to swim before the summer ended. On the last Saturday in August, he stood waist-deep in the lake, arms out, while she clung to the dock and shook her head. He did not coax her. He floated on his back and told her about the clouds until, without a word, she let go of the wood.

The passage is best described as:`,
        options: [
          r`an explanation of how children learn to swim`,
          r`an argument that lakes are unsafe for children`,
          r`a scene in which a girl's fear gives way to trust`,
          r`a report on research into water safety habits`,
        ],
        correctAnswer: 2,
        explanation: r`Characters, a promise and a turn (she lets go) mark a literary narrative, and its subject is the sister's fear giving way to trust. It gives no general steps, so it is not an explanation of a process. It makes no argument about safety, and there is no researcher or data, so it is not a report.`,
      },
      {
        question: r`I spent years copying old maps by hand for a museum, and I came to them thinking of them as tools. They are not only tools. A mapmaker in 1720 drew sea monsters in the blank places, and I have come to read those monsters as an honest admission: here, we do not know. I find that more trustworthy than a map with no blank places at all.

The passage is best described as:`,
        options: [
          r`a history of how maps were printed in the 1700s`,
          r`a personal reflection on what old maps taught`,
          r`a story about a mapmaker who was lost at sea`,
          r`a report on a study of old and modern maps`,
        ],
        correctAnswer: 1,
        explanation: r`The "I," the subject of old maps, and "I have come to read" mark a humanities reflection on what the author learned to value. It says nothing about printing methods, so it is not a history of printing. The mapmaker is never lost at sea, and there is no study or data, so it is not a report.`,
      },
    ],
  },
}
