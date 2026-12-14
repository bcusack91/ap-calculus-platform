export const actReadInferPart1Data = {
  topicSlug: 'act-reading-inferences-act',
  sections: [
    {
      id: 'rin1-prove',
      type: 'text' as const,
      content: `# Inferences

**Part 1 of 3 — The Supported Inference**

An **inference** is a conclusion the passage does not state but clearly supports, **one short step** from the text. The stems: "It can reasonably be inferred that…", "The passage most strongly suggests that…", "Which statement is best supported by the passage?"

### The prove-it test

1. Reread the part of the passage the question asks about.
2. For each choice, finish: **"I know this because the passage says ___."** The blank must hold actual words from the passage.
3. Expect to join **two clues**. A dusty trophy case plus a newest banner dated 1987 tells you the team has not won in years.

### Worked example

> For decades the ferry to Harrow Island ran twice a day, and the island's one grocery store stayed open until the last boat. After the bridge opened in 2019, the ferry was cut to weekends only. The grocery now closes at noon, and its owner says most islanders do their weekly shopping at the large stores on the mainland.

It can reasonably be inferred from the passage that the bridge:

- was paid for mostly by island residents.
- has cost the island grocery some of its business.
- has made the island more popular with tourists.
- will soon replace the ferry entirely.

### Proving the answer

**Clue 1:** after the bridge opened, the grocery cut its hours. **Clue 2:** islanders now shop on the mainland. Together they prove that the bridge **cost the grocery business**.

Who paid for the bridge? No words. Tourists? No words. Nothing says the weekend ferry will stop.

### The trap

A new bridge could well bring tourists. But **"could be true" is not the standard**. If you cannot point to the words that support a choice, cross it out.`,
    },
    {
      id: 'rin1-q1',
      type: 'quiz' as const,
      question: `The town of Brackley built its covered market in 1911, when nearly every household bought food daily because few had iceboxes. The market's forty stalls were full six mornings a week. By 1960 only nine stalls were rented, and the town council voted to open the hall just on Saturdays. A council member at the time remarked that her neighbors now "shopped once and were done until the next weekend."

It can reasonably be inferred from the passage that by 1960 many Brackley households:`,
      options: [
        `had stopped buying food from local farmers.`,
        `were able to keep food cold at home.`,
        `had moved away to larger towns nearby.`,
        `wanted the market hall to be torn down.`,
      ],
      correctAnswer: 1,
      explanation: `The passage says households shopped daily "because few had iceboxes," and that by 1960 neighbors "shopped once" for the whole week. Joining the two clues, the reason for daily shopping had gone: people could store food. Nothing says who sold the food or that people moved away, so those choices are plausible but unsupported. The council chose to keep the hall open on Saturdays, so wanting it torn down goes against the text.`,
    },
    {
      id: 'rin1-q2',
      type: 'quiz' as const,
      question: `Cave crickets in Tolland Cavern spend the day on the ceiling near the entrance and leave at dusk to feed in the forest. Ecologist Ravi Menon marked 200 crickets with paint and found that the marked insects returned to the same patches of ceiling each morning. Beneath those patches, the cave floor held far more beetles and spiders than the floor deeper in the cave, where no crickets roost and almost nothing grows.

The passage most strongly suggests that the beetles and spiders near the entrance:`,
      options: [
        `follow the crickets out to the forest at dusk.`,
        `are hunted by the crickets each morning.`,
        `cannot survive in any darker part of a cave.`,
        `live on something the crickets bring inside.`,
      ],
      correctAnswer: 3,
      explanation: `The crickets feed outside and come back to the same patches, and the floor life is thick only beneath those patches in a cave where "almost nothing grows." Together these clues support the idea that the crickets carry in something the floor animals use. The crickets feed in the forest, so hunting on the cave floor is contradicted, and nothing shows the beetles leaving the cave. "Cannot survive in any darker part" is too strong for a count that found fewer animals there, not none.`,
    },
    {
      id: 'rin1-least',
      type: 'text' as const,
      content: `### Match the strength of the evidence

The correct answer is the **most modest statement the passage fully supports**. Check each choice for its strongest word.

| Strong wording | Modest wording |
|---|---|
| all, every, none, never, only | many, some, few, often |
| causes, proves, guarantees | is linked to, suggests, may |

### Three kinds of wrong answer

- **Too strong:** right direction, but it claims more than the evidence gives.
- **Outside the text:** sensible, but no words in the passage support it.
- **Reversed:** the opposite of what the clues show.

### Worked example

> Biologist Ines Okafor counted frogs at 40 ponds over six summers. At the 12 ponds where nearby fields were left unmowed, frog numbers rose in five of the six years. At the mowed ponds, numbers stayed flat or fell. Okafor notes that the unmowed ponds were also, on average, farther from roads.

Which conclusion is best supported by the passage?

- Leaving fields unmowed causes frog populations to grow.
- Frogs generally did better at the ponds near unmowed fields.
- Salt washing off roads is the main threat to pond frogs.
- Mowing made no difference to how the frogs fared.

### Sorting the choices

"Generally did better" says what the counts show and no more.

"Causes" is **too strong**: Okafor herself names another possible reason, the distance from roads. Road salt is **outside the text**. "No difference" is **reversed**.

### The trap

When a study finds two things together, the supported answer says they were **linked**, not that one caused the other. And "five of six years" supports "generally", never "every year".`,
    },
    {
      id: 'rin1-q3',
      type: 'quiz' as const,
      question: `The city of Varden replaced the parking meters on Canal Street with a row of bike racks in 2022. A year later, a survey of the street's 31 shop owners found that 19 reported higher sales, 8 reported no change, and 4 reported lower sales. Several owners pointed out that a new tram stop had opened at the end of the street that same spring.

Which statement is best supported by the passage?`,
      options: [
        `A majority of the owners surveyed reported that sales had gone up.`,
        `The bike racks brought more customers into the Canal Street shops.`,
        `Every shop on Canal Street earned more once the meters were gone.`,
        `The new tram stop did more for sales than the bike racks did.`,
      ],
      correctAnswer: 0,
      explanation: `Nineteen of 31 owners is more than half, so "a majority reported higher sales" matches the numbers exactly. Crediting the bike racks is too strong because the tram stop opened in the same spring and could explain the change. "Every shop" is too strong as well: 12 owners reported no change or a drop. The passage never compares the tram stop with the racks, so that choice is unsupported.`,
    },
    {
      id: 'rin1-q4',
      type: 'quiz' as const,
      question: `The painter Odile Marchetti kept her early canvases stacked face-in against her studio wall and refused to lend them to exhibitions. In a letter to her sister she called them "exercises, not paintings." Yet she never destroyed one, and when a fire threatened the building in 1934 she carried all thirty of them out herself before saving anything else.

It can reasonably be inferred from the passage that Marchetti:`,
      options: [
        `considered her early canvases to be her finest work.`,
        `cared little about what became of her early canvases.`,
        `valued her early canvases more than her words implied.`,
        `planned to exhibit the early canvases after the fire.`,
      ],
      correctAnswer: 2,
      explanation: `She dismissed the canvases in words, but she kept every one and rescued them first in the fire, so she valued them more than "exercises" suggests. "Her finest work" is too strong: saving them shows they mattered, not that she ranked them above everything else. "Cared little" is reversed, since her actions show the opposite. Nothing in the passage mentions any plan to exhibit them, so that choice is outside the text.`,
    },
  ],
}
