import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-effective-language-use-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Goal says 'emphasize a difference / change / disproportion between X and Y'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Honeybees can see ultraviolet light.
- Humans cannot see ultraviolet light.
- Many flowers have patterns that show only in ultraviolet light.
- Honeybees visit flowers to collect nectar.

The student wants to emphasize a difference between honeybee vision and human vision. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Many flowers have patterns in ultraviolet light, which honeybees are able to see.`,
          r`Honeybees visit flowers for nectar, and many flowers have ultraviolet patterns.`,
          r`Honeybees can see ultraviolet light, which is invisible to the human eye.`,
          r`Humans cannot see ultraviolet light, the light that shows patterns on flowers.`,
        ],
        correctAnswer: 2,
        explanation: r`A difference needs both bees and humans in one sentence, measured on the same thing, and only the invisible-to-the-human-eye option does that. The flower-patterns option and the humans-cannot option each carry one half. The nectar option joins two facts about bees and flowers and compares nothing.`,
      },
      {
        question: r`A student's goal is to emphasize the change in a glacier's length. The draft sentence reads: "By 2020, the glacier had shrunk to 3 kilometers long, its shortest length on record." Why does the sentence fall short of the goal?`,
        options: [
          r`It gives the later length but no earlier length to compare it with.`,
          r`It names a record instead of explaining why the glacier shrank.`,
          r`It uses a number where the goal calls for a description in words.`,
          r`It describes only one glacier where the goal calls for two of them.`,
        ],
        correctAnswer: 0,
        explanation: r`A change needs the earlier state and the later state, and the draft gives only the 2020 length, so nothing is measured against it. The goal asks for the change, not its cause, so a missing explanation is not the problem. Numbers are welcome, and the goal concerns a single glacier.`,
      },
    ],
  },
  [r`Goal says 'explain why...' or 'explain the connection between...'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Fresh snow is full of trapped air.
- Trapped air slows the flow of heat.
- Small animals that tunnel under the snow stay warmer than those on its surface.
- In some regions, snow covers the ground for five months.

