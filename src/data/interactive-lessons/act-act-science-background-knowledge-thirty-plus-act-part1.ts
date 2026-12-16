export const lessonData = {
  topicSlug: 'act-science-background-knowledge-thirty-plus-act',
  sections: [
    {
      id: 'sbkt1-chains',
      type: 'text' as const,
      content: `# Science Background Knowledge: 30+

**Part 1 of 3 — Life Science: Hidden Steps and Hidden Genes**

Reminder: DNA → mRNA (transcription) → protein (translation at ribosomes). Dominant shows in AA and Aa, recessive only in aa.

### Locating a block in the chain

Hard items give the levels of DNA, mRNA and protein after a treatment and ask which step failed. Walk the chain from left to right and stop at the **first** value that is low. The block is the step that makes that quantity. Everything after a block drops too, so a low protein level alone does not prove that translation failed.

**Worked example.** After treatment X, cells had DNA at 100%, mRNA at 15% and new protein at 12% of normal. *Which step does X block?*

The first low value is mRNA, so X blocks **transcription**. Protein is low only because there is little mRNA to translate. The trap is to pick translation because protein has the smallest number.

### Hidden carriers

A parent that shows the dominant trait can still carry the recessive allele. One recessive offspring reveals it:
- Two dominant-looking parents with an aa offspring are **both Aa**, and each later offspring has a **1/4** chance of aa.
- A dominant-looking parent crossed with an aa parent, with any aa offspring, is **Aa**, and the cross gives **1/2** aa.

Each birth is a separate event: earlier offspring never change the odds for the next one.

**Worked example.** Smooth seeds (S) are dominant to wrinkled (s). Two smooth plants produce a wrinkled seed. *What fraction of their later seeds are expected to be wrinkled?*

The wrinkled seed is ss, so both parents are Ss. Ss × Ss gives ss one-fourth of the time: **1/4**. The traps are 0 (assuming smooth parents cannot give wrinkled seeds) and 1/2 (treating one parent as ss).`,
    },
    {
      id: 'sbkt1-q1',
      type: 'quiz' as const,
      question: `Two drugs were tested on cultured liver cells. Each quantity is given as a percentage of its value in untreated cells.

| Quantity | Drug P | Drug Q |
|---|---|---|
| DNA per cell | 100 | 100 |
| mRNA per cell | 98 | 6 |
| New protein made per hour | 4 | 5 |

Which statement is best supported by the results?`,
      options: [
        `P blocks transcription, and Q blocks translation`,
        `Both drugs block translation, the step that builds protein`,
        `P blocks translation, and Q blocks both of the steps`,
        `P blocks translation, and Q blocks transcription`,
      ],
      correctAnswer: 3,
      explanation: `With Drug P, DNA and mRNA are normal and only protein is low, so P blocks translation; with Drug Q, the first low value is mRNA, so Q blocks transcription, and its low protein simply follows. "Both block translation" judges each drug by its protein level alone. "Q blocks both steps" reads every low value as a separate block, and "P blocks transcription, and Q blocks translation" swaps the two drugs.`,
    },
    {
      id: 'sbkt1-q2',
      type: 'quiz' as const,
      question: `In a species of flowering plant, the allele for red petals (R) is dominant to the allele for white petals (r). A red-flowered plant was crossed with a white-flowered plant. The first seed from the cross grew into a white-flowered plant.

If 40 more seeds from the same cross are planted, about how many are expected to grow into red-flowered plants?`,
      options: [`40`, `30`, `20`, `10`],
      correctAnswer: 2,
      explanation: `A white offspring is rr, so the red parent must have given it an r and is Rr; the cross Rr × rr gives red flowers half the time, so about 20 of 40. The answer 40 assumes the red parent is RR, which the white seedling rules out. 30 uses the three-fourths of an Rr × Rr cross, and 10 is the one-fourth chance of rr from that same wrong cross.`,
    },
    {
      id: 'sbkt1-balance',
      type: 'text' as const,
      content: `### Net gas change: two processes at once

A green plant in light carries out photosynthesis and respiration **at the same time**. A measured change in oxygen or carbon dioxide is the **net** of the two.
- In the dark, the change shows respiration alone.
- A net change of **zero** means the two rates are **equal**. Neither process has stopped.
- If no row shows zero, the balance point lies **between** the last row on one side and the first row on the other. Estimate it from how close each value is to zero.

**Worked example.** A water plant's oxygen change (mg/h) was −4 in the dark, 0 at 50 units of light and +6 at 200 units. *What is happening at 50 units?*

Photosynthesis makes oxygen exactly as fast as respiration uses it. The trap answer "no photosynthesis or respiration" reads the zero as nothing happening. A second trap: "respiration only" belongs to the dark row.

### Osmosis: find the balance point

Water crosses a membrane toward the side with **more dissolved solute**. Tissue in a weaker solution than its cells gains water and mass. In a stronger solution it loses water and mass. The solution with **zero** mass change matches the cells' own solute concentration.

**Worked example.** Beet cubes changed mass by +5% in 0.1 mol/L sugar, 0% in 0.25 mol/L and −6% in 0.4 mol/L. *What is the solute concentration inside the beet cells?*

At 0.25 mol/L no water moved in either direction, so the inside is about **0.25 mol/L**. The traps: picking the largest gain (0.1), as if gaining water meant a match, or reading the direction backwards and picking the largest loss.`,
    },
    {
      id: 'sbkt1-q3',
      type: 'quiz' as const,
      question: `A pond plant was sealed in a clear container of water, and the change in dissolved oxygen was measured at five light intensities.

| Light intensity (units) | 0 | 100 | 200 | 300 | 400 |
|---|---|---|---|---|---|
| Oxygen change (mg/h) | −6 | −2 | +2 | +5 | +7 |

At about which light intensity were the plant's rates of photosynthesis and respiration equal?`,
      options: [`100 units`, `150 units`, `200 units`, `400 units`],
      correctAnswer: 1,
      explanation: `The rates are equal where the net oxygen change is zero, and the change goes from −2 at 100 units to +2 at 200 units, so it crosses zero at about 150 units. 100 units still shows a net loss and 200 units a net gain, so each picks a row instead of the crossing. 400 units is where photosynthesis is fastest, which is not the same as balanced.`,
    },
    {
      id: 'sbkt1-q4',
      type: 'quiz' as const,
      question: `Identical cylinders cut from one carrot were soaked for three hours in sugar solutions and weighed before and after. Water crosses the cell membranes, but sugar does not.

| Sugar concentration (mol/L) | 0.0 | 0.1 | 0.2 | 0.3 | 0.5 |
|---|---|---|---|---|---|
| Change in mass (%) | +9 | +4 | −2 | −6 | −11 |

The concentration of dissolved solutes inside the carrot cells is most likely between:`,
      options: [`0.0 and 0.1 mol/L`, `0.1 and 0.2 mol/L`, `0.2 and 0.3 mol/L`, `0.3 and 0.5 mol/L`],
      correctAnswer: 1,
      explanation: `The cells gained water at 0.1 mol/L and lost water at 0.2 mol/L, so the zero point, where inside and outside match, lies between 0.1 and 0.2 mol/L. 0.0 to 0.1 is where the gains are largest, which is far from a match. 0.2 to 0.3 treats the first loss as the balance point, and 0.3 to 0.5 picks the largest losses.`,
    },
  ],
}
