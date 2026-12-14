export const actReadMainPart1Data = {
  topicSlug: 'act-reading-main-idea-summary-act',
  sections: [
    {
      id: 'rmi1-main',
      type: 'text' as const,
      content: `# Main Ideas & Summaries

**Part 1 of 3 — The Main Idea of a Passage**

Most ACT passages have a big-picture question: "The main idea of the passage is that…" or "The passage is primarily concerned with…". A **main idea** is a **topic plus a claim**. "Lichens" is a topic. "Lichens show how clean the air is" is a main idea.

### The umbrella test

1. Ask: **what is the passage about, and what does it say about that?**
2. Say it in about ten words **before** you read the choices.
3. Hold each choice over the passage like an umbrella. The right one covers **every part** and reaches **no further**.

### Worked example

> Lichens, the crusty gray-green growths on tree bark and stone, have no roots. They take in everything they need from the air and rain, so they also take in whatever pollutes the air. Where smokestacks add sulfur, the delicate, leafy lichens die off first, and only a few tough crusts remain. Surveyors in the city of Halden mapped the lichens on 300 street trees and found that their map matched the readings from the city's costly air monitors almost block for block.

The main idea of the passage is that:

- leafy lichens die before crusty lichens where the air carries sulfur.
- lichens absorb what is in the air, so they reveal how clean it is.
- living things can tell people a great deal about their surroundings.
- cities should replace their air monitors with surveys of lichens.

### Sorting the choices

| Choice | Verdict |
|------|------|
| Leafy lichens die first | **Too narrow.** True, but one detail. |
| Absorb the air, reveal it | **Correct.** Covers roots, sulfur and map. |
| Living things | **Too broad.** Lichens only. |
| Replace the monitors | **Unsupported.** It never recommends. |`
    },
    {
      id: 'rmi1-q1',
      type: 'quiz' as const,
      question: `Along the Pacific coast, sea otters spend much of the day diving for sea urchins, which they crack open on rocks balanced on their chests. Urchins graze on kelp, the giant seaweed that grows in underwater forests. Where otters were hunted out in past centuries, urchins multiplied and chewed the kelp down to bare rock, and the fish and crabs that had sheltered there disappeared. Where otters have returned, divers have watched the kelp grow back within a few years, and with it the animals that depend on it.

The main idea of the passage is that:`,
      options: [
        `sea otters crack urchins open on rocks balanced on their chests.`,
        `hunting wiped out most of the ocean's large animals in past centuries.`,
        `by eating urchins, sea otters protect kelp forests and their animals.`,
        `kelp forests grow back within a few years wherever they are cut down.`
      ],
      correctAnswer: 2,
      explanation: `Every part of the passage fits one chain: otters eat urchins, urchins eat kelp, so kelp forests and their animals last only where otters live. The choice about cracking urchins on rocks is true but too narrow, since it is one detail from the first sentence. The choice about hunting is too broad (the passage mentions only otters), and the kelp returned where otters returned, not wherever it was lost.`
    },
    {
      id: 'rmi1-q2',
      type: 'quiz' as const,
      question: `When the town of Brackett rebuilt its main street, the engineers added forty benches almost as an afterthought. A year later, sociologist Imani Rowe counted who was using the street. Residents over seventy were walking downtown twice as often as before, and most told her the reason was simple: they now had places to rest along the way. Shop owners reported longer visits. Parents said they lingered while their children played nearby. Rowe concluded that the cheapest item in the project had done the most to bring people back to the street.

The passage is primarily concerned with:`,
      options: [
        `showing how a minor addition changed the way a town used its street.`,
        `reporting that residents over seventy walked downtown twice as often.`,
        `arguing that towns everywhere waste money on rebuilding their streets.`,
        `describing the methods that sociologists use to count people outdoors.`
      ],
      correctAnswer: 0,
      explanation: `The passage moves from the benches to three groups who used the street more, and ends on Rowe's conclusion that the cheapest item did the most. Only the choice about a minor addition covers all of that. The doubled walking by older residents is one supporting detail (too narrow), the passage never discusses other towns or wasted money (too broad), and it says nothing about how Rowe did her counting.`
    },
    {
      id: 'rmi1-turn',
      type: 'text' as const,
      content: `### When the passage turns

Many passages open with what people used to think and then turn on **yet, but, however** or **still**. The main idea comes **after** the turn. A choice that restates the opening view is **reversed**.

### Keep the condition

ACT authors often grant a point, answer it, and end on a **qualified** claim: "on balance", "in most cases", "only where". The right answer keeps that limit. Watch for **extreme wording**: *every, always, never, proves*.

### Worked example

> Many school districts have moved their high school start times later, hoping that rested students will learn more. The change has costs. Bus routes must be redrawn, and in winter team practices end after dark. Still, in the districts that economist Dara Whitlow studied, attendance rose and first-period grades improved within a year. Whitlow's conclusion is cautious: a later start pays off, but only where the district also shifts its bus and activity schedules instead of leaving families to cope.

The main point of the passage is that later start times:

- force districts to redraw bus routes and move team practices.
- raise attendance and grades in every district that adopts them.
- help students when districts adjust their other schedules as well.
- cost districts and families more than the gains are worth.

### Sorting the choices

| Choice | Verdict |
|------|------|
| Redraw routes | **Too narrow.** The point granted before the turn. |
| Every district | **Extreme.** Drops "only where". |
| Help when schedules adjust | **Correct.** The claim with its condition. |
| Cost more than the gains | **Reversed.** A later start pays off. |`
    },
    {
      id: 'rmi1-q3',
      type: 'quiz' as const,
      question: `For decades, collectors described the quilts of the Sorrel Valley as copies. The women who made them, the story went, simply followed patterns ordered by mail. Historian Ruth Amadi spent six years comparing the quilts with the printed patterns, and she found something else. Nearly every quilter had altered the design: a border widened, a star turned on its point, a color scheme reversed. Several had signed their changes with tiny stitched initials. Amadi argues that the patterns were a starting point, much as a songbook is for a singer, and that the quilts should be seen as original work.

The main idea of the passage is that the Sorrel Valley quilts:`,
      options: [
        `were copied closely from patterns that their makers ordered by mail.`,
        `often carry the tiny stitched initials of the women who altered them.`,
        `are more valuable than any other quilts made during the same period.`,
        `were original works that used printed patterns as a starting point.`
      ],
      correctAnswer: 3,
      explanation: `The passage opens with the collectors' view and turns at "she found something else"; everything after the turn supports Amadi's claim that the quilts are original work built on the patterns. The choice about close copying is reversed, because it restates the view the passage corrects. The stitched initials are one detail (too narrow), and the passage never compares the quilts' value with that of other quilts.`
    },
    {
      id: 'rmi1-q4',
      type: 'quiz' as const,
      question: `Cities that paint bike lanes often expect a quick rise in cycling and are disappointed. Planner Luis Ortega reviewed counts from thirty cities and found that a single protected lane, however well built, changed little. People will not ride if the safe stretch ends at a busy intersection. The gains came in cities that linked their lanes into a network reaching schools, shops and workplaces. There, cycling trips doubled within five years. Ortega does not claim that lanes alone explain the change, since those cities also lowered speed limits, but he considers the network the essential step.

Which of the following best states the main point of the passage?`,
      options: [
        `Protected bike lanes fail to increase cycling in the cities that build them.`,
        `Bike lanes raise cycling mainly when they are linked into a usable network.`,
        `Lower speed limits are the only reason cycling doubled in certain cities.`,
        `Riders avoid protected lanes that come to an end at busy intersections.`
      ],
      correctAnswer: 1,
      explanation: `Ortega's finding is qualified: one lane changes little, a connected network doubles trips, and the network is "the essential step" without being the whole explanation. The choice that keeps this limit ("mainly when they are linked") is correct. Saying lanes fail is extreme and drops the cities that gained, saying speed limits are the only reason contradicts Ortega, and the point about intersections is one supporting detail.`
    }
  ]
}
