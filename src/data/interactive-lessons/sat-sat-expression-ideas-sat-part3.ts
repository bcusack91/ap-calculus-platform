export const satExpressionPart3Data = {
  topicSlug: 'sat-expression-ideas-sat',
  sections: [
    {
      id: 'ei3-intro',
      type: 'text' as const,
      content: `# Transitions

**Part 2 of 3 — Cause, Addition, Example, Similarity, and Sequence**

Each transition family makes a promise about the sentence that follows it. Find the choice whose promise the text keeps.

### The Families and Their Promises

| Family | Transitions | The second sentence must… |
|---|---|---|
| **Cause and effect** | therefore, thus, consequently, as a result, accordingly | be a **result** of the first |
| **Addition** | moreover, furthermore, in addition, additionally | add a **separate point** that pushes the same way |
| **Example** | for example, for instance | give **one case** of the first sentence's general claim |
| **Similarity** | similarly, likewise | show a **different subject** doing a parallel thing |
| **Sequence** | first, next, then, finally | give the **next step** or event |

### Check the Direction of Cause and Effect

Cause words introduce the **effect**. "A late frost killed the orchard's blossoms. *As a result*, the fall harvest was small" works. Swap the two sentences and it runs backward: the second sentence would be the *reason*, not the result.

### Worked Example: Addition, Example, or Cause?

> Clay roof tiles last far longer than wooden shingles, often for a century or more. ______ they do not burn, an advantage in regions prone to wildfire.
>
> Which choice completes the text with the most logical transition?
>
> For example, · Therefore, · Moreover, · Similarly,

**In your own words:** one advantage of clay tiles (they last), then a second, separate advantage (they do not burn).

- **Moreover,** is correct: a new point, same direction.
- **For example,** fails: not burning is not a case of lasting a long time.
- **Therefore,** fails: lasting a century does not make a tile fireproof.
- **Similarly,** fails: it needs a different subject, and both sentences are about clay tiles.

### Worked Example: A Second Point, or a Result?

> A new express route cut the bus trip downtown from 50 minutes to 30. ______ ridership on the line rose by a fifth within a year.
>
> Moreover, · As a result, · For instance, · Similarly,

Ask whether the first sentence *explains* the second. The shorter trip is why more people rode, so **As a result,** is correct. **Moreover,** is the trap: it would present ridership as an unrelated second fact and hide the link between the two.`
    },
    {
      id: 'ei3-quiz',
      type: 'multiple-choice' as const,
      content: '**Transition Families Practice**',
      exercise: {
        questions: [
          {
            question: `When the Erie Canal opened in 1825, the cost of shipping a ton of grain from Buffalo to New York City fell by about 90 percent. ______ farmers near the Great Lakes could now sell their crops in eastern cities at a profit, and settlement in the region grew quickly.

Which choice completes the text with the most logical transition?`,
            options: ['Nevertheless,', 'Consequently,', 'For instance,', 'Similarly,'],
            correctAnswer: 1,
            explanation: `Cheaper shipping is what made eastern markets profitable for these farmers, so the second sentence is an effect of the first: "Consequently" fits. Nothing in the second sentence pushes against the first ("Nevertheless"). The farmers' profits are a result of the lower cost, not one case of it ("For instance"), and they are not a separate, parallel situation ("Similarly").`
          },
          {
            question: `Planting trees along city streets lowers summer temperatures by shading the pavement. ______ street trees absorb rainwater that would otherwise flood storm drains.

Which choice completes the text with the most logical transition?`,
            options: ['For instance,', 'Consequently,', 'In contrast,', 'Moreover,'],
            correctAnswer: 3,
            explanation: `The second sentence adds a separate benefit of street trees, so "Moreover" fits. Absorbing rainwater is a different benefit, not an instance of lower temperatures ("For instance"), and it is not caused by shading the pavement ("Consequently"). Both sentences praise street trees, so there is no contrast.`
          }
        ]
      }
    },
    {
      id: 'ei3-text2',
      type: 'text' as const,
      content: `## Scope, Time, and Purpose

### Worked Example: Example or Similarity?

> Some trees depend on fire to reproduce. ______ the cones of the lodgepole pine are sealed with resin and release their seeds only when a wildfire melts them open.
>
> Which choice completes the text with the most logical transition?
>
> Similarly, · For instance, · As a result, · In addition,

**In your own words:** sentence one makes a general claim about *some trees*. The lodgepole pine is one of those trees.

- **For instance,** is correct: one case of the general claim.
- **Similarly,** fails: the lodgepole is not a second subject beside "some trees"; it belongs to them.
- **As a result,** fails: other trees' need for fire does not cause the lodgepole's cones to be sealed.
- **In addition,** fails: sentence two is the same point made specific, not a new point.

Change the first sentence to "The jack pine depends on fire to reproduce," and the lodgepole becomes a *different* tree doing a parallel thing: "Similarly." Read the first sentence for its **scope**. A general claim invites an example; a claim about one subject invites a parallel.

### Time: Next, Finally, Meanwhile

| Transition | Use it when… |
|---|---|
| next, then | the second sentence is the following step |
| finally | it is the **last** step of a process already under way |
| meanwhile | two things happen during the **same period**, usually to two subjects |

"Through the 1890s, one team dug the tunnel from the north. *Meanwhile*, a second team dug from the south."

### Purpose: To That End

Sentence one states a **goal**; sentence two states an action taken to reach it. "The town wants to halve its landfill waste within ten years. *To that end*, it has begun collecting food scraps for composting." The action is a step toward the goal, not a result or an example of it.`
    },
    {
      id: 'ei3-quiz2',
      type: 'multiple-choice' as const,
      content: '**Transition Families Challenge**',
      exercise: {
        questions: [
          {
            question: `Octopuses can change the color of their skin in a fraction of a second to blend in with their surroundings. ______ cuttlefish use pigment cells in their skin to match the rocks and sand around them.

Which choice completes the text with the most logical transition?`,
            options: ['Similarly,', 'Therefore,', 'For instance,', 'Still,'],
            correctAnswer: 0,
            explanation: `Cuttlefish are a different animal doing a parallel thing, so "Similarly" fits. "For instance" would work only if the first sentence made a general claim that covered cuttlefish, and it is about octopuses alone. Cuttlefish camouflage is not caused by octopus camouflage ("Therefore"), and nothing is overcome ("Still").`
          },
          {
            question: `In the mid-1870s, Alexander Graham Bell was working in Boston on a device that could send speech over a wire. ______ in Chicago, Elisha Gray was designing a similar device of his own; papers describing both inventions reached the patent office on the same day in 1876.

Which choice completes the text with the most logical transition?`,
            options: ['Afterward,', 'As a result,', 'Meanwhile,', 'For example,'],
            correctAnswer: 2,
            explanation: `Two inventors in two cities were working during the same period, which the same-day filings confirm, so "Meanwhile" fits. "Afterward" would place Gray's work later than Bell's, which the same-day filings rule out. Gray's work was independent of Bell's, so it is neither a result of it nor an example of it.`
          }
        ]
      }
    }
  ]
};
