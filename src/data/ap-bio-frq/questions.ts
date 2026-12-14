/**
 * AP Biology FRQ Practice Questions
 * Based on College Board AP Biology FRQ format:
 * - 2 long FRQs (9 pts each, ~25 min each)
 * - 4 short FRQs (4 pts each, ~10 min each)
 * - Total: 34 points in 90 minutes
 * Topics span all 8 units
 *
 * Bank: 6 long + 10 short = 16 questions, two per unit (Units 1-8).
 * New questions (bio-long-3 onward, bio-short-5 onward) number units as
 * the course and exam description does: Unit 5 = Heredity,
 * Unit 6 = Gene Expression and Regulation.
 */

export interface FRQRubricItem {
  points: number
  description: string
  keywords: string[]
}

export interface FRQPart {
  label: string
  prompt: string
  maxPoints: number
  rubric: FRQRubricItem[]
  sampleAnswer: string
}

export interface BioFRQ {
  id: string
  type: 'long' | 'short'
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
  dataTableHtml?: string
}

// ─── Long FRQs (8-10 points each, ~25 minutes) ────────────────────

const longFRQs: BioFRQ[] = [
  {
    id: 'bio-long-1',
    type: 'long',
    unit: 3,
    title: 'Cellular Energetics: Photosynthesis & Respiration',
    prompt: `A researcher is studying the relationship between photosynthesis and cellular respiration in spinach leaf disks. When leaf disks are placed in a sodium bicarbonate solution and exposed to light, they float as oxygen gas accumulates in the intercellular spaces. In the dark, the disks sink.

The researcher measured the number of floating leaf disks over time under three conditions:

| Time (min) | Condition A: Bright light | Condition B: Dim light | Condition C: Dark |
|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 |
| 5 | 3 | 1 | 0 |
| 10 | 7 | 3 | 0 |
| 15 | 10 | 5 | 0 |
| 20 | 10 | 7 | 0 |`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Explain why the leaf disks float in the light but not in the dark. Include the relevant metabolic processes and the specific gas involved.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Identifies photosynthesis as the source of oxygen production in light', keywords: ['photosynthesis', 'light reactions', 'photolysis', 'water splitting'] },
          { points: 1, description: 'Explains that $O_{2}$ gas accumulates in intercellular spaces, making disks buoyant', keywords: ['oxygen', 'O2', 'gas', 'buoyant', 'intercellular', 'float'] },
          { points: 1, description: 'Explains that in the dark, only cellular respiration occurs, consuming $O_{2}$ and producing $CO_{2}$ (which dissolves), so disks remain dense', keywords: ['respiration', 'dark', 'consume', 'CO2', 'dissolve', 'no photosynthesis'] },
        ],
        sampleAnswer: 'In the light, photosynthesis occurs in the chloroplasts. The light reactions split water molecules, producing $O_{2}$ as a byproduct. This $O_{2}$ gas accumulates in the intercellular spaces of the leaf disks, reducing their density and causing them to float.\n\nIn the dark, photosynthesis cannot occur (no light energy to drive photosystem II). Only cellular respiration takes place, consuming $O_{2}$ and producing $CO_{2}$, which dissolves readily in the bicarbonate solution. Without net $O_{2}$ production, the disks remain dense and sink.',
      },
      {
        label: '(b)',
        prompt: 'Explain the difference in the rate of floating between Condition A (bright light) and Condition B (dim light). Use the concept of the light-dependent reactions in your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Explains that higher light intensity excites more electrons in the photosystems, increasing the rate of the light-dependent reactions (more ATP and NADPH)', keywords: ['light intensity', 'light-dependent', 'photon', 'photosystem', 'atp', 'nadph'] },
          { points: 1, description: 'Connects increased ATP/NADPH to faster Calvin cycle and greater net $O_{2}$ output', keywords: ['Calvin cycle', 'carbon fixation', 'oxygen', 'net', 'faster'] },
        ],
        sampleAnswer: 'In Condition A (bright light), more photons are available to excite electrons in Photosystem II and Photosystem I. This drives a faster rate of electron transport, producing more ATP (via chemiosmosis) and NADPH.\n\nWith more ATP and NADPH available, the Calvin cycle fixes $CO_{2}$ faster. The higher rate of light reactions also means more water is split, producing $O_{2}$ more rapidly. The net rate of photosynthesis exceeds the rate of cellular respiration by a greater margin in bright light than in dim light, so disks float sooner.',
      },
      {
        label: '(c)',
        prompt: 'The researcher adds DCMU, an herbicide that blocks electron flow from Photosystem II, to a new set of leaf disks under bright light. Predict and justify whether the disks will float or sink.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Predicts that the disks will NOT float (will sink)', keywords: ['sink', 'not float', 'will not', 'no floating'] },
          { points: 1, description: 'Justifies by explaining that blocking PSII stops water splitting and thus $O_{2}$ production', keywords: ['PSII', 'photosystem II', 'electron', 'block', 'water splitting', 'no oxygen', 'no O2'] },
        ],
        sampleAnswer: 'The disks will sink. DCMU blocks electron flow from Photosystem II. Without electron transport from PSII, water molecules are no longer split (photolysis is halted), so no $O_{2}$ is produced. Without $O_{2}$ accumulation in the intercellular spaces, the disks cannot become buoyant. Additionally, cellular respiration will continue to consume any remaining $O_{2}$, ensuring the disks stay dense and sink.',
      },
      {
        label: '(d)',
        prompt: 'Design a controlled experiment to determine the compensation point (the light intensity at which the rate of photosynthesis equals the rate of cellular respiration) for the spinach leaf disks. Include your independent variable, dependent variable, and at least two controlled variables.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly identifies the independent variable as light intensity and the dependent variable as net $O_{2}$ production (or floating rate)', keywords: ['independent', 'light intensity', 'dependent', 'floating', 'oxygen', 'rate'] },
          { points: 1, description: 'Identifies at least two controlled variables (e.g., temperature, $CO_{2}$ concentration, leaf disk size, number of disks) and describes how to find the compensation point', keywords: ['controlled', 'constant', 'temperature', 'CO2', 'compensation', 'equal'] },
        ],
        sampleAnswer: 'Set up multiple groups of leaf disks (same species, same size, same number per group) in sodium bicarbonate solution at constant temperature. Expose each group to a different light intensity (e.g., 0, 50, 100, 200, 400, 800 lux). Measure the time for 50% of disks to float in each group.\n\nIndependent variable: Light intensity. Dependent variable: Time for 50% of disks to float (a proxy for net $O_{2}$ production rate). Controlled variables: Temperature, $NaHCO_{3}$ concentration, disk diameter, number of disks per replicate.\n\nThe compensation point is the light intensity at which no disks float (net gas exchange is zero — photosynthesis rate equals respiration rate).',
      },
    ],
  },
  {
    id: 'bio-long-2',
    type: 'long',
    unit: 6,
    title: 'Gene Expression & Regulation: The Lac Operon',
    prompt: `In *E. coli*, the lac operon encodes enzymes needed to metabolize lactose. The operon is regulated by a repressor protein encoded by the *lacI* gene and by the catabolite activator protein (CAP) in response to glucose levels.

A researcher creates four bacterial strains with different mutations and grows them in media containing various carbon sources. The table shows whether β-galactosidase (the product of *lacZ*) is produced:

| Strain | Mutation | Glucose only | Lactose only | Glucose + Lactose |
|:---:|:---|:---:|:---:|:---:|
| Wild type | None | – | + | – |
| Strain 1 | *lacI* (constitutive repressor) | – | – | – |
| Strain 2 | Operator constitutive ($O^c$) | + | + | + |
| Strain 3 | *lacZ* deletion | – | – | – |`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Explain why the wild-type strain produces β-galactosidase in lactose-only medium but not in glucose-only medium. Include the roles of the repressor and CAP.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Explains that lactose (allolactose) binds the repressor, causing it to release from the operator, allowing transcription', keywords: ['allolactose', 'repressor', 'operator', 'release', 'inactivate', 'inducer'] },
          { points: 1, description: 'Explains that without glucose, cAMP levels are high, allowing CAP-cAMP to bind the promoter and enhance transcription', keywords: ['cAMP', 'CAP', 'glucose', 'promoter', 'enhance', 'activate'] },
          { points: 1, description: 'Explains that glucose represses the operon (catabolite repression) — when glucose is present, cAMP is low, CAP does not bind', keywords: ['catabolite repression', 'glucose present', 'low cAMP', 'preferred', 'no CAP'] },
        ],
        sampleAnswer: 'In lactose-only medium:\n1. Allolactose (an isomer of lactose) binds to the lac repressor, causing a conformational change that releases the repressor from the operator.\n2. Without glucose, adenylyl cyclase is active, so cAMP levels are high. CAP-cAMP complex binds upstream of the promoter, enhancing RNA polymerase binding and increasing transcription of lacZ.\n\nIn glucose-only medium:\n1. No lactose means no allolactose, so the repressor remains bound to the operator, physically blocking RNA polymerase.\n2. Even if the repressor were removed, glucose keeps cAMP low, so CAP cannot activate transcription. This is catabolite repression — E. coli preferentially uses glucose.',
      },
      {
        label: '(b)',
        prompt: 'Explain the results observed for Strain 1 (*lacI* constitutive repressor mutation) across all three media conditions.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Explains that a constitutive (super) repressor cannot bind allolactose and therefore cannot be removed from the operator', keywords: ['constitutive', 'super repressor', 'cannot bind', 'allolactose', 'always bound'] },
          { points: 1, description: 'Concludes that the operon is permanently repressed regardless of carbon source', keywords: ['permanently', 'always repressed', 'never transcribed', 'no expression', 'all conditions'] },
        ],
        sampleAnswer: 'Strain 1 has a constitutive repressor (sometimes called a "super repressor"). This mutant repressor protein cannot bind allolactose, so it cannot undergo the conformational change needed to release from the operator. The repressor remains permanently bound to the operator in all three conditions, blocking RNA polymerase from transcribing lacZ. Therefore, β-galactosidase is never produced, regardless of whether lactose or glucose is present.',
      },
      {
        label: '(c)',
        prompt: 'Explain why Strain 2 ($O^c$ mutation) produces β-galactosidase even in glucose-only medium. How does this differ from wild-type regulation?',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Explains that the Oc mutation changes the operator so the repressor cannot bind to it, so transcription occurs constitutively (the operator is always open)', keywords: ['operator', 'cannot bind', 'repressor cannot', 'constitutive', 'always'] },
          { points: 1, description: 'Explains that this differs from wild type because wild-type expression requires inducer (lactose) and absence of glucose', keywords: ['wild type', 'requires', 'inducer', 'lactose', 'glucose'] },
        ],
        sampleAnswer: 'The $O^c$ mutation alters the operator DNA sequence so that the repressor protein can no longer bind to it. Without repressor binding, RNA polymerase can always access the promoter and transcribe the structural genes.\n\nThis means the operon is constitutively expressed — β-galactosidase is produced regardless of whether lactose is present. Even in glucose-only medium, transcription proceeds because the operator is permanently "open."\n\nThis differs from wild-type regulation, where expression requires: (1) lactose to inactivate the repressor AND (2) absence of glucose to allow CAP activation. The Oc mutation bypasses the repressor-mediated control entirely.',
      },
      {
        label: '(d)',
        prompt: 'Predict the phenotype of a strain with both the $O^c$ mutation AND a *lacI* deletion. Would this strain produce β-galactosidase? Justify your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly predicts constitutive expression (β-galactosidase will be produced)', keywords: ['yes', 'produced', 'constitutive', 'will produce'] },
          { points: 1, description: 'Justifies that with Oc the repressor cannot bind anyway, and lacI deletion just removes the repressor entirely — both mutations independently ensure the operon stays on', keywords: ['Oc', 'repressor cannot bind', 'lacI deletion', 'no repressor', 'both', 'same effect'] },
        ],
        sampleAnswer: 'Yes, this strain would constitutively produce β-galactosidase. With the *lacI* deletion, no repressor protein is produced at all, so there is nothing to bind the operator. Additionally, the $O^c$ mutation means even if a repressor were present, it could not bind. Either mutation alone is sufficient to make the operon constitutive. Together, they ensure constant expression regardless of carbon source. The only limitation would be reduced expression in glucose-containing media if CAP activation is still required for maximum transcription.',
      },
    ],
  },
  {
    id: 'bio-long-3',
    type: 'long',
    unit: 2,
    title: 'Cell Structure & Function: Osmosis in Potato Tissue (with Graphing)',
    prompt: `Students investigated osmosis in potato tissue. They cut 30 potato cores of the same size, recorded the mass of each core, and placed 5 cores into each of six open beakers that held sucrose solutions of different concentrations. All beakers were kept at 27°C (300 K). After 24 hours, the students blotted each core dry, recorded its mass again, and calculated the percent change in mass. The table shows the mean percent change in mass for each solution.

| Sucrose concentration (M) | Mean percent change in mass (%) | ±2 SEM (%) |
|:---:|:---:|:---:|
| 0.0 | +18 | 2 |
| 0.2 | +6 | 2 |
| 0.4 | -6 | 2 |
| 0.6 | -16 | 3 |
| 0.8 | -22 | 2 |
| 1.0 | -24 | 2 |

Solute potential can be calculated with $\\psi_{s} = -iCRT$, where $i$ is the ionization constant (1.0 for sucrose), $C$ is the molar concentration, $R = 0.0831$ liter·bar/(mol·K), and $T$ is the temperature in kelvin. Water potential is $\\psi = \\psi_{p} + \\psi_{s}$. The pressure potential of a solution in an open beaker is 0 bar.`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the direction of the net movement of water for the cores placed in the 0.0 M solution (distilled water), using the term water potential. Then explain why the potato cells in distilled water do not burst even though they gain water.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Describes net movement of water into the potato cells, from the region of higher water potential (distilled water) to the region of lower water potential (the cells)', keywords: ['into the cells', 'higher water potential', 'lower water potential', 'osmosis', 'gain water'] },
          { points: 1, description: 'Explains that the rigid cell wall resists expansion, so pressure potential (turgor pressure) rises inside the cell until net water uptake stops', keywords: ['cell wall', 'turgor', 'pressure potential', 'rigid', 'resists'] },
        ],
        sampleAnswer: 'Water moves by osmosis from the distilled water into the potato cells. Distilled water has a water potential of 0 bar, which is higher than the water potential of the cells because the cells contain dissolved solutes. Water moves from higher water potential to lower water potential, so the cores gain mass.\n\nThe cells do not burst because each plant cell is surrounded by a rigid cell wall. As water enters, the cell membrane pushes against the wall and turgor pressure builds. This positive pressure potential raises the water potential of the cell until it equals that of the surrounding water, and net water uptake stops.',
      },
      {
        label: '(b)',
        prompt: 'Construct an appropriately labeled graph of the data in the table. Include the error bars (±2 SEM).',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Axes are correctly oriented and labeled with units: sucrose concentration (M) on the x-axis and mean percent change in mass (%) on the y-axis', keywords: ['x-axis', 'sucrose concentration', 'M', 'y-axis', 'percent change in mass'] },
          { points: 1, description: 'Both axes have a consistent (evenly spaced) scale, the y-axis includes positive and negative values, and all six means are plotted correctly as points (a line connecting the points is acceptable)', keywords: ['scale', 'evenly spaced', 'negative values', 'plotted', 'six points'] },
          { points: 1, description: 'Error bars of the correct size are drawn above and below each mean (±2 for every point except ±3 at 0.6 M)', keywords: ['error bars', '2 SEM', 'above and below', 'plus or minus'] },
        ],
        sampleAnswer: 'The graph has sucrose concentration (M) on the x-axis, scaled evenly from 0.0 to 1.0 in steps of 0.2. The y-axis is mean percent change in mass (%), scaled evenly from about -30 to +20 so that both positive and negative values fit, with a horizontal line at 0.\n\nPoints are plotted at (0.0, +18), (0.2, +6), (0.4, -6), (0.6, -16), (0.8, -22) and (1.0, -24) and may be joined by a line. Each point has an error bar that extends 2 percentage points above and below the mean, except the point at 0.6 M, whose bar extends 3 percentage points above and below. The curve falls steeply at low concentrations, crosses the zero line between 0.2 M and 0.4 M, and flattens at high concentrations.',
      },
      {
        label: '(c)',
        prompt: 'Use the data to determine the sucrose concentration at which the potato cores would show no net change in mass. Then calculate the solute potential of that sucrose solution at 27°C. Show your work and round your answer to two decimal places.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Determines a concentration of about 0.3 M (accept 0.28 M to 0.34 M), where the data cross 0 percent change between 0.2 M and 0.4 M', keywords: ['0.3', '0.30', 'crosses zero', 'no net change', 'isotonic'] },
          { points: 1, description: 'Correctly calculates the solute potential: -(1.0)(0.30)(0.0831)(300) = -7.48 bar (the value must be negative and must be consistent with the concentration the student determined, for example -8.23 bar for 0.33 M)', keywords: ['-7.48', '-7.5', 'bar', 'iCRT', '0.0831', '300'] },
        ],
        sampleAnswer: 'The mean change is +6% at 0.2 M and -6% at 0.4 M, so the line crosses 0% halfway between them, at 0.3 M. At this concentration the solution and the potato tissue have equal water potentials.\n\n$\\psi_{s} = -iCRT = -(1.0)(0.30)(0.0831)(300) = -7.48$ bar\n\nBecause the beaker is open, the pressure potential of the solution is 0, so the water potential of the solution, and therefore of the potato tissue, is about -7.48 bar.',
      },
      {
        label: '(d)',
        prompt: 'A second potato was stored in the cold for several weeks. During cold storage, enzymes in the potato cells broke down much of the stored starch into soluble sugars. The students repeat the experiment with cores from this potato. Predict how the sucrose concentration that produces no net change in mass will compare with the value for the first potato. Justify your prediction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Predicts that the concentration that produces no net change in mass will be higher than for the first potato', keywords: ['higher', 'greater', 'increase', 'more concentrated', 'shift to the right'] },
          { points: 1, description: 'Justifies that breaking starch into many soluble sugar molecules raises the solute concentration of the cells, which lowers (makes more negative) their solute potential and water potential, so a more concentrated sucrose solution is needed to match it', keywords: ['more solute', 'solute concentration', 'lower solute potential', 'more negative', 'water potential', 'match'] },
        ],
        sampleAnswer: 'The concentration that gives no net change in mass will be higher than 0.3 M.\n\nStarch is a large, insoluble polymer, so it adds very few solute particles to the cell. When it is broken down into many soluble sugar molecules, the solute concentration inside the cells rises. A higher solute concentration makes the solute potential, and so the water potential, of the cells more negative. The cores will be at equilibrium only with a solution whose water potential is equally negative, which requires a sucrose concentration greater than 0.3 M.',
      },
    ],
  },
  {
    id: 'bio-long-4',
    type: 'long',
    unit: 3,
    title: 'Cellular Energetics: Enzyme Activity and an Inhibitor',
    prompt: `A phosphatase is an enzyme that removes a phosphate group from its substrate. Researchers measured the initial rate of the reaction catalyzed by a purified phosphatase at six substrate concentrations. Each reaction tube contained the same amount of enzyme and was kept at 37°C and pH 7. One set of tubes contained no inhibitor. A second set contained a fixed concentration of a molecule called inhibitor X. The results are shown in the table.

| Substrate concentration (mM) | Initial rate without inhibitor X (µmol/min) | Initial rate with inhibitor X (µmol/min) |
|:---:|:---:|:---:|
| 1 | 20 | 8 |
| 2 | 33 | 14 |
| 4 | 50 | 25 |
| 8 | 67 | 40 |
| 16 | 80 | 57 |
| 64 | 94 | 84 |`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe how an enzyme increases the rate of a chemical reaction. Then explain why, in the tubes without inhibitor X, the rate increases by a smaller and smaller amount as the substrate concentration rises.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Describes that the enzyme lowers the activation energy of the reaction (this alone earns the point; substrate binding at the active site is supporting detail and is not required)', keywords: ['active site', 'activation energy', 'lowers', 'substrate binds', 'enzyme-substrate complex'] },
          { points: 1, description: 'Explains that at high substrate concentrations most active sites are already occupied (the enzyme approaches saturation), so adding more substrate adds few new enzyme-substrate complexes', keywords: ['saturated', 'saturation', 'active sites occupied', 'maximum rate', 'enzyme is limiting'] },
        ],
        sampleAnswer: 'The substrate binds to the active site of the enzyme, forming an enzyme-substrate complex. The enzyme lowers the activation energy of the reaction, for example by straining bonds in the substrate or holding it in a favorable orientation, so more substrate molecules react per unit time.\n\nThe amount of enzyme is the same in every tube. At low substrate concentrations many active sites are empty, so adding substrate greatly increases the number of enzyme-substrate complexes. At high concentrations nearly all active sites are occupied at any moment. The enzyme is approaching saturation, so extra substrate can raise the rate only slightly and the rate levels off toward a maximum.',
      },
      {
        label: '(b)',
        prompt: 'Identify the dependent variable in this experiment. Identify the control group. Justify why the researchers kept the temperature and pH the same in every tube.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Identifies the dependent variable as the initial rate of the reaction (µmol of product formed per minute)', keywords: ['initial rate', 'reaction rate', 'µmol/min', 'rate of product formation'] },
          { points: 1, description: 'Identifies the control group as the set of tubes without inhibitor X', keywords: ['without inhibitor', 'no inhibitor', 'control'] },
          { points: 1, description: 'Justifies that temperature and pH both affect enzyme shape and activity (reaction rate), so holding them constant ensures that differences in rate are caused only by substrate concentration and the inhibitor', keywords: ['affect enzyme activity', 'denature', 'shape', 'constant', 'only the inhibitor', 'confounding'] },
        ],
        sampleAnswer: 'The dependent variable is the initial rate of the reaction, measured in µmol of product formed per minute.\n\nThe control group is the set of tubes that contained no inhibitor X. It shows the normal rate at each substrate concentration, which is the baseline for comparison.\n\nTemperature and pH both change the rate of an enzyme-catalyzed reaction, because they affect how often molecules collide and the shape of the enzyme and its active site. If they varied between tubes, a difference in rate could be caused by temperature or pH instead of by the inhibitor or the substrate concentration. Keeping them constant means any difference in rate can be attributed to the variables being tested.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the percent decrease in the initial rate caused by inhibitor X at a substrate concentration of 4 mM. Then describe how the effect of inhibitor X on the rate changes as the substrate concentration increases from 1 mM to 64 mM.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates the percent decrease at 4 mM: (50 - 25)/50 × 100 = 50%', keywords: ['50%', '50 percent', '25/50', 'half'] },
          { points: 1, description: 'Describes that the effect of the inhibitor becomes smaller as substrate concentration increases (for example a 60% decrease at 1 mM but only about an 11% decrease at 64 mM)', keywords: ['smaller', 'decreases', 'less effect', '60%', '11%', 'rates become similar'] },
        ],
        sampleAnswer: 'Percent decrease at 4 mM = (50 - 25)/50 × 100 = 50%.\n\nThe effect of inhibitor X gets smaller as the substrate concentration increases. At 1 mM the inhibitor lowers the rate from 20 to 8 µmol/min, a 60% decrease. At 64 mM it lowers the rate from 94 to 84 µmol/min, a decrease of only about 11%. At high substrate concentrations the two rates are nearly the same.',
      },
      {
        label: '(d)',
        prompt: 'A student claims that inhibitor X is a competitive inhibitor and not a noncompetitive inhibitor. Support the student\'s claim using evidence from the data, and provide reasoning that connects the evidence to how a competitive inhibitor works.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses evidence from the data: the inhibited rate approaches the uninhibited rate at high substrate concentration (84 compared with 94 µmol/min at 64 mM), so the inhibition is overcome by adding substrate', keywords: ['high substrate', 'overcome', 'approaches', '84', '94', '64 mM'] },
          { points: 1, description: 'Provides reasoning: a competitive inhibitor binds reversibly to the active site and competes with the substrate, so excess substrate outcompetes it; a noncompetitive inhibitor binds at an allosteric site and would lower the rate by a similar proportion at every substrate concentration and could not be overcome by adding more substrate (lower maximum rate)', keywords: ['active site', 'competes', 'outcompete', 'allosteric', 'noncompetitive', 'maximum rate'] },
        ],
        sampleAnswer: 'Evidence: at low substrate concentrations inhibitor X reduces the rate greatly (60% at 1 mM), but at 64 mM the rate with the inhibitor (84 µmol/min) is close to the rate without it (94 µmol/min). Adding more substrate overcomes the inhibition.\n\nReasoning: a competitive inhibitor binds reversibly to the active site, so it competes with the substrate for the same site. When the substrate concentration is high, substrate molecules far outnumber inhibitor molecules and occupy most of the active sites, so the rate approaches the normal maximum. A noncompetitive inhibitor binds at a different (allosteric) site and changes the shape of the enzyme whether or not substrate is bound, so adding substrate would not restore the rate and the maximum rate would stay well below 94 µmol/min.',
      },
    ],
  },
  {
    id: 'bio-long-5',
    type: 'long',
    unit: 7,
    title: 'Natural Selection: Shell Color and Predation in Shore Snails',
    prompt: `A species of shore snail has either a dark shell or a light shell. Shell color is inherited. The snails live on two kinds of shoreline: dark volcanic rock and light sand. Shorebirds that hunt by sight are the main predators of the snails.

To test whether predation by birds acts differently on the two shell colors, researchers marked snails and released equal numbers of dark-shelled and light-shelled snails into replicate open plots on dark rock and on light sand. They also released snails into plots on dark rock that were covered by mesh cages that kept birds out. After 30 days they counted the marked snails that were still alive. The table shows the mean percent of snails surviving in each treatment.

| Treatment | Dark-shelled snails: mean percent surviving (±2 SEM) | Light-shelled snails: mean percent surviving (±2 SEM) |
|:---|:---:|:---:|
| Open plots on dark rock | 60 ± 5 | 30 ± 6 |
| Open plots on light sand | 36 ± 6 | 54 ± 5 |
| Caged plots on dark rock (birds excluded) | 81 ± 4 | 79 ± 5 |`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the original source of the genetic variation in shell color in the snail population. Then explain why predation by birds can change the frequency of the shell colors in the population over generations only if shell color is inherited.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Describes that the variation originated from random mutations in DNA (in a gene that affects shell color)', keywords: ['mutation', 'random', 'DNA', 'new allele'] },
          { points: 1, description: 'Explains that selection changes a population only if survivors pass the alleles for the favored phenotype to their offspring, so that the trait becomes more common in the next generation', keywords: ['heritable', 'passed to offspring', 'alleles', 'next generation', 'reproduce'] },
        ],
        sampleAnswer: 'The variation in shell color originally arose from random mutations in the DNA of a gene that affects shell pigment. These mutations created different alleles, which produce dark or light shells.\n\nNatural selection changes a population only when the differences between individuals are heritable. If snails with the better camouflaged shell color survive and reproduce more, they pass the alleles for that color to their offspring, so the color becomes more common in the next generation. If shell color were not inherited, the survivors\' offspring would be no more likely to have the favored color, and the population would not change.',
      },
      {
        label: '(b)',
        prompt: 'Identify the two independent variables in the open-plot treatments. Identify the dependent variable. Justify the inclusion of the caged plots in the experimental design.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Identifies both independent variables: shell color (dark or light) and background type (dark rock or light sand)', keywords: ['shell color', 'background', 'habitat', 'dark rock', 'light sand'] },
          { points: 1, description: 'Identifies the dependent variable as the percent (or number) of marked snails surviving after 30 days', keywords: ['percent surviving', 'survival', 'number alive', '30 days'] },
          { points: 1, description: 'Justifies that the caged plots are a control that removes bird predation, showing whether differences in survival between shell colors are caused by birds and not by another factor such as heat or the marking procedure', keywords: ['control', 'exclude birds', 'predation', 'other factors', 'compare'] },
        ],
        sampleAnswer: 'The two independent variables are the shell color of the snails (dark or light) and the type of background on which they were released (dark rock or light sand).\n\nThe dependent variable is the percent of marked snails that were still alive after 30 days.\n\nThe caged plots are a control. They keep birds out while everything else about the dark rock habitat stays the same. If the two shell colors survive equally well when birds are excluded, then the difference in survival seen in the open plots can be attributed to bird predation and not to some other factor, such as dark and light shells heating up differently in the sun.',
      },
      {
        label: '(c)',
        prompt: 'For the open plots on dark rock, calculate the survival of light-shelled snails relative to dark-shelled snails (mean percent of light-shelled snails surviving divided by mean percent of dark-shelled snails surviving). Then use the ±2 SEM values to determine whether the survival of the two shell colors is likely to be different in the caged plots.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates relative survival on dark rock: 30/60 = 0.50 (light-shelled snails survive half as well as dark-shelled snails)', keywords: ['0.5', '0.50', '30/60', 'half', '50%'] },
          { points: 1, description: 'Determines that survival is not likely to be different in the caged plots because the ranges of the mean ±2 SEM overlap (77 to 85 for dark and 74 to 84 for light)', keywords: ['overlap', 'not different', 'no significant difference', '77', '85', '74', '84'] },
        ],
        sampleAnswer: 'Relative survival on dark rock = 30/60 = 0.50. Light-shelled snails survived half as well as dark-shelled snails.\n\nIn the caged plots the range for dark-shelled snails is 81 ± 4, or 77% to 85%, and the range for light-shelled snails is 79 ± 5, or 74% to 84%. These ranges overlap, so there is no evidence of a real difference in survival between the two shell colors when birds are excluded.',
      },
      {
        label: '(d)',
        prompt: 'A storm covers a stretch of dark rock shoreline with a thick layer of light sand that remains for many snail generations. Before the storm, most snails on this stretch had dark shells. Predict how the frequency of the light-shell phenotype in this population will change over many generations. Justify your prediction using the data.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Predicts that the frequency of the light-shell phenotype will increase', keywords: ['increase', 'more common', 'rise', 'higher frequency'] },
          { points: 1, description: 'Justifies with the data: on light sand, light-shelled snails survive better than dark-shelled snails (54% compared with 36%) because birds find them less easily, so they leave more offspring and the alleles for light shells become more common', keywords: ['54', '36', 'light sand', 'survive better', 'camouflage', 'more offspring', 'alleles'] },
        ],
        sampleAnswer: 'The frequency of the light-shell phenotype will increase over many generations.\n\nOn light sand, 54% of light-shelled snails survived compared with only 36% of dark-shelled snails, and the ±2 SEM ranges (49 to 59 and 30 to 42) do not overlap. Light shells are harder for sight-hunting birds to see against light sand. On the newly sand-covered shoreline, light-shelled snails will therefore survive and reproduce at a higher rate than dark-shelled snails and pass on the alleles for light shells, so those alleles and the light-shell phenotype will become more common in each generation.',
      },
    ],
  },
  {
    id: 'bio-long-6',
    type: 'long',
    unit: 8,
    title: 'Ecology: Population Growth of Duckweed (with Graphing)',
    prompt: `Duckweed is a small aquatic plant that floats on the surface of ponds. Each plant is a single leaf-like frond, and duckweed reproduces asexually by budding off new fronds. Researchers placed 20 fronds into each of two identical containers that were kept under the same light and temperature. One container held a high-nutrient solution and the other held a low-nutrient solution. The researchers counted the fronds in each container every 4 days.

| Day | Number of fronds: high-nutrient solution | Number of fronds: low-nutrient solution |
|:---:|:---:|:---:|
| 0 | 20 | 20 |
| 4 | 40 | 32 |
| 8 | 80 | 50 |
| 12 | 150 | 70 |
| 16 | 220 | 86 |
| 20 | 248 | 90 |
| 24 | 250 | 90 |`,
    totalPoints: 9,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the pattern of population growth in the high-nutrient container from day 0 to day 8. Then explain why the growth of this population slows after day 16.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Describes exponential growth from day 0 to day 8: the population doubles every 4 days (20 to 40 to 80)', keywords: ['exponential', 'doubles', 'every 4 days', '20', '40', '80'] },
          { points: 1, description: 'Explains that as density increases, a density-dependent limiting factor (such as nutrients, light, or surface space) becomes limited per individual, so reproduction slows as the population approaches its carrying capacity', keywords: ['density-dependent', 'limiting factor', 'competition', 'nutrients', 'space', 'carrying capacity'] },
        ],
        sampleAnswer: 'From day 0 to day 8 the population grows exponentially. It doubles every 4 days, from 20 to 40 to 80 fronds, so the number of fronds added in each interval keeps increasing.\n\nAfter day 16 the container is crowded. Density-dependent limiting factors, such as the nutrients left in the solution, the open water surface, and the light reaching each frond, are now shared among many more individuals. Each frond has fewer resources, so it produces new fronds more slowly, and the population levels off as it approaches the carrying capacity of the container.',
      },
      {
        label: '(b)',
        prompt: 'Construct an appropriately labeled graph that shows the data for both containers.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Axes are correctly oriented and labeled with units: time (days) on the x-axis and number of fronds on the y-axis', keywords: ['x-axis', 'time', 'days', 'y-axis', 'number of fronds'] },
          { points: 1, description: 'Uses a line graph with a consistent (evenly spaced) scale on each axis that fits all the data (y-axis from 0 to at least 250)', keywords: ['line graph', 'scale', 'evenly spaced', '0 to 250'] },
          { points: 1, description: 'Plots all seven points correctly for each container and distinguishes the two data sets with a key or labels', keywords: ['plotted', 'two lines', 'key', 'legend', 'labeled'] },
        ],
        sampleAnswer: 'The graph is a line graph with time (days) on the x-axis, scaled evenly from 0 to 24 in steps of 4, and number of fronds on the y-axis, scaled evenly from 0 to 250 or 300.\n\nThe high-nutrient line passes through (0, 20), (4, 40), (8, 80), (12, 150), (16, 220), (20, 248) and (24, 250). It is S-shaped and levels off near 250. The low-nutrient line passes through (0, 20), (4, 32), (8, 50), (12, 70), (16, 86), (20, 90) and (24, 90). It rises more slowly and levels off at 90. A key or labels on the lines show which line is the high-nutrient container and which is the low-nutrient container.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the average rate of population growth in the high-nutrient container between day 8 and day 12, in fronds per day. Then identify the carrying capacity of the low-nutrient container.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates the rate: (150 - 80)/(12 - 8) = 70/4 = 17.5 fronds per day', keywords: ['17.5', '70/4', 'fronds per day'] },
          { points: 1, description: 'Identifies the carrying capacity of the low-nutrient container as about 90 fronds', keywords: ['90', 'carrying capacity', 'levels off'] },
        ],
        sampleAnswer: 'Average rate = change in number / change in time = (150 - 80)/(12 - 8) = 70/4 = 17.5 fronds per day.\n\nThe carrying capacity of the low-nutrient container is about 90 fronds, because the population stops growing and stays at 90 from day 20 to day 24.',
      },
      {
        label: '(d)',
        prompt: 'On day 24, the researchers move 125 of the fronds from the high-nutrient container into a new, identical container filled with fresh high-nutrient solution. Predict how the number of fronds in the new container will change over the next 12 days. Justify your prediction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Predicts that the number of fronds will increase and then level off near 250 (the carrying capacity of a high-nutrient container); also accept "increases to about 250"', keywords: ['increase', 'level off', '250', 'carrying capacity'] },
          { points: 1, description: 'Justifies that 125 fronds is below the carrying capacity of the new container, so resources per frond (nutrients, space, light) are no longer limiting and reproduction exceeds losses until the population again nears the carrying capacity', keywords: ['below carrying capacity', 'resources', 'less competition', 'nutrients', 'space', 'density'] },
        ],
        sampleAnswer: 'The number of fronds in the new container will increase from 125 and then level off at about 250 within the 12 days.\n\nThe new container is identical and has fresh high-nutrient solution, so its carrying capacity is about 250 fronds, the same as the original high-nutrient container. A population of 125 is well below that carrying capacity, so nutrients, light and surface space are plentiful for each frond and competition is low. The fronds reproduce quickly at first. As the population approaches 250, density-dependent factors limit growth again and the population levels off. In the original container the population needed less than 12 days to grow from 150 to about 250.',
      },
    ],
  },
]

