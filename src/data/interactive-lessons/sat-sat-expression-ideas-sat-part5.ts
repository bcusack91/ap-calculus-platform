export const satExpressionPart5Data = {
  topicSlug: 'sat-expression-ideas-sat',
  sections: [
    {
      id: 'ei5-intro',
      type: 'text' as const,
      content: `# Rhetorical Synthesis

**Part 2 of 3 — Choosing the Right Notes**

The correct choice usually needs only **one or two** of the notes. The wrong choices are built from the rest.

### Tick Before You Read the Choices

Turn the goal into a checklist, then tick only the notes that serve it.

### The Four Trap Choices

| Trap | What it looks like |
|---|---|
| **True but off-goal** | An accurate note about another side of the topic |
| **Half the goal** | A feature without the reason it matters, or one side of a pair |
| **Background only** | What the topic is, when the goal asks why or how |
| **Note-stuffer** | Several notes in one long sentence, none serving the goal |

### Worked Example

> While researching a topic, a student has taken the following notes:
> 1. Prairie grasses such as big bluestem are native to the central United States.
> 2. Their roots can reach more than three meters into the soil.
> 3. Water stays deep in the ground long after the surface has dried out.
> 4. Prairie grasses give nesting cover to birds such as meadowlarks.
> 5. Less than 5 percent of the original tallgrass prairie remains.
>
> The student wants to explain why prairie grasses can survive long droughts. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** a reason. **Ticks:** notes 2 and 3 together.

| Choice | Verdict |
|---|---|
| "Prairie grasses survive droughts because their deep roots reach water that remains after the surface dries." | **Correct.** Notes 2 and 3, joined by "because." |
| "The roots of prairie grasses such as big bluestem can reach more than three meters into the soil." | Wrong. Half the goal: the feature, without the reason it helps. |
| "Prairie grasses such as big bluestem give nesting cover to meadowlarks." | Wrong. True but off-goal. |
| "Prairie grasses, native to the central United States and home to meadowlarks, cover under 5 percent of their old range." | Wrong. A note-stuffer: three notes, none about drought. It *looks* thorough, but the test does not reward coverage. |`
    },
    {
      id: 'ei5-quiz',
      type: 'multiple-choice' as const,
      content: '**Note-Selection Practice**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- The axolotl is a salamander native to lakes near Mexico City.
- Unlike most salamanders, it keeps its gills and lives in water its whole life.
- It can regrow lost limbs and even parts of its heart and brain.
- Wild axolotls are critically endangered because of pollution and habitat loss.

The student wants to explain why scientists who study healing are interested in the axolotl. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['The axolotl, a salamander native to lakes near Mexico City, is endangered.', 'Unlike most salamanders, the axolotl keeps its gills its whole life.', 'An axolotl can regrow lost limbs and even parts of its heart and brain.', 'Pollution and habitat loss have made wild axolotls critically endangered.'],
            correctAnswer: 2,
            explanation: `Only one note connects to healing: the axolotl regrows limbs and parts of its heart and brain. The other choices are accurate but describe where it lives, its gills, and its endangered status, none of which explains an interest in healing.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- A lichen is made of a fungus and an alga living together.
- The fungus provides structure and absorbs water and minerals.
- The alga makes food through photosynthesis.
- Lichens can grow on bare rock, where few other organisms survive.

The student wants to explain how the partners in a lichen depend on each other. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Lichens, which can grow even on bare rock, are made of a fungus and an alga.', 'In a lichen, the fungus supplies water and minerals, and the alga makes food.', 'Lichens can survive on bare rock, where few other kinds of organisms can live.', 'Inside a lichen, the alga makes food through the process of photosynthesis.'],
            correctAnswer: 1,
            explanation: `Depending on each other means each partner supplies something, so the sentence needs both roles, and only the water-and-minerals-and-food sentence gives both. The photosynthesis sentence is half the goal: the alga's role alone. The two bare-rock sentences describe where lichens live and what they are made of.`
          }
        ]
      }
    },
    {
      id: 'ei5-text2',
      type: 'text' as const,
      content: `## Two-Part Goals and Narrow Goals

| Goal wording | The sentence needs… |
|---|---|
| emphasize a **trade-off** | a benefit **and** its cost |
| give a **balanced** view | a strength **and** a limit |
| emphasize a **tension** between two results | both results |

These sentences turn on "but" or "yet." One half alone fails; so do two facts from the *same* side.

Other goals name one angle: a **limitation** or **challenge**, a **cost** rather than a benefit, evidence that **supports** a claim. A wrong choice is built from the opposite angle.

### Worked Example

> While researching a topic, a student has taken the following notes:
> - A heat pump warms a building by moving heat indoors from outside air, not by burning fuel.
> - It can deliver about three units of heat for each unit of electricity it uses.
> - Installing one costs thousands of dollars more than installing a gas furnace.
> - Its output drops in very cold weather.
>
> The student wants to emphasize a trade-off in choosing a heat pump. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** one benefit + one cost. (For "emphasize the drawbacks rather than the benefits," it would be two costs and no benefit.)

| Choice | Verdict |
|---|---|
| "A heat pump delivers about three units of heat per unit of electricity but costs thousands of dollars more to install." | **Correct.** Benefit, "but," cost. |
| "A heat pump can deliver about three units of heat for every unit of electricity that it uses." | Wrong. The benefit alone. |
| "A heat pump costs more to install than a gas furnace, and its output drops in very cold weather." | Wrong. Two costs and no benefit, so nothing is traded. |
| "A heat pump warms a building by moving heat indoors from outside air, not by burning fuel." | Wrong. Background only. |`
    },
    {
      id: 'ei5-quiz2',
      type: 'multiple-choice' as const,
      content: '**Note-Selection Challenge**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- Perovskite solar cells are a newer type of solar cell.
- In the lab, they convert sunlight to electricity about as efficiently as standard silicon cells.
- They can be made at lower temperatures, which could reduce manufacturing costs.
- They tend to break down when exposed to moisture and heat.

The student wants to emphasize a challenge facing perovskite solar cells. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Perovskite cells can be made at low temperatures, which could reduce costs.', 'In the lab, perovskite cells convert sunlight about as well as silicon cells.', 'Perovskite cells are a newer kind of solar cell that could lower costs.', 'Perovskite solar cells tend to break down under moisture and heat.'],
            correctAnswer: 3,
            explanation: `A challenge is a problem to overcome, and breaking down under moisture and heat is the only drawback in the notes. Lower manufacturing costs and silicon-level efficiency are advantages, the opposite angle from the one the goal names. The newer-kind sentence mixes background with an advantage.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- Geologist Ines Baptista proposed that a 40-ton boulder on a hilltop was carried there by a glacier, not moved by people.
- The boulder is granite, but the hilltop's bedrock is limestone.
- The nearest granite outcrop lies 60 kilometers to the north.
- Scratches in the hilltop's bedrock run from north to south, the direction in which glaciers once crossed the area.
- A local legend holds that giants placed the boulder on the hill.

The student wants to emphasize evidence that supports Baptista's proposal. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['The nearest granite lies 60 kilometers north, and scratches in the bedrock show that glaciers crossed the hilltop from the north.', 'Baptista proposed that the 40-ton granite boulder on the hilltop was carried there by a glacier and was not moved there by people.', 'The boulder is made of granite, whereas the bedrock of the hilltop on which it rests is limestone, a different kind of rock.', 'Although a local legend holds that giants placed it there, the 40-ton boulder sits on a hilltop whose bedrock is limestone.'],
            correctAnswer: 0,
            explanation: `Evidence for the proposal must point to a glacier in particular: granite lies to the north, and the scratches show that ice moved from the north across this hilltop. The granite-versus-limestone sentence shows only that the boulder came from somewhere else, which fits people moving it just as well. The Baptista sentence states the proposal without any evidence for it, and the legend sentence is off-goal.`
          }
        ]
      }
    }
  ]
};
