import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-text-purpose`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`"Ten years ago the lake held 40 kinds of fish." The next sentence says it now holds 12. What does the first sentence DO?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'A 2019 survey found that most residents of Hale had never visited the town museum. After the museum dropped its entry fee, visits tripled.' Which description of the first sentence names its job rather than its facts?`,
        options: [r`It reports that most residents of Hale had never visited the museum`, r`It gives the starting situation that a later change is measured against`, r`It states that a survey of the town's residents was carried out in 2019`, r`It gives the reason that the museum later decided to drop its entry fee`],
        correctAnswer: 1,
        explanation: r`The first sentence is a baseline: few visitors before, so the tripling afterward stands out. The two choices that report the survey and its result only repeat what the sentence says. The text never says the survey was the reason for dropping the fee, so that job is not on the page.`,
      },
      {
        question: r`In a text, the sentence 'The Tarn Bridge carries 900 cars an hour' is followed by 'It was built to carry 300.' Paired with that neighbor, what job does the first sentence do?`,
        options: [r`It gives a figure that the next sentence shows to be a problem`, r`It states the number of cars that cross the bridge each hour`, r`It argues that the city should replace the bridge with a wider one`, r`It sets a baseline for a rise in traffic that the next sentence reports`],
        correctAnswer: 0,
        explanation: r`A sentence's job depends on its neighbors. Next to 'built to carry 300', the 900 figure shows a bridge carrying three times its intended load. Stating the number of cars is only the content. Nothing argues for a new bridge, and the next sentence gives a design limit, not a later rise in traffic.`,
      },
    ],
  },
  [r`Describe, explain, argue: what is the author doing in each case?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The town of Vesper opened a tool-lending shed in March. Residents borrow ladders, saws and drills for up to a week. By June, the shed had recorded 600 loans. Which choice best states the main purpose of the text?`,
        options: [r`To explain why residents of a town prefer borrowing to buying`, r`To argue that more towns should open a lending shed for tools`, r`To describe a town's lending program and how much it is used`, r`To challenge the claim that shared tools are rarely returned`],
        correctAnswer: 2,
        explanation: r`The text reports what the shed is and how many loans it has made, with no judgment, so it describes. It gives no reasons for residents' preferences, so it does not explain them. It never says other towns should copy the shed, and no claim about unreturned tools appears.`,
      },
      {
        question: r`Our city spends more each year patching its oldest water pipes than it would cost to replace them. The council must stop patching and fund new pipes now. Which choice best states the main purpose of the text?`,
        options: [r`To describe how a city repairs the oldest pipes in its water system`, r`To explain why old water pipes break more often than newer ones do`, r`To present a study of what cities spend on their water systems`, r`To argue that a city should replace its old pipes, not repair them`],
        correctAnswer: 3,
        explanation: r`'Must' and 'now' show the author taking a side and pushing for it, so the verb is 'argue'. The text does not walk through how repairs are done or why old pipes break. No study is reported; the author is making their own case.`,
      },
    ],
  },
  [r`A text says a finding "may" explain a pattern and that results "suggest" a cause. Which purpose verbs fit, and which do not?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Pigment tests suggest that the mural may predate 1400, though the wall around it was repaired later.' A student chose 'To prove that the mural was painted before 1400' and was marked wrong. Which change fixes the student's answer?`,
        options: [r`Change 'before 1400' to 'after 1400', since the wall was repaired later`, r`Change 'prove that the mural was' to 'suggest that the mural may have been'`, r`Change 'prove that the mural was' to 'argue that the mural must have been'`, r`Change 'the mural was painted' to 'the wall was repaired', the last detail`],
        correctAnswer: 1,
        explanation: r`The text hedges with 'suggest' and 'may', so the purpose must hedge too. Moving the date to after 1400 contradicts the tests. 'Argue that it must have been' is just as strong as 'prove'. The wall repair is a side detail, not what the text is about.`,
      },
      {
        question: r`A choice begins 'To confirm that a fossil belongs to an earlier species.' Which final sentence of a text would make that choice too strong?`,
        options: [r`The fossil therefore belongs to an earlier species than first thought.`, r`Three separate tests have now placed the fossil in an earlier species.`, r`The fossil may therefore belong to an earlier species than first thought.`, r`No researcher now doubts that the fossil is from an earlier species.`],
        correctAnswer: 2,
        explanation: r`'May' is a hedge, and a text that hedges cannot be said to 'confirm' anything. The other three sentences state the result with no hedge at all (it 'belongs', tests 'have placed' it, no one 'doubts' it), so a strong verb would match them.`,
      },
    ],
  },
  [r`A text opens "Many people assume..." and then turns with "but." Which purpose verbs fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'It is often said that goldfish forget everything within seconds. Yet goldfish trained to press a lever for food still pressed it three months later.' A student predicts the purpose as 'to describe what people say about goldfish memory.' What is the flaw in the prediction?`,
        options: [r`It is too strong, because the text only hints that the belief exists`, r`It is too broad, because the text covers one fish and not all animals`, r`It uses an arguing verb, although the text takes no side on the belief`, r`It stops at the setup and misses that the text casts doubt on the belief`],
        correctAnswer: 3,
        explanation: r`After 'Yet', the text gives evidence against the saying, so its purpose is to challenge the belief, not to report it. The belief is stated outright, the prediction is not broad, and 'describe' is not an arguing verb; the text does in fact push back on the belief.`,
      },
      {
        question: r`Which opening most strongly signals that a text's purpose will be to challenge a view?`,
        options: [r`Gardeners till their soil for several reasons. The first is that it`, r`Gardeners in the region began tilling in the 1800s. By 1900, most of`, r`Gardeners have long believed that tilling improves soil. In fact, it`, r`Gardeners should till their soil every spring. Doing so ensures that`],
        correctAnswer: 2,
        explanation: r`A long-held belief followed by 'In fact' is the setup-then-turn pattern of a text that challenges a view. The opening that lists reasons is explaining, the one with dates is describing a history, and the one with 'should' is arguing for tilling.`,
      },
    ],
  },
  [r`What three steps do you take before reading the choices of a main purpose question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Chess engines now beat every human player. Yet top players still study engine games closely, saying the machines reveal moves no person would try.' Before looking at the choices, which prediction of the purpose is best?`,
        options: [r`To say that chess engines are now able to beat every human player`, r`To prove that human chess players will never beat engines again`, r`To list the moves that engines play and human players do not`, r`To show that players still find value in engines that outplay them`],
        correctAnswer: 3,
        explanation: r`The pivot is 'Yet', and the point after it is that players still learn from the engines. Saying only that engines win stops at the setup before the pivot. 'Prove' and 'never' go far beyond the text, and no moves are listed.`,
      },
      {
        question: r`A student reads the four choices first and picks one that repeats a vivid detail from the text's opening sentence. Which step would most directly have prevented this mistake?`,
        options: [r`Rereading the opening sentence slowly before reading the choices`, r`Counting the sentences in the text before reading the choices`, r`Predicting the purpose in their own words before reading choices`, r`Picking the choice with the strongest verb before checking it`],
        correctAnswer: 2,
        explanation: r`A prediction made from the labels and the pivot gives the student a standard to test choices against, so a vivid detail cannot pass for the purpose. Rereading the opening sentence would only fix attention on that detail. Counting sentences and chasing strong verbs are not part of the method.`,
      },
    ],
  },
  [r`Where is the center of a short text usually found?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The café's menu lists forty items, and its tables are always full. In fact, though, nearly every customer orders the same thing: the lentil soup. Which choice best states the main purpose of the text?`,
        options: [r`To describe the wide range of items offered on a café's menu`, r`To explain why a café's tables are full at every time of day`, r`To argue that a café should remove most items from its menu`, r`To point out that one dish accounts for most of a café's orders`],
        correctAnswer: 3,
        explanation: r`The center comes after the pivot 'In fact, though': almost everyone orders the soup. The forty items and the full tables are setup. The text gives no reason for the full tables and never says the menu should be cut.`,
      },
      {
        question: r`A text reads: 'A team drilled ice cores in Peru. Each layer of ice held dust from a single year. Counting the layers let the team date a drought that ended a kingdom 900 years ago.' The text has no pivot word. Where should you look for its center?`,
        options: [r`The first sentence, which says where the team did its work`, r`The last sentence, which says what the drilling made possible`, r`The middle sentence, which says what each ice layer held`, r`The phrase 'in Peru', which names the setting of the text`],
        correctAnswer: 1,
        explanation: r`With no pivot, the center is usually the last sentence: here, the payoff of the work, dating the drought. The first two sentences set up how the dating was possible. The location is a detail of the setting.`,
      },
    ],
  },
  [r`A main purpose answer has two parts. What are they, and what must be true of them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ruth Asawa wove wire into hanging sculptures. She learned the looping method from basket makers in Mexico in 1947 and went on using it for decades. Which choice has both a fitting verb and a fitting object as a statement of the text's main purpose?`,
        options: [r`To describe the source of an artist's signature technique`, r`To dispute the source of an artist's signature technique`, r`To describe the history of basket making across Mexico`, r`To criticize the methods of basket makers in Mexico`],
        correctAnswer: 0,
        explanation: r`The text reports, without judging, where Asawa's method came from, so 'describe' plus that object fits. 'Dispute' pairs the right object with a verb the text does not support. 'The history of basket making' is the wrong object, and criticizing the methods of basket makers has the wrong verb and the wrong object.`,
      },
      {
        question: r`A student narrows a main purpose question to two choices with the same object: 'To describe a plan to reroute a river' and 'To advocate a plan to reroute a river.' What should decide between them?`,
        options: [r`Whether the plan is described in the first or the last sentence`, r`Whether the river is named in the text or left without a name`, r`Whether the choice is the longer or the shorter one of the two`, r`Whether the author takes a side on the plan or only reports it`],
        correctAnswer: 3,
        explanation: r`The objects match, so the verb decides. 'Advocate' fits only if the author pushes for the plan; if the author just reports it, 'describe' is right. Where the plan appears, whether the river is named, and the length of a choice do not change what the author is doing.`,
      },
    ],
  },
  [r`A text reports another person's study or argument without judging it. What is its purpose usually?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Geologist Amara Diallo measured sand grains from forty beaches. She found that grains were rounder on beaches with stronger waves.' Who, if anyone, is arguing in this text?`,
        options: [r`No one: the author reports what Diallo measured and found`, r`The author: the text insists that strong waves round sand`, r`Diallo: she urges geologists to measure many more beaches`, r`Both: the author and Diallo defend one view against critics`],
        correctAnswer: 0,
        explanation: r`The text reports a method and a finding with no judgment, so its purpose is to present research. The author insists on nothing, Diallo urges nothing in the text, and no critics appear.`,
      },
      {
        question: r`Which text has a main purpose that begins 'To argue' and not 'To present'?`,
        options: [r`Planner Jo Reyes favors bike lanes. She says they cut crashes by a third.`, r`Planner Jo Reyes favors bike lanes. Her report lists six streets for them.`, r`Planner Jo Reyes favors bike lanes. Her view is set out in a 2021 report.`, r`Planner Jo Reyes favors bike lanes. She is right, and the city should build them.`],
        correctAnswer: 3,
        explanation: r`Only the text with 'She is right' and 'should' has the author taking a side, so only that one argues. The other three report what Reyes says, lists or wrote, which is presenting someone else's view.`,
      },
    ],
  },
  [r`Too narrow or too broad: how do you tell these two wrong choices apart?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Sloths move slowly to save energy. Their leaf diet supplies few calories, so they digest a meal for days and sleep much of the time.' One choice reads 'To note that sloths sleep for much of the day.' How should this choice be labeled?`,
        options: [r`Too narrow: sleep is one detail in an account of saving energy`, r`Too broad: sleep is a bigger subject than the text takes up`, r`Too strong: the text only suggests that sloths may sleep a lot`, r`Off the page: the text never mentions how much sloths sleep`],
        correctAnswer: 0,
        explanation: r`Sleep appears once, as one of several ways sloths save energy, so a choice built on it leaves most of the text out. It is a detail, not a bigger subject. The text states the point without hedging, and it does mention sleep, so the choice is on the page.`,
      },
      {
        question: r`A text reads: 'Venice is built on wooden piles. Driven into mud below the water, the wood gets no oxygen, so it does not rot. Some piles are over 500 years old.' Which object is the right size to complete a main purpose answer that begins 'To explain'?`,
        options: [r`how old the very oldest wooden piles in the city are`, r`why the wooden piles under one city have lasted so long`, r`how cities around the world have been built on water`, r`why mud below the water contains so little oxygen`],
        correctAnswer: 1,
        explanation: r`Every sentence is about the piles under Venice and why they survive, so that object covers the whole text and nothing more. The age of the oldest piles is one detail (too narrow). Cities around the world is a bigger subject (too broad). The text never says why the mud lacks oxygen.`,
      },
    ],
  },
  [r`"Wrong object" and "off the page": what does each trap do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Saffron comes from a crocus that blooms for about two weeks each fall. Pickers gather the flowers by hand at dawn, before they wilt.' Which choice is off the page?`,
        options: [r`To describe when and how the flowers used for saffron are picked`, r`To note that the flowers used for saffron are gathered by hand`, r`To state that the crocus used for saffron blooms each fall`, r`To compare the price of saffron with the prices of other spices`],
        correctAnswer: 3,
        explanation: r`The text never mentions prices or other spices, so the comparison is off the page. Describing when and how the flowers are picked is the actual purpose. The other two choices name single details, which makes them too narrow, but both details do appear in the text.`,
      },
      {
        question: r`A text reads: 'In a Lisbon archive, historian Ana Reis found a ship's log from 1502. Its entries show that the crew traded for pepper at ports that no chart of the time recorded.' Which choice builds the purpose on something the text names only in passing?`,
        options: [r`To report what a rediscovered log reveals about a voyage`, r`To prove that all early charts of the region were false`, r`To describe how a Lisbon archive stores its oldest papers`, r`To argue that sea travel is safer today than in 1502`],
        correctAnswer: 2,
        explanation: r`The archive is only where the log was found, so a purpose about how the archive stores papers has the wrong object. Reporting what the log reveals is the real purpose. 'Prove that all charts were false' is too strong, and the claim about safety is off the page.`,
      },
    ],
  },
  [r`Portray, convey, reveal, establish: what does each literary purpose verb mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a short story.

The shopkeeper had given him too much change. Tomas counted the coins twice, then pushed two of them back across the counter.

Which choice best states the main purpose of the text?`,
        options: [r`To reveal a character's honesty through a small action`, r`To establish the busy mood of a shop on a market day`, r`To convey a character's anger at being cheated by a shop`, r`To portray a shopkeeper's habit of cheating customers`],
        correctAnswer: 0,
        explanation: r`Tomas returns money he could have kept, and the reader infers that he is honest: the text reveals it without saying it. Nothing shows a busy shop. Tomas was given too much, not cheated, and the shopkeeper's mistake is not shown to be a habit.`,
      },
      {
        question: r`Every detail of a story excerpt shows a girl stepping back to look at the first shop sign she has painted, straightening it, and smiling. Which choice uses a literary verb and an object that fit this excerpt?`,
        options: [r`To establish the history of the shop that ordered the sign`, r`To convey a character's pride in work she has just finished`, r`To prove that a character paints better than her teacher`, r`To explain the steps a character follows to paint a sign`],
        correctAnswer: 1,
        explanation: r`The details communicate a feeling, pride, so 'convey' fits. 'Establish' sets up a setting or situation, and no shop history is given. Stories show; they do not prove, and no teacher appears. The steps of painting are not described.`,
      },
    ],
  },
  [r`A story shows a character writing the first line of a letter, crossing it out, and starting again four times. No feeling is named. How do you find the purpose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a novel. Mrs. Okoro is hosting her son's new in-laws for the first time.

She set out the good plates, then swapped them for the better ones. She straightened a picture that was already straight.

What do these details add up to?`,
        options: [r`She is eager to make a good impression on her guests`, r`She is angry that her son has invited the guests over`, r`She is bored by the work of getting ready for a dinner`, r`She is proud of how costly her plates and pictures are`],
        correctAnswer: 0,
        explanation: r`Upgrading the plates and fixing a picture that needs no fixing show someone fussing to get everything right for important guests. No action shows anger or boredom, and nothing mentions what her things cost.`,
      },
      {
        question: r`The following text is from a short story. Bea is leaving for college tomorrow.

Bea walked the dog the long way, past the school, the creek and the bakery, and let him stop at every post.

Which part of the text tells you what the slow walk adds up to: a goodbye to a familiar place?`,
        options: [r`The word 'dog', which shows that Bea is fond of the family pet`, r`The phrase 'every post', which shows that the dog is in charge`, r`The intro line, which says that Bea leaves for college tomorrow`, r`The list of places, which shows that the town is a large one`],
        correctAnswer: 2,
        explanation: r`The intro line names the situation, and with it the long route past familiar places reads as a farewell. Without it, the walk could be an ordinary one. The dog, the posts and the size of the town do not explain why she lingers.`,
      },
    ],
  },
  [r`What are the three ways a wrong choice over-reads a story or poem?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a poem.

The kettle sings; the cat has found the sun. / I have a book, a chair, and nowhere else to be.

Which choice matches the tone of the speaker's words?`,
        options: [r`To express a speaker's loneliness in an empty, silent house`, r`To express a speaker's ecstatic joy at a long-awaited return`, r`To express a speaker's contentment with a quiet day at home`, r`To express a speaker's regret at having wasted a whole day`],
        correctAnswer: 2,
        explanation: r`A singing kettle, a cat in the sun and 'nowhere else to be' sound settled and pleased. Nothing is lonely or regretful in those words. 'Ecstatic joy' is too strong for so calm a scene, and a return is invented plot.`,
      },
      {
        question: r`The following text is from a novel.

Ravi folded the map along its old creases and put it back in the drawer, under the passport he had renewed in the spring.

Which choice stays on the page?`,
        options: [r`To show a character canceling a trip because of illness`, r`To suggest that travel has been on a character's mind`, r`To convey a character's terror of ever leaving home`, r`To reveal that a character once got lost in a foreign city`],
        correctAnswer: 1,
        explanation: r`A well-creased map and a newly renewed passport let the reader infer that Ravi has been thinking about travel, and no more than that. A canceled trip and an illness are invented plot, 'terror' is an emotion the text does not show, and getting lost abroad is nowhere in the text.`,
      },
    ],
  },
  [r`"Sam called the new puppy a nuisance, and carried it upstairs to sleep at the foot of his bed." Why is "To show a character's annoyance with a pet" wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a novel. Priya has moved from a city to a farm.

She had expected silence. Instead the nights were loud with frogs, and to her surprise she slept better than she had in years.

Which choice best states the main purpose of the text?`,
        options: [r`To convey a character's disappointment with a noisy farm`, r`To contrast what a character expected with what she found`, r`To describe the silence that a character finds on a farm`, r`To explain why frogs are loudest in the hours after dark`],
        correctAnswer: 1,
        explanation: r`'Had expected', 'Instead' and 'to her surprise' mark a shift from expectation to reality, and the right answer keeps both. She is not disappointed: she sleeps better. The silence is what she expected, not what she found, and the frogs' habits are not explained.`,
      },
      {
        question: r`A story excerpt shows a runner who finishes last, is 'mostly' relieved, and 'almost' laughs as she crosses the line. Which wording in a choice would signal that it keeps both sides of her feeling?`,
        options: [r`'mixed', as in 'a character's mixed feelings about a result'`, r`'bitter', as in 'a character's bitter feelings about a result'`, r`'joyful', as in 'a character's joyful feelings about a result'`, r`'absent', as in 'a character's absent feelings about a result'`],
        correctAnswer: 0,
        explanation: r`'Mostly' and 'almost' are small signal words for feelings that pull two ways, so the answer needs a word such as 'mixed'. 'Bitter' and 'joyful' each name one side only, which is half right and so wrong. The runner clearly has feelings, so 'absent' fits nothing.`,
      },
    ],
  },
}
