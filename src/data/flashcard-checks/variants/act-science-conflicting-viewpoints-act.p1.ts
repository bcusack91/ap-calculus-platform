import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-conflicting-viewpoints-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`On a data passage you go straight to the questions. What do you do first on a Conflicting Viewpoints passage, and what do you write?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Adult giraffes have necks about 2 m long.

Hypothesis 1: Long necks let giraffes reach leaves too high for other grazers. Giraffes in regions with taller trees should have longer necks.

Hypothesis 2: Males swing their necks like clubs when they fight over mates, and the longer-necked males win. Males should have much longer, heavier necks than females.

Hypothesis 3: A long neck gives off body heat, like a radiator. Giraffes in hotter regions should have longer necks.

A student writes a short map (cause; what the view expects) after each hypothesis. Which map fits Hypothesis 2?`,
        options: [
          r`cause: reaching high leaves; expects: taller trees, longer necks`,
          r`cause: fights over mates; expects: males' necks much longer`,
          r`cause: shedding body heat; expects: hotter places, longer necks`,
          r`cause: necks about 2 m long; expects: adults reach high leaves`,
        ],
        correctAnswer: 1,
        explanation: r`Hypothesis 2's cause is males fighting with their necks, and it expects males to have much longer, heavier necks than females. The maps built on high leaves and on shedding heat belong to Hypotheses 1 and 3. A 2 m neck is the introduction's fact, which every hypothesis accepts, so it is no hypothesis's cause.`,
      },
      {
        question: r`On a sunny mountain path in spring, the snow melts first right beside the dark rocks.

Student 1: The dark rocks soak up sunlight and warm up, and the warm rock melts the snow that touches it.

Student 2: Sunlight has nothing to do with it. The rocks reach deep into the ground, which stays above freezing, and warmth from below rises through the rock into the snow.

Which statement would both students accept, because it comes from the introduction rather than from either view?`,
        options: [
          r`Dark rocks soak up sunlight and warm up.`,
          r`Warmth from deep ground rises through rock.`,
          r`Sunlight melts snow faster than warm air.`,
          r`Snow beside the dark rocks melts first.`,
        ],
        correctAnswer: 3,
        explanation: r`The introduction states that snow beside the dark rocks melts first, and both students set out to explain that fact. Rocks soaking up sunlight is Student 1's cause and warmth rising from deep ground is Student 2's, so each belongs to only one view. Neither paragraph compares sunlight with warm air.`,
      },
    ],
  },
  [r`'According to Scientist 2...' One choice is exactly what Scientist 1 says. Why is it so tempting, and how do you avoid it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Some desert sand dunes give off a loud, low hum when sand slides down their steep faces.

Scientist 1: The hum comes from the sliding grains themselves. Millions of grains bump against one another in step, like a crowd clapping in rhythm. Only very round, dry grains of nearly equal size can do this.

Scientist 2: The sliding grains only start the sound. A dry top layer of sand rests on a firmer, damp layer, and the dry layer shakes like the skin of a drum. A dune with no damp layer below stays silent.

According to Scientist 1, which dune would be able to hum?`,
        options: [
          r`one with a damp layer under a dry top layer`,
          r`one whose grains are rough and of mixed sizes`,
          r`one whose grains are round, dry and even in size`,
          r`one whose sand is damp all the way through`,
        ],
        correctAnswer: 2,
        explanation: r`Scientist 1 says only very round, dry grains of nearly equal size can hum. A damp layer under a dry one is Scientist 2's requirement, the other view's correct statement. Rough grains of mixed sizes reverse Scientist 1's condition, and sand damp all the way through fits neither view.`,
      },
      {
        question: r`Birch trees in snowy northern forests have bright white bark.

Student 1: White bark reflects winter sunlight. Dark bark warms in the sun by day and freezes at night, and that daily swing cracks it. White bark stays cool and does not crack.

Student 2: A white powder in the bark tastes bitter and keeps deer and hares from chewing it. Sunlight has nothing to do with the color.

Student 2 would most likely disagree with which statement?`,
        options: [
          r`Sunlight plays a part in why birch bark is white.`,
          r`Deer and hares avoid chewing bitter bark.`,
          r`The white powder in birch bark tastes bitter.`,
          r`Birch trees grow in snowy northern forests.`,
        ],
        correctAnswer: 0,
        explanation: r`Student 2 says sunlight has nothing to do with the color, so a role for sunlight, which is Student 1's claim, is what Student 2 rejects. The bitter powder and the deer and hares avoiding it come from Student 2's own paragraph. Snowy northern forests are in the introduction, which both accept.`,
      },
    ],
  },
  [r`A view says something you learned in science class is false. A question asks what that view says. Which answer do you pick?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two iron balls, one twice as heavy as the other, are dropped together from the top of a tall tower.

Student 1: A heavy object is pulled down harder, so it falls faster. An object twice as heavy falls twice as fast.

Student 2: Without air in the way, every object falls at the same rate, whatever its weight. Two iron balls of this size are barely slowed by air.

According to Student 1, how will the balls land?`,
        options: [
          r`The heavier ball will land well before the lighter one.`,
          r`Both balls will land at almost exactly the same moment.`,
          r`The lighter ball will land well before the heavier one.`,
          r`The ball that is dropped first will always land first.`,
        ],
        correctAnswer: 0,
        explanation: r`Student 1 says an object twice as heavy falls twice as fast, so by that view the heavier ball lands well before the lighter one. Landing together is Student 2's prediction and also what is taught in class, but the question asks what Student 1 says. The lighter ball winning reverses Student 1, and the balls were dropped together.`,
      },
      {
        question: r`Maggots appear on meat that is left out for a few days.

Student 1: Maggots form from the rotting meat itself. As the meat decays, part of it turns into living maggots, so any rotting meat will produce them.

Student 2: Maggots hatch from tiny eggs laid on the meat by flies. Meat that flies cannot reach will rot, but no maggots will appear on it.

According to Student 1, meat sealed in a jar so that no fly can reach it will, as it rots:`,
        options: [
          r`stay free of maggots, since no eggs reach it`,
          r`produce flies, but never any maggots`,
          r`still produce maggots from the decaying meat`,
          r`stop rotting, since the jar is sealed`,
        ],
        correctAnswer: 2,
        explanation: r`Student 1 says any rotting meat turns partly into maggots, so the sealed meat should still produce them. Staying free of maggots is Student 2's prediction and the answer from biology class, but the question asks what Student 1 says. Neither student says sealing stops rotting, and flies without maggots fits neither view.`,
      },
    ],
  },
  [r`'Scientist 1 and Scientist 2 would most likely agree that...' Where does the right answer usually come from?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A full Moon near the horizon looks much larger than the same Moon high overhead.

Scientist 1: Near the horizon, moonlight passes through far more air. The air bends the light and magnifies the Moon, the way a glass of water magnifies a coin.

Scientist 2: The air has no effect. Near the horizon, the brain sees trees and buildings in front of the Moon and judges it to be farther away, so the brain makes it look larger.

Scientist 1 and Scientist 2 would most likely agree that:`,
        options: [
          r`air bends moonlight near the horizon`,
          r`the brain misjudges how far the Moon is`,
          r`the Moon is nearer to Earth as it rises`,
          r`the Moon looks larger near the horizon`,
        ],
        correctAnswer: 3,
        explanation: r`Both scientists are explaining the observation in the introduction: the Moon looks larger near the horizon. Bending by air is Scientist 1's cause, and Scientist 2 denies it, while misjudged distance is Scientist 2's cause alone. Neither view says the Moon actually comes nearer to Earth.`,
      },
      {
        question: r`Since 2010, several sinkholes have opened in the streets of Raffin.

Scientist 1: Wells now pump so much groundwater that the water underground has dropped. Water used to fill the hollow spaces in the limestone below the town and help hold up the ground. With the water gone, the ground falls into the hollows.

Scientist 2: The amount of groundwater has not mattered. Old water mains leak into the ground, and the water slowly dissolves the limestone below the streets, making new hollow spaces. The ground then falls into the hollows.

Scientist 1 and Scientist 2 would most likely agree that the sinkholes form when:`,
        options: [
          r`pumping lowers the water underground`,
          r`the ground falls into hollows below it`,
          r`leaking pipes dissolve the rock below`,
          r`heavy rain washes away surface soil`,
        ],
        correctAnswer: 1,
        explanation: r`The two views start from different causes but end with the same step: the ground falls into hollow spaces below it. Lowered groundwater is Scientist 1's cause, which Scientist 2 says has not mattered, and leaking mains are Scientist 2's cause alone. Neither view mentions rain washing away soil.`,
      },
    ],
  },
  [r`On an agreement question, a choice is stated clearly by Scientist 1 and never mentioned by Scientist 2. Does it count?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In spring, woodpeckers drum loudly on hollow, dead trees.

Scientist 1: Drumming warns rival males to stay out of a territory. A hollow trunk makes the drumming carry much farther than a solid one would.

Scientist 2: Drumming attracts mates. Females choose the males that drum fastest, and a male drums most in the weeks before nesting.

Consider the statement "A hollow trunk makes drumming carry farther." Which describes how it relates to the two views?`,
        options: [
          r`Both scientists state it or need it.`,
          r`Scientist 1 states it; Scientist 2 is silent.`,
          r`Scientist 1 states it; Scientist 2 denies it.`,
          r`Neither scientist says anything about it.`,
        ],
        correctAnswer: 1,
        explanation: r`Scientist 1 says a hollow trunk carries the drumming farther, and Scientist 2's paragraph never mentions hollow trunks, so it is partial agreement, not a point both accept. Scientist 2 does not deny it either: silence is neither a yes nor a no. Calling it unmentioned overlooks Scientist 1's second sentence.`,
      },
      {
        question: r`City sparrows in Halbrook sing higher-pitched songs than they did in 1970.

Hypothesis 1: Traffic noise is low-pitched and covers up low notes, so adult birds choose to sing higher to be heard.

Hypothesis 2: City sparrows have become smaller since 1970, and smaller birds have higher voices. Noise plays no part.

Hypothesis 3: Traffic noise covers up the low notes of adult songs. Young birds learning to sing hear only the high notes, so those are the notes they copy.

Hypotheses 1 and 3 would most likely agree that:`,
        options: [
          r`traffic noise covers up low-pitched notes`,
          r`young birds copy only the notes they hear`,
          r`city sparrows have grown smaller since 1970`,
          r`adult birds choose to sing higher to be heard`,
        ],
        correctAnswer: 0,
        explanation: r`Hypotheses 1 and 3 both say traffic noise covers up low notes; they differ on whether adults change their songs or young birds learn only high notes. Copying only heard notes is Hypothesis 3 alone, and adults choosing to sing higher is Hypothesis 1 alone, so each is partial agreement. Smaller birds is Hypothesis 2's claim.`,
      },
    ],
  },
  [r`'The two scientists differ most clearly about whether...' Where do you look?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Fossils show that some small dinosaurs had feathers but could not fly.

Scientist 1: The feathers kept these animals warm, the way down keeps a duck chick warm. Their main job was to hold in body heat.

Scientist 2: The feathers were for display. They were brightly colored and used to attract mates, the way a peacock uses its tail. Holding in heat was at most a side effect.

The two scientists differ most clearly about whether:`,
        options: [
          r`some small dinosaurs had feathers`,
          r`these feathered dinosaurs could not fly`,
          r`fossils can show signs of feathers`,
          r`the feathers' main job was to hold in heat`,
        ],
        correctAnswer: 3,
        explanation: r`The maps differ on what the feathers were for: holding in heat for Scientist 1, display for Scientist 2. That some small dinosaurs had feathers and could not fly is the introduction, which both accept, and both views rely on fossils showing feathers. A difference must come from the line where the maps do not match.`,
      },
      {
        question: r`In winter, icicles hang from the edges of house roofs covered in snow.

Student 1: Heat leaking up from the warm rooms of the house melts the snow on the roof. The water runs down to the cold edge of the roof, which sticks out past the walls, and freezes as it drips.

Student 2: Sunlight melts the snow on the roof during the day. The water runs down to the edge and freezes as it drips in the cold evening air. Heat from the house makes no difference.

Which question would the two students answer differently?`,
        options: [
          r`Does snow on the roof melt before icicles form?`,
          r`Does the water freeze at the edge of the roof?`,
          r`Would icicles form on the roof of an unheated shed?`,
          r`Does the water run down the roof before it freezes?`,
        ],
        correctAnswer: 2,
        explanation: r`The views differ on the cause of the melting. With no heat from below, Student 1 expects no melting and no icicles, while Student 2 expects sunlight to melt the snow as usual, so the unheated shed splits them. Both views say the snow melts, the water runs down, and it freezes at the edge, so those questions get the same answer.`,
      },
    ],
  },
  [r`A new finding is about something a view never mentions. Does it weaken that view?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Some window panes in very old churches are thicker at the bottom than at the top.

Scientist 1: Glass is a very slow liquid. Over centuries it has flowed downward and piled up at the bottom of each pane.

Scientist 2: Glass does not flow. Old glass-making produced panes of uneven thickness, and builders set the thick edge at the bottom so the pane sat steadily in its frame.

Which finding would be irrelevant to both views?`,
        options: [
          r`Old window glass holds many tiny trapped air bubbles.`,
          r`Some old panes are thicker at the top than the bottom.`,
          r`Glass made in old workshops varied in thickness.`,
          r`Glass in old museum vases shows no sign of flowing.`,
        ],
        correctAnswer: 0,
        explanation: r`Neither view says anything about air bubbles, so that finding contradicts nothing and supports nothing. Panes thicker at the top go against glass flowing downward, which weakens Scientist 1, and so do vases that show no flow. Old workshops making uneven panes is what Scientist 2 expects.`,
      },
      {
        question: r`Cutting a raw onion makes the cook's eyes water.

Scientist 1: Cutting the onion releases an irritating gas. The gas drifts up and reaches the eyes, which water to wash it away.

Scientist 2: Cutting the onion sprays tiny droplets of onion juice into the air. The droplets land in the eyes, which water to wash them away.

Air just above a freshly cut onion is found to contain an irritating gas. Does this finding weaken Scientist 2's view?`,
        options: [
          r`Yes, since it supports Scientist 1's view.`,
          r`No, since it says nothing about juice droplets.`,
          r`Yes, since Scientist 2 never mentions the gas.`,
          r`No, since it shows that no droplets form.`,
        ],
        correctAnswer: 1,
        explanation: r`Scientist 2 never says the onion gives off no gas, so finding a gas contradicts nothing in that view, and it says nothing about droplets either way. Supporting Scientist 1 does not by itself weaken Scientist 2, and a view's silence is not a contradiction. The finding never shows that no droplets form.`,
      },
    ],
  },
  [r`The choices are 'supports 1 and weakens 2', 'supports 2 and weakens 1', 'supports both' and 'irrelevant to both'. How do you decide?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On a dry desert lake bed, large rocks are found at the ends of long tracks they have scraped into the ground.

Student 1: After a rare winter rain, a thin sheet of ice forms on the wet lake bed at night. Wind pushes the ice sheet, and the rocks frozen into it slide along with it.

Student 2: No ice is involved. Rain turns the clay surface of the lake bed into slick mud, and strong winds push the rocks across the mud.

Careful records show that new tracks form only after rain has wet the lake bed. This finding:`,
        options: [
          r`supports Student 1 and weakens Student 2`,
          r`supports Student 2 and weakens Student 1`,
          r`supports both students equally`,
          r`is irrelevant to both students`,
        ],
        correctAnswer: 2,
        explanation: r`Take the views one at a time. Student 1 needs water to make the ice, and Student 2 needs water to make the mud, so both expect tracks only after rain. The finding fits both and separates neither, so it cannot weaken one view, and it is not irrelevant because both views depend on rain.`,
      },
      {
        question: r`A sealed can of soda left in a very hot car sometimes bursts.

Student 1: Heat drives the gas dissolved in the soda out of the liquid, and the freed gas raises the pressure until the can bursts. Without dissolved gas, a can would not burst.

Student 2: The gas plays no part. Heat makes the liquid itself expand until it fills the can and forces it open.

A sealed can full of plain water with no dissolved gas is heated the same way, and it also bursts. This result:`,
        options: [
          r`is irrelevant to both students`,
          r`supports both students equally`,
          r`supports Student 1 and weakens Student 2`,
          r`supports Student 2 and weakens Student 1`,
        ],
        correctAnswer: 3,
        explanation: r`Student 1 says a can without dissolved gas would not burst, and this one did: weakened. Student 2 says the expanding liquid bursts the can, and the gas-free water burst it anyway: supported. The finding splits the views, so it neither fits both nor is irrelevant.`,
      },
    ],
  },
  [r`'Which finding would support Scientist 1's view but not Scientist 2's view?' What two tests must the right finding pass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Barn owls in the Tarn Valley have become far fewer over 20 years.

Hypothesis 1: Farmers spray poison on mice, and owls that eat the poisoned mice die.

Hypothesis 2: Old wooden barns, where the owls nest, have been torn down. Where barns still stand, owl numbers should hold steady.

Hypothesis 3: Owls hunt low over roadsides and are struck by cars. Owls near busy roads should decline most.

Which finding would support Hypothesis 2 and weaken Hypothesis 3?`,
        options: [
          r`Owls are often found dead beside the valley's roads.`,
          r`Many old barns in the valley have been torn down.`,
          r`Mice in the valley carry traces of farm poison.`,
          r`Owls stayed common at old barns beside busy roads.`,
        ],
        correctAnswer: 3,
        explanation: r`Hypothesis 2 expects owls to hold steady where barns still stand, and Hypothesis 3 expects the steepest decline near busy roads, so steady owls at barns beside busy roads pass both tests. Torn-down barns support Hypothesis 2 but say nothing against road deaths, so that finding does not weaken Hypothesis 3. Dead owls by roads support Hypothesis 3, and poisoned mice support Hypothesis 1.`,
      },
      {
        question: r`In some forests, thousands of fireflies flash on and off at the same moment.

Scientist 1: Each firefly watches the flashes of the fireflies around it and adjusts its own timing to match theirs. A firefly that cannot see the others will flash at its own pace.

Scientist 2: The fireflies do not watch one another. Each one starts flashing when the sky reaches a certain darkness and then flashes at a fixed pace, so they all flash in step.

Fireflies are placed in separate jars far apart, each jar screened so the firefly inside sees only the sky. They still flash in step. Which statement describes this finding?`,
        options: [
          r`It supports Scientist 1 but not Scientist 2.`,
          r`It supports Scientist 2 but not Scientist 1.`,
          r`It supports both views about equally well.`,
          r`It supports neither view, as none mentions jars.`,
        ],
        correctAnswer: 1,
        explanation: r`Scientist 2 expects fireflies that see only the sky to stay in step, and Scientist 1 says a firefly that cannot see the others flashes at its own pace, so the finding passes both tests for Scientist 2. It is the reverse of the claim that it supports Scientist 1. The jars are only a way of hiding the other fireflies, so the finding bears directly on both views.`,
      },
    ],
  },
  [r`On a 'supports X but not Y' question, what three kinds of wrong choice keep appearing?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Honeybees build combs of six-sided wax cells.

Scientist 1: Bees shape each cell into a hexagon on purpose, measuring the walls with their antennae as they build.

Scientist 2: Bees build round cells. The heat of the crowded hive softens the wax, and the soft walls between round cells pull flat, turning each cell into a hexagon.

A question asks which finding would support Scientist 2's view but not Scientist 1's view. One wrong choice reads: "Honeybee combs are made of six-sided cells." Why is it wrong?`,
        options: [
          r`It restates what both views set out to explain.`,
          r`It is a finding that supports Scientist 1 instead.`,
          r`It is about something neither scientist mentions.`,
          r`It contradicts both views, so it supports neither.`,
        ],
        correctAnswer: 0,
        explanation: r`Six-sided cells are the observation in the introduction, which both views explain, so the choice fits both and separates nothing. It does not favor Scientist 1, since Scientist 2 also ends with hexagons. Both scientists discuss the cells' shape, so it is neither unmentioned nor a contradiction of either view.`,
      },
      {
        question: r`Arctic foxes have brown coats in summer and white coats in winter.

Scientist 1: Shortening days in autumn trigger the change to white. Temperature makes no difference.

Scientist 2: Falling temperatures in autumn trigger the change to white. Day length makes no difference.

A question asks which finding would support Scientist 1's view but not Scientist 2's view. Which of these choices is the trap with the two views swapped?`,
        options: [
          r`Foxes kept warm under short autumn days turned white.`,
          r`Foxes are brown in summer and white in winter.`,
          r`Foxes kept cold under long summer days turned white.`,
          r`White foxes are hard for hunters to see in snow.`,
        ],
        correctAnswer: 2,
        explanation: r`Foxes turning white in the cold under long days fit Scientist 2 and contradict Scientist 1, so that choice supports the wrong view. Foxes turning white in warmth under short days is the right answer to the question, not a trap. The brown and white coats are the shared observation, and hiding from hunters is something neither view mentions.`,
      },
    ],
  },
  [r`Three students give views. 'This result is consistent with the explanations of which students?' How do you work it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Mosquitoes bite some people far more often than others.

Student 1: Mosquitoes find people by body heat, so warmer people are bitten more.

Student 2: Mosquitoes follow the carbon dioxide that people breathe out, so people who breathe out more are bitten more.

Student 3: Mosquitoes are drawn by the chemicals in skin odor, which differ from person to person.

Two people give off the same body heat and breathe out the same amount of carbon dioxide, yet one is bitten five times as often as the other. This result is consistent with the explanation(s) of:`,
        options: [
          r`Student 1 only`,
          r`Student 3 only`,
          r`Students 1 and 2 only`,
          r`Students 1, 2, and 3`,
        ],
        correctAnswer: 1,
        explanation: r`Test each view in turn. Equal body heat should give equal bites under Student 1, and equal carbon dioxide should give equal bites under Student 2, so both are contradicted. Student 3's skin odor was not measured, so nothing rules it out, and only Student 3 remains.`,
      },
      {
        question: r`The leaves of a mimosa plant fold up every night and open every morning.

Scientist 1: Darkness makes the leaves fold.

Scientist 2: The cooler night air makes the leaves fold.

Scientist 3: An inner clock folds the leaves on a 24-hour cycle, whatever the light or temperature.

Which result would be consistent with Scientist 3's explanation only?`,
        options: [
          r`Plants moved into a dark, warm room at noon fold at once.`,
          r`Plants moved into a cold, lit room at noon fold at once.`,
          r`Plants growing outdoors in a garden fold up every night.`,
          r`Plants kept in steady light and warmth still fold nightly.`,
        ],
        correctAnswer: 3,
        explanation: r`With no darkness and no cooling, Scientists 1 and 2 expect no folding, while Scientist 3's clock still folds the leaves each night. Folding at once in a dark, warm room fits Scientist 1 alone, and folding at once in a cold, lit room fits Scientist 2 alone; the clock would not fold the leaves at noon. Outdoor plants folding at night fit all three views.`,
      },
    ],
  },
  [r`'Based on Scientist 2's explanation, if X were done, the result would most likely be...' What are the three steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A bicycle tire that is not used slowly goes flat over several weeks.

Student 1: Air slowly passes through the rubber of the inner tube itself, a little at a time.

Student 2: The rubber holds air perfectly. The air leaks out slowly around the valve.

An inner tube made of rubber twice as thick, with the same valve, is pumped up and left alone. Based on Student 1's explanation, compared with the ordinary tube it would lose air:`,
        options: [
          r`at the same rate, since the valve is unchanged`,
          r`faster, since thicker rubber holds more air`,
          r`more slowly, since air must cross more rubber`,
          r`not at all, since the rubber now blocks all air`,
        ],
        correctAnswer: 2,
        explanation: r`Student 1's cause is air passing through the rubber, and doubling the thickness makes that path harder, so the cause is weaker and the tube loses air more slowly. The same rate because the valve is unchanged is Student 2's prediction. Thicker rubber does not speed the leak, and a weaker cause slows the effect without stopping it.`,
      },
      {
        question: r`Crickets in a field chirp faster on warm nights than on cool nights.

Scientist 1: Warmth speeds up the chemical reactions in a cricket's muscles, so a warmer cricket chirps faster.

Scientist 2: A cricket chirps faster when more crickets chirp around it, and more crickets are active on warm nights. Temperature has no direct effect.

One cricket is kept alone at 30°C, and another is kept at 30°C among fifty chirping crickets. Based on Scientist 1's explanation, compared with the cricket among the crowd, the lone cricket would chirp:`,
        options: [
          r`at about the same rate, since the warmth is the same`,
          r`more slowly, since no other crickets chirp near it`,
          r`more slowly, since a lone cricket loses more heat`,
          r`faster, since nothing nearby competes with it`,
        ],
        correctAnswer: 0,
        explanation: r`Scientist 1's cause is temperature, and both crickets are at 30°C, so the cause is unchanged and Scientist 1 predicts no difference. Chirping more slowly with no crickets nearby is Scientist 2's mechanism. Neither view says a lone cricket loses heat or chirps faster without company.`,
      },
    ],
  },
  [r`'Which explanation of this result is most consistent with Scientist 2's view?' How do you choose, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Cracks appear in most new concrete sidewalks within a few years.

Scientist 1: Concrete shrinks as it dries. If it dries too fast, it cracks.

Scientist 2: How the concrete dries makes no difference. Tree roots growing under a sidewalk push the slab up until it cracks.

In one town, a single section of new sidewalk stayed free of cracks for five years while the sections around it cracked. Which explanation of this result is most consistent with Scientist 2's view?`,
        options: [
          r`That section dried more slowly than the rest.`,
          r`That section carried less foot traffic than the rest.`,
          r`That section was poured thicker than the rest.`,
          r`No tree roots grew beneath that section.`,
        ],
        correctAnswer: 3,
        explanation: r`Scientist 2's cause is tree roots pushing up the slab, so a section with no roots beneath it would not crack. Slower drying uses Scientist 1's cause, which Scientist 2 says makes no difference. Foot traffic and the thickness of the concrete are causes that neither view mentions.`,
      },
      {
        question: r`Many songbirds lay eggs covered in brown speckles.

Scientist 1: The speckles hide the eggs from predators such as crows by breaking up their outline in the nest.

Scientist 2: The speckles are extra pigment laid down where the shell is thin. Where a bird gets too little calcium to build a thick shell, the pigment strengthens the weak spots.

Birds of one species living where the soil is very low in calcium lay far more heavily speckled eggs than birds of the same species elsewhere, although crows are equally common in both places. Which explanation is most consistent with Scientist 2's view?`,
        options: [
          r`Eggs there needed more cover to hide from crows.`,
          r`Shells made with little calcium had more weak spots.`,
          r`The birds there ate more brightly colored insects.`,
          r`Speckled eggs there stayed warmer in the nest.`,
        ],
        correctAnswer: 1,
        explanation: r`Scientist 2 links speckles to thin spots in shells built with too little calcium, and these birds live where calcium is scarce. More cover from crows uses Scientist 1's cause, and the stem says crows are equally common in both places. Colored insects and warmer eggs are causes neither view mentions.`,
      },
    ],
  },
  [r`'Scientist 2's view depends on the assumption that...' How do you test each choice?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Since 2015, far fewer mayflies have hatched from Kell Creek each spring.

Scientist 1: A factory upstream began releasing warm water in 2015. Mayfly eggs die when the water is too warm.

Scientist 2: The water temperature has not changed. A dam built upstream in 2015 holds back the spring floods that used to scour silt from the creek bed, and silt now covers the gravel where mayfly larvae live.

Scientist 2's view depends on the assumption that:`,
        options: [
          r`mayfly larvae cannot live in gravel covered by silt`,
          r`warm water from the factory reaches the creek`,
          r`fewer mayflies hatch from the creek than before 2015`,
          r`the dam has made the creek's water colder than before`,
        ],
        correctAnswer: 0,
        explanation: r`Deny it: if larvae lived just as well in silted gravel, the silt would not reduce the mayflies, and Scientist 2's view falls apart. Warm factory water is Scientist 1's claim. Fewer mayflies is stated in the introduction, so it is not an assumption, and colder water is not needed, since Scientist 2 says the temperature has not changed.`,
      },
      {
        question: r`Bluebirds in Orla County now lay their eggs about two weeks earlier in spring than they did in 1980.

Scientist 1: Springs in the county have warmed since 1980. Bluebirds start nesting once they can find plenty of insects to feed their chicks, so they now nest earlier.

Scientist 2: Spring temperature makes no difference. More homeowners now fill bird feeders in early spring, and well-fed females lay their eggs sooner.

Scientist 1's view depends on the assumption that:`,
        options: [
          r`bird feeders in the county now hold food in early spring`,
          r`springs in the county have warmed since 1980`,
          r`insects become plentiful sooner in a warmer spring`,
          r`bluebirds eat insects rather than seeds all year long`,
        ],
        correctAnswer: 2,
        explanation: r`Scientist 1 links warmer springs to earlier nesting through insects but never says warmth brings insects sooner; deny that, and the view falls apart. Feeders are Scientist 2's cause. Warmer springs are stated in Scientist 1's paragraph, so they are not an assumption, and a diet of insects all year long is more than the view needs.`,
      },
    ],
  },
  [r`'Does this finding support Scientist 1's view?' with two Yes and two No choices. What are the two steps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Pine cones open their scales on dry, sunny days and close them on damp days.

Scientist 1: In dry air, the outer layer of each scale shrinks more than the inner layer, so the scale bends open.

Scientist 2: Moisture plays no part. The sun's warmth softens the sticky resin that holds the scales shut, and the scales spring open.

Closed cones are kept in a cool, dark room with very dry air, and they open fully within a day. Does this finding support Scientist 2's view?`,
        options: [
          r`Yes, because Scientist 2 says moisture plays no part.`,
          r`No, because Scientist 2 says the sun's warmth frees the scales.`,
          r`No, because Scientist 2 says dry air bends the scales open.`,
          r`Yes, because Scientist 2 says dry air bends the scales open.`,
        ],
        correctAnswer: 1,
        explanation: r`Scientist 2 needs the sun's warmth to soften the resin, yet the cones opened in a cool, dark room, so the answer is no, for that reason. Both choices about dry air bending the scales borrow Scientist 1's reason. Moisture playing no part is something Scientist 2 says, but the cones opened in dry air without warmth, so it gives no reason for yes.`,
      },
      {
        question: r`Young sunflower heads face east at dawn, turn west during the day, and swing back east overnight.

Scientist 1: An inner clock drives the turning on a 24-hour cycle. The heads would keep turning even without a moving Sun.

Scientist 2: The heads follow moving sunlight directly, and they have no inner clock. Under light that never moves, they would stop turning.

Young sunflowers are grown under fixed lamps directly overhead that never move or change, and the heads keep turning east and west on a 24-hour cycle. Does this finding weaken Scientist 2's view?`,
        options: [
          r`No, because Scientist 2 says an inner clock guides the heads.`,
          r`Yes, because Scientist 2 says an inner clock guides the heads.`,
          r`No, because the heads still turn east and west every day.`,
          r`Yes, because Scientist 2 says the heads follow moving light.`,
        ],
        correctAnswer: 3,
        explanation: r`Scientist 2 says the heads follow moving light and would stop under light that never moves, yet they kept turning: yes, for that reason. Both choices about an inner clock borrow Scientist 1's reason. The heads still turning is the very fact that contradicts Scientist 2, so it is no reason for no.`,
      },
    ],
  },
  [r`How long do you read a Conflicting Viewpoints passage, and which of its questions do you answer first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A passage gives three hypotheses about why the well water in Tolley turns cloudy every spring.

Hypothesis 1: Melting snow washes soil down into the ground water.

Hypothesis 2: The rising water table stirs up mud at the bottom of the wells.

Hypothesis 3: Spring floods from the river push silty water into the ground.

A test taker who reads with the method from the lesson should spend about how long on the passage before answering its first question?`,
        options: [
          r`No time: go straight to the questions, as on data passages.`,
          r`About 20 seconds: skim the introduction, then go to questions.`,
          r`About two minutes: read it all, mapping each hypothesis.`,
          r`About five minutes: read each hypothesis twice over.`,
        ],
        correctAnswer: 2,
        explanation: r`This passage is read first, for about two minutes, with a short map of each hypothesis's cause and expectation. Going straight to the questions works on data passages but not here, since every question depends on the views. A quick skim of the introduction misses the hypotheses, and five minutes leaves too little time for the questions.`,
      },
      {
        question: r`The ice on Garn Pond cracks loudly on cold nights.

Hypothesis 1: The ice shrinks as it cools and splits apart.

Hypothesis 2: Water pressure under the ice rises and pushes the ice up until it splits.

Hypothesis 3: The weight of new snow bends the ice until it splits.

The passage has the four questions below. Using the lesson's order (questions about one hypothesis first, questions that compare hypotheses last), which should be left until last?`,
        options: [
          r`Hypotheses 2 and 3 would most likely agree that the ice:`,
          r`According to Hypothesis 1, the ice cracked because the:`,
          r`Based on Hypothesis 3, if no snow fell, the ice would:`,
          r`Hypothesis 2 depends on the assumption that the ice:`,
        ],
        correctAnswer: 0,
        explanation: r`An agreement question compares two hypotheses, so it goes last, once each map is firm. The question on Hypothesis 1's cause, the prediction from Hypothesis 3 and the assumption behind Hypothesis 2 each need only one paragraph, so they come first.`,
      },
    ],
  },
}
