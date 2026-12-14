export const mcatCarbMetabPart2Data = {
  topicSlug: 'mcat-biochemistry-carbohydrate-metabolism-mcat',
  sections: [
    {
      id: 'cm2-intro',
      type: 'text' as const,
      content: `# Carbohydrate Metabolism

**Part 2 of 4 — Gluconeogenesis & Reciprocal Regulation**

### Why a Separate Pathway?

Gluconeogenesis builds glucose from noncarbohydrate precursors during fasting — mainly in the **liver** (kidney cortex helps in prolonged fasts). It is NOT glycolysis run backward: the three irreversible glycolytic steps are bypassed by **four dedicated enzymes**.

| Glycolytic step bypassed | Gluconeogenic enzyme(s) | Location / cofactor notes |
|--------------------------|-------------------------|---------------------------|
| Pyruvate kinase | 1. **Pyruvate carboxylase** (pyruvate → OAA) 2. **PEPCK** (OAA → PEP) | PC: mitochondrial, biotin + ATP, REQUIRES acetyl-CoA as activator; PEPCK: uses GTP, releases CO$_2$ |
| PFK-1 | **Fructose-1,6-bisphosphatase** | Cytosolic; the RATE-LIMITING step; inhibited by AMP and F2,6-BP |
| Hexokinase/glucokinase | **Glucose-6-phosphatase** | In the ER lumen of liver/kidney; muscle LACKS it (muscle glycogen cannot export glucose) |

Because OAA cannot cross the inner mitochondrial membrane, it leaves as **malate** (or aspartate) and is reconverted in the cytosol.`
    },
    {
      id: 'cm2-intro-2',
      type: 'text' as const,
      content: `### The Substrates

- **Lactate** (Cori cycle: RBC/muscle lactate → liver glucose → back out)
- **Alanine** (glucose-alanine cycle from muscle protein)
- **Glycerol** (from triglyceride breakdown; enters as DHAP; needs liver glycerol kinase)
- **Propionyl-CoA** from odd-chain fatty acids (converted to the TCA intermediate succinyl-CoA)

<!-- yield:low -->
- The route runs propionyl-CoA → methylmalonyl-CoA → succinyl-CoA; the last step is catalyzed by methylmalonyl-CoA mutase, which requires vitamin B12.
<!-- /yield -->

**NEVER acetyl-CoA:** PDH is irreversible, and the TCA cycle loses two carbons as CO$_2$ per acetyl group — even-chain fatty acids cannot yield net glucose.

### The Price Tag

2 pyruvate → 1 glucose costs **4 ATP + 2 GTP + 2 NADH** (6 high-energy phosphates). Compare: glycolysis earned only 2 ATP. Running both simultaneously would be a **futile cycle** burning 4 ATP per round — hence reciprocal regulation.

### Reciprocal Regulation: One Signal, Opposite Effects

| Signal | Glycolysis (liver) | Gluconeogenesis |
|--------|--------------------|-----------------|
| Insulin (fed) → F2,6-BP UP | PFK-1 activated | F1,6-BPase inhibited |
| Glucagon (fasting) → PKA, F2,6-BP DOWN | PFK-1 loses activator; pyruvate kinase phosphorylated OFF | F1,6-BPase disinhibited; PEPCK transcription UP |
| Acetyl-CoA high (fat oxidation) | PDH inhibited | Pyruvate carboxylase ACTIVATED |
| AMP high (energy poor) | PFK-1 activated | F1,6-BPase inhibited |

The acetyl-CoA logic is elegant: when the fasting liver burns fat, abundant acetyl-CoA simultaneously says "stop oxidizing pyruvate" (PDH off) and "start carboxylating it toward glucose" (PC on).

### Ethanol Footnote

Ethanol oxidation floods the liver with NADH, pushing pyruvate → lactate and OAA → malate — starving gluconeogenesis of substrates. This is why heavy drinking while fasting causes **hypoglycemia**.`
    },
    {
      id: 'cm2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Gluconeogenesis** 🎯`,
      exercise: {
        questions: [
          {
            question: `Which enzyme is found in liver but NOT in skeletal muscle, explaining why muscle glycogen cannot raise blood glucose directly?`,
            options: [`Glycogen phosphorylase`, `Glucose-6-phosphatase`, `Phosphoglucomutase`, `Hexokinase`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Muscle degrades glycogen to G6P but, lacking glucose-6-phosphatase, cannot dephosphorylate it for export; the G6P is consumed by muscle glycolysis. Liver (and kidney) G6Pase releases free glucose into blood.`
          },
          {
            question: `A high level of acetyl-CoA in a fasting hepatocyte simultaneously:`,
            options: [`Activates PDH and inhibits pyruvate carboxylase`, `Inhibits PDH and activates pyruvate carboxylase`, `Activates both PDH and pyruvate carboxylase`, `Inhibits both PDH and pyruvate carboxylase`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Acetyl-CoA (from fatty acid oxidation) signals that the liver has fuel: it inhibits PDH (sparing pyruvate from oxidation) and allosterically activates pyruvate carboxylase (committing pyruvate to gluconeogenesis) — a coordinated fork-in-the-road switch.`
          },
          {
            question: `A fasting patient presents with hypoglycemia after an alcohol binge. The most direct mechanism is that ethanol metabolism:`,
            options: [`Raises the NADH/NAD$^+$ ratio, depleting pyruvate and OAA`, `Raises the NADH/NAD$^+$ ratio, sparing pyruvate and OAA`, `Lowers the NADH/NAD$^+$ ratio, sparing pyruvate and OAA`, `Lowers the NADH/NAD$^+$ ratio, depleting pyruvate and OAA`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Alcohol dehydrogenase and aldehyde dehydrogenase both reduce NAD$^+$ to NADH, raising (not lowering) the cytosolic NADH/NAD$^+$ ratio, and that high NADH depletes rather than spares the gluconeogenic substrates. High NADH pushes the LDH and malate dehydrogenase equilibria away from pyruvate and OAA (toward lactate and malate) — the two key gluconeogenic entry points — so a fasting liver (glycogen already depleted) cannot make glucose.`
          }
        ]
      }
    },
    {
      id: 'cm2-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Gluconeogenic Reasoning

**Problem 1.** Muscle exports 2 lactate made anaerobically (2 ATP gained in muscle), and the liver reconverts them to 1 glucose.

- **(a)** What does the liver spend to remake the glucose?
- **(b)** What is the whole-body ATP balance for one full loop?
- **(c)** Why is the cycle still worthwhile?

**(a) Liver cost.** Gluconeogenesis from 2 lactate costs the liver 6 ATP-equivalents (4 ATP + 2 GTP).

**(b) Net balance.** Muscle gains 2 ATP and the liver spends the 6 from (a): net −4 ATP per loop for the body. Liver fat oxidation pays for the "missing" 4 ATP.

**(c) An energy transfer.** The cycle moves the energy cost from an O$_2$-starved, working muscle (or an RBC that can never oxidize) to the well-oxygenated liver, and it recycles carbon instead of losing it as lactate in urine. It is an energy TRANSFER, not an energy source.`
    },
    {
      id: 'cm2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Gluconeogenic Reasoning** 🎯`,
      exercise: {
        questions: [
          {
            question: `Even-numbered fatty acids cannot support NET glucose synthesis because:`,
            options: [`Fatty acids cannot enter mitochondria during fasting`, `Each turn loses two CO$_2$, so OAA shows no net gain`, `Fatty acid oxidation consumes more ATP than it yields`, `Acetyl-CoA allosterically inhibits pyruvate carboxylase`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Acetyl-CoA enters the TCA cycle by condensing with OAA, but one full turn releases 2 CO$_2$ — no NET gain of intermediates, so no net carbon flows to glucose. (The CO$_2$ carbons lost in a given turn are not literally the acetyl carbons just added; the point is net accounting: two carbons in, two out, OAA only regenerated.) (Odd-chain fats are the exception via propionyl-CoA → succinyl-CoA.) Acetyl-CoA actually ACTIVATES pyruvate carboxylase.`
          },
          {
            question: `The Cori cycle describes:`,
            options: [`Glucose oxidation to CO$_2$ in exercising muscle`, `Lactate recycled into glucose by the liver for the periphery`, `Muscle alanine converted to glucose by the liver`, `Adipose glycerol converted to glucose via hepatic DHAP`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Anaerobic tissues (muscle, RBCs) export lactate; the liver spends 6 ATP-equivalents to remake glucose and ships it back. The energy cost is transferred to the liver — the cycle shifts the metabolic burden, it does not create energy. The alanine route is the separate glucose-alanine cycle, and glycerol from adipose is a one-way gluconeogenic substrate, not a cycle.`
          }
        ]
      }
    },
    {
      id: 'cm2-worked-examples-2',
      type: 'text' as const,
      content: `**Problem 2.** A fasting patient's liver receives glycerol from adipose lipolysis, palmitate (C16), alanine from muscle, and propionate from gut bacteria.

- **(a)** Does glycerol contribute NET carbon to new glucose?
- **(b)** Does palmitate?
- **(c)** Does alanine?
- **(d)** Does propionate?

**(a) Glycerol.** Glycerol → glycerol-3-P → DHAP: YES, a direct gluconeogenic entry.

**(b) Palmitate.** Palmitate → 8 acetyl-CoA: NO net glucose (carbons lost as CO$_2$); it only provides ATP and the acetyl-CoA activation signal.

**(c) Alanine.** Alanine → pyruvate by transamination: YES.

**(d) Propionate.** Propionate → propionyl-CoA → succinyl-CoA, a TCA intermediate that becomes OAA: YES, the odd-carbon exception. Sort every precursor: one that becomes pyruvate, OAA, a TCA intermediate or DHAP is glucogenic; one that becomes only acetyl-CoA is not.

**Problem 3.** Hepatocytes engineered to express a PFK-1 variant insensitive to ATP and citrate inhibition are incubated in fasting conditions with glucagon.

- **(a)** Which two opposing reactions now run at once?
- **(b)** What is the net result of each round?
- **(c)** Compared with normal cells, what happens to ATP consumption, heat production and glucose output?

**(a) Both enzymes on.** Glucagon activates gluconeogenesis (F1,6-BPase working), but the mutant PFK-1 cannot be turned down and keeps rephosphorylating F6P → F1,6-BP.

**(b) A futile cycle.** Each round hydrolyzes ATP (PFK-1) and releases P$_i$ (F1,6-BPase) with **no net flux**: a futile (substrate) cycle.

**(c) Heat, not glucose.** ATP consumption and heat output rise; net glucose production falls. Whenever paired opposing enzymes are BOTH active, count the ATP burned per cycle and expect heat as the energy's fate (some organisms use this deliberately for thermogenesis).`
    },
    {
      id: 'cm2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Four bypass enzymes.** Pyruvate carboxylase (mito, biotin), PEPCK (GTP), F1,6-BPase, G6Pase (liver/kidney; muscle can't export glucose).
- **Glucogenic substrates.** Lactate (Cori cycle), alanine, glycerol and odd-chain propionyl-CoA can all become new glucose.
- **Price and reciprocity.** One glucose costs 6 high-energy bonds versus 2 earned, so reciprocal regulation blocks futile cycling.
- **The F2,6-BP toggle.** Insulin raises F2,6-BP (PFK-1 on, F1,6-BPase off); glucagon lowers it, reversing both.

**Common traps**

- **Glycolysis in reverse.** Gluconeogenesis is not glycolysis run backward; four dedicated enzymes bypass its irreversible steps.
- **Glucose from even-chain fat.** Acetyl-CoA loses two CO$_2$ per TCA turn, so even-chain fatty acids give no net glucose.
- **Acetyl-CoA as a brake.** Acetyl-CoA activates pyruvate carboxylase while inhibiting PDH, steering pyruvate toward glucose.
- **Overlooking ethanol's NADH.** Ethanol's NADH pushes pyruvate to lactate and OAA to malate, so fasting drinkers become hypoglycemic.

<!-- yield:low -->
- Low-yield extras: odd-chain propionyl-CoA reaches succinyl-CoA via methylmalonyl-CoA, using the vitamin B12-dependent methylmalonyl-CoA mutase
<!-- /yield -->`
    }
  ]
};
