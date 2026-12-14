export const englangSynthesisPart3Data = {
  topicSlug: 'englang-synthesis',
  sections: [
    {
      id: 'englangs3-intro',
      type: 'text' as const,
      content: `
# 🧷 Synthesis Writing

**Part 3 of 7 — A Worked Source Set: Parks and the Crowded City**

---

| Section |
|---------|
| The Question and the Set |
| 📖 Close Reading: Sources A–C |
| 📖 Close Reading: Sources D–F |
| Mapping Relationships Among Sources |
| From Relationships to Idea Clusters |

> 🔑 **Key Concept:** A source set is not six separate readings. It is a conversation, and your essay joins it. This part reads a full six-source set closely, fills in the source log from Part 2, and then maps how the sources **corroborate, extend, qualify, complicate,** or **contradict** one another. Those relationships are the raw material of every synthesis paragraph.

## The Question and the Set

**Question at issue:** To what extent should cities prioritize parks and green space in their most crowded neighborhoods?

| Source | Author and type | Date |
|---|---|---|
| A | Frederick Law Olmsted, lecture to the American Social Science Association | 1870 |
| B | Jacob A. Riis, *How the Other Half Lives* (journalism) | 1890 |
| C | Jane Addams, *Twenty Years at Hull-House* (memoir) | 1910 |
| D | Henry David Thoreau, "Walking" (essay) | 1862 |
| E | **Practice source written for this lesson:** data table on a fictional city | Invented |
| F | **Practice source written for this lesson:** city budget memo | Invented, set in 2025 |

Sources A through D are quoted exactly from their published texts. Sources E and F were written for this lesson so that the set includes a visual source and a present-day voice; they are practice material, not real documents or studies.
`
    },
    {
      id: 'englangs3-intro-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student plans to cite Source E as proof that low-income neighborhoods in American cities are hotter than wealthy ones. Based on the description of the set, the main problem with this plan is that Source E`,
            options: [
              `is a visual source, which cannot support claims about summer temperatures`,
              `is older than the other sources, so its figures are likely to be outdated`,
              `was written by a reformer with a personal stake in the outcome of the issue`,
              `is practice material invented for the lesson, not a study of any real city`
            ],
            correctAnswer: 3,
            explanation: `The lesson states that Sources E and F were written for practice and are "not real documents or studies," and Source E describes a fictional city. Being a visual source is no weakness; the lesson includes Source E precisely so the set has one.`
          }
        ]
      }
    },
    {
      id: 'englangs3-read-abc',
      type: 'text' as const,
      content: `
## 📖 Close Reading: Sources A–C

### Source A: Olmsted, "Public Parks and the Enlargement of Towns" (1870)

Olmsted, who co-designed Central Park in New York and Prospect Park in Brooklyn, spoke in Boston to an audience of civic reformers about how growing towns should plan for parks.

> Consider that the New York Park and the Brooklyn Park are the only places in those associated cities where... you will find a body of Christians coming together, and with an evident glee in the prospect of coming together, all classes largely represented, with a common purpose... each individual adding by his mere presence to the pleasure of all others, all helping to the greater happiness of each. You may thus often see vast numbers of persons brought closely together, poor and rich, young and old, Jew and Gentile.
>
> We want a ground to which people may easily go after their day's work is done, and where they may stroll for an hour, seeing, hearing, and feeling nothing of the bustle and jar of the streets, where they shall, in effect, find the city put far away from them.

Recalling the early debate over Central Park, Olmsted also describes its opponents:

> ...many men of wealth and influence—who, through ignorance and lack of mature reflection on this subject, were unable to anticipate any personal advantage from the construction of a park—feared that it would only add to their taxes...

| Log column | Notes |
|---|---|
| **Position** | Large parks are among the most valuable things a city can build |
| **Evidence** | Eyewitness observation of crowds; a description of what a park should offer; his account of why opponents objected |
| **Purpose** | To persuade civic leaders to set aside land as towns grow |
| **Limits** | Olmsted praises a kind of park he helped design; "may easily go" is a goal, not a measurement of who actually went |

The phrase **"poor and rich"** is Olmsted's strongest claim for the crowded-neighborhood question: parks as places where classes meet. The phrase **"may easily go"** is the hinge another source will press on.
`
    },
    {
      id: 'englangs3-read-abc-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Olmsted's description of opponents who "feared that it would only add to their taxes" chiefly serves his purpose by`,
            options: [
              `casting resistance to parks as a failure to foresee their benefits`,
              `conceding that the cost of parks is a strong reason to delay them`,
              `showing that wealthy citizens were the chief users of Central Park`,
              `proving with figures that parks lowered taxes for nearby owners`
            ],
            correctAnswer: 0,
            explanation: `Olmsted says the opponents acted "through ignorance and lack of mature reflection" and were "unable to anticipate any personal advantage," so their objection becomes shortsightedness he can dismiss before civic leaders. He does not concede the tax worry; he frames it as a mistake.`
          }
        ]
      }
    },
    {
      id: 'englangs3-read-abc-2',
      type: 'text' as const,
      content: `
### Source B: Riis, *How the Other Half Lives* (1890)

Riis, a police reporter, wrote to show comfortable New Yorkers how tenement families lived.

> A gentleman once catechized a ragged class in a down-town public school on this point, and recorded the result: Out of forty-eight boys twenty had never seen the Brooklyn Bridge that was scarcely five minutes' walk away, three only had been in Central Park, fifteen had known the joy of a ride in a horse-car.
>
> The changing of Tompkins Square from a sand lot into a beautiful park put an end for good and all to the Bread and Blood riots of which it used to be the scene... Opponents of the small parks system as a means of relieving the congested population of tenement districts, please take note.
>
> Has a yard of turf been laid and a vine been coaxed to grow within their reach, they are banished and barred out from it as from a heaven that is not for such as they.

| Log column | Notes |
|---|---|
| **Position** | Supports **small** parks inside tenement districts |
| **Evidence** | A secondhand anecdote with numbers; a causal claim about one park and the end of riots; a description of tenement children kept off green space |
| **Purpose** | To expose tenement life and push for reform |
| **Limits** | One class, reported by an unnamed "gentleman"; the riot claim rests on Riis's judgment, not shown evidence. The same chapter also generalizes about immigrant groups by nationality, a habit of much writing of the period, so his causal claims need corroboration. |

Riis's numbers matter because Central Park was free and public. If only three of forty-eight boys living downtown had been there, a large park far uptown was not reaching them.
`
    },
    {
      id: 'englangs3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Riis writes that turning Tompkins Square into a park "put an end for good and all" to riots there. As evidence, this sentence is best described as',
            options: [
              'a statistic from police records that the author reprints in full',
              'a causal claim resting on the author\'s judgment, not on proof',
              'a concession that a park cannot by itself keep public order',
              'a quotation from the city officials who designed the new square'
            ],
            correctAnswer: 1,
            explanation: 'Riis asserts that the park caused the riots to end but offers no data or testimony, so the claim rests on his judgment. He cites no records, concedes nothing, and quotes no officials.'
          }
        ]
      }
    },
    {
      id: 'englangs3-read-abc-3',
      type: 'text' as const,
      content: `
### Source C: Addams, *Twenty Years at Hull-House* (1910)

Addams co-founded Hull-House, a settlement house in a crowded immigrant neighborhood of Chicago. Here she recalls clearing a block of bad housing.

> We finally submitted a plan that the houses should be torn down and the entire tract turned into a playground... and a public playground was finally established.
>
> On the other hand, the dispossessed tenants, a group of whom had to be evicted by legal process before their houses could be torn down, have never ceased to mourn their former estates.

Later in the book she longs for the time "when the city, through more small parks, municipal gymnasiums, and schoolrooms open for recreation, can guard from disaster these young people who walk so carelessly on the edge of the pit."

| Log column | Notes |
|---|---|
| **Position** | Supports small parks and playgrounds, while admitting their human cost |
| **Evidence** | Firsthand episode; the reformer's own experience |
| **Purpose** | To record and reflect on twenty years of settlement work |
| **Limits** | One block in one city; the source is a memoir, not a study of outcomes |

Addams is the most valuable source in the set for nuance, because she reports **both** a benefit she worked for **and** a cost she caused: "On the other hand" is her own turn.
`
    },
    {
      id: 'englangs3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Why is Addams\'s playground account especially useful to a writer who wants a nuanced position?',
            options: [
              'It reports a benefit she worked for and a cost borne by evicted tenants.',
              'It proves with data that playgrounds lowered youth crime in Chicago.',
              'It argues that cities should never demolish housing to build parks.',
              'It shows that the playground was built and run by the city from the start.'
            ],
            correctAnswer: 0,
            explanation: 'Addams records the playground she sought and then, "On the other hand," the tenants who lost their homes, which lets a writer acknowledge both sides from one credible witness. She offers no crime data, does not reject demolition, and says Hull-House managed the playground for ten years before the city took it over.'
          }
        ]
      }
    },
    {
      id: 'englangs3-read-def',
      type: 'text' as const,
      content: `
## 📖 Close Reading: Sources D–F

### Source D: Thoreau, "Walking" (1862)

Thoreau's essay, published in *The Atlantic Monthly* shortly after his death, praises walking in open, unfenced country around Concord, Massachusetts. It never mentions city parks.

> At present, in this vicinity, the best part of the land is not private property; the landscape is not owned, and the walker enjoys comparative freedom. But possibly the day will come when it will be partitioned off into so-called pleasure grounds, in which a few will take a narrow and exclusive pleasure only,—when fences shall be multiplied... To enjoy a thing exclusively is commonly to exclude yourself from the true enjoyment of it.

| Log column | Notes |
|---|---|
| **Position** | Green land should stay open to everyone, not fenced for a few |
| **Evidence** | A principle, stated as a maxim, and a prediction ("possibly the day will come") |
| **Purpose** | To celebrate walking and wildness for a literary magazine audience |
| **Limits** | About rural land and private owners, not public city parks; it states a value, not an outcome |

Thoreau is easy to misuse. He is not arguing against parks. His usable claim is a **principle about exclusion**: green space fenced for a few loses its value. That principle applies to any park the poorest residents cannot reach.
`
    },
    {
      id: 'englangs3-quiz1-3',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which use of Thoreau\'s "Walking" is most accurate in an essay about parks in crowded neighborhoods?',
            options: [
              'Presenting him as an early critic of spending public money on parks',
              'Treating his essay as evidence that green space lowers rates of crime',
              'Applying his warning about fenced land as a principle about access',
              'Presenting him as a supporter of large landscaped parks in cities'
            ],
            correctAnswer: 2,
            explanation: 'Thoreau warns that land "partitioned off" for "a few" loses its value, a principle a writer can apply to parks the poor cannot reach. He says nothing about public spending, crime, or city parks.'
          }
        ]
      }
    },
    {
      id: 'englangs3-read-def-2',
      type: 'text' as const,
      content: `
### Source E: Practice Source (written for this lesson)

*The city and all figures are invented for practice.* **Park Access, Tree Cover, and Summer Heat in Four Neighborhoods of a Fictional City**

| Neighborhood | Median household income | Residents within a 10-minute walk of a park | Tree canopy cover | Surface temperature, one July afternoon |
|---|---|---|---|---|
| Northgate | \\$112,000 | 94% | 38% | 91°F |
| Riverside | \\$78,000 | 81% | 27% | 95°F |
| Mill District | \\$46,000 | 52% | 12% | 103°F |
| Eastport | \\$39,000 | 61% | 9% | 106°F |

*Note: Surface temperatures were measured by satellite on a single afternoon.*

Part 4 reads this table in depth. For now, the pattern: the two lower-income neighborhoods have less park access, less tree cover, and hotter afternoon surfaces.

### Source F: Practice Source (written for this lesson)

*Invented memo, set in 2025; not a real document.* From a city budget office to the city council:

> The proposed four-acre park in the Mill District would cost an estimated \\$14 million to build and \\$600,000 a year to maintain. The city's existing parks already carry about \\$9 million in deferred repairs, including closed restrooms and broken play equipment. At two public meetings this year, Mill District tenants told the council they fear a new park will raise rents and push long-time residents out. We recommend funding repairs to existing parks first and pairing any new park with protections for current tenants.

| Log column | Notes |
|---|---|
| **Position** | Not anti-park: repair first, and protect tenants if building new |
| **Evidence** | Cost estimates; testimony reported from public meetings |
| **Purpose** | To advise officials who must choose among spending priorities |
| **Limits** | Budget office's viewpoint; reports tenants' fears rather than measured rent changes |
`
    },
    {
      id: 'englangs3-map',
      type: 'text' as const,
      content: `
## Mapping Relationships Among Sources

Part 1 introduced corroborating, qualifying, and complicating. Here is the full set of relationships, defined precisely.

| Relationship | Definition | Test question |
|---|---|---|
| **Corroborate** | Two sources independently support the same point | Do they agree, and do they get there separately? |
| **Extend** | One source carries another's point to a new case, place, or consequence | Does B show A's idea at work somewhere A did not look? |
| **Qualify** | One source sets a condition or limit on another's claim | Does B say "yes, but only if" or "yes, but not here"? |
| **Complicate** | One source raises a factor that makes another's claim harder to accept as stated, without flatly denying it | Does B make A's claim messier rather than false? |
| **Contradict** | The sources make incompatible claims about the same point | Can both be true at once? |

Corroboration is strongest when the sources differ in **author, date, and evidence type**. A reformer's memoir and a budget memo written a century apart, agreeing on the same cost, are better corroboration than two reformers quoting each other.
`
    },
    {
      id: 'englangs3-map-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Source F recommends "pairing any new park with protections for current tenants." Measured against the claim that cities should build parks in crowded neighborhoods, this recommendation most clearly`,
            options: [
              `contradicts the claim, since the memo opposes building any new parks at all`,
              `qualifies the claim by setting a condition under which building should proceed`,
              `corroborates the claim independently, reaching it through separate evidence`,
              `extends the claim by carrying it to a neighborhood the other sources ignore`
            ],
            correctAnswer: 1,
            explanation: `A qualifying source says "yes, but only if," and the memo accepts a new park only if current tenants are protected. It does not contradict the claim, since the log describes its position as "Not anti-park."`
          }
        ]
      }
    },
    {
      id: 'englangs3-map-2',
      type: 'text' as const,
      content: `
### The Map for This Set

| Pair | Relationship | The textual link |
|---|---|---|
| **A and B** | Complicate | Olmsted wants a park people "may easily go" to and praises crowds of "poor and rich." Riis's downtown class: "three only had been in Central Park." The great park may not have reached the poorest children. |
| **B and C** | Corroborate | Two reformers in two cities both back **small** parks near crowded housing: Riis's "small parks system," Addams's "more small parks." |
| **D and B** | Extend | Thoreau's principle ("To enjoy a thing exclusively...") shows up as fact in Riis, where tenement children "are banished and barred out" from a yard of turf. |
| **C and F** | Corroborate | Addams's "dispossessed tenants" in 1910 and Practice Source F's tenants who fear being pushed out name the same cost a century apart. |
| **A and F** | Contradict (on cost) | Olmsted dismisses opponents who "feared that it would only add to their taxes" as acting from "ignorance"; Source F treats cost as a legitimate reason to set priorities. |
| **E and A** | Qualify | In Source E, Eastport has more park access than the Mill District yet less tree cover and hotter surfaces, so a park within walking distance is not automatically the cool, green refuge Olmsted describes. |

### How to Find a Link

1. **Look for the hinge phrase.** "May easily go" in Source A is a claim about access; any source with evidence about access can test it.
2. **Match evidence to claim.** Riis's numbers are evidence; Olmsted's "may easily go" is a claim. Evidence that bears on another source's claim creates a relationship.
3. **Watch for shared words.** "Small parks" appears in both Riis and Addams. Shared vocabulary often signals corroboration.
4. **Check dates.** A source from 1910 and a source set in 2025 that agree suggest a lasting pattern, not a passing one.
`
    },
    {
      id: 'englangs3-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) Two sources that independently support the same point _______ each other.

2) A source that adds a condition or limit to another source's claim is said to _______ it.

