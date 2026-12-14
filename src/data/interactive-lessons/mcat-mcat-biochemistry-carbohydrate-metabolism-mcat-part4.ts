export const mcatCarbMetabPart4Data = {
  topicSlug: 'mcat-biochemistry-carbohydrate-metabolism-mcat',
  sections: [
    {
      id: 'cm4-intro',
      type: 'text' as const,
      content: `# Carbohydrate Metabolism

**Part 4 of 4 — Hormonal Integration & MCAT-Style Experiments**

### The Insulin/Glucagon Axis in One Table

| Feature | Insulin (fed) | Glucagon (fasting) |
|---------|---------------|--------------------|
| Source | Beta cells | Alpha cells |
| Receptor type | Receptor tyrosine kinase | GPCR (G$_s$ → cAMP → PKA) |
| Main targets | Liver, muscle, adipose | LIVER (muscle lacks glucagon receptors) |
| Glycolysis (liver) | ON (F2,6-BP up; glucokinase induced) | OFF |
| Gluconeogenesis | OFF | ON (PEPCK/G6Pase induced) |
| Glycogen | Synthesis (PP1 dephosphorylates) | Breakdown (PKA phosphorylates) |
| GLUT4 (muscle, adipose) | Translocated to membrane | — |

**Epinephrine** mirrors glucagon (also G$_s$/cAMP in liver and muscle) during stress/exercise — and muscle DOES have epinephrine receptors.`
    },
    {
      id: 'cm4-intro-2',
      type: 'text' as const,
      content: `### Glucose Transporters the MCAT Names

| Transporter | Tissue | Property |
|-------------|--------|----------|
| GLUT1 | RBC, brain, most cells | Basal uptake; low $K_m$ (always saturated) |
| GLUT2 | Liver, pancreatic beta cells, kidney | HIGH $K_m$ — flux tracks blood glucose; part of the beta-cell glucose sensor |
| GLUT3 | Neurons | Low $K_m$ — brain priority |
| GLUT4 | Muscle, adipose | **Insulin-dependent** vesicle translocation; exercise also recruits it |
| SGLT1/2 | Intestine, kidney | SECONDARY active transport (Na$^+$-coupled), moves glucose against its gradient |

### Beta-Cell Glucose Sensing (A Favorite Passage)

Glucose enters via GLUT2 → glucokinase (high $K_m$, no product inhibition — the true "glucostat") → glycolysis + oxidation raise ATP/ADP → **ATP-sensitive K$^+$ channels CLOSE** → membrane depolarizes → voltage-gated Ca$^{2+}$ channels open → insulin granule exocytosis. **Sulfonylurea** drugs (used in type 2 diabetes) close the K$_{ATP}$ channel directly → depolarization → Ca$^{2+}$ entry → insulin release, even without a glucose signal.

### Timeline of a Fast

| Time | Blood glucose source |
|------|----------------------|
| 0-4 h | Dietary glucose |
| 4-24 h | Liver **glycogenolysis** (dominant early) |
| 16 h-2 days | **Gluconeogenesis** rising as glycogen empties (~24 h) |
| Days-weeks | Gluconeogenesis + ketones (brain adapts, sparing muscle protein) |

### Diabetes in Biochemical Terms

- **Type 1:** no insulin → unrestrained lipolysis and glucagon action → hyperglycemia + **diabetic ketoacidosis** possible.
- **Type 2:** insulin resistance → GLUT4 translocation impaired, hepatic gluconeogenesis inadequately suppressed → hyperglycemia; ketosis rare (some insulin remains).
- Chronic hyperglycemia drives **nonenzymatic glycation** (HbA1c as the 3-month average).

<!-- yield:low -->
- In lens and nerve cells, aldose reductase converts excess glucose to sorbitol, which accumulates and contributes to cataracts and neuropathy.
<!-- /yield -->

### Passage-Reading Drill

When a carbohydrate passage shows a knockout, drug, or hormone clamp, ask: (1) Which of the three regulated steps (or transporters) does it touch? (2) What happens to F2,6-BP? (3) Which tissue is being discussed — liver rules blood glucose; muscle keeps its glucose; brain and RBC are entitled consumers.`
    },
    {
      id: 'cm4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Hormonal Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `During intense exercise, skeletal muscle increases glucose uptake even in the absence of insulin because:`,
            options: [`Muscle expresses glucagon receptors that recruit GLUT4`, `Contraction itself triggers GLUT4 translocation`, `Muscle switches to high-$K_m$ GLUT2 during exercise`, `SGLT1 is induced in muscle by rising intracellular lactate`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Contraction (via AMPK and Ca$^{2+}$ signaling) recruits GLUT4 vesicles independently of insulin — the basis for exercise as therapy in type 2 diabetes. Muscle has no glucagon receptors, and GLUT2/SGLT are not muscle transporters.`
          },
          {
            question: `Twenty hours into a fast, the majority of hepatic glucose output shifts from glycogenolysis to gluconeogenesis because:`,
            options: [`Glucagon secretion falls as the fast lengthens`, `Liver glycogen stores are nearly exhausted`, `Muscle glycogen takes over blood glucose maintenance`, `The brain stops using glucose and switches to ketones`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Liver glycogen (~100 g) supports blood glucose for about 12-24 hours. As it empties, gluconeogenesis from lactate, alanine, and glycerol ramps up. Muscle glycogen cannot export glucose (no G6Pase), and the brain still requires substantial glucose early in fasting; its shift toward ketones takes days, not hours.`
          },
          {
            question: `HbA1c reflects average blood glucose over ~3 months because glycation of hemoglobin is:`,
            options: [`Catalyzed by a glucose-activated kinase`, `Nonenzymatic and persists for the RBC's lifespan`, `Reversed within days by RBC phosphatases`, `Dependent on insulin-stimulated GLUT4 uptake`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Glucose condenses nonenzymatically with hemoglobin amino groups; the modification is essentially irreversible for the cell's life. Since RBCs live ~120 days, the glycated fraction integrates glycemia over that window — no enzyme, no regulation, pure chemistry and time.`
          }
        ]
      }
    },
    {
      id: 'cm4-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Integration Passages

**Problem 1.** A family carries a heterozygous glucokinase mutation that raises its $K_m$ for glucose twofold.

- **(a)** What does the beta cell now need to produce its usual ATP signal?
- **(b)** How are insulin secretion and fasting blood glucose affected?
- **(c)** What happens in the liver, and why is the phenotype mild?
- **(d)** How would a $V_{max}$ loss differ from this $K_m$ shift?

**(a) Higher glucose.** The beta cell's "glucostat" now needs HIGHER glucose to generate the same glycolytic ATP signal.

**(b) Raised set point.** Insulin secretion still occurs but at a raised set point: mild, stable fasting hyperglycemia (e.g., ~6-8 mM instead of ~5).

**(c) Liver and severity.** Liver glucokinase is also less active, modestly reducing postprandial glucose uptake. The phenotype is mild because the whole curve shifts rather than collapsing.

**(d) $K_m$ versus $V_{max}$.** A $K_m$ shift in a SENSOR enzyme moves the set point; a $V_{max}$ loss would cap the response. Distinguish those two outcomes whenever a passage mutates glucokinase.`
    },
    {
      id: 'cm4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Integration Passages** 🎯`,
      exercise: {
        questions: [
          {
            question: `Pancreatic beta cells use GLUT2 and glucokinase — both with high $K_m$ values — rather than GLUT1 and hexokinase, because high-$K_m$ components:`,
            options: [`Maximize glucose uptake at all concentrations`, `Let glucose metabolism track blood glucose levels`, `Saturate at fasting glucose to hold insulin steady`, `Are insulin-independent, unlike GLUT1 and hexokinase`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Low-$K_m$ systems saturate at fasting glucose and cannot distinguish 5 mM from 10 mM. High-$K_m$ GLUT2/glucokinase keep flux — and therefore ATP production and insulin secretion — proportional to blood glucose. The sensor must not saturate.`
          },
          {
            question: `A patient with untreated type 1 diabetes has high blood glucose, yet adipose and muscle cells behave as if starved. The single best explanation is:`,
            options: [`GLUT4 stays intracellular without insulin`, `Glucose is toxic to these tissues`, `Glucagon blocks all glucose transporters`, `Insulin is needed to open GLUT1 channels`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `GLUT4 translocation requires insulin signaling. Without it, muscle and fat starve amid plenty ("starvation in the midst of abundance"), triggering lipolysis, ketogenesis, and muscle proteolysis while the liver adds MORE glucose via unopposed glucagon.`
          }
        ]
      }
    },
    {
      id: 'cm4-worked-examples-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- In clinical terms, heterozygous glucokinase loss is MODY2 (a monogenic form of diabetes).
<!-- /yield -->

**Problem 2.** A type 1 diabetic misses insulin doses and presents with glucose of 450 mg/dL, deep rapid breathing, and fruity breath.

- **(a)** Why is the blood glucose so high?
- **(b)** Where do the ketone bodies come from?
- **(c)** Why is the breathing deep and rapid, and why is the breath fruity?
- **(d)** Why do type 2 patients rarely develop this state?

**(a) Hyperglycemia.** No insulin + high glucagon: the liver runs gluconeogenesis and glycogenolysis at full tilt while peripheral uptake fails, so hyperglycemia is severe (osmotic diuresis, dehydration).

**(b) Ketogenesis.** Unrestrained adipose lipolysis floods the liver with fatty acids; beta-oxidation acetyl-CoA exceeds TCA capacity (OAA drawn off for gluconeogenesis), so acetoacetate and beta-hydroxybutyrate accumulate.

**(c) Acidosis and acetone.** Ketoacids consume bicarbonate → metabolic acidosis → compensatory hyperventilation (Kussmaul breathing); acetone, from spontaneous acetoacetate decarboxylation, gives the fruity breath.

**(d) Type 2 contrast.** Absent insulin means maximal gluconeogenesis AND ketogenesis at once. Type 2 patients usually retain enough insulin to suppress ketogenesis.

**Problem 3.** In an insulin clamp study, insulin is infused while glucose is infused at whatever rate keeps blood glucose constant. Subject A requires a high glucose infusion rate; subject B requires very little.

- **(a)** What does the glucose infusion rate measure?
- **(b)** Which subject is insulin resistant, and which tissues explain the difference?
- **(c)** Why must blood glucose be held constant?

**(a) The readout.** The glucose infusion rate measures how much glucose the body DISPOSES of under insulin: high rate = insulin-sensitive.

**(b) Subject B.** With the low rate, subject B is insulin resistant: muscle/adipose GLUT4-mediated uptake responds poorly, and the liver keeps releasing glucose despite insulin.

**(c) Isolating insulin.** Holding glucose constant removes the confound of hyperglycemia driving uptake by mass action, so the infusion rate IS the readout of insulin action. Map "less glucose needed" to "less insulin effect."`
    },
    {
      id: 'cm4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **Insulin versus glucagon.** Insulin (RTK) is anabolic and moves GLUT4; glucagon (GPCR, cAMP) is catabolic and acts on liver.
- **Transporter map.** GLUT1 basal, GLUT2 high-$K_m$ sensor, GLUT3 neurons, GLUT4 insulin/exercise, SGLT secondary active.
- **Beta-cell sensing.** Glucose metabolism raises ATP/ADP: K$_{ATP}$ closes, the cell depolarizes, Ca$^{2+}$ enters, insulin is released.
- **Fasting timeline.** Liver glycogen carries about 24 h; gluconeogenesis then dominates, and ketones later spare muscle protein.

**Common traps**

- **Glucagon acting on muscle.** Muscle lacks glucagon receptors; epinephrine drives muscle glycogen breakdown in stress.
- **A low-$K_m$ sensor.** Low-$K_m$ systems saturate at fasting glucose; high-$K_m$ GLUT2 and glucokinase let flux track it.
- **Exercise needing insulin.** Contraction recruits GLUT4 by itself, so working muscle takes up glucose without insulin.
- **Ketoacidosis in type 2.** DKA is a type 1 risk; type 2 patients usually keep enough insulin to suppress ketogenesis.

<!-- yield:low -->
- Low-yield extras: aldose reductase makes sorbitol in lens and nerves (cataracts, neuropathy); the glucokinase set-point mutation is called MODY2
<!-- /yield -->`
    }
  ]
};