The student wants to explain why animals under the snow stay warmer than animals above it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Small animals that tunnel under the snow stay warmer than those that stay on top.`,
          r`Because snow traps air, which slows heat flow, animals beneath it lose less heat.`,
          r`Air that is trapped inside a material slows the flow of heat through that material.`,
          r`In some regions snow covers the ground for five months, and it is full of trapped air.`,
        ],
        correctAnswer: 1,
        explanation: r`Only the because-snow-traps-air option runs from the cause to the outcome: trapped air slows heat flow, so animals under the snow lose less heat. The stay-warmer option restates the outcome. The trapped-air option is a middle link with no snow or animals in it, and the five-months option adds background to the first link.`,
      },
      {
        question: r`A student has these notes: cutting an onion breaks its cells; the broken cells release a gas; the gas reacts with moisture in the eyes to form an irritant. The goal is to explain why cutting onions makes people's eyes water. The draft reads: "Cutting an onion breaks its cells, which release a gas." What does the draft still need?`,
        options: [
          r`A sentence that says what an onion is and where it is grown.`,
          r`A second fact that pulls against the fact already stated.`,
          r`The time the gas takes to travel from the onion to the eyes.`,
          r`The last link: the gas forms an irritant, so the eyes water.`,
        ],
        correctAnswer: 3,
        explanation: r`An explanation must reach the outcome, and the draft stops at the gas, so it needs the link from the gas to the watering eyes. A definition of an onion serves an introduce goal, and an opposing fact serves a tension goal. The travel time is not in the notes and is not part of the chain.`,
      },
    ],
  },
  [r`Goal says 'introduce X to an audience unfamiliar with it'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Kombucha is a fizzy drink made by fermenting sweet tea with yeast and bacteria.
- It has been brewed in China and Russia for centuries.
- Sales of kombucha in the United States grew sharply after 2010.

The student wants to introduce kombucha to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Kombucha, brewed for centuries in China and Russia, sold strongly in the US after 2010.`,
          r`Sales of kombucha in the United States grew sharply in the years after 2010.`,
          r`Kombucha has been brewed for centuries, both in China and in Russia.`,
          r`Kombucha is a fizzy drink made by fermenting sweet tea with yeast and bacteria.`,
        ],
        correctAnswer: 3,
        explanation: r`A reader who has never heard of kombucha first needs to know what it is, and only the fizzy-drink option says what it is made of. The centuries option gives history and the sales option gives a result, and the option that combines them does both, so each assumes the reader already knows the drink.`,
      },
      {
        question: r`A student is writing for readers who have never heard of a sextant. Which sentence best introduces the sextant to these readers?`,
        options: [
          r`The sextant, long used by sailors, was gradually replaced by satellite navigation.`,
          r`A sextant is a handheld tool that measures the angle between a star and the horizon.`,
          r`Sailors used sextants for centuries, and some navy cadets still learn to use one.`,
          r`Readings from a sextant let a navigator work out a ship's latitude at sea.`,
        ],
        correctAnswer: 1,
        explanation: r`An introduction names the object and says what it is or does, which only the handheld-tool sentence does. The replaced-by-satellite sentence gives history, the cadets sentence gives users, and the latitude sentence gives a result, so each assumes the reader already knows what a sextant is.`,
      },
    ],
  },
  [r`Goal says 'present the central finding to an audience already familiar with X'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Octopuses can change the color of their skin.
- Researcher Tomas Lind filmed 50 octopuses for a total of 400 hours.
- He recorded every fight between two octopuses.
- He found that octopuses darkened their skin before 80 percent of their fights.

The student wants to present Lind's central finding to an audience already familiar with octopuses' color changes. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Lind found that octopuses darkened their skin before 80 percent of their fights.`,
          r`Lind filmed 50 octopuses for a total of 400 hours to study how they fight.`,
          r`Octopuses are animals that can change the color of their skin, as Lind saw.`,
          r`Lind's study recorded every fight between two octopuses over 400 hours.`,
        ],
        correctAnswer: 0,
        explanation: r`Only the 80-percent option answers "What did the study find?" The 50-octopuses option gives the study's scope and the recorded-every-fight option gives its method, so neither reports a result. The color-change option explains something this audience already knows.`,
      },
      {
        question: r`A student wants to present a commuting study's central finding to readers who already know the research area. Which sentence does that?`,
        options: [
          r`The researchers surveyed 2,000 commuters in four cities over three years.`,
          r`The team used phone surveys and travel diaries to collect its data.`,
          r`The study found that commuters who walked reported less stress than drivers.`,
          r`Commuting has long interested both city planners and doctors.`,
        ],
        correctAnswer: 2,
        explanation: r`A central finding reports what the study found, and only the walked-reported-less-stress sentence gives a result. The 2,000-commuters sentence is scope and the phone-surveys sentence is method, both of which describe the work without a result. The planners-and-doctors sentence is background this audience does not need.`,
      },
    ],
  },
  [r`Goal says 'emphasize the trade-off in choosing/adding X'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Lowering a bicycle's tire pressure improves grip on rough trails.
- Lower tire pressure also makes the bike roll more slowly on pavement.
- Tire pressure is measured in pounds per square inch.

The student wants to emphasize the trade-off involved in lowering a bicycle's tire pressure. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Lowering a bicycle's tire pressure improves its grip when it is ridden on rough trails.`,
          r`A bicycle with lower tire pressure rolls more slowly when it is ridden on pavement.`,
          r`Tire pressure, which riders often adjust, is measured in pounds per square inch.`,
          r`Lower tire pressure improves grip on rough trails but slows the bike on pavement.`,
        ],
        correctAnswer: 3,
        explanation: r`A trade-off needs the gain and the cost of the same choice together, and only the grip-but-slows option has both. The improves-grip option is the gain alone and the rolls-more-slowly option is the cost alone. The pounds-per-square-inch option is background and names neither end.`,
      },
      {
        question: r`A student writes: "Rooftop solar panels cut a home's electricity bills, but they lose most of their output under heavy snow." Which goal does this sentence best accomplish?`,
        options: [
          r`To introduce rooftop solar panels to an audience unfamiliar with them`,
          r`To emphasize the trade-off involved in installing rooftop solar panels`,
          r`To emphasize a cost of rooftop solar panels rather than their benefit`,
          r`To emphasize the change in a home's electricity bills over the years`,
        ],
        correctAnswer: 1,
        explanation: r`The sentence holds a gain (lower bills) and a cost (lost output in snow) joined by but, which is the shape of a trade-off. It cannot serve a cost-rather-than-benefit goal, because it includes the benefit. It never says what a solar panel is, and it gives no earlier and later bills, so it shows no change.`,
      },
    ],
  },
  [r`Goal says 'emphasize the advantage X holds over Y' — and one option has the passage's most vivid number`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- LED bulbs last about 25,000 hours.
- Incandescent bulbs last about 1,000 hours.
- Incandescent bulbs give a warmer light that many people prefer.

The student wants to emphasize an advantage incandescent bulbs hold over LED bulbs. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Many people prefer the warmer light of incandescent bulbs to that of LED bulbs.`,
          r`An LED bulb lasts about 25,000 hours, while an incandescent lasts about 1,000.`,
          r`Each kind of bulb has a strength: one lasts longer, the other gives warmer light.`,
          r`An incandescent bulb lasts only about 1,000 hours before it has to be replaced.`,
        ],
        correctAnswer: 0,
        explanation: r`Only the warmer-light option gives a fact that favors incandescent bulbs over LED bulbs. The 25,000-hours option has the most striking number, but it argues for LED bulbs. The only-1,000-hours option states the incandescent bulb's weakness, and the each-has-a-strength option ranks neither.`,
      },
      {
        question: r`A student's goal is to emphasize the advantage trains hold over planes for short trips. The student picks: "A plane flies at about 800 kilometers per hour, while a fast train reaches about 300." What is wrong with this choice?`,
        options: [
          r`It states a fact about planes and gives none about trains.`,
          r`It ranks neither form of travel above the other one.`,
          r`It uses numbers where the goal calls for a description.`,
          r`Its striking figures favor planes, the side not assigned.`,
        ],
        correctAnswer: 3,
        explanation: r`The speeds are vivid, but they show planes are faster, which argues for the side the goal did not ask the student to favor. The sentence does mention trains and does rank one above the other, just in the wrong direction. Numbers are fine when they support the right side.`,
      },
    ],
  },
  [r`An option genuinely contrasts the two things, but the goal named a specific dimension (such as lifespan, cost or upkeep)`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Copper pans heat evenly across their base.
- Cast-iron pans heat unevenly, with hot spots over the flame.
- Copper pans must be polished to stay shiny.
- Cast-iron pans must be oiled to keep from rusting.

The student wants to emphasize a difference in the upkeep each kind of pan needs. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Copper pans heat evenly across the base, whereas cast-iron pans develop hot spots.`,
          r`Copper pans must be polished to stay shiny, whereas cast-iron pans must be oiled.`,
          r`Cast-iron pans must be oiled to keep from rusting, and they heat unevenly as well.`,
          r`Copper pans heat evenly, whereas cast-iron pans must be oiled to prevent rust.`,
        ],
        correctAnswer: 1,
        explanation: r`The goal names upkeep, and only the polished-whereas-oiled option measures both pans on it. The hot-spots option is a true contrast on heating, the wrong dimension. The oiled-and-unevenly option covers only cast iron, and the heat-evenly-whereas-oiled option sets heating against upkeep, so it compares nothing.`,
      },
      {
        question: r`The goal reads: "The student wants to emphasize a difference between the two bridges in how long each took to build." For each bridge, what must the correct sentence state?`,
        options: [
          r`The year in which it first opened to traffic`,
          r`Its length and the river that it crosses`,
          r`How long its construction took from start to end`,
          r`The engineer who designed it and when`,
        ],
        correctAnswer: 2,
        explanation: r`The goal's last phrase names the dimension, building time, so both bridges must be measured on it. An opening year alone does not give a duration, and length or designer are other dimensions. A contrast on any of those would be the wrong-dimension trap.`,
      },
    ],
  },
  [r`One choice names the program, policy, or installation that produced the shift, and the notes make it look authoritative. When is that choice wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student's goal is to emphasize the change in a river's salmon count. The student picks: "In 2010, engineers removed the dam that had blocked the river for 90 years." Why is this the wrong choice?`,
        options: [
          r`It names the action that may have caused the change, not the change itself.`,
          r`It gives the salmon count after the dam came down but not the count before.`,
          r`It describes the dam's history rather than the dam's effect on electricity.`,
          r`It contrasts two different rivers when the goal concerns only one river.`,
        ],
        correctAnswer: 0,
        explanation: r`The dam's removal is a likely cause of the change, but the goal asks for the change itself: the salmon count before and after. The sentence gives no salmon count at all, so it is not a case of a missing baseline. Electricity is not part of the goal, and only one river is named.`,
      },
      {
        question: r`While researching a topic, a student has taken the following notes:
- A park counted 18 nesting pairs of ospreys in 2000.
- Starting in 2004, rangers put up nesting platforms on tall poles.
- The park counted 64 nesting pairs of ospreys in 2022.

The student wants to emphasize the change in the park's osprey population. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Starting in 2004, rangers put up nesting platforms on tall poles across the park.`,
          r`With the rangers' new platforms, 64 pairs of ospreys nested in the park in 2022.`,
          r`In 2000, before any platforms went up, 18 pairs of ospreys nested in the park.`,
          r`The park's nesting ospreys grew from 18 pairs in 2000 to 64 pairs in 2022.`,
        ],
        correctAnswer: 3,
        explanation: r`A change needs both counts, and only the 18-to-64-pairs option gives them. The platforms option names the likely cause but no count, the trap built to look authoritative. The 2022 option and the 2000 option each pair the platforms with a single count.`,
      },
    ],
  },
  [r`Goal says 'emphasize the evidence that complicates/supports explanation E'`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- Some biologists argue that zebras' stripes help keep biting flies away.
- In a trial, flies landed far less often on horses in striped coats than on horses in plain coats.
- Other biologists argue that the stripes help cool the body.
- Each zebra's stripe pattern is unique.

The student wants to emphasize the evidence that supports the fly explanation. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Some biologists argue that a zebra's stripes help to keep biting flies away.`,
          r`Flies landed far less often on horses in striped coats than in plain coats.`,
          r`Each zebra's stripe pattern is unique, so no two zebras look exactly alike.`,
          r`Other biologists argue that a zebra's stripes help to cool its body.`,
        ],
        correctAnswer: 1,
        explanation: r`Supporting evidence is a finding that bears on the claim, and the horse trial shows stripes deterring flies. The some-biologists option restates the claim rather than giving evidence. The cooling option is a rival claim, and the unique-pattern option bears on the fly claim neither way.`,
      },
      {
        question: r`Claim: a city's new bike-share program caused the fall in car trips there. Which finding would complicate this claim?`,
        options: [
          r`Car trips fell most in the neighborhoods that had the most bike-share stations.`,
          r`The bike-share program opened in 2019 with 300 bikes at 40 stations in the city.`,
          r`Car trips fell by the same amount in a nearby city that had no bike-share program.`,
          r`Many bike-share riders said they used to make the same trips by car.`,
        ],
        correctAnswer: 2,
        explanation: r`If car trips fell just as much where there was no bike-share program, something else may explain the fall, so that finding complicates the claim. The most-stations finding and the used-to-drive finding point the other way and support the claim. The opening-date finding is background with no bearing on cause.`,
      },
    ],
  },
  [r`The notes describe a benefit that turns out to be partly cancelled by a hidden cost. What must the sentence hold together?`]: {
    kind: 'concept',
    more: [
      {
        question: r`While researching a topic, a student has taken the following notes:
- A farm switched from flood irrigation to drip lines.
- Drip lines use 40 percent less water.
- Drip lines clog with minerals from hard water.
- The farm now pays crews to flush the lines every week.

The student wants to explain why drip irrigation did not straightforwardly cut the farm's costs. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        options: [
          r`Drip lines use 40 percent less water, but they clog, so crews must be paid to flush them weekly.`,
          r`The farm switched from flood irrigation to drip lines, which use 40 percent less water.`,
          r`Because hard water carries minerals, drip lines can clog and stop delivering water.`,
          r`The farm now pays crews to flush out all of its drip irrigation lines every week.`,
        ],
        correctAnswer: 0,
        explanation: r`The sentence must hold the saving and the cost that offsets it, linked, and only the less-water-but-they-clog option does. The switched option is the saving alone, the fact the goal qualifies. The hard-water option is a middle link, and the pays-crews option is the cost with no link to the switch.`,
      },
      {
        question: r`Notes: a new dam generates electricity without burning fuel; plants drowned by its reservoir rot and release methane; engineers now clear plants before flooding new reservoirs. The goal is to explain why the dam did not straightforwardly cut the region's emissions. A student picks: "Engineers now clear plants before flooding new reservoirs." Why does this fail?`,
        options: [
          r`It states the gain alone, the very fact that the goal qualifies.`,
          r`It gives the cost with no link back to the dam's electricity.`,
          r`It joins two facts that both point in the same direction.`,
          r`It describes a response to the problem, not the offsetting cost.`,
        ],
        correctAnswer: 3,
        explanation: r`Clearing plants is a remedy for the methane, a response to the complication rather than the complication itself. The goal needs the clean electricity and the rotting-plant methane that offsets it. The chosen sentence names no gain, no methane, and only one fact.`,
      },
    ],
  },
}
