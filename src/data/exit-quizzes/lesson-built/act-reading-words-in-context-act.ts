/**
 * Exit-quiz pool for the ACT Reading lesson Words & Phrases in Context (common words in
 * secondary senses, substitute and reread, context clues; meaning of a phrase and of a
 * figurative expression; what a chosen word suggests, and close choices decided by degree
 * and direction), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts). Items that share a passage sit together and repeat it in full.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const TRANSLATOR_PASSAGE = `Critics liked to call Josefa Lund's translations transparent, and she learned to hate the word. A window is transparent, she told a student once; nobody thanks it. What she did at her desk was closer to what a stage actor does, who says someone else's lines eight times a week and is never supposed to have chosen how.

Her best-known book, a version of the Varga poems, took eleven years. The poems are short and their vocabulary is poor: bread, snow, dog, door. Reviewers who knew the originals admired Lund's restraint in keeping the English just as bare. Restraint was not the difficulty, she said. Any fool can be plain. In Varga's language the word for "door" is also the word for a certain hour of the evening, and every reader there hears the hour inside the door without being told. Lund could have explained this in a note. She thought notes were an admission of defeat, and she had a professional's vanity on the point. Instead she moved the poems, by a word here and a word there, until they all took place at dusk.

One scholar charged her with taking liberties. He published a list of forty-one places where her English says something that the original does not. Lund replied in a single line. She had taken nothing, she wrote; she had put some things back.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────── Single-sentence items carried over from the old pools (Part 1) ─────────
  {
    question: `The senator's speech was received coolly; few in the audience applauded, and several people left before she had finished.

As it is used in the sentence, the word "coolly" most nearly means:`,
    options: [`with calm courage`, `at a low temperature`, `without enthusiasm`, `in a stylish way`],
    correctAnswer: 2,
    explanation: `The context clues, scattered applause and people walking out, show the audience reacted without enthusiasm. Temperature is the word's everyday meaning, but a speech cannot be received at a temperature. Calm courage and stylishness are other senses of "cool" that do not fit how an audience receives a speech.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The new bakery on Elm Street has a loyal following; by nine o'clock each morning, its shelves are already bare.

As it is used in the sentence, the word "following" most nearly means:`,
    options: [`next in order`, `devoted customers`, `people chasing it`, `act of obeying`],
    correctAnswer: 1,
    explanation: `A "loyal following" whose purchases empty the shelves by nine is a group of devoted customers. "Next in order" is the adjective sense, as in "the following day," and does not fit after "loyal." Chasing someone and obeying orders are other senses of "follow" that make no sense for a bakery's success.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The planning committee reviewed the proposal for a downtown farmers' market last week. Members gave it only qualified support, praising its goals while questioning whether the city could afford the extra trash pickup it would require.

As it is used in the passage, the word "qualified" most nearly means:`,
    options: [`certified`, `skilled`, `limited`, `eligible`],
    correctAnswer: 2,
    explanation: `Support that praises the goals but questions the cost is support with reservations, so "qualified" means limited. "Certified," "skilled," and "eligible" all match the familiar sense of being qualified for a job, which cannot describe support for a proposal.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The new recruitment plan did not solve every problem the club faced, but it did arrest the decline in membership, which had fallen for five straight years before holding steady this spring.

As it is used in the sentence, the word "arrest" most nearly means:`,
    options: [`take into custody`, `draw attention to`, `speed up`, `bring to a halt`],
    correctAnswer: 3,
    explanation: `The rest of the sentence explains that membership stopped falling and held steady, so "arrest" here means to stop. Taking someone into custody is the common meaning, but a decline cannot be taken into custody. Drawing attention to the decline or speeding it up contradicts the report that membership held steady.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `At first glance the proposal seemed modest, but its effect on the city budget would be anything but: it committed the city to annual payments for the next thirty years.

As it is used in the sentence, the word "modest" most nearly means:`,
    options: [`humble in manner`, `limited in scale`, `shy around others`, `plain in dress`],
    correctAnswer: 1,
    explanation: `The sentence contrasts how the proposal seemed with a thirty-year commitment that is "anything but" modest, so the word must mean small or limited in scale. Humility, shyness, and plain dress are senses of "modest" that describe people, not a budget proposal, and none of them sets up the contrast with large long-term payments.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Although the explorer's journals are often colorful and crowded with anecdotes, her maps are spare: they show rivers and ridgelines but almost nothing else.

As it is used in the sentence, the word "spare" most nearly means:`,
    options: [`pared down`, `left over as extra`, `free for use`, `thin and bony`],
    correctAnswer: 0,
    explanation: `"Although" sets the maps against journals that are crowded with detail, and the clause after the colon says the maps show almost nothing beyond rivers and ridgelines, so "spare" means minimal. "Extra" and "free for use" are common meanings that ignore this contrast. "Thin and bony" describes a body, not a map.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Most reviewers dismissed the novel as slight. Its admirers, however, argued that its brevity concealed real depth: in barely a hundred pages, it traced three generations of a single family.

As it is used in the passage, the word "slight" most nearly means:`,
    options: [`lacking substance`, `slender in build`, `mildly insulting`, `barely noticeable`],
    correctAnswer: 0,
    explanation: `The admirers answer the reviewers by claiming the short book has "real depth," so the reviewers must have judged it to be lacking substance. "Slender in build" describes a person's body. "Mildly insulting" confuses the adjective with the noun "slight," and "barely noticeable" fits a small change, not a novel that reviewers bothered to dismiss.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  // ───────── Passage A ─────────
  {
    question: `Soil scientists once assumed that the sandy ground beneath pine forests was simply poor. It held little nitrogen, and crops planted on cleared pine land failed within a few seasons. Field studies by ecologist Runa Halvorsen complicated that picture. She found that threads of fungus wrapped around the pine roots were delivering nitrogen directly to the trees, in amounts too small to show up in a standard soil test but large enough to matter. Over a growing season, the fungus supplied an appreciable share of what each tree used, close to a third in her wettest plots. The soil was not rich. The partnership was.

As it is used in the passage, the word "poor" most nearly means:`,
    options: [`short of money`, `worthy of pity`, `badly put together`, `low in nutrients`],
    correctAnswer: 3,
    explanation: `The next sentence explains the word: the ground held little nitrogen and crops failed on it, so "poor" means low in nutrients. Short of money is the familiar meaning and worthy of pity ("poor thing") is another, but both describe people, not soil. "Badly put together" fits a poor piece of work, and nobody made the ground.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Soil scientists once assumed that the sandy ground beneath pine forests was simply poor. It held little nitrogen, and crops planted on cleared pine land failed within a few seasons. Field studies by ecologist Runa Halvorsen complicated that picture. She found that threads of fungus wrapped around the pine roots were delivering nitrogen directly to the trees, in amounts too small to show up in a standard soil test but large enough to matter. Over a growing season, the fungus supplied an appreciable share of what each tree used, close to a third in her wettest plots. The soil was not rich. The partnership was.

As it is used in the passage, the word "appreciable" most nearly means:`,
    options: [`considerable`, `thankful`, `increasing`, `invisible`],
    correctAnswer: 0,
    explanation: `The share was "large enough to matter" and "close to a third", so "appreciable" means considerable. "Thankful" and "increasing" come from two senses of the verb "appreciate" (to be grateful, to rise in value), and neither describes a share of nitrogen. "Invisible" picks up "too small to show up in a standard soil test", but a third of a tree's supply is far from negligible.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  // ───────── Passage B ─────────
  {
    question: `My father kept bees, though he would never have called himself a beekeeper. He had inherited four hives from the previous owner of the farm and had, as he put it, declined to evict them. He read nothing on the subject. He wore no veil. Each spring he lifted the lids, looked in, and set them down again, and each autumn he took less honey than he could have. The hives did not suffer for want of attention. Left almost entirely to themselves, they doubled in ten years, and neighbors with shelves of manuals came to ask what his secret was.

As it is used in the passage, the word "want" most nearly means:`,
    options: [`desire`, `lack`, `poverty`, `demand`],
    correctAnswer: 1,
    explanation: `The next sentence settles it: left almost entirely alone, the hives doubled, so they did not suffer from a lack of attention. "Desire" is the familiar meaning, and "demand" is close to it, but hives cannot suffer "for desire of attention". "Poverty" is an older sense of the noun (to live in want) that describes people without money, not a shortage of care.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `My father kept bees, though he would never have called himself a beekeeper. He had inherited four hives from the previous owner of the farm and had, as he put it, declined to evict them. He read nothing on the subject. He wore no veil. Each spring he lifted the lids, looked in, and set them down again, and each autumn he took less honey than he could have. The hives did not suffer for want of attention. Left almost entirely to themselves, they doubled in ten years, and neighbors with shelves of manuals came to ask what his secret was.

The father's remark that he had "declined to evict them" most nearly means that he:`,
    options: [`refused to pay the last owner for the hives.`, `carried the hives to a far corner of the farm.`, `allowed the bees to remain where they were.`, `took the previous owner of the farm to court.`],
    correctAnswer: 2,
    explanation: `To evict is to put a tenant out, so declining to evict the bees means he simply let them stay; the rest of the passage shows him leaving the hives alone. Moving the hives reverses the meaning. Payment and a court case borrow the legal flavor of "evict", but the passage mentions neither.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage C ─────────
  {
    question: `The village of Sant Aubin kept its accounts in a single ledger from 1702 to 1790, and historian Pia Castell has read every page. She expected to find a community of misers; the region was famously short of coin. Instead the ledger shows a liberal hand wherever the common good was concerned. The village paid a midwife's salary, rebuilt a neighbor's barn after a fire, and twice bought grain to sell at a loss in hungry winters. What it would not do was lend at interest. Castell argues that these villagers were neither backward nor saintly. They were insuring one another, in the only currency they trusted.

As it is used in the passage, the word "liberal" most nearly means:`,
    options: [`generous`, `progressive`, `wasteful`, `approximate`],
    correctAnswer: 0,
    explanation: `"Instead" sets the "liberal hand" against the misers Castell expected, and the examples that follow (a salary, a barn, grain sold at a loss) show a village that gave freely, so the word means generous. "Progressive" is the political sense, which a hand cannot have. "Wasteful" is too strong and negative for spending the passage treats as sensible insurance, and "approximate" fits "a liberal estimate", not a hand.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The village of Sant Aubin kept its accounts in a single ledger from 1702 to 1790, and historian Pia Castell has read every page. She expected to find a community of misers; the region was famously short of coin. Instead the ledger shows a liberal hand wherever the common good was concerned. The village paid a midwife's salary, rebuilt a neighbor's barn after a fire, and twice bought grain to sell at a loss in hungry winters. What it would not do was lend at interest. Castell argues that these villagers were neither backward nor saintly. They were insuring one another, in the only currency they trusted.

As it is used in the passage, the phrase "the only currency they trusted" most nearly refers to:`,
    options: [`the coins that were scarce in the region.`, `the grain the village bought in hard winters.`, `the interest that lenders charged on loans.`, `the help villagers gave and could expect.`],
    correctAnswer: 3,
    explanation: `The villagers were "insuring one another", and what they paid in was aid: a salary, a rebuilt barn, cheap grain, each a favor that could be returned. The currency is that mutual help. Coins are the literal reading of "currency", and the passage says coin was scarce. Grain is only one of the three examples, which is too narrow, and interest is what the village refused to deal in.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage D ─────────
  {
    question: `Film historians usually describe the director Aurel Mancini as a natural, a man who simply pointed the camera at life. His notebooks tell another story. For the famous market scene in his second film, the one in which a child seems to wander into the shot by accident, Mancini drew forty sketches and rehearsed the child for nine days. The carelessness that audiences loved was studied. Even the dog that crosses the frame had a trainer just out of view. Mancini never corrected the critics. He seems to have understood that the illusion of accident was the most valuable thing he had made.

As it is used in the passage, the word "studied" most nearly means:`,
    options: [`examined`, `educated`, `calculated`, `memorized`],
    correctAnswer: 2,
    explanation: `The sentence joins two opposites: the "carelessness" was "studied". The forty sketches and nine days of rehearsal show that the careless look was planned, so the word means calculated. "Examined" and "memorized" are what a student does with a subject, and "educated" describes a person; none of them can describe an effect that a director produced on purpose.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Film historians usually describe the director Aurel Mancini as a natural, a man who simply pointed the camera at life. His notebooks tell another story. For the famous market scene in his second film, the one in which a child seems to wander into the shot by accident, Mancini drew forty sketches and rehearsed the child for nine days. The carelessness that audiences loved was studied. Even the dog that crosses the frame had a trainer just out of view. Mancini never corrected the critics. He seems to have understood that the illusion of accident was the most valuable thing he had made.

As it is used in the passage, the phrase "a natural" most nearly refers to a director who:`,
    options: [`films only outdoors, in real places.`, `works by instinct, without planning.`, `refuses to hire trained performers.`, `prefers to tell stories about animals.`],
    correctAnswer: 1,
    explanation: `The phrase is restated at once: "a man who simply pointed the camera at life", that is, someone who needs no preparation. The notebooks then contradict that picture with sketches and rehearsals. Filming outdoors and stories about animals read "natural" as "nature", the literal sense. Untrained performers are never mentioned; in fact the dog has a trainer.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage E ─────────
  {
    question: `When geologist Mira Tolland published her estimate of how fast the Kessel Glacier was thinning, she chose her numbers with care. Her instruments suggested a loss of between two and four meters of ice a year. She reported two. Colleagues who had seen the raw data thought the figure conservative, and said so. Tolland replied that a claim built on the low end of the evidence could not easily be knocked down, and that the low end was alarming enough. Five years of further measurements have since put the true rate near three and a half meters. No one has accused her of exaggeration.

As it is used in the passage, the word "conservative" most nearly means:`,
    options: [`traditional`, `preserved`, `political`, `cautious`],
    correctAnswer: 3,
    explanation: `Tolland's instruments showed two to four meters and she reported two, the low end, so her colleagues thought the figure cautious. "Traditional" and "political" are the familiar senses of the word, and neither can describe a measurement. "Preserved" comes from the related verb "conserve" and makes no sense for an estimate.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  // ───────── Passage F ─────────
  {
    question: `Mrs. Adeyemi had run the boarding house on Tanner Street for thirty years, and she prided herself on knowing a lodger's troubles before the lodger did. The new girl defeated her. Clara paid on Fridays, kept her room in order, and answered every question in a pleasant sentence that closed the subject. Her face gave nothing away. Only once, when a letter came with a foreign stamp, did Mrs. Adeyemi see her hand stop above the envelope for a moment before she picked it up. That evening Clara came down to supper as usual and asked, pleasantly, for the salt.

As it is used in the passage, the word "defeated" most nearly means:`,
    options: [`baffled`, `conquered`, `discouraged`, `outscored`],
    correctAnswer: 0,
    explanation: `Mrs. Adeyemi prides herself on reading her lodgers, and Clara gives her nothing to read, so the girl baffles her. "Conquered" and "outscored" are the familiar contest senses, but there is no fight or game. "Discouraged" is close but unsupported: Mrs. Adeyemi keeps watching closely enough to catch the pause over the letter, so she has not lost heart.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  // ───────── Passage H ─────────
  {
    question: `The first snow came early that year, and it caught the Okonjo farm unprepared. Papa had been promising to mend the barn roof since July. Now he stood in the yard with his hands in his pockets, looking up at the gap where three boards had blown away, while the flakes came down around him. Mama watched from the kitchen window. "That roof," she said, "has been fixed a hundred times at this table." She put on her coat, took the hammer from its nail by the door, and went out to hold the ladder.

As it is used in the passage, the word "caught" most nearly means:`,
    options: [`grabbed`, `found`, `trapped`, `heard`],
    correctAnswer: 1,
    explanation: `Substitute: the snow "found the Okonjo farm unprepared" keeps the meaning, since the snow arrived before the roof was mended. "Grabbed" and "trapped" are the familiar senses (caught a ball, caught a fish), but snow does not take hold of a farm. "Heard" fits "caught what she said", not weather.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The first snow came early that year, and it caught the Okonjo farm unprepared. Papa had been promising to mend the barn roof since July. Now he stood in the yard with his hands in his pockets, looking up at the gap where three boards had blown away, while the flakes came down around him. Mama watched from the kitchen window. "That roof," she said, "has been fixed a hundred times at this table." She put on her coat, took the hammer from its nail by the door, and went out to hold the ladder.

Mama's remark that the roof "has been fixed a hundred times at this table" most nearly means that Papa had:`,
    options: [`repaired the roof badly on many occasions.`, `done most of his woodworking in the kitchen.`, `asked her again and again to mend the roof.`, `often talked of the repair without doing it.`],
    correctAnswer: 3,
    explanation: `A roof cannot be mended at a table; what happens at a table is talk. Since Papa "had been promising" the repair since July and the gap is still there, Mama means he has only talked about it. The choices about repairing badly and woodworking in the kitchen take "fixed" literally, and Papa never asks Mama to do the job.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage I ─────────
  {
    question: `In 1954 the town of Greeley Flats had four grocery stores, each owned by a family that lived upstairs. By 1975 it had one supermarket on the highway and no family grocers at all. Sociologist Dana Whitlock interviewed the former owners decades later. None of them blamed the supermarket's prices. What they remembered was the day customers stopped asking for credit until payday, because the supermarket did not offer any. "People quit owing us," one grocer told her, "and after that they quit knowing us." Whitlock treats the remark as the center of her whole study.

As it is used in the passage, the phrase "quit knowing us" most nearly means that customers:`,
    options: [`forgot where the family stores were.`, `refused to pay back what they owed.`, `lost their personal tie to the grocers.`, `pretended not to recognize the owners.`],
    correctAnswer: 2,
    explanation: `The grocer links owing and knowing: credit until payday kept customers in a relationship with the family, and when the credit ended, the relationship did too. Forgetting where the stores were and pretending not to recognize the owners take "knowing" literally. Refusing to pay is contradicted, since the customers stopped owing anything.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage J ─────────
  {
    question: `A hummingbird's heart can beat more than a thousand times a minute in flight, and the bird must eat almost constantly to keep going. At night, when it cannot feed, it faces a problem: its fuel would run out before dawn. The solution is a state called torpor. The bird lets its body temperature fall by half and its heartbeat slow to about fifty beats a minute. Biologist Sam Reyes describes a torpid hummingbird as "a car left idling at the curb with the lights off," using only a trickle of fuel until morning, when it shivers itself warm and flies again.

As it is used in the passage, the word "state" most nearly means:`,
    options: [`condition`, `nation`, `announce`, `government`],
    correctAnswer: 0,
    explanation: `Torpor is described as a lowered body temperature and a slowed heartbeat, which is a condition of the bird's body. "Nation" and "government" are the familiar noun senses, and a bird cannot enter either. "Announce" is the verb sense (to state a fact), but here the word follows "a" and must be a noun.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A hummingbird's heart can beat more than a thousand times a minute in flight, and the bird must eat almost constantly to keep going. At night, when it cannot feed, it faces a problem: its fuel would run out before dawn. The solution is a state called torpor. The bird lets its body temperature fall by half and its heartbeat slow to about fifty beats a minute. Biologist Sam Reyes describes a torpid hummingbird as "a car left idling at the curb with the lights off," using only a trickle of fuel until morning, when it shivers itself warm and flies again.

Reyes's description of a torpid hummingbird as "a car left idling at the curb with the lights off" most nearly means that the bird:`,
    options: [`stops its heart entirely until the morning.`, `uses very little energy while it rests.`, `darts quickly from one flower to the next.`, `needs a great deal of food during the night.`],
    correctAnswer: 1,
    explanation: `An idling car is still running but going nowhere, burning "only a trickle of fuel", so the image means the bird stays alive on very little energy. A stopped heart is too strong: the heartbeat slows to about fifty beats a minute. Darting between flowers and needing food at night are reversed, since the bird is at rest and cannot feed.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage K ─────────
  {
    question: `Translators of poetry are sometimes told that their task is impossible, and Ilse Varga, who has spent forty years bringing northern ballads into English, does not disagree. A ballad's rhymes cannot cross a border, she says; its music stays home. What she carries over is something else. She compares her method to moving a house by taking it apart: every beam is numbered, shipped, and raised again on new ground, and the result is the same house in every measurable respect. Yet she admits that the wind now strikes it from a different side, and that the rooms, to anyone who knew them before, are lit strangely.

Varga's remark that the rooms "are lit strangely" most nearly means that a translated ballad:`,
    options: [`is harder to read than the original was.`, `contains errors that she failed to catch.`, `feels changed to readers of the original.`, `needs printed notes to explain its meaning.`],
    correctAnswer: 2,
    explanation: `The house is the ballad, rebuilt beam for beam, and the rooms look strange only "to anyone who knew them before". In plain terms, a reader who knows the original finds the translation subtly different. Errors are contradicted: the house is the same "in every measurable respect". Difficulty and printed notes are not part of the comparison at all.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Translators of poetry are sometimes told that their task is impossible, and Ilse Varga, who has spent forty years bringing northern ballads into English, does not disagree. A ballad's rhymes cannot cross a border, she says; its music stays home. What she carries over is something else. She compares her method to moving a house by taking it apart: every beam is numbered, shipped, and raised again on new ground, and the result is the same house in every measurable respect. Yet she admits that the wind now strikes it from a different side, and that the rooms, to anyone who knew them before, are lit strangely.

As it is used in the passage, the phrase "its music stays home" most nearly means that a ballad's:`,
    options: [`tunes are sung only in northern villages.`, `readers prefer it in the first language.`, `meaning shifts from one country to another.`, `sound patterns do not survive translation.`],
    correctAnswer: 3,
    explanation: `The phrase restates the clause before the semicolon: the rhymes "cannot cross a border". The "music" is the sound of the verse, and staying home means it is left behind in the original language. Tunes sung in villages take "music" and "home" literally. The passage says nothing of what readers prefer, and it is sound, not meaning, that is lost.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage L ─────────
  {
    question: `Astronomers cannot watch a star being born; the process takes longer than our species has existed. What they can do is survey thousands of gas clouds, each at a different stage, and arrange the snapshots in order. Astrophysicist Noor Haddad likens the work to walking through a forest with no memory of yesterday. No single tree will grow while you watch. But seedlings, saplings, and fallen trunks stand side by side, and a careful walker can read from them the whole life of a tree. The method has a weakness, Haddad concedes: it assumes that every cloud in the sky is following the same path.

In Haddad's comparison, the "seedlings, saplings, and fallen trunks" most nearly stand for:`,
    options: [`gas clouds seen at different stages.`, `astronomers working in different eras.`, `stars of different sizes and colors.`, `photographs taken of a single cloud.`],
    correctAnswer: 0,
    explanation: `Match each part of the image to the real work: the walker is the astronomer, and the trees of different ages standing side by side are the thousands of clouds, "each at a different stage". Photographs of a single cloud reverse the point, because no one cloud can be watched long enough to change. Sizes and colors of stars, and astronomers of different eras, are never mentioned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage M ─────────
  {
    question: `Coach Brandt called it a friendly match, but nobody on the Riverside team was fooled. Dunmore had beaten them four years running, and the Dunmore captain had said in the newspaper that Riverside played "like a team waiting for the bus." Tessa had cut the article out and taped it inside her locker. Now, lacing her boots, she read it one more time. Then she stood, pulled the tape free, folded the clipping into her sock, and jogged out to the field. Whatever happened in the next ninety minutes, she meant to hand it back to him afterward.

The Dunmore captain's remark that Riverside played "like a team waiting for the bus" most nearly means that Riverside's players:`,
    options: [`often arrived late to their matches.`, `played without energy or urgency.`, `traveled long distances to compete.`, `walked off the field before the end.`],
    correctAnswer: 1,
    explanation: `People waiting for a bus stand around with nothing to do, so the comparison says the team played in a slack, idle way. Arriving late and traveling long distances take the bus literally. Leaving the field early is not what waiting looks like, and the passage never reports it.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Coach Brandt called it a friendly match, but nobody on the Riverside team was fooled. Dunmore had beaten them four years running, and the Dunmore captain had said in the newspaper that Riverside played "like a team waiting for the bus." Tessa had cut the article out and taped it inside her locker. Now, lacing her boots, she read it one more time. Then she stood, pulled the tape free, folded the clipping into her sock, and jogged out to the field. Whatever happened in the next ninety minutes, she meant to hand it back to him afterward.

As it is used in the last sentence of the passage, the word "it" most nearly refers to:`,
    options: [`the tape from her locker door.`, `the ball used in the match.`, `the coach's talk to the team.`, `the clipping of the remark.`],
    correctAnswer: 3,
    explanation: `Trace the word backward: the last thing Tessa handles is the clipping she folds into her sock, and "him" is the Dunmore captain whose words are printed on it. She means to return his remark to him after the match. The tape is a nearby noun, but it is only what held the clipping up. No ball or team talk appears in the passage.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Coach Brandt called it a friendly match, but nobody on the Riverside team was fooled. Dunmore had beaten them four years running, and the Dunmore captain had said in the newspaper that Riverside played "like a team waiting for the bus." Tessa had cut the article out and taped it inside her locker. Now, lacing her boots, she read it one more time. Then she stood, pulled the tape free, folded the clipping into her sock, and jogged out to the field. Whatever happened in the next ninety minutes, she meant to hand it back to him afterward.

The statement that "nobody on the Riverside team was fooled" suggests that the players regarded the word "friendly" as:`,
    options: [`accurate, since the two teams got along.`, `insulting, since it mocked their record.`, `misleading, since the result mattered.`, `hopeful, since it promised an easy win.`],
    correctAnswer: 2,
    explanation: `To be "fooled" by a word, the word must hide something, and the next sentences say what: four straight losses and a public insult, which Tessa means to answer. For these players the match is anything but casual. "Accurate" is reversed. The insult comes from the Dunmore captain, not from the coach's word, and nothing suggests an easy win.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── Passage N ─────────
  {
    question: `Two newspapers covered the same vote in the town of Aldergrove last spring. The council had decided, five to four, to sell a strip of the public park to a hotel company. The Aldergrove Courier reported that the council had "surrendered" the land. The Valley Ledger reported that the council had "released" it for development. Both papers gave the same price, the same acreage, and the same vote count. A reader who saw only one of the two headlines, however, would have come away with a very different idea of what had happened that night.

The Courier's use of the word "surrendered" most strongly suggests that the paper viewed the sale as:`,
    options: [`a fair bargain for both sides`, `a routine piece of business`, `a win for the park's defenders`, `a loss the town had suffered`],
    correctAnswer: 3,
    explanation: `Swap "surrendered" for "sold" and the idea that disappears is defeat: people surrender what they are forced to give up. The word presents the sale as a loss. A fair bargain and routine business are what a neutral word would suggest, and a win for the park's defenders is reversed.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Two newspapers covered the same vote in the town of Aldergrove last spring. The council had decided, five to four, to sell a strip of the public park to a hotel company. The Aldergrove Courier reported that the council had "surrendered" the land. The Valley Ledger reported that the council had "released" it for development. Both papers gave the same price, the same acreage, and the same vote count. A reader who saw only one of the two headlines, however, would have come away with a very different idea of what had happened that night.

Compared with "surrendered", the Ledger's word "released" presents the sale as:`,
    options: [`a freeing of land for a useful purpose.`, `a defeat that was forced on the council.`, `a secret deal made with the hotel firm.`, `a mistake the council would soon regret.`],
    correctAnswer: 0,
    explanation: `Something "released" has been let go so that it can be used, and the Ledger adds "for development", so its word makes the sale sound like a sensible opening up of land. A forced defeat is the Courier's view, carried by "surrendered". Neither word hints at secrecy or regret, and both papers report the same open vote.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── Passage O ─────────
  {
    question: `The house on Fennel Lane had belonged to the Abara family for sixty years, and it showed. Paint curled from the shutters. The porch steps sagged in the middle, worn by three generations of feet. To the agent who came to value it, the place was "dated". To Ngozi, who had learned to walk on those steps, it was seasoned, like the iron pan her grandmother had cooked in every day and never once scrubbed clean. She listened politely to the agent's figure. Then she showed him to the gate, and the gate, at least, she had oiled.

Ngozi's choice of "seasoned" in place of the agent's "dated" most strongly suggests that she regards the house's age as:`,
    options: [`a fault that she intends to repair.`, `a reason to accept the agent's price.`, `something that adds to its worth.`, `an embarrassment in front of guests.`],
    correctAnswer: 2,
    explanation: `Both words say the house is old, but a seasoned pan is one that years of use have made better, so Ngozi's word turns age into value. A fault and an embarrassment are what "dated" suggests, which is the agent's view. Accepting the price is contradicted: she shows him to the gate.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── Passage P ─────────
  {
    question: `Popular accounts often say that the cuckoo "tricks" the reed warbler into raising its chick, and that the warbler is "fooled". Behavioral ecologist Tomas Brink prefers plainer verbs. The cuckoo lays an egg that resembles the warbler's; the warbler incubates what is in its nest. Nothing in either bird, Brink points out, corresponds to a plan or a belief. The language of deception is convenient, and he uses it himself in lectures, but he warns that it smuggles a mind into the story. Students who hear that the warbler is fooled soon ask why it does not learn, as though it had been told a lie.

As it is used in the passage, the phrase "smuggles a mind into the story" most nearly means that the language of deception:`,
    options: [`hides the facts of how cuckoos breed.`, `quietly implies that birds think and plan.`, `makes the account more exciting to hear.`, `borrows its ideas from other sciences.`],
    correctAnswer: 1,
    explanation: `To smuggle is to bring something in unnoticed, and what is brought in is "a mind": words such as "tricks" and "fooled" suggest plans and beliefs that, Brink says, neither bird has. The students' question about why the warbler does not learn shows the effect. Hiding the facts confuses smuggling with concealing; the facts are stated plainly. Excitement and borrowing from other sciences are not mentioned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage Q ─────────
  {
    question: `The museum's wall label describes the 1820 portrait of the merchant Josiah Kell as "unflinching". It is an apt word. The painter, a traveling artist named Ruth Avery, was paid by Kell and lodged in his house for the month the work took. She might have been expected to flatter him. Instead she recorded the broken veins in his cheeks, the ink ground into his fingers, and a mouth set as if against an argument he was losing. Kell hung the picture in his front hall for the rest of his life. Whether he saw in it honesty or merely accuracy, nobody thought to ask him.

The label's word "unflinching" most strongly suggests that the portrait:`,
    options: [`shows a merchant who feared no rival.`, `was painted fast and with confidence.`, `has kept its colors for two centuries.`, `records its subject without softening him.`],
    correctAnswer: 3,
    explanation: `The passage explains why the word is apt: Avery "might have been expected to flatter" and instead painted the broken veins and stained fingers. It is the portrait that does not flinch, so the word means it looks at Kell without softening anything. A fearless merchant gives the quality to the wrong person, and Kell appears to be losing an argument. Speed and lasting colors are never mentioned.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The museum's wall label describes the 1820 portrait of the merchant Josiah Kell as "unflinching". It is an apt word. The painter, a traveling artist named Ruth Avery, was paid by Kell and lodged in his house for the month the work took. She might have been expected to flatter him. Instead she recorded the broken veins in his cheeks, the ink ground into his fingers, and a mouth set as if against an argument he was losing. Kell hung the picture in his front hall for the rest of his life. Whether he saw in it honesty or merely accuracy, nobody thought to ask him.

In the last sentence, the contrast between "honesty" and "merely accuracy" most nearly separates:`,
    options: [`a truth about the man from a correct likeness.`, `the painter's intentions from the merchant's.`, `a flattering portrait from a cruel one.`, `the label's praise from the public's view.`],
    correctAnswer: 0,
    explanation: `"Merely" marks accuracy as the lesser thing: a picture can get the veins and fingers right and be no more than a good likeness. "Honesty" is stronger, because it claims the picture tells the truth about what kind of man Kell was. Flattery is ruled out earlier in the passage, and the sentence concerns what Kell saw, not what Avery intended or what the public thinks.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── Passage R ─────────
  {
    question: `The treaty of 1763 between the river towns of Marre and Aubel is usually called a peace. Economic historian Lev Dorn thinks the word too generous. The towns agreed to stop seizing each other's barges, and for forty years they kept to it. They did not, however, trade. Marre's merchants shipped south, Aubel's north, and the bridge between the towns carried so little traffic that grass grew on it. Dorn calls the arrangement a truce that forgot to end. Neither side forgave anything. Each simply found that leaving the other alone cost less than fighting.

Dorn most likely considers the word "peace" "too generous" because the word suggests:`,
    options: [`a war more violent than the real one.`, `a goodwill the towns never felt.`, `an agreement that was quickly broken.`, `a victory of one town over the other.`],
    correctAnswer: 1,
    explanation: `Swap "peace" for Dorn's own word, "truce", and what is lost is friendship: a peace implies that the two sides were reconciled. The passage denies it, since the towns did not trade and "neither side forgave anything". A quickly broken agreement is contradicted by the forty years it held. No victory is described, and the word "peace" says nothing about how violent the fighting had been.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The treaty of 1763 between the river towns of Marre and Aubel is usually called a peace. Economic historian Lev Dorn thinks the word too generous. The towns agreed to stop seizing each other's barges, and for forty years they kept to it. They did not, however, trade. Marre's merchants shipped south, Aubel's north, and the bridge between the towns carried so little traffic that grass grew on it. Dorn calls the arrangement a truce that forgot to end. Neither side forgave anything. Each simply found that leaving the other alone cost less than fighting.

As it is used in the passage, the phrase "a truce that forgot to end" most nearly describes:`,
    options: [`a treaty that both towns soon broke.`, `a war whose cause nobody could recall.`, `a pause in conflict that simply went on.`, `a friendship that deepened with time.`],
    correctAnswer: 2,
    explanation: `A truce is a temporary stop in fighting, and one that "forgot to end" is a stop that kept going: forty years without attacks. A broken treaty is contradicted, because the towns "kept to it". Deepening friendship is reversed by "neither side forgave anything", and the forgotten cause of a war takes "forgot" literally.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  // ───────── Passage S ─────────
  {
    question: `The first trial of the new wheat variety was small: twelve plots on a single research farm, watched for one season. Yields in the test plots ran about eight percent above those of the standard variety. Agronomist Felipe Duarte, who led the trial, called the result promising and declined to call it anything more. One season cannot separate a better seed from a lucky summer, he wrote, and twelve plots cannot stand in for the range of soils on working farms. He has asked for three more years and sixty more plots. Seed companies, he notes dryly, have asked for the seed.

Duarte's choice of the word "promising", and his refusal to go further, most strongly suggests that he regards the result as:`,
    options: [`disappointing but still of some use.`, `certain to be repeated on other farms.`, `too slight to be worth any attention.`, `encouraging but not yet established.`],
    correctAnswer: 3,
    explanation: `"Promising" looks ahead: something good may come, but it has not yet arrived, and Duarte's reasons (one season, twelve plots) explain why he stops there. "Certain to be repeated" is too strong and is exactly what he says cannot be known. "Disappointing" points the wrong way for an eight percent gain, and he asks for three more years, so he does think the result deserves attention.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The first trial of the new wheat variety was small: twelve plots on a single research farm, watched for one season. Yields in the test plots ran about eight percent above those of the standard variety. Agronomist Felipe Duarte, who led the trial, called the result promising and declined to call it anything more. One season cannot separate a better seed from a lucky summer, he wrote, and twelve plots cannot stand in for the range of soils on working farms. He has asked for three more years and sixty more plots. Seed companies, he notes dryly, have asked for the seed.

The word "dryly" most strongly suggests that Duarte regards the seed companies' request with:`,
    options: [`mild amusement at their hurry.`, `bitter anger at their greed.`, `sincere thanks for their trust.`, `complete lack of any interest.`],
    correctAnswer: 0,
    explanation: `A dry remark is quiet and ironic. Duarte has asked for more years and more plots while the companies have asked for the seed itself, and he reports that mismatch without comment. "Bitter anger" is too strong for a dry tone, and "sincere thanks" misses the irony. He bothers to note the request, so he is not indifferent to it.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── Passage T ─────────
  {
    question: `Every evening at six, Mr. Halloran walked his terrier past our gate, and every evening my brother Davy was waiting. Davy was seven and had decided the dog was his. He did not ask to pet it. He trailed it, ten steps behind, all the way to the corner and back, narrating its adventures in a whisper. Mr. Halloran never turned around. But I noticed that he had begun to walk more slowly on our stretch of road, and that on wet evenings, when Davy was kept indoors, he lingered at our gate a full minute, studying the sky, before moving on.

The narrator's use of the word "trailed" mainly emphasizes that Davy:`,
    options: [`led the terrier along the road.`, `followed the dog from a distance.`, `dragged his feet out of boredom.`, `was losing a race with the dog.`],
    correctAnswer: 1,
    explanation: `Swap "trailed" for "walked with" and the lost idea is distance: Davy stays "ten steps behind" and never asks to pet the dog. Leading the terrier is reversed. Losing a race is another sense of "trailing" (being behind in a contest), and boredom is contradicted by a boy who whispers the dog's adventures as he goes.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Every evening at six, Mr. Halloran walked his terrier past our gate, and every evening my brother Davy was waiting. Davy was seven and had decided the dog was his. He did not ask to pet it. He trailed it, ten steps behind, all the way to the corner and back, narrating its adventures in a whisper. Mr. Halloran never turned around. But I noticed that he had begun to walk more slowly on our stretch of road, and that on wet evenings, when Davy was kept indoors, he lingered at our gate a full minute, studying the sky, before moving on.

The narrator's use of the word "lingered" most strongly suggests that Mr. Halloran:`,
    options: [`was too tired to keep on walking.`, `was anxious about the coming rain.`, `was hoping that Davy would appear.`, `was waiting to speak to the narrator.`],
    correctAnswer: 2,
    explanation: `To linger is to stay longer than one needs to. Mr. Halloran does it only at this gate and only on evenings when Davy is kept indoors, and he has already slowed his walk on this stretch, so the word suggests he is waiting for the boy. Worry about rain takes "studying the sky" at face value and does not explain why he stops here. Tiredness and a wish to speak to the narrator have no support.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${TRANSLATOR_PASSAGE}

As it is used in the passage, the word "poor" most nearly means:`,
    options: [`low in quality.`, `hard to understand.`, `small and plain.`, `deserving of pity.`],
    correctAnswer: 2,
    explanation: `The colon explains the word: "bread, snow, dog, door" is a short list of everyday words, and the next sentence calls the English version "just as bare." So "poor" means that the poems use few, plain words. It is not a judgment of quality, since the reviewers admire the result, and nothing suggests that such simple words are hard to understand or pitiful.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${TRANSLATOR_PASSAGE}

Lund's statement that "she had put some things back" most strongly suggests that she believed her changes:`,
    options: [`restored what a word-for-word version would have lost.`, `corrected mistakes that Varga had made in the poems.`, `undid most of the changes that the scholar had listed.`, `gave English readers more than Varga's readers had.`],
    correctAnswer: 0,
    explanation: `The example of "door" shows what she means. Readers of the original hear the evening hour in the word, a literal English version drops it, and setting the poems at dusk returns it. She is answering the charge of "taking liberties," so "put back" does not mean that she reversed her own changes. The passage never says that Varga made mistakes, and giving back what his readers already heard is not giving more.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${TRANSLATOR_PASSAGE}

By saying that Lund "had a professional's vanity on the point," the author most nearly means that she:`,
    options: [`worried about how she appeared to the public.`, `thought that scholars knew less than she did.`, `was tired of being asked to explain her work.`, `wanted the poem to solve the problem itself.`],
    correctAnswer: 3,
    explanation: `"The point" is the use of notes, which she thought "an admission of defeat." Her vanity is the pride of a skilled worker who will not lean on an explanation outside the poem, and the next sentence shows what she did "instead." Concern about her appearance takes "vanity" in its everyday sense. The scholar enters only later, and nothing says that she was tired of explaining.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-words-in-context-act')