// ─── Short FRQs (4 points each, ~10 minutes) ──────────────────────

const shortFRQs: BioFRQ[] = [
  {
    id: 'bio-short-1',
    type: 'short',
    unit: 5,
    title: 'Heredity: Chi-Square Analysis',
    prompt: `A genetics student crosses two heterozygous pea plants (Pp × Pp) and expects a 3:1 phenotypic ratio of purple to white flowers. The student observes 72 purple and 28 white offspring (n = 100).`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'State the null hypothesis for this chi-square test.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'States that the observed data do not differ significantly from the expected 3:1 ratio', keywords: ['null', 'no significant difference', 'expected', '3:1', 'observed'] },
        ],
        sampleAnswer: 'The null hypothesis is that there is no statistically significant difference between the observed offspring ratio and the expected 3:1 Mendelian ratio for a monohybrid cross of two heterozygous parents.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the chi-square ($\\chi^2$) value for this cross. Show your work.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates expected values: 75 purple, 25 white', keywords: ['75', '25', 'expected'] },
          { points: 1, description: 'Correctly applies $\\chi^{2}$ formula: $(72-75)^{2}/75$ + $(28-25)^{2}/25$ = 0.12 + 0.36 = 0.48', keywords: ['0.48', '0.12', '0.36', 'chi-square'] },
        ],
        sampleAnswer: 'Expected: 100 × 3/4 = 75 purple, 100 × 1/4 = 25 white.\n\n$\\chi^2 = \\frac{(72-75)^2}{75} + \\frac{(28-25)^2}{25} = \\frac{9}{75} + \\frac{9}{25} = 0.12 + 0.36 = 0.48$',
      },
      {
        label: '(c)',
        prompt: 'With 1 degree of freedom and a critical value of 3.84 at p = 0.05, interpret the result. Do you accept or reject the null hypothesis?',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly states that 0.48 < 3.84, so fail to reject the null hypothesis — the data are consistent with a 3:1 ratio', keywords: ['0.48', 'less than', '3.84', 'fail to reject', 'accept', 'consistent'] },
        ],
        sampleAnswer: 'Since $\\chi^2 = 0.48 < 3.84$ (the critical value at p = 0.05 with 1 df), we fail to reject the null hypothesis. The observed data are consistent with the expected 3:1 ratio. The deviation from expected values is likely due to random chance.',
      },
    ],
  },
  {
    id: 'bio-short-2',
    type: 'short',
    unit: 7,
    title: 'Evolution: Hardy-Weinberg Equilibrium',
    prompt: `In a population of 500 organisms, a trait is controlled by a single gene with two alleles. The recessive phenotype (aa) is observed in 80 individuals.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the frequencies of alleles *a* and *A* in this population using the Hardy-Weinberg equation.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates $q^{2}$ = 80/500 = 0.16, q = 0.4', keywords: ['0.16', 'q²', '0.4', 'q = 0.4'] },
          { points: 1, description: 'Correctly calculates p = 1 - q = 0.6', keywords: ['0.6', 'p = 0.6', '1 - 0.4'] },
        ],
        sampleAnswer: 'Frequency of homozygous recessive: $q^2 = 80/500 = 0.16$\n\n$q = \\sqrt{0.16} = 0.4$\n\n$p = 1 - q = 1 - 0.4 = 0.6$\n\nSo allele A frequency (p) = 0.6 and allele a frequency (q) = 0.4.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the expected number of heterozygous (Aa) individuals in the population.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly calculates 2pq × 500 = 2(0.6)(0.4)(500) = 240', keywords: ['2pq', '0.48', '240'] },
        ],
        sampleAnswer: '$2pq = 2(0.6)(0.4) = 0.48$\n\nExpected heterozygotes: $0.48 \\times 500 = 240$ individuals.',
      },
      {
        label: '(c)',
        prompt: 'Identify TWO conditions that must be met for this population to remain in Hardy-Weinberg equilibrium, and explain how violating one condition would change allele frequencies.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Identifies at least two HW conditions (no selection, no mutation, random mating, large population, no migration) and explains how violating one changes allele frequencies', keywords: ['no selection', 'no mutation', 'random mating', 'large population', 'no migration', 'gene flow', 'genetic drift', 'allele frequency'] },
        ],
        sampleAnswer: 'Two conditions: (1) No natural selection — all genotypes must have equal fitness. (2) Large population size — to prevent random genetic drift.\n\nIf natural selection favored the dominant phenotype, individuals with aa genotype would survive and reproduce less, reducing the frequency of allele a over generations. The population would shift away from HW equilibrium as q decreases.',
      },
    ],
  },
  {
    id: 'bio-short-3',
    type: 'short',
    unit: 4,
    title: 'Cell Communication: Signal Transduction',
    prompt: `Epinephrine (adrenaline) binds to a G-protein coupled receptor (GPCR) on liver cells, triggering a signal transduction cascade that results in glycogen breakdown into glucose.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the three main stages of this cell signaling pathway: reception, transduction, and response.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly describes reception (epinephrine binds GPCR) and transduction (G-protein activates adenylyl cyclase → cAMP → PKA phosphorylation cascade)', keywords: ['epinephrine', 'GPCR', 'G-protein', 'adenylyl cyclase', 'cAMP', 'PKA', 'phosphorylation'] },
          { points: 1, description: 'Correctly describes the response (glycogen phosphorylase activation → glycogen → glucose-1-phosphate → glucose released)', keywords: ['glycogen phosphorylase', 'glycogen', 'glucose', 'breakdown', 'response'] },
        ],
        sampleAnswer: 'Reception: Epinephrine binds to a GPCR on the liver cell membrane, causing a conformational change in the receptor.\n\nTransduction: The activated receptor interacts with a G-protein, which activates adenylyl cyclase. This enzyme converts ATP to cAMP (a second messenger). cAMP activates protein kinase A (PKA), which initiates a phosphorylation cascade.\n\nResponse: The cascade activates glycogen phosphorylase, which cleaves glycogen into glucose-1-phosphate molecules, ultimately releasing glucose into the blood.',
      },
      {
        label: '(b)',
        prompt: 'Explain the role of signal amplification in this pathway and why it is biologically important.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that each step amplifies the signal (one receptor → many G-proteins → many cAMP molecules → many PKA activations → massive glycogen breakdown) and this allows a small amount of hormone to produce a large cellular response', keywords: ['amplification', 'cascade', 'one', 'many', 'small signal', 'large response'] },
        ],
        sampleAnswer: 'At each step in the cascade, the signal is amplified: one epinephrine molecule activates one receptor, which activates multiple G-proteins; each G-protein activates adenylyl cyclase, which produces hundreds of cAMP molecules; each cAMP activates PKA, which phosphorylates many targets. This amplification means a tiny amount of epinephrine can trigger the release of millions of glucose molecules — critical for a rapid fight-or-flight response.',
      },
      {
        label: '(c)',
        prompt: 'Predict what would happen to glucose release if a mutation caused the G-protein to be permanently active (unable to hydrolyze GTP to GDP). Justify your answer.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Predicts that glucose release would be continuously stimulated (constitutive signaling) because adenylyl cyclase stays active, producing cAMP regardless of epinephrine binding', keywords: ['constitutive', 'continuous', 'always active', 'cannot turn off', 'GTP', 'adenylyl cyclase', 'constant'] },
        ],
        sampleAnswer: 'If the G-protein cannot hydrolyze GTP to GDP, it remains permanently in its active conformation. This means adenylyl cyclase is constitutively active, continuously producing cAMP and activating PKA — regardless of whether epinephrine is bound to the receptor. The result would be uncontrolled, continuous glycogen breakdown and glucose release, even in the absence of the hormone signal.',
      },
    ],
  },
  {
    id: 'bio-short-4',
    type: 'short',
    unit: 8,
    title: 'Ecology: Energy Flow & Trophic Levels',
    prompt: `In a grassland ecosystem, researchers measured the energy available at each trophic level:

| Trophic Level | Energy $(kcal/m^{2}/yr)$ |
|:---|:---:|
| Producers (grasses) | 20,000 |
| Primary consumers (grasshoppers) | 2,000 |
| Secondary consumers (frogs) | 200 |
| Tertiary consumers (snakes) | 20 |`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the ecological efficiency between producers and primary consumers. Explain why only a fraction of the energy is transferred.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correctly calculates efficiency as 2000/20000 = 10%', keywords: ['10%', '2000', '20000', 'efficiency'] },
          { points: 1, description: 'Explains that energy is lost to cellular respiration (heat), incomplete digestion, and excretion at each trophic level', keywords: ['respiration', 'heat', 'metabolic', 'lost', 'second law', 'thermodynamics', 'digestion'] },
        ],
        sampleAnswer: 'Ecological efficiency = Energy at primary consumers / Energy at producers = 2,000 / 20,000 = 10%.\n\nOnly ~10% of energy transfers because at each level, organisms use most energy for cellular respiration (released as heat, per the 2nd law of thermodynamics). Additional losses come from undigested material (feces) and metabolic waste (urine). Only the energy stored in biomass is available to the next trophic level.',
      },
      {
        label: '(b)',
        prompt: 'Using the data, explain why food chains rarely have more than 4-5 trophic levels.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that with ~10% transfer efficiency, energy rapidly diminishes (20,000 → 2,000 → 200 → 20) and by the 5th level there is insufficient energy to support a viable population', keywords: ['10%', 'diminish', 'insufficient', 'not enough', 'support', 'population', 'limit'] },
        ],
        sampleAnswer: 'With only ~10% energy transfer at each level, energy decreases by an order of magnitude per step: 20,000 → 2,000 → 200 → 20. A 5th trophic level would have only ~2 $\\text{kcal/m}^{2}/\\text{yr}$ — far too little to sustain a population of apex predators. The progressive energy loss imposes an energetic ceiling on food chain length.',
      },
      {
        label: '(c)',
        prompt: 'If an invasive species eliminated the frog population, predict TWO ecological consequences for this food web.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Identifies two consequences such as: (1) grasshopper population increases (release from predation), (2) snake population declines (loss of prey), potential cascade effects on producers', keywords: ['grasshopper', 'increase', 'snake', 'decline', 'trophic cascade', 'producer', 'overgrazing'] },
        ],
        sampleAnswer: 'Consequence 1: The grasshopper (primary consumer) population would likely increase due to release from predation pressure by frogs, potentially leading to overgrazing of the grass producers.\n\nConsequence 2: The snake (tertiary consumer) population would decline or collapse due to loss of their primary food source, potentially affecting any quaternary consumers as well (trophic cascade).',
      },
    ],
  },
  {
    id: 'bio-short-5',
    type: 'short',
    unit: 1,
    title: 'Chemistry of Life: Protein Structure and an Amino Acid Substitution',
    prompt: `A soluble enzyme found in the cytosol is a single polypeptide of 300 amino acids. In the folded enzyme, the amino acid at position 150 is leucine, which has a nonpolar (hydrophobic) R group. This leucine is located in the interior of the folded protein, where it is surrounded by other nonpolar R groups. A mutation replaces the leucine at position 150 with aspartic acid, which has a negatively charged (hydrophilic) R group. No other amino acid is changed.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the type of bond that joins one amino acid to the next in the polypeptide and the type of reaction that forms this bond.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes a covalent peptide bond between the carboxyl group of one amino acid and the amino group of the next, formed by a dehydration synthesis (condensation) reaction that releases water', keywords: ['peptide bond', 'covalent', 'dehydration synthesis', 'condensation', 'water', 'carboxyl', 'amino'] },
        ],
        sampleAnswer: 'Amino acids are joined by peptide bonds. A peptide bond is a covalent bond between the carboxyl group of one amino acid and the amino group of the next. It forms by dehydration synthesis (a condensation reaction), in which one molecule of water is released for each bond formed.',
      },
      {
        label: '(b)',
        prompt: 'Explain how replacing leucine with aspartic acid at position 150 could change the tertiary structure of the enzyme.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that tertiary structure depends on interactions among R groups; a charged, hydrophilic R group is not stable among the nonpolar R groups in the interior (it disrupts the hydrophobic interactions and is attracted to water), so the polypeptide folds into a different shape', keywords: ['R group', 'hydrophobic interactions', 'charged', 'hydrophilic', 'interior', 'folds differently', 'tertiary'] },
        ],
        sampleAnswer: 'Tertiary structure is the overall three-dimensional shape of the polypeptide, and it is held together by interactions among the R groups. Leucine fits in the interior because its nonpolar R group clusters with other nonpolar R groups away from water (hydrophobic interactions). The R group of aspartic acid is charged and hydrophilic, so it cannot take part in those hydrophobic interactions and is attracted to water and to other charged or polar groups. The region around position 150 will fold differently so that the charged group can reach the surface, which changes the tertiary structure of the enzyme.',
      },
      {
        label: '(c)',
        prompt: 'Predict the effect of the substitution on the ability of the enzyme to catalyze its reaction. Justify your prediction.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Predicts reduced (or no) catalytic activity and justifies that a change in the shape of the protein changes the shape of the active site, so the substrate no longer binds or fits properly', keywords: ['decrease', 'reduced', 'no activity', 'active site', 'shape', 'substrate', 'cannot bind'] },
        ],
        sampleAnswer: 'The enzyme will most likely catalyze its reaction more slowly or not at all. The function of an enzyme depends on the precise shape and chemical properties of its active site, which are produced by the folding of the whole polypeptide. If the substitution changes how the protein folds, the active site will have a different shape, and the substrate will bind poorly or not at all.',
      },
      {
        label: '(d)',
        prompt: 'A sample of the normal enzyme is heated to 70°C and loses its activity. Explain why heating disrupts the secondary and tertiary structure of the enzyme but does not change its primary structure.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that secondary and tertiary structure are maintained mainly by weak interactions (hydrogen bonds, ionic and hydrophobic interactions) that heat can break, while primary structure is held by strong covalent peptide bonds that are not broken at this temperature', keywords: ['hydrogen bonds', 'weak interactions', 'denature', 'covalent', 'peptide bonds', 'primary structure', 'sequence unchanged'] },
        ],
        sampleAnswer: 'Secondary structure is held together by hydrogen bonds between atoms of the polypeptide backbone, and tertiary structure is held together mostly by weak interactions among R groups, such as hydrogen bonds, ionic bonds and hydrophobic interactions. The added kinetic energy at 70°C is enough to break these weak interactions, so the protein unfolds (denatures) and loses its active site. Primary structure is the sequence of amino acids, which are joined by covalent peptide bonds. Covalent bonds are much stronger and are not broken by heating to 70°C, so the amino acid sequence stays the same.',
      },
    ],
  },
  {
    id: 'bio-short-6',
    type: 'short',
    unit: 1,
    title: 'Chemistry of Life: DNA Base Composition and Strand Separation',
    prompt: `Researchers isolated double-stranded DNA from three species of bacteria and measured the percent of the nucleotides in each sample that contain adenine (A). They then slowly heated each sample and recorded the temperature at which half of the DNA had separated into single strands. Part of the data is shown.

| Species | Percent adenine (A) | Temperature at which half of the DNA is single-stranded (°C) |
|:---:|:---:|:---:|
| 1 | 32 | 84 |
| 2 | 25 | 90 |
| 3 | 16 | not yet measured |`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the percent of the nucleotides in the DNA of species 1 that contain guanine (G). Show your work.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly calculates 18% guanine: A = T = 32%, so A + T = 64%; G + C = 36%; G = 36%/2 = 18%', keywords: ['18%', '18', '64', '36', 'A = T', 'G = C'] },
        ],
        sampleAnswer: 'In double-stranded DNA, A pairs with T and G pairs with C, so %A = %T and %G = %C.\n\nA + T = 32% + 32% = 64%\n\nG + C = 100% - 64% = 36%\n\nG = 36%/2 = 18%',
      },
      {
        label: '(b)',
        prompt: 'Describe how the two strands of a DNA double helix are held together, including the number of bonds in each type of base pair.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes hydrogen bonds between complementary nitrogenous bases on antiparallel strands: two hydrogen bonds in each A-T pair and three in each G-C pair', keywords: ['hydrogen bonds', 'complementary', 'base pairs', 'two', 'three', 'A-T', 'G-C'] },
        ],
        sampleAnswer: 'The two antiparallel strands are held together by hydrogen bonds between complementary nitrogenous bases. Adenine pairs with thymine through two hydrogen bonds, and guanine pairs with cytosine through three hydrogen bonds.',
      },
      {
        label: '(c)',
        prompt: 'Predict whether the temperature at which half of the DNA of species 3 is single-stranded will be lower than 84°C, between 84°C and 90°C, or higher than 90°C.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Predicts that the temperature will be higher than 90°C', keywords: ['higher than 90', 'above 90', 'greater than 90', 'highest'] },
        ],
        sampleAnswer: 'The temperature for species 3 will be higher than 90°C.',
      },
      {
        label: '(d)',
        prompt: 'Justify your prediction in part (c) using the base composition of the DNA of species 3.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Justifies that species 3 has the lowest percent of A-T pairs and the highest percent of G-C pairs (68% G + C, compared with 50% and 36%), and G-C pairs have three hydrogen bonds instead of two, so more energy (a higher temperature) is needed to separate the strands', keywords: ['G-C', '68%', 'three hydrogen bonds', 'more hydrogen bonds', 'more energy', 'higher temperature'] },
        ],
        sampleAnswer: 'Species 3 has 16% A and so 16% T, which means 68% of its nucleotides are G or C. That is more than species 2 (50% G + C) and species 1 (36% G + C). Each G-C pair is held by three hydrogen bonds, while each A-T pair is held by only two. DNA with more G-C pairs has more hydrogen bonds holding the strands together, so more thermal energy is needed to separate them. The data already show this trend, because species 2 has more G-C pairs than species 1 and separates at a higher temperature. Species 3 should therefore separate at a temperature above 90°C.',
      },
    ],
  },
  {
    id: 'bio-short-7',
    type: 'short',
    unit: 2,
    title: 'Cell Structure & Function: Cell Size and Surface Area to Volume Ratio',
    prompt: `Two cells are modeled as cubes. A cube with side length $s$ has a surface area of $6s^{2}$ and a volume of $s^{3}$.

| Model cell | Side length (µm) |
|:---:|:---:|
| A | 10 |
| B | 30 |

Both model cells have the same metabolic rate per unit of volume, and both obtain oxygen only by diffusion across the cell surface.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the surface area to volume ratio of model cell A and of model cell B. Show your work.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly calculates both ratios: cell A = 600 µm²/1,000 µm³ = 0.6 per µm (or 0.6:1); cell B = 5,400 µm²/27,000 µm³ = 0.2 per µm (or 0.2:1)', keywords: ['0.6', '0.2', '600', '1000', '5400', '27000'] },
        ],
        sampleAnswer: 'Cell A: surface area = 6 × 10² = 600 µm². Volume = 10³ = 1,000 µm³. Ratio = 600/1,000 = 0.6 (0.6 µm² of surface for each µm³ of volume).\n\nCell B: surface area = 6 × 30² = 5,400 µm². Volume = 30³ = 27,000 µm³. Ratio = 5,400/27,000 = 0.2 (0.2 µm² of surface for each µm³ of volume).',
      },
      {
        label: '(b)',
        prompt: 'Describe how the surface area to volume ratio changes as the side length of a model cell increases, and explain why it changes in this way.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes that the ratio decreases as the cell gets larger, because volume increases faster (with the cube of the side length) than surface area (with the square of the side length)', keywords: ['decreases', 'volume increases faster', 'cube', 'square', 'smaller ratio'] },
        ],
        sampleAnswer: 'The surface area to volume ratio decreases as the side length increases. Surface area depends on the square of the side length, but volume depends on the cube of the side length, so volume grows faster than surface area. When the side length triples from 10 µm to 30 µm, the surface area becomes 9 times larger but the volume becomes 27 times larger, so the ratio falls from 0.6 to 0.2.',
      },
      {
        label: '(c)',
        prompt: 'Explain which model cell is less able to supply its entire volume with enough oxygen by diffusion.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that cell B is less able, because oxygen demand depends on volume while oxygen supply depends on surface area, and cell B has less membrane surface for each unit of volume (also accept the longer diffusion distance to the center)', keywords: ['cell B', 'less surface area per volume', 'demand', 'supply', 'diffusion distance', 'smaller ratio'] },
        ],
        sampleAnswer: 'Model cell B is less able to supply itself with oxygen. The amount of oxygen a cell needs depends on its volume, because that is where metabolism takes place. The rate at which oxygen can enter depends on the area of the surface it diffuses across. Cell B has only 0.2 µm² of surface for each µm³ of volume, one third as much as cell A, so each unit of its volume receives less oxygen. Oxygen must also diffuse a longer distance to reach the center of cell B.',
      },
      {
        label: '(d)',
        prompt: 'Cells that line the small intestine absorb nutrients across a plasma membrane that is folded into many tiny projections called microvilli. Explain how microvilli increase the rate at which one of these cells can absorb nutrients.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that microvilli greatly increase the surface area of the plasma membrane with little increase in cell volume (a higher surface area to volume ratio), providing more membrane and more transport proteins across which nutrients can move per unit time', keywords: ['increase surface area', 'little change in volume', 'more membrane', 'transport proteins', 'higher ratio'] },
        ],
        sampleAnswer: 'Microvilli fold the plasma membrane into many projections, which greatly increases the surface area of the membrane while adding very little volume to the cell. The surface area to volume ratio of the cell is therefore higher. More membrane area means more room for transport proteins and more surface in contact with the nutrients, so more nutrient molecules can cross the membrane per unit time.',
      },
    ],
  },
  {
    id: 'bio-short-8',
    type: 'short',
    unit: 4,
    title: 'Cell Cycle: A Spindle Inhibitor and the Mitotic Index',
    prompt: `Compound Z binds to the protein tubulin and prevents microtubules from assembling. Researchers tested its effect on dividing cells in onion root tips. One group of root tips was grown for 12 hours in water that contained compound Z, and a second group was grown for 12 hours in water alone. The researchers then stained the root tips and classified 1,000 cells from each group as being in interphase or in mitosis.

| Group | Cells in interphase | Cells in mitosis | Total cells counted |
|:---|:---:|:---:|:---:|
| Water alone | 900 | 100 | 1,000 |
| Water with compound Z | 750 | 250 | 1,000 |

The mitotic index is the percent of the cells counted that are in mitosis.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Describe the role of spindle microtubules in mitosis.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes that spindle microtubules attach to the chromosomes (at kinetochores on the centromeres), align them at the middle of the cell, and separate the sister chromatids to opposite poles', keywords: ['attach', 'kinetochore', 'centromere', 'align', 'separate sister chromatids', 'opposite poles'] },
        ],
        sampleAnswer: 'Spindle microtubules attach to each duplicated chromosome at the kinetochores on its centromere. They move the chromosomes to the middle of the cell during metaphase and then pull the sister chromatids apart to opposite poles during anaphase, so that each daughter cell receives a complete set of chromosomes.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the mitotic index for each group.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly calculates both values: water alone = 100/1,000 = 10%; compound Z = 250/1,000 = 25%', keywords: ['10%', '25%', '100/1000', '250/1000'] },
        ],
        sampleAnswer: 'Water alone: 100/1,000 × 100 = 10%.\n\nWater with compound Z: 250/1,000 × 100 = 25%.',
      },
      {
        label: '(c)',
        prompt: 'State the null hypothesis for this experiment.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'States that compound Z has no effect on the percent (or number) of cells in mitosis: there is no difference in mitotic index between root tips grown with and without compound Z', keywords: ['no effect', 'no difference', 'mitotic index', 'compound Z', 'same'] },
        ],
        sampleAnswer: 'Compound Z has no effect on the percent of onion root tip cells that are in mitosis. Any difference in mitotic index between root tips grown in water alone and root tips grown with compound Z is due to chance.',
      },
      {
        label: '(d)',
        prompt: 'Explain how the action of compound Z, together with a cell cycle checkpoint, accounts for the higher percent of cells in mitosis in the treated group.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that without a spindle the chromosomes cannot attach to microtubules, so cells that enter mitosis are stopped at the spindle (M phase or metaphase) checkpoint and cannot proceed to anaphase or finish mitosis; cells keep entering mitosis but do not leave it, so they accumulate', keywords: ['checkpoint', 'spindle', 'cannot attach', 'arrest', 'metaphase', 'anaphase', 'accumulate'] },
        ],
        sampleAnswer: 'Compound Z prevents microtubules from assembling, so treated cells cannot build a spindle. Cells still pass through interphase and enter mitosis, but their chromosomes cannot attach to spindle microtubules. The spindle checkpoint in M phase lets a cell begin anaphase only when every chromosome is attached to the spindle, so these cells are held in mitosis and cannot separate their chromatids or finish dividing. Because cells continue to enter mitosis but cannot leave it, cells in mitosis accumulate, and the mitotic index rises from 10% to 25%.',
      },
    ],
  },
  {
    id: 'bio-short-9',
    type: 'short',
    unit: 5,
    title: 'Heredity: Linked Genes and Recombination Frequency',
    prompt: `In a species of fly, the allele for gray body (G) is dominant to the allele for black body (g), and the allele for long wings (R) is dominant to the allele for short wings (r). A true-breeding gray, long-winged fly (GGRR) was crossed with a black, short-winged fly (ggrr). All of the $F_{1}$ offspring were gray with long wings (GgRr). $F_{1}$ females were then crossed with black, short-winged males (ggrr). The offspring of this second cross are shown in the table.

| Phenotype of offspring | Number of offspring |
|:---|:---:|
| Gray body, long wings | 410 |
| Black body, short wings | 390 |
| Gray body, short wings | 105 |
| Black body, long wings | 95 |
| Total | 1,000 |`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Explain why the data do not support the hypothesis that the body color gene and the wing length gene assort independently.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that independent assortment predicts a 1:1:1:1 ratio (about 250 of each phenotype), but the two parental phenotypes (410 and 390) are far more common than the two recombinant phenotypes (105 and 95)', keywords: ['1:1:1:1', '250', 'equal numbers', 'parental', 'recombinant', 'not equal'] },
        ],
        sampleAnswer: 'If the two genes assorted independently, the $F_{1}$ female (GgRr) would make four kinds of gametes (GR, gr, Gr and gR) in equal numbers, and the cross with a ggrr male would give a 1:1:1:1 ratio, or about 250 offspring of each phenotype. Instead, the two phenotypes that match the original parents (gray, long and black, short) total 800 offspring, and the other two phenotypes total only 200. This large departure from equal numbers shows that the genes do not assort independently.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the recombination frequency between the two genes. Show your work.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Correctly calculates the recombination frequency: (105 + 95)/1,000 = 200/1,000 = 0.20 or 20%', keywords: ['20%', '0.20', '0.2', '200/1000', '105 + 95'] },
        ],
        sampleAnswer: 'The recombinant offspring are gray, short (105) and black, long (95).\n\nRecombination frequency = (105 + 95)/1,000 = 200/1,000 = 0.20 = 20%.',
      },
      {
        label: '(c)',
        prompt: 'Describe the event in meiosis that produced the gametes that gave rise to the gray, short-winged offspring and the black, long-winged offspring.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes crossing over in prophase I of meiosis in the $F_{1}$ female: nonsister chromatids of homologous chromosomes exchange segments between the two genes, producing recombinant chromosomes (Gr and gR)', keywords: ['crossing over', 'prophase I', 'homologous chromosomes', 'nonsister chromatids', 'exchange', 'recombinant'] },
        ],
        sampleAnswer: 'These offspring came from recombinant gametes (Gr and gR) made by the $F_{1}$ female. The two genes are on the same chromosome, with G and R on one homolog and g and r on the other. During prophase I of meiosis, homologous chromosomes pair, and nonsister chromatids sometimes exchange segments at a point between the two genes. This crossing over produces chromatids that carry the new combinations Gr and gR.',
      },
      {
        label: '(d)',
        prompt: 'A third gene is on the same chromosome as the body color gene but is located much closer to it than the wing length gene is. Predict how the recombination frequency between the body color gene and this third gene will compare with the value you calculated in part (b). Justify your prediction.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Predicts a lower recombination frequency (less than 20%) and justifies that a crossover is less likely to occur between two genes that are closer together on a chromosome', keywords: ['lower', 'less than 20%', 'closer together', 'crossover less likely', 'less distance'] },
        ],
        sampleAnswer: 'The recombination frequency will be lower than 20%. A crossover can occur at many points along a chromosome, so the shorter the distance between two genes, the less likely it is that a crossover will happen between them. Genes that are closer together are separated by crossing over less often, so fewer recombinant gametes and recombinant offspring are produced.',
      },
    ],
  },
  {
    id: 'bio-short-10',
    type: 'short',
    unit: 6,
    title: 'Gene Expression: From DNA to Polypeptide and the Effects of Mutations',
    prompt: `The sequence below is the complete coding region of the mRNA for a very short polypeptide. It is shown in codons, beginning with the start codon.

5'-AUG GCU UGG AAA GGC UAA-3'

The meanings of the codons needed for this question are shown in the table.

| Codon | Amino acid or signal |
|:---:|:---|
| AUG | Methionine (start) |
| GCU, GCC | Alanine |
| UGG | Tryptophan |
| AAA | Lysine |
| GGC | Glycine |
| UAA, UGA | Stop |

The normal polypeptide is methionine-alanine-tryptophan-lysine-glycine.`,
    totalPoints: 4,
    timeRecommendation: '~10 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Identify the sequence of the DNA template strand that was transcribed to produce the first three codons of the mRNA (AUG GCU UGG). Label the 5\' and 3\' ends.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Identifies the template strand as 3\'-TAC CGA ACC-5\' (equivalently 5\'-CCA AGC CAT-3\'), with the ends labeled correctly', keywords: ['TAC CGA ACC', 'TACCGAACC', 'CCAAGCCAT', "3'", "5'", 'template'] },
        ],
        sampleAnswer: 'The template strand is complementary and antiparallel to the mRNA, with T in place of U:\n\n3\'-TAC CGA ACC-5\'\n\nRead in the 5\' to 3\' direction, this same strand is 5\'-CCA AGC CAT-3\'.',
      },
      {
        label: '(b)',
        prompt: 'A mutation changes the third codon of the mRNA from UGG to UGA. Describe the polypeptide that will be produced from the mutant mRNA.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Describes a shortened polypeptide of only two amino acids (methionine-alanine), because UGA is a stop codon that ends translation early (a nonsense mutation)', keywords: ['stop codon', 'premature', 'shorter', 'two amino acids', 'methionine-alanine', 'nonsense', 'truncated'] },
        ],
        sampleAnswer: 'UGA is a stop codon, so translation ends when the ribosome reaches the third codon. The polypeptide will contain only two amino acids, methionine-alanine, instead of five. It is missing tryptophan, lysine and glycine.',
      },
      {
        label: '(c)',
        prompt: 'A different mutation changes the second codon from GCU to GCC. Explain why this mutation does not change the polypeptide.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Explains that GCU and GCC both code for alanine (the genetic code is redundant, so more than one codon can specify the same amino acid), so the amino acid sequence is unchanged (a silent mutation)', keywords: ['alanine', 'same amino acid', 'redundant', 'degenerate', 'silent mutation', 'more than one codon'] },
        ],
        sampleAnswer: 'GCU and GCC both code for alanine. The genetic code is redundant, which means that most amino acids are specified by more than one codon. Because the mutant codon still specifies alanine, the amino acid sequence of the polypeptide is exactly the same. This is a silent mutation.',
      },
      {
        label: '(d)',
        prompt: 'A third mutation inserts one extra nucleotide immediately after the start codon AUG. Predict the effect of this mutation on the amino acid sequence of the polypeptide. Justify your prediction.',
        maxPoints: 1,
        rubric: [
          { points: 1, description: 'Predicts that the amino acids after methionine will be changed (and the polypeptide may differ in length) and justifies that the insertion shifts the reading frame, so every codon after the insertion is read as a different group of three nucleotides', keywords: ['frameshift', 'reading frame', 'every codon after', 'different amino acids', 'groups of three', 'stop codon'] },
        ],
        sampleAnswer: 'The polypeptide will still begin with methionine, but the amino acids that follow will be different from the normal sequence, and the polypeptide will probably have a different length. The ribosome reads mRNA in groups of three nucleotides starting from AUG. Inserting one nucleotide shifts the reading frame by one position, so every codon after the insertion is made of a different set of three nucleotides. These new codons specify different amino acids, and the normal stop codon UAA is no longer read in frame, so translation ends wherever a stop codon happens to appear in the new frame.',
      },
    ],
  },
]

// ─── Combined export ───────────────────────────────────────────────

export const apBioFRQs: BioFRQ[] = [...longFRQs, ...shortFRQs]

export function getApBioFRQs(): BioFRQ[] {
  return apBioFRQs
}

export function getLongFRQs(): BioFRQ[] {
  return longFRQs
}

export function getShortFRQs(): BioFRQ[] {
  return shortFRQs
}

export function generateFullExamFRQs(pool: BioFRQ[] = apBioFRQs): {
  long: BioFRQ[]
  short: BioFRQ[]
  totalPoints: number
  totalTime: string
} {
  const shuffle = <T>(arr: T[]): T[] => {
    const copy = [...arr]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }

  const selectedLong = shuffle(pool.filter((f) => f.type === 'long')).slice(0, 2)
  const selectedShort = shuffle(pool.filter((f) => f.type === 'short')).slice(0, 4)

  const totalPoints =
    selectedLong.reduce((s, q) => s + q.totalPoints, 0) +
    selectedShort.reduce((s, q) => s + q.totalPoints, 0)

  return { long: selectedLong, short: selectedShort, totalPoints, totalTime: '90 min' }
}
