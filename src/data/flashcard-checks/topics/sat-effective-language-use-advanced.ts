import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-effective-language-use-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Goal says 'emphasize a difference / change / disproportion between X and Y'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- The human brain makes up about 2 percent of an adult's body weight.
- It uses about 20 percent of the body's energy at rest.
- It contains roughly 86 billion neurons.

The student wants to emphasize the disproportion between the brain's share of body weight and its share of energy use. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`The brain, which holds roughly 86 billion neurons, uses about 20 percent of the body's energy at rest.`,
      r`The brain is only about 2 percent of an adult's body weight, yet it uses about 20 percent of the body's energy.`,
      r`The brain contains roughly 86 billion neurons but makes up only about 2 percent of an adult's body weight.`,
      r`At about 20 percent of the body's energy at rest, the brain is one of the most demanding organs in the body.`,
    ],
    correctAnswer: 1,
    explanation: r`A disproportion needs both quantities in one sentence, and only the 2-percent-yet-20-percent option holds the small share beside the large one. The neuron-and-energy option and the 20-percent-demanding option each carry the energy half alone. The neuron-and-weight option pairs the weight with a fact the goal never named.`,
  },
  [r`Goal says 'explain why...' or 'explain the connection between...'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Cats lack a working gene for the taste receptor that detects sugar.
- Without that receptor, sugar sends no sweet signal to the brain.
- In feeding tests, cats show no preference for sweetened water over plain water.

The student wants to explain why cats ignore sweetened water. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`In feeding tests, cats show no preference for sweetened water over plain water.`,
      r`Cats lack a working gene for the taste receptor that detects sugar in their food.`,
      r`Without a sugar receptor, an animal's tongue sends no sweet signal to its brain.`,
      r`Because cats lack a working sugar receptor, sweetened water gives them no sweet signal.`,
    ],
    correctAnswer: 3,
    explanation: r`An explanation must run from the cause to the outcome, and only the because-sentence links the missing receptor to the lack of a sweet signal from the water. The feeding-test option restates the outcome to be explained. The missing-gene option is the first link alone, and the no-signal option is a middle link that never mentions cats.`,
  },
  [r`Goal says 'introduce X to an audience unfamiliar with it'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- A theremin is an electronic instrument that is played without being touched.
- The player moves their hands near two metal antennas to control pitch and volume.
- It was patented by Leon Theremin in 1928.
- It was used in many 1950s science-fiction film scores.

The student wants to introduce the theremin to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`The theremin is an electronic instrument played by moving the hands near two antennas.`,
      r`Patented in 1928, the theremin went on to appear in many science-fiction film scores.`,
      r`The theremin was patented in 1928 by Leon Theremin, the inventor whose name it carries.`,
      r`Composers of 1950s science-fiction film scores often wrote parts for the theremin.`,
    ],
    correctAnswer: 0,
    explanation: r`An unfamiliar audience first needs to know what the theremin is, and only the electronic-instrument option says what it is and how it is played. The patent option gives history, the film-score option gives its users, and the option that combines them does both, so each assumes the reader already knows what the instrument is.`,
  },
  [r`Goal says 'present the central finding to an audience already familiar with X'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Crows are well known for using tools.
- Biologist Ines Ferrer gave puzzle boxes to 30 wild crows over one winter.
- To open a box, a crow had to pull out a stick.
- Crows that first watched another crow open a box solved it twice as fast as the others.

The student wants to present Ferrer's central finding to an audience already familiar with crows' tool use. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Ferrer gave puzzle boxes to 30 wild crows over one winter to test how they solve problems.`,
      r`Crows, which are well known for using tools, can open a puzzle box by pulling out a stick.`,
      r`Ferrer found that crows that had watched another crow open a box solved it twice as fast.`,
      r`In Ferrer's study, each puzzle box could be opened only when a crow pulled out its stick.`,
    ],
    correctAnswer: 2,
    explanation: r`Asking "What did the study find?" leaves only the twice-as-fast option, which reports the result. The 30-crows option gives the study's scope and the pull-a-stick option gives its method, neither of which is a finding. The tool-use option tells this audience what it already knows.`,
  },
  [r`Goal says 'emphasize the trade-off in choosing/adding X'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Heat pumps warm a home by moving heat in from the outside air.
- They use about a third of the energy of electric heaters for the same warmth.
- They cost about three times as much to install as electric heaters.
- Many models work in temperatures as low as minus 25 degrees Celsius.

The student wants to emphasize the trade-off involved in choosing a heat pump over an electric heater. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Heat pumps move heat in from the outside air, and many work at minus 25 degrees Celsius.`,
      r`A heat pump costs about three times as much to install as an electric heater does.`,
      r`A heat pump uses a third of an electric heater's energy but costs three times as much to install.`,
      r`A heat pump uses about a third of the energy that an electric heater needs for the same warmth.`,
    ],
    correctAnswer: 2,
    explanation: r`A trade-off sets the gain against the cost of the same choice, and only the a-third-but-three-times option holds both. The three-times-to-install option is the cost alone and the a-third-of-the-energy option is the gain alone. The outside-air option explains how heat pumps work and names neither a gain nor a cost.`,
  },
  [r`Goal says 'emphasize the advantage X holds over Y' — and one option has the passage's most vivid number`]: {
    question: r`While researching a topic, a student has taken the following notes:
- An e-reader can store thousands of books in a device weighing about 200 grams.
- Printed books never need charging.
- A printed book can last more than 500 years if it is kept dry.
- Both formats are popular with travelers.

The student wants to emphasize an advantage e-readers hold over printed books. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Unlike a printed book, an e-reader can hold thousands of books in a device of about 200 grams.`,
      r`A printed book can last more than 500 years if it is kept dry, and it never needs charging.`,
      r`E-readers and printed books are both popular with travelers who want something to read.`,
      r`An e-reader must be charged regularly, while a printed book never needs charging at all.`,
    ],
    correctAnswer: 0,
    explanation: r`The goal asks for a fact that favors e-readers, and only the thousands-of-books option gives one, set against printed books. The 500-years option has the most striking number, but it argues for printed books. The charging option states the e-reader's weakness, and the travelers option ranks neither format.`,
  },
  [r`An option genuinely contrasts the two things, but the goal named a specific dimension (such as lifespan, cost or upkeep)`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Alpaca fiber contains no lanolin, so it rarely irritates the skin.
- Sheep's wool contains lanolin, which irritates some people's skin.
- Alpaca fiber is hollow and traps more heat per gram than sheep's wool.
- Sheep's wool takes dye more evenly than alpaca fiber.

The student wants to emphasize a difference between the two fibers in how they feel against the skin. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Alpaca fiber traps more heat per gram than sheep's wool does, because alpaca fiber is hollow.`,
      r`Sheep's wool takes dye more evenly than alpaca fiber, while alpaca fiber traps more heat.`,
      r`Sheep's wool contains lanolin, a substance that irritates the skin of some of its wearers.`,
      r`Alpaca fiber rarely irritates the skin, whereas the lanolin in sheep's wool irritates some people.`,
    ],
    correctAnswer: 3,
    explanation: r`The goal's last phrase names the dimension, skin feel, and only the rarely-irritates-whereas option measures both fibers on it. The heat option is a true contrast on warmth, the wrong dimension. The dye option mixes two other dimensions, and the lanolin option is on the right dimension but covers only sheep's wool.`,
  },
  [r`One choice names the program, policy, or installation that produced the shift, and the notes make it look authoritative. When is that choice wrong?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- In 2005, a lake's water was clear to a depth of 1 meter.
- Between 2008 and 2012, farms around the lake cut their fertilizer runoff by half.
- In 2020, the lake's water was clear to a depth of 4 meters.

The student wants to emphasize the change in the lake's water clarity. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Between 2008 and 2012, farms around the lake cut the fertilizer runoff reaching it by half.`,
      r`The lake's water, clear to a depth of 1 meter in 2005, was clear to 4 meters by 2020.`,
      r`By 2020, after farms had cut their runoff, the lake's water was clear to a depth of 4 meters.`,
      r`In 2005, before farms cut their runoff, the lake's water was clear to a depth of 1 meter.`,
    ],
    correctAnswer: 1,
    explanation: r`A change needs the earlier and the later state, and only the 1-meter-to-4-meters option holds both. The farms option names the likely cause, which says why the water cleared but not how much. The by-2020 option and the in-2005 option each pair the cause with only one state.`,
  },
  [r`Goal says 'emphasize the evidence that complicates/supports explanation E'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Some researchers argue that a songbird's numbers fell because of pesticide use on farms.
- The bird's numbers fell just as much on organic farms, which use no pesticides.
- Some pesticides thin birds' eggshells, and shells collected in the 1990s were thinner than older ones.
- The songbird spends its winters in West Africa.

The student wants to emphasize the evidence that complicates the pesticide explanation. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`The bird's numbers fell just as much on organic farms, where no pesticides are used.`,
      r`Songbird eggshells collected in the 1990s were thinner than those collected earlier.`,
      r`Some researchers argue that pesticide use on farms caused the songbird's numbers to fall.`,
      r`The songbird, whose numbers have fallen on farms, spends its winters in West Africa.`,
    ],
    correctAnswer: 0,
    explanation: r`Evidence that complicates the pesticide account must cut against it, and a fall just as large on pesticide-free farms does. The eggshell option is real evidence, but since pesticides thin eggshells it supports the account, the mirror trap. The researchers option restates the claim, and the West Africa option bears on it neither way.`,
  },
  [r`The notes describe a benefit that turns out to be partly cancelled by a hidden cost. What must the sentence hold together?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- A school district switched its buses from diesel to electric.
- Electric buses cost far less per mile to run.
- Their batteries lose range in very cold weather.
- On the coldest days, the district must hire extra diesel buses to cover its routes.

The student wants to explain why switching to electric buses did not straightforwardly lower the district's transport costs. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`The district's electric buses cost far less per mile to run than the diesel buses they replaced.`,
      r`On the coldest days, the district must hire extra diesel buses so that every route is covered.`,
      r`The buses cost less per mile, but cold cuts their range, so the district must hire diesel buses.`,
      r`The batteries in the district's electric buses lose some of their range in very cold weather.`,
    ],
    correctAnswer: 2,
    explanation: r`The goal grants the saving and asks what offsets it, so the sentence needs the gain, the cost, and the link between them, which only the less-per-mile-but option holds. The far-less-per-mile option is the gain alone, the fact the goal qualifies. The hire-diesel option is the cost with no link to the switch, and the battery option is the middle link only.`,
  },
  [r`Goal says 'emphasize the change in X between two times'. What must the sentence contain?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- In 1990, a town's library lent 40,000 printed books.
- In 2020, it lent 15,000 printed books.
- In 2020, it also lent 30,000 e-books.

The student wants to emphasize the change in the number of printed books the library lent. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`In 2020, the town's library lent 15,000 printed books and 30,000 e-books.`,
      r`In 1990, the town's library lent a total of 40,000 printed books to readers.`,
      r`By 2020, the library was lending twice as many e-books as printed books.`,
      r`The library lent 40,000 printed books in 1990 but only 15,000 in 2020.`,
    ],
    correctAnswer: 3,
    explanation: r`A change in printed-book lending needs the 1990 figure and the 2020 figure together, which only the 40,000-to-15,000 option gives. The 1990 option is the earlier state alone. The 2020 option and the twice-as-many option compare printed books with e-books in a single year, which is not a change over time.`,
  },
  [r`Goal says 'explain the connection between A and B'. One option mentions both A and B. Why can it still be wrong?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Coffee plants grown under shade trees flower later than plants in full sun.
- Later flowering gives the beans a longer time to ripen.
- Beans that ripen longer develop more sugars.
- Tasters often rate shade-grown coffee as sweeter.

The student wants to explain the connection between growing coffee in shade and its sweeter taste. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Tasters often rate shade-grown coffee as sweeter than coffee that is grown in full sun.`,
      r`Shade delays a coffee plant's flowering, so its beans ripen longer and develop more sugars.`,
      r`Coffee beans that are given a longer time to ripen develop more sugars than other beans.`,
      r`Coffee plants grown under shade trees flower later than coffee plants grown in full sun.`,
    ],
    correctAnswer: 1,
    explanation: r`The connection runs from shade to later flowering to longer ripening to more sugar, and only the shade-delays option states that chain. The tasters option holds both shade and sweetness but no link, so it reports the association the goal asks to explain. The ripening option is a middle link and the flowering option is the first link alone.`,
  },
  [r`Goal says 'emphasize the tension between X and Y'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- In 2019, a city made its buses free in order to reduce car traffic.
- Bus ridership rose 25 percent within a year.
- Car traffic in the city did not fall.
- Most new bus riders had previously walked or cycled.

The student wants to emphasize the tension between the rise in ridership and the policy's aim. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Free buses raised ridership 25 percent, yet car traffic, the policy's target, did not fall.`,
      r`The city made its buses free in 2019, and ridership rose 25 percent within a year.`,
      r`Car traffic in the city did not fall after the buses were made free to ride in 2019.`,
      r`Most of the new bus riders had previously walked or cycled rather than driven a car.`,
    ],
    correctAnswer: 0,
    explanation: r`A tension needs two facts that pull against each other, and only the yet-sentence sets the ridership gain against the unchanged car traffic the policy aimed to cut. The free-buses option joins two facts that point the same way. The car-traffic option is one end alone, and the walked-or-cycled option explains the result rather than stating the tension.`,
  },
  [r`Goal says 'emphasize a cost of X rather than its benefit'. Which option is built to be picked?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Green roofs are covered with soil and growing plants.
- They cut a building's summer cooling needs by about 15 percent.
- Their weight often requires the roof structure beneath them to be reinforced.

The student wants to emphasize a drawback of green roofs rather than their benefit. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Green roofs cut a building's summer cooling needs by about 15 percent.`,
      r`Green roofs cut cooling needs by 15 percent but often need a stronger roof.`,
      r`The weight of a green roof often requires the roof beneath it to be reinforced.`,
      r`Green roofs are roofs covered with a layer of soil and growing plants.`,
    ],
    correctAnswer: 2,
    explanation: r`"Rather than" asks for the drawback alone, which only the weight-requires-reinforcement option gives. The 15-percent-but option is the balanced trap: right for a trade-off goal, but it brings in the benefit the goal set aside. The cooling option is the benefit, and the soil-and-plants option only describes a green roof.`,
  },
  [r`Goal says 'specify a limitation of method X'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- A pulse oximeter clips onto a finger and shines light through it to estimate blood oxygen.
- It gives a reading in seconds without a needle.
- Dark nail polish can block its light and produce false readings.
- A blood draw measures blood oxygen directly.

The student wants to specify a limitation of the pulse oximeter. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`A pulse oximeter clips onto a finger and shines light through it to estimate blood oxygen.`,
      r`Dark nail polish can block a pulse oximeter's light and cause it to give false readings.`,
      r`A pulse oximeter gives a reading in a matter of seconds, and it does so without a needle.`,
      r`When an exact value is needed, a blood draw measures the blood's oxygen level directly.`,
    ],
    correctAnswer: 1,
    explanation: r`A limitation says where the method stops working and why, and only the nail-polish option does that. The clips-onto-a-finger option explains how the device works, and the in-seconds option is a strength. The blood-draw option describes a different method and leaves the oximeter's own limit unstated.`,
  },
  [r`Goal says 'emphasize a practical consequence of practice X'. One option reports the reform that later replaced X. Is that a consequence?`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Until 1971, a British pound was divided into 240 pence.
- A pound held 20 shillings, and each shilling held 12 pence.
- Shop clerks needed long training to add up prices in that system.
- In 1971, Britain switched to 100 pence to the pound.

The student wants to emphasize a practical consequence of dividing the pound into 240 pence. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`In 1971, Britain replaced the old system with one of 100 pence to the pound.`,
      r`Until 1971, the British pound was divided into a total of 240 pence.`,
      r`The pound held 20 shillings, and each of those shillings held 12 pence.`,
      r`Because a pound held 240 pence, clerks needed long training to add prices.`,
    ],
    correctAnswer: 3,
    explanation: r`A consequence is what the practice caused while it lasted, and only the long-training option ties an effect to the 240-pence pound with because. The 1971 option is the reform trap: it says the practice ended, not what it caused. The until-1971 option states the practice itself, and the shillings option explains how it worked.`,
  },
  [r`Goal states a claim that one thing does not follow from another ('a similar X does not indicate Y')`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Bats and birds both fly on wings.
- A bat's wing is skin stretched between long finger bones.
- A bird's wing is covered with feathers.
- Bats are mammals, more closely related to humans than to birds.

The student wants to emphasize that the ability to fly does not indicate a close relationship. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Though bats fly on wings as birds do, bats are mammals, closer kin to humans than to birds.`,
      r`Bats and birds are both animals that are able to fly through the air on a pair of wings.`,
      r`Bats are mammals, and their wings are made of skin stretched between long finger bones.`,
      r`A bird's wing is covered with feathers, while a bat's wing is made of stretched skin.`,
    ],
    correctAnswer: 0,
    explanation: r`The claim needs the shared feature and the fact that defeats the expected conclusion, joined by though, which only the closer-kin-to-humans option does. The both-fly option is the likeness alone. The mammals option gives the kinship without the shared flight, and the feathers option contrasts wing structure, which does not address relationship.`,
  },
  [r`Goal says 'emphasize the effect of action A' or 'the effectiveness of response R'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- In 2016, a hospital began texting patients a reminder two days before each appointment.
- Missed appointments then fell from 12 percent to 5 percent.
- In 2018, the hospital extended its clinic hours into the evening.
- The evening clinics drew 3,000 extra visits a year.

The student wants to emphasize the effect of the text reminders. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`After the hospital opened evening clinics in 2018, they drew 3,000 extra visits a year.`,
      r`After the hospital began texting reminders, missed appointments fell from 12 to 5 percent.`,
      r`In 2016, the hospital began texting patients a reminder two days before each appointment.`,
      r`After the hospital began its text reminders, 5 percent of appointments were missed.`,
    ],
    correctAnswer: 1,
    explanation: r`An effect needs the named action and its outcome measured before and after, which only the 12-to-5-percent option gives. The evening-clinics option reports an effect of a different action. The texting-began option is the action with no outcome, and the 5-percent option has no baseline, so it shows no effect.`,
  },
  [r`In what order should you read a hard notes-based synthesis item?`]: {
    question: r`A student opens a hard notes item with six notes and a goal: "The student wants to emphasize a similarity between the two painters' subjects." All four options are accurate. What is the most efficient first move?`,
    options: [
      r`Read all six notes closely and mark the most surprising fact in them.`,
      r`Choose the option that repeats the most vivid detail from the notes.`,
      r`Check each option against the notes to find the one that is inaccurate.`,
      r`Turn the goal into a checklist and strike options missing a required piece.`,
    ],
    correctAnswer: 3,
    explanation: r`The goal decides the answer, so it becomes a checklist (both painters, and a subject they share) and options lacking a piece are struck. Reading the notes first wastes time, since they only break ties. Checking accuracy decides nothing when all four are accurate, and the most vivid detail is usually the planted wrong answer.`,
  },
  [r`Goal says 'emphasize how unusual (or how isolated) X is'`]: {
    question: r`While researching a topic, a student has taken the following notes:
- Lake Baikal in Siberia is about 1,600 meters deep.
- It is the deepest lake on Earth.
- It holds about a fifth of the world's unfrozen fresh surface water.
- A seal species lives in the lake.

The student wants to emphasize how unusual Lake Baikal's depth is. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
    options: [
      r`Lake Baikal is about 1,600 meters deep and holds a fifth of the world's unfrozen fresh water.`,
      r`Lake Baikal, which is about 1,600 meters deep, is home to a species of seal.`,
      r`At about 1,600 meters, Lake Baikal is deeper than any other lake on Earth.`,
      r`Lake Baikal in Siberia reaches a depth of about 1,600 meters below its surface.`,
    ],
    correctAnswer: 2,
    explanation: r`To show how unusual the depth is, the sentence needs the note that nothing else compares, and only the deeper-than-any-other-lake option uses it. The depth-below-its-surface option gives a large number but no comparison. The fresh-water option and the seal option add facts about other features, not about how the depth ranks.`,
  },
}
