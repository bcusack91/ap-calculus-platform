export const satRwCentralIdeasPart2Data = {
  topicSlug: 'sat-central-ideas',
  sections: [
    {
      id: 'ci2-find',
      type: 'text' as const,
      content: `# Central Ideas & Details

**Part 2 of 3 — Detail Questions**

A detail question asks what the text says about one thing: "According to the text, what is true about …?" The answer is written in the text; what you know from outside does not count.

### The method

1. **Mark the key words in the stem**: the person or thing you are asked about.
2. **Find the line** in the text that mentions it, and reread that line.
3. **Match the paraphrase.** The right choice says what that line says, in different words.

### Worked example

> Scientists believed that the coelacanth, a large deep-sea fish, had died out with the dinosaurs. Then, in 1938, museum curator Marjorie Courtenay-Latimer spotted a strange blue fish in a trawler's catch in South Africa. She mailed a sketch to the fish expert J.L.B. Smith, who recognized it. Fourteen years passed before a second specimen turned up, near the Comoro Islands, where fishers had long known the animal.

According to the text, what is true about the fishers of the Comoro Islands?

- They were familiar with the coelacanth before scientists found it there.
- They mailed a sketch of the coelacanth to an expert in South Africa.
- They believed that the coelacanth had died out with the dinosaurs.
- They earned a good income by selling coelacanths to museums.

### Sorting the four choices

The key words are "fishers of the Comoro Islands". Only the last sentence mentions them: they "had long known the animal".

| Choice | Verdict |
|------|------|
| Familiar with it already | **Correct.** "Had long known", reworded. |
| Mailed a sketch | **Right words, wrong person.** Courtenay-Latimer did that. |
| Believed it had died out | **Right words, wrong person.** Scientists believed that. |
| Earned a good income | **Not in the text.** No sale is mentioned. |

> The most common trap uses the text's own words about the wrong person or thing.`
    },
    {
      id: 'ci2-q1',
      type: 'quiz' as const,
      question: `The following text is from a short story.

Marguerite had kept the bakery's accounts for eleven years, and in that time her uncle had never once asked to see the ledger. He trusted the smell of the bread, he said, more than any column of figures. So when he appeared at her desk on Monday with his reading glasses already on, she closed the book over her pen and waited for him to speak.

According to the text, what is true about Marguerite's uncle?`,
      options: [
        `He had kept the accounts of the bakery for eleven years.`,
        `He doubted that Marguerite could be trusted with money.`,
        `He had not previously looked at the bakery's records.`,
        `He put on reading glasses whenever he baked bread.`
      ],
      correctAnswer: 2,
      explanation: `The first sentence says the uncle "had never once asked to see the ledger", which is the same as not having looked at the records before. Keeping the accounts for eleven years is true of Marguerite, not her uncle. Nothing says he doubted her, and the glasses appear once, at her desk, not whenever he bakes.`
    },
    {
      id: 'ci2-q2',
      type: 'quiz' as const,
      question: `Most frogs lay their eggs in water and leave. The strawberry poison frog of Central America does something different. The female lays her eggs on the forest floor, and the male keeps them moist. Once the tadpoles hatch, the female carries each one on her back to its own small pool of rainwater caught in the leaves of a plant. She returns every few days to lay unfertilized eggs in each pool, and these are the tadpoles' only food.

According to the text, what is true about the tadpoles of the strawberry poison frog?`,
      options: [
        `They depend for food on eggs that their mother supplies.`,
        `They are kept moist by the male until they can swim.`,
        `They are raised together in a single pool of rainwater.`,
        `They hatch in pools of water caught in a plant's leaves.`
      ],
      correctAnswer: 0,
      explanation: `The last sentence says the female's unfertilized eggs are "the tadpoles' only food". The male keeps the eggs moist, not the tadpoles. Each tadpole gets "its own" pool, so they are not raised together, and they hatch on the forest floor before being carried to the pools.`
    },
    {
      id: 'ci2-why',
      type: 'text' as const,
      content: `### "Based on the text, why …?" and "how …?"

These stems ask for a reason or a method that the text gives. Use the same three steps and, near the line you find, look for **reason words**: *because, since, so, in order to, as a result, which allowed*.

### Worked example

> In the 1800s, ice cut from New England ponds was shipped as far as India. The trade depended on a discovery by the merchant Frederic Tudor: packed in sawdust, a waste product of lumber mills, ice melted slowly enough to survive months at sea. Tudor's early cargoes, packed in hay, had lost most of their ice on the way. Once he switched to sawdust, enough ice arrived that he could sell it at a profit in Calcutta.

Based on the text, why was sawdust important to the ice trade?

- It kept ice from melting too quickly during long voyages.
- It was a product that New England mills could sell in India.
- It allowed workers to cut ice from ponds much more quickly.
- It insulated ice less effectively than hay had done before.

### Sorting the four choices

The key word is "sawdust". The second sentence gives the reason: packed in sawdust, "ice melted slowly enough to survive months at sea".

| Choice | Verdict |
|------|------|
| Kept ice from melting too quickly | **Correct.** The same reason, reworded. |
| A product mills could sell in India | **Right words, wrong idea.** Ice was what was sold. |
| Cut ice more quickly | **Not in the text.** Nothing is said about cutting speed. |
| Less effective than hay | **Reversed.** Hay failed and sawdust worked. |

> A reversed choice names the right two things and swaps which one did what.

One more trap: a true **result** offered where the stem asks for the **reason**. Make sure the choice answers "why".`
    },
    {
      id: 'ci2-q3',
      type: 'quiz' as const,
      question: `The city of Brevik wanted more residents to recycle glass, but a publicity campaign changed little. City planner Oskar Lind then tried something simpler. The glass bins had stood in parking lots at the edge of each neighborhood; Lind moved them next to bus stops, which most residents passed every day. Within a year the amount of glass collected had doubled, though the city had spent nothing more on advertising.

Based on the text, how did Lind increase glass recycling in Brevik?`,
      options: [
        `By running a publicity campaign about the benefits of recycling glass`,
        `By doubling the number of glass bins that stood in each neighborhood`,
        `By moving the bins into parking lots at the edge of each neighborhood`,
        `By placing the bins in spots that residents walked past all the time`
      ],
      correctAnswer: 3,
      explanation: `Lind moved the bins "next to bus stops, which most residents passed every day", and collection doubled. The publicity campaign came first and "changed little". "Doubled" describes the glass collected, not the number of bins, and the parking lots are where the bins started, so that choice is reversed.`
    },
    {
      id: 'ci2-q4',
      type: 'quiz' as const,
      question: `Sea otters have the densest fur of any mammal but, unlike seals and whales, no layer of blubber. Because water pulls heat from a body far faster than air does, an otter must burn energy constantly just to stay warm, and it eats about a quarter of its body weight every day to do so. This appetite shapes the coast: where otters are present, the sea urchins they eat stay scarce, and the kelp forests that urchins would otherwise graze down can grow.

Based on the text, why do sea otters eat so much?`,
      options: [
        `They must build up a layer of blubber like that of seals and whales.`,
        `They must replace the heat that their bodies keep losing to water.`,
        `They must stop sea urchins from grazing down the forests of kelp.`,
        `They must make up for fur that is too thin to hold in body heat.`
      ],
      correctAnswer: 1,
      explanation: `The reason word is "Because": water pulls heat away, so an otter burns energy constantly and eats "to do so". Protecting the kelp is a result of the otters' appetite, not the reason for it. The text says otters have no blubber, not that they are building one, and their fur is the densest of any mammal, not thin.`
    }
  ]
}
