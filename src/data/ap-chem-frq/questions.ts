/**
 * AP Chemistry FRQ Practice Questions
 * Based on College Board AP Chemistry FRQ format:
 * - 3 long FRQs (10 pts each, ~23 min each)
 * - 4 short FRQs (4 pts each, ~9 min each)
 * Topics span all 9 units, with at least two questions per unit
 * Bank: 7 long + 11 short (two questions in each of the 9 units)
 */

import { shuffleArray } from '@/lib/shuffle-options'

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

export interface ChemFRQ {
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

// ─── Long FRQs (10 points each, ~23 minutes) ────────────────────────

const longFRQs: ChemFRQ[] = [
  {
    id: 'chem-long-1',
    type: 'long',
    unit: 5,
    title: 'Kinetics & Rate Law Determination',
    prompt: `A student performs a series of experiments to determine the rate law for the reaction:

$2\\text{NO}(g) + \\text{Cl}_2(g) \\rightarrow 2\\text{NOCl}(g)$

The initial rate data are shown below:

| Experiment | [NO]$ {}_{0}$ (M) | [$Cl_{2}$]$ {}_{0}$ (M) | Initial Rate (M/s) |
|:---:|:---:|:---:|:---:|
| 1 | 0.10 | 0.10 | 0.18 |
| 2 | 0.10 | 0.20 | 0.36 |
| 3 | 0.20 | 0.10 | 0.72 |`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Determine the order of the reaction with respect to NO. Justify your answer with a calculation using specific experimental data.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Compares experiments 1 and 3 (same [$Cl_{2}$])', keywords: ['experiment 1', 'experiment 3', 'exp 1', 'exp 3', 'constant', 'same'] },
          { points: 1, description: 'Shows the ratio calculation: (0.72/0.18) = $(0.20/0.10)^{n}$ → 4 = $2^{n}$', keywords: ['0.72', '0.18', '0.20', '0.10', 'ratio', '4 = 2'] },
          { points: 1, description: 'Correctly determines order = 2 with respect to NO', keywords: ['second order', 'order 2', 'n = 2', 'n=2', '2nd order'] },
        ],
        sampleAnswer: 'Comparing Experiments 1 and 3 where [$Cl_{2}$] is held constant at 0.10 M:\n\n$Rate_{3}/Rate_{1}$ = (0.72)/(0.18) = 4.0\n[NO]$ {}_{3}$/[NO]$ {}_{1}$ = (0.20)/(0.10) = 2.0\n\nSince 4.0 = $2.0^{n}$, n = 2. The reaction is second order with respect to NO.',
      },
      {
        label: '(b)',
        prompt: 'Determine the order of the reaction with respect to $Cl_{2}$. Justify your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Compares experiments 1 and 2 (same [NO])', keywords: ['experiment 1', 'experiment 2', 'exp 1', 'exp 2'] },
          { points: 1, description: 'Correctly determines order = 1 with respect to $Cl_{2}$', keywords: ['first order', 'order 1', 'm = 1', 'm=1', '1st order'] },
        ],
        sampleAnswer: 'Comparing Experiments 1 and 2 where [NO] is held constant at 0.10 M:\n\n$Rate_{2}/Rate_{1}$ = (0.36)/(0.18) = 2.0\n[$Cl_{2}$]$ {}_{2}$/[$Cl_{2}$]$ {}_{1}$ = (0.20)/(0.10) = 2.0\n\nSince 2.0 = $2.0^{m}$, m = 1. The reaction is first order with respect to $Cl_{2}$.',
      },
      {
        label: '(c)',
        prompt: 'Write the rate law for this reaction and calculate the value of the rate constant, $k$, including units.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Writes correct rate law: Rate = k[NO]$ {}^{2}$[$Cl_{2}$]', keywords: ['rate = k', '[NO]²', '[NO]^2', '[Cl₂]', '[Cl2]'] },
          { points: 1, description: 'Substitutes values and calculates k = 180', keywords: ['180', '1.8'] },
          { points: 1, description: 'Includes correct units: $M^{-2}s^{-1}$ or $L^{2}mol^{-2}s^{-1}$', keywords: ['M⁻²', 'M^-2', 'mol⁻²', 'mol^-2', 'L²', 'L^2', '/M²', '/M^2'] },
        ],
        sampleAnswer: 'Rate = k[NO]$ {}^{2}$[$Cl_{2}$]\n\nUsing Experiment 1:\n0.18 = $k(0.10)^{2}(0.10)$\n0.18 = k(0.001)\nk = 180 $M^{-2}s^{-1}$',
      },
      {
        label: '(d)',
        prompt: 'A student proposes the following two-step mechanism:\n\nStep 1: NO + $Cl_{2}$ → $NOCl_{2}$ (slow)\nStep 2: $NOCl_{2}$ + NO → 2NOCl (fast)\n\nIs this mechanism consistent with the experimentally determined rate law? Justify your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States the mechanism is NOT consistent because the slow step gives Rate = k[NO][$Cl_{2}$], which is overall 2nd order not 3rd order', keywords: ['not consistent', 'inconsistent', 'does not match', 'first order in NO', '[NO][Cl₂]', 'rate = k[NO][Cl2]'] },
          { points: 1, description: 'Explains that the rate law from the slow step should match the experimental rate law', keywords: ['slow step', 'rate-determining', 'rate determining', 'elementary'] },
        ],
        sampleAnswer: 'No. The rate-determining (slow) step is: NO + $Cl_{2}$ → $NOCl_{2}$. For an elementary step, the rate law is determined from the stoichiometry: Rate = $k_{1}$[NO][$Cl_{2}$]. This gives first order in NO, but the experimental rate law shows second order in NO. The mechanism is not consistent with the data.\n\nA consistent mechanism would need [NO]$ {}^{2}$ in the rate-determining step.',
      },
    ],
  },
  {
    id: 'chem-long-2',
    type: 'long',
    unit: 7,
    title: 'Equilibrium & Le Chatelier\'s Principle',
    prompt: `Consider the equilibrium reaction:

$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\qquad \\Delta H° = -92.4 \\text{ kJ/mol}$

A 1.00 L container initially holds 1.00 mol $N_{2}$ and 3.00 mol $H_{2}$ at 500 K. At equilibrium, the concentration of $NH_{3}$ is found to be 0.80 M.`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Set up an ICE table and calculate the equilibrium concentrations of $N_{2}$ and $H_{2}$.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Sets up correct ICE table with proper stoichiometric ratios', keywords: ['ICE', 'initial', 'change', 'equilibrium', '-x', '-3x', '+2x'] },
          { points: 1, description: 'Correctly calculates [$N_{2}$] = 0.60 M (1.00 - 0.40)', keywords: ['0.60', '0.6 M', '1.00 - 0.40'] },
          { points: 1, description: 'Correctly calculates [$H_{2}$] = 1.80 M (3.00 - 1.20)', keywords: ['1.80', '1.8 M', '3.00 - 1.20'] },
        ],
        sampleAnswer: 'ICE Table:\n\n|  | $N_{2}$ | $3H_{2}$ | $2NH_{3}$ |\n|--|-----|------|-------|\n| I | 1.00 | 3.00 | 0 |\n| C | -x | -3x | +2x |\n| E | 1.00-x | 3.00-3x | 2x |\n\nSince [$NH_{3}$] = 0.80 M → 2x = 0.80 → x = 0.40\n\n[$N_{2}$] = 1.00 - 0.40 = 0.60 M\n[$H_{2}$] = 3.00 - 3(0.40) = 1.80 M',
      },
      {
        label: '(b)',
        prompt: 'Calculate the value of the equilibrium constant, $K_c$, at 500 K.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes correct Kc expression: [$NH_{3}$]$ {}^{2}$/([$N_{2}$][$H_{2}$]$ {}^{3}$)', keywords: ['[NH₃]²', '[NH3]^2', '[N₂][H₂]³', '[N2][H2]^3', 'products over reactants'] },
          { points: 1, description: 'Calculates Kc ≈ 0.183 (accepts 0.18-0.19)', keywords: ['0.18', '0.19', '0.183'] },
        ],
        sampleAnswer: 'Kc = [$NH_{3}$]$ {}^{2}$/([$N_{2}$][$H_{2}$]$ {}^{3}$) = $(0.80)^{2}/((0.60)(1.80)^{3})$ = 0.64/(0.60)(5.832) = 0.64/3.499 ≈ 0.183',
      },
      {
        label: '(c)',
        prompt: 'Predict and explain the effect on the equilibrium position if:\n\n(i) The temperature is increased to 700 K\n(ii) Additional $N_{2}$ is added to the container\n(iii) The volume of the container is halved',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Correctly states temperature increase shifts LEFT (exothermic reaction)', keywords: ['shift left', 'shifts left', 'reactants', 'exothermic', 'shift toward', 'reverse'] },
          { points: 1, description: 'Correctly states adding $N_{2}$ shifts RIGHT (toward products)', keywords: ['shift right', 'shifts right', 'products', 'forward', 'more NH₃', 'more NH3'] },
          { points: 1, description: 'Correctly states halving volume shifts RIGHT (fewer moles of gas on product side: 2 vs 4)', keywords: ['shift right', 'shifts right', 'fewer moles', 'less moles', '2 moles', '4 moles', 'pressure'] },
        ],
        sampleAnswer: '(i) Since the reaction is exothermic (ΔH° = -92.4 kJ), increasing temperature shifts equilibrium LEFT toward reactants. Heat can be thought of as a product, so adding heat shifts away from products.\n\n(ii) Adding $N_{2}$ increases [$N_{2}$], making Q < K. The system shifts RIGHT to re-establish equilibrium, producing more $NH_{3}$.\n\n(iii) Halving the volume doubles all concentrations, increasing pressure. The system shifts toward the side with fewer moles of gas. Products: 2 mol gas, Reactants: 4 mol gas. Equilibrium shifts RIGHT.',
      },
      {
        label: '(d)',
        prompt: 'Would Kc change for any of the three perturbations in part (c)? Explain.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States only temperature change affects Kc', keywords: ['only temperature', 'temperature changes K', 'K changes with temperature', 'only (i)'] },
          { points: 1, description: 'Explains that K depends only on temperature, not on concentrations or pressure', keywords: ['only depends on temperature', 'function of temperature', 'concentration does not affect K', 'adding', 'volume'] },
        ],
        sampleAnswer: 'Only perturbation (i) — changing temperature — affects the value of Kc. The equilibrium constant is a function of temperature only. Adding reactants (ii) or changing volume (iii) shifts the equilibrium position but does not change the value of Kc.',
      },
    ],
  },
  {
    id: 'chem-long-3',
    type: 'long',
    unit: 8,
    title: 'Acid-Base Titration & Buffers',
    prompt: `A student titrates 25.0 mL of 0.200 M acetic acid ($\\text{CH}_3\\text{COOH}$, $K_a = 1.8 \\times 10^{-5}$) with 0.200 M NaOH.`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the pH of the acetic acid solution before any NaOH is added.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Sets up Ka expression: Ka = $x^{2}/(0.200-x)$ ≈ $x^{2}/0.200$', keywords: ['Ka =', 'x²', 'x^2', '0.200', '1.8'] },
          { points: 1, description: 'Calculates [$H^{+}$] = $\\sqrt{Ka \\times C}$ = $\\sqrt{1.8\\times 10^{-5} \\times 0.200}$', keywords: ['1.90', '1.9 ×', '0.001897', '0.0019'] },
          { points: 1, description: 'Calculates pH ≈ 2.72', keywords: ['2.72', '2.7'] },
        ],
        sampleAnswer: '$CH_{3}COOH$ ⇌ $CH_{3}COO^{-}$ + $H^{+}$\nKa = [$H^{+}$][$CH_{3}COO^{-}$]/[$CH_{3}COOH$] = $x^{2}/(0.200 - x)$ ≈ $x^{2}/0.200$\n\n$x^{2}$ = $(1.8 \\times 10^{-5})(0.200)$ = $3.6 \\times 10^{-6}$\nx = [$H^{+}$] = $1.90 \\times 10^{-3}$ M\n\npH = $-\\log (1.90 \\times 10^{-3})$ = 2.72',
      },
      {
        label: '(b)',
        prompt: 'Calculate the pH after 12.5 mL of NaOH has been added. Identify the significance of this point in the titration.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Recognizes this is the half-equivalence point (mol NaOH = ½ mol acid)', keywords: ['half-equivalence', 'half equivalence', 'halfway', 'buffer'] },
          { points: 1, description: 'Uses Henderson-Hasselbalch or recognizes pH = pKa at half-equivalence', keywords: ['Henderson', 'pH = pKa', 'pKa', '4.74'] },
          { points: 1, description: 'States pH = pKa = $-\\log (1.8\\times 10^{-5})$ = 4.74', keywords: ['4.74', '4.7'] },
        ],
        sampleAnswer: 'mol $CH_{3}COOH$ initially = 0.0250 L × 0.200 M = $5.00 \\times 10^{-3}$ mol\nmol NaOH added = 0.0125 L × 0.200 M = $2.50 \\times 10^{-3}$ mol\n\nThis is the half-equivalence point — exactly half the acid has been neutralized.\nAt this point, [$CH_{3}COOH$] = [$CH_{3}COO^{-}$], so by Henderson-Hasselbalch:\npH = pKa + log(1) = pKa = $-\\log (1.8 \\times 10^{-5})$ = 4.74\n\nThis is significant because the solution has maximum buffer capacity here.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the volume of NaOH required to reach the equivalence point. Predict whether the pH at the equivalence point will be less than, equal to, or greater than 7. Justify your prediction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates volume = 25.0 mL (equimolar)', keywords: ['25.0', '25 mL', '0.025'] },
          { points: 1, description: 'States pH > 7 because conjugate base $CH_{3}COO^{-}$ hydrolyzes', keywords: ['greater than 7', '> 7', 'above 7', 'basic', 'conjugate base', 'hydroly'] },
        ],
        sampleAnswer: 'Volume NaOH = (mol acid)/(M NaOH) = $(5.00 \\times 10^{-3})/(0.200)$ = 0.0250 L = 25.0 mL\n\nAt equivalence, all $CH_{3}COOH$ has been converted to $CH_{3}COO^{-}$ (acetate), which is the conjugate base of a weak acid. It will hydrolyze (react with water) to produce $OH^{-}$:\n$CH_{3}COO^{-}$ + $H_{2}O$ ⇌ $CH_{3}COOH$ + $OH^{-}$\n\nSo pH > 7.',
      },
      {
        label: '(d)',
        prompt: 'Sketch the titration curve (describe key features) and identify which indicator would be best: methyl orange (pH 3.1–4.4), bromothymol blue (pH 6.0–7.6), or phenolphthalein (pH 8.2–10.0).',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Describes curve: starts ~pH 2.7, buffer region around pKa=4.74, steep rise at equivalence (~pH 8.7), levels off', keywords: ['buffer', 'steep', 'equivalence', '8.7', '8.5', '8.8', 'curve'] },
          { points: 1, description: 'Chooses phenolphthalein because equivalence pH is ~8.7, which falls in its range', keywords: ['phenolphthalein', '8.2', '10.0', 'range'] },
        ],
        sampleAnswer: 'The titration curve starts at pH ≈ 2.72, rises gradually through a buffer region centered at pH 4.74 (the half-equivalence point), then shows a steep rise near the equivalence point where pH jumps sharply to about 8.7. After equivalence, the curve levels off as excess NaOH dominates.\n\nPhenolphthalein (pH 8.2–10.0) is the best indicator because the equivalence point pH ≈ 8.7 falls within its color-change range. Methyl orange would change too early and bromothymol blue would change before the equivalence point.',
      },
    ],
  },

  // Additional long FRQs
  {
    id: 'chem-long-4',
    type: 'long',
    unit: 6,
    title: 'Thermodynamics — Enthalpy, Entropy & Free Energy',
    prompt: `Consider the decomposition of calcium carbonate:

$\\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)$

Use the following thermodynamic data:

| Substance | ΔH°f (kJ/mol) | S° (J/mol·K) |
|:---:|:---:|:---:|
| $CaCO_{3}(s)$ | -1206.9 | 92.9 |
| CaO(s) | -635.1 | 39.7 |
| $CO_{2}(g)$ | -393.5 | 213.7 |`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate ΔH°rxn for this reaction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses ΔH°rxn = ΣΔH°f(products) - ΣΔH°f(reactants)', keywords: ['products', 'reactants', 'ΔH°f', 'formation'] },
          { points: 1, description: 'Calculates ΔH° = (-635.1 + (-393.5)) - (-1206.9) = +178.3 kJ/mol', keywords: ['178', '+178', '178.3'] },
        ],
        sampleAnswer: 'ΔH°rxn = [ΔH°f(CaO) + ΔH°$f(CO_{2})$] - [ΔH°$f(CaCO_{3})$]\n= [(-635.1) + (-393.5)] - [-1206.9]\n= -1028.6 - (-1206.9)\n= +178.3 kJ/mol',
      },
      {
        label: '(b)',
        prompt: 'Calculate ΔS°rxn for this reaction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses ΔS°rxn = ΣS°(products) - ΣS°(reactants)', keywords: ['products', 'reactants', 'S°', 'entropy'] },
          { points: 1, description: 'Calculates ΔS° = (39.7 + 213.7) - (92.9) = +160.5 J/(mol·K)', keywords: ['160', '+160', '160.5'] },
        ],
        sampleAnswer: 'ΔS°rxn = [S°(CaO) + S°$(CO_{2})$] - [S°$(CaCO_{3})$]\n= [39.7 + 213.7] - [92.9]\n= 253.4 - 92.9\n= +160.5 J/(mol·K)',
      },
      {
        label: '(c)',
        prompt: 'Calculate ΔG°rxn at 298 K. Is the reaction spontaneous at this temperature?',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Uses ΔG° = ΔH° - TΔS°', keywords: ['ΔG° = ΔH° - TΔS°', 'Gibbs', 'ΔG ='] },
          { points: 1, description: 'Converts units correctly (ΔS° to kJ) and calculates: 178.3 - 298(0.1605) = +130.5 kJ/mol', keywords: ['130', '0.1605', '47.8', '130.5', '131'] },
          { points: 1, description: 'States reaction is NOT spontaneous at 298 K because ΔG° > 0', keywords: ['not spontaneous', 'nonspontaneous', 'non-spontaneous', 'positive', '> 0'] },
        ],
        sampleAnswer: 'ΔG° = ΔH° - TΔS° = 178.3 kJ - (298 K)(0.1605 kJ/K)\n= 178.3 - 47.8 = +130.5 kJ/mol\n\nSince ΔG° > 0, the reaction is NOT spontaneous at 298 K.',
      },
      {
        label: '(d)',
        prompt: 'At what temperature does this reaction become spontaneous? Explain the physical significance of your answer.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Sets ΔG° = 0: T = ΔH°/ΔS°', keywords: ['ΔG = 0', 'T = ΔH/ΔS', 'T = ΔH°/ΔS°'] },
          { points: 1, description: 'Calculates T = 178300/160.5 ≈ 1111 K (838°C)', keywords: ['1111', '1110', '1100', '838', '840'] },
          { points: 1, description: 'Explains this is the decomposition temperature of limestone / thermal decomposition', keywords: ['decomposition', 'limestone', 'lime', 'kiln', 'above this temperature', 'spontaneous above'] },
        ],
        sampleAnswer: 'Set ΔG° = 0: ΔH° = TΔS°\nT = ΔH°/ΔS° = 178,300 J / 160.5 J/K ≈ 1111 K ≈ 838°C\n\nAbove 1111 K, the TΔS° term exceeds ΔH°, making ΔG° negative (spontaneous). This is the temperature at which limestone $(CaCO_{3})$ thermally decomposes to quicklime (CaO) and $CO_{2}$ — a process used industrially in cement and lime production. Kilns operate above this temperature.',
      },
    ],
  },
  {
    id: 'chem-long-5',
    type: 'long',
    unit: 9,
    title: 'Electrochemistry — Galvanic Cells',
    prompt: `A galvanic cell is constructed using the following half-reactions:

$\\text{Ag}^+(aq) + e^- \\rightarrow \\text{Ag}(s) \\qquad E° = +0.80 \\text{ V}$
$\\text{Zn}^{2+}(aq) + 2e^- \\rightarrow \\text{Zn}(s) \\qquad E° = -0.76 \\text{ V}$

The cell operates at 25°C with [$Ag^{+}$] = 1.0 M and [$Zn^{2+}$] = 1.0 M.`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the balanced overall cell reaction. Identify the anode and cathode, and indicate the direction of electron flow.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Writes balanced equation: Zn(s) + $2Ag^{+}(aq)$ → $Zn^{2+}(aq)$ + 2Ag(s)', keywords: ['Zn', '2Ag⁺', '2Ag+', 'Zn²⁺', 'Zn2+', '2Ag(s)'] },
          { points: 1, description: 'Identifies Zn as anode (oxidation) and Ag as cathode (reduction)', keywords: ['Zn', 'anode', 'Ag', 'cathode'] },
          { points: 1, description: 'States electrons flow from Zn to Ag (anode to cathode)', keywords: ['Zn to Ag', 'anode to cathode', 'zinc to silver'] },
        ],
        sampleAnswer: 'Zn is oxidized (anode): Zn(s) → $Zn^{2+}(aq)$ + $2e^{-}$\n$Ag^{+}$ is reduced (cathode): $2Ag^{+}(aq)$ + $2e^{-}$ → 2Ag(s)\n\nOverall: Zn(s) + $2Ag^{+}(aq)$ → $Zn^{2+}(aq)$ + 2Ag(s)\n\nElectrons flow from Zn (anode) to Ag (cathode) through the external wire.',
      },
      {
        label: '(b)',
        prompt: 'Calculate E°cell and ΔG° for this reaction.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Calculates E°cell = 0.80 - (-0.76) = 1.56 V', keywords: ['1.56', '+1.56'] },
          { points: 1, description: 'Uses ΔG° = -nFE° with n=2', keywords: ['-nFE', 'n = 2', 'n=2', '96485', '96,485'] },
          { points: 1, description: 'Calculates ΔG° = -301 kJ/mol (approximately)', keywords: ['-301', '-300', '-3.01'] },
        ],
        sampleAnswer: 'E°cell = E°cathode - E°anode = 0.80 - (-0.76) = +1.56 V\n\nΔG° = -nFE° = -(2)(96,485 C/mol)(1.56 V)\n= -301,033 J/mol ≈ -301 kJ/mol',
      },
      {
        label: '(c)',
        prompt: 'If the [$Ag^{+}$] is decreased to 0.010 M while [$Zn^{2+}$] remains at 1.0 M, will the cell potential be greater than, less than, or equal to E°cell? Justify your answer without performing a calculation.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States the potential is LESS than E°cell', keywords: ['less than', 'lower', 'decreases', 'smaller'] },
          { points: 1, description: 'Justifies via Q: lowering [$Ag^{+}$] (a reactant) raises Q = [$Zn^{2+}$]/[$Ag^{+}$]$ {}^{2}$ above 1, moving the cell closer to equilibrium, so the driving force (and E) is reduced', keywords: ['Q increases', 'Q > 1', 'closer to equilibrium', 'reactant', 'driving force'] },
        ],
        sampleAnswer: 'The cell potential will be LESS than E°cell. Decreasing [$Ag^{+}$] removes a reactant, so Q = [$Zn^{2+}$]/[$Ag^{+}$]$ {}^{2}$ becomes much greater than 1. With Q > 1 the mixture is closer to equilibrium than at standard conditions, so the thermodynamic driving force for the forward reaction — and therefore the measured cell potential — is smaller than E°cell.',
      },
      {
        label: '(d)',
        prompt: 'Explain what happens to the cell potential as the reaction proceeds. When will the cell "die"?',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States cell potential decreases as reaction proceeds', keywords: ['decrease', 'decreases', 'drops', 'falls', 'lower'] },
          { points: 1, description: 'States cell dies when E = 0 (equilibrium, Q = K)', keywords: ['E = 0', 'equilibrium', 'Q = K', 'Q equals K'] },
        ],
        sampleAnswer: 'As the reaction proceeds, [$Ag^{+}$] decreases and [$Zn^{2+}$] increases. This causes Q to increase, and by the Nernst equation, E decreases. The cell reaches equilibrium (and "dies") when Q = K and E = 0 V. At this point, the driving force for electron transfer is zero.',
      },
    ],
  },
  {
    id: 'chem-long-6',
    type: 'long',
    unit: 5,
    title: 'Kinetics: Integrated Rate Law, Half-Life & Mechanism',
    prompt: `Hydrogen peroxide decomposes in aqueous solution according to the equation:

$2\\text{H}_2\\text{O}_2(aq) \\rightarrow 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g)$

A student adds a small amount of KI(aq) to a solution of $H_{2}O_{2}$ at 25°C and measures [$H_{2}O_{2}$] over time. The concentration of $I^{-}$ stays constant at 0.10 M during the experiment. The data and two calculated columns are shown below:

| Time (s) | [$H_{2}O_{2}$] (M) | ln[$H_{2}O_{2}$] | 1/[$H_{2}O_{2}$] ($M^{-1}$) |
|:---:|:---:|:---:|:---:|
| 0 | 1.000 | 0.000 | 1.00 |
| 200 | 0.741 | -0.300 | 1.35 |
| 400 | 0.549 | -0.600 | 1.82 |
| 600 | 0.407 | -0.899 | 2.46 |
| 800 | 0.301 | -1.201 | 3.32 |`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Determine the order of the reaction with respect to $H_{2}O_{2}$. Justify your answer using the data in the table.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States that the reaction is first order with respect to $H_{2}O_{2}$', keywords: ['first order', 'first-order', '1st order', 'order 1', 'order of 1'] },
          { points: 1, description: 'Justifies with the data: ln[$H_{2}O_{2}$] changes by the same amount (about -0.300) in every 200 s interval, so a plot of ln[$H_{2}O_{2}$] versus time is linear, while [$H_{2}O_{2}$] and 1/[$H_{2}O_{2}$] do not change by constant amounts', keywords: ['ln', 'linear', 'straight line', 'constant', '0.300', '-0.300', 'same amount'] },
        ],
        sampleAnswer: 'The reaction is first order with respect to $H_{2}O_{2}$.\n\nIn each 200 s interval, ln[$H_{2}O_{2}$] decreases by the same amount (about 0.300), so a graph of ln[$H_{2}O_{2}$] versus time is a straight line. That is the test for a first-order reaction.\n\nThe other two columns do not change by constant amounts. [$H_{2}O_{2}$] drops by 0.259, 0.192, 0.142, and 0.106 M, so the reaction is not zero order. 1/[$H_{2}O_{2}$] rises by 0.35, 0.47, 0.64, and 0.86 $M^{-1}$, so the reaction is not second order.',
      },
      {
        label: '(b)',
        prompt: 'Because [$I^{-}$] stays constant, the rate law for this experiment can be written as rate = $k$[$H_{2}O_{2}$]$^{n}$, where $n$ is the order found in part (a). Calculate the value of the rate constant, $k$. Include units.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses the slope of ln[$H_{2}O_{2}$] versus time (slope = -k) or the first-order integrated rate law with data from the table, for example (-1.201 - 0.000)/(800 s - 0 s)', keywords: ['slope', '-k', 'ln', '-1.201', '800', 'kt'] },
          { points: 1, description: 'Calculates k = $1.50 \\times 10^{-3}$ $s^{-1}$ with correct units', keywords: ['1.50 × 10⁻³', '1.50 x 10^-3', '1.5 x 10^-3', '0.00150', '0.0015', 's⁻¹', 's^-1', '1/s', 'per second'] },
        ],
        sampleAnswer: 'For a first-order reaction, ln$[H_{2}O_{2}]_{t}$ = -kt + ln$[H_{2}O_{2}]_{0}$, so the slope of ln[$H_{2}O_{2}$] versus time equals -k.\n\nslope = (-1.201 - 0.000)/(800 s - 0 s) = $-1.50 \\times 10^{-3}$ $s^{-1}$\n\nk = $1.50 \\times 10^{-3}$ $s^{-1}$',
      },
      {
        label: '(c)',
        prompt: 'Calculate the time, in seconds, required for [$H_{2}O_{2}$] to decrease from 1.000 M to 0.125 M under these conditions.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Sets up the first-order integrated rate law, ln(0.125/1.000) = -kt, or recognizes that 0.125 M is reached after three half-lives with $t_{1/2}$ = 0.693/k = 462 s', keywords: ['ln', '0.125', 'half-life', 'half life', 'three half', '3 half', '0.693', '462'] },
          { points: 1, description: 'Calculates t = $1.39 \\times 10^{3}$ s (accepts 1380 to 1390 s)', keywords: ['1386', '1390', '1.39', '1380'] },
        ],
        sampleAnswer: 'ln($[H_{2}O_{2}]_{t}$/$[H_{2}O_{2}]_{0}$) = -kt\nln(0.125/1.000) = $-(1.50 \\times 10^{-3}$ $s^{-1})t$\n-2.079 = $-(1.50 \\times 10^{-3}$ $s^{-1})t$\nt = 1386 s = $1.39 \\times 10^{3}$ s\n\nCheck with half-lives: $t_{1/2}$ = 0.693/k = 0.693/$(1.50 \\times 10^{-3}$ $s^{-1})$ = 462 s. Going from 1.000 M to 0.125 M takes three half-lives (1.000 → 0.500 → 0.250 → 0.125), and 3 × 462 s = 1386 s.',
      },
      {
        label: '(d)',
        prompt: 'The following two-step mechanism is proposed for the reaction:\n\nStep 1: $H_{2}O_{2}$ + $I^{-}$ → $H_{2}O$ + $IO^{-}$ (slow)\nStep 2: $H_{2}O_{2}$ + $IO^{-}$ → $H_{2}O$ + $O_{2}$ + $I^{-}$ (fast)\n\n(i) Identify the catalyst and the intermediate in the mechanism. Justify each choice.\n(ii) Write the rate law that is consistent with the mechanism, and explain why this rate law agrees with the order found in part (a).',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Identifies $I^{-}$ as the catalyst (consumed in step 1 and regenerated in step 2) and $IO^{-}$ as the intermediate (produced in step 1 and consumed in step 2)', keywords: ['I⁻', 'I-', 'iodide', 'catalyst', 'IO⁻', 'IO-', 'intermediate', 'regenerated', 'consumed'] },
          { points: 1, description: 'Writes rate = $k_{1}$[$H_{2}O_{2}$][$I^{-}$] from the slow step (any symbol for the rate constant is acceptable) and explains that [$I^{-}$] is constant, so the rate depends only on [$H_{2}O_{2}$] to the first power', keywords: ['rate = k[H2O2][I-]', 'k[H₂O₂][I⁻]', 'slow step', 'rate-determining', 'rate determining', 'constant', 'first order'] },
        ],
        sampleAnswer: '(i) $I^{-}$ is the catalyst. It is used up in step 1 and formed again in step 2, so it does not appear in the overall equation and is not consumed overall. $IO^{-}$ is the intermediate. It is produced in step 1 and used up in step 2, so it also does not appear in the overall equation.\n\n(ii) The rate law comes from the slow (rate-determining) elementary step: rate = $k_{1}$[$H_{2}O_{2}$][$I^{-}$], where $k_{1}$ is the rate constant of step 1.\n\nBecause $I^{-}$ is regenerated, [$I^{-}$] stays constant at 0.10 M during the experiment. The rate law then becomes rate = k[$H_{2}O_{2}$], where k = $k_{1}$[$I^{-}$] is the constant found in part (b). This is first order in $H_{2}O_{2}$, which agrees with part (a).',
      },
      {
        label: '(e)',
        prompt: 'Answer the following in terms of particle collisions and energy.\n\n(i) When the experiment is repeated at 45°C with the same concentrations, the rate constant is larger. Explain why.\n(ii) When the experiment is repeated at 25°C with no KI added, the reaction is much slower. Explain how the $I^{-}$ ion increases the rate of the reaction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Explains that at the higher temperature the particles have a greater average kinetic energy, so a larger fraction of collisions have energy equal to or greater than the activation energy', keywords: ['kinetic energy', 'fraction', 'activation energy', 'enough energy', 'sufficient energy', 'Ea'] },
          { points: 1, description: 'Explains that the catalyst provides a different reaction pathway (mechanism) with a lower activation energy, so a larger fraction of collisions are successful at the same temperature', keywords: ['lower activation energy', 'lowers the activation energy', 'alternative pathway', 'different pathway', 'different mechanism', 'new pathway'] },
        ],
        sampleAnswer: '(i) At 45°C the particles have a greater average kinetic energy than at 25°C. A larger fraction of the collisions between reactant particles have energy equal to or greater than the activation energy, so a larger fraction of collisions lead to reaction. (The particles also collide slightly more often, but the change in the fraction of collisions with enough energy is the main effect.) This makes the rate constant larger.\n\n(ii) $I^{-}$ gives the reaction a different pathway, the two-step mechanism in part (d), that has a lower activation energy than the pathway without a catalyst. At the same temperature, a larger fraction of collisions have enough energy to get over the lower energy barrier, so the reaction is faster. The catalyst does not change the energy of the particles or the overall energy change of the reaction.',
      },
    ],
  },
  {
    id: 'chem-long-7',
    type: 'long',
    unit: 6,
    title: 'Thermochemistry: Calorimetry, Hess\'s Law & Bond Enthalpies',
    prompt: `A student uses a coffee-cup calorimeter to study the reaction of magnesium metal with hydrochloric acid:

Reaction 1: $\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)$

The student adds 0.243 g of Mg(s) to 100.0 mL of 1.00 M HCl(aq) in the calorimeter. The HCl is in excess and all of the Mg reacts. The data are shown below:

| Measurement | Value |
|:---:|:---:|
| Mass of Mg(s) | 0.243 g |
| Molar mass of Mg | 24.30 g/mol |
| Mass of final solution | 100.0 g |
| Specific heat of solution | 4.18 J/(g·°C) |
| Initial temperature of HCl(aq) | 22.0°C |
| Highest temperature reached | 33.0°C |`,
    totalPoints: 10,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the amount of heat, in joules, absorbed by the solution during the reaction.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses q = mcΔT with ΔT = 33.0°C - 22.0°C = 11.0°C', keywords: ['q = mc', 'mcΔT', 'mcT', '11.0', '4.18', '100.0'] },
          { points: 1, description: 'Calculates q = (100.0 g)(4.18 J/(g·°C))(11.0°C) = $4.60 \\times 10^{3}$ J', keywords: ['4598', '4600', '4.60', '4.6 × 10³', '4.6 x 10^3'] },
        ],
        sampleAnswer: 'ΔT = 33.0°C - 22.0°C = 11.0°C\n\nq = mcΔT = (100.0 g)(4.18 J/(g·°C))(11.0°C) = 4598 J = $4.60 \\times 10^{3}$ J',
      },
      {
        label: '(b)',
        prompt: 'Calculate the enthalpy change of Reaction 1, ΔH, in kJ per mole of Mg reacted. Include the correct sign. Assume that all of the heat released by the reaction is absorbed by the solution.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates moles of Mg: 0.243 g / 24.30 g/mol = 0.0100 mol', keywords: ['0.0100', '0.01 mol', '0.010 mol', '24.30'] },
          { points: 1, description: 'Calculates ΔH = -4.60 kJ / 0.0100 mol = -460 kJ/mol, with a negative sign because the reaction is exothermic', keywords: ['-460', '-459.8', '-4.60 × 10²', '-4.6 x 10^2', 'exothermic', 'negative'] },
        ],
        sampleAnswer: 'mol Mg = 0.243 g / 24.30 g/mol = 0.0100 mol\n\nThe temperature of the solution went up, so the reaction released heat: $q_{rxn}$ = $-q_{solution}$ = -4598 J = -4.60 kJ\n\nΔH = -4.60 kJ / 0.0100 mol = -460 kJ/mol (to three significant figures, $-4.60 \\times 10^{2}$ kJ/mol)',
      },
      {
        label: '(c)',
        prompt: 'The student wants to find the enthalpy change for the reaction Mg(s) + $\\frac{1}{2}O_{2}(g)$ → MgO(s). The student has the following additional information:\n\nReaction 2: MgO(s) + 2HCl(aq) → $MgCl_{2}(aq)$ + $H_{2}O(l)$, ΔH = -148 kJ/mol\nReaction 3: $H_{2}(g)$ + $\\frac{1}{2}O_{2}(g)$ → $H_{2}O(l)$, ΔH = -285.8 kJ/mol\n\nUse your answer to part (b) and the information above to calculate ΔH, in kJ/mol, for the reaction Mg(s) + $\\frac{1}{2}O_{2}(g)$ → MgO(s).',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Combines the equations correctly: Reaction 1 as written, Reaction 2 reversed (sign of ΔH changed to +148 kJ/mol), Reaction 3 as written', keywords: ['reverse', 'reversed', '+148', 'flip', 'Hess', 'add'] },
          { points: 1, description: 'Calculates ΔH = (-460) + (+148) + (-285.8) = -598 kJ/mol (consistent with the answer to part (b))', keywords: ['-598', '-597.8', '-597', '-600'] },
        ],
        sampleAnswer: 'Use Hess\'s law. Keep Reaction 1, reverse Reaction 2, and keep Reaction 3:\n\nMg(s) + 2HCl(aq) → $MgCl_{2}(aq)$ + $H_{2}(g)$, ΔH = -460 kJ/mol\n$MgCl_{2}(aq)$ + $H_{2}O(l)$ → MgO(s) + 2HCl(aq), ΔH = +148 kJ/mol\n$H_{2}(g)$ + $\\frac{1}{2}O_{2}(g)$ → $H_{2}O(l)$, ΔH = -285.8 kJ/mol\n\nHCl(aq), $MgCl_{2}(aq)$, $H_{2}(g)$, and $H_{2}O(l)$ cancel, leaving Mg(s) + $\\frac{1}{2}O_{2}(g)$ → MgO(s).\n\nΔH = (-460) + (+148) + (-285.8) = -597.8 kJ/mol ≈ -598 kJ/mol',
      },
      {
        label: '(d)',
        prompt: 'The coffee cup had no lid, and some heat was lost to the air during the experiment. Because of this heat loss, is the magnitude of the ΔH calculated in part (b) greater than, less than, or equal to the magnitude of the actual ΔH of Reaction 1? Justify your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States that the magnitude of the calculated ΔH is less than the magnitude of the actual ΔH', keywords: ['less than', 'smaller', 'too small', 'lower', 'too low', 'underestimate'] },
          { points: 1, description: 'Justifies: heat lost to the air makes the highest temperature reached (and so ΔT) smaller than it should be, so the calculated q = mcΔT, and the ΔH found from it, is too small in magnitude', keywords: ['ΔT', 'temperature change', 'final temperature', 'highest temperature', 'smaller q', 'q is smaller', 'less heat', 'not absorbed', 'not all'] },
        ],
        sampleAnswer: 'The magnitude of the calculated ΔH is less than the magnitude of the actual ΔH.\n\nSome of the heat released by the reaction went into the air and not into the solution, so the highest temperature reached was lower than it would have been with no heat loss. The measured ΔT is too small, which makes the calculated q = mcΔT too small. Since ΔH is calculated from q divided by the moles of Mg, its magnitude is also too small.',
      },
      {
        label: '(e)',
        prompt: 'Average bond enthalpies are given below:\n\nH-H: 436 kJ/mol\nO=O: 498 kJ/mol\nO-H: 463 kJ/mol\n\n(i) Use the bond enthalpies to estimate ΔH, in kJ/mol, for the reaction $H_{2}(g)$ + $\\frac{1}{2}O_{2}(g)$ → $H_{2}O(g)$.\n(ii) The value in part (e)(i) is for the formation of gaseous water. Explain why the ΔH of Reaction 3, which forms liquid water, is more negative.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates ΔH = (bonds broken) - (bonds formed) = [436 + $\\frac{1}{2}$(498)] - [2(463)] = 685 - 926 = -241 kJ/mol', keywords: ['-241', '685', '926', 'bonds broken', 'bonds formed'] },
          { points: 1, description: 'Explains that energy is released when $H_{2}O(g)$ condenses to $H_{2}O(l)$ because intermolecular attractions (hydrogen bonds) form between water molecules, so forming the liquid releases more energy than forming the gas', keywords: ['condens', 'intermolecular', 'hydrogen bond', 'vaporiz', 'gas to liquid', 'releases', 'released'] },
        ],
        sampleAnswer: '(i) Bonds broken: one H-H bond and one half of an O=O bond: 436 + $\\frac{1}{2}$(498) = 685 kJ\nBonds formed: two O-H bonds: 2(463) = 926 kJ\n\nΔH = (energy of bonds broken) - (energy of bonds formed) = 685 - 926 = -241 kJ/mol\n\n(ii) Reaction 3 forms $H_{2}O(l)$ and not $H_{2}O(g)$. When gaseous water condenses to liquid water, intermolecular attractions (mainly hydrogen bonds) form between the water molecules, and this releases additional energy. Forming one mole of liquid water therefore releases more energy than forming one mole of gaseous water, so ΔH is more negative (-285.8 kJ/mol compared with about -241 kJ/mol).',
      },
    ],
  },
]

