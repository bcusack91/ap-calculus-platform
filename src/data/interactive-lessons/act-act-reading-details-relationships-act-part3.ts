export const actReadDetailsPart3Data = {
  topicSlug: 'act-reading-details-relationships-act',
  sections: [
    {
      id: 'rdr3-compare',
      type: 'text' as const,
      content: `# Details & Relationships

**Part 3 of 3 — Comparisons and Paraphrase**

Comparison questions ask how two people, ideas or events are alike or different: "According to the passage, one difference between X and Y is...".

### Signal words

- **Difference:** *unlike, whereas, while, by contrast, however, instead.*
- **Similarity:** *both, like, similarly, also, each.*

### The method

1. Note whether the stem wants a **similarity** or a **difference**.
2. Sort what the passage says into two columns, one for each.
3. Test each choice against the columns. A difference must give each side its **own** trait; a similarity must be true of **both**.

### Worked example

> Two brothers ran rival newspapers in Harlow in the 1880s. Edwin Pryce's Courier printed long reports of council meetings and sold mainly by subscription. Silas Pryce's Bugle, by contrast, ran short crime stories and sold on street corners for a penny. Both papers, however, refused to print advertisements for patent medicines, which the brothers considered a fraud.

According to the passage, the Courier and the Bugle were similar in that both:

- sold mainly by subscription.
- ran short stories about crime.
- turned away certain advertisements.
- were sold on street corners.

### Sorting into columns

| | Courier | Bugle |
|------|------|------|
| Content | long council reports | short crime stories |
| Sales | subscription | street corners |
| Medicine ads | refused | refused |

Only the last row matches on both sides: turning away certain advertisements. The word "Both" points to it.

> The trap: each wrong choice is true of **one** paper. On difference questions, watch for the **swap**: one side's trait given to the other.`
    },
    {
      id: 'rdr3-q1',
      type: 'quiz' as const,
      question: `The sisters Odile and Margit Brandt wove tapestries in the same studio for forty years, and visitors often assumed their work would look alike. It did not. Odile planned every piece on graph paper and would unravel a week's weaving to fix a single misplaced thread. Margit never drew a plan; she chose each color as she went and treated mistakes as part of the design. Odile finished perhaps two tapestries a year, while Margit finished a dozen.

According to the passage, one difference between the sisters is that:`,
      options: [
        `Odile treated mistakes as design, while Margit unraveled them.`,
        `Odile worked from a plan, while Margit chose colors as she wove.`,
        `Odile wove in the studio, while Margit preferred to work alone.`,
        `Odile finished a dozen pieces a year, while Margit finished two.`
      ],
      correctAnswer: 1,
      explanation: `Odile "planned every piece on graph paper", while Margit "never drew a plan" and chose colors as she went. Two choices are swaps: it was Margit who accepted mistakes and Margit who finished a dozen a year. The passage says the sisters shared one studio, so the choice about working alone is contradicted.`
    },
    {
      id: 'rdr3-q2',
      type: 'quiz' as const,
      question: `Bats and dolphins live in very different worlds, yet both find food by echolocation: each sends out bursts of sound and listens for the echoes that bounce off prey. A bat makes its calls in its throat and sends them out through its mouth or nose. A dolphin makes clicks by forcing air through passages below its blowhole, and a fatty organ in its forehead focuses the clicks into a beam. Because sound travels more than four times faster in water than in air, a dolphin can detect prey at far greater distances than a bat can.

According to the passage, bats and dolphins are alike in that both:`,
      options: [
        `focus sound with an organ in the forehead.`,
        `produce their calls inside the throat.`,
        `locate their prey by listening for echoes.`,
        `detect prey at about the same distances.`
      ],
      correctAnswer: 2,
      explanation: `The first sentence states the similarity with the word "both": each animal sends out sound and listens for echoes from prey. The forehead organ belongs only to the dolphin and the throat only to the bat, so each of those is true of one animal. The last sentence says a dolphin detects prey at far greater distances, which contradicts the remaining choice.`
    },
    {
      id: 'rdr3-paraphrase',
      type: 'text' as const,
      content: `### Paraphrase matching

The right answer rarely copies the passage. It says the same thing in **different words**, while wrong answers often reuse the passage's exact words in a new arrangement. Pick the choice that **means** the same, not the one that looks the same.

### The method

1. Find the sentence the stem points to.
2. Say it in your own plain words.
3. Check a choice piece by piece: **who**, **did what**, **how much**. Every piece must match.

### Worked example

> For most of her career, the potter Amara Osei sold almost nothing. Galleries found her unglazed, lopsided bowls too plain, and she supported herself by teaching night classes. Only after a museum curator saw the bowls in a student's kitchen, and bought six, did collectors begin to pay attention.

The passage states that Osei:

- sold her plain bowls to galleries for most of her career.
- lived for years on teaching income, not pottery sales.
- was taught to make bowls by a museum curator.
- always refused to let collectors buy her work.

### Matching piece by piece

**In plain words:** her bowls did not sell, so teaching paid her bills.

| Choice | Verdict |
|------|------|
| Sold bowls to galleries | **Contradicted.** Galleries found them too plain. |
| Lived on teaching income | **Correct.** "Supported herself by teaching", reworded. |
| Taught by a curator | **Right words, wrong meaning.** The curator bought bowls. |
| Always refused collectors | **Extreme and unstated.** |

> The trap: familiar words feel safe. The curator choice is built from the passage's own words yet says something the passage never says. Watch small words too: "some" turned into "all" no longer matches.`
    },
    {
      id: 'rdr3-q3',
      type: 'quiz' as const,
      question: `When the city of Marrow Bay replaced its paper bus schedules with a phone app, officials expected ridership to climb. Instead, it fell slightly in the first year. Surveys showed why: riders over sixty-five, who made up a quarter of all passengers, were far less likely to own a smartphone, and many said they no longer knew when the buses came. The city brought back printed schedules at the busiest stops, and ridership recovered within months.

The passage indicates that after the switch to the app, many older riders:`,
      options: [
        `could not tell when a bus would arrive.`,
        `made up a quarter of smartphone owners.`,
        `stopped riding because fares had gone up.`,
        `asked for more buses at the busiest stops.`
      ],
      correctAnswer: 0,
      explanation: `"No longer knew when the buses came" is restated as could not tell when a bus would arrive. The quarter figure describes older riders' share of all passengers, so that choice is right words with the wrong meaning, and "busiest stops" is where printed schedules returned, not where anyone asked for more buses. Fares are never mentioned.`
    },
    {
      id: 'rdr3-q4',
      type: 'quiz' as const,
      question: `My father spoke of the orchard the way other men spoke of debts. Every spring it demanded pruning, every summer spraying, every fall a crew of pickers he could barely pay. Yet when a developer offered him twice what the land was worth, he folded the letter into his shirt pocket and never answered it. I asked him once why he kept the place. He looked at the rows for a while and said, "Somebody planted these for me before I could thank them."

According to the passage, when the developer made an offer, the narrator's father:`,
      options: [
        `sold the land for twice its value.`,
        `wrote back to ask for more money.`,
        `hired a crew to pick the fruit.`,
        `kept the letter but did not reply.`
      ],
      correctAnswer: 3,
      explanation: `He "folded the letter into his shirt pocket and never answered it", which is kept the letter but did not reply in other words. Selling is contradicted, since the narrator later asks why he kept the place, and "twice" in that choice is borrowed from the offer itself. Writing back contradicts "never answered", and the crew of pickers belongs to the yearly work, not to the offer.`
    },
    {
      id: 'rdr3-wrap',
      type: 'text' as const,
      content: `### Review: the moves to remember

- **Details:** find the sentence, then match it. Never answer from memory.
- **EXCEPT and NOT:** mark each choice T or F; the lone F is the answer.
- **Sequence:** number the events in the order they happened, not the order told.
- **Cause:** keep the direction straight and take the link just before the event.
- **Comparison:** sort into two columns; watch for swaps.
- **Paraphrase:** match the meaning, not the words.`
    }
  ]
}