3) A source that carries another's point to a new case or place is said to _______ it.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['corroborate', 'qualify', 'extend'],
        hint1: 'From the Latin for "strengthen."',
        hint2: 'It answers "yes, but only if."',
        hint3: 'It stretches the idea further.',
        explanation: 'Independent agreement corroborates, a condition or limit qualifies, and carrying a point to a new case extends it.'
      }
    },
    {
      id: 'englangs3-clusters',
      type: 'text' as const,
      content: `
## From Relationships to Idea Clusters

Once the map is drawn, group the sources by **what part of the question they address**. Each cluster can become a body paragraph, with two or more sources inside it.

| Cluster | Sources | What the cluster shows |
|---|---|---|
| **What green space does** | A (classes mixing, relief from "the bustle and jar"), B (Tompkins Square claim), C (recreation to "guard from disaster" the young) | Benefits are widely claimed, though mostly through observation and judgment rather than measurement |
| **Who can reach it** | A ("may easily go"), B ("three only had been in Central Park"), D (exclusion principle), E (access gap) | The benefits reach only people who live near the park |
| **What it costs, and who pays** | A (tax opponents), C (evicted tenants), F (\\$14 million, repairs, rent fears) | Parks cost money and can displace the people they are meant to serve |

### A Line of Reasoning Emerges

Reading across the clusters suggests a defensible, qualified position:

> Cities should put crowded neighborhoods first when they spend on green space, because a park's benefits reach only those who can walk to it; but because park-building has a long record of displacing poor tenants, new parks should come with protections for the people already living there.

Every clause of that claim rests on at least two sources, and the "but" clause comes from the sources that complicate the first half. That is the difference between a thesis built **from** a source set and one built **before** it.

> 🔑 **AP Connection:** Row B of the synthesis rubric rewards evidence from at least three sources supporting a line of reasoning. Clusters make that easy, because each paragraph already holds two or three sources aimed at one claim.
`
    },
    {
      id: 'englangs3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Olmsted describes a park to which people "may easily go after their day\'s work is done." Riis reports that of forty-eight downtown schoolboys, "three only had been in Central Park." Riis\'s evidence most nearly',
            options: [
              'contradicts Olmsted by showing the park excluded children',
              'complicates Olmsted by suggesting the park was hard to reach',
              'corroborates Olmsted by showing parks drew large crowds',
              'extends Olmsted by applying his ideas to a smaller park'
            ],
            correctAnswer: 1,
            explanation: 'Riis does not say the park barred children, but his numbers suggest that poor downtown boys rarely got there, which makes Olmsted\'s "easily go" harder to accept as stated. Nothing in the anecdote concerns crowds or a smaller park.'
          },
          {
            question: 'Which pair from the set offers the strongest corroboration that building parks can impose costs on poor tenants?',
            options: [
              'Olmsted on tax-wary opponents and Thoreau on fenced land',
              'Riis on Tompkins Square and the fictional data table',
              'Addams on evictions and the budget memo on rising rents',
              'Thoreau on pleasure grounds and Olmsted on crowds'
            ],
            correctAnswer: 2,
            explanation: 'Addams records tenants evicted for a playground, and Practice Source F reports tenants who fear being priced out, two different kinds of source a century apart naming the same cost. Olmsted\'s opponents worried about taxes, and the other pairs do not address tenants at all.'
          },
          {
            question: 'A student plans one body paragraph per source, in order from A to F. What is the best advice?',
            options: [
              'Keep the order, since readers expect sources to appear by letter',
              'Group the sources by the part of the question each one addresses',
              'Drop the two practice sources so that only real texts are covered',
              'Shorten each paragraph so that all six sources fit in the essay'
            ],
            correctAnswer: 1,
            explanation: 'Grouping by idea lets two or three sources interact inside each paragraph, which is what synthesis requires. Source-by-source order produces summary, and the number of sources matters less than how they serve a claim.'
          }
        ]
      }
    }
  ]
};
