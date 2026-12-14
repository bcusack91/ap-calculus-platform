export const mcatEnzKineticsPart4Data = {
  topicSlug: 'mcat-biochemistry-enzymes-kinetics-mcat',
  sections: [
    {
      id: 'ek4-intro',
      type: 'text' as const,
      content: `# Enzymes & Kinetics

**Part 4 of 4 — Regulation, Allostery & MCAT Integration**

### Allosteric Enzymes Break Michaelis-Menten

Allosteric enzymes are typically multi-subunit proteins whose velocity curve is **sigmoidal**, not hyperbolic. Substrate binding at one site raises the affinity of the others (**positive cooperativity**), switching the enzyme between a low-affinity **T state** and high-affinity **R state**.

- **Homotropic** effector: the substrate itself (cooperativity).
- **Heterotropic** effectors: other molecules binding regulatory sites. Activators shift toward R; inhibitors shift toward T.
- Because the curve is sigmoidal, we speak of $K_{0.5}$ rather than $K_m$; small changes in substrate near $K_{0.5}$ produce large rate changes — allosteric enzymes are metabolic **switches**, not dimmers.

**Hemoglobin logic transfers directly:** the oxygen saturation curve is sigmoidal for the same reason, and 2,3-BPG, H$^+$, and CO$_2$ act as heterotropic T-state stabilizers (right shift).`
    },
    {
      id: 'ek4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Regulation & Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `An enzyme shows a sigmoidal plot of $v_0$ versus $[S]$. This most strongly suggests that the enzyme:`,
            options: [`Obeys simple Michaelis-Menten kinetics`, `Binds substrate cooperatively`, `Is competitively inhibited by its product`, `Has a very low $K_m$ for substrate`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Sigmoidal kinetics indicate cooperativity: substrate binding to one subunit increases the others' affinity (T to R shift). That points to an enzyme with multiple subunits and cooperative substrate binding. Michaelis-Menten enzymes give hyperbolic curves regardless of their $K_m$, and competitive product inhibition raises the apparent $K_m$ without turning the hyperbola into a sigmoid.`
          },
          {
            question: `In a biosynthetic pathway, the end product inhibits the first committed enzyme. Kinetic analysis shows the inhibitor binds a site distinct from the active site and shifts the enzyme toward its T state. This regulation is best described as:`,
            options: [`Homotropic allosteric activation`, `Heterotropic allosteric inhibition`, `Homotropic allosteric inhibition`, `Heterotropic allosteric activation`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `A molecule other than the substrate (heterotropic effector) binding a regulatory site and stabilizing the low-affinity T state is allosteric feedback inhibition. It is heterotropic, not homotropic, because the end product is not the enzyme's own substrate. It is inhibition, not activation, because shifting the enzyme toward the low-affinity T state lowers its activity; an activator would shift it toward the R state.`
          }
        ]
      }
    },
    {
      id: 'ek4-intro-2',
      type: 'text' as const,
      content: `### Covalent Modification & Zymogens

| Mechanism | Example | Key point |
|-----------|---------|-----------|
| Phosphorylation (kinases) / dephosphorylation (phosphatases) | Glycogen phosphorylase ON when phosphorylated; glycogen synthase OFF when phosphorylated | Fast, reversible, amplifiable via cascades |
| Zymogen (proenzyme) cleavage | Trypsinogen to trypsin; chymotrypsinogen; pepsinogen; caspases; clotting factors | IRREVERSIBLE activation; protects the producing cell |
| Control proteins | Calmodulin (Ca$^{2+}$ sensor) activating CaM kinases | Couples signals to enzyme activity |

### Feedback Inhibition

In a pathway $A \\rightarrow B \\rightarrow C \\rightarrow D$, the end product D typically allosterically inhibits the **first committed step** ($A \\rightarrow B$). This prevents wasted flux and intermediate buildup. Classic example: ATP and citrate inhibit phosphofructokinase-1, while AMP activates it — glycolysis throttles to energy demand.

### Environmental Effects on Rate

- **Temperature:** rate rises (~doubles per 10 degrees C) until heat denatures the enzyme; activity then collapses. Human enzymes peak near 37 degrees C.
- **pH:** each enzyme has an optimum reflecting the protonation states its mechanism needs — pepsin ~2 (stomach), trypsin ~8 (intestine). Off-optimum pH first alters charge states, then denatures.

<!-- yield:low -->
- A further example: alkaline phosphatase works best near pH 9.
<!-- /yield -->

### Reading Kinetics Experiments (Passage Skills)

1. Identify what was varied (substrate? inhibitor? enzyme? mutation?) and what was measured ($v_0$? product at fixed time?).
2. Compare $K_m$-like and $V_{max}$-like behavior before assigning inhibitor type or mutation location.
3. Sigmoidal curve, Hill coefficient > 1, or "cooperative" language = allosteric, multi-subunit thinking.
4. Watch for assays run at a single substrate concentration — changes there can reflect either affinity or turnover; you cannot tell without a full curve.`
    },
    {
      id: 'ek4-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — MCAT-Style Integration

**Problem 1.** In *E. coli*, ATCase (aspartate transcarbamoylase) catalyzes the committed step of pyrimidine synthesis. Adding CTP shifts its sigmoidal curve right (higher $K_{0.5}$); adding ATP shifts it left.

- **(a)** What does a right shift versus a left shift of the curve mean?
- **(b)** Why would the cell want CTP to inhibit the enzyme?
- **(c)** Why would ATP activate it, and where do CTP and ATP bind?

**(a) Reading the shifts.** A right shift (higher $K_{0.5}$) is inhibition: more substrate is needed, and the T state is favored. A left shift is activation: the R state is favored.

**(b) CTP.** CTP is the pathway's END PRODUCT: high CTP means pyrimidines are plentiful, so CTP feedback-inhibits by stabilizing the T state. That is feedback economy.

**(c) ATP and the sites.** ATP is a purine: high ATP signals abundant energy and a need to balance purine and pyrimidine pools, so ATP activates via the R state. Both bind heterotropically at regulatory subunits; neither touches the catalytic site.`
    },
    {
      id: 'ek4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: MCAT-Style Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `Pancreatic proteases are synthesized as zymogens primarily to:`,
            options: [`Increase their catalytic efficiency after secretion`, `Keep them from digesting the pancreas itself`, `Allow allosteric regulation by ATP`, `Enable reversible switching between active and inactive forms`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Zymogens are inactive precursors, so the proteases stay inactive until they reach the intestine and cannot digest the pancreas itself on the way. They are activated by proteolytic cleavage only at their site of action (e.g., trypsinogen activated by intestinal enteropeptidase). This protects the producing tissue — premature activation causes pancreatitis. Cleavage is irreversible, not a reversible switch.`
          },
          {
            question: `Glycogen phosphorylase is activated when a kinase phosphorylates it; glycogen synthase is inactivated by phosphorylation. A hormone that triggers this kinase cascade would cause the cell to:`,
            options: [`Build glycogen and stop breaking it down`, `Break down glycogen and stop synthesizing it`, `Do both simultaneously at higher rates`, `Stop both glycogen synthesis and breakdown`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `One phosphorylation signal flips the two opposing enzymes in opposite directions — reciprocal regulation. Phosphorylase ON plus synthase OFF means net glycogenolysis (the glucagon/epinephrine response), avoiding a futile cycle. Storing glycogen is the dephosphorylated (insulin) pattern, and neither running both pathways nor shutting both down fits one enzyme switched on and the other switched off.`
          },
          {
            question: `A student measures an intestinal enzyme's activity at pH 2 and finds almost none, though the enzyme is highly active at pH 8. The most likely explanation is that at pH 2:`,
            options: [`The substrate is insoluble`, `Its catalytic residues are wrongly protonated`, `Its peptide bonds are hydrolyzed by the acid`, `Its disulfide bonds are reduced by the acid`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Each enzyme's mechanism requires specific ionization states (e.g., a deprotonated active-site base). Far from the pH optimum, those states are lost, and extreme pH also disrupts ionic interactions maintaining the fold, so the protein may begin to denature. That is denaturation, not hydrolysis: breaking peptide bonds with acid takes concentrated acid and prolonged heating, and protons do not reduce disulfide bonds. An intestinal enzyme like trypsin is optimized for ~pH 8, not stomach acid.`
          }
        ]
      }
    },
    {
      id: 'ek4-worked-examples-2',
      type: 'text' as const,
      content: `**Problem 2.** Mutant enzyme M has normal $k_{cat}$ but 10-fold higher $K_m$ than wild type. Drug D halves wild-type $V_{max}$ without changing $K_m$. A patient homozygous for M is treated with D.

- **(a)** What does mutation M change?
- **(b)** What kind of inhibitor is drug D?
- **(c)** What are the combined $K_m$ and $V_{max}$ relative to untreated wild type?

**(a) Mutation M.** $K_m$ is 10-fold up (weaker substrate binding); $V_{max}$ is normal.

**(b) Drug D.** Noncompetitive: $V_{max}$ halved, $K_m$ untouched. It acts at an allosteric site, independent of the substrate pocket.

**(c) Combined.** $K_m$ ~10-fold above wild type (from M) AND $V_{max}$ ~half (from D). The effects stack because they act on different parts of the enzyme; treat them as independent unless the passage says the sites interact. Binding-site changes move $K_m$; allosteric (noncompetitive) effects move $V_{max}$.

**Problem 3.** One hormone-bound receptor activates 10 molecules of kinase A; each kinase A activates 10 of kinase B; each kinase B activates 10 phosphorylase molecules, each making 100 product molecules per second.

- **(a)** How many active phosphorylase molecules does one receptor produce?
- **(b)** How many product molecules per second result from ONE receptor?
- **(c)** Why does signaling use kinase cascades rather than direct enzyme activation?

**(a) Active enzymes.** Kinase A: $10$; kinase B: $10 \\times 10 = 100$; phosphorylase: $100 \\times 10 = 1000$ active enzymes.

**(b) Product.** With 1000 active phosphorylases from (a): $1000 \\times 100 = 10^{5}$ molecules per second.

**(c) The purpose.** Amplification. Cascade math is pure multiplication of the per-step factors, and the exam wants you to recognize amplification as the PURPOSE of multi-step cascades.`
    },
    {
      id: 'ek4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **Sigmoidal means cooperative.** A sigmoidal curve marks a multi-subunit allosteric enzyme with T/R states and a $K_{0.5}$, like hemoglobin.
- **Heterotropic effectors.** Activators favor R, inhibitors favor T; end products feedback-inhibit the first committed step.
- **Two kinds of switch.** Phosphorylation is a fast, reversible switch; zymogen cleavage is an irreversible activation.
- **Temperature and pH optima.** Rate rises with heat until the enzyme denatures; off the pH optimum, ionization states change, then the fold is lost.

**Common traps**

- **Single-concentration data.** One substrate level cannot separate affinity from turnover; judge inhibitor type or mutation effect from a full curve.
- **Phosphorylation always activates.** One kinase cascade turns phosphorylase ON and glycogen synthase OFF: net glycogen breakdown.
- **Zymogens as reversible switches.** Zymogen cleavage is irreversible; it keeps proteases inactive until they reach their site of action.
- **Homotropic vs. heterotropic.** A homotropic effector is the substrate itself; an end product binding a regulatory site is heterotropic.

<!-- yield:low -->
- Low-yield extras: alkaline phosphatase's pH optimum (~9)
<!-- /yield -->`
    }
  ]
};
