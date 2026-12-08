export const lessonData = {
  topicSlug: 'sat-effective-language-use-advanced',
  sections: [
    {
      id: 'elu-adv-p2-traps',
      type: 'text' as const,
      content: `# Effective Language Use: Traps & Speed

**Part 2 of 3 — Goals That Leave Something Out**

### Archetype 6: One side only

Part 1 goals reward a sentence that holds two things. "Emphasize a cost *rather than* the benefit" and "the advantage X holds *over* Y" punish it.

> Notes: (1) A coastal city's desalination plant forces seawater through membranes. (2) It supplies 30 percent of the city's drinking water, even in drought. (3) It uses four times as much electricity per liter as river-water treatment does.

**Goal:** The student wants to emphasize a cost of desalination rather than its benefit.

- *The plant supplies 30 percent of the city's drinking water, even in drought.* The benefit: the wrong side.
- *The plant supplies 30 percent of the city's water but uses four times as much electricity per liter as river-water treatment.* **The trap:** balanced. Right for a trade-off goal, wrong here.
- *The plant forces seawater through membranes.* How it works.
- *The plant uses four times as much electricity per liter as river-water treatment does.* **Correct.**

### Archetype 7: One fact in a named role

"Specify the limitation." "Emphasize a practical consequence." The goal names a role, and one note plays it.

> Notes: (1) Until 1883, each town in the United States set its clocks by the local sun. (2) Clocks were checked against the moment the sun stood highest. (3) Railroads had to publish timetables that converted among dozens of local times. (4) In 1883, the railroads adopted four standard time zones.

**Goal:** The student wants to emphasize a practical consequence of setting clocks by the local sun.

- *Until 1883, each town in the United States set its clocks by the local sun.* The practice, with no consequence.
- *Town clocks were checked against the moment the sun stood highest.* How it worked.
- *In 1883, the railroads adopted four standard time zones.* **The trap:** a reform feels like a consequence, but it says only that the practice ended.
- *Because each town set its clocks by the sun, railroads had to publish timetables that converted among dozens of local times.* **Correct.**

The wrong options are notes about the same subject in other roles: how it works, what it achieved, what replaced it. For a limitation, the answer says where the method stops working and why. For "how unusual" or "how isolated", it is the note that says nothing else compares.`
    },
    {
      id: 'elu-adv-p2-q2',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Navigation apps show a hiker's live position on the trail.
- The apps depend on phone batteries, which drain quickly in cold weather.
- Paper maps require no power source.
- Paper maps cannot show a hiker's current position.
- Rangers recommend carrying both.

The student wants to emphasize the advantage navigation apps hold over paper maps. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Paper maps require no power source and keep working in cold that can drain a phone's battery within hours.`,
        `Rangers recommend that hikers on the trail carry both a navigation app and a paper map.`,
        `Unlike a paper map, a navigation app can show a hiker's live position on the trail.`,
        `Navigation apps depend on phone batteries, which cold weather drains quickly.`
      ],
      correctAnswer: 2,
      explanation: `Only one note gives apps an edge — live position — and the correct sentence pairs it against the paper map's inability to do the same. The no-power-source option is the impressive wrong-sider: vivid and concrete, but every word of it argues for paper maps, the opposite of the assigned goal. The battery-drain option states the apps' weakness, scoring against the side you were told to champion. The rangers' recommendation ranks neither tool, and a goal that says 'advantage over' requires a ranking.`
    },
    {
      id: 'elu-adv-p2-q4',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Airborne lidar fires laser pulses from an aircraft and times their return to measure the height of the ground.
- Some pulses pass through gaps in a forest canopy, so lidar can map the ground beneath trees.
- Lidar surveys have revealed ancient roads and terraces hidden beneath rainforest.
- The near-infrared pulses used in these surveys are absorbed by water, so they cannot map the beds of rivers and lakes.
- Surveyors map underwater ground with sonar, which times pulses of sound.

The student wants to specify a limitation of airborne lidar mapping. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Airborne lidar times laser pulses fired from an aircraft, some of which pass through gaps in a forest canopy and reach the ground.`,
        `Surveyors who need to map ground that lies under water use sonar, a method that times pulses of sound.`,
        `Airborne lidar cannot map the beds of rivers and lakes, because water absorbs the near-infrared pulses that it uses.`,
        `Airborne lidar surveys have revealed ancient roads and terraces that lay hidden beneath rainforest canopy.`
      ],
      correctAnswer: 2,
      explanation: `A limitation is where the method stops working, and only the rivers-and-lakes sentence says what lidar cannot do and why. The canopy sentence describes how lidar works and one of its strengths, and the ancient-roads sentence reports an achievement. The sonar sentence describes a different method and leaves lidar's own limit unstated.`
    },
    {
      id: 'elu-adv-p2-claims',
      type: 'text' as const,
      content: `### Archetype 8: The goal states a claim

Find the claim, then sort each note: for it, against it, or neither.

> Notes: (1) Some archaeologists argue that an island's first settlers arrived by accident, blown off course while fishing. (2) Prevailing winds run from the mainland toward the island. (3) The earliest sites contain seeds of four crops that do not grow wild there. (4) Those sites are about 1,200 years old.

**Goal:** The student wants to emphasize the evidence that complicates the accidental-arrival explanation.

- *Some archaeologists argue that the first settlers were blown off course.* The claim itself.
- *Prevailing winds run from the mainland toward the island.* **The trap:** real evidence that points the other way. Under a "supports" goal it is the answer.
- *The earliest sites contain seeds of four crops that do not grow wild on the island, cargo a stray fishing crew would be unlikely to carry.* **Correct.**
- *The island's earliest sites are about 1,200 years old.* No bearing on the claim.

### A claim that one thing does not follow another

The answer needs the pair of facts that pull apart.

> Notes: (1) Whales and sharks both have streamlined bodies and fins. (2) Sharks are fish; whales are mammals. (3) The closest living relatives of whales are hippos.

**Goal:** The student wants to emphasize that a similar body shape does not indicate a close relationship.

- *Whales and sharks both have streamlined bodies and fins.* The likeness alone.
- *Whales are mammals whose closest living relatives are hippos.* **The trap:** the kinship alone, with no body shape in it.
- *Sharks are fish, whereas whales are mammals.* A classification.
- *Though whales share a streamlined, finned body with sharks, their closest living relatives are hippos.* **Correct.**

### Archetype 9: The effect of an action

The answer needs the action the goal names and its outcome.

> Notes: (1) In 2013, a library system ended late fines, and its cardholders rose 20 percent. (2) The average wait for a popular title then grew from 3 weeks to 7. (3) In 2015, the system began buying extra copies of heavily requested titles. (4) By 2016, the wait was back to 3 weeks.

**Goal:** The student wants to emphasize the effectiveness of the system's response to the longer waits.

- *After the system ended late fines in 2013, its cardholders rose 20 percent.* **The trap:** an effect of the other action.
- *The average wait for a popular title grew from 3 weeks to 7.* The problem.
- *In 2015, the system began buying extra copies of heavily requested titles.* The response, with no outcome.
- *After the system began buying extra copies in 2015, the average wait fell back to 3 weeks by 2016.* **Correct.**`
    },
    {
      id: 'elu-adv-p2-q5',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- Botanist Hana Kimura hypothesized that the dense hairs on a desert shrub's leaves reduce water loss by reflecting sunlight.
- The shrub grows on rocky slopes.
- Kimura shaved the hairs from the leaves of 40 shrubs and left the leaves of 40 other shrubs intact.
- At midday, shaved leaves reflected less sunlight and lost 30 percent more water than intact leaves did.
- Insects fed on shaved leaves and intact leaves at the same rate.

The student wants to emphasize the evidence that supports Kimura's hypothesis. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `Kimura hypothesized that the dense hairs on the leaves of a desert shrub reduce water loss by reflecting sunlight.`,
        `Kimura shaved the hairs from the leaves of 40 desert shrubs and left the leaves of 40 other shrubs intact.`,
        `Kimura found that insects fed on leaves shaved of their hairs at the same rate as they fed on intact leaves.`,
        `Kimura found that at midday, shaved leaves reflected less sunlight and lost 30 percent more water than intact leaves.`
      ],
      correctAnswer: 3,
      explanation: `The hypothesis is that the hairs cut water loss by reflecting sunlight, and the supporting evidence is the result that leaves without hairs reflected less and lost more water. The insect sentence is a genuine result of the same experiment, but it bears on whether the hairs deter insects, a different question. The hypothesized sentence restates the claim, and the 40-shrubs sentence gives the method with no result.`
    },
    {
      id: 'elu-adv-p2-q6',
      type: 'quiz' as const,
      question: `While researching a topic, a student has taken the following notes:
- In 2012, a city lowered the speed limit on its residential streets from 30 miles per hour to 20.
- Average measured speeds on those streets fell by 2 miles per hour.
- Collisions that injured pedestrians on those streets numbered 210 in 2011 and 140 in 2013.
- Traffic volume on the streets did not change.
- Average bus journey times did not change.

The student wants to emphasize the effect of the lower speed limit on pedestrian safety. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      options: [
        `After the city lowered its residential speed limit to 20 miles per hour in 2012, average speeds on those streets fell by 2 miles per hour.`,
        `Collisions injuring pedestrians fell from 210 in 2011 to 140 in 2013, after the city lowered its residential speed limit to 20 miles per hour.`,
        `In 2013, the year after the city lowered its residential speed limit to 20 miles per hour, 140 collisions on those streets injured pedestrians.`,
        `In 2012, the city lowered the speed limit on its residential streets from 30 miles per hour to 20, though traffic volume did not change.`
      ],
      correctAnswer: 1,
      explanation: `An effect on pedestrian safety needs the action and the safety measure both before and after it: 210 injury collisions, then 140. The 2013-only sentence has the right measure but no baseline, so it shows no effect. The average-speeds sentence reports an effect of the same action on a different measure, and the traffic-volume sentence states the action with no outcome for pedestrians.`
    }
  ]
}
