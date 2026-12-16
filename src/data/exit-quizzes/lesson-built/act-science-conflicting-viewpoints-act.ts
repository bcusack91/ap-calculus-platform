/**
 * Exit-quiz pool for the ACT Science Conflicting Viewpoints lesson (mapping each
 * view, agreement and disagreement, judging new evidence, "supports X but not Y",
 * sorting three views, predictions, assumptions, yes/no with a reason), written
 * from the 3-part lesson and tagged by exam-yield tier (see ../lesson-built.ts).
 * Every item carries its full set of views in the question string; the shared
 * view sets below are repeated in full in each item that uses them.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const CRATER = `Lake Tovar fills a circular basin 4 km wide in a region of flat-lying rock.

Scientist 1: A large meteorite struck here. The impact blasted out the basin in seconds and sent a shock wave through the surrounding rock. The shock would have left quartz grains crossed by fine fracture patterns that form at extreme pressure. No volcano was involved, so there should be no ash or lava around the basin.

Scientist 2: A volcano once stood here. A huge eruption emptied the chamber of magma beneath it, and the ground above sank into the empty space, leaving the basin. The eruption would have buried the surrounding land in thick layers of ash and lava. Nothing struck the ground, so there should be no fractured quartz.`

const CAN = `A teacher boils a little water in an open metal can until steam pours out, seals the can, and holds it under cold running water. The can crumples inward.

Student 1: Boiling filled the can with steam and pushed nearly all of the air out. Under the cold water, the steam inside condensed into a few drops of liquid, leaving almost no gas in the can. The pressure inside fell very low, and the air outside crushed the can. The can must hold steam for this to happen: a sealed can of hot air alone would dent a little as the air cooled, but it would not crumple.

Student 2: The gas inside the can plays no part. Metal shrinks when it is cooled, and the cold water cooled the thin walls very suddenly. The walls shrank so fast and so unevenly that they buckled inward. Any hot can cooled that suddenly would crumple, sealed or not.

Student 3: Steam is not needed. Any hot gas contracts when it cools, so its pressure drops. A sealed can filled with nothing but hot air would crumple just as fully, because once the gas inside cooled, the air outside would push harder than the gas inside.`

const QUAKES = `Until 2012, the Sable Plains had about two small earthquakes a year. Since then, the region has had hundreds a year.

Hypothesis 1: Since 2012, wastewater has been pumped into deep disposal wells. The water raises the pressure inside old faults and lets them slip. The earthquakes should be centered within a few kilometers of the wells, and they should become fewer whenever pumping stops. The old faults lie at a fixed depth, so the earthquakes should stay at about the same depth, and the ground surface should not rise.

Hypothesis 2: Magma is rising beneath the plains and cracking the rock above it as it moves. The earthquakes should become shallower year by year as the magma climbs, and the ground surface should bulge upward. The wells have nothing to do with it.

Hypothesis 3: Stress that built up naturally over thousands of years is being released along one ancient fault. The earthquakes should lie in a line along that fault and stay at about the same depth. Neither the wells nor any magma has anything to do with it.`

const SEEDLING = `A bean seedling on a windowsill bends toward the window as it grows.

Student 1: Sunlight warms the side of the stem that faces the window. That side loses water, and its cells shrink a little, so the stem curls toward the light the way a drying leaf curls. Every lit part of the stem responds this way, and the tip plays no special part.

Student 2: The tip of the seedling senses the direction of the light and sends a growth substance down the shaded side of the stem. Cells on the shaded side grow longer than cells on the lit side, which pushes the stem toward the light. A seedling with no tip cannot bend.`

const KERU = `Flightless birds 2 m tall once lived on the island of Keru. The youngest of their bones are about 600 years old.

Scientist 1: People reached Keru about 700 years ago and hunted the birds, which had never needed to fear a predator. Cut and burned bird bones fill the oldest cooking sites. Until people arrived the birds were plentiful, and their numbers had held steady for thousands of years, because the island's climate and forests had not changed.

Scientist 2: Keru's climate slowly dried over the last 3,000 years, and the forests the birds fed in shrank to a few valleys. Bird numbers fell steadily the whole time. When people arrived about 700 years ago, only a few birds were left, and hunting merely finished off a species that was already dying out. Even if people had never come, the drying climate alone would have wiped out the last birds within a century or two.`

const STONE_VIEWS = `On the flat clay bed of a dry lake, stones sit at the ends of long tracks. For years no one had seen them move.

Scientist 1: After rain, the clay becomes slick, and strong winds push the stones across it. No ice is needed. A heavy stone is harder to push, so in the same storm it leaves a shorter track than a light stone nearby.

Scientist 2: After rain, shallow water covers the clay and freezes on cold nights into thin sheets that grip the stones. In the morning a light wind pushes a whole sheet, and every stone frozen into it is carried along. Stones in one sheet move the same distance along the same path, whatever their mass.

Scientist 3: The lake bed is not quite level. After rain, the wet clay lets the stones slide slowly downhill under gravity, toward the low southern end. Neither wind nor ice is needed. Heavier stones press harder on the clay and slide farther.
`

const PINK_LAKE_VIEWS = `The salty water of Lake Orsa is clear in May and turns pink every August.

Student 1: Algae in the lake make a red pigment when the water becomes very salty. By August, evaporation has raised the salt level enough to set this off. Sunlight makes no difference. The pigment stays inside the algae cells.

Student 2: Dry August winds blow red clay dust into the lake. The dust grains, which are far smaller than algae cells, stay mixed in the water and color it. Neither algae nor the salt level has anything to do with the color.

Student 3: Algae in the lake make a red pigment that protects them from strong sunlight. August is the sunniest month. The salt level makes no difference, and algae kept in shade stay colorless. The pigment stays inside the algae cells.
`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────── Part 1: Mapping Each Viewpoint ─────────────────────
  {
    question: `${CRATER}

According to Scientist 2, the basin formed when:`,
    options: [
      `a meteorite blasted rock out of the ground`,
      `a shock wave fractured the surrounding rock`,
      `ash and lava piled up in a ring around a vent`,
      `the ground sank into an emptied magma chamber`,
    ],
    correctAnswer: 3,
    explanation: `Scientist 2 says an eruption emptied the magma chamber and the ground above sank into the space. The meteorite and the shock wave both come from Scientist 1's paragraph, a correct statement of the wrong view. Scientist 2 does expect ash and lava around the basin, but as a result of the eruption, not as the thing that made the basin.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${CRATER}

Which of the following would Scientist 1 expect to find near the basin, but Scientist 2 would not?`,
    options: [
      `Quartz grains crossed by fine fracture patterns`,
      `Thick layers of volcanic ash on the nearby land`,
      `A circular basin about 4 km wide holding a lake`,
      `Sheets of hardened lava around the basin's rim`,
    ],
    correctAnswer: 0,
    explanation: `Scientist 1 says the shock would have left fractured quartz, and Scientist 2 says there should be none, so fractured quartz is the item only Scientist 1 expects. Ash and lava are what Scientist 2 expects and Scientist 1 rules out, the two views swapped. The circular basin is the shared observation from the introduction.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${CAN}

Students 1 and 3 would most likely agree that the can crumples because:`,
    options: [
      `steam inside the can condenses to liquid`,
      `the metal walls shrink and then buckle`,
      `outside air pushes harder than the gas inside`,
      `the gas inside the can plays no part at all`,
    ],
    correctAnswer: 2,
    explanation: `Student 1 says the pressure inside fell and the air outside crushed the can, and Student 3 says the air outside would push harder than the cooled gas inside: the same final step. Condensing steam is Student 1's cause alone, which Student 3 says is not needed. Shrinking walls and the gas playing no part both belong to Student 2.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${CAN}

Students 1 and 3 differ about whether:`,
    options: [
      `the air outside the can helps to crush it`,
      `the pressure inside the can falls as it cools`,
      `the can must hold steam in order to crumple`,
      `the can crumples when it is cooled in water`,
    ],
    correctAnswer: 2,
    explanation: `Student 1 says the can must hold steam and that hot air alone would not crumple it, while Student 3 says steam is not needed and hot air alone would do. Both of them say the inside pressure falls and the outside air does the crushing, so those are points of agreement. The can crumpling when cooled is the observation from the introduction, which every student accepts.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${QUAKES}

According to Hypothesis 3, the earthquakes are caused by:`,
    options: [
      `natural stress released along an old fault`,
      `wastewater raising the pressure in old faults`,
      `magma cracking the rock as it rises`,
      `the ground surface bulging upward`,
    ],
    correctAnswer: 0,
    explanation: `Hypothesis 3 says stress that built up naturally is being released along one ancient fault. Wastewater pressure is the cause in Hypothesis 1 and rising magma is the cause in Hypothesis 2, each taken from the wrong paragraph. A bulging surface is something Hypothesis 2 expects to see, not a cause in any hypothesis.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${QUAKES}

Hypotheses 2 and 3 differ about whether:`,
    options: [
      `the disposal wells play a part in the earthquakes`,
      `the region has had more earthquakes since 2012`,
      `wastewater has raised the pressure in old faults`,
      `the earthquakes are becoming shallower over time`,
    ],
    correctAnswer: 3,
    explanation: `Hypothesis 2 expects the earthquakes to become shallower as magma climbs, and Hypothesis 3 expects them to stay at about the same depth. Both hypotheses say the wells have nothing to do with the earthquakes, so the wells and the wastewater are points on which they agree with each other and disagree with Hypothesis 1. The rise in earthquakes since 2012 is the shared observation.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${SEEDLING}

According to Student 2, the stem bends toward the window because cells on its shaded side:`,
    options: [
      `shrink a little as they lose water`,
      `grow longer than cells on the lit side`,
      `sense the direction of the light`,
      `are warmed more than cells on the lit side`,
    ],
    correctAnswer: 1,
    explanation: `Student 2 says the growth substance travels down the shaded side, where the cells grow longer and push the stem toward the light. Shrinking from water loss is Student 1's mechanism, and it applies to the lit side. In Student 2's view the tip, not the shaded cells, senses the light, and warming is part of Student 1's view only.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${KERU}

Scientist 1 and Scientist 2 would most likely agree that:`,
    options: [
      `hunting was the main cause of the birds' extinction`,
      `the island's forests shrank before people arrived`,
      `people reached Keru while some birds were still alive`,
      `the birds were already rare when people reached Keru`,
    ],
    correctAnswer: 2,
    explanation: `Both scientists say people arrived about 700 years ago and hunted birds, so both accept that birds were still alive then. Hunting as the main cause is Scientist 1's claim, which Scientist 2 reduces to a final blow. Shrinking forests and birds that were already rare belong to Scientist 2, and Scientist 1 says the opposite of both.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `${KERU}

Suppose the number of birds living on Keru 800 years ago could be known. Compared with the number living there 3,000 years ago, the two scientists would most likely expect it to be:`,
    options: [
      `about the same, according to both Scientist 1 and Scientist 2`,
      `much lower, according to both Scientist 1 and Scientist 2`,
      `about the same for Scientist 1 and much lower for Scientist 2`,
      `much lower for Scientist 1 and about the same for Scientist 2`,
    ],
    correctAnswer: 2,
    explanation: `Eight hundred years ago is before people arrived. Scientist 1 says the birds were plentiful and nothing had changed until people came, so the number would be about the same. Scientist 2 says numbers fell steadily for 3,000 years, so it would be much lower. The reversed choice swaps the views, and the two "both" choices miss that this is exactly where the scientists disagree.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Two students explain why a puddle dries faster on a windy day than on a calm day with the same air temperature.

Student 1: Wind sweeps away the water vapor just above the puddle, so more water molecules can leave the surface.

Student 2: Wind rubbing against the puddle warms the water, and warmer water evaporates faster.

With which statement would both students agree?`,
    options: [
      `The puddle dries faster in wind`,
      `Wind raises the temperature of the puddle water`,
      `Wind removes the water vapor above the puddle`,
      `Air temperature is what controls drying speed`,
    ],
    correctAnswer: 0,
    explanation: `Both students start from the same observation, that wind makes the puddle dry faster; they disagree only about why. Warming of the water is Student 2's mechanism, which Student 1 never mentions, and sweeping away water vapor is Student 1's mechanism, which Student 2 does not use. Both students describe days with the same air temperature, so neither claims that air temperature explains the difference.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Over 20 years, the water from a coastal town's wells has become salty. Two hypotheses explain why.
Hypothesis 1: Heavy pumping lowered the underground water table, so seawater from the nearby coast seeped into the aquifer that supplies the wells.
Hypothesis 2: Road salt spread on the town's streets each winter dissolved in melting snow, soaked through the soil, and reached the aquifer.
Both hypotheses agree that:`,
    options: [
      `seawater has seeped into the aquifer from the coast`,
      `road salt has soaked down through the town's soil`,
      `salt from outside has entered the aquifer feeding the wells`,
      `heavy pumping has lowered the town's water table`,
    ],
    correctAnswer: 2,
    explanation: `Both hypotheses end with salt from an outside source reaching the aquifer; they disagree only about where it came from. Seawater seeping in and the lowered water table appear only in Hypothesis 1. Road salt soaking through the soil appears only in Hypothesis 2.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },

  // ───────────────── Part 2: Testing Views Against New Evidence ─────────────────
  {
    question: `${CRATER}

Drill cores taken all around the basin contain thick layers of ash and hardened lava and no fractured quartz. This finding:`,
    options: [
      `supports Scientist 2 and weakens Scientist 1`,
      `supports Scientist 1 and weakens Scientist 2`,
      `supports both scientists about equally`,
      `is irrelevant to both scientists' views`,
    ],
    correctAnswer: 0,
    explanation: `Scientist 2 expects ash and lava and no fractured quartz, which is what the cores show. Scientist 1 expects fractured quartz and no ash or lava, so the cores contradict that view on both counts. A finding that matches one view and contradicts the other cannot support both, and it concerns the very things each view makes claims about.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${QUAKES}

Seismologists find that nearly all of the earthquakes are centered within 5 km of a disposal well and that the number of earthquakes fell sharply during a month when pumping was paused. These findings support:`,
    options: [
      `Hypothesis 1 only`,
      `Hypothesis 2 only`,
      `Hypothesis 3 only`,
      `Hypotheses 1 and 3 only`,
    ],
    correctAnswer: 0,
    explanation: `Hypothesis 1 expects earthquakes near the wells and fewer of them when pumping stops, and both were found. Hypotheses 2 and 3 each say the wells have nothing to do with the earthquakes, so a link to the wells and to pumping contradicts them. Including Hypothesis 3 overlooks that it expects no connection with the wells.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${QUAKES}

Measurements show that the earthquakes have stayed at a depth of about 4 km since 2012 and that the ground surface has not risen. These findings are consistent with:`,
    options: [
      `Hypothesis 2 only`,
      `Hypothesis 3 only`,
      `Hypotheses 1 and 3 only`,
      `Hypotheses 1, 2, and 3`,
    ],
    correctAnswer: 2,
    explanation: `Test each hypothesis in turn. Hypothesis 2 expects shallower earthquakes and a bulging surface, so it is contradicted. Hypothesis 3 expects a steady depth, a match. Hypothesis 1 also expects a steady depth, because its faults lie at a fixed depth, and it expects no rise in the ground, so it matches as well. Choosing Hypothesis 3 alone drops a view that predicts these same findings.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${CAN}

A dry can holding only hot air is sealed and cooled under cold running water in the same way. It dents slightly but does not crumple. This result is consistent with the explanation(s) of:`,
    options: [
      `Student 1 only`,
      `Student 3 only`,
      `Students 1 and 3 only`,
      `Students 2 and 3 only`,
    ],
    correctAnswer: 0,
    explanation: `Student 1 says a sealed can of hot air alone would dent a little but would not crumple, which is exactly the result. Student 2 says any hot can cooled that suddenly would crumple, and Student 3 says a can of hot air would crumple just as fully, so the result contradicts both. Any choice that includes Student 3 misses that this is the exact test Student 3 described.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${CAN}

A sealed can of steam is left to cool slowly in room air for an hour instead of being held under cold water, and it crumples just as fully. This result most weakens the explanation of:`,
    options: [
      `Student 1 only`,
      `Student 2 only`,
      `Student 3 only`,
      `Students 1 and 3`,
    ],
    correctAnswer: 1,
    explanation: `Student 2 says the walls buckle because they are cooled very suddenly and unevenly, so a full collapse after slow, even cooling contradicts that view. Student 1 needs only that the steam condenses, which it does when cooled slowly. Student 3 needs only that the gas inside cools and loses pressure, which also happens, so neither of those views is weakened.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${SEEDLING}

Which finding would support Student 1's view but not Student 2's view?`,
    options: [
      `Seedlings kept in a dark cupboard grow straight up.`,
      `Seedlings on a windowsill bend toward the glass.`,
      `Cells on the shaded side of a bent stem are the longer ones.`,
      `Seedlings whose tips were cut off still bent toward the window.`,
    ],
    correctAnswer: 3,
    explanation: `Student 1 says the tip plays no special part, and Student 2 says a seedling with no tip cannot bend, so tipless seedlings that still bend fit Student 1 and contradict Student 2. Straight growth in the dark fits both views, since neither expects bending without light, and bending toward the glass is the shared observation. Longer cells on the shaded side support Student 2 instead.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${SEEDLING}

The tip of a seedling is cut off, and the seedling is lit from one side by a cool lamp that gives light without warming the stem. The seedling grows straight up. This result:`,
    options: [
      `supports Student 2 only, since the tip had been removed`,
      `supports Student 1 only, since the stem was not warmed`,
      `weakens both views, since the seedling was lit from one side`,
      `fits both views, since each one expects no bending here`,
    ],
    correctAnswer: 3,
    explanation: `Two things were changed at once. With no warming, Student 1's cause is missing, so Student 1 expects no bending. With no tip, Student 2's cause is missing, so Student 2 expects no bending as well. The result therefore fits both views and cannot separate them; each "only" choice checks one view and stops.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${KERU}

Which finding would support Scientist 2's view but not Scientist 1's view?`,
    options: [
      `No bird bones found on Keru are younger than about 600 years.`,
      `The oldest cooking sites on Keru hold many cut bird bones.`,
      `Pollen in lake mud shows that the forests never changed in size.`,
      `Bird bones grow steadily scarcer in layers from 3,000 to 700 years old.`,
    ],
    correctAnswer: 3,
    explanation: `Bones growing scarcer long before people arrived match Scientist 2's steady decline and contradict Scientist 1, who says the birds were plentiful until people came. The 600-year-old youngest bones are the shared observation. Cut bones in cooking sites are Scientist 1's evidence, and both views accept that people hunted. Unchanged forests would weaken Scientist 2, not support that view.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Two scientists explain why the fish population of a lake declined sharply after 2015.

Scientist 1: Rising water temperatures lowered the dissolved oxygen in the lake, and the fish could not survive.

Scientist 2: A predatory fish species introduced to the lake in 2015 ate most of the native fish.

Which observation would weaken Scientist 1's explanation but not Scientist 2's?`,
    options: [
      `The predatory species was found in the lake in 2015`,
      `Water temperature stayed constant while fish declined`,
      `Dissolved oxygen dropped as the water warmed each year`,
      `Fish also declined in a nearby lake with no predators`,
    ],
    correctAnswer: 1,
    explanation: `Scientist 1's explanation requires the water to have warmed, so a constant temperature during the decline undercuts it while leaving Scientist 2's predator explanation untouched. Finding the predator in 2015 supports Scientist 2 without weakening Scientist 1. Falling oxygen in warming water supports Scientist 1, and a decline in a lake without predators weakens Scientist 2 instead.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Two scientists explain why the fish population of a lake declined sharply after 2015.

Scientist 1: Rising water temperatures lowered the dissolved oxygen in the lake, and the fish could not survive.

Scientist 2: A predatory fish species introduced to the lake in 2015 ate most of the native fish.

A later survey found that the water temperature and dissolved oxygen were the same throughout the lake, but native fish declined only in the parts of the lake where the predator lived. How does this finding affect the two explanations?`,
    options: [
      `It supports Scientist 1 and weakens Scientist 2`,
      `It weakens both scientists' explanations equally`,
      `It supports Scientist 2 and weakens Scientist 1`,
      `It supports both scientists' explanations equally`,
    ],
    correctAnswer: 2,
    explanation: `If temperature and oxygen were uniform, Scientist 1's cause cannot explain why fish declined in some areas but not others, while the decline tracks exactly where the predator lived, as Scientist 2 predicts. That pattern favors Scientist 2, the reverse of supporting Scientist 1. Because the finding separates the two explanations, it cannot support or weaken both equally.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Two hypotheses explain leaf size in a certain plant species.

Hypothesis 1: Plants grown in shade develop larger leaves to capture more light.

Hypothesis 2: Leaf size depends only on water availability, not on light.

In a study, plants given equal amounts of water were grown in full sun or in shade. The average leaf area was 20 cm² in full sun and 34 cm² in shade. Which hypothesis do these results support?`,
    options: [`Hypothesis 2 only`, `Hypothesis 1 only`, `Both hypotheses`, `Neither hypothesis`],
    correctAnswer: 1,
    explanation: `With water held equal, the shaded plants grew larger leaves, which is exactly what Hypothesis 1 predicts. Hypothesis 2 says light should not matter when water is the same, so the difference in leaf size contradicts it. Because the results favor one hypothesis and contradict the other, they cannot support both or neither.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three hypotheses explain why a warbler population in a forest declined sharply over ten years.

Hypothesis 1: A pesticide sprayed on nearby farms thinned the birds' eggshells, so fewer eggs hatched.

Hypothesis 2: Logging removed the old trees the birds need for nesting.

Hypothesis 3: A new virus spread through the warbler population.

Researchers then found that warblers in a distant protected forest, where no pesticide is used and no trees have been logged, declined just as sharply, and many dead birds there carried the virus. Which hypotheses does this finding most weaken?`,
    options: [`Hypothesis 1 only`, `Hypothesis 3 only`, `Hypotheses 1 and 2`, `Hypotheses 2 and 3`],
    correctAnswer: 2,
    explanation: `The protected forest had neither pesticide nor logging, yet the birds declined just as sharply, so the decline does not need either of those causes; that weakens both Hypothesis 1 and Hypothesis 2. Weakening only the pesticide explanation ignores that logging was also absent. The virus found in the dead birds fits Hypothesis 3, so any choice that weakens Hypothesis 3 has the finding backward.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two scientists explain the mass extinction at the end of the Cretaceous period.
Scientist 1: The extinction was caused mainly by a single large asteroid impact. The impact would have spread asteroid dust, which is rich in the element iridium, around the world in one thin layer within a very short time.
Scientist 2: The extinction was caused mainly by volcanic eruptions lasting hundreds of thousands of years. The eruptions would have left thick lava deposits and caused species to disappear gradually.
Geologists then find one thin, iridium-rich layer in rocks all over the world, dated to the time of the extinction. This finding:`,
    options: [
      `supports Scientist 2's view more than Scientist 1's view`,
      `supports both scientists' views about equally well`,
      `is unrelated to either scientist's view of the extinction`,
      `supports Scientist 1's view more than Scientist 2's view`,
    ],
    correctAnswer: 3,
    explanation: `Scientist 1 predicted a single thin, worldwide iridium-rich layer, which is exactly what was found. Scientist 2 predicted thick lava deposits and a gradual decline and said nothing about iridium, so the finding fits Scientist 2's view less well. Because the finding matches a prediction one scientist made, it is neither equally supportive nor unrelated.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two students explain why a metal spoon feels colder to the touch than a wooden spoon that has been in the same room all day.
Student 1: The metal spoon is actually at a lower temperature than the wooden spoon.
Student 2: Both spoons are at the same temperature, but metal conducts heat away from the hand faster, so it feels colder.
A thermometer then shows that both spoons are at 21°C. This result:`,
    options: [
      `weakens Student 2's explanation but is consistent with Student 1's`,
      `weakens Student 1's explanation but is consistent with Student 2's`,
      `weakens the explanations of both students by about the same amount`,
      `supports the explanations of both students by about the same amount`,
    ],
    correctAnswer: 1,
    explanation: `Student 1 claims the metal spoon is colder, so equal readings contradict that view, while Student 2 says the spoons are the same temperature, which matches the measurement. Reversing the two students misreads which claim the reading tests. Because the result agrees with one view and contradicts the other, it cannot weaken or support both equally.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Over 20 years, the water from a coastal town's wells has become salty. Two hypotheses explain why.
Hypothesis 1: Heavy pumping lowered the underground water table, so seawater from the nearby coast seeped into the aquifer that supplies the wells.
Hypothesis 2: Road salt spread on the town's streets each winter dissolved in melting snow, soaked through the soil, and reached the aquifer.
Which finding would support Hypothesis 1 but NOT Hypothesis 2?`,
    options: [
      `Salt levels in the town's wells rose steadily over the 20 years`,
      `Salt levels in the wells peak each spring, after the snow melts`,
      `Coastal wells turned salty first; inland wells by busy roads stayed fresh`,
      `The town's well water tastes saltier now than it did 20 years ago`,
    ],
    correctAnswer: 2,
    explanation: `Seawater would reach the wells nearest the coast first, while road salt should foul wells beside busy roads, so salty coastal wells and fresh roadside wells fit Hypothesis 1 and contradict Hypothesis 2. A spring peak right after snowmelt matches the road-salt mechanism instead. A steady rise in salt and saltier-tasting water are the shared observation both hypotheses explain, so they cannot separate them.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three students explain why bread becomes stale, hard, and dry-tasting after a few days.
Student 1: Water evaporates out of the bread into the air, leaving it hard.
Student 2: Starch molecules in the bread slowly rearrange into stiff crystals, which happens even if no water is lost.
Student 3: The bread absorbs moisture from the surrounding air, which makes its crumb tough.
A loaf sealed in an airtight bag lost no water and took in no moisture, yet it became stale in 3 days. This result is consistent with the explanation(s) of:`,
    options: [`Student 1 only`, `Student 2 only`, `Students 1 and 3 only`, `Students 1, 2, and 3`],
    correctAnswer: 1,
    explanation: `Student 2 says staling happens even without water loss, which matches a sealed loaf going stale. Student 1 requires water to leave the bread, and Student 3 requires moisture to enter it from the air; the loaf did neither, so the result contradicts both. Any answer that includes Student 1 or Student 3 therefore fails.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────── Part 3: Predictions and Assumptions ─────────────────────
  {
    question: `${QUAKES}

Based on Hypothesis 2, if the earthquakes continue for ten more years, they would most likely:`,
    options: [
      `become shallower from year to year`,
      `become deeper from year to year`,
      `stay at about the same depth`,
      `stop whenever pumping is paused`,
    ],
    correctAnswer: 0,
    explanation: `Hypothesis 2's cause is magma climbing toward the surface, and it says the earthquakes should become shallower year by year as the magma rises. Staying at the same depth is the prediction of Hypotheses 1 and 3, and stopping when pumping pauses is the prediction of Hypothesis 1. Deeper earthquakes would mean the magma was sinking, the reverse of the claim.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${QUAKES}

Suppose all of the disposal wells were shut down permanently. Which hypotheses would predict that the earthquakes continue at about their present rate?`,
    options: [
      `Hypothesis 1 only`,
      `Hypothesis 3 only`,
      `Hypotheses 1 and 2 only`,
      `Hypotheses 2 and 3 only`,
    ],
    correctAnswer: 3,
    explanation: `Shutting the wells removes the cause in Hypothesis 1 only, so Hypothesis 1 predicts far fewer earthquakes. In Hypotheses 2 and 3 the causes are rising magma and natural stress, which are unchanged, so both predict no change in the rate. Choosing Hypothesis 3 alone forgets that Hypothesis 2 also says the wells have nothing to do with it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${CAN}

Based on Student 2's explanation, if the hot can were left unsealed and held under cold running water in the same way, it would most likely:`,
    options: [
      `keep its shape, since air could flow back in`,
      `keep its shape, since the steam could escape`,
      `crumple as before, since the steam still condenses`,
      `crumple as before, since the walls still shrink`,
    ],
    correctAnswer: 3,
    explanation: `Student 2's cause is the sudden shrinking of the metal walls, which is unchanged when the can is open, and Student 2 says a hot can would crumple "sealed or not". Keeping its shape because air flows back in is what Students 1 and 3 would predict, since their mechanisms need a pressure difference. Condensing steam is Student 1's cause, not Student 2's.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${SEEDLING}

A small foil cap is placed over the tip of a seedling so that no light reaches the tip, while the rest of the stem is lit from the window. Based on Student 2's explanation, the seedling would most likely:`,
    options: [
      `bend toward the window, since the stem is still lit`,
      `grow straight up, since the tip cannot sense the light`,
      `bend away from the window, since the tip is shaded`,
      `stop growing, since the tip makes the growth substance`,
    ],
    correctAnswer: 1,
    explanation: `In Student 2's view the tip senses the direction of the light, so a covered tip sends no growth substance to one side more than another and the stem grows straight. Bending because the stem is still lit is Student 1's prediction, since Student 1 says every lit part responds. Student 2 never says a shaded tip reverses the bend or that growth stops.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${SEEDLING}

A seedling is lit equally from all sides and grows straight up. Which explanation of this result is most consistent with Student 2's view?`,
    options: [
      `No side of the stem received more growth substance than another.`,
      `Every side of the stem lost the same amount of water.`,
      `The tip could not sense light coming from all sides.`,
      `The stem made no growth substance under bright light.`,
    ],
    correctAnswer: 0,
    explanation: `Student 2 says bending comes from extra growth on the shaded side. With light from every direction there is no shaded side, so no side gets more growth substance and the stem grows straight. Equal water loss on every side explains the result with Student 1's mechanism. Student 2 says the tip senses light, and never says bright light stops the growth substance.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${CRATER}

Both scientists treat fractured quartz as a sign that a meteorite struck. Their reasoning depends on the assumption that:`,
    options: [
      `a meteorite impact leaves no ash or lava around a basin`,
      `the basin is wider than most volcanic craters on Earth`,
      `the basin is younger than the lake that now fills it`,
      `a volcanic eruption cannot fracture quartz in the same way`,
    ],
    correctAnswer: 3,
    explanation: `Fractured quartz can point to an impact only if nothing else at the site could make it. Deny that, so that an eruption could fracture quartz in the same way, and finding it would no longer separate the two views. The absence of ash and lava after an impact is stated by Scientist 1, so it is not an assumption, and it concerns different evidence. The age of the lake and the size of other craters play no part in the reasoning.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${KERU}

Scientist 2's explanation depends on the assumption that:`,
    options: [
      `the birds could not find enough food outside the forests`,
      `people did not hunt the birds after reaching the island`,
      `the island's climate stayed the same for 3,000 years`,
      `the birds had never needed to fear any predator`,
    ],
    correctAnswer: 0,
    explanation: `Scientist 2 moves from shrinking forests straight to falling bird numbers, which works only if the birds depended on the forests for food. Deny that, and smaller forests give no reason for a decline. Scientist 2 says people did hunt the last birds, and that the climate dried, so those two choices contradict the view. The lack of predators is a statement made by Scientist 1.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${KERU}

Pollen preserved in lake mud shows that forests covered the same share of Keru 700 years ago as they did 3,000 years ago. Does this finding weaken Scientist 2's view?`,
    options: [
      `Yes, because Scientist 2 says the forests shrank over that time.`,
      `Yes, because Scientist 2 says hunting killed most of the birds.`,
      `No, because Scientist 2 says the forests stayed the same size.`,
      `No, because Scientist 2 says people arrived 700 years ago.`,
    ],
    correctAnswer: 0,
    explanation: `Scientist 2 says the forests shrank to a few valleys as the climate dried, so forests of unchanged size contradict the view: yes. The other Yes gives hunting as the main killer, which is Scientist 1's claim. Unchanged forests are also Scientist 1's claim, not Scientist 2's, and the arrival date is true of both views but does nothing to answer the pollen evidence.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `${KERU}

The same kind of bird lived on a neighboring island that had the same climate history as Keru, but people never reached that island. Which pair of predictions fits the two views?`,
    options: [
      `Scientist 1: the birds died out there too. Scientist 2: the birds lived on.`,
      `Scientist 1: the birds lived on there. Scientist 2: the birds died out too.`,
      `Both scientists: the birds lived on there long after 600 years ago.`,
      `Both scientists: the birds died out there about 600 years ago.`,
    ],
    correctAnswer: 1,
    explanation: `For Scientist 1 the cause is hunting, and with no people that cause is removed, so the birds should have lived on. For Scientist 2 the cause is the drying climate, which the neighboring island shared, and Scientist 2 says that climate alone would have wiped out the birds even if people had never come, so the birds should have died out there as well. Having the birds die out for Scientist 1 and live on for Scientist 2 swaps the two views, and each "both" choice runs one scientist's mechanism for both of them.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Two students explain why a puddle dries faster on a windy day than on a calm day with the same air temperature.

Student 1: Wind sweeps away the water vapor just above the puddle, so more water molecules can leave the surface.

Student 2: Wind rubbing against the puddle warms the water, and warmer water evaporates faster.

Thermometers are placed in two identical puddles at the same air temperature, one sheltered from the wind and one exposed to it. Based on Student 2's explanation, which result would be expected?`,
    options: [
      `Both puddles' water stays at exactly the same temperature`,
      `The exposed puddle's water ends up warmer than the sheltered one's`,
      `The sheltered puddle's water is warmer than the exposed one's`,
      `The exposed puddle dries more slowly than the sheltered one`,
    ],
    correctAnswer: 1,
    explanation: `Student 2 says the wind warms the water it blows across, so the puddle exposed to the wind should have the warmer water. Equal water temperatures would fit Student 1, who says nothing about warming, rather than Student 2. A warmer sheltered puddle reverses Student 2's mechanism, and both students agree that the windy puddle dries faster, not more slowly.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Lizards on Island K are much larger than lizards of the same species on the nearby mainland.
Scientist 1: Island K has no predators, so its lizards live longer and keep growing throughout their longer lives.
Scientist 2: Island K's insects are unusually large, so its lizards get more food and grow bigger.
Suppose predators were brought to Island K while its insects stayed the same. Over many years, Scientist 1 would most likely predict that the average size of Island K lizards would:`,
    options: [
      `increase, since lizards would compete harder for insects`,
      `decrease, since lizards would no longer live as long`,
      `stay the same, since the insects would not change at all`,
      `stay the same, since predators would eat only small lizards`,
    ],
    correctAnswer: 1,
    explanation: `Scientist 1 says the lizards are large because they live long without predators, so adding predators should shorten their lives and shrink their average size. Predicting no change because the insects stay the same applies Scientist 2's food mechanism, not Scientist 1's. Neither scientist mentions competition for insects or which lizards predators would eat.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `${STONE_VIEWS}
After one storm, researchers measured four tracks. Stones J and L had started 5 m apart, and Stones K and M had started 5 m apart in another part of the lake bed.

| Stone | Mass (kg) | Track length (m) | Direction |
|---|---|---|---|
| J | 2 | 90 | northeast |
| L | 40 | 90 | northeast |
| K | 2 | 30 | northeast |
| M | 40 | 30 | northeast |

Which feature of these data can be explained by Scientist 2 but not by Scientist 1?`,
    options: [`All four of the stones moved toward the northeast.`, `Stones J and K have equal masses but unequal tracks.`, `Stones J and L have unequal masses but equal tracks.`, `All four of the stones moved after the same storm.`],
    correctAnswer: 2,
    explanation: `Scientist 1 says that a heavy stone leaves a shorter track than a light stone nearby, so the equal tracks of J and L conflict with that view. Scientist 2 expects them, because stones in one sheet move together whatever their mass. Both scientists use wind, which can push everything northeast after a storm. Stones J and K were in different places, where the wind or the ice sheet could differ, so neither scientist is troubled by their unequal tracks.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${STONE_VIEWS}
Instruments recorded four nights, all after rain.

| Night | Lowest temperature (°C) | Wind | Did stones move? |
|---|---|---|---|
| 1 | −4 | light | yes |
| 2 | 7 | strong | yes |
| 3 | −4 | none | no |
| 4 | 7 | none | no |

A geologist claims that Scientists 1 and 2 are each right on some nights but that neither explanation covers every night. Which two nights, taken together, best support this claim?`,
    options: [`Nights 1 and 2`, `Nights 1 and 3`, `Nights 2 and 4`, `Nights 3 and 4`],
    correctAnswer: 0,
    explanation: `The claim needs a night that only Scientist 2 can explain and a night that only Scientist 1 can explain. On Night 1 ice could form but the wind was light, which fits Scientist 2 and not Scientist 1, who needs strong wind. On Night 2 it was too warm for ice and the wind was strong, which fits only Scientist 1. With no wind, both scientists expect no movement, so Nights 3 and 4 fit both and instead count against Scientist 3.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${STONE_VIEWS}
Which of the following events could be explained by every one of the three scientists?`,
    options: [`After rain, on a −5°C night with strong wind from the north, a stone moves south.`, `After rain, on a −5°C night with strong wind from the south, a stone moves north.`, `After rain, on an 8°C night with strong wind from the north, a stone moves south.`, `After rain, on a −5°C night with no wind at all, a stone moves south.`],
    correctAnswer: 0,
    explanation: `Collect every requirement: Scientist 1 needs wet clay and strong wind, Scientist 2 needs water, freezing and wind, and Scientist 3 needs wet clay and movement toward the low southern end. Only a freezing night after rain with strong wind from the north, and a stone that moves south, meets them all. Movement to the north is uphill and rules out Scientist 3. At 8°C no ice forms, which rules out Scientist 2, and with no wind only Scientist 3 is left.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${STONE_VIEWS}
In one storm on a freezing night, a 40 kg stone moved 12 m and a 2 kg stone that started 5 m away moved 40 m. Both moved south. Which additional fact would allow Scientist 2 to explain these results?`,
    options: [`The clay under the two stones stayed slick for the whole night.`, `The two stones were frozen into sheets of ice that broke apart.`, `The wind blew from the north and was strong enough to push both stones.`, `The southern end of the lake bed is lower than the place they started.`],
    correctAnswer: 1,
    explanation: `For Scientist 2, stones in one sheet move the same distance, so 12 m and 40 m are a problem unless the stones were not in one sheet. If the ice broke into separate sheets, each piece could drift its own distance. Slick clay and a strong wind are what Scientist 1 uses, and a lower southern end is what Scientist 3 uses. None of those facts explains, in Scientist 2's terms, why two neighbors moved different distances.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${PINK_LAKE_VIEWS}
Scientists took pink lake water in August and collected its algae on a filter. They put the algae into clear water in a dark box for 10 minutes, and the algae were still pink. One scientist concludes that Student 3 must be wrong, since Student 3 says that algae kept in shade are colorless. Is this conclusion justified?`,
    options: [`Yes, because the algae were pink although the box was dark.`, `Yes, because the filter removed the dust that colors the water.`, `No, because the algae may have made their pigment before the test.`, `No, because the clear water was less salty than the lake in August.`],
    correctAnswer: 2,
    explanation: `Student 3 says what makes algae produce the pigment, and that algae kept in shade never turn pink. These algae had already spent August in strong sun and were pink when collected, and the pigment stays in the cells. Ten minutes in the dark tests nothing about how it was first made, so both algae views survive. Dust concerns Student 2, not Student 3. Student 3 gives salt no role, so the salt level of the box cannot rescue or defeat that view.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${PINK_LAKE_VIEWS}
Colorless algae were kept for a month in four tanks of lake water with no dust.

| Tank | Light | Salt level | Color after a month |
|---|---|---|---|
| 1 | strong sun | low | clear |
| 2 | shade | low | clear |
| 3 | strong sun | high | pink |
| 4 | shade | high | clear |

Which statement about Students 1 and 3 is supported by these results?`,
    options: [`Only Student 1 is right, since pink water appeared only at a high salt level.`, `Only Student 3 is right, since pink water appeared only in strong sun.`, `Each names one needed condition but is wrong that the other does not matter.`, `Neither names a needed condition, since three of the four tanks stayed clear.`],
    correctAnswer: 2,
    explanation: `Test each view in every tank. Student 1 predicts pink in Tanks 3 and 4, but Tank 4 stayed clear. Student 3 predicts pink in Tanks 1 and 3, but Tank 1 stayed clear. Only high salt together with strong sun gave pink water, so each student found a real condition and wrongly dismissed the other. Judging by Tank 3 alone seems to support either student, which is why Tanks 1 and 4 decide the question.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${PINK_LAKE_VIEWS}
Less summer rain leaves the lake saltier. The table describes four summers.

| Summer | Rain (mm) | Hours of strong sun in August | Days of dusty wind | Lake in August |
|---|---|---|---|---|
| A | 5 | 290 | 20 | pink |
| B | 6 | 120 | 0 | clear |
| C | 90 | 280 | 19 | pink |
| D | 95 | 110 | 21 | clear |

The four summers, taken together, are consistent with the explanation(s) of:`,
    options: [`Student 1 only`, `Student 2 only`, `Student 3 only`, `Students 2 and 3 only`],
    correctAnswer: 2,
    explanation: `Turn each column into a prediction. Low rain means high salt, so Student 1 expects pink in Summers A and B, but B was clear and C was pink. Student 2 expects pink in the dusty summers A, C and D, but D was clear. Student 3 expects pink in the sunny summers, A and C, which is what happened. Summers A and C alone would fit Student 2 as well, so Summer D is the one that separates those two views.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `${PINK_LAKE_VIEWS}
Scientists will place colorless algae in two tanks, with no dust. For which pair of tanks would Students 1 and 3 make opposite predictions about BOTH tanks?`,
    options: [`High salt in strong sun; low salt in shade`, `High salt in shade; low salt in strong sun`, `High salt in strong sun; low salt in strong sun`, `High salt in shade; low salt in shade`],
    correctAnswer: 1,
    explanation: `Student 1 looks only at salt, and Student 3 looks only at sun, so a tank separates them when it has one condition without the other. High salt in shade should be pink for Student 1 and clear for Student 3, and low salt in sun should be the reverse. With high salt in sun both predict pink, and with low salt in shade both predict clear. Each remaining pair includes one of those tanks, so it separates the students in only one tank.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `A candle stands in a shallow dish of water. A student lowers a glass jar over the burning candle until the rim of the jar is under the water. The flame goes out after a few seconds, and water rises inside the jar.

Student 1: The flame uses up the oxygen in the jar, and the water rises to fill the space that the oxygen had taken up. Burning also makes carbon dioxide, but it dissolves in the water at once and takes up no space. Heating of the air has no effect on the water level.

Student 2: The gases made by burning take up as much space as the oxygen that was used, so burning leaves no empty space. Instead, the flame heats the air around it as the jar comes down, and some of the hot, expanded air escapes. Once the flame is out, the air left in the jar cools and contracts, and the water is pushed up into the jar. Several candles heat more air than one candle does, so they make the water rise higher.

A video shows that the water level inside the jar did not change while the candle burned. All of the rise came in the minute after the flame went out. This observation most weakens the explanation of:`,
    options: [`Student 2, because no air could escape after the flame went out`, `Student 1, because the oxygen was used up while the flame burned`, `Student 1, because carbon dioxide formed while the flame burned`, `Student 2, because the air was hottest while the flame burned`],
    correctAnswer: 1,
    explanation: `In Student 1's view the water fills the space left by oxygen, and oxygen disappears only while the flame burns, so the water should rise during the burning. It did not. Student 1 already accounts for carbon dioxide by saying it dissolves at once, so its forming is no problem. Student 2 expects the rise only after the flame is out, when the air cools, so the air being hottest during the burning fits that view. Student 2 has the air escaping as the jar comes down, not after the flame goes out.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A candle stands in a shallow dish of water. A student lowers a glass jar over the burning candle until the rim of the jar is under the water. The flame goes out after a few seconds, and water rises inside the jar.

Student 1: The flame uses up the oxygen in the jar, and the water rises to fill the space that the oxygen had taken up. Burning also makes carbon dioxide, but it dissolves in the water at once and takes up no space. Heating of the air has no effect on the water level.

Student 2: The gases made by burning take up as much space as the oxygen that was used, so burning leaves no empty space. Instead, the flame heats the air around it as the jar comes down, and some of the hot, expanded air escapes. Once the flame is out, the air left in the jar cools and contracts, and the water is pushed up into the jar. Several candles heat more air than one candle does, so they make the water rise higher.

The candle was replaced by an electric coil that heated the air as much as the candle had but burned nothing. The jar was lowered over the hot coil, and the coil was then switched off. The water rose, but only half as far as it had with the candle. Which conclusion do the two trials best support?`,
    options: [`Student 2 is right, because the water rose when nothing was burned.`, `Student 1 is right, because the water rose farther when something burned.`, `Cooling air raises the water, but it did not cause the whole rise.`, `Using up oxygen raises the water, but cooling air has no effect on it.`],
    correctAnswer: 2,
    explanation: `With the coil there was no burning, so only Student 2's cooling air can account for that rise. Student 1 said heating has no effect, which is now contradicted. But equal heating gave only half the rise, so something more happened with the candle, and Student 2 said that burning adds nothing. Each student is right about one part and wrong to leave out the other.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A candle stands in a shallow dish of water. A student lowers a glass jar over the burning candle until the rim of the jar is under the water. The flame goes out after a few seconds, and water rises inside the jar.

Student 1: The flame uses up the oxygen in the jar, and the water rises to fill the space that the oxygen had taken up. Burning also makes carbon dioxide, but it dissolves in the water at once and takes up no space. Heating of the air has no effect on the water level.

Student 2: The gases made by burning take up as much space as the oxygen that was used, so burning leaves no empty space. Instead, the flame heats the air around it as the jar comes down, and some of the hot, expanded air escapes. Once the flame is out, the air left in the jar cools and contracts, and the water is pushed up into the jar. Several candles heat more air than one candle does, so they make the water rise higher.

The candle test was repeated with the dish filled with a light oil. Carbon dioxide does not dissolve in this oil. The flame went out after the same time as before, and the oil rose exactly as far as the water had. How does this result bear on the two explanations?`,
    options: [`It weakens Student 1's, because the new gas could not dissolve.`, `It weakens Student 2's, because the oil could not take up the gas.`, `It supports Student 1's, because the flame still used up oxygen.`, `It fits both, because the liquid rose exactly as far as before.`],
    correctAnswer: 0,
    explanation: `Student 1 needs the carbon dioxide to dissolve at once, because otherwise it would fill the space the oxygen left. With oil it cannot dissolve, so Student 1 would expect little or no rise, yet the oil rose just as far. Student 2 never said that any gas dissolves: the heated air cools in either case, so the same rise fits. Oxygen being used up is not enough for Student 1 if another gas takes its place.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A candle stands in a shallow dish of water. A student lowers a glass jar over the burning candle until the rim of the jar is under the water. The flame goes out after a few seconds, and water rises inside the jar.

Student 1: The flame uses up the oxygen in the jar, and the water rises to fill the space that the oxygen had taken up. Burning also makes carbon dioxide, but it dissolves in the water at once and takes up no space. Heating of the air has no effect on the water level.

Student 2: The gases made by burning take up as much space as the oxygen that was used, so burning leaves no empty space. Instead, the flame heats the air around it as the jar comes down, and some of the hot, expanded air escapes. Once the flame is out, the air left in the jar cools and contracts, and the water is pushed up into the jar. Several candles heat more air than one candle does, so they make the water rise higher.

In identical jars, the water rose 2 cm with one candle and 5 cm with three candles. Student 2 says that this shows Student 1 is wrong, since both jars held the same amount of oxygen. Which additional finding would best allow Student 1 to explain the result without giving up any part of the original view?`,
    options: [`Three candles heat the air in the jar more than one candle does.`, `Three candles make more carbon dioxide than can dissolve in the water.`, `One candle goes out while much of the oxygen is still in the jar.`, `Three candles go out in less time than one candle does.`],
    correctAnswer: 2,
    explanation: `Student 1 ties the rise to the oxygen used, not to the oxygen present at the start. If one candle goes out with much oxygen left and three candles use more of it, three candles leave more space and the water rises higher. More heating is Student 2's reason, and Student 1 says heating has no effect. Going out sooner says nothing about how much oxygen was used. Carbon dioxide that stays undissolved would take up space and make the rise smaller.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The thin air of Planet Osk contains methane. Sunlight destroys any methane in the air within about 300 years.

Scientist 1: Microbes living just below the ground make the methane. They are active only in the warm season, when liquid water is present there, so the methane level should rise in each warm season.

Scientist 2: The methane forms deep underground, where liquid water meets hot rock. No living thing is involved. The gas leaks out through cracks at the same rate all year.

Scientist 3: No methane is being made on Osk today. Methane was trapped in ice below the ground billions of years ago. In each warm season some of this ice turns to vapor and lets its methane out, so the methane level should rise.

Which statement must be accepted by all three scientists?`,
    options: [`Methane has entered Osk's air in the last 300 years.`, `Methane is still being made somewhere on Osk at present.`, `The methane level on Osk is highest in the warm season.`, `Liquid water is present at least part of the year on Osk.`],
    correctAnswer: 0,
    explanation: `Sunlight destroys methane within about 300 years, so any methane in the air now must have entered recently. All three views supply it: from microbes, from leaks or from ice. Scientist 3 says that no methane is being made today, and needs only ice and vapor, not liquid water. Scientist 2 expects a steady leak, with no warm-season high.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The thin air of Planet Osk contains methane. Sunlight destroys any methane in the air within about 300 years.

Scientist 1: Microbes living just below the ground make the methane. They are active only in the warm season, when liquid water is present there, so the methane level should rise in each warm season.

Scientist 2: The methane forms deep underground, where liquid water meets hot rock. No living thing is involved. The gas leaks out through cracks at the same rate all year.

Scientist 3: No methane is being made on Osk today. Methane was trapped in ice below the ground billions of years ago. In each warm season some of this ice turns to vapor and lets its methane out, so the methane level should rise.

A space probe finds that the methane level on Osk rises in every warm season. Which additional finding would best show which of the remaining explanations is correct?`,
    options: [`The ice below the ground holds no trapped methane at all.`, `The methane enters the air through cracks in the ground.`, `The methane level rises by the same amount in each warm season.`, `The ice below the ground turns to vapor in each warm season.`],
    correctAnswer: 0,
    explanation: `The warm-season rise goes against Scientist 2, so the choice is between Scientists 1 and 3. If the ice holds no methane, Scientist 3's source is gone and Scientist 1's remains. Ice turning to vapor is something Scientist 3 needs, but Scientist 1 never denies it, so it does not decide between them. A rise of equal size each year, or gas coming up through cracks, could happen with either source.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The thin air of Planet Osk contains methane. Sunlight destroys any methane in the air within about 300 years.

Scientist 1: Microbes living just below the ground make the methane. They are active only in the warm season, when liquid water is present there, so the methane level should rise in each warm season.

Scientist 2: The methane forms deep underground, where liquid water meets hot rock. No living thing is involved. The gas leaks out through cracks at the same rate all year.

Scientist 3: No methane is being made on Osk today. Methane was trapped in ice below the ground billions of years ago. In each warm season some of this ice turns to vapor and lets its methane out, so the methane level should rise.

Suppose that the methane level on Osk were found to stay the same all year, every year. Which statement would be consistent with this finding but NOT shown by it?`,
    options: [`Methane forms where liquid water meets hot rock.`, `Methane has been entering the air in recent years.`, `Methane does not enter the air faster in the warm season.`, `Methane enters the air about as fast as sunlight destroys it.`],
    correctAnswer: 0,
    explanation: `A steady level shows that methane arrives as fast as it is destroyed, that this is still going on, and that the warm season brings no extra supply. It weakens Scientists 1 and 3, but that does not prove where the gas comes from. Any source that leaked steadily would give the same steady level, so the meeting of water and hot rock remains an untested part of Scientist 2's view.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The thin air of Planet Osk contains methane. Sunlight destroys any methane in the air within about 300 years.

Scientist 1: Microbes living just below the ground make the methane. They are active only in the warm season, when liquid water is present there, so the methane level should rise in each warm season.

Scientist 2: The methane forms deep underground, where liquid water meets hot rock. No living thing is involved. The gas leaks out through cracks at the same rate all year.

Scientist 3: No methane is being made on Osk today. Methane was trapped in ice below the ground billions of years ago. In each warm season some of this ice turns to vapor and lets its methane out, so the methane level should rise.

For Scientist 3's explanation to work, which of the following must be true?`,
    options: [`Microbes lived on Osk when the ice trapped the methane.`, `Sunlight does not destroy methane trapped in the ice.`, `The rock below the ice is too cold to react with water.`, `The ice with the methane formed within the last 300 years.`],
    correctAnswer: 1,
    explanation: `Scientist 3 says the methane was trapped billions of years ago and is still being let out. Sunlight destroys methane in the air within 300 years, so the trapped methane must have been protected from it. Ice only 300 years old contradicts Scientist 3's own account. Scientist 3 says nothing about how the ancient methane was made, so microbes are not required. Cold rock would count against Scientist 2, but Scientist 3's source would work either way.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In autumn, a certain songbird flies southwest at night. Even birds raised by people, which have never made the trip, fly the right way.

Scientist 1: In its first summer, a young bird watches the night sky and learns the point around which the stars turn. Later it flies by the stars. A bird that cannot see stars has no sense of direction, and Earth's magnetic field is of no use to it.

Scientist 2: The birds are born with a magnetic sense that tells them which way is southwest. Nothing has to be learned, and the stars play no part.

Scientist 3: The birds are born with a magnetic sense. In its first summer, a young bird uses this sense to learn which stars lie to the southwest. From then on it flies by the stars alone whenever it can see them, and it uses its magnetic sense only when it cannot see stars or has never learned them.

Adult birds that had made the trip before were tested on a clear night in an open cage. Coils around the cage reversed the direction of the magnetic field. The birds still headed southwest. This result is consistent with the view(s) of:`,
    options: [`Scientist 1 only`, `Scientists 1 and 3 only`, `Scientist 2 only`, `Scientists 2 and 3 only`],
    correctAnswer: 1,
    explanation: `These birds could see the stars and had already learned them. Scientist 1 says that they fly by the stars and ignore the field, and Scientist 3 says that they fly by the stars alone whenever they can see them. Both expect southwest. Scientist 2 expects the reversed field to send the birds the opposite way. It is easy to drop Scientist 3, who does include a magnetic sense, but only for nights without stars or for birds that have not learned them.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In autumn, a certain songbird flies southwest at night. Even birds raised by people, which have never made the trip, fly the right way.

Scientist 1: In its first summer, a young bird watches the night sky and learns the point around which the stars turn. Later it flies by the stars. A bird that cannot see stars has no sense of direction, and Earth's magnetic field is of no use to it.

Scientist 2: The birds are born with a magnetic sense that tells them which way is southwest. Nothing has to be learned, and the stars play no part.

Scientist 3: The birds are born with a magnetic sense. In its first summer, a young bird uses this sense to learn which stars lie to the southwest. From then on it flies by the stars alone whenever it can see them, and it uses its magnetic sense only when it cannot see stars or has never learned them.

For which test of adult birds that have made the trip before would Scientists 2 and 3 make the same prediction and Scientist 1 a different one?`,
    options: [`A clear night with the natural magnetic field`, `A cloudy night with the natural magnetic field`, `A clear night with the magnetic field reversed`, `A planetarium with its star pattern turned halfway around`],
    correctAnswer: 1,
    explanation: `On a cloudy night no stars can be seen. Scientist 1 says the birds have no direction, while Scientists 2 and 3 both have them use the magnetic sense and head southwest. On a clear natural night all three predict southwest. With the field reversed, Scientists 1 and 3 say southwest and Scientist 2 says northeast. With the stars turned around, Scientists 1 and 3 say northeast and Scientist 2 says southwest.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In autumn, a certain songbird flies southwest at night. Even birds raised by people, which have never made the trip, fly the right way.

Scientist 1: In its first summer, a young bird watches the night sky and learns the point around which the stars turn. Later it flies by the stars. A bird that cannot see stars has no sense of direction, and Earth's magnetic field is of no use to it.

Scientist 2: The birds are born with a magnetic sense that tells them which way is southwest. Nothing has to be learned, and the stars play no part.

Scientist 3: The birds are born with a magnetic sense. In its first summer, a young bird uses this sense to learn which stars lie to the southwest. From then on it flies by the stars alone whenever it can see them, and it uses its magnetic sense only when it cannot see stars or has never learned them.

Young birds spend their whole first summer outdoors, where they can see the stars, but coils reverse the magnetic field around their cage. In autumn the coils are switched off, and the birds are tested on a clear night. Which set of predictions fits the three views?`,
    options: [`Scientist 1: southwest; Scientist 2: northeast; Scientist 3: northeast`, `Scientist 1: southwest; Scientist 2: southwest; Scientist 3: southwest`, `Scientist 1: southwest; Scientist 2: southwest; Scientist 3: northeast`, `Scientist 1: southwest; Scientist 2: northeast; Scientist 3: southwest`],
    correctAnswer: 2,
    explanation: `Scientist 1's birds learned the turning of the stars, which the coils do not change, so they go southwest. Scientist 2's birds learn nothing, and on the test night the field is natural, so they go southwest too. Scientist 3's birds used the reversed field all summer to learn which stars lie to the southwest, so they learned the wrong ones, and on a clear night they follow the stars alone: northeast. Sending Scientist 2's birds northeast forgets that the coils were off for the test.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In autumn, a certain songbird flies southwest at night. Even birds raised by people, which have never made the trip, fly the right way.

Scientist 1: In its first summer, a young bird watches the night sky and learns the point around which the stars turn. Later it flies by the stars. A bird that cannot see stars has no sense of direction, and Earth's magnetic field is of no use to it.

Scientist 2: The birds are born with a magnetic sense that tells them which way is southwest. Nothing has to be learned, and the stars play no part.

Scientist 3: The birds are born with a magnetic sense. In its first summer, a young bird uses this sense to learn which stars lie to the southwest. From then on it flies by the stars alone whenever it can see them, and it uses its magnetic sense only when it cannot see stars or has never learned them.

Young birds were raised in rooms from which they never saw the sky. In autumn, in a closed room with the natural magnetic field, they headed southwest. What does this result show about the three views?`,
    options: [`It supports Scientist 2 over Scientists 1 and 3, because no stars were needed.`, `It weakens Scientist 1 but does not help choose between Scientists 2 and 3.`, `It supports Scientist 3 over Scientists 1 and 2, because the birds were young.`, `It weakens Scientists 1 and 3, because the birds had never learned the stars.`],
    correctAnswer: 1,
    explanation: `Scientist 1 says that a bird that cannot see stars has no sense of direction, so this result goes against that view. Scientist 2 expects southwest from the inborn magnetic sense. Scientist 3 expects it as well, because a bird that has never learned the stars uses its magnetic sense. Stars matter in Scientist 3's view only for birds that have learned them and can see them, so their absence here is no problem for it.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two identical open cups, one holding water at 80°C and one holding an equal mass of water at 30°C, were set on a frost-covered shelf in a freezer. The hot water froze solid first.

Student 1: Much of the hot water evaporated, so less water was left to freeze. If evaporation were prevented, the hot water would not freeze first.

Student 2: Heating drove out the gases that were dissolved in the hot water. Dissolved gas lowers the temperature at which water freezes, so the cooler water, which still held its gases, had to get colder before it froze. If neither cup held dissolved gas, the hot water would not freeze first.

Student 3: The hot cup melted the frost under it and then sat directly on the cold shelf, so it lost heat quickly. The frost under the cooler cup kept heat in. If the cups did not rest on frost, the hot water would not freeze first.

The cups were weighed after freezing. The cup that had held hot water had lost 15% of its water, and the other cup had lost 2%. Student 1 says that this proves that evaporation is the reason the hot water froze first. Is Student 1 justified?`,
    options: [`No, because some water evaporated from the cup of cooler water as well.`, `Yes, because less water was left to freeze in the cup of hot water.`, `Yes, because the hot water lost more water than the cooler water did.`, `No, because Students 2 and 3 could accept that more hot water evaporated.`],
    correctAnswer: 3,
    explanation: `The weighing confirms that evaporation happened, not that it was the reason for the faster freezing. Nothing in the views of Students 2 and 3 denies that hot water evaporates more. They say that something else made the difference, and this result fits their explanations too. The small loss from the cooler cup does not hurt Student 1, who needs only that the hot water lost more.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two identical open cups, one holding water at 80°C and one holding an equal mass of water at 30°C, were set on a frost-covered shelf in a freezer. The hot water froze solid first.

Student 1: Much of the hot water evaporated, so less water was left to freeze. If evaporation were prevented, the hot water would not freeze first.

Student 2: Heating drove out the gases that were dissolved in the hot water. Dissolved gas lowers the temperature at which water freezes, so the cooler water, which still held its gases, had to get colder before it froze. If neither cup held dissolved gas, the hot water would not freeze first.

Student 3: The hot cup melted the frost under it and then sat directly on the cold shelf, so it lost heat quickly. The frost under the cooler cup kept heat in. If the cups did not rest on frost, the hot water would not freeze first.

Some water was boiled, covered, and cooled to 30°C. Equal masses of this water and of ordinary water at 30°C were put in identical open cups on the frost-covered shelf. The boiled water froze first. Which student's explanation predicts this result?`,
    options: [`Student 1's and Student 2's, because the water had once been hot`, `Student 3's only, because both cups stood on frost`, `Student 2's only, because boiling drives out dissolved gas`, `Student 1's only, because some water is lost during boiling`],
    correctAnswer: 2,
    explanation: `Both cups began at 30°C with equal masses. They would lose about the same amount to evaporation in the freezer and melt about the same amount of frost, so Students 1 and 3 expect no difference. Boiling drove out the dissolved gas, so Student 2 expects the boiled water to freeze sooner. Water lost during the boiling does not matter, because the masses were equal when the cups went into the freezer.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two identical open cups, one holding water at 80°C and one holding an equal mass of water at 30°C, were set on a frost-covered shelf in a freezer. The hot water froze solid first.

Student 1: Much of the hot water evaporated, so less water was left to freeze. If evaporation were prevented, the hot water would not freeze first.

Student 2: Heating drove out the gases that were dissolved in the hot water. Dissolved gas lowers the temperature at which water freezes, so the cooler water, which still held its gases, had to get colder before it froze. If neither cup held dissolved gas, the hot water would not freeze first.

Student 3: The hot cup melted the frost under it and then sat directly on the cold shelf, so it lost heat quickly. The frost under the cooler cup kept heat in. If the cups did not rest on frost, the hot water would not freeze first.

A teacher wants a test in which Student 1 would predict that the hot water freezes first and Students 2 and 3 would predict that it does not. In the test, the cups should be:`,
    options: [`open and hung from strings, with neither sample boiled beforehand`, `covered and hung from strings, with both samples boiled beforehand`, `open and hung from strings, with both samples boiled beforehand`, `open and set on frost, with both samples boiled beforehand`],
    correctAnswer: 2,
    explanation: `Keep the cause Student 1 names and take away the other two. Open cups allow evaporation. Boiling both samples leaves dissolved gas in neither, which removes Student 2's cause, and hanging the cups keeps them off the frost, which removes Student 3's. Setting the cups on frost lets Student 3 expect the hot water to win, leaving the samples unboiled lets Student 2 expect it, and covering the cups removes Student 1's own cause.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Tarn River does not go around Cobb Ridge, a long ridge of hard rock. It flows straight through the ridge in a deep, narrow gap.

Scientist 1: The river is older than the ridge. It was already flowing across flat land when the ridge began to rise slowly across its path. The river kept its course and cut the gap as the ridge rose.

Scientist 2: The ridge is older than the river. Long after the ridge had formed, thick layers of soft sediment buried it and left a flat surface on top. The river began on that flat surface and cut down through the soft layers until it reached the buried ridge. By then it was held in its own valley, so it went on cutting down through the hard rock. Later, the rest of the soft sediment washed away from around the ridge.

Geologists find river gravel on the flat top of Cobb Ridge, right beside the gap and far above the river. How does this finding bear on the two explanations?`,
    options: [`It supports only Scientist 1's, since rising rock would lift the gravel.`, `It supports only Scientist 2's, since the river once ran above the ridge.`, `It fits both, since each has the river once flowing at the ridge top's level.`, `It fits neither, since a river lays down gravel only at its present level.`],
    correctAnswer: 2,
    explanation: `In Scientist 1's view the river ran over the land before the ridge rose, so its old bed would be carried up with the rock. In Scientist 2's view the river cut down from above and crossed the top of the ridge before it cut the gap. Either way, gravel would be left on top. Each single-view choice gives a true reason but overlooks that the other view also explains the gravel.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The Tarn River does not go around Cobb Ridge, a long ridge of hard rock. It flows straight through the ridge in a deep, narrow gap.

Scientist 1: The river is older than the ridge. It was already flowing across flat land when the ridge began to rise slowly across its path. The river kept its course and cut the gap as the ridge rose.

Scientist 2: The ridge is older than the river. Long after the ridge had formed, thick layers of soft sediment buried it and left a flat surface on top. The river began on that flat surface and cut down through the soft layers until it reached the buried ridge. By then it was held in its own valley, so it went on cutting down through the hard rock. Later, the rest of the soft sediment washed away from around the ridge.

New measurements show that Cobb Ridge finished rising 60 million years ago and that the Tarn River is only 10 million years old. Which statement about the two explanations is best supported?`,
    options: [`Scientist 1's is ruled out, but the soft layers still need evidence.`, `Scientist 2's is confirmed, because only two explanations were given.`, `Scientist 1's still holds if the ridge rose slowly enough to be cut.`, `Both are ruled out, because the river is much younger than the ridge.`],
    correctAnswer: 0,
    explanation: `Scientist 1 needs the river to be there before the ridge rose, and these ages rule that out no matter how slowly the ridge rose. Scientist 2 needs the ridge to be older, so the ages fit that view. But the ages do not show that soft sediment once buried the ridge, and that is the heart of Scientist 2's explanation. Ruling out one of two ideas does not prove the other, because both could be wrong.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Tarn River does not go around Cobb Ridge, a long ridge of hard rock. It flows straight through the ridge in a deep, narrow gap.

Scientist 1: The river is older than the ridge. It was already flowing across flat land when the ridge began to rise slowly across its path. The river kept its course and cut the gap as the ridge rose.

Scientist 2: The ridge is older than the river. Long after the ridge had formed, thick layers of soft sediment buried it and left a flat surface on top. The river began on that flat surface and cut down through the soft layers until it reached the buried ridge. By then it was held in its own valley, so it went on cutting down through the hard rock. Later, the rest of the soft sediment washed away from around the ridge.

Which finding, if it were made, would be the hardest for Scientist 1 to explain?`,
    options: [`River gravel on top of the ridge, laid down before the ridge rose`, `Thick lake mud just upstream of the ridge, laid down as the ridge rose`, `Soft sediment near the ridge, laid down long after the ridge had risen`, `River sand just downstream of the ridge, laid down as the ridge rose`],
    correctAnswer: 1,
    explanation: `Scientist 1 needs the river to cut down as fast as the ridge rose, so that it never stopped flowing across. A lake that formed just upstream as the ridge rose would mean that the ridge had dammed the river. Gravel from before the rise and river sand downstream during the rise are both what Scientist 1 expects. Sediment laid down near the ridge long after it had risen came too late to affect how the gap formed in Scientist 1's view.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-conflicting-viewpoints-act')
