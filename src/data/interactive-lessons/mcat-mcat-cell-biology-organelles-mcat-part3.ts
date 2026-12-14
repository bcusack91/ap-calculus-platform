export const mcatCellOrganellesPart3Data = {
  topicSlug: 'mcat-cell-biology-organelles-mcat',
  sections: [
    {
      id: 'org3-intro',
      type: 'text' as const,
      content: `# Organelles for the MCAT

**Part 3 of 4 — Mitochondria, Lysosomes & Peroxisomes in Depth**

### Mitochondria — Architecture Maps to Function

| Compartment | Contents / jobs |
|-------------|------------------|
| Outer membrane | Porins — freely permeable to molecules < ~5 kDa |
| Intermembrane space | Cytochrome c (apoptosis trigger when released); high H$^+$ during respiration |
| Inner membrane | Electron transport chain, ATP synthase; folded into **cristae** (surface area); impermeable — everything crosses by transporter |
| Matrix | TCA cycle, beta-oxidation, mtDNA, mitochondrial ribosomes |

- The inner membrane's impermeability IS the point: the ETC pumps H$^+$ out of the matrix, and the only easy way back is **ATP synthase** — chemiosmosis
- Key inner-membrane transporters: ADP/ATP translocase, pyruvate carrier, carnitine shuttle (fatty acids), and the shuttles (malate-aspartate, glycerol-3-phosphate) that move cytosolic NADH equivalents in
- Tissues scale mitochondria to demand: cardiac muscle, brown fat (uncoupling protein UCP1 makes heat by short-circuiting the gradient), proximal tubule`
    },
    {
      id: 'org3-intro-2',
      type: 'text' as const,
      content: `### The Endosymbiotic Theory — Evidence List

1. **Own circular DNA**, no histones — like a bacterial chromosome
2. **Own ribosomes**, bacterial-type (70S-like) and sensitive to some antibacterial antibiotics — a source of drug side effects
3. **Double membrane** — the inner membrane's lipids resemble bacterial membranes (cardiolipin)
4. **Divide by fission**, independent of the cell cycle
5. Sequence phylogeny places mtDNA among alpha-proteobacteria

<!-- yield:low -->
- The antibiotics with mitochondrial side effects include aminoglycosides and linezolid; the outer-membrane porin is **VDAC**.
<!-- /yield -->

**Genetics consequences**: mtDNA is **maternally inherited** (sperm mitochondria are eliminated); each cell carries many genome copies → **heteroplasmy** (mixtures of mutant and normal mtDNA), and disease severity tracks the mutant fraction and the tissue's energy demand (nerve, muscle first). Most mitochondrial proteins are **nuclear-encoded** and imported (Part 2), so "mitochondrial disease" can be Mendelian too.

<!-- yield:low -->
- Named mtDNA diseases: **MELAS** (mitochondrial encephalomyopathy, lactic acidosis, stroke-like episodes) and **LHON** (Leber hereditary optic neuropathy).
<!-- /yield -->

### Lysosomes — Degradation Central

Substrates arrive by three routes: **endocytosis** (extracellular material), **phagocytosis** (particles; the phagosome fuses with lysosomes), and **autophagy** (a double membrane engulfs worn organelles → autophagosome → fuses with lysosome). Starvation strongly induces autophagy (recycling amino acids; mTOR inhibition is the trigger).

### Storage Diseases — Lose the Hydrolase, Keep the Substrate

| Disease | Deficient enzyme | Accumulates |
|---------|------------------|-------------|
| Tay-Sachs | Hexosaminidase A | GM2 ganglioside (neurons → neurodegeneration) |
| Gaucher | Glucocerebrosidase | Glucocerebroside (macrophages → hepatosplenomegaly) |
| Pompe | Acid alpha-glucosidase | Glycogen **in lysosomes** (a glycogen storage disease that is really lysosomal) |
| I-cell | M6P phosphotransferase (a *trafficking* defect) | Everything — all hydrolases missing |

### Peroxisomes — The Other Oxidizers

- **Very-long-chain fatty acids (VLCFA, >22C)** and branched-chain lipids are oxidized here FIRST, then handed to mitochondria; peroxisomal beta-oxidation transfers electrons to O$_2$ making **H$_2$O$_2$** (no ATP directly)
- **Catalase** disposes of H$_2$O$_2$; peroxisomes also synthesize **plasmalogens** (myelin lipids) and contribute to bile acid synthesis
- **Zellweger syndrome**: defective peroxisome assembly (empty "ghosts") → VLCFA accumulate, plasmalogens missing → severe neurologic disease; **adrenoleukodystrophy**: defective VLCFA transporter into peroxisomes

<!-- yield:low -->
- The classic branched-chain substrate is **phytanic acid** (from dietary chlorophyll), which peroxisomes shorten by alpha-oxidation before beta-oxidation can proceed.
<!-- /yield -->`
    },
    {
      id: 'org3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Organelle Pathophysiology** 🎯`,
      exercise: {
        questions: [
          {
            question: `A toxin makes the inner mitochondrial membrane freely permeable to protons. Electron transport continues, but the immediate consequence is:`,
            options: [`The gradient collapses, ATP synthesis stops, heat is made`, `Electron flow through the chain stops almost at once`, `The ATP yield per glucose rises above normal levels`, `The TCA cycle is relocated into the cytosol`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Uncoupling separates the two halves of chemiosmosis: the ETC keeps pumping (indeed runs faster, since back-pressure is gone), but protons leak back without turning ATP synthase, dissipating the gradient as heat. This is the mechanism of dinitrophenol toxicity and, in controlled physiologic form, of brown fat's UCP1. Distinguish uncouplers (O$_2$ use continues) from ETC inhibitors like cyanide (O$_2$ use stops).`
          },
          {
            question: `A child of an affected mother has a mitochondrial DNA disease; the child's affected sibling has much milder symptoms. The severity difference is best explained by:`,
            options: [`Differences in diet and exercise after birth`, `Paternal mtDNA rescuing one of the siblings`, `Heteroplasmy: differing mutant mtDNA loads`, `X-linked dominant inheritance of a nuclear gene`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `Each oocyte carries thousands of mtDNA copies, and the mutant fraction segregates randomly into eggs (the mitochondrial bottleneck). Offspring therefore inherit different mutant loads, and phenotype appears once the load in a high-demand tissue crosses its threshold. Paternal mitochondria are degraded after fertilization, so father-to-child transmission of mtDNA disease argues against a mitochondrial locus entirely. An X-linked nuclear gene cannot explain a disease of mitochondrial DNA.`
          },
          {
            question: `Pompe disease features glycogen accumulation inside lysosomes, even though the cytosolic enzymes of glycogenolysis are fully functional. Lysosomal glycogen persists because:`,
            options: [`Cytosolic glycogenolysis makes lysosomal glycogen as waste`, `Cytosolic phosphorylase cannot reach lysosomal glycogen`, `The acidic lysosomal pH drives glycogen synthesis`, `The disease also inactivates cytosolic phosphorylase`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Compartmentalization cuts both ways: membranes that protect the cytosol from hydrolases also bar cytosolic enzymes from lysosomal contents. Glycogen delivered by autophagy can be degraded only by acid alpha-glucosidase; without it, the substrate is trapped regardless of how healthy the cytosolic pathway is. Any "enzyme X is normal, yet substrate accumulates" stem should trigger a where-is-the-substrate compartment check.`
          }
        ]
      }
    },
    {
      id: 'org3-deep',
      type: 'text' as const,
      content: `### Mitochondria as the Apoptosis Switchboard

The organelle that powers life also licenses death (integrates with the cell-cycle lesson):

- **Cytochrome c** normally shuttles electrons between complexes III and IV
- Intrinsic apoptotic signals let BAX/BAK permeabilize the **outer** membrane → cytochrome c enters the cytosol → apoptosome → caspase-9
- Severe injury (Ca$^{2+}$ overload, ROS) can instead swell and rupture mitochondria → necrosis rather than apoptosis
- One protein, two jobs, two compartments: location determines function — an MCAT-favorite principle

<!-- yield:low -->
- The injury-driven opening of a large inner-membrane pore is called the **mitochondrial permeability transition**.
<!-- /yield -->

### Reactive Oxygen Species — Made and Managed

| Step | Molecule/enzyme |
|------|------------------|
| Electron leak at ETC complexes I/III | Superoxide (O$_2^-$) |
| Superoxide dismutase (SOD) | O$_2^-$ → H$_2$O$_2$ |
| Catalase (peroxisome) / glutathione peroxidase (needs NADPH via PPP) | H$_2$O$_2$ → H$_2$O |

> Connect across topics: the pentose phosphate pathway's NADPH maintains reduced glutathione — why G6PD deficiency causes oxidative hemolysis, and why rapidly respiring tissues need robust antioxidant systems.

### Organelle Cooperation Case Study — Fatty Acid Handling

1. Dietary VLCFA enter the **peroxisome** through a dedicated transporter, shortened by peroxisomal beta-oxidation (electrons → H$_2$O$_2$ → catalase)
2. Medium-length products transfer to the **mitochondrion** via the carnitine shuttle for standard beta-oxidation → acetyl-CoA → TCA
3. Excess acetyl-CoA in liver → ketone bodies (mitochondrial matrix) or → cytosolic fatty acid synthesis (citrate shuttle out)
4. New phospholipids are assembled on the **smooth ER**, distributed by vesicles and lipid-transfer proteins

A single metabolic thread crossing four organelles — passages that name an accumulating intermediate are asking which hand-off broke.

<!-- yield:low -->
- The peroxisomal VLCFA transporter is **ABCD1**, the gene mutated in X-linked adrenoleukodystrophy.
<!-- /yield -->`
    },
    {
      id: 'org3-worked',
      type: 'text' as const,
      content: `### Worked Example — Which Fatty-Acid Hand-off Broke?

**Problem 1.** A boy with severe neurologic disease has very-long-chain fatty acids (VLCFA) accumulating. His peroxisomes look normal, their beta-oxidation enzymes are catalytically normal, and his mitochondrial carnitine shuttle works.

- **(a)** Where should VLCFA be oxidized first, and what does that step produce?
- **(b)** Which hand-off has broken?
- **(c)** Is this an enzyme, a delivery or a compartment defect, and how would Zellweger syndrome differ?
- **(d)** Why can't his healthy mitochondria clear the VLCFA instead?

**(a) Peroxisome first.** VLCFA are oxidized in the peroxisome first. Peroxisomal beta-oxidation passes electrons to O$_2$, making H$_2$O$_2$ (disposed of by catalase) and no ATP directly, and shortened, medium-length acyl chains that are handed to mitochondria.

**(b) Entry into the peroxisome.** The organelle is present and its enzymes work, so the failure is the dedicated transporter that carries VLCFA into the peroxisome — adrenoleukodystrophy.

**(c) Delivery broken.** Normal enzymes fail because the substrate never reaches them: a delivery defect. Zellweger is a compartment defect: peroxisome assembly fails (empty "ghosts"), so plasmalogens are missing too.

**(d) Order of the hand-off.** Mitochondria take only the medium-length products that peroxisomal beta-oxidation hands them through the carnitine shuttle. With VLCFA never shortened, the healthy mitochondrial steps downstream have nothing to work on.`
    },
    {
      id: 'org3-quiz2',
      type: 'multiple-choice' as const,
      content: `**Mitochondrial Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `Cytochrome c performs electron transport in healthy cells but triggers caspase activation during apoptosis. The switch between these roles is accomplished by:`,
            options: [`Phosphorylation converts it into an active protease`, `Oxygen binding at high concentrations switches it`, `A distinct apoptotic isoform is transcribed`, `Its location changes, moving it into the cytosol`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `The protein is unchanged; its address changes. Sequestered in the intermembrane space it can only ferry electrons; released through BAX/BAK pores it encounters Apaf-1 and nucleates the apoptosome. Compartmentalization-as-regulation — the same chemistry with different neighbors — is among the most transferable concepts organelle passages test.`
          },
          {
            question: `In X-linked adrenoleukodystrophy, VLCFA accumulate although all peroxisomal beta-oxidation enzymes are catalytically normal. The defect is in a transporter that imports VLCFA into peroxisomes. This situation is most analogous to:`,
            options: [`I-cell disease, where enzyme and cargo never meet up`, `Tay-Sachs disease, where the hydrolase is absent`, `Cyanide poisoning, where an enzyme is inhibited`, `Zellweger syndrome, where peroxisomes are absent`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Both ALD and I-cell disease are logistics failures, not catalytic ones: functional enzymes are useless if substrate (ALD) or the enzymes themselves (I-cell) cannot reach the compartment where the reaction must occur. Tay-Sachs is a true enzyme deficiency, and Zellweger removes the whole organelle. Classifying diseases as enzyme-broken vs. delivery-broken vs. compartment-missing organizes a surprising number of MCAT answers.`
          }
        ]
      }
    },
    {
      id: 'org3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **A proton-tight inner membrane.** The ETC pumps H$^+$ out of the matrix; ATP synthase is the only easy way back — chemiosmosis.
- **Bacterial-like mitochondria.** Circular DNA, 70S-like ribosomes, double membrane, fission; mtDNA is maternal and heteroplasmic.
- **Lose the hydrolase, keep the substrate.** Tay-Sachs stores GM2, Gaucher glucocerebroside, Pompe glycogen inside lysosomes.
- **Location is function.** Cytochrome c carries electrons in the intermembrane space; released into the cytosol, it triggers apoptosis.

**Common traps**

- **Uncouplers stopping O$_2$ use.** Uncouplers leak the gradient as heat while electron transport and O$_2$ use continue.
- **Expecting cytosolic rescue.** Normal cytosolic enzymes cannot reach substrate sealed inside a lysosome (Pompe).
- **Calling every disease an enzyme defect.** I-cell disease and adrenoleukodystrophy are delivery failures; Zellweger is a missing compartment.
- **Peroxisomes making ATP.** Peroxisomal beta-oxidation sends electrons to O$_2$, making H$_2$O$_2$, not ATP; mitochondria finish the job.

<!-- yield:low -->
- Low-yield extras: VDAC is the outer-membrane porin; aminoglycosides and linezolid hit mitochondrial ribosomes; MELAS and LHON are named mtDNA diseases; phytanic acid is the classic branched-chain peroxisomal substrate (alpha-oxidation); the mitochondrial permeability transition drives necrosis; ABCD1 is the VLCFA transporter mutated in ALD
<!-- /yield -->`
    }
  ]
};
