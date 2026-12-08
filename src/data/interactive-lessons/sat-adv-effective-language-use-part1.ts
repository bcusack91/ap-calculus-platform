export const lessonData = {
  topicSlug: 'sat-effective-language-use-advanced',
  sections: [
    {
      id: 'elu-adv-p1-intro',
      type: 'text' as const,
      content: `# Effective Language Use: The 700-800 Patterns

**Part 1 of 3 — Rhetorical Synthesis, Solved from the Goal**

Every hard item gives a student's notes, a goal, and one stem: "Which choice most effectively uses relevant information from the notes to accomplish this goal?" All four options are accurate and all come from the notes, so accuracy decides nothing. Read the goal first and turn it into a checklist of what the sentence must contain. Each wrong option fails that checklist in a way you can name.

### Archetype 1: A difference on a named dimension

"Emphasize a difference in *how long each lasts*" needs both things, each measured on that one dimension.

> Notes: (1) Fresco painters apply pigment to wet plaster. (2) Secco painters apply pigment to plaster that is already dry. (3) A fresco painter must finish each section within a day, before the plaster sets. (4) A secco painter can rework a passage weeks later.

**Goal:** The student wants to emphasize a difference between the two methods in how much time the painter has to work.

- *Fresco pigment goes onto wet plaster, while secco pigment goes onto plaster that is already dry.* A true contrast, but of materials.
- *A fresco painter must finish each section within a day, before the plaster sets.* The right dimension, for one method only.
- *Fresco and secco painters both apply pigment to plaster, though at different stages.* A similarity and a vague contrast.
- *A fresco painter must finish a section within a day, whereas a secco painter can rework a passage weeks later.* Both methods, both on working time. **Correct.**

**The trap:** the materials contrast. It is exact and it has a contrast word, so a student who reads "difference" and skips the rest of the goal takes it. Underline the goal's last phrase: it names the dimension.

### Archetype 2: A change between two times

The answer needs the earlier state and the later state. A cause of the change is not the change.

> Notes: (1) In 2003, 3 percent of a city's commuters cycled to work. (2) The city built 140 kilometers of protected bike lanes between 2008 and 2015. (3) In 2021, 17 percent of its commuters cycled to work.

**Goal:** The student wants to emphasize the change in cycling between 2003 and 2021.

- *By 2021, 17 percent of the city's commuters cycled to work.* The later state alone. With no baseline, nothing changes.
- *Between 2008 and 2015, the city built 140 kilometers of protected bike lanes.* **The trap:** a likely cause, when the goal asked only for the movement.
- *The city now has 140 kilometers of protected bike lanes.* Background.
- *The share of commuters who cycled rose from 3 percent in 2003 to 17 percent in 2021.* Both states. **Correct.**`
    },
    {
      id: 'elu-adv-p1-q1',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Perovskite solar cells can be printed at low temperatures onto flexible film.
- Silicon solar cells require furnace processing above 1,000 degrees Celsius.
- Perovskite cells begin to lose efficiency after months of exposure to humidity.
- Silicon cells routinely operate for 25 years.
- Both types convert sunlight directly into electricity.

The student wants to emphasize the difference in the two cell types' longevity. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Perovskite cells can be printed at low temperatures onto flexible film, but silicon cells need a furnace.`,
        `While silicon cells routinely operate for 25 years, perovskite cells begin to lose efficiency after months of humidity.`,
        `Silicon solar cells routinely operate for 25 years, while perovskite cells can be printed onto flexible film.`,
        `Perovskite cells begin to lose efficiency after months of humidity, while silicon cells need furnace processing.`
      ],
      correctAnswer: 1,
      explanation: `The goal names a specific dimension — longevity — and demands both cell types on it, which only the 25-years-versus-months sentence delivers. The printing-versus-furnace option is the wrong-dimension trap: a genuine contrast, but on manufacturing, not lifespan. The 25-years-and-flexible-film option gives one lifespan and sets it beside a manufacturing fact, so no difference in longevity is ever stated. The humidity-and-furnace option makes the mirror-image mistake, pairing perovskite's lifespan with silicon's manufacturing.`
    },
    {
      id: 'elu-adv-p1-q4',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- The Channeled Scablands of eastern Washington are a region of dry canyons cut into basalt.
- In the early 1900s, most geologists held that rivers had carved the canyons gradually.
- In 1923, J Harlen Bretz proposed that one enormous flood had carved them.
- A possible source of such a flood, a glacial lake in Montana, was identified in the 1940s.
- Today most geologists accept that sudden floods from that lake carved the canyons.

The student wants to emphasize a change in how geologists have explained the canyons' formation. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Bretz proposed in 1923 that one enormous flood had carved the canyons, and a possible source of the flood was identified in the 1940s.`,
        `The scablands' dry canyons, which are cut into basalt, were explained in the early 1900s as the gradual work of rivers.`,
        `Geologists in the early 1900s held that rivers had carved the canyons gradually, but most now accept that sudden floods carved them.`,
        `Most geologists today accept that sudden floods from a glacial lake in Montana carved the canyons of the Channeled Scablands.`
      ],
      correctAnswer: 2,
      explanation: `A change in explanation needs the earlier view and the present view, and only the sentence that sets gradual rivers against sudden floods has both. The Bretz sentence narrates how the new idea arose but never states what geologists had believed before it. The basalt sentence gives the old view alone and the glacial-lake sentence the current view alone, so neither shows anything changing.`
    },
    {
      id: 'elu-adv-p1-audience',
      type: 'text' as const,
      content: `### Archetype 3: The audience decides what is relevant

Two goals name an audience, and they pull in opposite directions.

- **"Introduce X to an audience unfamiliar with X."** Say what X is: what it is made of or how it works. Its history, its users or a result about it all assume the knowledge this audience lacks.
- **"Present the finding to an audience already familiar with X."** Leave out the definition and report the result: what was measured and what it came to. A study's scope and method are not findings.

### One set of notes, two goals

> Notes: (1) A qanat is a gently sloping tunnel that carries groundwater from the base of a hill to distant fields. (2) Qanats were first dug in Persia about 3,000 years ago. (3) Hydrologist Daria Voss monitored 18 working qanats for three years. (4) Voss found that the qanats lost about 5 percent of their water in transit, against 40 percent for nearby open canals.

**First goal:** The student wants to introduce the qanat to an audience unfamiliar with it.

- *Qanats, first dug in Persia about 3,000 years ago, lose only about 5 percent of their water in transit.* **The trap:** it opens like an encyclopedia entry and never says what a qanat is.
- *A qanat is a gently sloping tunnel that carries groundwater from the base of a hill to distant fields.* **Correct.**
- *Voss monitored 18 working qanats for three years.* A study of an undefined object.
- *Voss found that qanats lose far less water than open canals.* A result about one.

### Same notes, second goal

**Second goal:** The student wants to present Voss's finding to an audience already familiar with qanats.

- *A qanat is a sloping tunnel that carries groundwater to distant fields.* A definition this audience does not need.
- *Qanats were first dug in Persia about 3,000 years ago.* History, not Voss's result.
- *Voss monitored 18 working qanats for three years.* **The trap:** scope. A name, numbers and an active verb read like a result, but nothing has been found yet.
- *Voss found that the qanats lost about 5 percent of their water in transit, against 40 percent for nearby open canals.* The measurement and its comparison. **Correct.**

**The test:** ask of any option, "What did the study find?" If the sentence cannot answer, it is not the finding.`
    },
    {
      id: 'elu-adv-p1-q2',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- A camera obscura is a darkened chamber into which light enters through a small hole.
- The hole projects an inverted image of the outside scene onto the far wall.
- Some seventeenth-century painters may have traced such projections.
- The optics were described by Ibn al-Haytham around 1021.
- Modern experiments reproduce the projections using room-sized chambers.

The student wants to introduce the camera obscura to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `A camera obscura is a darkened room where light entering a small hole casts an inverted image of the scene outside.`,
        `Ibn al-Haytham described the optics of the camera obscura around 1021, centuries before painters took an interest in it.`,
        `Some seventeenth-century painters may have traced the projections produced inside a camera obscura onto their canvases.`,
        `Modern experiments in room-sized chambers have reproduced the inverted image that a camera obscura casts on a wall.`
      ],
      correctAnswer: 0,
      explanation: `Introducing an unfamiliar device requires naming it and stating what it physically is and does, which only the darkened-room option accomplishes. The other three all mention the camera obscura or its projections while presupposing the reader already knows what the device is: the Ibn al-Haytham option defines it only by who described it, the seventeenth-century-painters option by who may have used it, and the modern-experiments option by the image it casts without ever saying what the device is — the exact failure the audience specification is designed to catch.`
    },
    {
      id: 'elu-adv-p1-q5',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Code-switching is the practice of alternating between two languages within one conversation.
- Earlier researchers assumed that speakers switch at random points in a sentence.
- Linguist Mara Lindqvist recorded 90 hours of conversation among bilingual speakers in Montreal.
- She coded each switch by where in the sentence it fell.
- Of the switches she coded, 71 percent fell at clause boundaries rather than within clauses.

The student wants to present Lindqvist's central finding to an audience already familiar with code-switching. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Lindqvist found that 71 percent of the speakers' switches between languages fell at clause boundaries rather than within clauses.`,
        `Lindqvist studied code-switching, the practice of alternating between two languages within a single conversation, in Montreal.`,
        `Lindqvist recorded 90 hours of conversation among bilingual speakers and coded each switch by where in the sentence it fell.`,
        `Before Lindqvist's study, researchers had assumed that bilingual speakers switch languages at random points in a sentence.`
      ],
      correctAnswer: 0,
      explanation: `The finding is what the coding showed: 71 percent of switches fell at clause boundaries. The 90-hours sentence gives the study's scope and method, which describe the work without reporting a result. The definition sentence explains a term this audience already knows, and the earlier-assumption sentence reports what other researchers believed, not what Lindqvist found.`
    },
    {
      id: 'elu-adv-p1-causal',
      type: 'text' as const,
      content: `### Archetype 4: "Explain why" needs the whole chain

An explanation runs from cause to outcome with the link stated. The notes hold the chain in pieces, and each wrong option hands back one piece: a cause with no outcome, the outcome with no cause, or a loose middle link. The right answer joins two or more notes with *because*, *so* or *which*.

> Notes: (1) A road surface is warmed from below by heat stored in the ground. (2) A bridge deck has air on both its upper and lower sides. (3) On a cold night, air cools faster than the ground does. (4) Highway signs warn that bridges ice before roads.

**Goal:** The student wants to explain why a bridge deck freezes before the road that leads to it.

- *Highway signs warn drivers that bridges ice before roads.* The outcome, restated.
- *On a cold night, air cools faster than the ground does.* A link that mentions neither the bridge nor the road.
- *A road surface is warmed from below by heat stored in the ground.* **The trap:** causal and correct, but the bridge half and the conclusion are left to the reader.
- *Because a bridge deck has cold air on both sides, while a road is warmed by the ground beneath it, the deck freezes first.* Cause, contrast, outcome. **Correct.**

### "Explain the connection between A and B"

The goal now names both ends of the chain. The answer must start at A, finish at B, and state what joins them. The dangerous wrong answer holds both A and B and no mechanism: it reports only that they go together.

> Notes: (1) Beavers build dams that turn stretches of stream into ponds. (2) Pond water soaks into the surrounding ground, which stays wet through late summer. (3) In several wildfires, vegetation around beaver ponds stayed green while nearby streambanks burned.

**Goal:** The student wants to explain the connection between beaver dams and the survival of streamside vegetation in wildfires.

- *In several wildfires, vegetation around beaver ponds stayed green while nearby streambanks burned.* **The trap:** both ends, no link. An association is the thing to be explained.
- *Beavers build dams that turn stretches of stream into ponds.* The first link alone.
- *Ground soaked by pond water stays wet through late summer.* A middle link, with no beavers and no fire.
- *Beaver dams pond water that soaks the surrounding ground, keeping it wet enough that vegetation there stays green when fire passes.* Dam, wet ground, survival. **Correct.**`
    },
    {
      id: 'elu-adv-p1-q3',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Grapes absorb volatile phenols from wildfire smoke through their skins.
- Inside the fruit, the phenols bind to sugars and become tasteless.
- Fermentation breaks those sugar bonds, releasing the phenols.
- Wine from smoke-exposed grapes can taste acrid even when the fresh fruit tasted normal.

The student wants to explain why smoke taint can go undetected until after fermentation. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Grapes absorb volatile phenols from wildfire smoke through their skins, which is how the smoke first enters the fruit.`,
        `Wine made from smoke-exposed grapes can show smoke taint even when the fresh fruit tasted completely normal.`,
        `Fermentation breaks the chemical bonds that form between smoke phenols and the fruit's sugars, releasing the phenols.`,
        `Because smoke phenols bind to sugars and turn tasteless, they emerge only once fermentation breaks those bonds.`
      ],
      correctAnswer: 3,
      explanation: `An explanation of why the taint hides must run the causal chain end to end: binding makes the phenols tasteless, fermentation unbinds them, so detection comes late. Only the option beginning "Because smoke phenols bind" completes that chain. The absorption option gives the chain's opening link, the fermentation option gives a middle link, and the smoke-taint option states the puzzling outcome without any mechanism — each is accurate, and each answers a question other than 'why.'`
    },
    {
      id: 'elu-adv-p1-q6',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Sea otters eat sea urchins, among other shellfish.
- Sea urchins graze on kelp and in large numbers can strip a kelp forest to bare rock.
- Fur hunters removed sea otters from long stretches of the Pacific coast in the 1800s.
- Kelp forests later disappeared from many of those stretches.
- Kelp forests shelter hundreds of species of fish and invertebrates.

The student wants to explain the connection between sea otters and the persistence of kelp forests. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Kelp forests later disappeared from many of the stretches of Pacific coast where fur hunters had removed sea otters in the 1800s.`,
        `Sea urchins graze on kelp and, when they are present in large numbers, can strip an entire kelp forest down to bare rock.`,
        `Sea otters live along coasts where kelp forests shelter hundreds of species of fish and invertebrates as well as urchins.`,
        `Sea otters eat the urchins that graze on kelp, so where otters are present, urchins stay too few to strip the kelp forest.`
      ],
      correctAnswer: 3,
      explanation: `The connection is a chain: otters eat urchins, urchins eat kelp, so otters keep the kelp standing. Only the sentence that begins with otters eating urchins and ends with the forest surviving states it. The fur-hunters sentence reports that otters and kelp vanished together without saying why, and the grazing sentence gives the urchin link with no otters in it.`
    },
    {
      id: 'elu-adv-p1-relations',
      type: 'text' as const,
      content: `### Archetype 5: Goals that name a relation

*Trade-off*, *tension* and *disproportion* each name two ends: a gain and its cost, two facts that pull apart, a small quantity beside a large one.

> Notes: (1) In a study, students took lecture notes by laptop or by hand. (2) Laptop users wrote twice as many words. (3) They rated their notes as more complete. (4) On a concept test a week later, they scored lower than the others.

**Goal:** The student wants to emphasize the tension between the laptop users' view of their notes and their performance.

- *Laptop users rated their own notes as more complete.* One end.
- *On a concept test a week later, laptop users scored lower than the others.* The other end.
- *Laptop users wrote twice as many words and rated their notes as more complete.* **The trap:** two facts joined, both pointing the same way.
- *Laptop users rated their notes as more complete, yet they scored lower on a concept test a week later.* **Correct:** opposed facts, joined by *yet*.

### "Does not straightforwardly"

This goal grants that the gain is real and asks what offsets it. The answer has the shape *X, but Y*.

> Notes: (1) A city widened a congested highway from six lanes to ten. (2) In the first year, rush-hour speeds rose. (3) The faster travel drew drivers from other routes. (4) Within five years, speeds had returned to their earlier level.

**Goal:** The student wants to explain why widening the highway did not straightforwardly shorten commutes.

- *Widening the highway raised rush-hour speeds in the first year.* **The trap:** the gain alone, the very fact the goal qualifies.
- *Within five years, speeds had returned to their earlier level.* The outcome, with no reason.
- *The faster travel drew drivers from other routes.* The middle link.
- *Speeds rose at first, but the faster travel drew more drivers, and within five years speeds were back where they began.* **Correct.**`
    },
    {
      id: 'elu-adv-p2-q1',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Radio interferometers combine signals from many small dishes to mimic one giant dish.
- Each dish added to the array sharpens its angular resolution.
- Each added dish also increases the computing load required to correlate the signals.
- The correlator at one such observatory already consumes half the operating budget.

The student wants to emphasize the trade-off involved in adding dishes to an interferometer. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Radio interferometers combine the signals from many small dishes so that the whole array behaves like one giant dish.`,
        `Each added dish sharpens an interferometer's resolution but also increases the computing load needed to correlate signals.`,
        `At one observatory, the correlator that does the computing already consumes half of the operating budget.`,
        `Adding dishes to an interferometer steadily sharpens its angular resolution, allowing ever finer detail to be seen.`
      ],
      correctAnswer: 1,
      explanation: `A trade-off is an advantage set against its cost, and only the resolution-versus-computing-load option holds both in one sentence: sharper resolution bought with heavier computation. The sharper-resolution option states the benefit alone and the correlator-budget option the cost alone — each is a half-sentence, and emphasis without the opposing pole is not a trade-off. The one-giant-dish option explains how an interferometer works, accurate background that names neither a gain nor a price.`
    },
    {
      id: 'elu-adv-p1-q7',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- A museum lowered the lighting in its textile gallery from 200 lux to 50 lux.
- Dyes in historic textiles fade in proportion to the light they receive.
- At 50 lux, the textiles fade at about a quarter of their earlier rate.
- In a survey, 60 percent of visitors said the dimmer gallery made the textiles' colors hard to see.
- Curators also rotate each textile off display every six months.

The student wants to emphasize the tension between the two effects of the lower lighting. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Dimming the gallery cut the textiles' fading to a quarter of its earlier rate, yet 60 percent of visitors said the colors became hard to see.`,
        `Because dyes fade in proportion to the light they receive, dimming the gallery to 50 lux cut fading to about a quarter of its earlier rate.`,
        `After the gallery was dimmed from 200 lux to 50 lux, 60 percent of the visitors surveyed said the textiles' colors were hard to see.`,
        `The museum protects its historic textiles both by dimming the gallery to 50 lux and by rotating each one off display every six months.`
      ],
      correctAnswer: 0,
      explanation: `A tension needs two effects that pull against each other in one sentence: the textiles fade more slowly, yet visitors can no longer see their colors well. The because-dyes-fade sentence explains the benefit and stops there, and the survey sentence gives the drawback alone. The rotating sentence does join two facts, but both protect the textiles, so nothing is in tension.`
    }
  ]
}