// ─── Short FRQs (4 points each, ~9 minutes) ─────────────────────────

const shortFRQs: ChemFRQ[] = [
  {
    id: 'chem-short-1',
    type: 'short',
    unit: 1,
    title: 'Periodic Trends',
    prompt: 'Consider the elements Na, Mg, Al, and Si in Period 3 of the periodic table.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Rank these elements in order of increasing first ionization energy. Justify your ranking in terms of atomic structure.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Correct order: Na < Mg < Al < Si (or notes Al anomaly: Na < Al < Mg < Si)', keywords: ['Na < Mg', 'Na < Al', 'Si', 'increasing'] },
          { points: 1, description: 'Justifies with increasing nuclear charge and same shielding across a period', keywords: ['nuclear charge', 'effective nuclear charge', 'Zeff', 'shielding', 'protons'] },
        ],
        sampleAnswer: 'Na < Al < Mg < Si\n\nGenerally, ionization energy increases across a period due to increasing nuclear charge (more protons) with similar shielding. However, Al $(3p^{1})$ has slightly lower IE than Mg $(3s^{2})$ because the single 3p electron is easier to remove than a $3s^{2}$ paired electron. Si has the highest IE of the four.',
      },
      {
        label: '(b)',
        prompt: 'Explain why the second ionization energy of Na is dramatically higher than its first ionization energy.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States removing the second electron breaks into the noble gas core / inner shell', keywords: ['noble gas', 'core', 'inner shell', '2p', 'neon'] },
          { points: 1, description: 'Explains core electrons experience much greater effective nuclear charge / much closer to nucleus', keywords: ['effective nuclear charge', 'Zeff', 'closer', 'tightly held', 'much more energy'] },
        ],
        sampleAnswer: 'Na has the electron configuration [Ne]$3s^{1}$. The first electron removed is the lone 3s valence electron. The second electron must be removed from the 2p subshell (the neon core). Core electrons are much closer to the nucleus and experience a much higher effective nuclear charge because there is far less shielding. This requires dramatically more energy.',
      },
    ],
  },
  {
    id: 'chem-short-2',
    type: 'short',
    unit: 2,
    title: 'Lewis Structures & VSEPR',
    prompt: 'Consider the molecule $XeF_{4}$.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Draw the Lewis structure of $XeF_{4}$. Include all lone pairs.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Shows Xe bonded to 4 F atoms with 2 lone pairs on Xe', keywords: ['4 F', 'four F', '2 lone pairs', 'two lone pairs', '6 electron groups', '4 bonds'] },
          { points: 1, description: 'Shows correct total electron count: 36 valence electrons', keywords: ['36', 'valence', 'expanded octet'] },
        ],
        sampleAnswer: 'Xe: 8 valence $e^{-}$, 4F × 7 = 28 valence $e^{-}$. Total = 36 valence electrons.\n\nXe is the central atom with 4 single bonds to F (8 $e^{-}$ in bonds). Each F has 3 lone pairs $(24 e^{-})$. Remaining 4 $e^{-}$ = 2 lone pairs on Xe.\n\nXe has an expanded octet with 6 electron groups (4 bonding + 2 lone pairs).',
      },
      {
        label: '(b)',
        prompt: 'Determine the electron geometry and molecular geometry of $XeF_{4}$. Is the molecule polar or nonpolar? Explain.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Electron geometry: octahedral; Molecular geometry: square planar', keywords: ['octahedral', 'square planar'] },
          { points: 1, description: 'Nonpolar because the bond dipoles cancel due to symmetric arrangement', keywords: ['nonpolar', 'non-polar', 'cancel', 'symmetric', 'no net dipole'] },
        ],
        sampleAnswer: 'With 6 electron groups around Xe, the electron geometry is octahedral. The 2 lone pairs are positioned opposite each other (to minimize repulsion), giving a molecular geometry of square planar.\n\n$XeF_{4}$ is nonpolar. In the square planar arrangement, the four Xe-F bond dipoles are symmetric and cancel out, resulting in no net dipole moment.',
      },
    ],
  },
  {
    id: 'chem-short-3',
    type: 'short',
    unit: 3,
    title: 'Intermolecular Forces',
    prompt: 'Explain the following observation in terms of intermolecular forces.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'The boiling point of HF (19.5°C) is much higher than the boiling point of HCl (-85°C), even though HCl has a greater molar mass.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Identifies hydrogen bonding in HF', keywords: ['hydrogen bond', 'H-bond', 'hydrogen-bond'] },
          { points: 1, description: 'Explains F is highly electronegative, creating strong H-bonds; HCl only has dipole-dipole', keywords: ['electronegativ', 'F', 'fluorine', 'dipole-dipole', 'dipole dipole', 'stronger'] },
        ],
        sampleAnswer: 'HF exhibits hydrogen bonding because F is highly electronegative (3.98) and small, creating a very polar H-F bond. The H can form strong hydrogen bonds with the lone pairs on F of neighboring molecules. HCl only has dipole-dipole interactions (H-bonds require N, O, or F). Hydrogen bonds are much stronger than regular dipole-dipole forces, so HF has a much higher boiling point despite its lower molar mass.',
      },
      {
        label: '(b)',
        prompt: 'Ethanol ($C_{2}H_{5}OH$, MW = 46) is miscible with water, but diethyl ether ($C_{2}H_{5}OC_{2}H_{5}$, MW = 74) has limited solubility in water. Explain.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Ethanol has an O-H group that can hydrogen bond with water', keywords: ['O-H', 'OH', 'hydrogen bond', 'H-bond'] },
          { points: 1, description: 'Ether has no O-H group; it can only accept H-bonds, and its larger nonpolar portion dominates', keywords: ['no O-H', 'cannot donate', 'nonpolar', 'hydrophobic', 'like dissolves like'] },
        ],
        sampleAnswer: 'Ethanol has an -OH group that can both donate and accept hydrogen bonds with water molecules — it acts as both H-bond donor and acceptor. This makes it fully miscible with water ("like dissolves like").\n\nDiethyl ether lacks an O-H group. While the oxygen can accept hydrogen bonds, it cannot donate them. Additionally, ether has a much larger nonpolar hydrocarbon portion, making it predominantly hydrophobic. The limited H-bonding cannot overcome the unfavorable interactions of the large nonpolar region with water.',
      },
    ],
  },
  {
    id: 'chem-short-4',
    type: 'short',
    unit: 4,
    title: 'Types of Chemical Reactions',
    prompt: 'For each of the following, write the balanced net ionic equation and identify the reaction as acid-base, oxidation-reduction, or precipitation.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Aqueous solutions of lead(II) nitrate and potassium iodide are mixed, and a bright yellow precipitate of lead(II) iodide forms.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes correct net ionic equation: $Pb^{2+}(aq)$ + $2I^{-}(aq)$ → $PbI_{2}(s)$', keywords: ['Pb²⁺', 'Pb2+', '2I⁻', '2I-', 'PbI₂', 'PbI2'] },
          { points: 1, description: 'Identifies as a precipitation reaction', keywords: ['precipitation', 'precipitate', 'insoluble', 'solid forms'] },
        ],
        sampleAnswer: '$Pb(NO_{3})_{2}(aq)$ + 2KI(aq) → $PbI_{2}(s)$ + $2KNO_{3}(aq)$\n\nNet ionic: $Pb^{2+}(aq)$ + $2I^{-}(aq)$ → $PbI_{2}(s)$\n\nThis is a precipitation reaction. $PbI_{2}$ is insoluble and forms a bright yellow precipitate.',
      },
      {
        label: '(b)',
        prompt: 'Solid zinc is placed in a solution of copper(II) sulfate.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes correct net ionic equation: Zn(s) + $Cu^{2+}(aq)$ → $Zn^{2+}(aq)$ + Cu(s)', keywords: ['Zn(s)', 'Cu²⁺', 'Cu2+', 'Zn²⁺', 'Zn2+', 'Cu(s)'] },
          { points: 1, description: 'Identifies as an oxidation-reduction (redox) reaction', keywords: ['redox', 'oxidation-reduction', 'electron transfer', 'oxidized', 'reduced'] },
        ],
        sampleAnswer: 'Zn(s) + $CuSO_{4}(aq)$ → $ZnSO_{4}(aq)$ + Cu(s)\n\nNet ionic: Zn(s) + $Cu^{2+}(aq)$ → $Zn^{2+}(aq)$ + Cu(s)\n\nThis is an oxidation-reduction (redox) reaction. Zn is oxidized (0 → +2) and $Cu^{2+}$ is reduced (+2 → 0).',
      },
    ],
  },
  {
    id: 'chem-short-5',
    type: 'short',
    unit: 4,
    title: 'Stoichiometry & Limiting Reagent',
    prompt: 'When 5.00 g of aluminum reacts with 10.0 g of chlorine gas to form aluminum chloride:',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the balanced equation and determine the limiting reagent.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes balanced equation: 2Al + $3Cl_{2}$ → $2AlCl_{3}$', keywords: ['2Al', '3Cl₂', '3Cl2', '2AlCl₃', '2AlCl3'] },
          { points: 1, description: 'Identifies $Cl_{2}$ as limiting reagent with correct calculation', keywords: ['Cl₂', 'Cl2', 'limiting', 'chlorine'] },
        ],
        sampleAnswer: '2Al(s) + $3Cl_{2}(g)$ → $2AlCl_{3}(s)$\n\nMoles Al = 5.00 g / 26.98 g/mol = 0.1853 mol\nMoles $Cl_{2}$ = 10.0 g / 70.90 g/mol = 0.1410 mol\n\nMol ratio needed: 3 mol $Cl_{2}$ / 2 mol Al = 1.5\nActual ratio: 0.1410/0.1853 = 0.761\n\nSince 0.761 < 1.5, $Cl_{2}$ is the limiting reagent.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the theoretical yield of $AlCl_{3}$ in grams and the mass of excess reagent remaining.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates theoretical yield: ~12.5 g $AlCl_{3}$', keywords: ['12.5', '12.6', '12.53'] },
          { points: 1, description: 'Calculates excess Al remaining: ~2.46 g', keywords: ['2.46', '2.47', '2.5'] },
        ],
        sampleAnswer: 'From limiting reagent $(Cl_{2})$:\nmol $AlCl_{3}$ = 0.1410 mol $Cl_{2}$ × (2 mol $AlCl_{3}$ / 3 mol $Cl_{2}$) = 0.09400 mol\n\nTheoretical yield = 0.09400 mol × 133.34 g/mol = 12.53 g $AlCl_{3}$\n\nAl consumed = 0.09400 mol $AlCl_{3}$ × (2 mol Al / 2 mol $AlCl_{3}$) × 26.98 g/mol = 2.54 g\nExcess Al remaining = 5.00 - 2.54 = 2.46 g',
      },
    ],
  },
  {
    id: 'chem-short-6',
    type: 'short',
    unit: 8,
    title: 'Buffer Solutions',
    prompt: 'A buffer solution is prepared by mixing 0.300 mol of $NH_{3}$ with 0.200 mol of $NH_{4}Cl$ in 1.00 L of solution. ($K_b$ for $NH_{3}$ = $1.8 \\times 10^{-5}$)',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the pH of this buffer solution.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses Henderson-Hasselbalch (pOH version or converts to Ka)', keywords: ['Henderson', 'pOH', 'pKb', 'log'] },
          { points: 1, description: 'Calculates pH ≈ 9.43', keywords: ['9.43', '9.4'] },
        ],
        sampleAnswer: 'pKb = $-\\log (1.8 \\times 10^{-5})$ = 4.74\npOH = pKb + log([$NH_{4}^{+}$]/[$NH_{3}$]) = 4.74 + log(0.200/0.300) = 4.74 + (-0.176) = 4.57\npH = 14.00 - 4.57 = 9.43',
      },
      {
        label: '(b)',
        prompt: 'A student adds a few drops of 1.0 M HCl to this buffer. Write the net ionic equation for the reaction that occurs, and explain, using the ratio of the conjugate acid-base pair, why the pH of the buffer changes only slightly.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes the net ionic equation: $NH_{3}$ + $H_{3}O^{+}$ → $NH_{4}^{+}$ + $H_{2}O$ (or $NH_{3}$ + $H^{+}$ → $NH_{4}^{+}$)', keywords: ['NH₃ + H₃O⁺', 'NH3 + H3O+', 'NH3 + H+', 'NH₃ + H⁺', 'NH4+', 'NH₄⁺'] },
          { points: 1, description: 'Explains that a small amount of added acid converts only a little $NH_{3}$ to $NH_{4}^{+}$, so the ratio [$NH_{4}^{+}$]/[$NH_{3}$] (and therefore the pH from the Henderson-Hasselbalch relationship) changes only slightly', keywords: ['ratio', 'slightly', 'small', 'Henderson', 'resist', 'consumed', 'neutralize'] },
        ],
        sampleAnswer: 'Net ionic equation: $NH_{3}(aq)$ + $H_{3}O^{+}(aq)$ → $NH_{4}^{+}(aq)$ + $H_{2}O(l)$\n\nThe added $H_{3}O^{+}$ is consumed by the weak base $NH_{3}$ instead of remaining in solution. Because only a few drops of acid are added, only a small amount of $NH_{3}$ is converted to $NH_{4}^{+}$; the buffer still contains 0.300 mol and 0.200 mol of the pair, so the ratio [$NH_{4}^{+}$]/[$NH_{3}$] barely changes. Since the pH of a buffer depends on pKa and this ratio, the pH changes only slightly.',
      },
    ],
  },
  {
    id: 'chem-short-7',
    type: 'short',
    unit: 9,
    title: 'Electrolysis',
    prompt: 'An electrolytic cell is used to plate silver from a solution of $AgNO_{3}$.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the half-reaction that occurs at the cathode. Explain why silver is deposited at the cathode and not the anode.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes cathode half-reaction: $Ag^{+}(aq)$ + $e^{-}$ → Ag(s)', keywords: ['Ag⁺', 'Ag+', 'e⁻', 'e-', 'Ag(s)', 'cathode'] },
          { points: 1, description: 'Explains reduction occurs at cathode; $Ag^{+}$ gains electrons', keywords: ['reduction', 'cathode', 'gain', 'electron'] },
        ],
        sampleAnswer: 'Cathode: $Ag^{+}(aq)$ + $e^{-}$ → Ag(s)\n\nSilver is deposited at the cathode because reduction (gain of electrons) occurs at the cathode. $Ag^{+}$ ions migrate to the cathode where they gain electrons from the external circuit, forming solid silver metal.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the mass of silver deposited if a current of 2.50 A flows for 1.00 hour. (F = 96,485 C/mol, Ag = 107.87 g/mol)',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates charge: Q = It = 2.50 × 3600 = 9000 C, then mol $e^{-}$ = 9000/96485', keywords: ['9000', '96485', '0.09327', '0.0933'] },
          { points: 1, description: 'Calculates mass ≈ 10.1 g Ag (mol Ag = mol $e^{-}$ since n=1)', keywords: ['10.1', '10.0', '10.06'] },
        ],
        sampleAnswer: 'Q = I × t = 2.50 A × 3600 s = 9000 C\nmol $e^{-}$ = Q/F = 9000/96,485 = 0.09327 mol\n\nSince $Ag^{+}$ + $e^{-}$ → Ag, mol Ag = mol $e^{-}$ = 0.09327 mol\nMass Ag = 0.09327 × 107.87 = 10.1 g',
      },
    ],
  },
  {
    id: 'chem-short-8',
    type: 'short',
    unit: 7,
    title: 'Solubility Equilibrium',
    prompt: 'The $K_{sp}$ of $PbCl_{2}$ at 25°C is $1.7 \\times 10^{-5}$.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the dissolution equation and the $K_{sp}$ expression. Calculate the molar solubility of $PbCl_{2}$ in pure water.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes Ksp = [$Pb^{2+}$][$Cl^{-}$]$ {}^{2}$ and dissolution equation', keywords: ['Ksp', '[Pb²⁺][Cl⁻]²', '[Pb2+][Cl-]^2', 'PbCl₂', 'Pb²⁺', '2Cl⁻'] },
          { points: 1, description: 'Calculates molar solubility s ≈ 0.016 M using $4s^{3}$ = Ksp', keywords: ['0.016', '0.0162', '1.6 × 10⁻²', '4s³', '4s^3'] },
        ],
        sampleAnswer: '$PbCl_{2}(s)$ ⇌ $Pb^{2+}(aq)$ + $2Cl^{-}(aq)$\nKsp = [$Pb^{2+}$][$Cl^{-}$]$ {}^{2}$ = $(s)(2s)^{2}$ = $4s^{3}$\n\n$_{4}s^{3}$ = $1.7 \\times 10^{-5}$\n$s^{3}$ = $4.25 \\times 10^{-6}$\ns = 0.0162 M',
      },
      {
        label: '(b)',
        prompt: 'Would the molar solubility of $PbCl_{2}$ increase, decrease, or stay the same in a 0.10 M NaCl solution? Justify your answer quantitatively.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'States solubility DECREASES due to common ion effect', keywords: ['decrease', 'common ion', 'less soluble'] },
          { points: 1, description: 'Shows calculation with [$Cl^{-}$] = 0.10+2s ≈ 0.10, giving s ≈ $1.7 \\times 10^{-3}$ M', keywords: ['1.7 × 10⁻³', '1.7 × 10^-3', '0.0017', '0.10'] },
        ],
        sampleAnswer: 'The solubility DECREASES due to the common ion effect. NaCl provides $Cl^{-}$ ions.\n\nKsp = [$Pb^{2+}$][$Cl^{-}$]$ {}^{2}$ = $(s)(0.10 + 2s)^{2}$\n\nSince s << 0.10: $(s)(0.10)^{2}$ = $1.7 \\times 10^{-5}$\ns = $1.7 \\times 10^{-5}$ / 0.010 = $1.7 \\times 10^{-3}$ M\n\nThis is about 10× less soluble than in pure water (0.016 M vs 0.0017 M).',
      },
    ],
  },
  {
    id: 'chem-short-9',
    type: 'short',
    unit: 1,
    title: 'Mass Spectrum & Empirical Formula',
    prompt: `The mass spectrum of a pure sample of an unknown element X shows exactly two peaks. The data are shown below:

| Peak | Mass (amu) | Relative Abundance (%) |
|:---:|:---:|:---:|
| 1 | 62.93 | 69.15 |
| 2 | 64.93 | 30.85 |`,
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the average atomic mass of element X, and identify element X.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates the weighted average: (62.93)(0.6915) + (64.93)(0.3085) = 63.55 amu', keywords: ['63.55', '63.5', '0.6915', '0.3085', '43.52', '20.03'] },
          { points: 1, description: 'Identifies element X as copper (Cu), consistent with the calculated average atomic mass', keywords: ['copper', 'Cu'] },
        ],
        sampleAnswer: 'Average atomic mass = (62.93 amu)(0.6915) + (64.93 amu)(0.3085)\n= 43.52 amu + 20.03 amu\n= 63.55 amu\n\nThe element with an average atomic mass of 63.55 amu on the periodic table is copper, Cu.',
      },
      {
        label: '(b)',
        prompt: 'A student has a 2.000 g sample of a pure compound that contains only element X and oxygen. The student heats the sample in a stream of hydrogen gas, which removes all of the oxygen and leaves 1.776 g of pure X. Determine the empirical formula of the compound. Use your answer to part (a) for the molar mass of X. The molar mass of O is 16.00 g/mol.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates the moles of each element: mass of O = 2.000 g - 1.776 g = 0.224 g, so 0.0140 mol O, and 1.776 g / 63.55 g/mol = 0.02795 mol X', keywords: ['0.224', '0.0140', '0.014 mol', '0.02795', '0.0279', '0.0280'] },
          { points: 1, description: 'Finds the mole ratio X : O = 2 : 1 and writes the empirical formula $Cu_{2}O$ (or $X_{2}O$)', keywords: ['Cu₂O', 'Cu2O', 'X₂O', 'X2O', '2:1', '2 : 1', '2 to 1'] },
        ],
        sampleAnswer: 'Mass of O = 2.000 g - 1.776 g = 0.224 g\n\nmol O = 0.224 g / 16.00 g/mol = 0.0140 mol\nmol Cu = 1.776 g / 63.55 g/mol = 0.02795 mol\n\nMole ratio Cu : O = 0.02795 / 0.0140 = 2.00 : 1\n\nThe empirical formula is $Cu_{2}O$.',
      },
    ],
  },
  {
    id: 'chem-short-10',
    type: 'short',
    unit: 2,
    title: 'Ionic Bonding & Formal Charge',
    prompt: 'Answer the following questions about bonding in ionic solids and in a polyatomic ion.',
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'NaF and MgO are ionic solids with the same crystal structure. The melting point of NaF is 993°C and the melting point of MgO is 2852°C. The ionic radii are: $Na^{+}$ = 102 pm, $F^{-}$ = 133 pm, $Mg^{2+}$ = 72 pm, $O^{2-}$ = 140 pm.\n\nUsing Coulomb\'s law, explain why MgO has a much higher melting point than NaF.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Compares the ions: the charges in MgO (2+ and 2-) are greater in magnitude than the charges in NaF (1+ and 1-). Noting that the distance between ion centers in MgO (212 pm) is slightly smaller than in NaF (235 pm) supports the answer but is not required', keywords: ['2+', '2-', 'charge', 'greater charge', 'higher charge', '212', '235', 'distance', 'radius', 'radii'] },
          { points: 1, description: 'Links to Coulomb\'s law and melting: the force of attraction between ions increases as the charges increase (and as the distance decreases), so the attractions in MgO are stronger and more energy is needed to separate the ions', keywords: ['Coulomb', 'stronger', 'attraction', 'more energy', 'lattice energy', 'electrostatic'] },
        ],
        sampleAnswer: 'By Coulomb\'s law, the force of attraction between two ions is proportional to the product of their charges and gets weaker as the distance between them increases.\n\nIn MgO the ions have charges of 2+ and 2-. In NaF the ions have charges of 1+ and 1-. The product of the charges is four times as large in MgO. The distance between the centers of the ions is also a little smaller in MgO (72 + 140 = 212 pm) than in NaF (102 + 133 = 235 pm).\n\nBoth factors make the attractions between ions stronger in MgO, and the charge difference is the main factor. More energy is needed to overcome these attractions so that the ions can move past each other, so MgO melts at a much higher temperature.',
      },
      {
        label: '(b)',
        prompt: 'Two possible Lewis structures for the cyanate ion, $OCN^{-}$, are described below. In both structures the atoms are connected in the order O, C, N, and every atom has a complete octet.\n\nStructure A: a single bond between O and C and a triple bond between C and N. O has three lone pairs, C has no lone pairs, and N has one lone pair.\nStructure B: a triple bond between O and C and a single bond between C and N. O has one lone pair, C has no lone pairs, and N has three lone pairs.\n\n(i) Determine the formal charge on each atom in Structure A and in Structure B.\n(ii) Identify the structure that is the better representation of the bonding in $OCN^{-}$. Justify your choice using formal charges.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Gives correct formal charges. Structure A: O = -1, C = 0, N = 0. Structure B: O = +1, C = 0, N = -2', keywords: ['-1', '+1', '-2', 'O = -1', 'N = -2', 'O = +1', 'formal charge'] },
          { points: 1, description: 'Chooses Structure A because its formal charges are closer to zero and its negative formal charge is on oxygen, the most electronegative atom (Structure B puts a positive formal charge on oxygen)', keywords: ['Structure A', 'closer to zero', 'smaller formal charge', 'smallest formal charge', 'minimize', 'electronegative', 'negative charge on O', 'negative formal charge on O'] },
        ],
        sampleAnswer: 'Formal charge = (valence electrons) - (lone pair electrons) - (number of bonds)\n\n(i) Structure A:\nO: 6 - 6 - 1 = -1\nC: 4 - 0 - 4 = 0\nN: 5 - 2 - 3 = 0\n\nStructure B:\nO: 6 - 2 - 3 = +1\nC: 4 - 0 - 4 = 0\nN: 5 - 6 - 1 = -2\n\nIn each structure the formal charges add up to -1, the charge of the ion.\n\n(ii) Structure A is the better representation. Its formal charges are closer to zero (only one atom has a formal charge, and it is -1), and the negative formal charge is on oxygen, the most electronegative atom in the ion. Structure B has larger formal charges (+1 and -2) and puts a positive formal charge on oxygen, the most electronegative atom.',
      },
    ],
  },
  {
    id: 'chem-short-11',
    type: 'short',
    unit: 3,
    title: 'Spectrophotometry & the Beer-Lambert Law',
    prompt: `A student uses a spectrophotometer to find the concentration of $Co^{2+}(aq)$ in a pink solution of cobalt(II) nitrate. The student measures the absorbance of four standard solutions at 510 nm in a cuvette with a path length of 1.00 cm. The data are shown below:

| Standard | [$Co^{2+}$] (M) | Absorbance at 510 nm |
|:---:|:---:|:---:|
| 1 | 0.0200 | 0.102 |
| 2 | 0.0400 | 0.204 |
| 3 | 0.0600 | 0.306 |
| 4 | 0.0800 | 0.408 |

The student then pipets 10.00 mL of a stock solution of unknown concentration into a 50.00 mL volumetric flask and adds distilled water to the mark. The absorbance of this diluted solution, measured in the same cuvette at 510 nm, is 0.255.`,
    totalPoints: 4,
    timeRecommendation: '~9 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate [$Co^{2+}$] in the diluted solution.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses the standards to find the proportionality between absorbance and concentration: slope = 0.102/0.0200 M = 5.10 $M^{-1}$ (molar absorptivity = 5.10 $M^{-1}cm^{-1}$), or sets up an equivalent proportion', keywords: ['5.10', '5.1', 'slope', 'A = εbc', 'A = abc', 'Beer', 'proportional', 'molar absorptivity'] },
          { points: 1, description: 'Calculates [$Co^{2+}$] = 0.255 / 5.10 $M^{-1}$ = 0.0500 M', keywords: ['0.0500', '0.050 M', '0.05 M', '5.00 × 10⁻²', '5.00 x 10^-2'] },
        ],
        sampleAnswer: 'By the Beer-Lambert law, A = εbc, so absorbance is directly proportional to concentration. From the standards:\n\nslope = A/c = 0.102 / 0.0200 M = 5.10 $M^{-1}$ (the same for all four standards, so ε = 5.10 $M^{-1}cm^{-1}$ with b = 1.00 cm)\n\nFor the diluted solution:\n[$Co^{2+}$] = A/slope = 0.255 / 5.10 $M^{-1}$ = 0.0500 M',
      },
      {
        label: '(b)',
        prompt: '(i) Calculate [$Co^{2+}$] in the original stock solution.\n(ii) Just before measuring the diluted solution, the student rinsed the cuvette with distilled water and did not dry it, so a few drops of water were still inside the cuvette when the diluted solution was added. Will the stock concentration that the student calculates be greater than, less than, or equal to the actual stock concentration? Justify your answer.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Calculates the stock concentration with the dilution relationship: (0.0500 M)(50.00 mL) / (10.00 mL) = 0.250 M', keywords: ['0.250', '0.25 M', 'M1V1', 'M₁V₁', '50.00', '10.00', 'factor of 5', '5 times'] },
          { points: 1, description: 'States that the calculated concentration will be less than the actual concentration, because the water in the cuvette dilutes the sample, which lowers the measured absorbance and so the concentration calculated from it', keywords: ['less than', 'too low', 'lower', 'dilute', 'diluted', 'lower absorbance', 'absorbance decreases', 'smaller absorbance'] },
        ],
        sampleAnswer: '(i) $M_{1}V_{1}$ = $M_{2}V_{2}$\n$M_{1}$(10.00 mL) = (0.0500 M)(50.00 mL)\n$M_{1}$ = 0.250 M\n\n(ii) The calculated stock concentration will be less than the actual stock concentration. The drops of water left in the cuvette dilute the sample in the cuvette, so [$Co^{2+}$] in the light path is lower than it should be. Because absorbance is directly proportional to concentration, the measured absorbance is too low. The concentration of the diluted solution found from that absorbance is too low, and so is the stock concentration calculated from it.',
      },
    ],
  },
]

// ─── Exports ─────────────────────────────────────────────────────────

export function getAllFRQs(): ChemFRQ[] {
  return [...longFRQs, ...shortFRQs]
}

export function getLongFRQs(): ChemFRQ[] {
  return longFRQs
}

export function getShortFRQs(): ChemFRQ[] {
  return shortFRQs
}

export function generateFullExamFRQs(): { long: ChemFRQ[]; short: ChemFRQ[] } {
  // AP exam has 3 long + 4 short
  const shuffledLong = shuffleArray(longFRQs).slice(0, 3)
  const shuffledShort = shuffleArray(shortFRQs).slice(0, 4)
  return { long: shuffledLong, short: shuffledShort }
}

export function getFRQsByUnit(unit: number): ChemFRQ[] {
  return [...longFRQs, ...shortFRQs].filter(q => q.unit === unit)
}
