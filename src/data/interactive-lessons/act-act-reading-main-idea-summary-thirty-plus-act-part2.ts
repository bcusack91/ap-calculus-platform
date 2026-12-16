export const lessonData = {
  topicSlug: 'act-reading-main-idea-summary-thirty-plus-act',
  sections: [
    {
      id: 'rmit2-paragraph',
      type: 'text' as const,
      content: `# Main Ideas & Summaries: 30+

**Part 2 of 3 — Hard Paragraphs and Summaries**

### The paragraph that answers another

Hard paragraph questions target a paragraph that **revises** the one before it: a doubter answers a popular practice, or a flaw is recast as a strength. Its main idea is its **claim against the first paragraph**, often in its last sentence.

Three traps:
- **Right passage, wrong paragraph**: a true statement from paragraph one.
- **A detail as the point**: one piece of the doubter's evidence.
- **The claim stretched**: the doubter's limited point turned into a universal rule.

### Worked example

> For most of the 1900s, foresters treated wildfire as an enemy to be stopped at once. Crews put out every blaze they could reach, and the forests of the Brenn range grew thick with young trees and dead brush.
>
> Fire ecologist Mara Quell reads that record differently. The old, open forests of the range had burned lightly every decade or so, she notes, and those small fires cleared the brush that now feeds huge ones. In her view, decades of perfect firefighting are why the range's fires are so hard to stop today.

The main idea of the second paragraph is that:
- foresters once tried to put out every fire they could reach.
- stopping all small fires helped cause today's severe ones.
- the old forests of the range burned lightly every decade.
- small fires should be set every decade in every forest.

**Reasoning.** Paragraph two turns paragraph one's success into the cause of a problem, so the second choice is right. The first choice is **paragraph one**. The third is a **detail** Quell uses as evidence. The fourth **stretches** her claim into a rule she never states.

**Trap.** If a choice fits the earlier paragraph just as well, it cannot be this paragraph's main idea.`
    },
    {
      id: 'rmit2-q1',
      type: 'quiz' as const,
      question: `Each spring, hundreds of volunteers in the Kessar hills plant pine seedlings on open ground, and the region's tree-planting drive has become a source of local pride. Organizers count the seedlings each year as a measure of how much carbon the hills will one day hold.

Grassland ecologist Ines Varo thinks much of that effort is aimed at the wrong ground. The Kessar hills were never forest, she points out. Their native grasses store carbon deep in their roots, where fire cannot reach it, and the grasslands support birds that nest nowhere else. Pines planted there shade out the grasses, dry the soil and, when they burn, release their carbon all at once. For hills like these, she argues, the better climate project would be to protect the grass.

The main idea of the second paragraph is that:`,
      options: [
        `volunteers plant pine seedlings across the Kessar hills every spring.`,
        `planting pines on native grassland may defeat the very goal it serves.`,
        `grasses store carbon deep in their roots, where fire is unable to reach it.`,
        `planting trees does more harm than good for the climate wherever it is done.`
      ],
      correctAnswer: 1,
      explanation: `Varo's paragraph argues that pines on the Kessar grasslands undercut the carbon goal the planting is meant to serve, so protecting the grass would do more. The volunteers choice is true but comes from the first paragraph. The carbon-in-roots choice is one piece of her evidence (too narrow), and "wherever it is done" stretches her claim about hills like these into a universal rule.`
    },
    {
      id: 'rmit2-q2',
      type: 'quiz' as const,
      question: `The first field guides to birds were works of art. Their painters chose the finest specimen of each species, in fresh feathers and full color, and posed it against a clean white page. Readers loved them, and many of those guides are still collected for their plates alone.

In the 1970s a few illustrators began to paint birds as birders actually see them: half hidden, wet from rain, their feathers faded or ragged in late summer. Some readers complained that the new plates were plain. Yet the guides sold steadily to beginners, who for the first time could match the scruffy sparrow at their feeder to a page. The plainness, it turned out, was the point.

The main idea of the second paragraph is that the newer bird paintings:`,
      options: [
        `were collected by readers for the beauty of their plates alone.`,
        `disappointed most readers, who found them too plain to be useful.`,
        `helped beginners because they showed birds as people really see them.`,
        `pictured birds that were half hidden, wet from rain, or ragged in summer.`
      ],
      correctAnswer: 2,
      explanation: `The second paragraph recasts the new paintings' plainness as their strength: beginners could finally match real birds to the page. The collecting choice describes the older guides in the first paragraph. The "disappointed most readers" choice turns a complaint from some readers into the verdict, which the last sentence reverses, and the list of hidden, wet and ragged birds is a detail, not the claim.`
    },
    {
      id: 'rmit2-summary',
      type: 'text' as const,
      content: `### Summaries with moving parts

Hard summary passages have **three beats**: what happened, the **twist** in the outcome, and **where the passage lands** (a verdict, a recommendation, an irony). The best summary hits all three. Jot a few words per beat first.

Wrong summaries usually get **two of three** beats, **swap cause and effect**, or **overstate** the outcome into a general law. A summary that is accurate but stops at the twist is still wrong if the passage goes on to a verdict.

For an **irony** passage (a famous thing its maker thought minor, a success no one planned), the summary must carry the irony, not just the facts around it.

### Worked example

> When Fenwick replaced the traffic lights at its busiest crossing with a roundabout, drivers flooded the council with complaints: the circle was confusing and slow. The council kept it. Over three years, crashes there fell by half, and the rush-hour wait dropped from two minutes to forty seconds. Complaints faded within months. The council now plans four more roundabouts.

Which of the following best summarizes the passage?
- Drivers complained that Fenwick's new roundabout was slow and confusing.
- Roundabouts are safer than traffic lights at every busy crossing in a town.
- A disliked roundabout proved safer and faster, so the town plans more.
- Fenwick cut crashes in half by lowering speed limits at its busiest crossing.

**Reasoning.** Beats: disliked, then safer and faster, then more planned. Only the third choice has all three. The first stops at beat one. The second **overstates** one town's result into a rule. The fourth invents a **cause** the passage never gives.

**Trap.** An accurate choice still loses if it leaves off where the passage lands.`
    },
    {
      id: 'rmit2-q3',
      type: 'quiz' as const,
      question: `For one year the city of Harlan let everyone ride its buses free. Ridership jumped by forty percent, and surveys showed that about a third of the new riders had once made the same trip by car. The cost was real: the city gave up four million dollars in fares, and buses on the busiest routes were often too crowded to board at rush hour. Transit director Amira Sohn's report to the council did not call for a return to full fares. Instead, she proposed keeping rides free on the outer routes, where buses ran half empty, and adding buses on the crowded inner lines before making them free again.

Which of the following best summarizes the passage?`,
      options: [
        `A free-fare year drew riders from cars but strained some routes, so the director urged a partial plan.`,
        `Harlan's free-fare year cost four million dollars, so the director told the council to restore full fares.`,
        `A year of free bus rides drew forty percent more riders, and about a third of them had once driven.`,
        `Free buses fill up so fast that no city can offer them without first adding a great many more buses.`
      ],
      correctAnswer: 0,
      explanation: `The three beats are the gain (riders, many from cars), the cost (lost fares, crowding), and the landing (free outer routes now, more buses before free inner ones); only the summary with the new riders, the strained routes and the partial plan has all three. The full-fares choice contradicts Sohn's report, which "did not call for a return to full fares." The ridership choice is accurate but stops before the cost and the verdict, and the "no city" choice overstates one city's crowding into a general law.`
    },
    {
      id: 'rmit2-q4',
      type: 'quiz' as const,
      question: `Postcards of the city of Veld nearly always show the Tamsin footbridge, a thin curve of white steel over the harbor. Few visitors know that its designer, Oskar Lind, meant it to stand for five years at most. Lind had spent a decade drawing a grand stone bridge with towers and statues, and the steel span was only meant to carry walkers until the money for the stone one was raised. The money never came. Lind called the footbridge "my scaffolding" until he died, and he asked that his stone drawings, not the bridge, be shown at his memorial. The drawings now sit in a city archive that few people visit.

Which of the following best summarizes the passage?`,
      options: [
        `Lind spent ten years drawing a grand stone bridge with towers and statues.`,
        `Veld's footbridge is the finest example of steel design in its whole region.`,
        `Lind's stone bridge went unbuilt because the city spent its money elsewhere.`,
        `Veld's beloved footbridge was a stopgap its own designer never valued.`
      ],
      correctAnswer: 3,
      explanation: `The passage rests on an irony: the bridge on every postcard was a temporary span its designer dismissed, while the work he prized sits unseen. The ten years of drawings are one fact, so that choice misses the irony entirely. Nothing supports calling the bridge the region's finest steel design, and the passage says only that the money "never came," not that the city spent it elsewhere.`
    }
  ]
}
