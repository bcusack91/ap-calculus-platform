/**
 * Exit-quiz pool for the ACT Reading lesson Details & Relationships (stated details,
 * EXCEPT/NOT questions, sequence of events, cause and effect, comparisons, paraphrase
 * matching), written from the 3-part lesson and tagged by exam-yield tier (see
 * ../lesson-built.ts). Every item carries its own original passage; items that share
 * a passage repeat it in full.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const MARSH_PASSAGE = `Each autumn, the salt marsh at Penrow lost more of its grass to bare mud along the creeks, and for years the local naturalists blamed the crabs. The crabs were easy to blame. They dig, and wherever the grass was gone, their burrows were everywhere. In 2014 Halvard Nyquist fenced off ten plots so that no crab could enter them, and waited. Grass died in the fenced plots nearly as fast as it died outside.

Nyquist's next experiment concerned the water. Farms upstream had doubled their use of fertilizer since 1990, and the creeks now carried far more nitrogen than the marsh had ever received. Grass given extra nitrogen in his greenhouse grew taller and greener than any in the marsh. It also put down only a third as many roots. A plant that can find its food at the surface, Nyquist explained, does not go looking for it.

Roots are what hold a creek bank together. In the marsh, banks with few roots slumped into the channel at the highest tides of autumn, carrying the tall grass with them, and left the soft, open mud that crabs prefer for digging. The burrows, in other words, had come afterward. Nyquist does not claim that the crabs are harmless; a bank riddled with holes, he notes, probably crumbles sooner when the next high tide comes. But a marsh that lost its crabs tomorrow would go on losing its grass, and one whose creeks ran clean might well keep both.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — Finding Stated Details ─────────────────────────
  {
    question: `Glass frogs, found in the rainforests of Central and South America, have translucent skin on their undersides through which their hearts and digestive organs can be seen. During the day, they sleep on the undersides of leaves. A 2022 study found that a sleeping glass frog hides most of its red blood cells in its liver, which makes its body up to twice as transparent.

According to the passage, what makes a sleeping glass frog more transparent?`,
    options: [
      `Slowing its heartbeat while it sleeps through the day`,
      `Storing most of its red blood cells in its liver`,
      `Resting on the undersides of rainforest leaves`,
      `Shedding pigment from the skin on its underside`,
    ],
    correctAnswer: 1,
    explanation: `The last sentence states the answer: hiding most of its red blood cells in its liver makes the frog up to twice as transparent. The passage mentions where the frog sleeps but does not say that resting on leaves changes its transparency. Nothing in the passage mentions a slowed heartbeat or shed pigment, so those choices require information the passage does not give.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The 1904 world's fair in St. Louis introduced millions of visitors to new technologies. Fairgoers could ride an elevated moving walkway, watch early films in a darkened hall, and see a wireless telegraph tower send messages across the grounds. Food vendors also sold iced tea, which was popular during the hot summer months.

The passage mentions all of the following as attractions at the fair EXCEPT:`,
    options: [
      `an elevated walkway that moved visitors along.`,
      `films shown to audiences in a darkened hall.`,
      `a balloon ride that rose above the grounds.`,
      `a tower that sent wireless telegraph messages.`,
    ],
    correctAnswer: 2,
    explanation: `The second sentence lists the moving walkway, the films in a darkened hall, and the wireless telegraph tower, so each of those is stated. A balloon ride appears nowhere in the passage. On a detail question, the answer must be checked against what the passage actually says rather than what a fair of that era might plausibly have offered.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Monarch butterflies that hatch in late summer do something their parents never did: they fly south. Millions travel up to 3,000 miles from Canada and the northern United States to a few mountain forests in central Mexico. There they cluster on fir trees so thickly that branches sometimes bend under the weight. The butterflies rest through the winter and start north again in March.

According to the passage, the monarchs spend the winter:`,
    options: [
      `clustered on fir trees in Mexican mountain forests.`,
      `flying between Canada and the northern United States.`,
      `resting in forests along the Canadian border.`,
      `hatching a new generation in northern fields.`,
    ],
    correctAnswer: 0,
    explanation: `The passage says the monarchs reach mountain forests in central Mexico, "cluster on fir trees" there, and "rest through the winter." Canada and the northern United States are where the trip starts, so the two choices that name them put a real detail in the wrong place. Hatching happens in late summer, before the flight south.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Mr. Calloway's shop sold clocks, but what I remember is the noise. Forty of them ticked on the walls, no two in step, and on the hour they rang one after another for a full minute. He paid me a dollar every Saturday to wind them. The tall ones needed a brass key that he kept on a nail by the door; the small ones I wound with my fingers. He never let me touch the watch in the glass case, which had been his mother's.

According to the passage, the brass key was used to:`,
    options: [
      `open the glass case.`,
      `lock the shop's door.`,
      `set his mother's watch.`,
      `wind the tall clocks.`,
    ],
    correctAnswer: 3,
    explanation: `The fourth sentence says the tall clocks "needed a brass key" for winding. The key hung on a nail by the door, but the passage never says it locked the door, so that choice uses the right words with the wrong meaning. The glass case and the mother's watch appear only as things the narrator was not allowed to touch.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A honeybee hive has three kinds of bees. The single queen lays all the eggs, as many as 2,000 a day. Workers, which are female, build the wax comb, feed the young, guard the entrance and gather nectar. The few hundred drones are male; they do no work in the hive and exist only to mate with a queen.

According to the passage, worker bees do all of the following EXCEPT:`,
    options: [
      `build the wax comb.`,
      `guard the entrance.`,
      `lay the hive's eggs.`,
      `gather the nectar.`,
    ],
    correctAnswer: 2,
    explanation: `The third sentence lists the workers' jobs: building comb, feeding the young, guarding the entrance and gathering nectar. The second sentence gives egg laying to the queen alone, so it is the one task workers do not do. The three other choices are stated, which makes them wrong answers on an EXCEPT question.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The Tamsin County Fair began in 1903 as a one-day livestock show. Today it runs for a week and draws 60,000 visitors. Children show goats and rabbits they have raised, bakers enter pies in a judged contest, and a local club runs tractor pulls every evening. The fair ended its fireworks show in 2018 after a dry summer raised the risk of grass fires.

The passage mentions all of the following as part of the fair today EXCEPT:`,
    options: [
      `a fireworks show at night.`,
      `a contest for judging pies.`,
      `animals shown by children.`,
      `tractor pulls in the evening.`,
    ],
    correctAnswer: 0,
    explanation: `The third sentence states the animals, the pie contest and the tractor pulls as things that happen at the fair now. Fireworks are mentioned, but the passage says the fair "ended its fireworks show in 2018", so they are not part of the fair today. Marking fireworks as stated because the word appears is the trap; the full sentence says the opposite.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `When Port Elara opened its first public school in 1856, attendance was voluntary, and fewer than half of the town's children enrolled. Most who stayed away worked on the docks or in the fish-packing sheds. In 1871 the town made schooling compulsory until age twelve, but the rule was barely enforced until 1880, when the council hired two officers to visit the homes of absent pupils. Within three years, enrollment had passed 90 percent.

According to the passage, the attendance rule began to be seriously enforced when:`,
    options: [
      `the town opened its first public school.`,
      `schooling became compulsory until age twelve.`,
      `enrollment passed 90 percent of children.`,
      `the council hired officers to visit homes.`,
    ],
    correctAnswer: 3,
    explanation: `The rule "was barely enforced until 1880, when the council hired two officers to visit the homes of absent pupils." Making school compulsory in 1871 created the rule but did not enforce it, so that choice is a real detail from the wrong time. Enrollment passing 90 percent came after enforcement, and the school's opening in 1856 came before there was any rule.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The mural on the Delgado Street underpass is usually credited to Ruben Ibarra, who designed it in 1974. Ibarra, however, painted only the central figure, a woman holding a sheaf of wheat. The background of fields and mountains was filled in by forty students from a nearby high school, working from his sketches on weekends. When the paint faded in the 1990s, it was one of those former students, Celia Montoya, who organized the restoration.

According to the passage, the mural's background was painted by:`,
    options: [
      `Ruben Ibarra, working from sketches.`,
      `students from a nearby high school.`,
      `Celia Montoya, during the restoration.`,
      `forty artists hired by the city.`,
    ],
    correctAnswer: 1,
    explanation: `The third sentence says the background "was filled in by forty students from a nearby high school." Ibarra painted only the central figure; the sketches were his, but the students worked from them, so that choice gives the work to the wrong person. Montoya organized the later restoration, and the number forty describes students, not hired artists.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Aunt Wen ran her kitchen like a ship. My cousin Bao chopped, because he was patient; I washed rice, because I was not. Nobody but Aunt Wen touched the wok. She seasoned by smell, never by spoon, and she tasted nothing until it reached the table, a habit that horrified my mother, who tasted everything twice. When the meal was served, Aunt Wen ate standing by the stove, watching our faces, and sat down only after each of us had taken a second helping.

According to the passage, Aunt Wen did all of the following EXCEPT:`,
    options: [
      `season the food by its smell.`,
      `taste the food as it cooked.`,
      `eat while standing at the stove.`,
      `do all the cooking at the wok.`,
    ],
    correctAnswer: 1,
    explanation: `Aunt Wen "tasted nothing until it reached the table", so tasting during cooking is the one thing she did not do; it was the narrator's mother who tasted everything twice. Seasoning by smell and eating by the stove are stated outright, and "Nobody but Aunt Wen touched the wok" means she did all the wok cooking. Choosing the tasting detail for her confuses two people.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Wood frogs survive northern winters by freezing. As ice begins to form on a frog's skin, its liver floods the body with glucose, a sugar that keeps the water inside the cells from freezing even while the fluid between the cells turns solid. The heart stops, and breathing ceases. Up to two-thirds of the water in the frog's body may become ice. If more than that freezes, or if the temperature falls much below minus 18 degrees Celsius, the cells themselves are damaged and the frog dies. In spring the frog thaws from the inside out, and its heart restarts within hours.

According to the passage, glucose protects a freezing wood frog by:`,
    options: [
      `preventing ice from forming on the frog's skin.`,
      `turning the fluid between its cells into ice.`,
      `restarting the heart once the frog has thawed.`,
      `keeping the water within its cells from freezing.`,
    ],
    correctAnswer: 3,
    explanation: `The second sentence says glucose "keeps the water inside the cells from freezing." Ice does form on the skin, and that is what sets off the release of glucose, so "preventing ice from forming on the frog's skin" is contradicted. The fluid between the cells does turn solid, but the passage presents that as happening in spite of the glucose, not because of it. The heart restarting is a later event that the passage does not connect to glucose.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Wood frogs survive northern winters by freezing. As ice begins to form on a frog's skin, its liver floods the body with glucose, a sugar that keeps the water inside the cells from freezing even while the fluid between the cells turns solid. The heart stops, and breathing ceases. Up to two-thirds of the water in the frog's body may become ice. If more than that freezes, or if the temperature falls much below minus 18 degrees Celsius, the cells themselves are damaged and the frog dies. In spring the frog thaws from the inside out, and its heart restarts within hours.

The passage indicates that all of the following happen to a wood frog that survives the winter EXCEPT:`,
    options: [
      `the water inside its cells turns to ice.`,
      `the fluid between its cells becomes solid.`,
      `its heart stops beating for a time.`,
      `its breathing comes to a halt.`,
    ],
    correctAnswer: 0,
    explanation: `The stopped heart, the halted breathing and the solid fluid between the cells are all stated as part of normal freezing. Water inside the cells is what glucose keeps from freezing, and the passage says that when the cells themselves are damaged the frog dies, so a surviving frog's cells do not freeze. The trap is treating "inside the cells" and "between the cells" as the same detail.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The town of Aldous is often said to have banned automobiles in 1908. The record is more complicated. That year the council voted only to bar cars from Market Street on Saturdays, when farmers' horses crowded the square. A broader ban was proposed in 1910 by the mayor, a carriage maker, but it failed by one vote. Cars were in fact never barred from the town as a whole, and by 1915 Aldous had a garage, a gasoline pump, and a council member who sold tires.

According to the passage, the measure that the council approved in 1908:`,
    options: [
      `banned automobiles from every street in the town.`,
      `was put forward by a mayor who built carriages.`,
      `kept cars off one street on one day of the week.`,
      `fell short of passing by a margin of one vote.`,
    ],
    correctAnswer: 2,
    explanation: `In 1908 the council "voted only to bar cars from Market Street on Saturdays", which is one street on one day. A ban on every street is the popular story that the passage corrects: cars "were in fact never barred from the town as a whole." The mayor's proposal and the one-vote failure both belong to the broader ban of 1910, so those choices attach real details to the wrong year.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The Castellan Glacier has been photographed from the same rock ledge every August since 1921. Glaciologists prize the series, but its origin was accidental. Hugo Steiner, a hotel owner, took the first pictures to advertise the view from his terrace. When the glacier's edge crept back from the frame, he kept photographing, by his own account out of stubbornness. It was his daughter Liesl who, in 1954, first laid the prints side by side and measured the retreat, and who mailed her figures to a university that had never heard of her.

According to the passage, the photographs were first used to study the glacier's retreat when:`,
    options: [
      `Hugo Steiner began taking them from a rock ledge.`,
      `the edge of the glacier crept back out of the frame.`,
      `a university wrote to ask the family for its figures.`,
      `Liesl Steiner set the prints together and measured.`,
    ],
    correctAnswer: 3,
    explanation: `The last sentence says Liesl "first laid the prints side by side and measured the retreat" in 1954. Hugo took the first pictures to advertise his hotel, not to study anything, and when the edge crept back he simply kept photographing. The university never asked for anything; Liesl mailed her figures to people who "had never heard of her", so that choice reverses who contacted whom.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2 — Sequence and Cause ─────────────────────────
  {
    question: `The Ridgeway Bridge, completed in 1938, was the first suspension bridge in the state built entirely with locally produced steel. Engineers had originally planned a stone arch design, but a survey revealed that the riverbed was too soft to support heavy piers. The suspension design instead carried the bridge's weight to two towers set on bedrock along the banks.

According to the passage, the engineers abandoned the stone arch design because:`,
    options: [
      `locally produced steel cost less than stone shipped from elsewhere.`,
      `a stone arch could not have spanned the full width of the river.`,
      `the towers on the riverbanks could not be anchored to bedrock.`,
      `the riverbed was too soft to support the heavy piers it needed.`,
    ],
    correctAnswer: 3,
    explanation: `The second sentence states the reason directly: the survey found the riverbed too soft for heavy piers. The passage never compares the cost of steel and stone or mentions the river's width. It says the towers were set on bedrock, so the claim that they could not be anchored there contradicts the passage.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Marcus unlocked the door of the empty classroom where he would begin teaching on Monday. Twenty years earlier, he had sat in the third row of this same room, failing algebra, until Mr. Okafor had started staying after school to tutor him. By the time Marcus graduated, he had decided to become a teacher himself. Now, setting a stack of textbooks on the desk, he noticed that someone had left a note: "Welcome back. —R. Okafor."

Which event happens first chronologically?`,
    options: [
      `Marcus decides that he will become a teacher.`,
      `Mr. Okafor begins tutoring Marcus after school.`,
      `Marcus unlocks the door of the empty classroom.`,
      `Marcus finds a welcome note left on the desk.`,
    ],
    correctAnswer: 1,
    explanation: `"Twenty years earlier" and the past perfect "had started" place the tutoring in the flashback, before Marcus graduated and decided to teach. His decision came by graduation, after the tutoring had begun. Unlocking the classroom is told first, but it and the note belong to the present, the latest part of the timeline.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In the 1920s, the Tallis Shoe Company moved its factory from Brenner to the town of Oakfield, forty miles south. The company's owner explained the decision in a letter to his workers: Oakfield had just been connected to the railroad, and Brenner had not. Shipping shoes by rail cost a third of what it cost by truck. Nearly two hundred Brenner families followed the factory south.

According to the passage, the company moved to Oakfield because Oakfield:`,
    options: [
      `had a connection to the railroad.`,
      `was home to two hundred families.`,
      `offered lower wages for workers.`,
      `was forty miles nearer its buyers.`,
    ],
    correctAnswer: 0,
    explanation: `The owner's letter gives the reason: Oakfield had just been connected to the railroad, and rail shipping cost a third as much. The two hundred families moved because of the factory, so that choice reverses cause and effect. Wages and buyers are never mentioned; forty miles is only the distance between the towns.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Before a new coin enters circulation, it passes through several hands. An artist first sketches the design, and a committee approves it. A sculptor then carves a large clay model, which a machine shrinks to coin size and cuts into a steel stamp. Only after test coins have been struck and weighed does full production begin.

According to the passage, which step comes immediately after the committee approves the design?`,
    options: [
      `An artist sketches the design.`,
      `A machine cuts a steel stamp.`,
      `A sculptor carves a clay model.`,
      `Test coins are struck and weighed.`,
    ],
    correctAnswer: 2,
    explanation: `The word "then" in the third sentence places the sculptor's clay model directly after the committee's approval. The sketch comes before the approval, not after it. The steel stamp and the test coins do come later, but other steps stand between them and the approval, and the stem asks for the step that follows immediately.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Leaves are green because they are full of chlorophyll, the pigment that captures sunlight. In autumn, as days shorten and nights turn cool, trees stop making chlorophyll, and the green fades. Yellow and orange pigments that were in the leaf all summer, hidden by the green, then show through. Red is different: some trees make red pigment fresh in the fall, most strongly when sunny days are followed by cold nights.

According to the passage, leaves turn yellow in autumn because:`,
    options: [
      `trees make fresh yellow pigment on cool nights.`,
      `sunny days are followed by a run of cold nights.`,
      `chlorophyll captures less of the autumn sunlight.`,
      `fading green uncovers pigments already present.`,
    ],
    correctAnswer: 3,
    explanation: `The yellow pigments "were in the leaf all summer, hidden by the green", and they show once the chlorophyll fades. Fresh pigment made in the fall is what the passage says about red, not yellow, and sunny days followed by cold nights also belongs to red, so both choices attach the wrong cause. The passage says trees stop making chlorophyll; it does not say chlorophyll captures less light.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The bus dropped Oksana at the end of the gravel road just as the porch light came on. She had not seen the farmhouse since the funeral, and she had sworn then that she would not come back. But in March her brother had written that the roof was failing, and in April he had written again, this time enclosing a photograph of their mother's piano under a tarp. She had bought the ticket the next morning. Now she lifted her bag and started up the road.

According to the passage, Oksana bought her bus ticket:`,
    options: [
      `on the morning after she attended the funeral.`,
      `as soon as she learned that the roof was failing.`,
      `the morning after her brother's second letter.`,
      `shortly before the porch light was switched on.`,
    ],
    correctAnswer: 2,
    explanation: `"The next morning" follows the April letter, the second one, which enclosed the photograph of the piano. The news about the roof came in the first letter, in March, and did not move her to buy a ticket. The funeral is the earliest event, when she swore not to return, and the porch light belongs to her arrival at the end of the trip.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When wolves were returned to the Sorrel Range in 1996, elk stopped lingering in the open river valleys, where they were easiest to hunt. With fewer elk browsing there, young willows and aspens along the banks grew tall for the first time in decades. Beavers, which eat willow and build with it, moved back into the streams. Their dams created ponds, and the ponds in turn drew ducks, frogs and fish that had been scarce for half a century.

According to the passage, willows along the riverbanks grew tall because:`,
    options: [
      `beavers built dams that formed new ponds.`,
      `fewer elk were feeding in the valleys.`,
      `wolves no longer hunted in the valleys.`,
      `ducks, frogs and fish had become scarce.`,
    ],
    correctAnswer: 1,
    explanation: `The second sentence gives the cause: "With fewer elk browsing there", the young trees grew tall. The beaver dams came after the willows grew, so that choice reverses the order of the chain. The wolves did hunt in the valleys, which is why the elk left, and the ducks, frogs and fish returned at the end of the chain.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Coral gets most of its food from algae that live inside its tissues and give it its color. When seawater stays unusually warm for several weeks, the algae begin producing compounds that are toxic to the coral, and the coral expels them. Without the algae the coral turns white, a condition called bleaching. A bleached coral is not dead; it is starving. If the water cools within a month or two, algae return and the coral recovers. If not, the coral dies, and seaweed soon covers the skeleton.

According to the passage, coral expels its algae because the algae:`,
    options: [
      `start making substances that harm the coral.`,
      `have turned the tissues of the coral white.`,
      `stop supplying food once the water warms.`,
      `are being crowded out by growing seaweed.`,
    ],
    correctAnswer: 0,
    explanation: `In warm water the algae "begin producing compounds that are toxic to the coral, and the coral expels them", and toxic compounds are substances that harm it. Turning white is the result of losing the algae, so that choice reverses cause and effect. The coral starves after the algae are gone, not before, and seaweed arrives only once the coral has died.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In 2019, the town of Pell Harbor closed its waterfront street to cars on weekends. That summer, sales at the street's restaurants rose by about 15 percent. The same summer, however, a new ferry began bringing day-trippers from the city, and many of the restaurants had added outdoor seating that spring. The town's business association credits the car ban for the increase, but an economist who studied the change wrote only that the ban "may have contributed" to it.

Which statement about the rise in restaurant sales is best supported by the passage?`,
    options: [
      `The car ban was the only reason that restaurant sales rose.`,
      `The ferry, not the car ban, was proven to cause the rise.`,
      `The car ban may have been one of several causes of the rise.`,
      `The rise in restaurant sales led the town to ban the cars.`,
    ],
    correctAnswer: 2,
    explanation: `The passage names three changes that came the same summer and quotes an economist saying only that the ban "may have contributed," so the ban is at most one possible cause. Calling it the only reason adopts the business association's claim and ignores the ferry and the new seating. Nothing proves the ferry was the cause either, and the ban came before the sales rose, so the sales could not have led to it.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Ilse signed the lease on the bakery the same week her mother's letter arrived, though she did not open the letter until the ovens were installed a month later. By then she had already hired Tomasz, the baker who had trained her in Gdansk, and had quarreled with him twice about the bread. The letter, when she finally read it, said only that her mother had sold the house in the autumn and was coming to live above the shop. Ilse read it standing in flour up to her wrists, the morning before the doors first opened.

Which of the following events happened first?`,
    options: [
      `Ilse signs the lease on the bakery.`,
      `Ilse hires Tomasz to bake for her.`,
      `Ilse's mother sells the house.`,
      `The ovens are installed in the bakery.`,
    ],
    correctAnswer: 2,
    explanation: `The letter reports that the mother "had sold the house", so the sale was finished before the letter was written, and the letter arrived the same week the lease was signed. Hiring Tomasz came after the lease and before the ovens, which went in a month later. The sale is told last in the passage, which is why it is easy to place last on the timeline.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Historians long held that the Maren textile mills failed in the 1890s because cheaper cloth arrived from overseas. Economist Dalia Okonkwo's study of the mills' own ledgers tells a different story. Imported cloth, she found, undersold Maren cloth for only two years of the decade. The lasting damage came from the mill owners themselves, who had paid out nearly all profits to shareholders through the 1880s and so entered the lean years with forty-year-old looms and no cash to replace them. Mills in neighboring Pruett, which had reinvested, faced the same imports and survived.

According to Okonkwo, the Maren mills failed mainly because:`,
    options: [
      `imported cloth undersold theirs through the 1890s.`,
      `shareholders withdrew their money in the lean years.`,
      `mills in Pruett drew away most of their customers.`,
      `their owners had not put profits into new machines.`,
    ],
    correctAnswer: 3,
    explanation: `Okonkwo traces "the lasting damage" to owners who paid out nearly all profits and were left with forty-year-old looms and no cash to replace them, which is a failure to reinvest. Imports are the historians' older explanation, and she found they undersold Maren cloth for only two years. The shareholders received profits in the 1880s rather than withdrawing money later, and Pruett is a comparison case, not a rival that took customers.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The village of Sant Aubin lost half its population between 1950 and 1980, and visitors are usually told that the closing of the slate quarry drove people away. The parish records suggest otherwise. Families had been leaving steadily since the late 1940s, when a paved road first made it possible to work in the city and when the village school stopped teaching beyond age eleven. The quarry did not close until 1968. By then it employed nine men, down from two hundred; it shut because there was no one left to work it.

According to the passage, the quarry closed because:`,
    options: [
      `the village no longer had enough workers for it.`,
      `a paved road let buyers get slate from the city.`,
      `the school stopped teaching children past eleven.`,
      `half the village had moved away by the year 1950.`,
    ],
    correctAnswer: 0,
    explanation: `The last sentence states it: the quarry "shut because there was no one left to work it." The road and the school are given as reasons families left, not as reasons the quarry closed, and the passage says nothing about buying slate elsewhere. The population fell by half between 1950 and 1980, not by 1950. The passage turns the usual story around: people leaving closed the quarry.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3 — Comparisons and Paraphrase ─────────────────────────
  {
    question: `Two nineteenth-century naturalists studied the same marsh. Abel Crane, a schoolteacher, visited only on weekends but counted every bird he saw, filling forty notebooks with numbers. Hattie Moss lived at the marsh's edge and rarely counted anything; instead, she wrote long descriptions of how the birds behaved through each season. Both left their papers to the county library, where historians now use Crane's notebooks to track population changes and Moss's journals to understand how the birds lived.

Which statement best describes a difference between Crane and Moss?`,
    options: [
      `Crane described behavior, while Moss kept careful bird counts.`,
      `Crane left his papers to the library, while Moss kept hers private.`,
      `Crane lived beside the marsh, while Moss visited on weekends.`,
      `Crane recorded numbers, while Moss described how birds behaved.`,
    ],
    correctAnswer: 3,
    explanation: `Crane filled notebooks with counts, while Moss, "instead," wrote descriptions of behavior, which is the contrast the passage draws. One choice swaps their methods and another swaps where they lived, since Moss lived at the marsh and Crane visited on weekends. The passage says both left their papers to the library, so neither kept them private.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Alligators and crocodiles are easy to confuse, but a few features tell them apart. An alligator has a broad, rounded snout shaped like the letter U, and when its mouth is closed, its lower teeth are hidden. A crocodile has a narrower, pointed snout shaped like a V, and its lower teeth show even when its mouth is shut. Alligators live mostly in fresh water, while crocodiles tolerate salt water as well.

According to the passage, a crocodile differs from an alligator in that a crocodile has:`,
    options: [
      `a broad, rounded snout.`,
      `lower teeth that stay visible.`,
      `a home in fresh water only.`,
      `a mouth that hides its teeth.`,
    ],
    correctAnswer: 1,
    explanation: `The passage says a crocodile's "lower teeth show even when its mouth is shut." The broad, rounded snout and the hidden teeth are the alligator's traits, swapped onto the crocodile. Crocodiles tolerate salt water as well as fresh, so "fresh water only" contradicts the passage.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Jonah had practiced the speech in front of the bathroom mirror every night for a week. Even so, when the principal called his name, his knees felt like water. He gripped both sides of the podium, looked at the back wall instead of the faces, and got through the first page without hearing a word he said. Only when the audience laughed at his joke about the cafeteria did he look down and find his mother in the third row.

According to the passage, Jonah prepared for the speech by:`,
    options: [
      `reading it aloud to his mother.`,
      `telling jokes in the cafeteria.`,
      `rehearsing nightly at a mirror.`,
      `studying faces in the audience.`,
    ],
    correctAnswer: 2,
    explanation: `"Practiced the speech in front of the bathroom mirror every night" is reworded as rehearsing nightly at a mirror. His mother is in the audience, but the passage never says he read the speech to her. The cafeteria is the subject of his joke, and he avoided the faces by looking at the back wall.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Two towns on the Hale River took different paths after their sawmills closed. Kellan turned its empty mill into a museum and now depends on summer tourists. Westbrook, ten miles downstream, sold its mill site to a company that builds boat engines, and most of its residents work there year-round. Both towns, though, have kept the annual log-rolling contest that their mill workers started a century ago.

According to the passage, Kellan and Westbrook are alike in that both:`,
    options: [
      `still hold a log-rolling contest.`,
      `depend on tourists in summer.`,
      `turned a mill into a museum.`,
      `build engines used in boats.`,
    ],
    correctAnswer: 0,
    explanation: `The last sentence begins "Both towns" and names the one thing they share: the annual log-rolling contest. Summer tourists and the museum belong only to Kellan, and the engine company belongs only to Westbrook. Each wrong choice is true of one town, so none can be a similarity.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A sloth moves so slowly that algae grow in its fur, tinting it green. The color helps the animal blend into the leaves, hiding it from eagles overhead. A sloth comes down from its tree only about once a week, and on the ground it can barely crawl. In water, surprisingly, it swims well, using its long arms.

The passage states that a sloth's green color:`,
    options: [
      `comes from the leaves that it eats.`,
      `helps it move through the water.`,
      `appears only when it is on the ground.`,
      `makes it harder for eagles to see.`,
    ],
    correctAnswer: 3,
    explanation: `The color "helps the animal blend into the leaves, hiding it from eagles", which means eagles have a harder time seeing it. The green comes from algae in the fur, not from eating leaves. Swimming and the ground are separate details about how the sloth moves, and the passage does not connect either one to its color.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Early in her career, the composer Lidia Farkas wrote for huge orchestras; her first symphony calls for more than a hundred players and lasts ninety minutes. After a long illness in her fifties, her music changed. The late works are written for three or four instruments, rarely run past ten minutes, and are full of silences. Farkas herself denied that the illness explained the change. She said she had simply learned what she could leave out.

According to the passage, compared with her early music, Farkas's late works are:`,
    options: [
      `longer and written for more players.`,
      `shorter but written for full orchestra.`,
      `shorter and written for fewer players.`,
      `longer but written for fewer players.`,
    ],
    correctAnswer: 2,
    explanation: `The early symphony needs more than a hundred players and lasts ninety minutes; the late works use three or four instruments and rarely pass ten minutes. That is shorter and for fewer players. "Longer and written for more players" reverses both traits, and the other two each get one trait right and one wrong, so check both halves of a comparison.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Anthropologist Sefa Tuilagi spent two years studying how fishing crews on the island of Motu divide their catch. She expected the captain, who owns the boat, to take the largest share. Instead, the first and best fish went to the households of crew members who were too old or too sick to fish. Tuilagi argues that the custom works as a kind of insurance: every fisher knows that the day will come when they cannot go out, and that the crew will feed them when it does.

According to Tuilagi, the custom of giving fish to those who cannot work serves mainly to:`,
    options: [
      `reward captains for owning boats.`,
      `promise each fisher future support.`,
      `keep the best fish off the market.`,
      `shame those who avoid going out.`,
    ],
    correctAnswer: 1,
    explanation: `Tuilagi calls the custom "a kind of insurance": each fisher knows the crew will feed them when they can no longer go out, which is a promise of future support. Rewarding the captain is what she expected and did not find. Nothing in the passage mentions selling fish or shaming anyone; the people who receive fish are too old or too sick to work.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Geologists sort rocks into three families by how they form. Igneous rocks, such as granite, harden from molten material. Sedimentary rocks, such as sandstone, build up in layers as sand, mud or shells settle and are pressed together; they are the only family in which fossils are common. Metamorphic rocks begin as either of the other two kinds and are changed by heat and pressure deep underground, without melting. Marble, for example, is limestone that has been transformed in this way.

According to the passage, metamorphic rocks differ from igneous rocks in that metamorphic rocks:`,
    options: [
      `are changed without being melted.`,
      `harden from molten material.`,
      `commonly contain fossils.`,
      `settle in layers of sand or mud.`,
    ],
    correctAnswer: 0,
    explanation: `Metamorphic rocks are changed by heat and pressure "without melting", while igneous rocks harden from molten material, so melting is the difference. Hardening from molten material is the igneous trait itself, swapped. Fossils and settled layers are traits of the third family, sedimentary rock, which the stem does not ask about.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Tree rings record more than age. In a wet year a tree adds a wide ring; in a dry year, a narrow one. By matching the pattern of wide and narrow rings in a living tree with the pattern in older, dead timber from the same region, researchers can extend the record back centuries before the living tree sprouted. Ring specialist Imre Halasz used beams from abandoned barns to build such a record for the Varda plateau. It showed that a drought in the 1580s, long blamed for emptying the plateau's villages, was in fact milder than one the villages had survived in the 1490s.

According to the passage, Halasz's record showed that the drought of the 1580s was:`,
    options: [
      `the reason the plateau's villages were abandoned.`,
      `too mild to leave a mark in the beams of the barns.`,
      `more severe than the drought of a century earlier.`,
      `less severe than an earlier one the villages outlasted.`,
    ],
    correctAnswer: 3,
    explanation: `"Milder than one the villages had survived in the 1490s" is restated as less severe than an earlier one the villages outlasted. That the drought emptied the villages is the long-held belief the record undercuts. Calling it more severe reverses the comparison, and "too mild to leave a mark" overstates "milder": the record did capture the drought, which is how Halasz could compare the two.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Critics who praised the architect Yusuf Demir for his "honest" buildings usually meant that he left concrete bare and pipes exposed. Demir found the compliment faintly absurd. A building, he wrote, is no more honest for showing its pipes than a person is for showing their ribs. What he cared about was whether a visitor could tell, on walking in, where to go: where the stairs were, which door mattered, where the light came from. He hid a great deal, he admitted, so that those few things could not be missed.

According to the passage, Demir's main concern in designing a building was that:`,
    options: [
      `its concrete and pipes be left uncovered.`,
      `visitors could readily find their way.`,
      `nothing in its structure be concealed.`,
      `critics would come to call it honest.`,
    ],
    correctAnswer: 1,
    explanation: `"What he cared about was whether a visitor could tell, on walking in, where to go" is restated as visitors finding their way. Bare concrete and exposed pipes are what the critics noticed, and Demir found their praise "faintly absurd", so neither of those choices is his concern. He "hid a great deal", which contradicts the choice that nothing be concealed.`,
    difficulty: 'hard',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Two explanations have been offered for why the people of the Ostrava lowlands took up farming some 7,000 years ago. Archaeologist Petra Vlach holds that a growing population had hunted out the large game, so that farming was a response to hunger. Her colleague Samir Haddad points out that the earliest farmers' skeletons show more signs of poor nutrition than those of the hunters before them, and argues that no hungry people would choose a worse diet. In his view, grain was first grown to brew beer for feasts, and bread came later. Both agree that once villages depended on stored grain, there was no going back.

The passage indicates that Vlach and Haddad disagree about:`,
    options: [
      `whether villages could have given up farming.`,
      `when farming first appeared in the lowlands.`,
      `why the lowland people first raised crops.`,
      `how grain was stored in the early villages.`,
    ],
    correctAnswer: 2,
    explanation: `Vlach says farming answered hunger; Haddad says grain was first grown for feast beer. Those are two answers to why farming began. The date of about 7,000 years ago is given as a fact that neither disputes, and "Both agree" that there was no going back, so that choice names a point of agreement. Stored grain is mentioned, but how it was stored is never discussed.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${MARSH_PASSAGE}

According to the passage, which sequence shows how the marsh came to lose its grass and fill with burrows?`,
    options: [`Crab burrows, then fewer roots, then slumping banks, then bare mud`, `Extra nitrogen, then crab burrows, then fewer roots, then slumping banks`, `Extra nitrogen, then fewer roots, then slumping banks, then crab burrows`, `Slumping banks, then extra nitrogen, then fewer roots, then crab burrows`],
    correctAnswer: 2,
    explanation: `The passage tells the steps out of order, so rebuild them: the fertilized water lets the grass grow with few roots, banks with few roots slump at high tide, and the open mud that is left draws the crabs ("The burrows, in other words, had come afterward"). Starting with the burrows repeats the naturalists' mistake, which the fenced plots ruled out. The other two sequences use the right pieces but put the burrows or the slumping too early.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${MARSH_PASSAGE}

The passage presents the crabs' part in the loss of the grass as:`,
    options: [`a result of the damage that may also speed it up.`, `the main cause, as the fenced plots confirmed.`, `a sign of the damage that plays no part in it.`, `a help to the grass, since burrows loosen the mud.`],
    correctAnswer: 0,
    explanation: `Two statements have to be held together: the burrows "had come afterward," which makes them a result, and a bank full of holes "probably crumbles sooner," which makes them a small contributor as well. Grass died even where crabs were fenced out, so they are not the main cause. Saying that they play no part ignores Nyquist's statement that he does not claim they are harmless, and no help to the grass is ever mentioned.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-reading-details-relationships-act')
