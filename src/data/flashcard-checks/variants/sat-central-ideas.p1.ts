import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-central-ideas`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What two tests must the right answer to a main-idea question pass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`City buses in Tarn switched from paper tickets to tap cards in 2021. Boarding now takes about half as long, and the buses keep closer to their schedule.

Which choice claims more than the text does?`,
        options: [
          r`Tap cards have sped up boarding on Tarn's buses.`,
          r`Tap cards have made Tarn's buses more popular.`,
          r`Tarn's buses now run closer to their schedule.`,
          r`Tarn replaced paper bus tickets with tap cards.`,
        ],
        correctAnswer: 1,
        explanation: r`The text reports faster boarding and better timekeeping, but it never says that more people ride or like the buses, so "more popular" claims more than the text does. The other three choices each restate something the text says directly.`,
      },
      {
        question: r`Glassmaker Odile Renard melts down bottles that she collects from restaurants in her town. She shapes the glass into lamps, and each lamp carries a tag naming the restaurant its glass came from.

A choice reads: "Renard collects used bottles from restaurants." Which test for a main-idea answer does this choice fail?`,
        options: [
          r`It claims more than the text says about Renard.`,
          r`It reverses what the text says that Renard does.`,
          r`It describes a person the text never mentions.`,
          r`It leaves out most of the text: the lamps and tags.`,
        ],
        correctAnswer: 3,
        explanation: r`The choice is true, but it stops at the first step and leaves out what Renard makes and how she labels it, so it does not cover the whole text. It does not claim more than the text, it reverses nothing, and Renard is the person the text is about.`,
      },
    ],
  },
  [r`A main-idea choice is true according to the text. Why can it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The first bicycles had no pedals, and riders pushed along the ground with their feet. Pedals were fixed to the front wheel in the 1860s. The chain drive of the 1880s finally let a rider sit low between two wheels of equal size.

A choice reads: "Pedals were fixed to the front wheel of the bicycle in the 1860s." Which statement best describes this choice as a main idea?`,
        options: [
          r`It is true but covers only one step of the text.`,
          r`It is false, since the text gives a later date.`,
          r`It is about a wider subject than the text is.`,
          r`It makes a recommendation the text never makes.`,
        ],
        correctAnswer: 0,
        explanation: r`The text traces three stages in the bicycle's design, and the choice gives only the middle one, so it is true but too narrow. The date matches the text, the choice is narrower than the text and not wider, and it recommends nothing.`,
      },
      {
        question: r`Salt was once so valuable that Roman soldiers were sometimes paid in it. It kept meat and fish edible through the winter, and cities grew rich by taxing the roads that carried it.

Which choice is true according to the text but too narrow to be its main idea?`,
        options: [
          r`Salt was a highly valuable good in earlier times.`,
          r`Salt was worth more than gold to Roman soldiers.`,
          r`Cities taxed the roads along which salt was carried.`,
          r`Preserved foods have shaped the whole of history.`,
        ],
        correctAnswer: 2,
        explanation: r`The tax on salt roads is stated in the text, but it is one of three details that show how valuable salt was, so it is true and too narrow. The choice about salt being highly valuable is the main idea itself. The text never compares salt with gold, and "the whole of history" is far wider than the text.`,
      },
    ],
  },
  [r`A text opens with what people usually believe, then turns with 'however', 'but' or 'yet'. Where is the main idea?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text begins: "Critics long dismissed the painter Ada Hale's late canvases as unfinished. Yet her notebooks show that she planned every bare patch, calling the gaps 'room for the eye to rest.'"

A choice reads: "Hale's late canvases were left unfinished." Which label fits this choice?`,
        options: [
          r`Too narrow: it gives the evidence and not the point.`,
          r`Too strong: it goes further than the notebooks do.`,
          r`Correct: it states the finding that follows the turn.`,
          r`Old view only: it stops before the text's turn.`,
        ],
        correctAnswer: 3,
        explanation: r`The turn is "Yet". Before it stands the critics' belief that the canvases were unfinished, and after it the finding that the bare patches were planned. The choice repeats the belief the text corrects, so it is the old view only. The evidence is the notebooks, which the choice does not mention.`,
      },
      {
        question: r`Although vitamin C is commonly taken to prevent colds, large trials find that people who take it catch colds just as often as people who do not. Their colds are merely a little shorter.

Which choice best states the main idea of the text?`,
        options: [
          r`Vitamin C does not prevent colds, though it may shorten them a little.`,
          r`Vitamin C is commonly taken by people who hope to prevent colds.`,
          r`Vitamin C has been proven useless against colds of every kind.`,
          r`Large trials are the best way to test claims about any vitamin.`,
        ],
        correctAnswer: 0,
        explanation: r`"Although" marks the common belief, and the rest of the text gives the correction: no fewer colds, only slightly shorter ones. The choice about what people commonly take is the old view. "Proven useless" is too strong, since the colds were shorter, and the text makes no claim about how vitamins should be tested.`,
      },
    ],
  },
  [r`Which words in a main-idea choice should make you check its strength against the text?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Engineer Pilar Soto compared two bridge paints. After five years in sea air, steel coated with the zinc-based paint showed less rust than steel coated with the oil-based paint.

A choice reads: "Soto argues that bridges should be painted with zinc-based paint." Why is this choice wrong?`,
        options: [
          r`The text says that the oil-based paint showed less rust.`,
          r`The text is about ships and never mentions any bridges.`,
          r`The text only compares the paints; it recommends nothing.`,
          r`The text says that the zinc-based paint cost far more.`,
        ],
        correctAnswer: 2,
        explanation: r`The text reports a comparison and stops there, so "should" adds a recommendation that Soto never makes. The zinc-based paint showed less rust, not the oil-based one. The paints are bridge paints, and the text says nothing about what either paint costs.`,
      },
      {
        question: r`Most of the village's wells ran low during the drought, and two of them went dry.

Which choice goes further than the text does?`,
        options: [
          r`Two of the village's wells went dry in the drought.`,
          r`All of the village's wells went dry in the drought.`,
          r`Many of the village's wells ran low in the drought.`,
          r`The drought lowered the water in most village wells.`,
        ],
        correctAnswer: 1,
        explanation: r`The text says most wells ran low and two went dry. "All of the village's wells went dry" turns two into all, which is stronger than the text. The other three choices stay within "most" and "two".`,
      },
    ],
  },
  [r`No single sentence states the main idea, or the text reports two findings. What must the right choice do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a short story.

Every morning Mr. Okwu sweeps the pavement outside his cinema. He polishes the brass door handles and changes the letters on the sign, though no film has played there in six years.

Which choice best states the main idea of the text?`,
        options: [
          r`Mr. Okwu polishes the brass door handles every morning.`,
          r`Mr. Okwu's cinema has not shown a film for six years.`,
          r`Mr. Okwu hopes to sell his cinema to a new owner soon.`,
          r`Mr. Okwu keeps tending a cinema that no longer runs.`,
        ],
        correctAnswer: 3,
        explanation: r`No one sentence states the point, so add the pieces up: daily care, and a cinema that shows no films. Only the choice about tending a cinema that no longer runs holds both. The door handles and the six years are single pieces, and no plan to sell is mentioned.`,
      },
      {
        question: r`A text reports that a new variety of wheat yields more grain than older varieties in wet years and also survives dry years better than they do.

A choice reads: "The new wheat yields more grain in wet years." What should a student conclude about this choice as the main idea?`,
        options: [
          r`It holds only one of the text's two findings.`,
          r`It claims more than either finding supports.`,
          r`It reverses the first of the two findings.`,
          r`It states a moral in place of the findings.`,
        ],
        correctAnswer: 0,
        explanation: r`The text gives two findings, about wet years and about dry years, and the choice has only the first, so it does not cover the whole text. It claims nothing beyond the text, it matches the first finding and does not reverse it, and it is a plain statement about the wheat, not a moral.`,
      },
    ],
  },
  [r`'According to the text, what is true about X?' What are the three steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A stem asks: "According to the text, what is true about the lighthouse keeper's daughter?" The text mentions the keeper, his daughter and a ship's captain.

What should a student do first after marking the key words in the stem?`,
        options: [
          r`Find and reread the line that mentions the daughter.`,
          r`Reread the first and the last sentence of the text.`,
          r`Recall what they know about families at lighthouses.`,
          r`Pick the choice with the most words from the text.`,
        ],
        correctAnswer: 0,
        explanation: r`A detail answer is written in the text, in the line about the person the stem names, so the next step is to find and reread that line. The first and last sentences may not mention the daughter. Outside knowledge does not count, and a choice full of the text's words may be about the keeper or the captain.`,
      },
      {
        question: r`The line a student finds in the text reads: "The canal froze so rarely that the town owned no icebreaker."

Which choice matches this line the way a correct detail answer should?`,
        options: [
          r`The canal froze so often that the town needed icebreakers.`,
          r`The town sold its icebreaker once the canal stopped freezing.`,
          r`The town had no icebreaker because ice was uncommon there.`,
          r`The canal is rare among the canals of cold northern towns.`,
        ],
        correctAnswer: 2,
        explanation: r`"Froze so rarely" becomes "ice was uncommon" and "owned no icebreaker" becomes "had no icebreaker": the same fact in different words. "Froze so often" reverses the line. The line says nothing about selling an icebreaker, and calling the canal itself "rare" moves the line's word onto a different idea.`,
      },
    ],
  },
  [r`What is the most common trap in a detail question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a short story.

When the river rose, Mrs. Abara carried the hens up to the loft while her son Kofi stacked sandbags at the door. Their neighbor rowed over at dusk to ask whether they needed bread.

According to the text, what is true about Kofi?`,
        options: [
          r`He carried the hens up to the loft.`,
          r`He rowed over at dusk to offer bread.`,
          r`He piled up sandbags by the doorway.`,
          r`He left the house before the flood.`,
        ],
        correctAnswer: 2,
        explanation: r`The line about Kofi says he "stacked sandbags at the door", which "piled up sandbags by the doorway" rewords. Carrying the hens is said of Mrs. Abara and rowing over is said of the neighbor: the text's words on the wrong person. Nothing says that Kofi left the house.`,
      },
      {
        question: r`A text says: "Composer Lena Brandt wrote the opera, and her brother Emil conducted its first performance." The stem asks what is true about Emil, and one choice reads: "He wrote the opera."

Which label fits this choice?`,
        options: [
          r`Not in the text: no opera is mentioned at all.`,
          r`Right words, wrong person: Lena wrote the opera.`,
          r`Too strong: the text says he wrote part of it.`,
          r`Correct: the text says that he wrote the opera.`,
        ],
        correctAnswer: 1,
        explanation: r`"Wrote the opera" is the text's own wording, but the text says it of Lena. Emil conducted. So the choice puts the right words on the wrong person. The opera is mentioned, and the text never says that Emil wrote any part of it.`,
      },
    ],
  },
  [r`'Based on the text, why ...?' Which words in the text point to the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The café on Mill Street had always opened at eight. Since the first shift at the new factory began at six, the owner moved the opening to five, and sales doubled within a month.

Based on the text, why did the café begin opening earlier?`,
        options: [
          r`Its sales had doubled within a single month.`,
          r`Its likely customers now started work at six.`,
          r`Its owner wished to close earlier each evening.`,
          r`Its doors had always opened at eight o'clock.`,
        ],
        correctAnswer: 1,
        explanation: r`The reason word is "Since": the factory's first shift began at six, so workers would want coffee before then. Doubled sales came after the change, so they are a result. Closing earlier is not in the text, and opening at eight is the old habit, not a reason to change it.`,
      },
      {
        question: r`Arctic terns fly from the Arctic to the Antarctic and back each year. They make the trip in order to spend both polar summers in nearly constant daylight, which gives them more hours to hunt fish.

Based on the text, why do Arctic terns migrate so far?`,
        options: [
          r`To escape predators that hunt them in the Arctic`,
          r`To reach waters where no other seabirds can fish`,
          r`To travel farther than any other species of bird`,
          r`To gain extra hours of daylight in which to feed`,
        ],
        correctAnswer: 3,
        explanation: r`"In order to" introduces the reason: two summers of near-constant daylight, which means more hours to hunt. The text mentions no predators and no other seabirds, and it does not present distance as a goal in itself.`,
      },
    ],
  },
  [r`What is a reversed choice in a detail question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On the island, goats were fenced out of the eastern slope in 1990. Shrubs there have since grown back, while the western slope, where goats still graze, remains bare.

According to the text, what is true about the eastern slope?`,
        options: [
          r`It is bare because goats still graze on it today.`,
          r`It has regrown shrubs since goats were kept off it.`,
          r`It was fenced so that goats could graze there.`,
          r`It has fewer shrubs than the western slope does.`,
        ],
        correctAnswer: 1,
        explanation: r`The text says the eastern slope lost its goats and regained its shrubs. "Bare because goats still graze" describes the western slope, and "fewer shrubs than the western slope" swaps the two slopes. The fence kept goats out, so "fenced so that goats could graze" reverses its purpose.`,
      },
      {
        question: r`A text says: "The printed catalog replaced the card file because it was cheaper to update." A choice reads: "The card file replaced the printed catalog, which cost more to update."

What should a student check in order to catch what is wrong with this choice?`,
        options: [
          r`Which of the two things replaced the other one`,
          r`Whether both of the things appear in the text`,
          r`Whether the choice contains a strong word`,
          r`Whether the choice states a general moral`,
        ],
        correctAnswer: 0,
        explanation: r`The choice names the same two things as the text and swaps their roles, so it is reversed, and only checking the direction catches it. Both things do appear in the text, so checking the nouns alone would let the choice through. It has no strong word and states no moral.`,
      },
    ],
  },
  [r`The stem asks why something happens. A choice states a true result of it. Right or wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text says: "The town built a seawall because storms kept flooding the harbor road. Once the wall stood, a sandy beach formed behind it." The stem asks why the town built the seawall.

Which label fits the choice "A beach formed behind the wall"?`,
        options: [
          r`The reason, restated in different words`,
          r`A reversed version of the reason given`,
          r`A statement that the text never makes`,
          r`A true result, offered as the reason`,
        ],
        correctAnswer: 3,
        explanation: r`The beach did form, so the statement is true and it is in the text, but it came after the wall was built. The reason, marked by "because", is the flooding of the harbor road. The choice is a result standing where the stem asks for a cause.`,
      },
      {
        question: r`Farmers in the valley plant clover between their rows of corn because clover adds nitrogen to the soil. As a side effect, the clover flowers draw bees, and several farmers now sell honey.

Based on the text, why do the farmers plant clover?`,
        options: [
          r`It draws bees to the valley.`,
          r`It lets farmers sell honey.`,
          r`It enriches the soil for corn.`,
          r`It keeps weeds out of the rows.`,
        ],
        correctAnswer: 2,
        explanation: r`"Because" gives the reason: clover adds nitrogen to the soil. The bees and the honey are true, but the text calls them a side effect, so they are results and not the reason. Weeds are never mentioned.`,
      },
    ],
  },
  [r`What is the main idea of a story excerpt, and where do you usually find it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a novel.

Samuel had planned to refuse the old violin politely. But when his teacher laid it in his hands, he turned it over twice and could not think of a single word.

Which choice best states the main idea of the text?`,
        options: [
          r`Samuel is offended that his teacher offers him a worn violin.`,
          r`Samuel means to decline a gift but is left speechless by it.`,
          r`Samuel politely refuses the violin that his teacher offers.`,
          r`Samuel has practiced on his teacher's violin for many years.`,
        ],
        correctAnswer: 1,
        explanation: r`The shift comes at "But": Samuel planned to refuse, and then the violin in his hands leaves him without words. The right choice holds both sides. Nothing shows offense, he never gets the refusal out, and the text says nothing about years of practice.`,
      },
      {
        question: r`A story excerpt reads: "Lucia laughed with the others all through dinner, until her brother mentioned that the house had been sold. She set down her fork."

What must a correct main-idea choice for this excerpt include?`,
        options: [
          r`Only her laughter with the others at dinner`,
          r`The reason that her family sold the house`,
          r`A lesson about the value of a family home`,
          r`Her good mood and the change after "until"`,
        ],
        correctAnswer: 3,
        explanation: r`The feeling changes at "until", so the main idea has to hold both the laughter and what the news does to it. The laughter alone is half the excerpt. No reason for the sale is given, and a lesson about family homes is a moral, not what happens to Lucia.`,
      },
    ],
  },
  [r`A choice for a story or poem states a lesson about life, such as 'hard work is always rewarded'. Keep or reject?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a short story.

Old Bao mended the same fishing net each winter, though his sons had bought him three new ones. "This one knows my hands," he said.

Which choice best states the main idea of the text?`,
        options: [
          r`People should always mend old things and never buy new ones.`,
          r`Bao's sons refuse to buy him the fishing net that he wants.`,
          r`Bao prefers his familiar old net to the new ones he is given.`,
          r`Bao can no longer afford to replace his worn fishing net.`,
        ],
        correctAnswer: 2,
        explanation: r`The text shows one man keeping a net he is attached to although he owns new ones, and the right choice says just that about Bao. "People should always mend old things" is a moral about everyone. His sons bought him three nets, so they did not refuse, and cost is clearly not the problem.`,
      },
      {
        question: r`A poem describes one speaker who waits all through March for a frozen pond to thaw. A choice for its main idea reads: "Nature teaches all of us to be patient."

Why should this choice be rejected?`,
        options: [
          r`It turns one speaker's experience into a lesson for all.`,
          r`It reads the image of the frozen pond far too literally.`,
          r`It repeats one detail and leaves out the pond's thaw.`,
          r`It names a feeling opposite to the one in the poem.`,
        ],
        correctAnswer: 0,
        explanation: r`The poem is about one speaker and one pond, and the choice makes it a rule about "all of us", which is a moral. The choice does not treat the pond literally or repeat a detail; it leaves the pond out entirely. Patience is not the opposite of waiting.`,
      },
    ],
  },
  [r`How do you find the main idea of a poem?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The first eight lines of a poem describe a garden killed by frost. Its last two lines begin: "But I will plant again".

Where should a student look for the main idea of this poem?`,
        options: [
          r`In the last lines, where the speaker decides something`,
          r`In the first line, where the garden is introduced`,
          r`In the line breaks, which mark the most important words`,
          r`In the frost, which must stand for the poet's own life`,
        ],
        correctAnswer: 0,
        explanation: r`The turn is at "But", in the last lines, and it gives what the speaker decides after the loss: that is where a poem's main idea usually sits. The first line only sets the scene. Line breaks are to be ignored when reading for sense, and nothing in the poem says the frost stands for the poet's life.`,
      },
      {
        question: r`The following lines are from a poem.

Of all the roads that leave this town, / I've taken none; and so I own / a map of places never seen.

Which choice is the best plain-words version of these lines?`,
        options: [
          r`I have taken every road out of town and mapped each one.`,
          r`I own the roads here, and no one leaves without my map.`,
          r`I left town long ago and have forgotten the roads back.`,
          r`I have never left town, so I know other places only by map.`,
        ],
        correctAnswer: 3,
        explanation: r`Read as one sentence, the lines say: I have taken none of the roads out of town, so the places on my map are ones I have never seen. "Taken every road" reverses "taken none". The speaker owns a map, not the roads, and has not left town at all.`,
      },
    ],
  },
  [r`A poem calls falling petals 'a pink rain'. A choice says the speaker was caught in a storm. What went wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A poem about an evening walk says that "the city wore a necklace of lights." A choice for its main idea reads: "The speaker describes jewelry that is sold in the city."

What is the error in this choice?`,
        options: [
          r`It turns the poem into a moral.`,
          r`It names the wrong feeling.`,
          r`It reads an image as a plain fact.`,
          r`It covers only the final lines.`,
        ],
        correctAnswer: 2,
        explanation: r`The "necklace" is a comparison for a string of lights seen at night. The choice takes it as real jewelry, which is reading an image literally. The choice states no lesson, names no feeling, and is not about the poem's final lines.`,
      },
      {
        question: r`The following line is from a poem.

Her words were small stones in my shoe all the long walk home.

What is the speaker saying in this line?`,
        options: [
          r`She put small stones in the speaker's shoe as a joke.`,
          r`Something she said kept bothering the speaker afterward.`,
          r`The speaker walked home along a rough and stony road.`,
          r`She spoke so quietly that the speaker could not hear.`,
        ],
        correctAnswer: 1,
        explanation: r`A stone in a shoe is a small thing that hurts at every step, so the image means her words kept troubling the speaker on the way home. Real stones in the shoe and a stony road both read the image literally, and the words were clearly heard, since they stayed with the speaker.`,
      },
    ],
  },
}
