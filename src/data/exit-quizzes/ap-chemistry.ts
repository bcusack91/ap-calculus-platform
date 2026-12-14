/**
 * AP Chemistry Exit Quiz Question Pool
 *
 * Covers all major AP Chemistry domains.
 * Each question is tagged with:
 *  - `domain`     : broad diagnostic domain (matches APChemDomain.id)
 *  - `topicSlug`  : specific DB topic slug for remediation recommendations
 *  - `formSet`    : 'A' | 'B' | 'both' — which diagnostic form may use this question
 */

import { relevantPool } from './relevance-fallback'
import { shuffleArray } from '@/lib/shuffle-options'
import { drawWithTrackMix } from './track-mix'
export interface APChemQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  domain: string
  topicSlug: string
  formSet: 'A' | 'B' | 'both'
  /** Lesson part (1-based, registry order) that teaches the item; set on items written from a lesson. */
  part?: number
}

export const apChemQuestionPool: APChemQuestion[] = [

  // ══════════════════════════════════════════════════════════════════
  //  1. ATOMIC STRUCTURE & PERIODIC TRENDS
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'How many moles of carbon atoms are in 36 g of carbon-12?',
    options: ['1 mol', '2 mol', '3 mol', '4 mol'],
    correctAnswer: 2,
    explanation: 'Molar mass of C-12 = 12 g/mol. 36 g ÷ 12 g/mol = 3 mol.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'moles-molar-mass',
    formSet: 'A', part: 3,
  },
  {
    question: 'Which ground-state electron configuration represents a neutral phosphorus atom (Z = 15)?',
    options: ['$1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{3}$', '$1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{1}$ $3p^{4}$', '$1s^{2}$ $2s^{2}$ $2p^{6}$ $3p^{5}$', '$1s^{2}$ $2s^{2}$ $2p^{9}$'],
    correctAnswer: 0,
    explanation: 'Filling subshells in order of increasing energy (Aufbau principle), 15 electrons give $1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{3}$. A p subshell holds at most 6 electrons, and 3s fills before 3p.',
    difficulty: 'medium',
    domain: 'atomic-structure',
    topicSlug: 'electron-configuration',
    formSet: 'A', part: 3,
  },
  {
    question: 'Moving left to right across a period, electronegativity generally:',
    options: ['Decreases', 'Increases', 'Stays the same', 'First increases then decreases'],
    correctAnswer: 1,
    explanation: 'Across a period, nuclear charge increases while atomic radius decreases, increasing the atom\'s pull on bonding electrons (electronegativity).',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'periodic-trends',
    formSet: 'A', part: 5,
  },
  // Form B variants
  {
    question: 'How many moles of oxygen atoms are in 64 g of $O_{2}$?',
    options: ['1 mol', '2 mol', '4 mol', '8 mol'],
    correctAnswer: 2,
    explanation: 'Molar mass of $O_{2}$ = 32 g/mol. 64 g ÷ 32 g/mol = 2 mol $O_{2}$ = 4 mol O atoms.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'moles-molar-mass',
    formSet: 'B', part: 6,
  },
  {
    question: 'Which of the following ions has the same ground-state electron configuration as neon?',
    options: ['$Ca^{2+}$', '$Cl^{-}$', '$K^{+}$', '$Mg^{2+}$'],
    correctAnswer: 3,
    explanation: 'Mg (Z = 12) loses two electrons to form $Mg^{2+}$ with 10 electrons: $1s^{2}$ $2s^{2}$ $2p^{6}$, the configuration of neon. $Cl^{-}$, $K^{+}$, and $Ca^{2+}$ each have 18 electrons and are isoelectronic with argon.',
    difficulty: 'medium',
    domain: 'atomic-structure',
    topicSlug: 'electron-configuration',
    formSet: 'B', part: 5,
  },
  {
    question: 'Which periodic trend correctly describes atomic radius?',
    options: [
      'Atomic radius increases left to right across a period',
      'Atomic radius decreases down a group',
      'Atomic radius increases down a group',
      'Atomic radius is independent of nuclear charge',
    ],
    correctAnswer: 2,
    explanation: 'Atomic radius increases going DOWN a group because additional electron shells are added, placing electrons farther from the nucleus.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'periodic-trends',
    formSet: 'B', part: 2,
  },
  {
    question: 'In a PES spectrum for neon (Ne), how many distinct peaks are expected?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 2,
    explanation: 'Ne has configuration $1s^{2}$ $2s^{2}$ $2p^{6}$ — three occupied subshells, each with a different binding energy, so the PES spectrum shows three peaks with relative heights 2:2:6. The 2s and 2p subshells do NOT merge: their different penetration gives them distinct binding energies.',
    difficulty: 'hard',
    domain: 'atomic-structure',
    topicSlug: 'photoelectron-spectroscopy',
    formSet: 'B', part: 3,
  },

  // ══════════════════════════════════════════════════════════════════
  //  2. CHEMICAL BONDING
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'Which type of bond results from the transfer of electrons between atoms?',
    options: ['Covalent bond', 'Ionic bond', 'Metallic bond', 'Hydrogen bond'],
    correctAnswer: 1,
    explanation: 'Ionic bonds form when one atom transfers electrons to another, creating oppositely charged ions that attract each other electrostatically.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'types-of-chemical-bonds',
    formSet: 'A', part: 1,
  },
  {
    question: 'What is the formal charge on nitrogen in the nitrate ion $(NO_{3}^{-})$?',
    options: ['+1', '0', '-1', '+2'],
    correctAnswer: 0,
    explanation: 'In $NO_{3}^{-}$, N forms one double bond and two single bonds, giving it 5 bonds total. Formal charge = 5 $(valence e^{-})$ - 0 (lone pair $e^{-}$) - $\\tfrac{1}{2} (8 bonding e^{-})$ = 5 - 0 - 4 = +1.',
    difficulty: 'hard',
    domain: 'bonding',
    topicSlug: 'lewis-structures-formal-charge',
    formSet: 'A', part: 4,
  },
  {
    question: 'What is the molecular geometry of a molecule with 4 bonding pairs and 0 lone pairs around the central atom?',
    options: ['Bent', 'Trigonal pyramidal', 'Tetrahedral', 'Square planar'],
    correctAnswer: 2,
    explanation: 'VSEPR: 4 electron domains (all bonding) → tetrahedral electron geometry AND tetrahedral molecular geometry, bond angles ~109.5°.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'vsepr-molecular-geometry',
    formSet: 'A', part: 2,
  },
  {
    question: 'The carbon atoms in ethene $(C_{2}H_{4})$ are $sp^{2}$-hybridized. What type of bond connects the two carbon atoms?',
    options: ['Single σ bond only', 'One σ bond and one π bond', 'Two π bonds', 'Two σ bonds'],
    correctAnswer: 1,
    explanation: 'A C=C double bond consists of one σ bond (from $sp^{2}$ orbital overlap head-on) and one π bond (from side-by-side p orbital overlap).',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'hybridization-sigma-pi-bonds',
    formSet: 'A', part: 5,
  },
  // Form B variants
  {
    question: 'Which compound contains predominantly covalent bonding?',
    options: ['NaCl', 'MgO', '$CO_{2}$', '$CaF_{2}$'],
    correctAnswer: 2,
    explanation: '$CO_{2}$ is formed between two nonmetals (C and O) and shares electrons through covalent bonds. The others are ionic compounds.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'types-of-chemical-bonds',
    formSet: 'B', part: 5,
  },
  {
    question: 'In $CO_{2}$, what is the formal charge on each oxygen atom (with the correct Lewis structure)?',
    options: ['0', '-1', '+1', '-2'],
    correctAnswer: 0,
    explanation: 'In the correct Lewis structure of $CO_{2}$, each O has a double bond and 2 lone pairs. Formal charge = 6 - 4 - ½(4) = 6 - 4 - 2 = 0.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'lewis-structures-formal-charge',
    formSet: 'B', part: 4,
  },
  {
    question: 'Water $(H_{2}O)$ has a bent molecular geometry. What is the approximate H-O-H bond angle?',
    options: ['90°', '104.5°', '109.5°', '120°'],
    correctAnswer: 1,
    explanation: 'O in $H_{2}O$ has 2 bonding pairs and 2 lone pairs. Lone pairs compress the bond angle from the ideal tetrahedral 109.5° to approximately 104.5°.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'vsepr-molecular-geometry',
    formSet: 'B', part: 4,
  },
  {
    question: 'What hybridization does the central nitrogen atom in $NH_{3}$ adopt?',
    options: ['sp', '$sp^{2}$', '$sp^{3}$', 'No hybridization'],
    correctAnswer: 2,
    explanation: 'N in $NH_{3}$ has 3 bonding pairs and 1 lone pair = 4 electron domains → $sp^{3}$ hybridization. The molecular shape is trigonal pyramidal.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'hybridization-sigma-pi-bonds',
    formSet: 'B', part: 1,
  },

  // ══════════════════════════════════════════════════════════════════
  //  3. INTERMOLECULAR FORCES & STATES OF MATTER
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'Which intermolecular force is responsible for the unusually high boiling point of water compared to $H_{2}S$?',
    options: ['London dispersion forces', 'Dipole-dipole forces', 'Hydrogen bonding', 'Ion-dipole forces'],
    correctAnswer: 2,
    explanation: 'Water molecules form hydrogen bonds (O-H···O) due to O\'s high electronegativity and H bonded to it. This gives water a much higher boiling point (100°C) vs. $H_{2}S$ (-60°C).',
    difficulty: 'easy',
    domain: 'imf',
    topicSlug: 'types-intermolecular-forces',
    formSet: 'A', part: 3,
  },
  {
    question: 'At constant temperature, a gas is compressed from 4.0 L to 1.0 L. If the initial pressure was 1.5 atm, what is the final pressure?',
    options: ['0.375 atm', '1.5 atm', '6.0 atm', '3.0 atm'],
    correctAnswer: 2,
    explanation: 'Boyle\'s Law: $P_{1}V_{1}$ = $P_{2}V_{2}$ → (1.5)(4.0) = $P_{2}(1.0)$ → $P_{2}$ = 6.0 atm.',
    difficulty: 'easy',
    domain: 'imf',
    topicSlug: 'ideal-gas-law',
    formSet: 'A', part: 2,
  },
  {
    question: 'Which substance would you expect to have the highest solubility in water?',
    options: ['$CCl_{4}$', '$CH_{4}$', 'NaCl', '$I_{2}$'],
    correctAnswer: 2,
    explanation: '"Like dissolves like." NaCl is an ionic compound that dissociates into ions, readily solvated by polar water molecules—far more soluble than the nonpolar substances listed.',
    difficulty: 'easy',
    domain: 'imf',
    topicSlug: 'solutions-solubility',
    formSet: 'A', part: 1,
  },
  // Form B variants
  {
    question: 'Rank the following in order of increasing boiling point: $CH_{4}$, HCl, $NH_{3}$',
    options: ['$NH_{3}$ < HCl < $CH_{4}$', '$CH_{4}$ < HCl < $NH_{3}$', '$CH_{4}$ < $NH_{3}$ < HCl', 'HCl < $CH_{4}$ < $NH_{3}$'],
    correctAnswer: 1,
    explanation: '$CH_{4}$ (nonpolar, only LDF) has the lowest bp. HCl has dipole-dipole forces. $NH_{3}$ has hydrogen bonding—the strongest, giving the highest bp. Order: $CH_{4}$ < HCl < $NH_{3}$.',
    difficulty: 'medium',
    domain: 'imf',
    topicSlug: 'types-intermolecular-forces',
    formSet: 'B', part: 5,
  },
  {
    question: 'A gas at 27°C occupies 3.0 L. If heated to 127°C at constant pressure, what is the new volume?',
    options: ['1.5 L', '4.0 L', '4.5 L', '12 L'],
    correctAnswer: 1,
    explanation: 'Charles\'s Law: $V_{1}/T_{1}$ = $V_{2}/T_{2}$. $T_{1}$ = 300 K, $T_{2}$ = 400 K. $V_{2}$ = 3.0 × (400/300) = 4.0 L.',
    difficulty: 'medium',
    domain: 'imf',
    topicSlug: 'ideal-gas-law',
    formSet: 'B', part: 2,
  },
  {
    question: 'Which pair of liquids is most likely to be miscible (mix in all proportions)?',
    options: [
      'Hexane, $C_{6}H_{14}$, and water',
      'Ethanol, $C_{2}H_{5}OH$, and water',
      'Octane, $C_{8}H_{18}$, and water',
      'Carbon tetrachloride, $CCl_{4}$, and water',
    ],
    correctAnswer: 1,
    explanation: 'Ethanol and water both form hydrogen bonds, so their intermolecular interactions are similar and they mix in all proportions (CED 3.10). Hexane, octane and carbon tetrachloride are nonpolar and interact with water only through weak dispersion forces, so they separate into layers.',
    difficulty: 'medium',
    domain: 'imf',
    topicSlug: 'solutions-solubility',
    formSet: 'B', part: 5,
  },

  // ══════════════════════════════════════════════════════════════════
  //  4. CHEMICAL REACTIONS & STOICHIOMETRY
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'The reaction $2H_{2}O_{2}$ → $2H_{2}O$ + $O_{2}$ is best classified as:',
    options: [
      'Acid-base, since a proton moves between molecules',
      'Redox, since O changes oxidation number',
      'Precipitation, since an insoluble product forms',
      'Acid-base, since water is one of the products',
    ],
    correctAnswer: 1,
    explanation: 'In $H_{2}O_{2}$ oxygen has an oxidation number of −1; it becomes −2 in $H_{2}O$ and 0 in $O_{2}$, so oxygen is both reduced and oxidized and the reaction is redox (CED 4.7.A.2). No proton is transferred and no solid forms.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'reaction-types',
    formSet: 'A', part: 1,
  },
  {
    question: 'For the reaction $N_{2}$ + $3H_{2}$ → $2NH_{3}$, how many grams of $NH_{3}$ are produced from 14 g of $N_{2}$? ($M_{N_2}$ = 28 g/mol, $M_{NH_3}$ = 17 g/mol)',
    options: ['17 g', '34 g', '8.5 g', '28 g'],
    correctAnswer: 0,
    explanation: '14 g $N_{2}$ × (1 mol/28 g) = 0.5 mol $N_{2}$. Stoichiometry: 1 mol $N_{2}$ → 2 mol $NH_{3}$, so 0.5 → 1 mol $NH_{3}$. Mass = 1 mol × 17 g/mol = 17 g $NH_{3}$.',
    difficulty: 'medium',
    domain: 'reactions',
    topicSlug: 'stoichiometry-limiting-reactants',
    formSet: 'A', part: 2,
  },
  {
    question: 'In the net ionic equation for the reaction of aqueous HCl and NaOH, what are the spectator ions?',
    options: ['$H^{+}$ and $OH^{-}$', '$Na^{+}$ and $Cl^{-}$', '$Na^{+}$ and $OH^{-}$', '$H^{+}$ and $Cl^{-}$'],
    correctAnswer: 1,
    explanation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + $H_{2}O$. Net ionic: $H^{+}$ + $OH^{-}$ → $H_{2}O$. The $Na^{+}$ and $Cl^{-}$ ions appear unchanged on both sides — they are the spectator ions.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'net-ionic-equations',
    formSet: 'A', part: 5,
  },
  {
    question: 'In the reaction Zn + $CuSO_{4}$ → $ZnSO_{4}$ + Cu, which species is oxidized?',
    options: ['Zn', '$Cu^{2+}$', '$SO_{4}^{2-}$', '$Zn^{2+}$'],
    correctAnswer: 0,
    explanation: 'Zn goes from 0 to +2 (loses electrons) — it is oxidized. $Cu^{2+}$ goes from +2 to 0 (gains electrons) — it is reduced.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'oxidation-reduction-reactions',
    formSet: 'A', part: 2,
  },
  // Form B variants
  {
    question: 'Which of the following is a precipitation reaction?',
    options: [
      'Fe(s) + S(s) → FeS(s)',
      '$CaCO_{3}(s)$ → CaO(s) + $CO_{2}(g)$',
      '$AgNO_{3}(aq)$ + NaCl(aq) → AgCl(s) + $NaNO_{3}(aq)$',
      'C(s) + $O_{2}(g)$ → $CO_{2}(g)$',
    ],
    correctAnswer: 2,
    explanation: 'Mixing two aqueous ionic solutions produces solid AgCl, the defining feature of a precipitation reaction (CED 4.7.A.5). Iron with sulfur and carbon with oxygen are redox reactions, and heating $CaCO_{3}$ releases a gas rather than forming a solid from solution.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'reaction-types',
    formSet: 'B', part: 2,
  },
  {
    question: 'If 20 g of $H_{2}$ reacts with 160 g of $O_{2}$ to form water ($M_{H_2O}$ = 18 g/mol), which is the limiting reactant?',
    options: ['$H_{2}$', '$O_{2}$', 'Neither — they are in stoichiometric amounts', 'Both are limiting'],
    correctAnswer: 2,
    explanation: '$2H_{2}$ + $O_{2}$ → $2H_{2}O$. 20 g $H_{2}$ = 10 mol $H_{2}$; 160 g $O_{2}$ = 5 mol $O_{2}$. Ratio needed: 2:1 $H_{2}$:$O_{2}$. We have exactly 10 mol $H_{2}$ : 5 mol $O_{2}$ = 2:1. They are stoichiometrically equivalent — neither is limiting.',
    difficulty: 'hard',
    domain: 'reactions',
    topicSlug: 'stoichiometry-limiting-reactants',
    formSet: 'B', part: 3,
  },
  {
    question: 'Which of the following compounds must be soluble in water?',
    options: ['AgCl', '$BaSO_{4}$', '$Ca(NO_{3})_{2}$', 'PbS'],
    correctAnswer: 2,
    explanation: 'All nitrate salts are soluble in water (CED 4.7.A.5), so $Ca(NO_{3})_{2}$ dissolves. AgCl, $BaSO_{4}$ and PbS are only sparingly soluble; the AP exam expects you to know the sodium, potassium, ammonium and nitrate rule, which is enough to pick the nitrate here.',
    difficulty: 'medium',
    domain: 'reactions',
    topicSlug: 'net-ionic-equations',
    formSet: 'B', part: 2,
  },
  {
    question: 'In the half-reaction $MnO_{4}^{-}$ → $Mn^{2+}$, what is the change in oxidation state of manganese?',
    options: ['+7 to +2 (reduction of 5)', '+2 to +7 (oxidation of 5)', '+4 to +2 (reduction of 2)', '0 to +2 (oxidation of 2)'],
    correctAnswer: 0,
    explanation: 'In $MnO_{4}^{-}$, Mn is +7. In $Mn^{2+}$, Mn is +2. The change is +7 → +2, a gain of 5 electrons — this is reduction.',
    difficulty: 'medium',
    domain: 'reactions',
    topicSlug: 'oxidation-reduction-reactions',
    formSet: 'B', part: 1,
  },

  // ══════════════════════════════════════════════════════════════════
  //  5. KINETICS
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'For a reaction that is first order in [A] and first order in [B], tripling [A] and doubling [B] will change the rate by a factor of:',
    options: ['5', '6', '9', '12'],
    correctAnswer: 1,
    explanation: 'Rate = k[A][B]. New rate = k(3[A])(2[B]) = 6k[A][B]. Factor = 6.',
    difficulty: 'medium',
    domain: 'kinetics',
    topicSlug: 'reaction-rates-and-rate-laws',
    formSet: 'A', part: 3,
  },
  {
    question: 'A first-order reaction has a half-life of 20 minutes. What fraction of the original reactant remains after 60 minutes?',
    options: ['1/2', '1/4', '1/8', '1/16'],
    correctAnswer: 2,
    explanation: '60 min ÷ 20 min/half-life = 3 half-lives. Fraction remaining = $(1/2)^{3}$ = 1/8.',
    difficulty: 'medium',
    domain: 'kinetics',
    topicSlug: 'integrated-rate-laws',
    formSet: 'A', part: 5,
  },
  {
    question: 'How does a catalyst affect a chemical reaction?',
    options: [
      'It shifts the equilibrium toward the products',
      'It lowers $E_a$ for both directions',
      'It raises the activation energy of the reverse step',
      'It makes the overall reaction more exothermic',
    ],
    correctAnswer: 1,
    explanation: 'A catalyst provides an alternative reaction pathway with lower activation energy — for BOTH forward and reverse reactions — speeding up the rate without altering ΔH or the equilibrium position.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'activation-energy-arrhenius',
    formSet: 'A', part: 6,
  },
  {
    question: 'Which statement about reaction mechanisms is correct?',
    options: [
      'The slowest step is the rate-determining step',
      'A mechanism can have only one elementary step',
      'Intermediates appear in the overall balanced equation',
      'The rate law is always determined by the overall stoichiometry',
    ],
    correctAnswer: 0,
    explanation: 'The rate-determining step (RDS) is the slowest elementary step. The rate law is derived from the RDS, not the overall equation. Intermediates are produced and consumed but do NOT appear in the overall equation.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'reaction-mechanisms',
    formSet: 'A', part: 3,
  },
  // Form B variants
  {
    question: 'The rate of a reaction doubles when the temperature is raised from 20°C to 30°C. This is best explained by:',
    options: [
      'Decreased activation energy at higher temperature',
      'More molecules having energy ≥ Ea at higher temperature',
      'Increased concentration at higher temperature',
      'A shift in the equilibrium position',
    ],
    correctAnswer: 1,
    explanation: 'The Arrhenius equation shows that higher temperature increases the fraction of molecules with energy at or above the activation energy Ea, greatly increasing the rate.',
    difficulty: 'medium',
    domain: 'kinetics',
    topicSlug: 'activation-energy-arrhenius',
    formSet: 'B', part: 3,
  },
  {
    question: 'A zero-order reaction has k = $2.5 \\times 10^{-3}$ M/s. Starting from [A]$ {}_{0}$ = 0.400 M, how long does it take for [A] to fall to 0.100 M?',
    options: ['40 s', '120 s', '160 s', '555 s'],
    correctAnswer: 1,
    explanation: 'For zero order, [A] = [A]$ {}_{0}$ − kt, so t = (0.400 − 0.100)/($2.5 \\times 10^{-3}$) = 0.300/0.0025 = 120 s. 160 s is the time to use up all of A, 40 s divides only the final 0.100 M by k, and 555 s applies the first-order law ln([A]$ {}_{0}$/[A])/k.',
    difficulty: 'hard',
    domain: 'kinetics',
    topicSlug: 'integrated-rate-laws',
    formSet: 'B', part: 1,
  },
  {
    question: 'In a proposed mechanism: Step 1 (slow): A + B → C; Step 2 (fast): C + B → D. What is the predicted rate law?',
    options: ['Rate = k[A][B]$ {}^{2}$', 'Rate = k[A][B]', 'Rate = k[C][B]', 'Rate = k[A]'],
    correctAnswer: 1,
    explanation: 'The rate is determined by the slow step: Rate = $k_{1}$[A][B]. The intermediate C does not appear in the rate law derived from elementary step 1.',
    difficulty: 'medium',
    domain: 'kinetics',
    topicSlug: 'reaction-mechanisms',
    formSet: 'B', part: 4,
  },
  {
    question: 'A reaction has rate = k[A]$ {}^{2}$. If [A] is doubled, the rate changes by a factor of:',
    options: ['2', '4', '8', '16'],
    correctAnswer: 1,
    explanation: 'Rate = k[A]$ {}^{2}$. New rate = k(2[A])$ {}^{2}$ = 4k[A]$ {}^{2}$. Factor = 4.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'reaction-rates-and-rate-laws',
    formSet: 'B', part: 3,
  },

  // ══════════════════════════════════════════════════════════════════
  //  6. THERMODYNAMICS
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'When 50.0 g of water (specific heat = 4.18 J/g·°C) is heated from 20°C to 80°C, how much heat is absorbed?',
    options: ['12,540 J', '4,180 J', '6,270 J', '1,254 J'],
    correctAnswer: 0,
    explanation: 'q = mcΔT = 50.0 g × 4.18 J/g·°C × (80−20)°C = 50.0 × 4.18 × 60 = 12,540 J.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'enthalpy-calorimetry',
    formSet: 'A', part: 3,
  },
  {
    question: 'For which process would entropy (ΔS) be positive?',
    options: [
      'Freezing of liquid water',
      'Condensation of steam to water',
      'Dissolving sugar in water',
      'Crystallization of a salt from solution',
    ],
    correctAnswer: 2,
    explanation: 'Dissolving sugar disperses ordered solid sugar molecules throughout the solution, greatly increasing disorder → ΔS > 0.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'A', part: 1,
  },
  {
    question: 'A reaction has ΔH = −100 kJ and ΔS = −200 J/K at 298 K. What is ΔG?',
    options: ['−40.4 kJ', '+40.4 kJ', '−159.6 kJ', '+159.6 kJ'],
    correctAnswer: 0,
    explanation: 'ΔG = ΔH − TΔS = −100,000 J − (298)(−200) J = −100,000 + 59,600 = −40,400 J = −40.4 kJ. Spontaneous (ΔG < 0).',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'gibbs-free-energy',
    formSet: 'A', part: 1,
  },
  // Form B
  {
    question: 'Using Hess\'s Law, if $\\Delta H_{1}$ = +100 kJ for A→B and $\\Delta H_{2}$ = −250 kJ for B→C, what is ΔH for A→C?',
    options: ['+150 kJ', '−150 kJ', '+350 kJ', '−350 kJ'],
    correctAnswer: 1,
    explanation: 'A→C = A→B + B→C. ΔH = +100 + (−250) = −150 kJ. Hess\'s Law: enthalpy changes are additive.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'enthalpy-calorimetry',
    formSet: 'B', part: 5,
  },
  {
    question: 'A reaction produces gases from solid/liquid reactants. What sign does ΔS most likely have?',
    options: ['ΔS < 0', 'ΔS = 0', 'ΔS > 0', 'Cannot be determined'],
    correctAnswer: 2,
    explanation: 'Gases have much higher entropy than solids or liquids. Producing gases from condensed-phase reactants dramatically increases disorder → ΔS > 0.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'B', part: 2,
  },
  {
    question: 'Which statement best describes the Second Law of Thermodynamics?',
    options: [
      'Energy cannot be created or destroyed',
      'The total entropy of the universe always increases for a spontaneous process',
      'Entropy always decreases when a gas is heated',
      'Heat always flows from cold to hot objects',
    ],
    correctAnswer: 1,
    explanation: 'The Second Law states that for any spontaneous process, the total entropy of the universe (system + surroundings) increases: $\\Delta S_{\\text{universe}}$ > 0.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'both', part: 3,
  },
  {
    question: 'What happens to the entropy of a gas when it is compressed at constant temperature?',
    options: [
      'Entropy increases',
      'Entropy stays the same',
      'Entropy decreases',
      'Depends on the type of gas',
    ],
    correctAnswer: 2,
    explanation: 'Compression at constant temperature reduces the volume available to gas molecules, so the particles and their energy are less dispersed → ΔS < 0.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'both', part: 1,
  },
  {
    question: 'Which of the following has the highest molar entropy at 25°C?',
    options: ['$H_{2}O(s)$', '$H_{2}O(l)$', '$H_{2}O(g)$', 'All have equal entropy'],
    correctAnswer: 2,
    explanation: 'Gas particles are far more dispersed, and their energy spread over far more motions, than in liquids or solids. S°: $H_{2}O(g)$ >> $H_{2}O(l)$ > $H_{2}O(s)$.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'both', part: 4,
  },
  {
    question: 'For the reaction 2 $NO_{2}(g)$ → $N_{2}O_{4}(g)$, what is the sign of ΔS?',
    options: ['Positive', 'Negative', 'Zero', 'Cannot be determined'],
    correctAnswer: 1,
    explanation: 'Two moles of gas combine into one mole of gas. Fewer gas molecules means less dispersal of matter → ΔS < 0.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'both', part: 2,
  },
  {
    question: 'A reaction is nonspontaneous at all temperatures. Which combination of ΔH and ΔS does it have?',
    options: [
      'ΔH > 0, ΔS > 0',
      'ΔH < 0, ΔS < 0',
      'ΔH > 0, ΔS < 0',
      'ΔH < 0, ΔS > 0',
    ],
    correctAnswer: 2,
    explanation: 'When ΔH > 0 (endothermic) and ΔS < 0 (less disorder), ΔG = ΔH − TΔS is always positive regardless of temperature → never spontaneous.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'both', part: 3,
  },
  {
    question: 'At what temperature (K) does a reaction with ΔH = −40 kJ and ΔS = −100 J/K switch from spontaneous to nonspontaneous?',
    options: ['40 K', '100 K', '400 K', '4000 K'],
    correctAnswer: 2,
    explanation: 'The crossover temperature is T = ΔH/ΔS = −40,000 J / (−100 J/K) = 400 K. Below 400 K: spontaneous; above 400 K: nonspontaneous.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'A', part: 6,
  },
  {
    question: 'Which process always results in an increase in entropy?',
    options: [
      'Freezing water at 0°C',
      'Compressing a gas isothermally',
      'Mixing two different ideal gases',
      'Crystallizing salt from a solution',
    ],
    correctAnswer: 2,
    explanation: 'Mixing two different gases always increases entropy because the molecules now have more possible arrangements in the combined volume.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'A', part: 1,
  },
  {
    question: 'Which change produces the largest increase in entropy?',
    options: [
      '$H_{2}O(l)$ → $H_{2}O(s)$',
      '$CaCO_{3}(s)$ → CaO(s) + $CO_{2}(g)$',
      '$N_{2}(g)$ + $3H_{2}(g)$ → $2NH_{3}(g)$',
      '$Ag^{+}(aq)$ + $Cl^{-}(aq)$ → AgCl(s)',
    ],
    correctAnswer: 1,
    explanation: 'Decomposing a solid into a solid plus a gas creates gas particles, which greatly increases the dispersal of matter and energy, so ΔS > 0 (CED 9.1). Freezing, forming fewer gas molecules, and precipitating a solid from dissolved ions all decrease entropy.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'entropy-second-law',
    formSet: 'B', part: 2,
  },
  {
    question: 'Under what conditions can a reaction with ΔH > 0 and ΔS > 0 be spontaneous?',
    options: [
      'At all temperatures',
      'Never spontaneous',
      'At sufficiently low temperatures',
      'At sufficiently high temperatures',
    ],
    correctAnswer: 3,
    explanation: 'ΔG = ΔH − TΔS. When both ΔH and ΔS are positive, ΔG < 0 only when TΔS > ΔH, which happens at HIGH temperatures.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'gibbs-free-energy',
    formSet: 'B', part: 2,
  },

  // ══════════════════════════════════════════════════════════════════
  //  7. EQUILIBRIUM
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'For the equilibrium $N_{2}(g)$ + $3H_{2}(g)$ ⇌ $2NH_{3}(g)$, what is the expression for Kc?',
    options: [
      'Kc = [$NH_{3}$]$ {}^{2}$ / ([$N_{2}$][$H_{2}$]$ {}^{3}$)',
      'Kc = [$N_{2}$][$H_{2}$]$ {}^{3}$ / [$NH_{3}$]$ {}^{2}$',
      'Kc = [$NH_{3}$] / ([$N_{2}$][$H_{2}$])',
      'Kc = 2[$NH_{3}$] / ([$N_{2}$] + 3[$H_{2}$])',
    ],
    correctAnswer: 0,
    explanation: 'Kc = [products]^coefficients / [reactants]^coefficients = [$NH_{3}$]$ {}^{2}$/([$N_{2}$][$H_{2}$]$ {}^{3}$).',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'equilibrium-constants-expressions',
    formSet: 'A', part: 2,
  },
  {
    question: 'For $N_{2}(g)$ + $3H_{2}(g)$ ⇌ $2NH_{3}(g)$, what happens when pressure is increased by reducing the volume?',
    options: [
      'Equilibrium shifts left, producing more $N_{2}$ and $H_{2}$',
      'Equilibrium shifts right, producing more $NH_{3}$',
      'No shift because all species are gases',
      'Kc increases',
    ],
    correctAnswer: 1,
    explanation: 'Le Chatelier\'s Principle: increasing pressure shifts equilibrium toward the side with fewer moles of gas. Left side = 4 mol gas; right side = 2 mol gas → shifts right.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'le-chatelier-equilibrium-shifts',
    formSet: 'A', part: 4,
  },
  {
    question: 'An ICE table is set up for A(g) ⇌ 2B(g) with [A]$ {}_{0}$ = 1.0 M and [B]$ {}_{0}$ = 0. At equilibrium, [A] = 0.8 M. What is [B] at equilibrium?',
    options: ['0.2 M', '0.4 M', '0.8 M', '1.6 M'],
    correctAnswer: 1,
    explanation: 'Change in [A] = −0.2 M. By stoichiometry 1:2, change in [B] = +0.4 M. [B]eq = 0 + 0.4 = 0.4 M.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'ice-tables-calculations',
    formSet: 'A', part: 2,
  },
  {
    question: 'The Ksp of AgCl is $1.8 \\times 10^{-10}$. What is the molar solubility of AgCl in pure water?',
    options: ['$1.8 \\times 10^{-10}$ M', '$1.34 \\times 10^{-5}$ M', '$3.6 \\times 10^{-10}$ M', '$9.0 \\times 10^{-11}$ M'],
    correctAnswer: 1,
    explanation: 'AgCl ⇌ $Ag^{+}$ + $Cl^{-}$. Ksp = $s^{2}$ = $1.8 \\times 10^{-10}$. s = $\\sqrt{1.8 \\times 10^{-10}}$ ≈ $1.34 \\times 10^{-5}$ M.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'solubility-ksp',
    formSet: 'A', part: 2,
  },
  // Form B
  {
    question: 'For the reaction $2SO_{2}(g)$ + $O_{2}(g)$ ⇌ $2SO_{3}(g)$, if Kc = 1000, which best describes the equilibrium mixture?',
    options: [
      'Mostly reactants $(SO_{2} + O_{2})$',
      'Equal amounts of reactants and products',
      'Mostly products $(SO_{3})$',
      'Only $SO_{3}$, no reactants remain',
    ],
    correctAnswer: 2,
    explanation: 'A large Kc (≫1) indicates the reaction lies far to the right: products are heavily favored at equilibrium.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'equilibrium-constants-expressions',
    formSet: 'B', part: 4,
  },
  {
    question: 'An equilibrium system is at temperature T. Adding more of a pure solid reactant will:',
    options: [
      'Shift the equilibrium to the right',
      'Shift the equilibrium to the left',
      'Not affect the equilibrium position',
      'Increase Kc',
    ],
    correctAnswer: 2,
    explanation: 'Pure solids and pure liquids are NOT included in equilibrium expressions. Adding more of a solid reactant does not change concentrations and therefore does not shift the equilibrium.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'le-chatelier-equilibrium-shifts',
    formSet: 'B', part: 7,
  },
  {
    question: 'If Qc > Kc for a reversible reaction, which direction will the reaction proceed?',
    options: [
      'Forward (→) to produce more products',
      'Backward (←) to produce more reactants',
      'No shift — the system is already at equilibrium',
      'Cannot be determined without temperature',
    ],
    correctAnswer: 1,
    explanation: 'Q > K means there are too many products relative to equilibrium. The reaction shifts backward (←) to consume products and form more reactants until Q = K.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'reaction-quotient-le-chatelier',
    formSet: 'B', part: 2,
  },
  {
    question: 'The Ksp of $Mg(OH)_{2}$ is $5.6 \\times 10^{-12}$. What is its molar solubility?',
    options: ['$1.12 \\times 10^{-4}$ M', '$1.77 \\times 10^{-4}$ M', '$5.6 \\times 10^{-4}$ M', '$2.4 \\times 10^{-3}$ M'],
    correctAnswer: 0,
    explanation: '$Mg(OH)_{2}$ ⇌ $Mg^{2+}$ + $2OH^{-}$. Ksp = $s(2s)^{2}$ = $4s^{3}$ = $5.6 \\times 10^{-12}$. $s^{3}$ = $1.4 \\times 10^{-12}$. s = ∛$(1.4 \\times 10^{-12})$ ≈ $1.12 \\times 10^{-4}$ M.',
    difficulty: 'hard',
    domain: 'equilibrium',
    topicSlug: 'solubility-ksp',
    formSet: 'B', part: 2,
  },

  // ══════════════════════════════════════════════════════════════════
  //  8. ACIDS AND BASES
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'According to the Brønsted-Lowry definition, an acid is:',
    options: [
      'A substance that produces $OH^{-}$ in water',
      'A proton $(H^{+})$ donor',
      'A proton $(H^{+})$ acceptor',
      'A substance that neutralizes bases only in aqueous solution',
    ],
    correctAnswer: 1,
    explanation: 'Brønsted-Lowry acids DONATE protons $(H^{+})$. A proton acceptor is a Brønsted-Lowry base, and producing $OH^{-}$ in water describes a base, not an acid.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'acid-base-theories-ph',
    formSet: 'A', part: 2,
  },
  {
    question: 'What is the pH of a 0.001 M $HNO_{3}$ solution?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 2,
    explanation: '$HNO_{3}$ is a strong acid, fully dissociating. [$H^{+}$] = 0.001 M = $10^{-3}$ M. pH = $-\\log (10^{-3})$ = 3.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'acid-base-theories-ph',
    formSet: 'A', part: 5,
  },
  {
    question: 'A weak acid HA has Ka = $1.0 \\times 10^{-5}$. What is the pH of a 0.10 M HA solution?',
    options: ['3.0', '3.5', '5.0', '5.5'],
    correctAnswer: 0,
    explanation: 'HA ⇌ $H^{+}$ + $A^{-}$. Ka = $x^{2}/(0.10 - x)$ ≈ $x^{2}/0.10$ = $10^{-5}$. $x^{2}$ = $10^{-6}$. x = $10^{-3}$. pH = $-\\log (10^{-3})$ = 3.',
    difficulty: 'medium',
    domain: 'acids-bases',
    topicSlug: 'weak-acids-bases-ka-kb',
    formSet: 'A', part: 2,
  },
  {
    question: 'A buffer is made with 0.1 M acetic acid (pKa = 4.74) and 0.1 M sodium acetate. What is the pH?',
    options: ['4.74', '5.00', '4.00', '7.00'],
    correctAnswer: 0,
    explanation: 'Henderson-Hasselbalch: pH = pKa + log([$A^{-}$]/[HA]) = 4.74 + log(0.1/0.1) = 4.74 + log(1) = 4.74 + 0 = 4.74.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'buffer-solutions-henderson-hasselbalch',
    formSet: 'A', part: 3,
  },
  {
    question: 'At the equivalence point of a titration of a weak acid with NaOH, the solution will be:',
    options: ['Neutral (pH = 7)', 'Slightly acidic', 'Slightly basic', 'Highly acidic'],
    correctAnswer: 2,
    explanation: 'At the equivalence point, all the weak acid has been converted to its conjugate base $(A^{-})$, which hydrolyzes in water to give a slightly basic solution.',
    difficulty: 'medium',
    domain: 'acids-bases',
    topicSlug: 'acid-base-titrations',
    formSet: 'A', part: 3,
  },
  // Form B
  {
    question: 'In the reaction $HCO_{3}^{-}$ + $H_{2}O$ ⇌ $CO_{3}^{2-}$ + $H_{3}O^{+}$, which species acts as the Brønsted-Lowry acid in the forward direction?',
    options: [
      '$H_{2}O$',
      '$HCO_{3}^{-}$',
      '$CO_{3}^{2-}$',
      '$OH^{-}$',
    ],
    correctAnswer: 1,
    explanation: '$HCO_{3}^{-}$ donates a proton to water and becomes $CO_{3}^{2-}$, so it is the acid in the forward direction (CED 4.8.A.1). Water accepts the proton and acts as the base, $CO_{3}^{2-}$ is the conjugate base, and $OH^{-}$ does not appear in the reaction.',
    difficulty: 'medium',
    domain: 'acids-bases',
    topicSlug: 'acid-base-theories-ph',
    formSet: 'B', part: 2,
  },
  {
    question: 'If pOH = 4, what is the pH at 25°C?',
    options: ['4', '7', '10', '14'],
    correctAnswer: 2,
    explanation: 'At 25°C, pH + pOH = 14. pH = 14 − 4 = 10 (basic solution).',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'acid-base-theories-ph',
    formSet: 'B', part: 4,
  },
  {
    question: 'For a weak base B with Kb = $1.8 \\times 10^{-5}$ at 0.10 M concentration, what is the approximate pH?',
    options: ['5.13', '8.87', '2.87', '11.13'],
    correctAnswer: 3,
    explanation: 'B + $H_{2}O$ ⇌ $BH^{+}$ + $OH^{-}$. $x^{2}$ ≈ 0.10 × $1.8 \\times 10^{-5}$ = $1.8 \\times 10^{-6}$. x = [$OH^{-}$] ≈ $1.34 \\times 10^{-3}$ M. pOH = $-\\log (1.34 \\times 10^{-3})$ ≈ 2.87. pH = 14 − 2.87 = 11.13.',
    difficulty: 'hard',
    domain: 'acids-bases',
    topicSlug: 'weak-acids-bases-ka-kb',
    formSet: 'B', part: 3,
  },
  {
    question: 'A buffer resists changes in pH because:',
    options: [
      'It contains a strong acid that neutralizes added base',
      'It has equal amounts of acid and base by definition',
      'Its acid-base pair consumes added OH⁻ and H⁺',
      'Buffers only work when the pH is close to neutral',
    ],
    correctAnswer: 2,
    explanation: 'A buffer contains a weak acid (HA) and its conjugate base $(A^{-})$. HA reacts with added $OH^{-}$; $A^{-}$ reacts with added $H^{+}$. This dual reserve keeps pH nearly constant.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'buffer-solutions-henderson-hasselbalch',
    formSet: 'B', part: 1,
  },
  {
    question: 'At the half-equivalence point of a weak acid-strong base titration, pH equals:',
    options: ['7', 'pKa of the weak acid', 'pKb of the conjugate base', '14 − pKa'],
    correctAnswer: 1,
    explanation: 'At the half-equivalence point, [HA] = [$A^{-}$]. By Henderson-Hasselbalch, pH = pKa + log(1) = pKa. This is used to experimentally find pKa.',
    difficulty: 'medium',
    domain: 'acids-bases',
    topicSlug: 'acid-base-titrations',
    formSet: 'B', part: 3,
  },

  // ══════════════════════════════════════════════════════════════════
  //  9. ELECTROCHEMISTRY
  // ══════════════════════════════════════════════════════════════════
  {
    question: 'In a galvanic cell, where does oxidation occur?',
    options: ['Cathode', 'Anode', 'Salt bridge', 'External wire'],
    correctAnswer: 1,
    explanation: 'Oxidation occurs at the ANODE in any electrochemical cell. Reduction occurs at the cathode. Mnemonic: An Ox, Red Cat.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-potentials',
    formSet: 'A', part: 1,
  },
  {
    question: 'A galvanic cell has E°cell = +0.46 V at 25°C. What is ΔG° for a 2-electron transfer? (F = 96,485 C/mol)',
    options: ['+88.8 kJ', '−88.8 kJ', '+44.4 kJ', '−44.4 kJ'],
    correctAnswer: 1,
    explanation: 'ΔG° = −nFE° = −(2)(96,485)(0.46) ≈ −88,766 J ≈ −88.8 kJ. Negative ΔG° confirms the reaction is spontaneous.',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-potentials',
    formSet: 'A', part: 5,
  },
  {
    question: 'A Zn/Cu galvanic cell initially operates under standard conditions ($E°_{cell}$ = +1.10 V). As the cell discharges, $[Cu^{2+}]$ decreases and $[Zn^{2+}]$ increases. The cell potential will:',
    options: ['Increase above 1.10 V because the reaction speeds up', 'Remain 1.10 V because E depends only on the identity of the half-reactions', 'Decrease below 1.10 V because Q increases toward K', 'Immediately drop to 0 V'],
    correctAnswer: 2,
    explanation: 'As products accumulate and reactants are consumed, Q increases toward K, so the system moves closer to equilibrium and the thermodynamic driving force decreases. E falls below E° and reaches 0 V only when Q = K.',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'nernst-equation-concentration',
    formSet: 'A', part: 5,
  },
  {
    question: 'How many grams of copper are deposited when a current of 2.0 A flows for 3,000 seconds through a $Cu^{2+}$ solution? ($M_{\\text{Cu}}$ = 63.5 g/mol, F = 96,485 C/mol)',
    options: ['1.97 g', '3.95 g', '0.985 g', '7.90 g'],
    correctAnswer: 0,
    explanation: 'Charge = It = 2.0 × 3000 = 6000 C. Moles $e^{-}$ = 6000/96485 ≈ 0.0622 mol. For $Cu^{2+}$→Cu, need 2 electrons per Cu: mol Cu = 0.0311. Mass = 0.0311 × 63.5 ≈ 1.97 g.',
    difficulty: 'hard',
    domain: 'electrochemistry',
    topicSlug: 'electrolytic-cells-faraday',
    formSet: 'A', part: 4,
  },
  // Form B
  {
    question: 'In a galvanic cell using Zn and Cu electrodes, which electrode is the anode?',
    options: [
      'Cu, because it has a higher reduction potential',
      'Zn, because it has a lower standard reduction potential',
      'Zn, because zinc is heavier',
      'Cu, because copper cations are reduced',
    ],
    correctAnswer: 1,
    explanation: 'The electrode with the LOWER (more negative) standard reduction potential is the anode (oxidation). E°$(Zn^{2+}/Zn)$ = −0.76 V vs. E°$(Cu^{2+}/Cu)$ = +0.34 V → Zn is the anode.',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-potentials',
    formSet: 'B', part: 3,
  },
  {
    question: 'At equilibrium in a galvanic cell, the cell potential E equals:',
    options: ['+1.0 V', 'E°cell', '0 V', '−E°cell'],
    correctAnswer: 2,
    explanation: 'When a galvanic cell reaches equilibrium, there is no net driving force: E = 0 V. The cell has "run down." At this point Q = K.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'nernst-equation-concentration',
    formSet: 'B', part: 1,
  },
  {
    question: 'In electrolysis of water, which gas is produced at the cathode?',
    options: ['$O_{2}$', '$H_{2}$', '$Cl_{2}$', '$H_{2}O$'],
    correctAnswer: 1,
    explanation: 'At the cathode, reduction occurs: $2H_{2}O$ + $2e^{-}$ → $H_{2}$ + $2OH^{-}$. Hydrogen gas is produced at the cathode. Oxygen is produced at the anode.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'electrolytic-cells-faraday',
    formSet: 'B', part: 3,
  },

  // ══════════════════════════════════════════════════════════════════
  //  ADDITIONAL QUESTIONS — gap-fill for under-represented topics
  // ══════════════════════════════════════════════════════════════════

  // --- properties-states-matter (was 0) ---
  {
    question: 'Which property best distinguishes a network covalent solid such as $SiO_{2}$ from a molecular solid such as solid $CO_{2}$?',
    options: ['A very high melting point, because melting breaks covalent bonds', 'Good electrical conductivity in the solid state', 'A low melting point, because only London dispersion forces are overcome', 'Malleability, because layers of atoms slide past one another'],
    correctAnswer: 0,
    explanation: 'In $SiO_{2}$ every atom is covalently bonded into one network, so melting it means breaking covalent bonds, which takes far more energy than overcoming the weak London dispersion forces between $CO_{2}$ molecules. Neither solid conducts electricity (no mobile charges), and malleability belongs to metals.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'properties-states-matter',
    formSet: 'A', part: 2,
  },
  {
    question: 'Compared to a gas sample at the same temperature, a liquid sample of the same substance has:',
    options: ['Higher kinetic energy per particle', 'Greater intermolecular spacing', 'Stronger intermolecular attractions relative to kinetic energy', 'Zero intermolecular forces'],
    correctAnswer: 2,
    explanation: 'In liquids, intermolecular attractions are significant relative to particle kinetic energy, keeping particles close together.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'properties-states-matter',
    formSet: 'B', part: 5,
  },
  {
    question: 'During a phase change from liquid to gas at the boiling point, the temperature:',
    options: ['Increases steadily', 'Decreases', 'Remains constant', 'Fluctuates randomly'],
    correctAnswer: 2,
    explanation: 'At the boiling point, added energy goes into overcoming intermolecular forces (enthalpy of vaporization) rather than increasing temperature.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'properties-states-matter',
    formSet: 'A', part: 4,
  },
  {
    question: 'A substance has low viscosity, moderate compressibility, and takes the shape of its container. It is most likely a:',
    options: ['Solid', 'Liquid', 'Amorphous solid', 'Gas'],
    correctAnswer: 3,
    explanation: 'Gases have low viscosity, are highly compressible (moderate here qualifies as well), and fill their container. The lack of fixed volume points to gas.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'properties-states-matter',
    formSet: 'B', part: 1,
  },

  // --- mixtures-separations (was 0) ---
  {
    question: 'Which separation technique relies on differences in boiling point?',
    options: ['Filtration', 'Distillation', 'Chromatography', 'Centrifugation'],
    correctAnswer: 1,
    explanation: 'Distillation separates components based on differing boiling points — the more volatile component evaporates first.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'mixtures-separations',
    formSet: 'A', part: 2,
  },
  {
    question: 'In paper chromatography, the component that travels farthest has the:',
    options: ['Strongest attraction to the stationary phase', 'Strongest attraction to the mobile phase', 'Highest molar mass', 'Lowest solubility'],
    correctAnswer: 1,
    explanation: 'Components more attracted to the mobile phase (solvent) travel farther up the paper, giving a higher Rf value.',
    difficulty: 'medium',
    domain: 'atomic-structure',
    topicSlug: 'mixtures-separations',
    formSet: 'B', part: 3,
  },
  {
    question: 'A mixture of hexane, $C_{6}H_{14}$ (bp 69 °C), and octane, $C_{8}H_{18}$ (bp 126 °C), is separated by fractional distillation. Why does hexane collect first?',
    options: ['Hexane has weaker London dispersion forces, so it has a higher vapor pressure', 'Hexane has stronger dipole–dipole forces, so it evaporates first', 'Hexane has weaker C–H covalent bonds, which break when it boils', 'Hexane is denser than octane, so its vapor rises first'],
    correctAnswer: 0,
    explanation: 'Both are nonpolar, so only London dispersion forces hold the liquids together. Hexane is smaller, with a less polarizable electron cloud, so its dispersion forces are weaker, its vapor pressure is higher and it boils first. Hexane has no dipole–dipole forces, boiling breaks no covalent bonds, and density does not decide the order (hexane is actually less dense).',
    difficulty: 'medium',
    domain: 'atomic-structure',
    topicSlug: 'mixtures-separations',
    formSet: 'A', part: 2,
  },
  {
    question: 'Two samples are taken from one jar of white powder. A 1.00 g sample contains 0.40 g of calcium, and a 2.50 g sample contains 0.85 g of calcium. What do these data indicate?',
    options: ['The powder is a mixture, because the mass percent of calcium differs between samples', 'The powder is a pure compound, because both samples contain calcium', 'The powder is a pure compound, because the larger sample contains more calcium', 'The powder is a pure element, because calcium is an element'],
    correctAnswer: 0,
    explanation: 'A pure compound has a fixed composition by mass. Here calcium is 0.40/1.00 = 40% of one sample but 0.85/2.50 = 34% of the other, so the powder cannot be a single pure substance. A larger sample of a compound contains more calcium in proportion, and the samples contain other matter besides calcium.',
    difficulty: 'medium',
    domain: 'atomic-structure',
    topicSlug: 'mixtures-separations',
    formSet: 'B', part: 1,
  },

  // --- intro-equilibrium (was 0) ---
  {
    question: 'At dynamic equilibrium, the forward and reverse reaction rates are:',
    options: ['Both zero', 'Equal and non-zero', 'Equal to the equilibrium constant', 'Constantly increasing'],
    correctAnswer: 1,
    explanation: 'Dynamic equilibrium means both reactions continue at equal rates, so concentrations remain constant over time.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'intro-equilibrium',
    formSet: 'A', part: 1,
  },
  {
    question: 'Which statement about a system at equilibrium is FALSE?',
    options: ['Concentrations of reactants and products are constant', 'The forward reaction has stopped', 'Both forward and reverse reactions are occurring', 'The system appears static macroscopically'],
    correctAnswer: 1,
    explanation: 'At equilibrium, both reactions continue — the system is dynamic. The forward reaction has NOT stopped; it just proceeds at the same rate as the reverse.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'intro-equilibrium',
    formSet: 'B', part: 1,
  },
  {
    question: 'For the equilibrium A(g) ⇌ 2B(g), the equilibrium expression Kc equals:',
    options: ['[A]/[B]$ {}^{2}$', '[B]$ {}^{2}$/[A]', '[A][B]$ {}^{2}$', '2[B]/[A]'],
    correctAnswer: 1,
    explanation: 'Kc = [products]^coefficients / [reactants]^coefficients = [B]$ {}^{2}$ / [A].',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'intro-equilibrium',
    formSet: 'A', part: 2,
  },
  {
    question: 'Pure solids and pure liquids are excluded from equilibrium expressions because:',
    options: ['They do not take part in the reaction at all', 'Their concentrations stay constant', 'They have no effect on the value of K', 'They are always present in large excess'], correctAnswer: 1,
    explanation: 'Pure solids and liquids have constant concentration (activity = 1), so they are incorporated into K and not written in the expression.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'intro-equilibrium',
    formSet: 'B', part: 3,
  },

  // --- spontaneity-free-energy-applications (was 0) ---
  {
    question: 'A reaction with ΔH < 0 and ΔS > 0 is spontaneous at:',
    options: ['High temperatures only', 'Low temperatures only', 'All temperatures', 'No temperature'],
    correctAnswer: 2,
    explanation: 'ΔG = ΔH − TΔS. With negative ΔH and positive ΔS, both terms contribute negatively to ΔG at any temperature.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'spontaneity-free-energy-applications',
    formSet: 'A', part: 2,
  },
  {
    question: 'The equation ΔG° = −RT ln K tells us that when K >> 1:',
    options: ['ΔG° is large and positive', 'ΔG° is approximately zero', 'ΔG° is large and negative', 'The reaction is non-spontaneous'],
    correctAnswer: 2,
    explanation: 'When K >> 1, ln K is large and positive, making ΔG° = −RT ln K a large negative number (products strongly favored).',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'spontaneity-free-energy-applications',
    formSet: 'B', part: 4,
  },
  {
    question: 'Coupling ATP hydrolysis (ΔG° = −30 kJ/mol) with a reaction having ΔG° = +20 kJ/mol gives an overall ΔG° of:',
    options: ['+50 kJ/mol', '−50 kJ/mol', '−10 kJ/mol', '+10 kJ/mol'],
    correctAnswer: 2,
    explanation: 'The overall ΔG° is the sum: (−30) + (+20) = −10 kJ/mol, making the coupled process spontaneous.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'spontaneity-free-energy-applications',
    formSet: 'A', part: 5,
  },
  {
    question: 'At the crossover temperature where a reaction changes spontaneity, ΔG equals:',
    options: ['ΔH', '−TΔS', '0', 'K'],
    correctAnswer: 2,
    explanation: 'The crossover temperature occurs when ΔG = 0 (ΔH = TΔS). Solving gives T = ΔH/ΔS.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'spontaneity-free-energy-applications',
    formSet: 'B', part: 1,
  },

  // --- galvanic-cells-thermo-applications (was 0) ---
  {
    question: 'The equation ΔG° = −nFE° connects free energy and cell potential. F represents:',
    options: ['Frequency', 'Faraday\'s constant (96,485 C/mol $e^{-}$)', 'Force in newtons', 'Formation energy'],
    correctAnswer: 1,
    explanation: 'F (Faraday\'s constant) is the charge per mole of electrons: 96,485 C/mol $e^{-}$.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-thermo-applications',
    formSet: 'A', part: 5,
  },
  {
    question: 'A galvanic cell with E°cell = +0.50 V and n = 2 has ΔG° approximately equal to:',
    options: ['−96.5 kJ', '−96,500 kJ', '+96.5 kJ', '−48.2 kJ'],
    correctAnswer: 0,
    explanation: 'ΔG° = −nFE° = −(2)(96,485)(0.50) = −96,485 J ≈ −96.5 kJ.',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-thermo-applications',
    formSet: 'B', part: 5,
  },
  {
    question: 'When E°cell is positive, K is _____ and ΔG° is _____.',
    options: ['< 1, positive', '> 1, negative', '= 1, zero', '< 1, negative'],
    correctAnswer: 1,
    explanation: 'Positive E° means the reaction is spontaneous: ΔG° < 0 (from ΔG° = −nFE°) and K > 1 (from ΔG° = −RT ln K).',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-thermo-applications',
    formSet: 'A', part: 5,
  },
  {
    question: 'A "dead" battery has reached equilibrium. At this point E equals:',
    options: ['E°', '2E°', '0', '−E°'],
    correctAnswer: 2,
    explanation: 'At equilibrium, Q = K and the Nernst equation gives E = 0. There is no net driving force remaining.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-thermo-applications',
    formSet: 'B', part: 7,
  },

  // --- reaction-quotient-le-chatelier (was 1) ---
  {
    question: 'If Q < K for a reaction, the system will shift:',
    options: ['Toward reactants', 'Toward products', 'No shift — it is at equilibrium', 'Impossible to determine'],
    correctAnswer: 1,
    explanation: 'Q < K means there are too few products relative to equilibrium. The reaction shifts forward (toward products) to increase Q to K.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'reaction-quotient-le-chatelier',
    formSet: 'A', part: 2,
  },
  {
    question: 'For an exothermic reaction at equilibrium, increasing the temperature will:',
    options: ['Increase K and shift right', 'Decrease K and shift left', 'Have no effect on K or position', 'Only increase the reaction rate'],
    correctAnswer: 1,
    explanation: 'For an exothermic reaction, heat can be treated as a product. Adding heat shifts left and decreases K.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'reaction-quotient-le-chatelier',
    formSet: 'B', part: 4,
  },
  {
    question: 'Adding a catalyst to a system at equilibrium changes:',
    options: ['K only', 'The equilibrium position', 'The rate of reaching equilibrium', 'Both K and the equilibrium position'],
    correctAnswer: 2,
    explanation: 'Catalysts lower activation energy for both forward and reverse reactions equally, reaching equilibrium faster but not shifting it.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'reaction-quotient-le-chatelier',
    formSet: 'A', part: 5,
  },

  // --- ice-tables-calculations (was 1) ---
  {
    question: 'In an ICE table, the "C" row represents:',
    options: ['Concentration at equilibrium', 'Change in concentration', 'Constant values', 'Catalyst amount'],
    correctAnswer: 1,
    explanation: 'ICE stands for Initial, Change, Equilibrium. The C row shows the change (±x) in each species as the system proceeds toward equilibrium.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'ice-tables-calculations',
    formSet: 'A', part: 1,
  },
  {
    question: 'For A ⇌ 2B, a mixture reaches equilibrium with [A] = 0.25 M. If K = 4.0, what is the equilibrium [B]?',
    options: ['0.5 M', '1.0 M', '2.0 M', '4.0 M'],
    correctAnswer: 1,
    explanation: 'K = $[B]^{2}$/[A], so $[B]^{2}$ = K·[A] = 4.0 × 0.25 = 1.0, giving [B] = 1.0 M. The 2.0 M trap squares the wrong way; 0.5 M halves instead of taking the square root.',
    difficulty: 'hard',
    domain: 'equilibrium',
    topicSlug: 'ice-tables-calculations',
    formSet: 'B', part: 3,
  },
  {
    question: 'When setting up an ICE table, if a product has a stoichiometric coefficient of 3, the change row for that product is written as:',
    options: ['+x', '+3x', '−3x', '3/x'],
    correctAnswer: 1,
    explanation: 'The change for each species is the stoichiometric coefficient times x. Products increase, so the change is +3x.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'ice-tables-calculations',
    formSet: 'A', part: 1,
  },

  // --- Additional questions for topics with only 2 (bump to 4–6 each) ---

  // moles-molar-mass
  {
    question: 'What is the molar mass of $Ca(OH)_{2}$?',
    options: ['57 g/mol', '74 g/mol', '40 g/mol', '96 g/mol'],
    correctAnswer: 1,
    explanation: 'Ca = 40, O = 16 × 2 = 32, H = 1 × 2 = 2. Total = 40 + 32 + 2 = 74 g/mol.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'moles-molar-mass',
    formSet: 'B', part: 2,
  },
  {
    question: 'How many molecules are in 2.0 mol of $H_{2}O$?',
    options: ['$6.02 \\times 10^{23}$', '$1.20 \\times 10^{24}$', '$3.01 \\times 10^{23}$', '$2.00 \\times 10^{24}$'],
    correctAnswer: 1,
    explanation: '2.0 mol × $6.02 \\times 10^{23}$ molecules/mol = $1.20 \\times 10^{24}$ molecules.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'moles-molar-mass',
    formSet: 'A', part: 1,
  },

  // electron-configuration
  {
    question: 'Which element has the ground-state electron configuration [Ne] $3s^{2}$ $3p^{4}$?',
    options: ['Phosphorus', 'Sulfur', 'Chlorine', 'Silicon'],
    correctAnswer: 1,
    explanation: '[Ne] = 10 electrons + $3s^{2}3p^{4}$ = 6 more → Z = 16 → Sulfur.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'electron-configuration',
    formSet: 'B', part: 4,
  },

  // periodic-trends
  {
    question: 'Which atom has the largest atomic radius?',
    options: ['Na', 'Mg', 'K', 'Ca'],
    correctAnswer: 2,
    explanation: 'K is farthest down and left among the choices. Atomic radius increases down a group and left across a period.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'periodic-trends',
    formSet: 'B', part: 2,
  },

  // photoelectron-spectroscopy
  {
    question: 'In a PES spectrum, the peak with the highest binding energy corresponds to:',
    options: ['Valence electrons', '1s electrons', 'The outermost shell', 'The most shielded electrons'],
    correctAnswer: 1,
    explanation: '1s electrons are closest to the nucleus with the least shielding, requiring the most energy to remove.',
    difficulty: 'easy',
    domain: 'atomic-structure',
    topicSlug: 'photoelectron-spectroscopy',
    formSet: 'B', part: 2,
  },

  // types-of-chemical-bonds
  {
    question: 'A metallic bond is best described as:',
    options: ['Sharing of electron pairs', 'Transfer of electrons', 'A sea of delocalized electrons', 'Attraction between dipoles'],
    correctAnswer: 2,
    explanation: 'In metallic bonding, valence electrons are delocalized across a lattice of metal cations, forming an "electron sea."',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'types-of-chemical-bonds',
    formSet: 'B', part: 3,
  },

  // lewis-structures-formal-charge
  {
    question: 'The formal charge on the nitrogen atom in the ammonium ion $(NH_{4}^{+})$ is:',
    options: ['0', '+1', '−1', '+2'],
    correctAnswer: 1,
    explanation: 'N has 5 valence $e^{-}$. In $NH_{4}^{+}$ it has 4 bonds and 0 lone pairs → FC = 5 − 0 − 4 = +1.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'lewis-structures-formal-charge',
    formSet: 'B', part: 4,
  },

  // vsepr-molecular-geometry
  {
    question: 'What is the molecular geometry of $SF_{4}$ (4 bonding pairs, 1 lone pair on S)?',
    options: ['Tetrahedral', 'Square planar', 'See-saw', 'Trigonal bipyramidal'],
    correctAnswer: 2,
    explanation: '$SF_{4}$ has 5 electron groups (trigonal bipyramidal domain). One lone pair in an equatorial position gives a see-saw shape.',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'vsepr-molecular-geometry',
    formSet: 'B', part: 4,
  },

  // hybridization-sigma-pi-bonds
  {
    question: 'A carbon atom forming a triple bond uses which hybridization?',
    options: ['$sp^{3}$', '$sp^{2}$', 'sp', 'No hybridization'],
    correctAnswer: 2,
    explanation: 'A triple bond consists of 1 σ and 2 π bonds. The carbon uses sp hybridization (2 electron groups: the triple bond + one other bond).',
    difficulty: 'medium',
    domain: 'bonding',
    topicSlug: 'hybridization-sigma-pi-bonds',
    formSet: 'B', part: 2,
  },

  // types-intermolecular-forces
  {
    question: 'Hydrogen bonding occurs when H is bonded to which atoms?',
    options: ['Any nonmetal', 'Only oxygen', 'N, O, or F', 'C, N, or O'],
    correctAnswer: 2,
    explanation: 'Hydrogen bonds form when H is covalently bonded to the highly electronegative atoms N, O, or F.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'types-intermolecular-forces',
    formSet: 'B', part: 3,
  },

  // solutions-solubility
  {
    question: 'Increasing temperature generally _____ the solubility of most solid solutes in water.',
    options: ['Decreases', 'Increases', 'Has no effect', 'Makes it zero'],
    correctAnswer: 1,
    explanation: 'For most solid solutes, dissolving is endothermic. Higher temperature provides more energy, increasing solubility.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'solutions-solubility',
    formSet: 'B', part: 1,
  },

  // ideal-gas-law
  {
    question: 'At STP (0 °C, 1 atm), one mole of an ideal gas occupies approximately:',
    options: ['11.2 L', '22.4 L', '44.8 L', '1.00 L'],
    correctAnswer: 1,
    explanation: 'The molar volume of an ideal gas at STP is 22.4 L/mol.',
    difficulty: 'easy',
    domain: 'bonding',
    topicSlug: 'ideal-gas-law',
    formSet: 'B', part: 2,
  },

  // reaction-types
  {
    question: 'The reaction Zn(s) + $Cu^{2+}(aq)$ → $Zn^{2+}(aq)$ + Cu(s) is best classified as:',
    options: [
      'Precipitation',
      'Acid-base',
      'Redox',
      'Proton transfer',
    ],
    correctAnswer: 2,
    explanation: 'Zinc loses two electrons (0 → +2) and copper(II) ions gain them (+2 → 0), so electrons are transferred and the reaction is redox (CED 4.7.A.2). No solid forms from two solutions and no proton moves, so it is neither precipitation nor acid-base.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'reaction-types',
    formSet: 'B', part: 1,
  },

  // stoichiometry-limiting-reactants
  {
    question: 'The limiting reactant determines:',
    options: ['The color of the products', 'The maximum amount of product formed', 'The speed of the reaction', 'The equilibrium constant'],
    correctAnswer: 1,
    explanation: 'The limiting reactant is completely consumed first, capping the amount of product that can form.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'stoichiometry-limiting-reactants',
    formSet: 'B', part: 3,
  },

  // net-ionic-equations
  {
    question: 'Spectator ions in a net ionic equation are ions that:',
    options: ['Form a precipitate with another ion', 'Are oxidized or reduced in the reaction', 'Appear unchanged on both sides', 'Exist only as dissolved gas molecules'], correctAnswer: 2,
    explanation: 'Spectator ions appear in identical form on both sides of the equation and do not participate in the net reaction.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'net-ionic-equations',
    formSet: 'B', part: 3,
  },

  // oxidation-reduction-reactions
  {
    question: 'In a redox reaction, the species that is oxidized:',
    options: [
      'Gains electrons, so its oxidation number falls',
      'Loses electrons, so its oxidation number rises',
      'Keeps its electrons and its oxidation number',
      'Gains protons, so its oxidation number rises',
    ],
    correctAnswer: 1,
    explanation: 'Oxidation is the loss of electrons, which raises the oxidation number of the species oxidized (CED 4.7.A.3). Gaining electrons is reduction, and gaining protons is an acid-base change, not oxidation.',
    difficulty: 'easy',
    domain: 'reactions',
    topicSlug: 'oxidation-reduction-reactions',
    formSet: 'B', part: 2,
  },

  // reaction-rates-and-rate-laws
  {
    question: 'For the rate law rate = k[A]$ {}^{2}$[B], what is the overall reaction order?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 2,
    explanation: 'Overall order = sum of exponents = 2 + 1 = 3.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'reaction-rates-and-rate-laws',
    formSet: 'B', part: 3,
  },

  // integrated-rate-laws
  {
    question: 'For a first-order reaction, a plot of ln[A] vs. time gives:',
    options: ['A parabola', 'A straight line', 'An exponential curve', 'A horizontal line'],
    correctAnswer: 1,
    explanation: 'The integrated first-order rate law ln[A] = ln[A]$ {}_{0}$ − kt is linear in ln[A] vs. t, with slope = −k.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'integrated-rate-laws',
    formSet: 'B', part: 2,
  },

  // activation-energy-arrhenius
  {
    question: 'The Arrhenius equation predicts that reaction rate increases with temperature because:',
    options: ['The equilibrium constant increases with T', 'More collisions exceed $E_a$', 'The equilibrium shifts toward the products', 'Catalysts in the mixture become more effective'], correctAnswer: 1,
    explanation: 'Higher temperature gives particles more kinetic energy, increasing the fraction that exceeds Ea and can react.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'activation-energy-arrhenius',
    formSet: 'B', part: 3,
  },

  // reaction-mechanisms
  {
    question: 'An intermediate in a reaction mechanism is a species that:',
    options: ['Appears in the overall balanced equation', 'Forms in one step, then is used up', 'Speeds up the reaction without being consumed', 'Is the final product of the last step'], correctAnswer: 1,
    explanation: 'Intermediates are produced in one elementary step and consumed in a subsequent step. They do not appear in the overall equation.',
    difficulty: 'easy',
    domain: 'kinetics',
    topicSlug: 'reaction-mechanisms',
    formSet: 'B', part: 2,
  },

  // enthalpy-calorimetry
  {
    question: 'In a coffee-cup calorimeter, q = mcΔT. If m = 100 g, c = 4.18 J/g·°C, and ΔT = 5 °C, then q equals:',
    options: ['2,090 J', '418 J', '20,900 J', '209 J'],
    correctAnswer: 0,
    explanation: 'q = (100)(4.18)(5) = 2,090 J.',
    difficulty: 'easy',
    domain: 'thermodynamics',
    topicSlug: 'enthalpy-calorimetry',
    formSet: 'B', part: 3,
  },

  // gibbs-free-energy
  {
    question: 'If ΔH = −100 kJ and ΔS = −200 J/K at 400 K, what is ΔG?',
    options: ['+20 kJ', '−20 kJ', '−180 kJ', '+80 kJ'],
    correctAnswer: 1,
    explanation: 'ΔG = ΔH − TΔS = (−100 kJ) − (400)(−0.200 kJ/K) = −100 + 80 = −20 kJ.',
    difficulty: 'medium',
    domain: 'thermodynamics',
    topicSlug: 'gibbs-free-energy',
    formSet: 'B', part: 1,
  },

  // equilibrium-constants-expressions
  {
    question: 'For $N_{2}O_{4}(g)$ ⇌ $2NO_{2}(g)$, which expression is $K_p$?',
    options: [
      '$P_{NO_{2}}^{2}/P_{N_{2}O_{4}}$',
      '$P_{N_{2}O_{4}}/P_{NO_{2}}^{2}$',
      '$2P_{NO_{2}}/P_{N_{2}O_{4}}$',
      '$P_{NO_{2}}/P_{N_{2}O_{4}}$',
    ],
    correctAnswer: 0,
    explanation: '$K_p$ uses the equilibrium partial pressures of the gases, each raised to its coefficient, products over reactants (CED 7.3). The coefficient 2 becomes an exponent, not a multiplier, and the expression is not inverted.',
    difficulty: 'medium',
    domain: 'equilibrium',
    topicSlug: 'equilibrium-constants-expressions',
    formSet: 'B', part: 3,
  },
  {
    question: 'For $2SO_{2}(g)$ + $O_{2}(g)$ ⇌ $2SO_{3}(g)$, the expression for Kc is:',
    options: ['[$SO_{3}$]$ {}^{2}$ / ([$SO_{2}$]$ {}^{2}$[$O_{2}$])', '[$SO_{2}$]$ {}^{2}$[$O_{2}$] / [$SO_{3}$]$ {}^{2}$', '2[$SO_{3}$] / (2[$SO_{2}$] + [$O_{2}$])', '[$SO_{3}$] / [$SO_{2}$][$O_{2}$]'],
    correctAnswer: 0,
    explanation: 'Kc = [products]^coeff / [reactants]^coeff = [$SO_{3}$]$ {}^{2}$ / ([$SO_{2}$]$ {}^{2}$[$O_{2}$]).',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'equilibrium-constants-expressions',
    formSet: 'A', part: 2,
  },

  // le-chatelier-equilibrium-shifts
  {
    question: 'Adding an inert gas at constant volume to an equilibrium system will:',
    options: ['Shift toward products', 'Shift toward reactants', 'Have no effect on position', 'Change K'],
    correctAnswer: 2,
    explanation: 'At constant volume, an inert gas does not change the partial pressures of any reactant or product, so no shift occurs.',
    difficulty: 'easy',
    domain: 'equilibrium',
    topicSlug: 'le-chatelier-equilibrium-shifts',
    formSet: 'B', part: 5,
  },

  // solubility-ksp

  // weak-acids-bases-ka-kb
  {
    question: 'A weak acid with Ka = $1.8 \\times 10^{-5}$ has a conjugate base with Kb equal to:',
    options: ['$1.8 \\times 10^{-5}$', '$5.6 \\times 10^{-10}$', '$1.0 \\times 10^{-14}$', '$5.6 \\times 10^{-8}$'],
    correctAnswer: 1,
    explanation: 'Ka × Kb = Kw = $1.0 \\times 10^{-14}$. Kb = Kw / Ka = $1.0 \\times 10^{-14}$ / $1.8 \\times 10^{-5}$ ≈ $5.6 \\times 10^{-10}$.',
    difficulty: 'medium',
    domain: 'acids-bases',
    topicSlug: 'weak-acids-bases-ka-kb',
    formSet: 'B', part: 4,
  },

  // buffer-solutions-henderson-hasselbalch
  {
    question: 'A buffer with equal concentrations of weak acid and conjugate base has pH equal to:',
    options: ['7.00', 'pKa', 'pKb', '14 − pKa'],
    correctAnswer: 1,
    explanation: 'When [HA] = [$A^{-}$], the Henderson-Hasselbalch equation gives pH = pKa + log(1) = pKa.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'buffer-solutions-henderson-hasselbalch',
    formSet: 'B', part: 3,
  },

  // acid-base-titrations
  {
    question: 'At the equivalence point of a strong acid–strong base titration, the pH is:',
    options: ['Less than 7', '7', 'Greater than 7', 'Equal to pKa'],
    correctAnswer: 1,
    explanation: 'The salt formed by a strong acid and strong base does not hydrolyze. The solution is neutral with pH = 7.',
    difficulty: 'easy',
    domain: 'acids-bases',
    topicSlug: 'acid-base-titrations',
    formSet: 'B', part: 1,
  },

  // nernst-equation-concentration
  {
    question: 'In the Nernst equation, E = E° − (RT/nF) ln Q, what does n represent?',
    options: ['Number of moles of product', 'Number of moles of electrons transferred', 'Number of electrodes', 'Avogadro\'s number'],
    correctAnswer: 1,
    explanation: 'n is the number of moles of electrons transferred in the balanced redox reaction.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'nernst-equation-concentration',
    formSet: 'A', part: 1,
  },

  // electrolytic-cells-faraday
  {
    question: 'How many coulombs are needed to deposit 1 mole of Cu from $Cu^{2+}$ (2 electrons per ion)?',
    options: ['96,485 C', '192,970 C', '48,243 C', '289,455 C'],
    correctAnswer: 1,
    explanation: '$Cu^{2+}$ + $2e^{-}$ → Cu requires 2 mol $e^{-}$ per mol Cu. Charge = 2 × 96,485 = 192,970 C.',
    difficulty: 'medium',
    domain: 'electrochemistry',
    topicSlug: 'electrolytic-cells-faraday',
    formSet: 'A', part: 4,
  },

  // galvanic-cells-potentials
  {
    question: 'In a Zn/Cu²⁺ galvanic cell with a $KNO_{3}$ salt bridge, which way do the nitrate ions move?',
    options: [
      'Into the zinc (anode) half-cell',
      'Into the copper (cathode) half-cell',
      'Into the external wire',
      'Nowhere; they stay in the bridge',
    ],
    correctAnswer: 0,
    explanation: 'Zinc is oxidized at the anode, adding $Zn^{2+}$ to that compartment, so nitrate ions move toward it to keep the solution neutral. Potassium ions move toward the copper cathode, where $Cu^{2+}$ is removed; ions never travel through the wire.',
    difficulty: 'easy',
    domain: 'electrochemistry',
    topicSlug: 'galvanic-cells-potentials',
    formSet: 'A', part: 2,
  },

  // ══════════════════════════════════════════════════════════════════
  //  BATCH 2 — Additional questions for repeat-quiz variety
  // ══════════════════════════════════════════════════════════════════

  // ── moles-molar-mass (batch 2 — had 4, adding 4 → 8) ──────────
  { question: 'How many atoms are in 2 moles of helium?', options: ['$6.02 \\times 10^{23}$', '$1.204 \\times 10^{24}$', '$3.01 \\times 10^{23}$', '$2$'], correctAnswer: 1, explanation: '$2 \\times 6.022 \\times 10^{23} = 1.204 \\times 10^{24}$ atoms.', difficulty: 'easy', domain: 'reactions', topicSlug: 'moles-molar-mass', formSet: 'A', part: 1 },
  { question: 'The molar mass of $Ca(OH)_{2}$ is:', options: ['57 g/mol', '74 g/mol', '40 g/mol', '114 g/mol'], correctAnswer: 1, explanation: '$40 + 2(16 + 1) = 40 + 34 = 74$ g/mol.', difficulty: 'easy', domain: 'reactions', topicSlug: 'moles-molar-mass', formSet: 'B', part: 2 },
  { question: 'If 180 g of glucose ($C_6H_{12}O_6$, MM = 180 g/mol) is dissolved, how many moles is that?', options: ['0.5 mol', '1 mol', '2 mol', '180 mol'], correctAnswer: 1, explanation: '$n = m/M = 180/180 = 1$ mol.', difficulty: 'easy', domain: 'reactions', topicSlug: 'moles-molar-mass', formSet: 'both', part: 3 },
  { question: 'How many hydrogen atoms are in 0.250 mol of $H_{2}O$?', options: ['$1.51 \\times 10^{23}$', '$3.01 \\times 10^{23}$', '$4.52 \\times 10^{23}$', '$6.02 \\times 10^{23}$'], correctAnswer: 1, explanation: '0.250 mol × $6.022 \\times 10^{23}$ molecules/mol = $1.51 \\times 10^{23}$ molecules, and each molecule has 2 H atoms, so there are $3.01 \\times 10^{23}$ H atoms. $1.51 \\times 10^{23}$ counts molecules, $4.52 \\times 10^{23}$ counts all three atoms in each molecule, and $6.02 \\times 10^{23}$ is one full mole.', difficulty: 'easy', domain: 'reactions', topicSlug: 'moles-molar-mass', formSet: 'A', part: 1 },

  // ── electron-configuration (batch 2 — had 3, adding 5 → 8) ─────
  { question: 'The electron configuration of Fe (Z = 26) is:', options: ['[Ar] $4s^{2}$ $3d^{6}$', '[Ar] $3d^{8}$', '[Ar] $4s^{2}$ $3d^{4}$', '[Ar] $4s^{1}$ $3d^{7}$'], correctAnswer: 0, explanation: 'Iron: [Ar] $4s^{2}$ $3d^{6}$. The 4s fills before 3d.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'A', part: 4 },
  { question: 'Hund\'s rule states that electrons:', options: ['Fill the lowest energy orbital first', 'Occupy degenerate orbitals singly before pairing', 'Pair up in each orbital before moving on', 'Pair with opposite spins only'], correctAnswer: 1, explanation: 'Hund: maximize spin by filling each orbital of a subshell singly first.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'B', part: 3 },
  { question: 'Which element has the configuration [Ne] $3s^{2}$ $3p^{5}$?', options: ['Chlorine', 'Argon', 'Sulfur', 'Fluorine'], correctAnswer: 0, explanation: '[Ne] $3s^{2}$ $3p^{5}$ = 10 + 7 = 17 electrons → Cl.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'A', part: 4 },
  { question: 'The Pauli exclusion principle says that:', options: ['Two electrons in the same orbital must have opposite spins', 'Electrons fill the lowest energy first', 'Each orbital holds 3 electrons', 'All electrons have the same spin'], correctAnswer: 0, explanation: 'An orbital holds at most two electrons, and those two must have opposite spins. Filling the lowest energy first is the Aufbau principle, not Pauli.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'B', part: 3 },
  { question: 'Which species has the ground-state electron configuration $1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{6}$?', options: ['$Na^{+}$', '$S^{2-}$', '$O^{2-}$', '$Al^{3+}$'], correctAnswer: 1, explanation: '$S^{2-}$ has 16 + 2 = 18 electrons, matching the argon configuration $1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{6}$. $Na^{+}$, $O^{2-}$, and $Al^{3+}$ each have 10 electrons (the neon configuration).', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'both', part: 5 },

  // ── periodic-trends (batch 2 — had 3, adding 5 → 8) ────────────
  { question: 'Across a period, atomic radius generally:', options: ['Increases', 'Decreases', 'Stays the same', 'Oscillates'], correctAnswer: 1, explanation: 'More protons pull electrons closer → smaller radius.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 2 },
  { question: 'Down a group, ionization energy generally:', options: ['Increases', 'Decreases', 'Stays constant', 'Doubles'], correctAnswer: 1, explanation: 'Outer electrons are farther from the nucleus → easier to remove.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'B', part: 3 },
  { question: 'Electronegativity is highest for:', options: ['Cesium', 'Francium', 'Fluorine', 'Helium'], correctAnswer: 2, explanation: 'F (top right, excluding noble gases) has the highest electronegativity (3.98 Pauling).', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 5 },
  { question: 'Which has the largest atomic radius?', options: ['Li', 'Na', 'K', 'Rb'], correctAnswer: 3, explanation: 'Down a group, radius increases; Rb is the lowest listed.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'B', part: 2 },
  { question: 'Electron affinity becomes more negative (more exothermic) going ___ and ___ on the periodic table.', options: ['Left; down', 'Right; up', 'Left; up', 'Right; down'], correctAnswer: 1, explanation: 'Halogens (right, near top) have the most negative electron affinities.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'both', part: 4 },

  // ── photoelectron-spectroscopy (batch 2 — had 3, adding 5 → 8) ──
  { question: 'In a PES spectrum, peaks farther to the left (higher binding energy) correspond to:', options: ['Valence electrons in the outermost shell', 'Core electrons closer to the nucleus', 'Electrons that are most strongly shielded', 'Electrons in the highest-energy subshell'], correctAnswer: 1, explanation: 'Higher BE = more tightly bound = closer to the nucleus.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 4 },
  { question: 'The height of a PES peak tells you:', options: ['Binding energy of those electrons', 'Relative number of electrons', 'Average atomic mass of the sample', 'Wavelength of the light that was used'], correctAnswer: 1, explanation: 'Peak height ∝ number of electrons with that binding energy.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'B', part: 2 },
  { question: 'An element shows PES peaks at very high BE (2 electrons), moderate BE (2), and low BE (3). It is likely:', options: ['Nitrogen', 'Oxygen', 'Carbon', 'Boron'], correctAnswer: 0, explanation: '$1s^{2}$ $2s^{2}$ $2p^{3}$ = 7 electrons → Nitrogen.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 3 },
  { question: 'PES relies on the ___ effect.', options: ['Compton', 'Photoelectric', 'Doppler', 'Zeeman'], correctAnswer: 1, explanation: 'Photons eject electrons; KE measured to deduce binding energy.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'B', part: 1 },
  { question: 'In photoelectron spectra of neutral carbon and neutral nitrogen atoms, the 1s peak of nitrogen appears at:', options: ['A lower binding energy, because nitrogen atoms are larger', 'The same binding energy, because both peaks correspond to two electrons', 'Zero binding energy, because 1s electrons are core electrons', 'A higher binding energy, because nitrogen has a greater nuclear charge'], correctAnswer: 3, explanation: 'Nitrogen has one more proton than carbon, so its 1s electrons experience a stronger Coulombic attraction to the nucleus and require more energy to remove. The 1s peak shifts to higher binding energy.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'both', part: 5 },

  // ── types-of-chemical-bonds (batch 2 — had 3, adding 5 → 8) ────
  { question: 'An ionic bond forms between:', options: ['Two nonmetals', 'A metal and a nonmetal', 'Two metals', 'Two noble gases'], correctAnswer: 1, explanation: 'Large electronegativity difference → electron transfer → ionic bond.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'A', part: 1 },
  { question: 'A metallic bond is best described as:', options: ['A shared electron pair between two atoms', 'Cations in a sea of mobile electrons', 'Electrons transferred from one atom to another', 'A weak attraction between molecular dipoles'], correctAnswer: 1, explanation: 'Metal atoms release valence electrons into a delocalized "sea."', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'B', part: 3 },
  { question: 'In a polar covalent bond, electrons are:', options: ['Transferred completely', 'Shared equally', 'Shared unequally', 'Not involved'], correctAnswer: 2, explanation: 'Moderate ΔEN → unequal sharing → partial charges.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'A', part: 4 },
  { question: 'Bond strength generally ___ as bond order increases.', options: ['Decreases', 'Increases', 'Stays the same', 'Becomes zero'], correctAnswer: 1, explanation: 'Triple > double > single bond strength.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'B', part: 2 },
  { question: 'Which compound is most likely ionic?', options: ['$CO_{2}$', '$H_{2}O$', 'NaCl', '$CH_{4}$'], correctAnswer: 2, explanation: 'Na (metal) + Cl (nonmetal) → large ΔEN → ionic.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'both', part: 5 },

  // ── lewis-structures-formal-charge (batch 2 — had 3, adding 5 → 8)
  { question: 'Formal charge = valence electrons − (lone pair $e^{-}$ + ½ bonding $e^{-}$). For the N in $NH_{3}$:', options: ['0', '+1', '−1', '+2'], correctAnswer: 0, explanation: 'N has 5 valence $e^{-}$. In $NH_{3}$: 2 lone pair + ½(6 bonding) = 2 + 3 = 5. FC = 5 − 5 = 0.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 4 },
  { question: 'The best Lewis structure minimizes:', options: ['The number of bonds', 'Formal charges on all atoms', 'Lone pairs', 'Electronegativity differences'], correctAnswer: 1, explanation: 'Lower formal charges → more stable → preferred structure.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'B', part: 4 },
  { question: 'How many lone pairs are on the O in $H_{2}O$?', options: ['0', '1', '2', '3'], correctAnswer: 2, explanation: 'O has 6 valence $e^{-}$; 2 used in bonds → 4 remaining = 2 lone pairs.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 2 },
  { question: 'A resonance structure is needed when:', options: ['There is only one valid Lewis structure', 'Equivalent structures can be drawn', 'The molecule has only single bonds to hydrogen', 'Every atom already has a zero formal charge'], correctAnswer: 1, explanation: 'Resonance = multiple structures differing only in electron placement.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'B', part: 5 },
  { question: 'Octet exceptions include molecules with:', options: ['Only single bonds', 'Only noble-gas atoms', 'Expanded octets on period 3+ atoms', 'Only hydrogen atoms'], correctAnswer: 2, explanation: 'Central atoms from period 3 and below (such as P, S and Xe) can hold more than 8 electrons, as in $PCl_{5}$ and $SF_{6}$. Single bonds alone do not make an octet exception.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'both', part: 6 },

  // ── vsepr-molecular-geometry (batch 2 — had 3, adding 5 → 8) ───
  { question: 'Water has 2 bonds and 2 lone pairs. Its shape is:', options: ['Linear', 'Bent', 'Tetrahedral', 'Trigonal planar'], correctAnswer: 1, explanation: '4 $e^{-}$ groups (tetrahedral $e^{-}$ geometry) but 2 LP → bent molecular shape.', difficulty: 'easy', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'B', part: 1 },
  { question: '$NH_{3}$ has ___ molecular geometry.', options: ['Tetrahedral', 'Trigonal pyramidal', 'Trigonal planar', 'Bent'], correctAnswer: 1, explanation: '3 bonds + 1 LP → trigonal pyramidal.', difficulty: 'easy', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'A', part: 5 },
  { question: 'The bond angle in an ideal trigonal planar molecule is:', options: ['90°', '109.5°', '120°', '180°'], correctAnswer: 2, explanation: '3 groups in a plane: 360°/3 = 120° apart.', difficulty: 'easy', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'B', part: 2 },
  { question: 'Lone pairs ___ bond angles compared to the ideal geometry.', options: ['Increase', 'Decrease', 'Don\'t affect', 'Double'], correctAnswer: 1, explanation: 'Lone pairs exert greater repulsion → compress bond angles.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'both', part: 4 },

  // ── hybridization-sigma-pi-bonds (batch 2 — had 3, adding 5 → 8)
  { question: 'How many sigma and pi bonds are in a C=C double bond?', options: ['2σ, 0π', '1σ, 1π', '0σ, 2π', '2σ, 2π'], correctAnswer: 1, explanation: 'A double bond = 1 sigma (head-on) + 1 pi (side-to-side overlap).', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'B', part: 3 },
  { question: 'In ethane $(C_{2}H_{6})$, each carbon is ___ hybridized.', options: ['sp', '$sp^{2}$', '$sp^{3}$', 'unhybridized'], correctAnswer: 2, explanation: '4 groups around each C → $sp^{3}$.', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'A', part: 1 },
  { question: '$sp^{2}$ hybridization gives ___ geometry.', options: ['Linear', 'Tetrahedral', 'Trigonal planar', 'Octahedral'], correctAnswer: 2, explanation: '3 hybrid orbitals in a plane at 120° → trigonal planar.', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'B', part: 2 },
  { question: 'Pi bonds form from ___ overlap of p orbitals.', options: ['Head-on', 'Side-by-side (lateral)', 'Diagonal', 's-orbital'], correctAnswer: 1, explanation: 'Pi bonds = lateral overlap of unhybridized p orbitals above and below the bond axis.', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'both', part: 3 },

  // ── types-intermolecular-forces (batch 2 — had 3, adding 5 → 8) ─
  { question: 'London dispersion forces are present in:', options: ['Only polar molecules', 'Only nonpolar molecules', 'All molecules', 'Only ionic compounds'], correctAnswer: 2, explanation: 'LDF arise from temporary dipoles and exist in ALL molecules/atoms.', difficulty: 'easy', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'B', part: 1 },
  { question: 'Which has the highest boiling point: $CH_{4}$, $SiH_{4}$, $GeH_{4}$, $SnH_{4}$?', options: ['$CH_{4}$', '$SiH_{4}$', '$GeH_{4}$', '$SnH_{4}$'], correctAnswer: 3, explanation: 'All nonpolar → only LDF → larger molar mass → stronger LDF → higher BP.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'A', part: 1 },
  { question: 'Dipole-dipole forces exist between molecules that are:', options: ['Nonpolar', 'Polar', 'Ionic', 'Metallic'], correctAnswer: 1, explanation: 'Permanent dipoles attract each other → dipole-dipole interaction.', difficulty: 'easy', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'B', part: 2 },
  { question: 'Water has an unusually high boiling point due to:', options: ['Its large molar mass', 'Strong hydrogen bonding', 'London dispersion forces', 'Covalent network bonding'], correctAnswer: 1, explanation: 'Extensive H-bonding in water raises BP far above similar-mass molecules.', difficulty: 'easy', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'both', part: 3 },

  // ── ideal-gas-law (batch 2 — had 3, adding 5 → 8) ──────────────
  { question: 'At constant $T$ and $n$, if volume doubles, pressure:', options: ['Doubles', 'Halves', 'Stays the same', 'Quadruples'], correctAnswer: 1, explanation: 'Boyle\'s law: $P_1V_1 = P_2V_2$. Double $V$ → half $P$.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 2 },
  { question: 'At constant $P$ and $n$, if $T$ doubles (in K), volume:', options: ['Halves', 'Doubles', 'Stays the same', 'Quadruples'], correctAnswer: 1, explanation: 'Charles\'s law: $V/T = \\text{const}$. Double $T$ → double $V$.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 2 },
  { question: '2 moles of gas at 300 K in 10 L. What is $P$? ($R = 0.0821$ L·atm/(mol·K))', options: ['4.93 atm', '49.3 atm', '0.493 atm', '2.46 atm'], correctAnswer: 0, explanation: '$P = nRT/V = 2(0.0821)(300)/10 = 4.93$ atm.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 3 },
  { question: 'Dalton\'s law states that total pressure equals the sum of:', options: ['Volumes', 'Moles', 'Partial pressures', 'Temperatures'], correctAnswer: 2, explanation: '$P_{total} = P_1 + P_2 + P_3 + \\cdots$ (each gas contributes independently).', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 5 },
  { question: 'Real gases deviate most from ideal behavior at:', options: ['High T, low P', 'Low T, high P', 'STP', 'Any condition'], correctAnswer: 1, explanation: 'Low T → slow molecules feel IMF; high P → molecules occupy significant volume.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'both', part: 7 },

  // ── solutions-solubility (batch 2 — had 3, adding 5 → 8) ───────
  { question: '"Like dissolves like" means:', options: ['All substances dissolve in water', 'Polar solutes dissolve in polar solvents', 'Temperature doesn\'t matter', 'Solubility is always high'], correctAnswer: 1, explanation: 'Polar/ionic in polar solvents; nonpolar in nonpolar solvents.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 1 },
  { question: 'Molarity (M) is defined as:', options: ['Moles solute / L solvent', 'Moles solute / L solution', 'Grams solute / L solution', 'Moles solute / moles solvent'], correctAnswer: 1, explanation: '$M = n/V$ (moles per liter of solution).', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'B', part: 2 },
  { question: 'Dissolving NaCl in water is aided by:', options: ['London forces', 'Ion-dipole interactions', 'Nonpolar bonding', 'Metallic bonding'], correctAnswer: 1, explanation: 'Water dipoles surround $Na^{+}$ and $Cl^{-}$ → ion-dipole interaction.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 4 },
  { question: 'A solution with more solute than the equilibrium amount is:', options: ['Unsaturated', 'Saturated', 'Supersaturated', 'Dilute'], correctAnswer: 2, explanation: 'Supersaturated: dissolved solute exceeds the normal solubility limit.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'B', part: 1 },
  { question: 'Increasing temperature ___ the solubility of most solid solutes.', options: ['Decreases', 'Increases', 'Does not affect', 'Eliminates'], correctAnswer: 1, explanation: 'Most solid dissolution is endothermic → heat favors dissolving (Le Chatelier).', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'both', part: 1 },

  // ── reaction-types (batch 2 — had 3, adding 5 → 8) ─────────────
  { question: 'Which observation, by itself, best shows that mixing two clear aqueous solutions caused a precipitation reaction?', options: ['The mixture gets warmer', 'A solid forms and settles', 'Bubbles of gas are released', 'The total volume increases'], correctAnswer: 1, explanation: 'A precipitation reaction produces an insoluble or sparingly soluble ionic solid from ions in solution (CED 4.7.A.5), so a solid settling out is the direct evidence. Temperature changes and gas formation can accompany many reaction types, and volume changes are not evidence of a precipitate.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 2 },
  { question: 'Combustion of a hydrocarbon always produces:', options: ['$O_{2}$ and $H_{2}$', '$CO_{2}$ and $H_{2}O$', 'CO and $H_{2}O$', 'C and $H_{2}O$'], correctAnswer: 1, explanation: '$C_xH_y + O_2 \\to CO_2 + H_2O$ (complete combustion).', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'B', part: 3 },
  { question: 'Mg(s) + 2HCl(aq) → $MgCl_{2}(aq)$ + $H_{2}(g)$ is best classified as:', options: ['Acid-base, since HCl is an acid', 'Redox, since Mg gives electrons to H⁺', 'Precipitation, since a solid salt forms', 'Acid-base, since a salt and water form'], correctAnswer: 1, explanation: 'Magnesium goes from 0 to +2 and hydrogen from +1 to 0, so electrons move from Mg to $H^{+}$ and the reaction is redox (CED 4.7.A.2). HCl is an acid, but no proton is transferred to a base, no water forms, and $MgCl_{2}$ stays dissolved.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 1 },
  { question: '$AgNO_{3}(aq)$ + NaCl(aq) → AgCl(s) + $NaNO_{3}(aq)$ is best classified as:', options: ['Redox', 'Acid-base', 'Precipitation', 'Gas evolution'], correctAnswer: 2, explanation: 'Two soluble ionic compounds exchange partners and solid AgCl forms, which is a precipitation reaction (CED 4.7.A.5). No oxidation numbers change, so it is not redox, and no proton is transferred or gas produced.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'B', part: 2 },
  { question: 'Why is 2$KClO_{3}(s)$ → 2KCl(s) + 3$O_{2}(g)$ classified as a redox reaction?', options: ['Cl goes from +5 to −1 while O goes from −2 to 0', 'K goes from +1 to 0 while Cl goes from +5 to −1', 'O goes from −2 to −1 while K goes from 0 to +1', 'A gas forms, and gas formation signals a redox change'], correctAnswer: 0, explanation: 'In $KClO_{3}$, Cl is +5 and O is −2; in the products Cl is −1 (in KCl) and O is 0 (in $O_{2}$). Chlorine is reduced and oxygen is oxidized (CED 4.7.A.4). Potassium stays +1 throughout, and forming a gas does not by itself make a reaction redox.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'both', part: 6 },

  // ── stoichiometry-limiting-reactants (batch 2 — had 3, adding 5 → 8)
  { question: 'If 4 mol $H_{2}$ reacts with 1 mol $O_{2}$ ($2H_2 + O_2 \\to 2H_2O$), the limiting reactant is:', options: ['$H_{2}$', '$O_{2}$', '$H_{2}O$', 'Neither'], correctAnswer: 1, explanation: '1 mol $O_{2}$ requires 2 mol $H_{2}$. Only 1 mol $O_{2}$ → produces 2 mol $H_{2}O$; 2 mol $H_{2}$ excess.', difficulty: 'medium', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'B', part: 3 },
  { question: 'Percent yield = (actual / theoretical) × 100. If 8 g produced out of 10 g theoretical:', options: ['80%', '125%', '8%', '10%'], correctAnswer: 0, explanation: '$(8/10) \\times 100 = 80\\%$.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'A', part: 4 },
  { question: 'In stoichiometry, mole ratios come from:', options: ['Molar masses', 'Coefficients in the balanced equation', 'Densities', 'Electron configurations'], correctAnswer: 1, explanation: 'Balanced equation coefficients give mole ratios of reactants and products.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'B', part: 1 },
  { question: 'The excess reactant is the one that:', options: ['Is used up first', 'Remains after the reaction', 'Has the highest molar mass', 'Is the catalyst'], correctAnswer: 1, explanation: 'Excess reactant = leftover after the limiting reactant is consumed.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'both', part: 3 },

  // ── net-ionic-equations (batch 2 — had 3, adding 5 → 8) ────────
  { question: 'Spectator ions are ions that:', options: ['React to form a precipitate', 'Appear unchanged on both sides of the equation', 'Only exist in the gas phase', 'Are always polyatomic'], correctAnswer: 1, explanation: 'Spectator ions don\'t change → cancel out → not in net ionic equation.', difficulty: 'easy', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 3 },
  { question: 'A compound written as molecules (not ions) in an ionic equation is:', options: ['Always a gas', 'A weak electrolyte, solid, or liquid', 'Always an acid', 'Always soluble'], correctAnswer: 1, explanation: 'Weak electrolytes, solids, liquids, and gases are written in molecular form.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 2 },
  { question: 'Strong electrolytes are written as ___ in ionic equations.', options: ['Molecules', 'Separated ions', 'Gases', 'Precipitates'], correctAnswer: 1, explanation: 'Strong electrolytes fully dissociate → written as separate ions.', difficulty: 'easy', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'B', part: 1 },
  { question: 'If mixing two solutions produces no precipitate, no gas, and no water, the net ionic equation is:', options: ['Very long', 'NR (no reaction)', 'A redox equation', 'Always acidic'], correctAnswer: 1, explanation: 'No driving force → no reaction occurs → all ions remain as spectators.', difficulty: 'easy', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'both', part: 3 },

  // ── oxidation-reduction-reactions (batch 2 — had 3, adding 5 → 8)
  { question: 'In the reaction 2 Mg + $O_{2}$ → 2 MgO, Mg is:', options: ['Reduced', 'Oxidized', 'A spectator', 'Unchanged'], correctAnswer: 1, explanation: 'Mg goes from 0 to +2 → loses electrons → oxidized.', difficulty: 'easy', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 2 },
  { question: 'The oxidation state of O in most compounds is:', options: ['+2', '−1', '−2', '0'], correctAnswer: 2, explanation: 'Oxygen is typically −2 (except in peroxides, $OF_{2}$, etc.).', difficulty: 'easy', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'A', part: 1 },
  { question: 'The species that is reduced in a redox reaction:', options: ['Loses electrons', 'Gains electrons', 'Loses protons', 'Gains protons'], correctAnswer: 1, explanation: 'Reduction is the gain of electrons, which lowers the species\' oxidation number (CED 4.7.A.3). Losing electrons is oxidation, and gaining or losing protons describes acid-base behavior.', difficulty: 'medium', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 2 },
  { question: 'In $Cl_{2}$ + 2$OH^{-}$ → $Cl^{-}$ + $OCl^{-}$ + $H_{2}O$, the chlorine atoms are:', options: ['Only oxidized', 'Only reduced', 'Oxidized and reduced', 'Neither oxidized nor reduced'], correctAnswer: 2, explanation: 'Chlorine starts at 0 in $Cl_{2}$. One Cl atom goes to −1 in $Cl^{-}$ (reduced) and the other to +1 in $OCl^{-}$ (oxidized), so chlorine is both oxidized and reduced (CED 4.7.A.4).', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'both', part: 2 },

  // ── reaction-rates-and-rate-laws (batch 2 — had 3, adding 5 → 8)
  { question: 'Increasing temperature speeds up a reaction because:', options: ['It lowers the activation energy barrier', 'More collisions have enough energy', 'It changes which products are formed', 'It decreases the value of the rate constant'], correctAnswer: 1, explanation: 'Higher T → more molecules exceed $E_a$ → more effective collisions.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'A', part: 2 },
  { question: 'A catalyst speeds up a reaction by:', options: ['Increasing the temperature of the mixture', 'Offering a lower-$E_a$ pathway', 'Changing the equilibrium constant', 'Adding more reactant molecules to the flask'], correctAnswer: 1, explanation: 'Catalysts lower the activation energy barrier.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'B', part: 2 },
  { question: 'If doubling [A] quadruples the rate, the reaction is ___ order in A.', options: ['Zero', 'First', 'Second', 'Third'], correctAnswer: 2, explanation: '$2^n = 4 \\Rightarrow n = 2$. Second-order in A.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'B', part: 4 },
  { question: 'Units of a first-order rate constant are:', options: ['M/s', '$\\text{s}^{-1}$', '$M^{-1}s^{-1}$', '$M^{-2}s^{-1}$'], correctAnswer: 1, explanation: 'rate = k[A]; $k = \\text{rate}/[A] = (M/s)/M = s^{-1}$.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'both', part: 5 },

  // ── integrated-rate-laws (batch 2 — had 3, adding 5 → 8) ───────
  { question: 'The half-life of a first-order reaction is:', options: ['$t_{1/2} = 0.693/k$', '$t_{1/2} = 0.693k$', '$t_{1/2} = k/2$', '$t_{1/2} = k/0.693$'], correctAnswer: 0, explanation: '$t_{1/2} = \\ln 2 / k = 0.693/k$; independent of initial concentration. A half-life must have units of time, and only 0.693/k gives time when k has units of $\\text{s}^{-1}$ (the other three forms all give $\\text{s}^{-1}$).', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'B', part: 2 },
  { question: 'For a zero-order reaction, the rate is:', options: ['Proportional to [A]', 'Proportional to [A]$ {}^{2}$', 'Constant (independent of [A])', 'Inversely proportional to [A]'], correctAnswer: 2, explanation: 'Zero-order: rate = k (constant regardless of concentration).', difficulty: 'easy', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'A', part: 1 },
  { question: 'A second-order reaction has a linear plot of:', options: ['[A] vs. t', 'ln[A] vs. t', '1/[A] vs. t', '1/[A]$ {}^{2}$ vs. t'], correctAnswer: 2, explanation: 'Second-order: $1/[A] = kt + 1/[A]_0$ → linear in 1/[A] vs. t.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'B', part: 3 },
  { question: 'In a first-order reaction, the half-life ___ as the reaction proceeds.', options: ['Increases', 'Decreases', 'Stays the same', 'Doubles'], correctAnswer: 2, explanation: '$t_{1/2} = 0.693/k$; doesn\'t depend on [A] → constant throughout.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'both', part: 5 },

  // ── activation-energy-arrhenius (batch 2 — had 3, adding 5 → 8) ─
  { question: 'The Arrhenius equation: $k = Ae^{-E_a/RT}$. Increasing $T$ ___ $k$.', options: ['Decreases', 'Increases', 'Doesn\'t change', 'Doubles exactly'], correctAnswer: 1, explanation: 'Higher $T$ → less negative exponent → larger $k$.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'A', part: 3 },
  { question: 'On a reaction energy profile, the activation energy of the forward reaction is the energy difference between:', options: ['The products and the reactants', 'The reactants and the transition state', 'The transition state and the products', 'The intermediate and the final products'], correctAnswer: 1, explanation: 'The activation energy is the energy needed to reach the transition state from the reactants (CED 5.6.A.3). The reactant-to-product difference is the overall energy change, and the gap from the transition state down to the products is the activation energy of the reverse reaction.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'B', part: 2 },
  { question: 'Activation energy $E_a$ is the minimum energy needed to:', options: ['Break every bond in the reactants', 'Reach the transition state', 'Bring the system to equilibrium', 'Raise the temperature by one degree'], correctAnswer: 1, explanation: '$E_a$ = energy barrier from reactants to transition state.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'A', part: 2 },
  { question: 'The "A" in the Arrhenius equation is called the:', options: ['Activation energy', 'Rate constant', 'Pre-exponential (frequency) factor', 'Gas constant'], correctAnswer: 2, explanation: '$A$ reflects collision frequency and orientation → pre-exponential factor.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'B', part: 3 },
  { question: 'A catalyst ___ the activation energy and ___ the equilibrium constant.', options: ['Lowers; increases', 'Lowers; does not change', 'Raises; decreases', 'Raises; increases'], correctAnswer: 1, explanation: 'Catalysts lower $E_a$ but don\'t shift equilibrium (affect forward and reverse equally).', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'both', part: 6 },

  // ── reaction-mechanisms (batch 2 — had 3, adding 5 → 8) ────────
  { question: 'An intermediate in a mechanism is a species that:', options: ['Appears in the overall equation', 'Is produced then consumed in later steps', 'Is a catalyst', 'Is always a gas'], correctAnswer: 1, explanation: 'Intermediates are produced in one step and consumed in another.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'B', part: 2 },
  { question: 'A proposed mechanism is consistent with experiment if its rate law matches:', options: ['The stoichiometry of the overall reaction', 'The experimentally determined rate law', 'The number of steps', 'The temperature'], correctAnswer: 1, explanation: 'Rate law derived from the slow step must match the experimental rate law.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'A', part: 5 },
  { question: 'The molecularity of a step involving two molecules colliding is:', options: ['Unimolecular', 'Bimolecular', 'Termolecular', 'Zero-molecular'], correctAnswer: 1, explanation: 'Two molecules → bimolecular elementary step.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'B', part: 1 },
  { question: 'Elementary steps can be added to give the ___ reaction.', options: ['Rate law', 'Overall balanced', 'Side', 'Nuclear'], correctAnswer: 1, explanation: 'Summing elementary steps (canceling intermediates) gives the overall reaction.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'both', part: 1 },

  // ── enthalpy-calorimetry (batch 2 — had 3, adding 5 → 8) ───────
  { question: 'An exothermic reaction has $\\Delta H$:', options: ['Positive', 'Zero', 'Negative', 'Undefined'], correctAnswer: 2, explanation: 'Exothermic releases heat → $\\Delta H < 0$.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'A', part: 1 },
  { question: 'Hess\'s law states that $\\Delta H$ for a reaction is the same regardless of:', options: ['Temperature', 'The pathway taken', 'Pressure', 'The catalyst used'], correctAnswer: 1, explanation: 'ΔH depends only on the initial reactants and final products, so adding the ΔH values of any series of steps that connects them gives the same overall ΔH (CED 6.9).', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'B', part: 5 },
  { question: 'Standard enthalpy of formation ($\\Delta H_f°$) of an element in its standard state is:', options: ['Positive', 'Negative', 'Zero', 'Variable'], correctAnswer: 2, explanation: 'By definition, $\\Delta H_f°$ for elements in standard state = 0.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'B', part: 6 },
  { question: 'Bond breaking is ___ and bond forming is ___.', options: ['Exothermic; endothermic', 'Endothermic; exothermic', 'Both exothermic', 'Both endothermic'], correctAnswer: 1, explanation: 'Breaking bonds requires energy (endo); forming bonds releases energy (exo).', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'both', part: 4 },

  // ── gibbs-free-energy (batch 2 — had 3, adding 5 → 8) ──────────
  { question: '$\\Delta G = \\Delta H - T\\Delta S$. A reaction is spontaneous when $\\Delta G$ is:', options: ['Positive', 'Zero', 'Negative', 'Infinite'], correctAnswer: 2, explanation: '$\\Delta G < 0$ → spontaneous (thermodynamically favorable).', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 1 },
  { question: 'If $\\Delta H < 0$ and $\\Delta S > 0$, the reaction is spontaneous at:', options: ['No temperature', 'All temperatures', 'Only high T', 'Only low T'], correctAnswer: 1, explanation: '$\\Delta G = (-) - T(+) < 0$ always → spontaneous at all $T$.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'B', part: 2 },
  { question: 'At equilibrium, $\\Delta G =$', options: ['$\\Delta G°$', 'Positive', 'Negative', 'Zero'], correctAnswer: 3, explanation: 'At equilibrium, no net driving force → $\\Delta G = 0$.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 1 },
  { question: '$\\Delta G°$ and $K$ are related by:', options: ['$\\Delta G° = -RT\\ln K$', '$\\Delta G° = RT\\ln K$', '$\\Delta G° = K/R$', '$\\Delta G° = RK/T$'], correctAnswer: 0, explanation: '$\\Delta G° = -RT\\ln K$; negative $\\Delta G°$ → $K > 1$.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'B', part: 4 },
  { question: 'If $\\Delta H > 0$ and $\\Delta S < 0$, the reaction is:', options: ['Always spontaneous', 'Never spontaneous', 'Spontaneous at high T', 'Spontaneous at low T'], correctAnswer: 1, explanation: '$\\Delta G = (+) - T(-) = (+) + |T\\Delta S| > 0$ always → never spontaneous.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'both', part: 2 },

  // ── equilibrium-constants-expressions (batch 2 — had 4, adding 4 → 8)
  { question: 'Pure solids and liquids ___ in the equilibrium expression.', options: ['Appear as their concentration', 'Are excluded', 'Appear as their mass', 'Appear as 1'], correctAnswer: 1, explanation: 'Activities of pure solids/liquids = 1 → omitted from $K$ expression.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 2 },
  { question: 'If $K \\gg 1$, the equilibrium lies:', options: ['Far to the left (reactants)', 'Far to the right (products)', 'Exactly balanced', 'Undefined'], correctAnswer: 1, explanation: 'Large $K$ → products dominate at equilibrium.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'B', part: 4 },
  { question: 'For $CaCO_{3}(s)$ ⇌ CaO(s) + $CO_{2}(g)$, the equilibrium expression $K_p$ is:', options: ['$P_{CO_{2}}$', '$P_{CO_{2}}$ × [CaO]/[$CaCO_{3}$]', '1/$P_{CO_{2}}$', '[CaO]$P_{CO_{2}}$'], correctAnswer: 0, explanation: 'Pure solids are left out of equilibrium expressions, so only the partial pressure of $CO_{2}$ remains: $K_p = P_{CO_{2}}$ (CED 7.3.A.2). Including the solids or inverting the expression are common errors.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 3 },
  { question: 'Changing temperature ___ the value of $K$.', options: ['Never changes', 'Always increases', 'Can change', 'Has no effect on'], correctAnswer: 2, explanation: '$K$ depends on $T$; endothermic: $K$ increases with $T$; exothermic: $K$ decreases.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'both', part: 1 },

  // ── le-chatelier-equilibrium-shifts (batch 2 — had 4, adding 4 → 8)
  { question: 'Adding more product to an equilibrium shifts the reaction:', options: ['To the right', 'To the left', 'No shift', 'Up'], correctAnswer: 1, explanation: 'Le Chatelier: system shifts to consume the added product → left.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'A', part: 3 },
  { question: 'Increasing pressure by decreasing volume shifts equilibrium toward:', options: ['More moles of gas', 'Fewer moles of gas', 'No change', 'The liquid phase'], correctAnswer: 1, explanation: 'System reduces pressure by shifting to the side with fewer gas moles.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'B', part: 4 },
  { question: 'Adding a catalyst to a system at equilibrium:', options: ['Shifts it right', 'Shifts it left', 'Does not shift equilibrium', 'Increases K'], correctAnswer: 2, explanation: 'Catalysts speed up both forward and reverse equally → no shift, same $K$.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'A', part: 5 },
  { question: 'For an exothermic reaction, increasing temperature shifts equilibrium:', options: ['Right', 'Left', 'No change', 'Cannot tell'], correctAnswer: 1, explanation: 'Heat is a "product" for exothermic → adding heat shifts left.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'both', part: 4 },

  // ── ice-tables-calculations (batch 2 — had 4, adding 4 → 8) ────
  { question: 'In an ICE table, "I" stands for:', options: ['Ionic', 'Initial concentration', 'Integrated', 'Isomeric'], correctAnswer: 1, explanation: 'I = Initial, C = Change, E = Equilibrium.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 1 },
  { question: 'If the initial concentration of reactant A is 0.5 M and x is consumed, equilibrium [A] =', options: ['0.5 + x', '0.5 − x', 'x', '0.5x'], correctAnswer: 1, explanation: 'Reactants decrease: [A]$_e$ = [A]$_i$ − x.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'B', part: 1 },
  { question: 'The small-x approximation is valid when:', options: ['K is very large compared with 1', 'x is under 5% of the initial concentration', 'The temperature of the system is low', 'No products are present initially'], correctAnswer: 1, explanation: 'When x is less than 5% of the initial concentration, the initial concentration minus x can be treated as the initial concentration. A very large K makes x large, so the approximation fails; temperature and the absence of products do not decide it.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 4 },

  // ── solubility-ksp (batch 2 — had 3, adding 5 → 8) ─────────────
  { question: 'For $AgCl(s) \\rightleftharpoons Ag^+(aq) + Cl^-(aq)$, $K_{sp} =$', options: ['$[Ag^+][Cl^-]$', '$[Ag^+][Cl^-]/[AgCl]$', '$[AgCl]/([Ag^+][Cl^-])$', '$[Ag^+]^2[Cl^-]$'], correctAnswer: 0, explanation: 'Pure solid omitted; $K_{sp} = [Ag^+][Cl^-]$.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 1 },
  { question: 'The common-ion effect ___ the solubility of a salt.', options: ['Increases', 'Decreases', 'Does not affect', 'Doubles'], correctAnswer: 1, explanation: 'Adding a common ion shifts dissolution equilibrium left → less dissolves.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'B', part: 3 },
  { question: 'If $Q_{sp} > K_{sp}$:', options: ['The solution is unsaturated', 'Precipitation occurs', 'More solid dissolves', 'The reaction shifts right'], correctAnswer: 1, explanation: '$Q > K$ → supersaturated → system shifts left → precipitation.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 4 },
  { question: '$K_{sp}$ of $PbI_2$ is $[Pb^{2+}][I^-]^2$. If solubility = $s$, then $K_{sp} =$', options: ['$s^2$', '$4s^3$', '$s^3$', '$2s^3$'], correctAnswer: 1, explanation: '$[Pb^{2+}] = s$, $[I^-] = 2s$; $K_{sp} = s(2s)^2 = 4s^3$.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'B', part: 2 },
  { question: 'Selective precipitation separates ions by:', options: ['Boiling off the solvent to concentrate the ions', 'Adding a reagent that precipitates one ion', 'Filtering every ion out of the solution at once', 'Running electrolysis to plate out each metal'], correctAnswer: 1, explanation: 'Different $K_{sp}$ values → one ion precipitates first when reagent is added slowly.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'both', part: 5 },

  // ── reaction-quotient-le-chatelier (batch 2 — had 4, adding 4 → 8)
  { question: 'The reaction quotient $Q$ is calculated the same way as $K$ but using:', options: ['Equilibrium concentrations', 'Current (non-equilibrium) concentrations', 'Standard concentrations', 'Initial pressures only'], correctAnswer: 1, explanation: '$Q$ uses current concentrations; $K$ uses equilibrium concentrations.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 1 },
  { question: 'If $Q = K$:', options: ['The reaction is at equilibrium', 'The reaction shifts right', 'The reaction shifts left', 'The reaction stops permanently'], correctAnswer: 0, explanation: '$Q = K$ means the system has reached equilibrium.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 1 },
  { question: 'After disturbing an equilibrium, the system adjusts until $Q$ ___ $K$ again.', options: ['Exceeds', 'Equals', 'Is less than', 'Is unrelated to'], correctAnswer: 1, explanation: 'The system always re-establishes $Q = K$.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'both', part: 3 },

  // ── acid-base-theories-ph (batch 2 — had 4, adding 4 → 8) ──────
  { question: 'What is the pH of a 0.001 M HCl solution?', options: ['1', '3', '7', '11'], correctAnswer: 1, explanation: 'HCl strong acid: $[H^+] = 10^{-3}$ M; $pH = -\\log(10^{-3}) = 3$.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'B', part: 5 },
  { question: 'At 25 °C, pH + pOH =', options: ['7', '10', '14', '1'], correctAnswer: 2, explanation: 'At 25 °C, $K_{w} = 1.0 \\times 10^{-14}$, so $pH + pOH = 14$. A neutral solution has pH 7, so 7 is half the sum.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'A', part: 4 },
  { question: 'The conjugate base of $HSO_{4}^{-}$ is:', options: ['$H_{2}SO_{4}$', '$SO_{4}^{2-}$', '$HSO_{3}^{-}$', '$SO_{3}^{2-}$'], correctAnswer: 1, explanation: 'Removing one proton from $HSO_{4}^{-}$ gives $SO_{4}^{2-}$, its conjugate base (CED 4.8.A.3). Adding a proton gives the conjugate acid, $H_{2}SO_{4}$, and the sulfite species differ by an oxygen atom, not a proton.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'both', part: 2 },

  // ── weak-acids-bases-ka-kb (batch 2 — had 3, adding 5 → 8) ─────
  { question: 'For a weak acid HA, $K_a$ expresses:', options: ['$[H^+][A^-]/[HA]$', '$[HA]/[H^+][A^-]$', '$[H^+]/[HA]$', '$[A^-]/[H^+]$'], correctAnswer: 0, explanation: '$K_a = [H^+][A^-]/[HA]$.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 1 },
  { question: 'The conjugate base of $H_{2}O$ is:', options: ['$H_{3}O^{+}$', '$OH^{-}$', '$O^{2-}$', '$H_{2}O_{2}$'], correctAnswer: 1, explanation: '$H_{2}O$ loses a proton → $OH^{-}$.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'B', part: 1 },
  { question: '$K_a \\times K_b$ for a conjugate acid-base pair equals:', options: ['$1$', '$K_w = 10^{-14}$', '$10^{-7}$', '$14$'], correctAnswer: 1, explanation: '$K_a \\cdot K_b = K_w = 1.0 \\times 10^{-14}$ at 25°C.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 4 },
  { question: 'A larger $K_a$ value means the acid is:', options: ['Weaker', 'Stronger', 'Neutral', 'A base'], correctAnswer: 1, explanation: 'Larger $K_a$ → more dissociation → stronger acid.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'B', part: 1 },
  { question: 'Percent ionization of a weak acid ___ as initial concentration decreases.', options: ['Decreases', 'Increases', 'Stays the same', 'Becomes zero'], correctAnswer: 1, explanation: 'More dilute → higher fraction ionized (even though [$H^{+}$] decreases).', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'both', part: 5 },

  // ── buffer-solutions-henderson-hasselbalch (batch 2 — had 3, adding 5 → 8)
  { question: 'A buffer resists pH changes because it contains:', options: ['A strong acid only', 'A weak acid and its conjugate base', 'Pure water', 'A strong base only'], correctAnswer: 1, explanation: 'Buffer = weak acid/conjugate base pair (or weak base/conjugate acid).', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'A', part: 1 },
  { question: 'Henderson-Hasselbalch: $pH =$', options: ['$pK_a + \\log([A^-]/[HA])$', '$pK_a - \\log([A^-]/[HA])$', '$pK_b + \\log([HA]/[A^-])$', '$-\\log[H^+]$'], correctAnswer: 0, explanation: '$pH = pK_a + \\log([A^-]/[HA])$.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'B', part: 3 },
  { question: 'Buffer capacity is greatest when:', options: ['pH is far from $pK_a$', 'pH ≈ $pK_a$ and concentrations are high', 'The solution is very dilute', 'Only the weak acid is present'], correctAnswer: 1, explanation: 'Maximum capacity near $pK_a$; higher absolute concentrations → more buffering.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'B', part: 4 },
  { question: 'Adding small amounts of strong acid to a buffer converts ___ to ___.', options: ['HA to $A^{-}$', '$A^{-}$ to HA', '$H_{2}O$ to $OH^{-}$', 'Salt to acid'], correctAnswer: 1, explanation: 'Added $H^{+}$ reacts with $A^{-}$ → HA, consuming the acid and resisting pH drop.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'both', part: 2 },

  // ── acid-base-titrations (batch 2 — had 3, adding 5 → 8) ───────
  { question: 'At the equivalence point of a strong acid–strong base titration, pH =', options: ['0', '7', '14', '<7'], correctAnswer: 1, explanation: 'Strong acid + strong base → neutral salt → pH = 7.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 2 },
  { question: 'The half-equivalence point of a weak acid titration has pH =', options: ['$7$', '$pK_a$', '$pK_b$', '$14$'], correctAnswer: 1, explanation: 'At half-equivalence: [HA] = [$A^{-}$] → $pH = pK_a$.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'B', part: 4 },
  { question: 'Phenolphthalein turns pink above pH ≈', options: ['4.5', '7', '8.2', '12'], correctAnswer: 2, explanation: 'Phenolphthalein: colorless below ~8.2, pink above.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 5 },
  { question: 'A titration curve\'s steepest region occurs near the:', options: ['Start', 'Buffer region', 'Equivalence point', 'End'], correctAnswer: 2, explanation: 'Near equivalence, small volume additions cause large pH changes.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'both', part: 2 },

  // ── galvanic-cells-potentials (batch 2 — had 4, adding 4 → 8) ──
  { question: 'Standard cell potential $E°_{cell} =$', options: ['$E°_{cathode} + E°_{anode}$', '$E°_{cathode} - E°_{anode}$', '$E°_{anode} - E°_{cathode}$', '$E°_{anode} \\times E°_{cathode}$'], correctAnswer: 1, explanation: '$E°_{cell} = E°_{red}(cathode) - E°_{red}(anode)$.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'B', part: 3 },
  { question: 'A positive $E°_{cell}$ value indicates the reaction is:', options: ['Non-spontaneous', 'Spontaneous', 'At equilibrium', 'Impossible'], correctAnswer: 1, explanation: '$\\Delta G° = -nFE°_{cell}$; positive $E°$ → negative $\\Delta G°$ → spontaneous.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'A', part: 5 },
  { question: 'The salt bridge in a galvanic cell:', options: ['Generates the electricity that the cell delivers', 'Lets ions flow to keep charge balanced', 'Stores electrons until the circuit is closed', 'Heats the solutions so the ions move faster'], correctAnswer: 1, explanation: 'Salt bridge allows ion migration to balance accumulated charge.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'both', part: 2 },

  // ── nernst-equation-concentration (batch 2 — had 3, adding 5 → 8)
  { question: 'In a galvanic cell, the ion concentrations are adjusted so that Q < 1. Compared with the standard cell potential E°, the cell potential E is:', options: ['Greater than E°', 'Equal to E°', 'Less than E°', 'Exactly 0 V'], correctAnswer: 0, explanation: 'When Q < 1 the system is farther from equilibrium than it is under standard conditions (Q = 1), so the thermodynamic driving force is larger and E > E°. E equals E° only when Q = 1, and E = 0 only when Q = K.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'B', part: 2 },
  { question: 'A concentration cell has $E° = 0$ but produces voltage because:', options: ['The two electrodes are made of different metals', 'Concentrations in the two half-cells differ', 'The two half-cells are at different temperatures', 'The cell has no salt bridge between the beakers'], correctAnswer: 1, explanation: 'Same electrodes but different [ion] → $Q \\neq 1$ → $E \\neq 0$.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'A', part: 3 },
  { question: 'As a galvanic cell discharges, $Q$ ___ and $E$ ___.', options: ['Increases; decreases', 'Decreases; increases', 'Both increase', 'Both decrease'], correctAnswer: 0, explanation: 'Products build up → $Q$ increases → $E$ decreases toward 0 at equilibrium.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'B', part: 5 },
  { question: '$\\Delta G° = -nFE°$. If $E° = 1.10$ V and $n = 2$: ($F = 96485$ C/mol)', options: ['$-212267$ J', '$-96485$ J', '$-1.10$ J', '$212267$ J'], correctAnswer: 0, explanation: '$\\Delta G° = -2(96485)(1.10) = -212267$ J ≈ $-212$ kJ.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'both', part: 4 },

  // ── electrolytic-cells-faraday (batch 2 — had 3, adding 5 → 8) ──
  { question: 'In electrolysis, electrical energy drives a ___ reaction.', options: ['Spontaneous', 'Non-spontaneous', 'Equilibrium', 'Nuclear'], correctAnswer: 1, explanation: 'Electrolytic cells use external current to force non-spontaneous reactions.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 1 },
  { question: 'In electrolysis of molten NaCl, Na is produced at the:', options: ['Anode', 'Cathode', 'Salt bridge', 'Wire'], correctAnswer: 1, explanation: '$Na^{+}$ is reduced (gains electrons) at the cathode → Na metal.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 3 },
  { question: 'Electroplating uses ___ cells.', options: ['Galvanic', 'Electrolytic', 'Voltaic', 'Concentration'], correctAnswer: 1, explanation: 'External current drives metal deposition onto an object → electrolytic.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'B', part: 5 },
  { question: 'During an electroplating experiment, the current is doubled and the electrolysis time is cut in half. The mass of metal deposited changes by a factor of:', options: ['4', '2', '1 (no change)', '1/2'], correctAnswer: 2, explanation: 'Mass deposited is proportional to the total charge passed, Q = It. Doubling I while halving t leaves Q unchanged, so the same number of moles of electrons — and the same mass of metal — is deposited.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'both', part: 5 },

  // ── properties-states-matter (batch 2 — had 4, adding 4 → 8) ───
  { question: 'A rigid, sealed container of $N_{2}$ gas is cooled from 400 K to 200 K. Which statement best describes the change at the particle level?', options: ['The molecules hit the walls less often and with less force, so the pressure is halved', 'The molecules shrink, so the pressure is halved', 'The molecules hit the walls more often but with less force, so the pressure is unchanged', 'The average speed of the molecules is halved, so the pressure is halved'], correctAnswer: 0, explanation: 'At fixed volume and amount, P is proportional to T, so halving the kelvin temperature halves the pressure. Average kinetic energy halves, so the molecules move more slowly (speed drops by a factor of √2, not 2) and strike the walls less often and less hard. Molecules do not change size when cooled.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 5 },
  { question: 'One mole of ice at −20 °C is heated at a constant rate until it is steam at 120 °C. Which segment of the heating curve lasts longest?', options: ['The plateau at 100 °C, because vaporization requires far more energy than melting', 'The plateau at 0 °C, because melting must break all the hydrogen bonds', 'The rise from 0 °C to 100 °C, because the liquid has the largest temperature change', 'All segments last equally long, because heat is added at a constant rate'], correctAnswer: 0, explanation: 'With constant heating, time is proportional to energy. Vaporizing 1 mol of water takes about 40.7 kJ, versus about 6.0 kJ to melt it and about 7.5 kJ to warm the liquid from 0 °C to 100 °C. Boiling must separate the molecules almost completely, while melting leaves most hydrogen bonds intact.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'B', part: 4 },
  { question: 'According to the kinetic molecular theory, the average kinetic energy of the particles in a gas sample is directly proportional to:', options: ['The pressure of the gas', 'The absolute (Kelvin) temperature', 'The molar mass of the gas', 'The volume of the container'], correctAnswer: 1, explanation: 'KMT: average kinetic energy depends only on the Kelvin temperature. At the same temperature, all gases have the same average kinetic energy regardless of identity.', difficulty: 'easy', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 1 },
  { question: 'A sample of gas is heated in a rigid container. How does the Maxwell–Boltzmann distribution of its particle speeds change?', options: ['Its peak moves to lower speed and gets taller', 'Its peak moves to higher speed and gets lower', 'Its peak stays at the same speed but grows taller', 'It keeps its shape but shifts to lower speed'], correctAnswer: 1, explanation: 'Heating raises the average kinetic energy, so the curve shifts toward higher speeds and spreads out; because the area (the number of particles) stays the same, the broader curve has a lower peak. Moving to lower speed and growing taller describes cooling, and the peak cannot stay put when the average speed rises.', difficulty: 'easy', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'both', part: 1 },

  // ── mixtures-separations (batch 2 — had 4, adding 4 → 8) ───────
  { question: 'Chromatography separates mixtures based on:', options: ['Differences in the melting points of the solids', 'Relative attraction to the two phases', 'Differences in the mass numbers of the atoms', 'Differences in the nuclear charge of the ions'], correctAnswer: 1, explanation: 'Components travel at different rates → separation.', difficulty: 'easy', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'B', part: 3 },
  { question: 'In thin-layer chromatography on a polar silica plate with a nonpolar solvent, the solvent front travels 8.0 cm and a dye spot travels 2.0 cm. What is the dye\'s $R_{f}$ value, and what does it suggest?', options: ['0.25; the dye is relatively polar', '0.25; the dye is relatively nonpolar', '4.0; the dye is relatively polar', '4.0; the dye is relatively nonpolar'], correctAnswer: 0, explanation: '$R_{f}$ = distance moved by the spot ÷ distance moved by the solvent front = 2.0/8.0 = 0.25 (it can never exceed 1). A low $R_{f}$ means the dye is held strongly by the polar stationary phase rather than carried by the nonpolar solvent, so the dye is relatively polar.', difficulty: 'medium', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'A', part: 3 },
  { question: 'Two miscible liquids have nearly identical boiling points but very different polarities. Which technique would separate them most effectively?', options: ['Column chromatography', 'Simple distillation', 'Filtration', 'Evaporating the more volatile liquid'], correctAnswer: 0, explanation: 'Chromatography separates components by their different attractions to the stationary and mobile phases, which depend on polarity. Distillation and evaporation rely on a difference in volatility, which these liquids lack, and filtration only removes an undissolved solid.', difficulty: 'easy', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'both', part: 3 },

  // ── intro-equilibrium (batch 2 — had 4, adding 4 → 8) ──────────
  { question: 'At equilibrium, the concentrations of reactants and products are:', options: ['Zero', 'Equal', 'Constant (but not necessarily equal)', 'Continuously increasing'], correctAnswer: 2, explanation: 'Dynamic equilibrium: forward and reverse rates equal → concentrations constant.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 1 },
  { question: 'Equilibrium can be approached from:', options: ['Only the forward direction', 'Only the reverse direction', 'Either direction', 'Neither direction'], correctAnswer: 2, explanation: 'Same equilibrium state is reached whether you start from reactants or products.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 1 },

  // ── spontaneity-free-energy-applications (batch 2 — had 4, adding 4 → 8)
  { question: 'A reaction with $\\Delta G° < 0$ is described as:', options: ['Thermodynamically unfavored', 'Thermodynamically favored', 'At equilibrium', 'Impossible to run'], correctAnswer: 1, explanation: 'A negative $\\Delta G°$ means the process is thermodynamically favored at standard conditions (CED 9.3). A positive value means unfavored, zero means $K = 1$, and an unfavored process can still be driven by an external energy source.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'A', part: 1 },
  { question: 'Coupling a reaction that has $\\Delta G° > 0$ with a reaction that has a large negative $\\Delta G°$ can make the overall process:', options: ['Impossible', 'Thermodynamically favored', 'Endothermic in every case', 'Reversed in direction'], correctAnswer: 1, explanation: 'When reactions share an intermediate, their $\\Delta G°$ values add; if the sum is negative, the overall process is thermodynamically favored (CED 9.7.A.2), as in reactions coupled to ATP hydrolysis.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'B', part: 5 },
  { question: 'A reaction has $\\Delta G°$ = −5.7 kJ/mol at 298 K. Using $\\Delta G° = -RT\\ln K$, K is closest to:', options: ['0.1', '1', '10', '100'], correctAnswer: 2, explanation: '$\\ln K = -\\Delta G°/RT = 5700/(8.314 \\times 298) \\approx 2.3$, so $K = e^{2.3} \\approx 10$ (CED 9.5). A negative $\\Delta G°$ always gives $K > 1$, which rules out 0.1 and 1.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'A', part: 5 },
  { question: 'The entropy of the universe always ___ for a spontaneous process.', options: ['Decreases', 'Stays the same', 'Increases', 'Reaches zero'], correctAnswer: 2, explanation: 'Second Law: $\\Delta S_{universe} = \\Delta S_{sys} + \\Delta S_{surr} > 0$ for spontaneous processes.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'both', part: 1 },

  // ── galvanic-cells-thermo-applications (batch 2 — had 4, adding 4 → 8)
  { question: '$\\Delta G° = -nFE°$. A larger positive $E°$ means:', options: ['Less spontaneous', 'More spontaneous', 'At equilibrium', 'Non-spontaneous'], correctAnswer: 1, explanation: 'Larger $E°$ → more negative $\\Delta G°$ → more spontaneous.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 5 },
  { question: 'The relationship $\\ln K = nFE°/(RT)$ shows that a positive $E°$ corresponds to:', options: ['$K < 1$', '$K = 1$', '$K > 1$', '$K = 0$'], correctAnswer: 2, explanation: 'Positive $E°$ → positive exponent → $K > 1$.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 5 },
  { question: 'A dead battery has $E =$', options: ['$E°$', 'A very large value', '$0$', '$-1$'], correctAnswer: 2, explanation: 'Dead battery: $Q = K$, $E = 0$.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 7 },
  { question: 'A cell reaction with n = 1 has $E°$ = +0.10 V. What is $\\Delta G°$? (F = 96,485 C/mol $e^{-}$)', options: ['−9.6 kJ', '+9.6 kJ', '−19 kJ', '−0.96 kJ'], correctAnswer: 0, explanation: '$\\Delta G° = -nFE° = -(1)(96{,}485)(0.10) = -9{,}650$ J ≈ −9.6 kJ (CED 9.9). A positive value drops the minus sign, −19 kJ uses n = 2, and −0.96 kJ is a units slip.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'both', part: 5 },

  // ══════════════════════════════════════════════════════════════════
  //  EXIT-QUIZ DEPTH (Oct 2026): written from the CED-trimmed lessons; every
  //  topic has 15+ items and >= 2 per lesson part (`part` = registry order)
  // ══════════════════════════════════════════════════════════════════
  // ── moles-molar-mass ──
  { question: 'What is the percent by mass of nitrogen in ammonium nitrate, $NH_{4}NO_{3}$ ($M = 80.05$ g/mol; N = 14.01, H = 1.008, O = 16.00)?', options: ['17.50%', '35.00%', '59.96%', '5.04%'], correctAnswer: 1, explanation: 'One formula unit contains two N atoms (one in $NH_{4}^{+}$ and one in $NO_{3}^{-}$), so %N = $2(14.01)/80.05 \\times 100\\% = 35.00\\%$. Counting only one N gives 17.50%, while 59.96% and 5.04% are the mass percents of oxygen and hydrogen.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'A', part: 4 },
  { question: 'A 2.00 g sample and a 50.0 g sample are taken from the same pure compound. Which quantity is identical for the two samples?', options: ['Moles of each element present', 'Total number of atoms present', 'Mass percent of each element', 'Grams of each element present'], correctAnswer: 2, explanation: 'Percent composition is a property of the compound itself, so every pure sample has the same mass percent of each element. The moles, grams and number of atoms all scale with sample size, so the 50.0 g sample has 25 times more of each.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'both', part: 4 },
  { question: 'A sample of an iron oxide contains 2.79 g of Fe and 1.20 g of O. What is the empirical formula? (Fe = 55.85, O = 16.00)', options: ['$FeO$', '$Fe_{3}O_{4}$', '$FeO_{2}$', '$Fe_{2}O_{3}$'], correctAnswer: 3, explanation: 'Fe: $2.79/55.85 = 0.0500$ mol; O: $1.20/16.00 = 0.0750$ mol. Dividing by the smaller value gives 1 : 1.50, and multiplying by 2 gives $Fe_{2}O_{3}$. Rounding 1.50 down gives FeO and rounding it up gives $FeO_{2}$; $Fe_{3}O_{4}$ would need a 1 : 1.33 ratio.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'B', part: 5 },
  { question: 'A hydrocarbon has the empirical formula $C_{2}H_{5}$ and a molar mass of 58.12 g/mol. What is its molecular formula? (C = 12.01, H = 1.008)', options: ['$C_{4}H_{10}$', '$C_{2}H_{5}$', '$C_{6}H_{15}$', '$C_{4}H_{5}$'], correctAnswer: 0, explanation: 'The empirical formula mass is $2(12.01) + 5(1.008) = 29.06$ g/mol, so $n = 58.12/29.06 = 2$ and every subscript doubles: $C_{4}H_{10}$. Stopping at the empirical formula gives $C_{2}H_{5}$, using $n = 3$ gives $C_{6}H_{15}$, and doubling only the carbon gives $C_{4}H_{5}$.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'A', part: 5 },
  { question: 'How many grams of sulfur are in 24.0 g of iron(III) sulfate, $Fe_{2}(SO_{4})_{3}$ ($M = 399.9$ g/mol; S = 32.07)?', options: ['1.92 g', '3.85 g', '5.77 g', '7.70 g'], correctAnswer: 2, explanation: 'Moles of salt = $24.0/399.9 = 0.0600$ mol; each formula unit has 3 S atoms, so moles of S = 0.180 mol and mass = $0.180 \\times 32.07 = 5.77$ g. Ignoring the subscript 3 outside the parentheses gives 1.92 g, using 2 S gives 3.85 g, and using the 4 from sulfate gives 7.70 g.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'B', part: 6 },
  { question: 'Which sample contains the greatest total number of atoms?', options: ['0.50 mol $CH_{4}$', '1.0 mol $CO_{2}$', '0.75 mol $NH_{3}$', '0.40 mol $C_{3}H_{8}$'], correctAnswer: 3, explanation: 'Multiply moles of molecules by atoms per molecule: $0.40 \\times 11 = 4.4$ mol of atoms for $C_{3}H_{8}$, versus $0.50 \\times 5 = 2.5$ for $CH_{4}$, $1.0 \\times 3 = 3.0$ for $CO_{2}$ and $0.75 \\times 4 = 3.0$ for $NH_{3}$. Choosing $CO_{2}$ comes from comparing moles of molecules instead of moles of atoms.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'both', part: 6 },
  { question: 'A 0.250 mol sample of a hydrocarbon has a mass of 14.0 g, and the compound is 85.6% carbon by mass. What is its molecular formula? (C = 12.01, H = 1.008)', options: ['$CH_{2}$', '$C_{2}H_{4}$', '$C_{4}H_{8}$', '$C_{8}H_{16}$'], correctAnswer: 2, explanation: 'The molar mass is $14.0/0.250 = 56.0$ g/mol. In 100 g: C $= 85.6/12.01 = 7.13$ mol and H $= 14.4/1.008 = 14.3$ mol, a 1 : 2 ratio, so the empirical formula is $CH_{2}$ (14.03 g/mol) and $n = 56.0/14.03 = 4$, giving $C_{4}H_{8}$. Stopping at the empirical formula gives $CH_{2}$; $C_{2}H_{4}$ and $C_{8}H_{16}$ correspond to molar masses of 28 and 112 g/mol.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'A', part: 7 },
  { question: 'Equal masses of glucose ($C_{6}H_{12}O_{6}$) and acetic acid ($C_{2}H_{4}O_{2}$) are compared. Which statement is correct?', options: ['Same number of carbon atoms in each', 'Equal numbers of molecules in the two', 'More carbon atoms in the glucose sample', 'Greater mass of carbon in the acetic acid'], correctAnswer: 0, explanation: 'Both compounds have the empirical formula $CH_{2}O$, so they have the same percent composition: equal sample masses hold the same mass of carbon and therefore the same number of carbon atoms. Glucose has the larger molar mass, so its sample contains fewer molecules, not an equal number; having more C atoms per molecule is exactly offset by having fewer molecules.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'moles-molar-mass', formSet: 'B', part: 7 },
  // ── electron-configuration ──
  { question: 'A particle contains 26 protons, 30 neutrons and 23 electrons. Which symbol represents it?', options: ['$^{56}Fe^{3-}$', '$^{49}Fe^{3+}$', '$^{56}Fe^{3+}$', '$^{56}V^{3+}$'], correctAnswer: 2, explanation: 'The 26 protons make it iron, the mass number is $26 + 30 = 56$, and three fewer electrons than protons gives a 3+ charge. A 3− charge would need 29 electrons, 49 comes from adding protons and electrons instead of protons and neutrons, and vanadium is what you get by identifying the element from its electron count.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'A', part: 1 },
  { question: 'Chlorine-35 and chlorine-37 are both found in nature. How do atoms of these two isotopes differ?', options: ['They have different numbers of protons', 'They have different numbers of neutrons', 'They have different electron counts', 'They have different valence shells'], correctAnswer: 1, explanation: 'Isotopes share the atomic number (17 protons), so they are the same element with the same 17 electrons in the same valence shell. Only the neutron count differs: 18 in chlorine-35 and 20 in chlorine-37.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'B', part: 1 },
  { question: 'In the Aufbau filling order, which subshell fills immediately before the 5s subshell?', options: ['4d', '3d', '4p', '5p'], correctAnswer: 2, explanation: 'The order runs 3d → 4p → 5s → 4d → 5p, so 4p fills just before 5s. Choosing 4d or 5p follows numerical shell order instead of energy order, and 3d fills before 4p, not immediately before 5s.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'both', part: 2 },
  { question: 'Which of the following subshells does NOT exist?', options: ['2d', '3d', '4f', '5p'], correctAnswer: 0, explanation: 'Shell n contains only n kinds of subshells: n = 2 has just 2s and 2p, so there is no 2d. The 3d subshell first appears at n = 3, 4f at n = 4, and 5p exists at n = 5.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'A', part: 2 },
  { question: 'How many unpaired electrons does a ground-state $Co^{2+}$ ion have? (Co: Z = 27)', options: ['5', '1', '7', '3'], correctAnswer: 3, explanation: 'Neutral Co is [Ar] $4s^{2}$ $3d^{7}$; forming $Co^{2+}$ removes the two 4s electrons, leaving [Ar] $3d^{7}$. Filling five d orbitals singly and then pairing two gives 3 unpaired electrons. Removing 3d electrons first gives $3d^{5}$ and 5 unpaired, pairing before filling singly gives 1, and 7 counts every d electron.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'B', part: 6 },
  { question: 'Based on Coulomb\'s law, which electron is held most strongly by its nucleus?', options: ['A 3s electron in Mg', 'A 3s electron in Na', 'A 2p electron in F', 'A 3p electron in Cl'], correctAnswer: 2, explanation: 'A 2p electron in F is in the second shell, close to a nucleus with 9 protons and shielded only by the two 1s electrons, so it feels a large effective nuclear charge at a short distance. The 3s electrons of Na and Mg and the 3p electron of Cl are in the third shell, farther from the nucleus and shielded by 10 core electrons; for Cl the larger distance outweighs its greater nuclear charge.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'A', part: 6 },
  { question: 'A 3+ ion has the ground-state electron configuration [Ar] $3d^{2}$. Which element formed the ion?', options: ['Titanium', 'Scandium', 'Vanadium', 'Calcium'], correctAnswer: 2, explanation: 'The ion has $18 + 2 = 20$ electrons, so the neutral atom had $20 + 3 = 23$: vanadium, [Ar] $4s^{2}$ $3d^{3}$, which loses both 4s electrons and one 3d electron. Calcium has 20 electrons (forgetting the charge), scandium adds back only one electron, and titanium is the neutral atom whose configuration ends in $3d^{2}$.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'both', part: 7 },
  { question: 'Element Q has the ground-state configuration [Ne] $3s^{2}$ $3p^{1}$. Which formula is most likely for the compound Q forms with oxygen?', options: ['$QO$', '$Q_{3}O_{2}$', '$QO_{3}$', '$Q_{2}O_{3}$'], correctAnswer: 3, explanation: 'Q has three valence electrons, so it forms $Q^{3+}$ (the [Ne] configuration), while oxygen forms $O^{2-}$. Balancing charge, $2(+3) + 3(-2) = 0$, gives $Q_{2}O_{3}$. QO treats Q as 2+, $QO_{3}$ assumes a 6+ ion, and $Q_{3}O_{2}$ swaps the charges.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'electron-configuration', formSet: 'B', part: 7 },
  // ── periodic-trends ──
  { question: 'Using $Z_{eff} \\approx Z - S$, where S is the number of core electrons, what is the approximate effective nuclear charge felt by a valence electron of sulfur (Z = 16)?', options: ['+6', '+14', '+16', '+1'], correctAnswer: 0, explanation: 'Sulfur is $1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{4}$, so it has 10 core electrons and $Z_{eff} \\approx 16 - 10 = +6$. Counting only the 1s pair as core gives +14, ignoring shielding gives +16, and subtracting every other electron (including same-shell valence electrons, which shield poorly) gives +1.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 1 },
  { question: 'Potassium has 8 more protons than sodium, yet the valence electron of each atom feels about the same effective nuclear charge. Why?', options: ['The extra protons are offset by extra core electrons', 'The extra protons are offset by valence electrons', 'The extra protons are offset by extra neutrons', 'The extra protons are offset by a smaller radius'], correctAnswer: 0, explanation: 'Going down a group adds a full shell of core electrons (8 more for K), and core electrons shield the valence electron well, so $Z_{eff}$ stays near +1. Both atoms have just one valence electron, neutrons carry no charge, and K actually has the larger radius.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'B', part: 1 },
  { question: 'An element has these successive ionization energies (kJ/mol): 1,000; 2,250; 3,360; 4,560; 7,010; 8,500; 27,100. In which group is the element most likely found?', options: ['Group 16', 'Group 2', 'Group 14', 'Group 17'], correctAnswer: 0, explanation: 'The huge jump comes between $IE_{6}$ (8,500) and $IE_{7}$ (27,100), so six electrons are valence electrons and the seventh is a core electron: Group 16. Reading the jump as the seventh valence electron gives Group 17, and the smaller rises earlier in the list are just the normal increase as the ion becomes more positive.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'both', part: 3 },
  { question: 'Which comparison of first ionization energies is correct?', options: ['Na > Mg', 'P < S', 'Li < Na', 'Be > B'], correctAnswer: 3, explanation: 'Boron\'s first electron comes from a 2p orbital, which is higher in energy than beryllium\'s 2s, so Be has the higher $IE_{1}$. Mg holds its electrons more tightly than Na (higher $Z_{eff}$), P is higher than S because sulfur\'s fourth 3p electron is paired, and IE decreases from Li to Na down the group.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 3 },
  { question: 'Which element has an electron affinity closest to zero (or slightly positive)?', options: ['O', 'C', 'Mg', 'F'], correctAnswer: 2, explanation: 'Magnesium has a filled $3s^{2}$ subshell, so an added electron must enter a higher-energy 3p orbital and little or no energy is released. O and C release energy when they gain an electron, and F, a halogen, has one of the most negative electron affinities of all.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'B', part: 4 },
  { question: 'The species $Se^{2-}$, $Br^{-}$, $Rb^{+}$ and $Sr^{2+}$ each have 36 electrons. Which one has the largest radius?', options: ['$Br^{-}$', '$Se^{2-}$', '$Rb^{+}$', '$Sr^{2+}$'], correctAnswer: 1, explanation: 'In an isoelectronic series the species with the fewest protons holds its electrons least tightly: Se has 34 protons, Br 35, Rb 37 and Sr 38, so $Se^{2-}$ is largest. Choosing $Sr^{2+}$ reverses the rule, and $Br^{-}$ has one more proton than $Se^{2-}$ pulling on the same 36 electrons.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 6 },
  { question: 'A phosphorus atom gains three electrons to form $P^{3-}$. How does the radius change, and why?', options: ['It increases, because the added electrons enter a new, higher shell', 'It decreases, because the same nucleus pulls the added electrons inward', 'It increases, because added electrons repel each other under the same nuclear charge', 'It decreases, because the ion has a larger effective nuclear charge'], correctAnswer: 2, explanation: 'The three added electrons go into the existing 3p subshell, giving [Ne] $3s^{2}$ $3p^{6}$; with the same 15 protons now holding 18 electrons, electron-electron repulsion expands the cloud. No new shell is started, and the effective pull per electron falls rather than rises, so the anion is larger, not smaller.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'B', part: 6 },
  { question: 'An element has a small atomic radius, a high first ionization energy, and a very negative electron affinity. Which element best fits this description?', options: ['Cs', 'Ar', 'Cl', 'Ca'], correctAnswer: 2, explanation: 'Chlorine is near the top right, so it is small with a high $IE_{1}$, and as a halogen it releases a large amount of energy when it gains an electron. Argon is also small with a high IE, but its full valence shell gives it a positive electron affinity; Cs and Ca are large atoms with low ionization energies.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'both', part: 7 },
  { question: 'The first ionization energy of Mg (738 kJ/mol) is greater than that of Al (578 kJ/mol), even though Al has one more proton. Which statement best explains this?', options: ['Al loses a paired electron, and pairing repulsion lowers the energy needed', 'Al loses a 3p electron, higher in energy and less tightly held than a 3s electron', 'Al has more core electrons than Mg, so its valence electron is better shielded', 'Al has its valence electrons in the n = 4 shell, farther from the nucleus'], correctAnswer: 1, explanation: 'Aluminum\'s first electron removed is its lone 3p electron, which is higher in energy (and slightly better shielded by the 3s pair) than Mg\'s 3s electron, the same reason B is below Be. The 3p electron in Al is unpaired, Al and Mg have the same 10 core electrons, and both have valence electrons in n = 3.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'periodic-trends', formSet: 'A', part: 7 },
  // ── photoelectron-spectroscopy ──
  { question: 'In a PES experiment, photons with an energy of 1,250 eV eject an electron whose kinetic energy is measured as 1,180 eV. What is the binding energy of that electron?', options: ['1,180 eV', '70 eV', '2,430 eV', '1,250 eV'], correctAnswer: 1, explanation: 'Energy is conserved: $BE = E_{photon} - KE = 1{,}250 - 1{,}180 = 70$ eV. Adding the two energies gives 2,430 eV, and 1,180 eV and 1,250 eV are just the kinetic energy and the photon energy read off the stem.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 1 },
  { question: 'The PES spectrum of potassium shows six peaks with relative heights 2, 2, 6, 2, 6, 1 (highest to lowest binding energy). How many of potassium\'s electrons are core electrons?', options: ['10', '18', '1', '8'], correctAnswer: 1, explanation: 'Only the 4s electron (the height-1 peak at lowest binding energy) is in the valence shell, so the other $2 + 2 + 6 + 2 + 6 = 18$ electrons are core electrons. Stopping after the n = 2 peaks gives 10, counting the n = 3 electrons alone gives 8, and 1 is the number of valence electrons.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'B', part: 4 },
  { question: 'How do the PES spectrum of phosphorus and the PES spectrum of silicon compare?', options: ['3p peak taller in P; 1s energy higher in P', '3p peak taller in P; 1s energy smaller in P', '3p peak taller in P; 1s energy unchanged in P', '3p peak the same height; 1s energy higher in P'], correctAnswer: 0, explanation: 'Phosphorus has one more 3p electron ($3p^{3}$ versus $3p^{2}$), so its 3p peak is taller, and its extra proton pulls harder on every electron, so even its 1s peak moves to higher binding energy. The 1s electrons are barely shielded, so they do not stay at the same energy, and a lower 1s energy would require a smaller nuclear charge.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'both', part: 5 },
  { question: 'The 1s binding energies of Li, Be and B are 6.26, 11.5 and 19.3 MJ/mol. Which statement best explains this trend?', options: ['Each element adds a proton that pulls harder on its 1s electrons', 'Each element adds a 1s electron that is held more tightly', 'Each element adds valence electrons that shield the 1s level', 'Each element holds its 1s electrons farther from the nucleus'], correctAnswer: 0, explanation: 'The 1s electrons sit inside every other electron, so they feel almost the full nuclear charge; each added proton raises the Coulombic attraction and the binding energy. All three atoms have exactly two 1s electrons, outer valence electrons do not shield the 1s level, and greater distance would lower the binding energy, not raise it.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 5 },
  { question: 'A PES spectrum shows only two peaks: one at 11.5 MJ/mol with relative height 2 and one at 0.90 MJ/mol with relative height 2. Which element produced it?', options: ['Helium', 'Lithium', 'Beryllium', 'Carbon'], correctAnswer: 2, explanation: 'Two peaks of height 2 mean $1s^{2}$ $2s^{2}$, a total of 4 electrons: beryllium. Helium has only one peak (1s), lithium\'s 2s peak would be half the height of its 1s peak, and carbon would show a third (2p) peak.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'B', part: 6 },
  { question: 'A neutral atom\'s PES spectrum has eight peaks with relative heights 2, 2, 6, 2, 6, 10, 2, 3 (highest to lowest binding energy). Which element is it?', options: ['Vanadium', 'Arsenic', 'Phosphorus', 'Antimony'], correctAnswer: 1, explanation: 'The heights sum to 33, so the element is arsenic, [Ar] $3d^{10}$ $4s^{2}$ $4p^{3}$. Dropping the 3d peak gives 23 (vanadium); phosphorus and antimony share the $ns^{2}$ $np^{3}$ valence pattern but have 15 and 51 electrons.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 6 },
  { question: 'Which list gives the relative peak heights, from highest to lowest binding energy, in the PES spectrum of titanium (Z = 22)?', options: ['2, 2, 6, 2, 6, 4', '2, 8, 8, 4', '2, 2, 6, 2, 6, 2, 2', '2, 2, 6, 2, 6, 2'], correctAnswer: 2, explanation: 'Titanium is $1s^{2}$ $2s^{2}$ $2p^{6}$ $3s^{2}$ $3p^{6}$ $4s^{2}$ $3d^{2}$; each subshell gives its own peak, and the 3d peak sits just above the 4s peak in binding energy, giving 2, 2, 6, 2, 6, 2, 2. Merging 3d and 4s into one peak gives the six-peak list, one peak per shell gives 2, 8, 8, 4, and leaving out the 3d electrons describes calcium.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'both', part: 6 },
  { question: 'The lowest-binding-energy peak of element X is at 1.68 MJ/mol, and that of element Z is at 0.42 MJ/mol. Which conclusion follows directly from these values?', options: ['Z has the higher ionization energy', 'X has more valence electrons than Z', 'X has the higher first ionization energy', 'Z has more total electrons than X'], correctAnswer: 2, explanation: 'The binding energy of the rightmost (outermost) peak equals the first ionization energy, so X ($1.68$ MJ/mol) has the higher $IE_{1}$. Peak position alone says nothing about how many valence or total electrons each atom has; that information comes from peak heights.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'B', part: 7 },
  { question: 'Which feature of the PES spectrum of neon is evidence that electrons in the same shell can have different energies?', options: ['Its 1s peak lies far to the left of its 2s peak', 'Its 2s and 2p peaks appear at separate binding energies', 'Its 1s peak is at a higher energy than fluorine\'s', 'Its 2p peak is three times as tall as its 2s peak'], correctAnswer: 1, explanation: 'The 2s and 2p electrons are both in n = 2, yet they give separate peaks, so subshells within one shell differ in energy. The 1s-versus-2s gap shows different shells, the comparison with fluorine shows the effect of nuclear charge, and the 3 : 1 height ratio shows the number of electrons in each subshell.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'photoelectron-spectroscopy', formSet: 'A', part: 7 },
  // ── atomic-spectra ──
  { question: 'What is the wavelength of light whose frequency is $5.00 \\times 10^{14}$ Hz? ($c = 3.00 \\times 10^{8}$ m/s)', options: ['$1.67 \\times 10^{6}$ m', '$6.00 \\times 10^{-7}$ m', '$1.50 \\times 10^{23}$ m', '$6.00 \\times 10^{-6}$ m'], correctAnswer: 1, explanation: 'From $c = \\lambda \\nu$, $\\lambda = c/\\nu = (3.00 \\times 10^{8})/(5.00 \\times 10^{14}) = 6.00 \\times 10^{-7}$ m (600 nm, orange light). Dividing frequency by c gives $1.67 \\times 10^{6}$, multiplying the two gives $1.50 \\times 10^{23}$, and $6.00 \\times 10^{-6}$ m is an exponent slip.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 1 },
  { question: 'Which change to a beam of light always increases the energy carried by each individual photon?', options: ['Raising the intensity', 'Shortening the wavelength', 'Lowering the frequency', 'Raising the wavelength'], correctAnswer: 1, explanation: 'Photon energy is $E = hc/\\lambda$, so a shorter wavelength (higher frequency) means more energy per photon. Lowering the frequency or raising the wavelength does the opposite, and a brighter beam carries more photons, not more energetic ones.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 1 },
  { question: 'What is the energy of one photon of 250 nm ultraviolet light? ($h = 6.626 \\times 10^{-34}$ J·s, $c = 3.00 \\times 10^{8}$ m/s)', options: ['$7.95 \\times 10^{-28}$ J', '$1.99 \\times 10^{-25}$ J', '$5.52 \\times 10^{-49}$ J', '$7.95 \\times 10^{-19}$ J'], correctAnswer: 3, explanation: '$E = hc/\\lambda = (6.626 \\times 10^{-34})(3.00 \\times 10^{8})/(2.50 \\times 10^{-7}\\text{ m}) = 7.95 \\times 10^{-19}$ J. Leaving the wavelength in nanometers gives $7.95 \\times 10^{-28}$ J, stopping at $hc$ gives $1.99 \\times 10^{-25}$, and $h\\lambda/c$ gives $5.52 \\times 10^{-49}$.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'both', part: 1 },
  { question: 'Sodium atoms in a flame emit a bright yellow line at 589 nm. When white light is passed through cool sodium vapor and then through a prism, what is observed at 589 nm?', options: ['A bright line, since the atoms emit that energy', 'A dark line at a wavelength shorter than 589 nm', 'No line, since cool atoms cannot absorb visible light', 'A dark line, since atoms absorb photons of that energy'], correctAnswer: 3, explanation: 'Absorption and emission involve the same energy gap, so ground-state sodium atoms absorb exactly the 589 nm photons and leave a dark line at that wavelength. The vapor is not hot enough to emit, the absorption is not shifted to another wavelength, and cool atoms do absorb photons that match an allowed transition.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 2 },
  { question: 'In flame tests, a strontium salt gives a red flame and a copper salt gives a blue-green flame. Which statement compares the photons emitted?', options: ['Copper\'s photons have higher energy and shorter wavelength', 'Copper\'s photons have higher energy and a longer wavelength', 'Strontium\'s photons have higher energy and shorter wavelength', 'Strontium\'s photons have higher energy and longer wavelength'], correctAnswer: 0, explanation: 'Blue-green light has a shorter wavelength than red light, and by $E = hc/\\lambda$ a shorter wavelength means more energy per photon, so copper\'s photons are the more energetic. Higher energy can never go with a longer wavelength, and red light is the lower-energy end of the visible spectrum.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 2 },
  { question: 'Hydrogen has energy levels $E_{2} = -5.45 \\times 10^{-19}$ J and $E_{6} = -6.06 \\times 10^{-20}$ J. What is the energy of the photon absorbed when the electron moves from n = 2 to n = 6?', options: ['$6.06 \\times 10^{-19}$ J', '$4.84 \\times 10^{-19}$ J', '$5.45 \\times 10^{-19}$ J', '$2.12 \\times 10^{-18}$ J'], correctAnswer: 1, explanation: 'The photon supplies exactly the gap: $E_{6} - E_{2} = (-6.06 \\times 10^{-20}) - (-5.45 \\times 10^{-19}) = 4.84 \\times 10^{-19}$ J. Adding the magnitudes gives $6.06 \\times 10^{-19}$ J, $5.45 \\times 10^{-19}$ J is the energy to ionize from n = 2, and $2.12 \\times 10^{-18}$ J is the gap from n = 1 instead of n = 2.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 3 },
  { question: 'Hydrogen\'s energy levels are all negative, with zero assigned to an electron that has been completely removed. What do the negative values mean?', options: ['A bound electron is lower in energy than a free electron', 'A bound electron has negative charge, so its energy is negative', 'A bound electron loses energy continuously while it is in a level', 'A bound electron gains energy as it moves closer to the nucleus'], correctAnswer: 0, explanation: 'Energy must be added to pull a bound electron away to the zero-energy free state, so every bound level lies below zero, and the most negative level (n = 1) is the most tightly held. The sign has nothing to do with the electron\'s charge, an electron in an allowed level does not radiate, and moving closer to the nucleus lowers its energy.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'both', part: 3 },
  { question: 'An atom has levels at $-8.0$, $-4.0$, $-3.0$ and $-1.5$ (all $\\times 10^{-19}$ J) for levels 1 through 4. Which transition emits the photon with the shortest wavelength?', options: ['$4 \\to 2$', '$3 \\to 2$', '$2 \\to 1$', '$4 \\to 3$'], correctAnswer: 2, explanation: 'The shortest wavelength belongs to the largest energy gap: $2 \\to 1$ releases $4.0 \\times 10^{-19}$ J, compared with $2.5$ for $4 \\to 2$, $1.5$ for $4 \\to 3$ and $1.0$ for $3 \\to 2$ (all $\\times 10^{-19}$ J). Spanning more levels does not guarantee a larger gap, because the levels bunch together at higher energy.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 4 },
  { question: 'A gas sample absorbs radiation with a wavelength of 5 mm, which lies in the microwave region. What change does this absorption produce in the gas molecules?', options: ['An increase in vibrational energy', 'Promotion of electrons to higher levels', 'An increase in rotational energy', 'Breaking of covalent bonds in the gas'], correctAnswer: 2, explanation: 'Microwave photons carry the least energy of these regions and match the closely spaced rotational levels, so the molecules rotate faster. Infrared photons are needed to change vibrational levels, visible or ultraviolet photons to move electrons between levels, and breaking bonds takes still more energy.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 4 },
  { question: 'In hydrogen the 2s and 2p orbitals have the same energy, but in a multi-electron atom the 2s subshell is lower in energy than the 2p. What causes the difference?', options: ['Electron repulsion and shielding split the subshells', 'The 2p subshell holds more electrons than the 2s does', 'Multi-electron atoms have more neutrons in the nucleus', 'Hydrogen\'s lone electron can never occupy a p orbital'], correctAnswer: 0, explanation: 'With more than one electron, electron-electron repulsion and shielding make the effective nuclear charge differ between subshells, and the more penetrating 2s electrons feel a larger $Z_{eff}$ than 2p electrons. Subshell capacity and neutron count do not set orbital energies, and hydrogen\'s electron can be excited into a 2p orbital.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 5 },
  { question: 'Photons of energy $3.20 \\times 10^{-17}$ J strike a gaseous sample, and electrons from one subshell are ejected with a kinetic energy of $2.55 \\times 10^{-17}$ J. What is the binding energy of those electrons?', options: ['$5.75 \\times 10^{-17}$ J', '$6.5 \\times 10^{-18}$ J', '$2.55 \\times 10^{-17}$ J', '$6.5 \\times 10^{-17}$ J'], correctAnswer: 1, explanation: '$BE = h\\nu - KE = (3.20 - 2.55) \\times 10^{-17} = 0.65 \\times 10^{-17} = 6.5 \\times 10^{-18}$ J. Adding the two energies gives $5.75 \\times 10^{-17}$ J, $2.55 \\times 10^{-17}$ J is the kinetic energy itself, and $6.5 \\times 10^{-17}$ J forgets to shift the exponent.', difficulty: 'easy', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 5 },
  { question: 'What is the energy of one mole of photons of 400 nm light? ($h = 6.626 \\times 10^{-34}$ J·s, $c = 3.00 \\times 10^{8}$ m/s, $N_{A} = 6.022 \\times 10^{23}$)', options: ['$2.99 \\times 10^{5}$ kJ/mol', '$4.97 \\times 10^{-22}$ kJ/mol', '$2.99 \\times 10^{2}$ kJ/mol', '$2.99 \\times 10^{-1}$ kJ/mol'], correctAnswer: 2, explanation: 'One photon has $E = hc/\\lambda = 1.988 \\times 10^{-25}/(4.00 \\times 10^{-7}) = 4.97 \\times 10^{-19}$ J; a mole has $4.97 \\times 10^{-19} \\times 6.022 \\times 10^{23} = 2.99 \\times 10^{5}$ J $= 2.99 \\times 10^{2}$ kJ/mol. Reporting the joule value as kJ gives $10^{5}$, stopping at one photon gives $4.97 \\times 10^{-22}$ kJ, and converting 400 nm as $4.00 \\times 10^{-4}$ m gives $2.99 \\times 10^{-1}$.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'both', part: 6 },
  { question: 'A ground-state hydrogen atom ($E_{1} = -2.18 \\times 10^{-18}$ J) absorbs a photon that raises its electron to n = 4 ($E_{4} = -1.36 \\times 10^{-19}$ J). What is the wavelength of the absorbed photon? ($h = 6.626 \\times 10^{-34}$ J·s, $c = 3.00 \\times 10^{8}$ m/s)', options: ['91.2 nm', '1,460 nm', '97.3 nm', '85.8 nm'], correctAnswer: 2, explanation: 'The gap is $E_{4} - E_{1} = 2.04 \\times 10^{-18}$ J, so $\\lambda = hc/E = 1.988 \\times 10^{-25}/(2.044 \\times 10^{-18}) = 9.73 \\times 10^{-8}$ m = 97.3 nm. Using only $|E_{1}|$ gives 91.2 nm (the ionization wavelength), adding the magnitudes gives 85.8 nm, and using only $|E_{4}|$ gives 1,460 nm.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 6 },
  { question: 'Ground-state hydrogen atoms absorb photons of 122 nm, 103 nm and 97 nm, but not photons of 110 nm. Which statement explains why 110 nm light is not absorbed?', options: ['110 nm photons match no gap between allowed energy levels', '110 nm photons carry too little energy to excite an electron', '110 nm photons carry so much energy that they ionize the atom', '110 nm photons are absorbed by the nucleus instead of electrons'], correctAnswer: 0, explanation: 'An atom absorbs only photons whose energy equals the gap between two allowed levels, and 110 nm falls between the 122 nm and 103 nm transitions, matching neither. The 122 nm photons absorbed carry even less energy, so 110 nm photons are not too weak, and the ionization limit lies at about 91 nm, beyond all four wavelengths.', difficulty: 'hard', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'A', part: 7 },
  { question: 'A gas of diatomic molecules absorbs microwave, infrared and ultraviolet radiation, each causing a different kind of transition. Which ranking of the spacing between energy levels is consistent with this?', options: ['rotational > vibrational > electronic', 'electronic > vibrational > rotational', 'vibrational > electronic > rotational', 'electronic > rotational > vibrational'], correctAnswer: 1, explanation: 'Ultraviolet photons have the most energy and change electronic levels, infrared photons change vibrational levels, and the lowest-energy microwave photons change the closely spaced rotational levels. The reversed ranking ignores that photon energy rises from microwave to infrared to ultraviolet, and the other two orders mismatch at least one region with its transition.', difficulty: 'medium', domain: 'atomic-structure', topicSlug: 'atomic-spectra', formSet: 'B', part: 7 },
  // ── types-of-chemical-bonds ──
  { question: 'Which ionic compound has the greatest lattice energy?', options: ['SrO', 'NaF', 'KCl', 'CaO'], correctAnswer: 3, explanation: 'Lattice energy grows with ion charge and shrinks with ion size. CaO and SrO both have +2 and −2 ions, which beat the +1/−1 compounds, and $Ca^{2+}$ is smaller than $Sr^{2+}$, so CaO is greatest. Choosing SrO considers charge but not size, and NaF has the smallest ions but only single charges.', difficulty: 'medium', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'A', part: 1 },
  { question: 'The N–N, N=N and N≡N bonds have lengths of about 145, 125 and 110 pm. Which ranking of their bond energies, from lowest to highest, is correct?', options: ['N≡N < N=N < N–N', 'N=N < N–N < N≡N', 'N–N < N=N < N≡N', 'N–N < N≡N < N=N'], correctAnswer: 2, explanation: 'More shared electron pairs put more electron density between the nuclei, pulling them closer and holding them more strongly, so the shortest bond (the triple bond) has the highest bond energy: N–N < N=N < N≡N. The reversed ranking assumes longer bonds are stronger, and the other two orders break the bond-order pattern.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'B', part: 2 },
  { question: 'Brass is made when zinc atoms, similar in size to copper atoms, replace some of the copper atoms in the lattice. Which description of brass is correct?', options: ['It is interstitial and harder than pure copper', 'It is substitutional and harder than pure copper', 'It is substitutional and softer than copper', 'It is interstitial and softer than pure copper'], correctAnswer: 1, explanation: 'Atoms of similar size that take the place of host atoms make a substitutional alloy. The slightly different zinc atoms disrupt the regular layers, so the layers slide past each other less easily and brass is harder than pure copper. Interstitial alloys, such as steel, have much smaller atoms in the gaps.', difficulty: 'medium', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'both', part: 3 },
  { question: 'Using electronegativities H = 2.1, C = 2.5, N = 3.0 and O = 3.5, which bond is the most polar, and which atom carries its partial negative charge?', options: ['C–O, with δ− on O', 'O–H, with δ− on H', 'N–H, with δ− on N', 'O–H, with δ− on O'], correctAnswer: 3, explanation: 'The differences are O–H 1.4, C–O 1.0 and N–H 0.9, so O–H is the most polar, and the more electronegative oxygen pulls the shared pair toward itself and carries δ−. Placing δ− on hydrogen reverses the dipole.', difficulty: 'medium', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'A', part: 4 },
  { question: 'Which ionic compound would be expected to have the lowest melting point?', options: ['NaCl', 'KI', 'MgO', 'NaF'], correctAnswer: 1, explanation: 'KI combines +1 and −1 charges with the largest ions in the list, so its Coulombic attractions are weakest and least energy is needed to separate the ions. NaCl and NaF have smaller ions, and MgO has both double charges and small ions, giving it the highest melting point.', difficulty: 'medium', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'B', part: 6 },
  { question: 'Solid X does not conduct electricity but molten X does. Solid Y conducts electricity, and molten Y does too. Which identification is consistent with these observations?', options: ['X is metallic; Y is molecular', 'X is ionic; Y is metallic', 'X is molecular; Y is ionic', 'X is ionic; Y is molecular'], correctAnswer: 1, explanation: 'An ionic solid has its ions locked in place, but melting frees them to carry charge, which matches X. Delocalized electrons let a metal conduct in both the solid and the liquid, which matches Y. Ionic solids do not conduct, and molecular substances do not conduct in either state.', difficulty: 'easy', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'A', part: 6 },
  { question: 'Silicon carbide (SiC) melts near 2,730 °C, is extremely hard, and does not conduct electricity even when melted. Which description of its structure best accounts for these properties?', options: ['Discrete SiC molecules held by strong dipole forces', 'Cations surrounded by a sea of delocalized electrons', 'A continuous network of covalent bonds through the solid', '$Si^{4+}$ and $C^{4-}$ ions held in an ionic lattice'], correctAnswer: 2, explanation: 'Melting a covalent network solid means breaking strong covalent bonds throughout the structure, which explains the very high melting point and hardness, and with no mobile charges it never conducts. Molecular solids melt at low temperatures, metals conduct in every state, and an ionic liquid would conduct.', difficulty: 'medium', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'B', part: 7 },
  { question: 'A student says NaCl melts at a much higher temperature than HCl because ionic bonds are stronger than covalent bonds. Which statement best corrects the reasoning?', options: ['Melting NaCl breaks no attractions, since its ions are already apart', 'Melting HCl overcomes only the forces between molecules, not the H–Cl bond', 'HCl actually melts higher, since its covalent bond is the stronger one', 'Melting either solid breaks bonds, and the H–Cl bond is weaker'], correctAnswer: 1, explanation: 'Melting a molecular substance separates whole molecules, so it overcomes weak intermolecular forces and leaves the strong H–Cl covalent bond intact, while melting NaCl must overcome the Coulombic attractions throughout the lattice. NaCl does melt higher, and its ions are held together by strong attractions until it melts.', difficulty: 'hard', domain: 'bonding', topicSlug: 'types-of-chemical-bonds', formSet: 'both', part: 7 },
  // ── lewis-structures-formal-charge ──
  { question: 'How many total valence electrons are in the sulfite ion, $SO_{3}^{2-}$?', options: ['24', '26', '22', '32'], correctAnswer: 1, explanation: 'S contributes 6 and each O contributes 6 ($3 \\times 6 = 18$), and the 2− charge adds 2 electrons: $6 + 18 + 2 = 26$. Ignoring the charge gives 24, subtracting it gives 22, and 32 counts 8 electrons per atom instead of valence electrons.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 1 },
  { question: 'Which species has the same total number of valence electrons as $CO_{2}$?', options: ['$NO_{2}^{-}$', '$NO_{2}$', '$CO_{3}^{2-}$', '$NO_{2}^{+}$'], correctAnswer: 3, explanation: '$CO_{2}$ has $4 + 2(6) = 16$ valence electrons, and $NO_{2}^{+}$ has $5 + 2(6) - 1 = 16$. Neutral $NO_{2}$ has 17, $NO_{2}^{-}$ has 18 because the charge adds an electron, and $CO_{3}^{2-}$ has 24.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'B', part: 1 },
  { question: 'In the Lewis structure of phosphorus trifluoride, $PF_{3}$, how many lone pairs are on the central phosphorus atom?', options: ['0', '10', '1', '2'], correctAnswer: 2, explanation: '$PF_{3}$ has $5 + 3(7) = 26$ valence electrons; three P–F bonds use 6, the three F atoms take 18 as lone pairs, and the last 2 electrons form one lone pair on P. Ten is the total number of lone pairs in the molecule, and leaving P with none or two miscounts the electrons left over.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'both', part: 2 },
  { question: 'In the best Lewis structure of formaldehyde, $H_{2}CO$ (C is the central atom), what is the bond order of the carbon–oxygen bond?', options: ['1', '3', '2', '1.5'], correctAnswer: 2, explanation: 'The molecule has $2(1) + 4 + 6 = 12$ valence electrons. With single bonds only, carbon would have just 6 electrons, so one oxygen lone pair becomes a second C–O bond, giving C=O and an octet on both atoms. A bond order of 1.5 would require resonance, which formaldehyde does not have, and a triple bond would leave oxygen with a formal charge of +1.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 3 },
  { question: 'Which molecule contains the shortest carbon–carbon bond?', options: ['$C_{2}H_{6}$', '$C_{3}H_{8}$', '$C_{2}H_{4}$', '$C_{2}H_{2}$'], correctAnswer: 3, explanation: 'Drawing the Lewis structures, $C_{2}H_{2}$ needs a C≡C triple bond for each carbon to have an octet, $C_{2}H_{4}$ has a C=C double bond, and $C_{2}H_{6}$ and $C_{3}H_{8}$ have only C–C single bonds. Higher bond order puts more shared electrons between the nuclei and pulls them closer, so the triple bond is shortest.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'B', part: 3 },
  { question: 'Ozone, $O_{3}$, is described by two equivalent resonance structures, each with one O–O single bond and one O=O double bond. What is the bond order of each O–O bond in the actual molecule?', options: ['1', '1.5', '2', '1.33'], correctAnswer: 1, explanation: 'Three bonding pairs are spread over two equivalent positions, so each bond has order $3/2 = 1.5$, and both O–O bonds are identical in length. Orders of 1 and 2 describe a single structure as if it were real, and 1.33 is the value for an ion with three equivalent positions, such as nitrate.', difficulty: 'easy', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 5 },
  { question: 'Which species must have an atom with an unpaired electron in its Lewis structure?', options: ['$ClO_{2}^{-}$', '$SO_{2}$', '$ClO_{2}$', '$O_{3}$'], correctAnswer: 2, explanation: '$ClO_{2}$ has $7 + 2(6) = 19$ valence electrons, an odd number, so at least one electron is unpaired (a free radical). $ClO_{2}^{-}$ has 20, and $SO_{2}$ and $O_{3}$ each have 18, so all of their electrons can be paired.', difficulty: 'medium', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'B', part: 6 },
  { question: 'Three Lewis structures are drawn for $N_{2}O$ (atom order N–N–O). Based on formal charges, which structure is the most favorable?', options: ['N=N=O, with −1 on the end N', 'N≡N–O, with −1 on O', 'N–N≡O, with −2 on the end N', 'All three, since each sums to 0'], correctAnswer: 1, explanation: 'Both N=N=O (end N −1, middle N +1, O 0) and N≡N–O (end N 0, middle N +1, O −1) keep formal charges as small as possible, so the tie goes to the structure that puts the negative charge on the more electronegative atom, oxygen. N–N≡O has charges of −2 and +1 on its end atoms, and equal sums do not make structures equally good.', difficulty: 'hard', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'both', part: 7 },
  { question: 'Rank the N–O bond lengths in $NO^{+}$, $NO_{2}^{-}$ and $NO_{3}^{-}$ from shortest to longest.', options: ['$NO_{3}^{-}$ < $NO_{2}^{-}$ < $NO^{+}$', '$NO_{2}^{-}$ < $NO^{+}$ < $NO_{3}^{-}$', '$NO^{+}$ < $NO_{3}^{-}$ < $NO_{2}^{-}$', '$NO^{+}$ < $NO_{2}^{-}$ < $NO_{3}^{-}$'], correctAnswer: 3, explanation: '$NO^{+}$ (10 electrons) has an N≡O triple bond, $NO_{2}^{-}$ spreads three bonding pairs over two positions (bond order 1.5), and $NO_{3}^{-}$ spreads four over three (bond order 1.33). Higher bond order means a shorter bond, so $NO^{+} < NO_{2}^{-} < NO_{3}^{-}$. Assuming more oxygen atoms means more double bonds gives the reversed orders.', difficulty: 'hard', domain: 'bonding', topicSlug: 'lewis-structures-formal-charge', formSet: 'A', part: 7 },
  // ── vsepr-molecular-geometry ──
  { question: 'In the nitrite ion, $NO_{2}^{-}$, the nitrogen atom has one single bond, one double bond and one lone pair. What are its electron-domain (ED) geometry and its molecular shape?', options: ['ED: trigonal planar; shape: bent', 'ED: tetrahedral; shape: bent', 'ED: trigonal planar; shape: linear', 'ED: tetrahedral; shape: trigonal pyramidal'], correctAnswer: 0, explanation: 'The double bond counts as one domain, so N has 2 bonding domains + 1 lone pair = 3 domains: a trigonal planar electron-domain geometry. Removing the lone pair from view leaves a bent molecule. Counting the double bond as two domains leads to tetrahedral, and ignoring the lone pair gives linear.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'A', part: 1 },
  { question: 'Which statement about a trigonal bipyramidal molecule such as $PCl_{5}$ is correct?', options: ['Its axial and equatorial positions are not equivalent', 'Its five bonding positions are all equivalent', 'Its equatorial bonds are 90° apart from one another', 'Its two axial bonds are 120° apart from each other'], correctAnswer: 0, explanation: 'The three equatorial positions are 120° apart from each other, while the two axial positions are 180° apart and 90° from every equatorial position, so the two kinds of position are not equivalent. All-equivalent positions describe an octahedron, not a trigonal bipyramid.', difficulty: 'easy', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'B', part: 3 },
  { question: 'How many 90° Cl–P–Cl bond angles are there in a molecule of $PCl_{5}$?', options: ['3', '12', '10', '6'], correctAnswer: 3, explanation: 'Each of the 2 axial Cl atoms is 90° from each of the 3 equatorial Cl atoms, giving $2 \\times 3 = 6$ angles of 90°. Counting from only one axial atom gives 3, 10 is the total number of Cl–P–Cl angles (6 at 90°, 3 at 120° and 1 at 180°), and 12 is the count for an octahedral molecule.', difficulty: 'hard', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'A', part: 3 },
  { question: 'What is the molecular geometry of the chlorate ion, $ClO_{3}^{-}$?', options: ['Trigonal planar', 'T-shaped', 'Tetrahedral', 'Trigonal pyramidal'], correctAnswer: 3, explanation: 'Chlorate has $7 + 3(6) + 1 = 26$ valence electrons; with three bonds to O, chlorine keeps one lone pair, giving 4 electron domains (tetrahedral electron-domain geometry) and a trigonal pyramidal shape. Trigonal planar ignores the lone pair, tetrahedral is the electron-domain geometry rather than the shape, and T-shaped needs five domains.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'both', part: 5 },
  { question: 'Which of the following molecules is polar?', options: ['$BCl_{3}$', '$CCl_{4}$', '$SiF_{4}$', '$PF_{3}$'], correctAnswer: 3, explanation: '$PF_{3}$ has a lone pair on P, which makes it trigonal pyramidal, so its P–F bond dipoles do not cancel. $BCl_{3}$ (trigonal planar) and $CCl_{4}$ and $SiF_{4}$ (tetrahedral) are symmetric with identical outer atoms, so their bond dipoles cancel.', difficulty: 'easy', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'A', part: 6 },
  { question: '$CO_{2}$ and $SO_{2}$ both contain polar bonds, but only $SO_{2}$ is a polar molecule. Which statement best explains the difference?', options: ['S–O bonds are more polar than C=O bonds, so their dipoles cannot cancel', '$SO_{2}$ has the larger molar mass, so its bond dipoles add together', '$SO_{2}$ has a lone pair on S that bends it, so its dipoles do not cancel', '$CO_{2}$ is bent too, but its C=O dipoles are too weak to add up'], correctAnswer: 2, explanation: 'Sulfur has two bonding domains and a lone pair (three domains), so $SO_{2}$ is bent and its two bond dipoles add to a net dipole; $CO_{2}$ has no lone pair on carbon and is linear, so its equal dipoles point in opposite directions and cancel. Bond polarity alone and molar mass do not decide whether dipoles cancel; geometry does.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'B', part: 6 },
  { question: 'Which species is linear and nonpolar even though its central atom has lone pairs?', options: ['$KrF_{2}$', '$OF_{2}$', '$SCl_{2}$', '$SO_{2}$'], correctAnswer: 0, explanation: 'Krypton has 8 valence electrons; two bonds to F leave three lone pairs, giving 5 domains with all three lone pairs equatorial, so the two F atoms are axial, 180° apart, and their dipoles cancel. $OF_{2}$ and $SCl_{2}$ have two lone pairs in a tetrahedral arrangement and are bent, and $SO_{2}$ is bent with one lone pair; all three are polar.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'both', part: 7 },
  { question: '$BF_{3}$ and $NF_{3}$ each have three bonds to fluorine. Which description of their shapes and polarities is correct?', options: ['$BF_{3}$ planar and nonpolar; $NF_{3}$ pyramidal and polar', '$BF_{3}$ pyramidal and polar; $NF_{3}$ planar and nonpolar', '$BF_{3}$ planar and nonpolar; $NF_{3}$ planar and nonpolar', '$BF_{3}$ pyramidal and polar; $NF_{3}$ pyramidal and polar'], correctAnswer: 0, explanation: 'Boron has only three bonding domains and no lone pair, so $BF_{3}$ is trigonal planar and its dipoles cancel. Nitrogen has three bonds plus a lone pair (four domains), so $NF_{3}$ is trigonal pyramidal and polar. Giving both molecules the same shape ignores the lone pair on nitrogen.', difficulty: 'medium', domain: 'bonding', topicSlug: 'vsepr-molecular-geometry', formSet: 'B', part: 7 },
  // ── hybridization-sigma-pi-bonds ──
  { question: 'What is the hybridization of the sulfur atom in $SCl_{2}$?', options: ['sp', '$sp^{2}$', '$sp^{3}$', 'unhybridized'], correctAnswer: 2, explanation: 'Sulfur has 6 valence electrons; two bonds to Cl leave two lone pairs, so S has 2 bonding domains + 2 lone pairs = 4 electron domains, which is $sp^{3}$. Counting only the two bonds gives sp, and $sp^{2}$ would need three domains.', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'A', part: 4 },
  { question: 'In methanol, $CH_{3}OH$, what are the hybridizations of the carbon atom and the oxygen atom?', options: ['C $sp^{3}$, O sp', 'C $sp^{3}$, O $sp^{2}$', 'C $sp^{2}$, O $sp^{3}$', 'C $sp^{3}$, O $sp^{3}$'], correctAnswer: 3, explanation: 'Carbon has four single bonds (3 C–H and 1 C–O), and oxygen has two single bonds plus two lone pairs, so each has four electron domains and is $sp^{3}$. Labeling O as sp counts only its two bonds and ignores its lone pairs.', difficulty: 'medium', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'B', part: 4 },
  { question: 'The average C=O bond energy is about 745 kJ/mol and the average C–O bond energy is about 358 kJ/mol. About how much energy does the pi bond contribute to a C=O double bond?', options: ['1,103 kJ/mol', '373 kJ/mol', '387 kJ/mol', '745 kJ/mol'], correctAnswer: 2, explanation: 'A double bond is one sigma bond plus one pi bond, so the pi contribution is about $745 - 358 = 387$ kJ/mol, less than the sigma bond. Adding the two values gives 1,103 kJ/mol, halving the double bond (373 kJ/mol) wrongly treats both bonds as equal, and 745 kJ/mol is the whole double bond.', difficulty: 'medium', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'A', part: 5 },
  { question: 'In propene, $CH_{2}$=CH–$CH_{3}$, rotation about which bond is restricted?', options: ['The C–C single bond', 'The C=C bond', 'Each C–H bond', 'No bond in the molecule'], correctAnswer: 1, explanation: 'The C=C double bond contains a pi bond, and twisting about that axis would pull the side-by-side p orbitals out of overlap, so rotation is restricted. The C–C and C–H single bonds are sigma bonds only, and their electron density is symmetric around the bond axis, so they rotate freely.', difficulty: 'easy', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'both', part: 5 },
  { question: 'How many sigma and pi bonds are in acrylonitrile, $H_{2}C$=CH–C≡N?', options: ['7σ and 3π', '6σ and 2π', '9σ and 0π', '6σ and 3π'], correctAnswer: 3, explanation: 'Every pair of bonded atoms shares exactly one sigma bond: 3 C–H, 1 C=C, 1 C–C and 1 C≡N give 6σ. The double bond adds 1π and the triple bond adds 2π, for 3π. Counting every line as a sigma bond gives 9σ, and missing a pi bond in the triple bond gives 2π.', difficulty: 'medium', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'A', part: 6 },
  { question: 'In allene, $H_{2}C$=C=$CH_{2}$, what is the hybridization of the central carbon atom?', options: ['$sp^{2}$', 'sp', '$sp^{3}$', 'unhybridized'], correctAnswer: 1, explanation: 'The central carbon forms two double bonds and has no lone pairs, so it has 2 electron domains and is sp, like the carbon in $CO_{2}$; each of its two p orbitals forms one pi bond. Choosing $sp^{2}$ copies the end carbons, which have three domains, and $sp^{3}$ counts each double bond as two domains.', difficulty: 'medium', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'B', part: 6 },
  { question: 'Phosgene, $COCl_{2}$, has a carbon atom double-bonded to O and single-bonded to two Cl atoms. Which description of the carbon atom and the molecule is correct?', options: ['$sp^{3}$; tetrahedral; 4 σ and 0 π bonds', '$sp^{2}$; trigonal planar; 4 σ and 1 π bond', 'sp; linear; 2 σ and 2 π bonds', '$sp^{2}$; trigonal planar; 3 σ and 1 π bond'], correctAnswer: 3, explanation: 'Carbon has three electron domains (C=O and two C–Cl) and no lone pair, so it is $sp^{2}$ and trigonal planar. The molecule has one sigma bond per bonded pair (3σ) plus the pi bond of C=O (1π). Counting the double bond as two sigma bonds gives 4σ, and counting it as two domains gives $sp^{3}$.', difficulty: 'medium', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'both', part: 7 },
  { question: 'Which molecule has an $sp^{2}$-hybridized central atom and is also polar?', options: ['$BF_{3}$', '$SO_{2}$', '$CO_{2}$', '$NH_{3}$'], correctAnswer: 1, explanation: 'Sulfur in $SO_{2}$ has two bonding domains and a lone pair (three domains, $sp^{2}$), so the molecule is bent and its bond dipoles do not cancel. $BF_{3}$ is $sp^{2}$ but symmetric and nonpolar, $CO_{2}$ is sp and nonpolar, and $NH_{3}$ is polar but $sp^{3}$.', difficulty: 'hard', domain: 'bonding', topicSlug: 'hybridization-sigma-pi-bonds', formSet: 'A', part: 7 },
  // ── types-intermolecular-forces ──
  { question: 'Nitrogen, $N_{2}$, and carbon monoxide, CO, both have a molar mass of 28 g/mol, but CO boils slightly higher (−191 °C versus −196 °C). What accounts for the difference?', options: ['CO forms hydrogen bonds through its oxygen', 'CO is polar, so dipole-dipole forces add to its LDF', 'CO has more electrons, giving it stronger LDF', 'CO has a triple bond that breaks when it boils'], correctAnswer: 1, explanation: 'Both molecules have 14 electrons and similar LDF, but CO has a permanent dipole, so its molecules also attract through dipole-dipole forces. CO has no H atom to hydrogen-bond, and boiling separates molecules without breaking any covalent bonds.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'A', part: 2 },
  { question: 'Calcium chloride, $CaCl_{2}$, is dissolved in water. How are the water molecules oriented around the dissolved ions?', options: ['Hydrogen end toward $Ca^{2+}$, oxygen end toward $Cl^{-}$', 'Oxygen end toward both kinds of ion', 'Oxygen end toward $Ca^{2+}$, hydrogen end toward $Cl^{-}$', 'Hydrogen end toward both kinds of ion'], correctAnswer: 2, explanation: 'Ion-dipole attractions pair opposite charges: the partially negative oxygen end of each water molecule faces the $Ca^{2+}$ cations, and the partially positive hydrogen end faces the $Cl^{-}$ anions. Pointing the same end at both ions would put like charges together for one of them.', difficulty: 'easy', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'B', part: 4 },
  { question: 'Which change would make the ion-dipole attraction between a dissolved ion and the surrounding water molecules stronger?', options: ['Replacing $Na^{+}$ with $Rb^{+}$', 'Replacing $Mg^{2+}$ with $Na^{+}$', 'Replacing $K^{+}$ with $Na^{+}$', 'Replacing $Cl^{-}$ with $Br^{-}$'], correctAnswer: 2, explanation: 'Ion-dipole strength rises with charge density: $Na^{+}$ has the same charge as $K^{+}$ but is smaller, so it attracts water more strongly. Switching to $Rb^{+}$ or $Br^{-}$ makes the ion larger, and replacing $Mg^{2+}$ with $Na^{+}$ lowers both the charge and the charge density.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'A', part: 4 },
  { question: 'Each of these compounds has a molar mass of 44–46 g/mol. Which has the highest boiling point?', options: ['$CH_{3}OCH_{3}$', '$C_{3}H_{8}$', '$CH_{3}CHO$', '$CH_{3}CH_{2}OH$'], correctAnswer: 3, explanation: 'With similar molar masses, the strongest IMF decides: ethanol has an O–H bond and hydrogen-bonds, so it boils highest. $CH_{3}CHO$ and $CH_{3}OCH_{3}$ are polar (dipole-dipole) but have no H on O, and propane is nonpolar with only LDF.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'both', part: 5 },
  { question: 'At 25 °C, liquid A has a higher vapor pressure than liquid B. Which statement is consistent with this observation?', options: ['A has stronger IMFs and a lower boiling point', 'A has weaker IMFs and a lower boiling point', 'A has weaker IMFs and a higher boiling point', 'A has stronger IMFs and a higher boiling point'], correctAnswer: 1, explanation: 'A higher vapor pressure means molecules escape the liquid more easily, which happens when intermolecular forces are weaker; the same weak forces give a lower boiling point. Stronger IMFs would lower the vapor pressure and raise the boiling point.', difficulty: 'easy', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'B', part: 6 },
  { question: 'Which liquid would be expected to be the most viscous at 25 °C?', options: ['Hexane, $C_{6}H_{14}$', 'Ethanol, $C_{2}H_{5}OH$', 'Diethyl ether, $C_{4}H_{10}O$', 'Ethylene glycol, $HOCH_{2}CH_{2}OH$'], correctAnswer: 3, explanation: 'Ethylene glycol has two O–H groups, so each molecule can hydrogen-bond to several neighbors, and these strong attractions resist flow. Ethanol has only one O–H group, while hexane (LDF only) and diethyl ether (no O–H) cannot hydrogen-bond to themselves at all.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'A', part: 6 },
  { question: 'The boiling points of $PH_{3}$, $AsH_{3}$ and $SbH_{3}$ are −88 °C, −62 °C and −17 °C, but $NH_{3}$, the lightest of the four, boils at −33 °C. Why does $NH_{3}$ boil higher than $PH_{3}$ and $AsH_{3}$?', options: ['$NH_{3}$ has the strongest LDF of the four hydrides', 'Only $NH_{3}$ molecules can hydrogen-bond to each other', '$NH_{3}$ is nonpolar, so its molecules pack closely', '$NH_{3}$ has the largest molar mass of the four'], correctAnswer: 1, explanation: 'Nitrogen is one of N, O or F, so $NH_{3}$ molecules hydrogen-bond, and this extra attraction outweighs its smaller LDF. P, As and Sb are not electronegative enough for hydrogen bonding, so their hydrides rise in boiling point only as their electron count and LDF grow, which is why heavy $SbH_{3}$ still passes $NH_{3}$.', difficulty: 'hard', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'both', part: 7 },
  { question: 'Solid iodine, $I_{2}$, dissolves much better in hexane than in water. Which explanation is best?', options: ['$I_{2}$ forms hydrogen bonds with hexane', '$I_{2}$ ionizes in hexane to form ion-dipole forces', 'Water molecules are too small to surround $I_{2}$', 'LDF between $I_{2}$ and hexane replace the LDF lost in each'], correctAnswer: 3, explanation: 'Both $I_{2}$ and hexane are nonpolar, so the LDF they form with each other make up for the LDF broken in the pure substances. In water, dissolving $I_{2}$ would disrupt strong hydrogen bonds between water molecules with no comparable attraction to replace them. Neither substance can hydrogen-bond, and $I_{2}$ does not ionize.', difficulty: 'medium', domain: 'imf', topicSlug: 'types-intermolecular-forces', formSet: 'B', part: 7 },
  // ── properties-states-matter ──
  { question: 'Which of the following substances forms a molecular solid?', options: ['$I_{2}$', '$SiO_{2}$', 'KBr', 'Cu'], correctAnswer: 0, explanation: 'Solid iodine is made of discrete $I_{2}$ molecules held together only by London dispersion forces, so it is a molecular solid with a low melting point. $SiO_{2}$ is a network covalent solid, KBr is ionic, and Cu is metallic.', difficulty: 'easy', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 2 },
  { question: 'Which observation would identify a solid sample as crystalline rather than amorphous?', options: ['It melts sharply at a single, well-defined temperature', 'It softens gradually over a range of temperatures', 'It does not conduct electricity as a solid', 'It is hard and rigid at room temperature'], correctAnswer: 0, explanation: 'A crystalline solid has an ordered, repeating arrangement, so every region breaks down at the same temperature and it melts sharply. Gradual softening is the mark of an amorphous solid such as glass, and hardness or poor conductivity can describe either kind.', difficulty: 'easy', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'B', part: 2 },
  { question: 'A jar of honey is warmed from 20 °C to 60 °C. How do the viscosity and the surface tension of the honey change?', options: ['Each decreases', 'Neither one changes', 'Viscosity decreases; surface tension increases', 'Viscosity increases; surface tension decreases'], correctAnswer: 0, explanation: 'Warming gives the molecules more kinetic energy to overcome their attractions, so they slide past each other more easily (lower viscosity) and the inward pull at the surface is more easily overcome (lower surface tension). Neither property rises or stays the same.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 3 },
  { question: 'Inside a pressure cooker, the pressure above the water is about 2 atm. Compared with water in an open pot at 1 atm, the water in the cooker boils', options: ['at a lower temperature, since extra pressure weakens hydrogen bonds', 'at a higher temperature, since vapor pressure must reach 2 atm', 'at 100 °C, since the boiling point does not depend on the pressure', 'at a lower temperature, since its vapor pressure reaches 2 atm sooner'], correctAnswer: 1, explanation: 'A liquid boils when its vapor pressure equals the pressure above it. Water must be heated above 100 °C before its vapor pressure climbs to 2 atm, so it boils at a higher temperature. Pressure does not weaken hydrogen bonds, and 100 °C is only the boiling point at 1 atm.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'both', part: 3 },
  { question: 'Rank $C_{2}H_{6}$, $CH_{3}OH$ and KCl from lowest to highest boiling point.', options: ['$CH_{3}OH$ < $C_{2}H_{6}$ < KCl', '$C_{2}H_{6}$ < KCl < $CH_{3}OH$', 'KCl < $CH_{3}OH$ < $C_{2}H_{6}$', '$C_{2}H_{6}$ < $CH_{3}OH$ < KCl'], correctAnswer: 3, explanation: 'Ethane is nonpolar with only LDF, so it boils lowest; methanol adds hydrogen bonding through its O–H group; and KCl is ionic, so boiling it means overcoming strong Coulombic attractions between ions. Placing KCl below a molecular substance treats ionic attractions as weaker than intermolecular forces.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 6 },
  { question: 'In which pair does the FIRST substance have the higher boiling point?', options: ['$H_{2}S$, $H_{2}O$', '$Br_{2}$, $Cl_{2}$', 'HCl, HF', '$CH_{4}$, $SiH_{4}$'], correctAnswer: 1, explanation: '$Br_{2}$ and $Cl_{2}$ are both nonpolar, and $Br_{2}$ has many more electrons, so its stronger LDF give it the higher boiling point. In the other pairs the second substance boils higher: $H_{2}O$ and HF hydrogen-bond, and $SiH_{4}$ has more electrons than $CH_{4}$.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'B', part: 6 },
  { question: 'How much heat is required to convert 36.0 g of liquid water at 100 °C completely into steam at 100 °C? ($\\Delta H_{vap} = 40.7$ kJ/mol; molar mass of water = 18.0 g/mol)', options: ['40.7 kJ', '81.4 kJ', '12.0 kJ', '1,465 kJ'], correctAnswer: 1, explanation: 'The sample is $36.0/18.0 = 2.00$ mol, so $q = n\\Delta H_{vap} = 2.00 \\times 40.7 = 81.4$ kJ; the temperature does not change during the phase change. 40.7 kJ is for only one mole, 1,465 kJ multiplies grams by the molar enthalpy, and 12.0 kJ uses the enthalpy of fusion (6.01 kJ/mol) instead.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'A', part: 7 },
  { question: 'Samples of helium and argon are both at 300 K. Which statement about their atoms is correct?', options: ['KE is equal, and helium atoms move faster on average', 'KE is equal, and argon atoms move faster on average', 'KE is greater for helium, as is its average speed', 'KE is greater for argon, as its atoms are heavier'], correctAnswer: 0, explanation: 'Average kinetic energy depends only on Kelvin temperature, so both gases have the same average KE at 300 K. Since $KE = \\frac{1}{2}mv^{2}$, the lighter helium atoms must move faster to have the same KE. Greater mass does not mean greater kinetic energy at the same temperature.', difficulty: 'medium', domain: 'imf', topicSlug: 'properties-states-matter', formSet: 'both', part: 7 },
  // ── solutions-solubility ──
  { question: 'What is the total concentration of dissolved ions in 0.25 M $(NH_{4})_{2}SO_{4}$?', options: ['0.75 M', '0.25 M', '0.50 M', '1.75 M'], correctAnswer: 0, explanation: 'Each formula unit releases two $NH_{4}^{+}$ ions and one $SO_{4}^{2-}$ ion, 3 ions in all, so the total is $3 \\times 0.25 = 0.75$ M. 0.25 M counts formula units, 0.50 M counts only ammonium, and 1.75 M wrongly splits sulfate into one S and four O particles.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 2 },
  { question: 'What volume of water must be added to 40.0 mL of 1.50 M $HNO_{3}$ to dilute it to 0.250 M?', options: ['240 mL', '200 mL', '6.67 mL', '280 mL'], correctAnswer: 1, explanation: 'The final volume is $V_{2} = M_{1}V_{1}/M_{2} = (1.50)(40.0)/0.250 = 240$ mL, so the water added is $240 - 40.0 = 200$ mL. 240 mL is the final volume rather than the water added, 280 mL adds the original 40.0 mL a second time, and 6.67 mL inverts the ratio.', difficulty: 'hard', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'B', part: 3 },
  { question: 'A 0.500 M stock solution is diluted 1:10 (1.00 mL made up to 10.0 mL), and the new solution is then diluted 1:10 again the same way. What is the final concentration?', options: ['$5.00 \\times 10^{-2}$ M', '$2.50 \\times 10^{-2}$ M', '$5.00 \\times 10^{-3}$ M', '$5.00 \\times 10^{-4}$ M'], correctAnswer: 2, explanation: 'Each step multiplies the concentration by 0.1, so after two steps $C = 0.500 \\times (0.1)^{2} = 5.00 \\times 10^{-3}$ M. One step gives $5.00 \\times 10^{-2}$ M, three steps give $5.00 \\times 10^{-4}$ M, and dividing by 20 adds the dilution factors instead of multiplying them.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 3 },
  { question: 'A particle diagram of iron(III) sulfate solution, $Fe_{2}(SO_{4})_{3}$(aq), shows 6 sulfate ions. How many iron(III) ions should it show?', options: ['2', '6', '9', '4'], correctAnswer: 3, explanation: 'Each formula unit releases 2 $Fe^{3+}$ and 3 $SO_{4}^{2-}$, so 6 sulfate ions come with 4 iron(III) ions; the charges check, $4(+3) = +12$ and $6(-2) = -12$. Nine inverts the 2 : 3 ratio, 2 divides by 3 without multiplying by 2, and 6 assumes a 1 : 1 ratio.', difficulty: 'medium', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'both', part: 4 },
  { question: 'Which 0.10 M aqueous solution conducts electricity least well?', options: ['$CH_{3}COOH$', '$K_{2}SO_{4}$', '$CH_{3}OH$', '$Al(NO_{3})_{3}$'], correctAnswer: 2, explanation: 'Methanol is a molecular nonelectrolyte that dissolves without forming ions, so its solution essentially does not conduct. Acetic acid is a weak electrolyte that forms a few ions, while $K_{2}SO_{4}$ and $Al(NO_{3})_{3}$ are strong electrolytes that dissociate completely.', difficulty: 'easy', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'B', part: 5 },
  { question: 'A 60.0 mL sample of 0.200 M $BaCl_{2}$ is mixed with 40.0 mL of 0.100 M $K_{2}SO_{4}$, and insoluble $BaSO_{4}$ precipitates. What is the concentration of $Ba^{2+}$ left in solution?', options: ['0.120 M', '0.133 M', '0.200 M', '0.0800 M'], correctAnswer: 3, explanation: 'Moles $Ba^{2+} = (0.200)(0.0600) = 0.0120$ and moles $SO_{4}^{2-} = (0.100)(0.0400) = 0.00400$, so sulfate is limiting and $0.0120 - 0.00400 = 0.00800$ mol $Ba^{2+}$ remains in $0.1000$ L: 0.0800 M. Ignoring the precipitation gives 0.120 M, dividing by only 60.0 mL gives 0.133 M, and 0.200 M is just the starting $BaCl_{2}$ concentration.', difficulty: 'hard', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 6 },
  { question: '100.0 mL of 0.300 M KCl is mixed with 200.0 mL of 0.150 M $K_{2}SO_{4}$. No precipitate forms. What is $[K^{+}]$ in the mixture?', options: ['0.300 M', '0.200 M', '0.450 M', '0.900 M'], correctAnswer: 0, explanation: 'Moles $K^{+} = (0.300)(0.1000) + 2(0.150)(0.2000) = 0.0300 + 0.0600 = 0.0900$ mol in a combined 0.3000 L, so $[K^{+}] = 0.300$ M. Forgetting the 2 in $K_{2}SO_{4}$ gives 0.200 M, adding the two concentrations gives 0.450 M, and 0.900 M skips dividing by the total volume.', difficulty: 'medium', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'B', part: 6 },
  { question: 'What mass of $Na_{2}SO_{4}$ (142.0 g/mol) must be dissolved to make 250.0 mL of solution in which $[Na^{+}] = 0.400$ M?', options: ['14.2 g', '7.10 g', '3.55 g', '56.8 g'], correctAnswer: 1, explanation: 'Each formula unit supplies two $Na^{+}$, so the salt concentration is 0.200 M; moles $= (0.200)(0.2500) = 0.0500$ mol and mass $= 0.0500 \\times 142.0 = 7.10$ g. Using 0.400 M as the salt concentration gives 14.2 g, halving twice gives 3.55 g, and 56.8 g ignores the 0.2500 L volume.', difficulty: 'hard', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'both', part: 7 },
  { question: 'Equal volumes of 0.20 M $Pb(NO_{3})_{2}$ and 0.20 M NaI are mixed, and insoluble yellow $PbI_{2}$ precipitates. Which ion has the highest concentration in the solution afterward?', options: ['$Na^{+}$', '$Pb^{2+}$', '$I^{-}$', '$NO_{3}^{-}$'], correctAnswer: 3, explanation: 'Per volume V of each solution: $Pb^{2+}$ 0.20V, $NO_{3}^{-}$ 0.40V, $Na^{+}$ 0.20V and $I^{-}$ 0.20V. The reaction $Pb^{2+} + 2I^{-} \\rightarrow PbI_{2}$ uses up all the iodide and half the lead, leaving 0.10V $Pb^{2+}$, 0.20V $Na^{+}$ and 0.40V $NO_{3}^{-}$, so the spectator nitrate is most concentrated.', difficulty: 'hard', domain: 'imf', topicSlug: 'solutions-solubility', formSet: 'A', part: 7 },
  // ── ideal-gas-law ──
  { question: 'Which change to a sealed sample of gas increases the average kinetic energy of its molecules?', options: ['Raising the temperature', 'Compressing it into a smaller volume', 'Adding more of the same gas at constant temperature', 'Replacing it with a heavier gas at the same temperature'], correctAnswer: 0, explanation: 'Average kinetic energy is proportional to Kelvin temperature and depends on nothing else. Compressing the gas or adding more of it changes how often molecules collide, not how energetic they are, and a heavier gas at the same temperature has the same average KE with slower molecules.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 1 },
  { question: 'A weather balloon instrument reads a pressure of 0.750 atm. What is this pressure in mmHg?', options: ['570 mmHg', '1,013 mmHg', '76.0 mmHg', '5,700 mmHg'], correctAnswer: 0, explanation: 'Since 1 atm = 760 mmHg, $0.750 \\times 760 = 570$ mmHg. Dividing 760 by 0.750 gives 1,013, 76.0 is the pressure in kPa with the wrong unit, and 5,700 mmHg misplaces the decimal point.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 1 },
  { question: 'A 2.50 L flask contains 0.100 mol of an ideal gas at 27 °C. What is the pressure in the flask? ($R = 0.08206$ L·atm/(mol·K))', options: ['0.0886 atm', '2.46 atm', '0.985 atm', '6.15 atm'], correctAnswer: 2, explanation: '$P = nRT/V = (0.100)(0.08206)(300.)/2.50 = 0.985$ atm. Using 27 instead of 300 K gives 0.0886 atm, leaving out the volume gives 2.46 atm, and multiplying by the volume instead of dividing gives 6.15 atm.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 3 },
  { question: 'In a Dumas experiment, 0.500 g of a vaporized liquid fills a 250. mL flask at 100. °C and 0.980 atm. What is the molar mass of the liquid? ($R = 0.08206$ L·atm/(mol·K))', options: ['16.7 g/mol', '62.5 g/mol', '0.0625 g/mol', '0.0160 g/mol'], correctAnswer: 1, explanation: '$\\mathcal{M} = mRT/(PV) = (0.500)(0.08206)(373)/[(0.980)(0.250)] = 62.5$ g/mol. Using 100 K instead of 373 K gives 16.7 g/mol, leaving the volume in milliliters gives 0.0625 g/mol, and 0.0160 is the inverted expression $PV/(mRT)$.', difficulty: 'hard', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 4 },
  { question: 'At the same temperature and pressure, gas X is 1.5 times as dense as $O_{2}$ (32.0 g/mol). What is the molar mass of gas X?', options: ['21.3 g/mol', '24.0 g/mol', '48.0 g/mol', '32.0 g/mol'], correctAnswer: 2, explanation: 'Since $d = P\\mathcal{M}/(RT)$, densities at the same T and P are in the same ratio as molar masses: $1.5 \\times 32.0 = 48.0$ g/mol. Dividing instead gives 21.3 g/mol, using 16.0 g/mol for oxygen gives 24.0 g/mol, and 32.0 g/mol ignores the density ratio.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'both', part: 4 },
  { question: 'A 5.00 L flask at 300. K contains 0.150 mol of $N_{2}$ and 0.050 mol of He. What is the partial pressure of He? ($R = 0.08206$ L·atm/(mol·K))', options: ['0.739 atm', '0.985 atm', '0.250 atm', '0.246 atm'], correctAnswer: 3, explanation: 'Each gas behaves as if alone: $P_{He} = n_{He}RT/V = (0.050)(0.08206)(300.)/5.00 = 0.246$ atm. 0.739 atm is the partial pressure of $N_{2}$, 0.985 atm is the total pressure, and 0.250 is the mole fraction of He, not a pressure.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 5 },
  { question: 'A student collects $H_{2}$ over water but forgets to subtract the vapor pressure of water before using $PV = nRT$. How is the calculated number of moles of $H_{2}$ affected?', options: ['Too low, since the water vapor adds extra moles', 'Too high, since the pressure used for $H_{2}$ is too large', 'Unaffected, since water vapor exerts no pressure', 'Too low, since the pressure used for $H_{2}$ is too small'], correctAnswer: 1, explanation: 'The measured total pressure includes the water vapor, so using it as the $H_{2}$ pressure overstates $P_{H_2}$, and $n = PV/(RT)$ comes out too large. The correct value is $P_{H_2} = P_{total} - P_{H_2O}$; water vapor does exert pressure, which is exactly why it must be subtracted.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 5 },
  { question: 'What volume of $CO_{2}$, measured at 0 °C and 1.00 atm, forms when 10.0 g of $CaCO_{3}$ (100.1 g/mol) decomposes completely by $CaCO_{3}(s) \\rightarrow CaO(s) + CO_{2}(g)$? ($R = 0.08206$ L·atm/(mol·K))', options: ['22.4 L', '2.24 L', '224 L', '1.12 L'], correctAnswer: 1, explanation: 'Moles $CaCO_{3} = 10.0/100.1 = 0.0999$ mol, giving 0.0999 mol $CO_{2}$ (1 : 1), which occupies $0.0999 \\times 22.4 = 2.24$ L at STP. 22.4 L is one whole mole, 224 L multiplies grams by 22.4, and 1.12 L uses a 1 : 2 mole ratio that the equation does not have.', difficulty: 'easy', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'both', part: 6 },
  { question: 'A gas occupies 6.00 L at 1.20 atm and 27 °C. What volume does it occupy at 0.800 atm and 127 °C?', options: ['42.3 L', '5.33 L', '6.75 L', '12.0 L'], correctAnswer: 3, explanation: '$V_{2} = V_{1}(P_{1}/P_{2})(T_{2}/T_{1}) = 6.00 \\times (1.20/0.800) \\times (400./300.) = 12.0$ L. Using Celsius temperatures gives 42.3 L, inverting the pressure ratio gives 5.33 L, and inverting the temperature ratio gives 6.75 L.', difficulty: 'medium', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'A', part: 6 },
  { question: 'At 250 K and 50 atm, the measured pressure of a sample of $CO_{2}$ is lower than the pressure predicted by $PV = nRT$. Which statement best explains this deviation?', options: ['The molecules themselves take up part of the container volume', 'Attractions between molecules soften their collisions with the walls', 'Collisions between molecules gradually use up kinetic energy', 'The molecules move faster than the temperature would predict'], correctAnswer: 1, explanation: 'At low temperature the slow $CO_{2}$ molecules are pulled back by neighboring molecules just before they hit the wall, so wall collisions are softer and less frequent and the pressure falls below the ideal value. The finite volume of the molecules pushes the real pressure above the ideal value, not below it, and molecular speeds are set by temperature.', difficulty: 'hard', domain: 'imf', topicSlug: 'ideal-gas-law', formSet: 'B', part: 7 },
  // ── mixtures-separations ──
  { question: 'A solution has an absorbance of 0.420 at $\\lambda_{max}$ in a 1.00 cm cuvette. The molar absorptivity of the solute at this wavelength is $6.00 \\times 10^{3}$ L/(mol·cm). What is the concentration of the solution?', options: ['$7.00 \\times 10^{-5}$ M', '$2.52 \\times 10^{3}$ M', '$1.43 \\times 10^{4}$ M', '$7.00 \\times 10^{-2}$ M'], correctAnswer: 0, explanation: 'From $A = \\varepsilon bc$, $c = A/(\\varepsilon b) = 0.420/[(6.00 \\times 10^{3})(1.00)] = 7.00 \\times 10^{-5}$ M. Multiplying A by $\\varepsilon$ gives $2.52 \\times 10^{3}$, dividing $\\varepsilon$ by A gives $1.43 \\times 10^{4}$, and $7.00 \\times 10^{-2}$ M drops the $10^{3}$ in the absorptivity.', difficulty: 'medium', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'A', part: 4 },
  { question: 'A calibration curve is made with 1.00 cm cuvettes, but a student measures the unknown in a 2.00 cm cuvette and uses the curve without correcting for path length. Compared with the true concentration, the calculated concentration is', options: ['Double the true value', 'Half of the true value', 'Equal to the true value', 'Four times the true value'], correctAnswer: 0, explanation: 'In $A = \\varepsilon bc$, doubling the path length b doubles the measured absorbance, and reading that absorbance from the 1.00 cm curve gives a concentration twice the true value. The path length does not cancel out, and absorbance is linear in b, not squared.', difficulty: 'hard', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'B', part: 4 },
  { question: 'Excess $BaCl_{2}$ is added to a solution of a 1.200 g sample, precipitating all its sulfate as 0.933 g of $BaSO_{4}$ (233.4 g/mol). What is the mass percent of sulfate ($SO_{4}^{2-}$, 96.06 g/mol) in the sample?', options: ['77.8%', '45.7%', '32.0%', '0.333%'], correctAnswer: 2, explanation: 'Moles $BaSO_{4} = 0.933/233.4 = 0.00400$ mol, which equals the moles of sulfate, so the mass of sulfate is $0.00400 \\times 96.06 = 0.384$ g and $0.384/1.200 = 32.0\\%$. 77.8% treats the whole precipitate as sulfate, 45.7% is the mass of barium in the precipitate, and 0.333% uses moles instead of grams.', difficulty: 'hard', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'A', part: 5 },
  { question: 'In a titration, 18.4 mL of 0.150 M NaOH exactly neutralizes 20.0 mL of a sulfuric acid solution: $H_{2}SO_{4} + 2NaOH \\rightarrow Na_{2}SO_{4} + 2H_{2}O$. What is the concentration of the $H_{2}SO_{4}$?', options: ['0.138 M', '0.163 M', '0.0690 M', '0.276 M'], correctAnswer: 2, explanation: 'Moles NaOH $= (0.150)(0.0184) = 0.00276$ mol; the 1 : 2 ratio gives 0.00138 mol $H_{2}SO_{4}$ in 0.0200 L, or 0.0690 M. Ignoring the mole ratio gives 0.138 M, applying it in the wrong direction (doubling) gives 0.276 M, and swapping the two volumes gives 0.163 M.', difficulty: 'medium', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'B', part: 5 },
  { question: 'A student wants to recover dry sugar from a mixture of sand, sugar and water. Which procedure works?', options: ['Filter, then evaporate the filtrate', 'Evaporate the water first, then filter out the sugar', 'Use chromatography to remove the sand, then filter', 'Filter twice, since the sugar is trapped by the paper'], correctAnswer: 0, explanation: 'The dissolved sugar passes through filter paper while the insoluble sand is caught, and evaporating the filtrate then leaves the solid sugar. Evaporating first would leave sugar and sand mixed together, filter paper never traps a dissolved solute, and chromatography is not used to remove a bulk solid like sand.', difficulty: 'easy', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'both', part: 6 },
  { question: 'A 0.0100 M standard of a dye gives an absorbance of 0.240, and the calibration curve is a straight line through the origin. A 5.00 mL sample of an unknown is diluted to 25.00 mL, and the diluted solution has an absorbance of 0.300. What was the concentration of the original unknown?', options: ['0.0125 M', '0.00250 M', '0.0720 M', '0.0625 M'], correctAnswer: 3, explanation: 'The slope is $0.240/0.0100 = 24.0$ per M, so the diluted solution is $0.300/24.0 = 0.0125$ M. The sample was diluted by a factor of $25.00/5.00 = 5$, so the original was $5 \\times 0.0125 = 0.0625$ M. Stopping at 0.0125 M forgets the dilution, dividing by 5 gives 0.00250 M, and 0.0720 multiplies the absorbance by the slope.', difficulty: 'hard', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'A', part: 6 },
  { question: 'Two dyes are separated by paper chromatography using water as the solvent. Dye A has $R_{f} = 0.85$ and dye B has $R_{f} = 0.20$. Which conclusion is best supported?', options: ['Dye B is more attracted to water than dye A', 'Dye A has a larger molar mass than dye B', 'Dye B is more attracted to the paper than dye A', 'Dye A is more attracted to paper than dye B'], correctAnswer: 2, explanation: 'A low $R_{f}$ means the dye spent more time held by the stationary phase, so dye B interacts more strongly with the paper, while dye A, near the solvent front, is carried along by the water. $R_{f}$ reflects the balance of intermolecular attractions to the two phases, not molar mass.', difficulty: 'medium', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'B', part: 7 },
  { question: 'Which observation shows that a clear, colorless liquid is a solution rather than a pure substance?', options: ['It passes completely through filter paper', 'It boils over a temperature range', 'Samples from the top and bottom have the same density', 'It stays uniform after standing for a week'], correctAnswer: 1, explanation: 'A pure substance boils at one fixed temperature, while a mixture boils over a range as its composition changes. Passing through filter paper, uniform density and not separating on standing are all true of solutions, but a pure liquid behaves the same way, so they cannot tell the two apart.', difficulty: 'medium', domain: 'imf', topicSlug: 'mixtures-separations', formSet: 'A', part: 7 },
  // ── reaction-types ──
  { question: 'When the equation for the complete combustion of butane, $C_{4}H_{10}$, is balanced with the smallest whole-number coefficients, what is the coefficient of $O_{2}$?', options: ['6.5', '9', '26', '13'], correctAnswer: 3, explanation: 'Four carbons give $4CO_{2}$ and ten hydrogens give $5H_{2}O$, which needs 13 O atoms, or 6.5 $O_{2}$; doubling to clear the fraction gives $2C_{4}H_{10} + 13O_{2} \\rightarrow 8CO_{2} + 10H_{2}O$. 6.5 is not a whole number, 26 doubles again, and 9 counts the product molecules instead of oxygen atoms.', difficulty: 'medium', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 3 },
  { question: 'When $Fe_{2}O_{3} + CO \\rightarrow Fe + CO_{2}$ is balanced with the smallest whole-number coefficients, what is the coefficient of CO?', options: ['3', '1', '2', '6'], correctAnswer: 0, explanation: 'Two Fe atoms require 2 Fe on the right. Each CO picks up one O atom from $Fe_{2}O_{3}$ to become $CO_{2}$, and there are 3 O atoms to remove, so $Fe_{2}O_{3} + 3CO \\rightarrow 2Fe + 3CO_{2}$. A coefficient of 2 copies the iron count, and 6 doubles every coefficient unnecessarily.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'B', part: 4 },
  { question: 'Which equation for the combustion of ethane is correctly balanced?', options: ['$C_{2}H_{6} + 3O_{2} \\rightarrow 2CO_{2} + 3H_{2}O$', '$2C_{2}H_{6} + 5O_{2} \\rightarrow 4CO_{2} + 6H_{2}O$', '$C_{2}H_{6} + 7O_{2} \\rightarrow 2CO_{2} + 3H_{2}O$', '$2C_{2}H_{6} + 7O_{2} \\rightarrow 4CO_{2} + 6H_{2}O$'], correctAnswer: 3, explanation: 'With $2C_{2}H_{6}$ there are 4 C and 12 H, giving $4CO_{2}$ and $6H_{2}O$, which contain $8 + 6 = 14$ O atoms, supplied by $7O_{2}$. The other equations balance C and H but leave oxygen unbalanced (6 vs 7, 10 vs 14 and 14 vs 7 O atoms).', difficulty: 'medium', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 4 },
  { question: 'Aluminum metal reacts with sulfur to form an ionic compound. What is its formula?', options: ['$AlS$', '$Al_{3}S_{2}$', '$AlS_{3}$', '$Al_{2}S_{3}$'], correctAnswer: 3, explanation: 'Aluminum forms $Al^{3+}$ and sulfur forms $S^{2-}$; two aluminum ions (+6) balance three sulfide ions (−6), giving $Al_{2}S_{3}$. $Al_{3}S_{2}$ swaps the subscripts the wrong way, and AlS and $AlS_{3}$ leave the charges unbalanced.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'both', part: 5 },
  { question: 'A copper wire is placed in $AgNO_{3}(aq)$. Silver crystals grow on the wire and the solution turns blue as $Cu^{2+}$ forms. Which balanced net equation represents the reaction?', options: ['$Cu + 2Ag^{+} \\rightarrow Cu^{2+} + 2Ag$', '$Cu + Ag^{+} \\rightarrow Cu^{2+} + Ag$', '$Cu^{2+} + 2Ag \\rightarrow Cu + 2Ag^{+}$', '$2Cu + Ag^{+} \\rightarrow 2Cu^{2+} + Ag$'], correctAnswer: 0, explanation: 'Copper is oxidized (0 to +2, losing 2 electrons) and each $Ag^{+}$ is reduced to Ag (gaining 1 electron), so two silver ions are needed per copper atom; the charge is +2 on each side. The 1 : 1 equation leaves charge unbalanced, the reversed equation describes the opposite of what was observed, and $2Cu + Ag^{+}$ balances neither atoms nor charge.', difficulty: 'medium', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'B', part: 5 },
  { question: 'For $Ca(OH)_{2}(aq) + 2HCl(aq) \\rightarrow CaCl_{2}(aq) + 2H_{2}O(l)$, which statement correctly classifies the reaction?', options: ['Acid–base; $OH^{-}$ accepts the protons', 'Redox; $H^{+}$ gains electrons from $Ca^{2+}$', 'Precipitation; $CaCl_{2}$ is the solid formed', 'Acid–base; the $Cl^{-}$ ion accepts protons'], correctAnswer: 0, explanation: 'Each $H^{+}$ from HCl transfers to an $OH^{-}$ ion to form water, and no oxidation numbers change, so this is an acid–base (neutralization) reaction with hydroxide as the proton acceptor. $Cl^{-}$ and $Ca^{2+}$ are spectator ions, $CaCl_{2}$ stays dissolved, and no electrons are transferred.', difficulty: 'easy', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 6 },
  { question: 'Aqueous $K_{2}CO_{3}$ and $Ca(NO_{3})_{2}$ are mixed, and a white solid forms. (Calcium carbonate is insoluble.) Which choice names the precipitate and the spectator ions?', options: ['$KNO_{3}$; $Ca^{2+}$ and $CO_{3}^{2-}$', '$CaCO_{3}$; $K^{+}$ and $NO_{3}^{-}$', '$CaCO_{3}$; $Ca^{2+}$ and $CO_{3}^{2-}$', '$KNO_{3}$; $Ca^{2+}$ and $NO_{3}^{-}$'], correctAnswer: 1, explanation: 'Swapping partners gives $CaCO_{3}$, which is insoluble (given), and $KNO_{3}$, which must stay dissolved because it is a potassium and nitrate salt. So $CaCO_{3}$ precipitates and $K^{+}$ and $NO_{3}^{-}$ are left unchanged in solution as spectators. $KNO_{3}$ can never be the precipitate, and $Ca^{2+}$ and $CO_{3}^{2-}$ are the ions that react.', difficulty: 'medium', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'B', part: 6 },
  { question: 'Which of the following reactions is NOT a redox reaction?', options: ['$2Na + Cl_{2} \\rightarrow 2NaCl$', '$CH_{4} + 2O_{2} \\rightarrow CO_{2} + 2H_{2}O$', '$Fe + Cu^{2+} \\rightarrow Fe^{2+} + Cu$', '$CaO + CO_{2} \\rightarrow CaCO_{3}$'], correctAnswer: 3, explanation: 'In $CaO + CO_{2} \\rightarrow CaCO_{3}$, Ca stays +2, C stays +4 and O stays −2, so no electrons are transferred. Sodium and chlorine, carbon and oxygen in the combustion, and iron and copper all change oxidation numbers in the other three reactions.', difficulty: 'hard', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'both', part: 7 },
  { question: 'A student calls $NaOH(aq) + HCl(aq) \\rightarrow NaCl(aq) + H_{2}O(l)$ a "double replacement" reaction. How is it classified on the AP exam, and what is the evidence?', options: ['Redox: H changes from +1 to 0', 'Precipitation: solid NaCl forms', 'Redox: Na transfers electrons to Cl', 'Acid–base: $H^{+}$ transfers to $OH^{-}$'], correctAnswer: 3, explanation: 'AP Chemistry classifies by what is transferred: a proton moves from $H^{+}$ (HCl) to $OH^{-}$ to form water, and no oxidation numbers change, so it is acid–base. Hydrogen stays +1, Na and Cl are spectators that stay +1 and −1, and NaCl remains dissolved.', difficulty: 'medium', domain: 'reactions', topicSlug: 'reaction-types', formSet: 'A', part: 7 },
  // ── stoichiometry-limiting-reactants ──
  { question: 'For $4NH_{3} + 5O_{2} \\rightarrow 4NO + 6H_{2}O$, how many moles of $O_{2}$ are needed to produce 3.0 mol of $H_{2}O$?', options: ['3.6 mol', '2.5 mol', '3.0 mol', '15 mol'], correctAnswer: 1, explanation: 'The mole ratio is 5 mol $O_{2}$ : 6 mol $H_{2}O$, so $3.0 \\times (5/6) = 2.5$ mol $O_{2}$. Inverting the ratio gives 3.6 mol, assuming a 1 : 1 ratio gives 3.0 mol, and multiplying by the coefficient 5 alone gives 15 mol.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'A', part: 1 },
  { question: 'How many grams of $CO_{2}$ form when 23.0 g of ethanol (46.07 g/mol) burns completely? $C_{2}H_{5}OH + 3O_{2} \\rightarrow 2CO_{2} + 3H_{2}O$ ($CO_{2}$: 44.01 g/mol)', options: ['22.0 g', '11.0 g', '65.9 g', '43.9 g'], correctAnswer: 3, explanation: 'Moles of ethanol $= 23.0/46.07 = 0.499$ mol, which gives $2 \\times 0.499 = 0.998$ mol $CO_{2}$, or $0.998 \\times 44.01 = 43.9$ g. A 1 : 1 ratio gives 22.0 g, an inverted 1 : 2 ratio gives 11.0 g, and using the 3 from water gives 65.9 g.', difficulty: 'medium', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'B', part: 2 },
  { question: 'A student reports a percent yield of 108% for a solid product. Which explanation is most likely?', options: ['The product was not completely dried', 'Some product stuck to the filter paper', 'The reaction did not go to completion', 'A side reaction consumed some reactant'], correctAnswer: 0, explanation: 'A yield above 100% means the weighed product was heavier than the true product, which happens when leftover water or another impurity is weighed along with it. Losing product on the filter paper, an incomplete reaction and side reactions all lower the yield below 100%.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'both', part: 4 },
  { question: 'What volume of 0.250 M HCl reacts completely with 1.50 g of $Na_{2}CO_{3}$ (105.99 g/mol)? $Na_{2}CO_{3} + 2HCl \\rightarrow 2NaCl + H_{2}O + CO_{2}$', options: ['56.6 mL', '0.113 mL', '113 mL', '28.3 mL'], correctAnswer: 2, explanation: 'Moles $Na_{2}CO_{3} = 1.50/105.99 = 0.01415$ mol, so moles HCl $= 2 \\times 0.01415 = 0.02830$ mol and $V = 0.02830/0.250 = 0.113$ L = 113 mL. Ignoring the 1 : 2 ratio gives 56.6 mL, 0.113 mL labels the volume in liters as milliliters, and 28.3 mL reports the moles of HCl ($\\times 1000$) as if they were milliliters.', difficulty: 'hard', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'A', part: 5 },
  { question: 'A 25.0 mL sample of NaOH solution requires 18.0 mL of 0.200 M HCl to reach the equivalence point. What is the concentration of the NaOH?', options: ['0.278 M', '0.144 M', '0.200 M', '0.0720 M'], correctAnswer: 1, explanation: 'HCl and NaOH react 1 : 1, so moles NaOH = moles HCl $= (0.200)(0.0180) = 0.00360$ mol, and $0.00360/0.0250 = 0.144$ M. Swapping the two volumes gives 0.278 M, 0.200 M assumes the two concentrations are equal, and 0.0720 M wrongly applies a 2 : 1 ratio.', difficulty: 'easy', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'B', part: 5 },
  { question: '10.0 g of $H_{2}$ (2.016 g/mol) and 64.0 g of $O_{2}$ (32.00 g/mol) react by $2H_{2} + O_{2} \\rightarrow 2H_{2}O$. What mass of water (18.02 g/mol) can form?', options: ['89.4 g', '36.0 g', '74.0 g', '72.1 g'], correctAnswer: 3, explanation: 'There are 4.96 mol $H_{2}$ and 2.00 mol $O_{2}$; 2.00 mol $O_{2}$ needs only 4.00 mol $H_{2}$, so $O_{2}$ is limiting and forms $2 \\times 2.00 = 4.00$ mol water, or $4.00 \\times 18.02 = 72.1$ g. 89.4 g assumes $H_{2}$ is limiting, 36.0 g skips the 2 : 1 ratio, and 74.0 g just adds the reactant masses even though $H_{2}$ is left over.', difficulty: 'medium', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'A', part: 6 },
  { question: '4.00 g of Mg (24.31 g/mol) reacts with excess HCl by $Mg + 2HCl \\rightarrow MgCl_{2} + H_{2}$, and 0.300 g of $H_{2}$ (2.016 g/mol) is collected. What is the percent yield?', options: ['45.2%', '90.4%', '111%', '7.50%'], correctAnswer: 1, explanation: 'Theoretical $H_{2}$ = $(4.00/24.31) \\times 2.016 = 0.332$ g (1 mol $H_{2}$ per mol Mg), so the yield is $0.300/0.332 \\times 100 = 90.4\\%$. Using a 2 : 1 ratio from the HCl coefficient gives 45.2%, dividing theoretical by actual gives 111%, and 7.50% compares the mass of $H_{2}$ with the mass of Mg.', difficulty: 'hard', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'B', part: 6 },
  { question: 'Equal masses of $H_{2}$ and $O_{2}$ are mixed and react by $2H_{2} + O_{2} \\rightarrow 2H_{2}O$. Which statement is correct?', options: ['$O_{2}$ is limiting, since it supplies fewer moles', '$H_{2}$ is limiting, since it has the smaller molar mass', 'Neither is limiting, since the two masses are equal', '$H_{2}$ is limiting, since twice as much of it is needed'], correctAnswer: 0, explanation: 'For equal masses, $H_{2}$ (2 g/mol) supplies 16 times as many moles as $O_{2}$ (32 g/mol), far more than the 2 : 1 ratio requires, so $O_{2}$ runs out first. Limiting reactants are found by comparing moles against the mole ratio, not by comparing masses or coefficients alone.', difficulty: 'medium', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'both', part: 7 },
  { question: '50.0 mL of 0.100 M $AgNO_{3}$ is mixed with 20.0 mL of 0.100 M $CaCl_{2}$, and AgCl (143.32 g/mol) precipitates. What mass of AgCl forms?', options: ['0.717 g', '0.287 g', '1.29 g', '0.573 g'], correctAnswer: 3, explanation: 'Moles $Ag^{+} = 0.00500$ and moles $Cl^{-} = 2 \\times 0.00200 = 0.00400$, so chloride is limiting and $0.00400 \\times 143.32 = 0.573$ g AgCl forms. Assuming silver is limiting gives 0.717 g, forgetting that each $CaCl_{2}$ gives two chloride ions gives 0.287 g, and adding the two amounts gives 1.29 g.', difficulty: 'hard', domain: 'reactions', topicSlug: 'stoichiometry-limiting-reactants', formSet: 'A', part: 7 },
  // ── net-ionic-equations ──
  { question: 'Which of the following is written as separated ions in a complete ionic equation?', options: ['$HNO_{3}(aq)$', '$HF(aq)$', '$NH_{3}(aq)$', '$CH_{3}OH(aq)$'], correctAnswer: 0, explanation: 'Nitric acid is one of the strong acids, so it ionizes completely and is written as $H^{+}(aq) + NO_{3}^{-}(aq)$. HF is a weak acid and $NH_{3}$ a weak base, so both stay mostly as molecules, and methanol is a nonelectrolyte.', difficulty: 'easy', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 1 },
  { question: 'Solutions of $Na_{3}PO_{4}$ and $Ca(NO_{3})_{2}$ are mixed, and a precipitate forms. (Calcium phosphate is insoluble.) What is the net ionic equation?', options: ['$Ca^{2+} + PO_{4}^{3-} \\rightarrow CaPO_{4}(s)$', '$3Ca^{2+} + 2PO_{4}^{3-} \\rightarrow Ca_{3}(PO_{4})_{2}(s)$', '$Na^{+} + NO_{3}^{-} \\rightarrow NaNO_{3}(s)$', '$Ca^{2+} + 2PO_{4}^{3-} \\rightarrow Ca(PO_{4})_{2}(s)$'], correctAnswer: 1, explanation: 'Three $Ca^{2+}$ (+6) balance two $PO_{4}^{3-}$ (−6), so the solid is $Ca_{3}(PO_{4})_{2}$, and $Na^{+}$ and $NO_{3}^{-}$ are spectators. $CaPO_{4}$ and $Ca(PO_{4})_{2}$ are not charge-neutral, and a sodium nitrate salt can never be the precipitate.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'B', part: 4 },
  { question: 'A solution containing 8 $Pb^{2+}$ ions is mixed with a solution containing 10 $I^{-}$ ions, and solid $PbI_{2}$ forms. How many $Pb^{2+}$ ions remain dissolved afterward?', options: ['0', '5', '2', '3'], correctAnswer: 3, explanation: 'Each $PbI_{2}$ uses one $Pb^{2+}$ and two $I^{-}$, so 10 iodide ions make 5 units of $PbI_{2}$ and use 5 lead ions, leaving $8 - 5 = 3$ $Pb^{2+}$ in solution; iodide is the limiting ion. Zero assumes a 1 : 1 ratio, 5 is the number of $PbI_{2}$ units formed, and 2 is the difference between the two starting counts.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 4 },
  { question: 'What is the net ionic equation for the reaction of hydrofluoric acid, HF(aq), with KOH(aq)?', options: ['$H^{+} + OH^{-} \\rightarrow H_{2}O$', '$HF + OH^{-} \\rightarrow F^{-} + H_{2}O$', '$K^{+} + F^{-} \\rightarrow KF$', '$HF + KOH \\rightarrow KF + H_{2}O$'], correctAnswer: 1, explanation: 'HF is a weak acid, so it is written as an intact molecule that gives its proton to $OH^{-}$; $K^{+}$ is a spectator. Writing $H^{+} + OH^{-}$ treats HF as a strong acid, the full formula equation is the molecular equation rather than the net ionic one, and KF stays dissolved as ions.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'both', part: 5 },
  { question: 'Hydrochloric acid is added to solid calcium carbonate, and the solid fizzes as it dissolves. What is the net ionic equation?', options: ['$CO_{3}^{2-} + 2H^{+} \\rightarrow H_{2}O + CO_{2}$', '$CaCO_{3} + 2HCl \\rightarrow CaCl_{2} + H_{2}O + CO_{2}$', '$CaCO_{3}(s) + 2H^{+} \\rightarrow Ca^{2+} + H_{2}O + CO_{2}$', '$Ca^{2+} + 2Cl^{-} \\rightarrow CaCl_{2}(s)$'], correctAnswer: 2, explanation: 'Calcium carbonate is a solid, so it is kept as a formula; HCl is a strong acid written as $H^{+}$, chloride is a spectator, and the products are dissolved $Ca^{2+}$, water and $CO_{2}$ gas. Writing $CO_{3}^{2-}$ splits a solid into ions, the full formula equation is the molecular equation, and $CaCl_{2}$ does not precipitate.', difficulty: 'hard', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 6 },
  { question: 'Aqueous sodium hydrogen carbonate, $NaHCO_{3}$, reacts with nitric acid, and bubbles of gas form. What is the net ionic equation?', options: ['$HCO_{3}^{-} + H^{+} \\rightarrow H_{2}O + CO_{2}$', '$CO_{3}^{2-} + 2H^{+} \\rightarrow H_{2}O + CO_{2}$', '$Na^{+} + NO_{3}^{-} \\rightarrow NaNO_{3}$', '$H^{+} + OH^{-} \\rightarrow H_{2}O$'], correctAnswer: 0, explanation: 'The hydrogen carbonate ion accepts one proton to form $H_{2}CO_{3}$, which breaks down into water and $CO_{2}$ gas; $Na^{+}$ and $NO_{3}^{-}$ are spectators. The carbonate version uses the wrong anion and two protons, $NaNO_{3}$ stays dissolved, and there is no hydroxide in this mixture.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'B', part: 6 },
  { question: 'Which pair of solutions, when mixed, produces no net reaction?', options: ['$HClO_{4}$(aq) and $Ba(OH)_{2}$(aq)', 'HCl(aq) and $K_{2}CO_{3}$(aq)', 'KCl(aq) and $NaNO_{3}$(aq)', '$HNO_{3}$(aq) and $NH_{3}$(aq)'], correctAnswer: 2, explanation: 'Swapping partners in KCl and $NaNO_{3}$ gives $KNO_{3}$ and NaCl, both soluble sodium, potassium or nitrate salts, so no precipitate, water or gas forms and every ion is a spectator. $HClO_{4}$ with $Ba(OH)_{2}$ forms water, HCl with carbonate releases $CO_{2}$, and $HNO_{3}$ transfers a proton to $NH_{3}$.', difficulty: 'easy', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'A', part: 7 },
  { question: 'A student writes the complete ionic equation $Pb^{2+} + 2NO_{3}^{-} + 2K^{+} + 2I^{-} \\rightarrow PbI_{2}(s) + 2K^{+} + 2NO_{3}^{-}$. Which choice gives the net ionic equation and the spectator ions?', options: ['$Pb^{2+} + 2I^{-} \\rightarrow PbI_{2}$; $Pb^{2+}$ and $I^{-}$', '$K^{+} + NO_{3}^{-} \\rightarrow KNO_{3}$; $Pb^{2+}$ and $I^{-}$', '$Pb^{2+} + I^{-} \\rightarrow PbI$; $K^{+}$ and $NO_{3}^{-}$', '$Pb^{2+} + 2I^{-} \\rightarrow PbI_{2}$; $K^{+}$ and $NO_{3}^{-}$'], correctAnswer: 3, explanation: '$K^{+}$ and $NO_{3}^{-}$ appear unchanged on both sides, so they cancel as spectators, leaving $Pb^{2+} + 2I^{-} \\rightarrow PbI_{2}(s)$. The ions that form the solid are the reacting ions, not spectators, $KNO_{3}$ stays dissolved, and PbI is not a charge-balanced formula.', difficulty: 'medium', domain: 'reactions', topicSlug: 'net-ionic-equations', formSet: 'both', part: 7 },
  // ── oxidation-reduction-reactions ──
  { question: 'When the half-reaction $Cr_{2}O_{7}^{2-} \\rightarrow Cr^{3+}$ is balanced in acidic solution, how many electrons appear, and on which side?', options: ['6 on the left', '6 on the right', '3 on the right', '14 on the left'], correctAnswer: 0, explanation: 'Balancing gives $Cr_{2}O_{7}^{2-} + 14H^{+} + 6e^{-} \\rightarrow 2Cr^{3+} + 7H_{2}O$: each Cr drops from +6 to +3, gaining 3 electrons, and there are two Cr atoms. Because this is a reduction, the electrons are reactants (left side); 3 counts only one Cr atom, and 14 is the number of $H^{+}$ ions.', difficulty: 'medium', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'A', part: 3 },
  { question: 'When $Cu + NO_{3}^{-} \\rightarrow Cu^{2+} + NO$ is balanced in acidic solution with the smallest whole-number coefficients, what is the coefficient of $H^{+}$?', options: ['4', '2', '8', '6'], correctAnswer: 2, explanation: 'The half-reactions are $Cu \\rightarrow Cu^{2+} + 2e^{-}$ and $NO_{3}^{-} + 4H^{+} + 3e^{-} \\rightarrow NO + 2H_{2}O$. Equalizing to 6 electrons (×3 and ×2) gives $3Cu + 2NO_{3}^{-} + 8H^{+} \\rightarrow 3Cu^{2+} + 2NO + 4H_{2}O$, with +6 charge on each side. Four $H^{+}$ belongs to a single unmultiplied nitrate half-reaction.', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 3 },
  { question: 'A redox equation balanced for acidic solution has 4 $H^{+}$ on the left side. To convert it to basic solution, what should be done next?', options: ['Add 4 $OH^{-}$ to both sides', 'Add 4 $OH^{-}$ to the left side only', 'Replace each $H^{+}$ with an $H_{2}O$', 'Delete the 4 $H^{+}$ from the equation'], correctAnswer: 0, explanation: 'Adding 4 $OH^{-}$ to both sides keeps the equation balanced; on the left the 4 $H^{+}$ and 4 $OH^{-}$ combine into 4 $H_{2}O$, and any water appearing on both sides then cancels. Adding hydroxide to one side only, or simply deleting the $H^{+}$, unbalances atoms and charge.', difficulty: 'easy', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'both', part: 4 },
  { question: 'In basic solution, $ClO^{-}$ oxidizes $Cr(OH)_{4}^{-}$ to $CrO_{4}^{2-}$ and is itself reduced to $Cl^{-}$. In the balanced equation, what is the mole ratio of $ClO^{-}$ to $Cr(OH)_{4}^{-}$?', options: ['2 : 3', '1 : 1', '3 : 2', '3 : 1'], correctAnswer: 2, explanation: 'Chromium rises from +3 to +6 (3 electrons lost per Cr) and chlorine falls from +1 to −1 (2 electrons gained per Cl). Six electrons balance with 3 $ClO^{-}$ and 2 $Cr(OH)_{4}^{-}$: $3ClO^{-} + 2Cr(OH)_{4}^{-} + 2OH^{-} \\rightarrow 2CrO_{4}^{2-} + 3Cl^{-} + 5H_{2}O$. The 2 : 3 ratio inverts the electron counts.', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'A', part: 4 },
  { question: 'A 25.0 mL sample of $Fe^{2+}$ is titrated in acid with 0.0150 M $Cr_{2}O_{7}^{2-}$, reaching the endpoint at 20.0 mL. $Cr_{2}O_{7}^{2-} + 6Fe^{2+} + 14H^{+} \\rightarrow 2Cr^{3+} + 6Fe^{3+} + 7H_{2}O$. What is $[Fe^{2+}]$?', options: ['0.0120 M', '0.00200 M', '0.113 M', '0.0720 M'], correctAnswer: 3, explanation: 'Moles dichromate $= (0.0150)(0.0200) = 3.00 \\times 10^{-4}$, so moles $Fe^{2+} = 6 \\times 3.00 \\times 10^{-4} = 1.80 \\times 10^{-3}$, and $1.80 \\times 10^{-3}/0.0250 = 0.0720$ M. A 1 : 1 ratio gives 0.0120 M, dividing by 6 gives 0.00200 M, and swapping the two volumes gives 0.113 M.', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 5 },
  { question: 'In a redox reaction, each $MnO_{4}^{-}$ ion gains 5 electrons and each $C_{2}O_{4}^{2-}$ ion loses 2 electrons. In what mole ratio do $MnO_{4}^{-}$ and $C_{2}O_{4}^{2-}$ react?', options: ['5 : 2', '1 : 1', '1 : 5', '2 : 5'], correctAnswer: 3, explanation: 'Electrons lost must equal electrons gained: 2 $MnO_{4}^{-}$ gain 10 electrons and 5 $C_{2}O_{4}^{2-}$ lose 10 electrons, so the ratio is 2 : 5. The 5 : 2 ratio pairs each ion with its own electron count instead of crossing them, and 1 : 1 ignores electron balance.', difficulty: 'medium', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'A', part: 5 },
  { question: 'Which half-reaction for the reduction of nitrate to nitrogen monoxide in acidic solution is correctly balanced?', options: ['$NO_{3}^{-} + 4H^{+} + 3e^{-} \\rightarrow NO + 4H_{2}O$', '$NO_{3}^{-} + 2H^{+} + e^{-} \\rightarrow NO + H_{2}O$', '$NO_{3}^{-} + 4H^{+} \\rightarrow NO + 2H_{2}O + 3e^{-}$', '$NO_{3}^{-} + 4H^{+} + 3e^{-} \\rightarrow NO + 2H_{2}O$'], correctAnswer: 3, explanation: 'Nitrogen goes from +5 to +2, a gain of 3 electrons written on the left; two $H_{2}O$ take up the two extra O atoms, and 4 $H^{+}$ supply their hydrogen. Charge checks: $-1 + 4 - 3 = 0$ on the left and 0 on the right. Four waters unbalance O, one electron unbalances charge, and electrons on the product side would describe an oxidation.', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'both', part: 6 },
  { question: 'In $3Cu + 8HNO_{3} \\rightarrow 3Cu(NO_{3})_{2} + 2NO + 4H_{2}O$, which species is reduced, and how many electrons are transferred in the equation as written?', options: ['$HNO_{3}$ is reduced; 6 electrons', 'Cu is reduced; 6 electrons', '$HNO_{3}$ is reduced; 3 electrons', '$HNO_{3}$ is reduced; 24 electrons'], correctAnswer: 0, explanation: 'Each Cu loses 2 electrons (0 to +2), so 3 Cu lose 6; the N in the two $HNO_{3}$ that become NO drops from +5 to +2, gaining $2 \\times 3 = 6$. Copper is oxidized, not reduced; 3 electrons counts only one NO; and 24 multiplies by all 8 $HNO_{3}$, though 6 of them stay as nitrate ions with N still +5.', difficulty: 'hard', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 6 },
  { question: 'A galvanic cell is built from $Zn^{2+}/Zn$ ($E^{\\circ} = -0.76$ V) and $Ag^{+}/Ag$ ($E^{\\circ} = +0.80$ V). What is $E^{\\circ}_{cell}$?', options: ['+1.56 V', '+0.04 V', '+2.36 V', '−1.56 V'], correctAnswer: 0, explanation: 'Silver has the higher reduction potential, so $Ag^{+}$ is reduced at the cathode and Zn is oxidized at the anode: $E^{\\circ}_{cell} = 0.80 - (-0.76) = +1.56$ V. Adding the two values gives +0.04 V, doubling the silver potential because of its coefficient gives +2.36 V (potentials are not multiplied), and −1.56 V reverses the cathode and anode.', difficulty: 'medium', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'A', part: 7 },
  { question: 'For the cell $Zn(s) | Zn^{2+}(aq) || Ag^{+}(aq) | Ag(s)$, which statement is correct?', options: ['$Ag(s)$ gets oxidized at the anode', '$Zn^{2+}$ is reduced at the cathode', '$Zn(s)$ is oxidized at the anode', '$Ag^{+}$ is oxidized at the cathode'], correctAnswer: 2, explanation: 'Cell notation lists the anode on the left: zinc metal is oxidized to $Zn^{2+}$ there, and $Ag^{+}$ is reduced to silver at the cathode on the right, with electrons flowing through the wire from Zn to Ag. Oxidation never happens at the cathode, and $Zn^{2+}$ is the product of the anode reaction, not a species being reduced.', difficulty: 'medium', domain: 'reactions', topicSlug: 'oxidation-reduction-reactions', formSet: 'B', part: 7 },
  // ── reaction-rates-and-rate-laws ──
  { question: 'For the reaction $4NH_{3}(g) + 5O_{2}(g) \\rightarrow 4NO(g) + 6H_{2}O(g)$, $O_{2}$ is consumed at 0.25 M/s. At what rate is $H_{2}O$ formed?', options: ['0.30 M/s', '0.21 M/s', '0.25 M/s', '0.050 M/s'], correctAnswer: 0, explanation: 'The rate of reaction is (1/5)(0.25) = 0.050 M/s, so water forms at 6 × 0.050 = 0.30 M/s (equivalently 0.25 × 6/5). Inverting the coefficient ratio (0.25 × 5/6) gives 0.21 M/s, ignoring the coefficients gives 0.25 M/s, and stopping at the rate of reaction gives 0.050 M/s.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'A', part: 1 },
  { question: 'A student plots [A] versus time for a reaction and draws a line tangent to the curve at t = 30 s. What does the negative of the slope of this tangent line give?', options: ['The average rate of consumption of A from 0 to 30 s', 'The initial rate of consumption of A at 0 s', 'The rate constant k of the reaction at 30 s', 'The instantaneous rate of consumption of A at t = 30 s'], correctAnswer: 3, explanation: 'A tangent line touches the curve at a single instant, so the negative of its slope is the instantaneous rate at 30 s. A secant line drawn from t = 0 to t = 30 s would give the average rate, and the initial rate is the tangent drawn at t = 0. The rate constant k is the proportionality constant in the rate law, not the slope at one point of a curved plot.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'B', part: 1 },
  { question: 'Initial-rate data for A + B → products: Trial 1, [A] = 0.10 M, [B] = 0.10 M, rate = $2.0 \\times 10^{-3}$ M/s; Trial 2, [A] = 0.30 M, [B] = 0.10 M, rate = $1.8 \\times 10^{-2}$ M/s; Trial 3, [A] = 0.20 M, [B] = 0.20 M, rate = $1.6 \\times 10^{-2}$ M/s. What is the rate law?', options: ['Rate = $k[A]^{2}[B]^{2}$', 'Rate = $k[B]^{3}$', 'Rate = $k[A][B]^{2}$', 'Rate = $k[A]^{2}[B]$'], correctAnswer: 3, explanation: 'Trials 1 and 2 hold [B] fixed while [A] triples and the rate rises 9-fold, so the reaction is second order in A. From trial 1 to trial 3 both concentrations double and the rate rises 8-fold; doubling [A] accounts for a factor of 4, leaving a factor of 2 for B, so the order in B is 1. Crediting the whole 8-fold rise to B gives third order in B, second order in both would need a 16-fold rise, and swapping the orders would predict only a 3-fold rise from trial 1 to trial 2.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'both', part: 4 },
  { question: 'The rate constant for a reaction has units of $M^{-1}s^{-1}$. Which rate law is consistent with these units?', options: ['Rate = $k[A]$', 'Rate = $k$', 'Rate = $k[A]^{2}[B]$', 'Rate = $k[A][B]$'], correctAnswer: 3, explanation: 'Units of k are $M^{1-n}s^{-1}$ for overall order n, so $M^{-1}s^{-1}$ means the reaction is second order overall, which Rate = k[A][B] gives (1 + 1). A first-order law would need $\\text{s}^{-1}$, a third-order law $M^{-2}s^{-1}$, and a zero-order law M/s.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'A', part: 5 },
  { question: 'A reaction follows Rate = $k[X][Y]^{2}$. When [X] = 0.20 M and [Y] = 0.10 M, the rate is $6.0 \\times 10^{-4}$ M/s. What is the rate when [X] = 0.10 M and [Y] = 0.30 M?', options: ['$9.0 \\times 10^{-4}$ M/s', '$5.4 \\times 10^{-3}$ M/s', '$4.5 \\times 10^{-4}$ M/s', '$2.7 \\times 10^{-3}$ M/s'], correctAnswer: 3, explanation: 'Halving [X] multiplies the rate by 1/2 and tripling [Y] multiplies it by $3^{2}$ = 9, a net factor of 4.5, so the rate is $4.5 \\times 6.0 \\times 10^{-4} = 2.7 \\times 10^{-3}$ M/s. Treating Y as first order gives a factor of 1.5 ($9.0 \\times 10^{-4}$), ignoring the change in [X] gives $5.4 \\times 10^{-3}$, and swapping the two orders gives a factor of 0.75 ($4.5 \\times 10^{-4}$).', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'B', part: 6 },
  { question: 'Initial-rate data for P + Q → R: Trial 1, [P] = 0.050 M, [Q] = 0.050 M, rate = $2.0 \\times 10^{-4}$ M/s; Trial 2, [P] = 0.100 M, [Q] = 0.050 M, rate = $4.0 \\times 10^{-4}$ M/s; Trial 3, [P] = 0.050 M, [Q] = 0.150 M, rate = $2.0 \\times 10^{-4}$ M/s. What is the rate constant?', options: ['$8.0 \\times 10^{-2}$ $M^{-1}s^{-1}$', '$4.0 \\times 10^{-3}$ $M^{-1}s^{-1}$', '$4.0 \\times 10^{-3}$ $\\text{s}^{-1}$', '$2.0 \\times 10^{-4}$ M/s'], correctAnswer: 2, explanation: 'Doubling [P] doubles the rate (first order in P) and tripling [Q] leaves it unchanged (zero order in Q), so Rate = k[P] and k = $(2.0 \\times 10^{-4})/0.050 = 4.0 \\times 10^{-3}$ $\\text{s}^{-1}$. Giving the same number second-order units, or dividing by [P][Q] to get $8.0 \\times 10^{-2}$, wrongly treats Q as first order; reporting the rate itself as k treats the reaction as zero order overall.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'A', part: 6 },
  { question: 'For $2NO_{2}(g) + F_{2}(g) \\rightarrow 2NO_{2}F(g)$, experiments give Rate = $k[NO_{2}][F_{2}]$. Which conclusion is justified?', options: ['The rate constant would have units of $\\text{s}^{-1}$', 'The orders were read from the balanced equation', 'Doubling $[NO_{2}]$ alone would quadruple the rate', 'The reaction cannot be one elementary step'], correctAnswer: 3, explanation: 'If the equation were a single elementary step, its rate law would follow its coefficients: Rate = $k[NO_{2}]^{2}[F_{2}]$. The observed law is first order in $NO_{2}$, so the reaction must proceed through more than one step. Orders come from experiment, doubling $[NO_{2}]$ only doubles this rate, and a second-order law has k in $M^{-1}s^{-1}$.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'B', part: 7 },
  { question: 'Two trials of the same reaction use identical starting concentrations, but the trial run at 45 °C has an initial rate four times that of the trial at 25 °C. Which part of the rate law accounts for the difference?', options: ['The reaction orders, which are larger at 45 °C', 'The reactant concentrations, which are larger at 45 °C', 'The balanced coefficients, which are larger at 45 °C', 'The rate constant, which is larger at 45 °C'], correctAnswer: 3, explanation: 'In Rate = $k[A]^{m}[B]^{n}$ the starting concentrations are the same in both trials and the orders are set by the mechanism, so only k can differ; k rises with temperature because a larger fraction of collisions have at least the activation energy. The coefficients of the balanced equation do not change with temperature and do not set the rate law.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-rates-and-rate-laws', formSet: 'both', part: 7 },
  // ── integrated-rate-laws ──
  { question: 'A first-order decomposition has k = $5.0 \\times 10^{-3}$ $\\text{s}^{-1}$. If $[A]_{0}$ = 0.80 M, what is [A] after 200 s?', options: ['0.080 M', '0.819 M', '0.400 M', '0.29 M'], correctAnswer: 3, explanation: 'For first order, $\\ln[A] = \\ln[A]_{0} - kt = \\ln(0.80) - 1.0 = -1.22$, so [A] = $0.80e^{-1.0}$ = 0.29 M. Writing $\\ln[A] = [A]_{0} - kt$ (dropping the ln on the starting concentration) gives 0.819 M, using base-10 logs gives 0.080 M, and assuming 200 s is one half-life gives 0.400 M (the half-life is actually 0.693/k = 139 s).', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'A', part: 2 },
  { question: 'For the second-order reaction $2NO_{2}(g) \\rightarrow 2NO(g) + O_{2}(g)$, k = 0.54 $M^{-1}s^{-1}$ and $[NO_{2}]_{0}$ = 0.50 M. What is $[NO_{2}]$ after 10 s?', options: ['0.394 M', '0.14 M', '0.185 M', '0.0023 M'], correctAnswer: 1, explanation: 'Second order: $1/[A] = kt + 1/[A]_{0}$ = (0.54)(10) + 1/0.50 = 5.4 + 2.0 = 7.4 $M^{-1}$, so [A] = 0.14 M. Leaving out $1/[A]_{0}$ gives 1/5.4 = 0.185 M, leaving out t gives 1/2.54 = 0.394 M, and using the first-order equation gives $0.50e^{-5.4}$ = 0.0023 M.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'B', part: 3 },
  { question: 'For A → products: t = 0 min, [A] = 0.400 M; t = 10 min, [A] = 0.250 M; t = 20 min, [A] = 0.182 M; t = 30 min, [A] = 0.143 M. Which conclusion fits these data?', options: ['First order, k = 0.047 $\\text{min}^{-1}$', 'Second order, k = 0.15 $M^{-1}min^{-1}$', 'Second order, k = 1.5 $M^{-1}min^{-1}$', 'Zero order, k = 0.015 M/min'], correctAnswer: 1, explanation: 'The values of 1/[A] are 2.50, 4.00, 5.49 and 6.99 $M^{-1}$, rising by a constant 1.50 every 10 min, so 1/[A] versus t is linear: second order with k = slope = 1.50/10 = 0.15 $M^{-1}min^{-1}$. The changes in [A] and in ln[A] shrink from one interval to the next, so zero order and first order fail (their k values come from the first interval only), and 1.5 forgets to divide the change in 1/[A] by 10 min.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'both', part: 4 },
  { question: 'For a second-order reaction, a plot of 1/[A] versus time is linear with a y-intercept of 5.0 $M^{-1}$ and a slope of 0.20 $M^{-1}s^{-1}$. At what time has [A] fallen to half its initial value?', options: ['3.5 s', '50.0 s', '1.0 s', '25 s'], correctAnswer: 3, explanation: 'The intercept is $1/[A]_{0}$, so $[A]_{0}$ = 0.20 M; half of that is 0.10 M, where 1/[A] = 10 $M^{-1}$, so t = (10 − 5.0)/0.20 = 25 s. Ignoring the intercept gives 10/0.20 = 50 s, using the first-order 0.693/k gives 3.5 s, and treating the intercept 5.0 as if it were $[A]_{0}$ gives 1/(0.20 × 5.0) = 1.0 s.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'A', part: 4 },
  { question: 'A first-order reaction has k = 0.0300 $\\text{min}^{-1}$. How long does it take [A] to fall from 0.600 M to 0.150 M?', options: ['15.0 min', '20.1 min', '23.1 min', '46.2 min'], correctAnswer: 3, explanation: 'For first order, t = $\\ln([A]_{0}/[A])/k$ = ln(4)/0.0300 = 1.386/0.0300 = 46.2 min, which is two half-lives of 23.1 min each. Stopping at one half-life gives 23.1 min, using log base 10 gives 20.1 min, and treating the loss as zero order (0.450 M ÷ 0.0300) gives 15.0 min.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'B', part: 6 },
  { question: 'Concentration data for a decomposition: [A] = 0.800 M at t = 0 s, 0.600 M at 50 s, 0.400 M at 100 s, and 0.200 M at 150 s. Which description fits the reaction?', options: ['Zero order, and [A] hits zero at 200 s', 'First order, and [A] hits zero at 200 s', 'First order, with a constant 100 s half-life', 'Second order, with 1/[A] rising linearly'], correctAnswer: 0, explanation: '[A] falls by the same 0.200 M every 50 s, so [A] versus t is linear and the reaction is zero order with k = 0.0040 M/s; extending the line, [A] reaches zero at 200 s. A first-order reaction loses the same fraction (not the same amount) in each interval and never reaches zero, and the 100 s needed to go from 0.800 to 0.400 M is not repeated, since 0.400 to 0.200 M takes only 50 s. The 1/[A] values (1.25, 1.67, 2.50, 5.00) do not rise linearly.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'both', part: 6 },
  { question: 'A first-order reaction is 75% complete after 42 minutes. What is its rate constant?', options: ['$6.85 \\times 10^{-3}$ $\\text{min}^{-1}$', '$1.43 \\times 10^{-2}$ $\\text{min}^{-1}$', '$3.30 \\times 10^{-2}$ $\\text{min}^{-1}$', '$1.65 \\times 10^{-2}$ $\\text{min}^{-1}$'], correctAnswer: 2, explanation: '75% complete means 25% remains, which is two half-lives, so $t_{1/2}$ = 21 min and k = 0.693/21 = $3.30 \\times 10^{-2}$ $\\text{min}^{-1}$ (the same as ln(4)/42). Treating 42 min as one half-life gives $1.65 \\times 10^{-2}$, using 0.75 as the fraction remaining gives ln(1/0.75)/42 = $6.85 \\times 10^{-3}$, and using log base 10 gives $1.43 \\times 10^{-2}$.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'A', part: 7 },
  { question: 'Two flasks hold the same first-order reaction at the same temperature, one starting at 0.40 M and the other at 0.80 M. How do the times needed for each flask to lose half of its reactant compare?', options: ['The 0.80 M flask took twice as long', 'The 0.80 M flask took half as long', 'The 0.40 M flask took twice as long', 'The two flasks took equal amounts of time'], correctAnswer: 3, explanation: 'For a first-order reaction $t_{1/2}$ = 0.693/k, which contains no concentration term, so at the same temperature (same k) both flasks need the same time to lose half their reactant. Expecting the more concentrated flask to take longer or shorter confuses the amount lost with the fraction lost; each flask loses half of whatever it started with in one half-life.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'integrated-rate-laws', formSet: 'B', part: 7 },
  // ── activation-energy-arrhenius ──
  { question: 'In a gas mixture of $O_{3}$ and NO, many collisions have energy greater than $E_{a}$, yet only some of them produce $O_{2}$ and $NO_{2}$. What best explains why the other energetic collisions fail?', options: ['The colliding molecules have too little kinetic energy', 'The colliding molecules lower the activation energy', 'The colliding molecules are wrongly oriented', 'The colliding molecules shift the equilibrium back'], correctAnswer: 2, explanation: 'An effective collision needs both energy at least equal to $E_{a}$ and an orientation that brings the reacting atoms together; the stem already grants enough energy, so these failures come from orientation. Collisions do not change $E_{a}$, which belongs to the reaction pathway, and a failed collision does not shift an equilibrium.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'A', part: 1 },
  { question: 'Heating a gas-phase reaction mixture from 300 K to 310 K doubles the rate. Which statement is consistent with collision theory?', options: ['Collision frequency doubles; the fraction above $E_{a}$ is unchanged', 'Collision frequency rises slightly; the fraction above $E_{a}$ rises much more', 'Collision frequency is unchanged; the activation energy falls by half', 'Collision frequency falls; the orientation requirement becomes less strict'], correctAnswer: 1, explanation: 'A 10 K rise increases collision frequency by only a few percent, so the doubling comes mainly from the larger fraction of collisions with energy at least equal to $E_{a}$. Heating does not change $E_{a}$ or the orientation requirement, and attributing the whole doubling to collision frequency ignores the shift in the energy distribution.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'B', part: 1 },
  { question: 'Four trials of the same reaction differ only in temperature and in whether a catalyst is present. On Maxwell–Boltzmann graphs, which trial has the largest area to the right of its $E_{a}$ line?', options: ['290 K without the catalyst', '310 K with the catalyst', '290 K with the catalyst', '310 K without the catalyst'], correctAnswer: 1, explanation: 'The higher temperature spreads the curve toward higher energies, and the catalyst moves the $E_{a}$ line to lower energy, so the trial with both has the most area beyond its line. The 290 K uncatalyzed trial has the least, and each of the other two trials has only one of the two advantages.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'both', part: 4 },
  { question: 'A gas-phase reaction vessel is compressed at constant temperature, doubling the concentration of a reactant, and the rate increases. How does the Maxwell–Boltzmann picture account for this?', options: ['The fraction above $E_{a}$ is unchanged, but collisions become more frequent', 'The fraction above $E_{a}$ grows because the $E_{a}$ line shifts left', 'The fraction above $E_{a}$ grows because the curve shifts to the right', 'The fraction above $E_{a}$ stays the same, and collisions occur less often'], correctAnswer: 0, explanation: 'At constant temperature the energy distribution is unchanged and the pathway is unchanged, so the fraction of collisions with energy at least equal to $E_{a}$ stays the same. Packing more molecules into the space raises the number of collisions per second, which raises the rate. A shifted curve signals heating and a shifted $E_{a}$ line signals a catalyst.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'A', part: 4 },
  { question: 'A two-step energy profile has reactants at 30 kJ, transition state 1 at 85 kJ, an intermediate at 50 kJ, transition state 2 at 120 kJ, and products at 5 kJ. What is the activation energy of the rate-determining step?', options: ['70 kJ', '55 kJ', '90 kJ', '115 kJ'], correctAnswer: 0, explanation: 'Step 1 has a barrier of 85 − 30 = 55 kJ, and step 2 starts from the intermediate, so its barrier is 120 − 50 = 70 kJ; the larger barrier makes step 2 the slower, rate-determining step. Measuring the second peak from the reactants gives 90 kJ, picking the first step gives 55 kJ, and measuring from the products gives 115 kJ.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'B', part: 5 },
  { question: 'A three-step energy profile ends with products 40 kJ below the reactants. Step 1 has ΔH = +25 kJ and step 2 has ΔH = −10 kJ. What is ΔH for step 3?', options: ['−25 kJ', '−55 kJ', '−40 kJ', '−75 kJ'], correctAnswer: 1, explanation: 'The step enthalpies add to the overall value: +25 + (−10) + ΔH₃ = −40 kJ, so ΔH₃ = −55 kJ. Flipping the sign of step 2 gives −75 kJ, adding step 1 instead of subtracting it gives −25 kJ, and assuming the last step alone accounts for the overall change gives −40 kJ.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'A', part: 5 },
  { question: 'An uncatalyzed reaction has reactants at 20 kJ, its transition state at 140 kJ, and products at 65 kJ. A catalyst lowers the highest point of the pathway to 95 kJ. What is the activation energy of the catalyzed reverse reaction?', options: ['30 kJ', '45 kJ', '75 kJ', '120 kJ'], correctAnswer: 0, explanation: 'The reverse reaction starts at the products, so its catalyzed barrier is 95 − 65 = 30 kJ. The 45 kJ gap is ΔH (65 − 20), 75 kJ is either the catalyzed forward barrier (95 − 20) or the uncatalyzed reverse barrier (140 − 65), and 120 kJ is the uncatalyzed forward barrier.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'both', part: 7 },
  { question: 'Adding a catalyst lowers the activation energy of the forward reaction by 30 kJ/mol. How does the activation energy of the reverse reaction change?', options: ['It decreases by 30 kJ/mol', 'It increases by 30 kJ/mol', 'It does not change at all', 'It decreases by more than 30 kJ/mol'], correctAnswer: 0, explanation: 'Because ΔH = $E_{a}$(forward) − $E_{a}$(reverse) and the catalyst leaves the reactant and product levels (and so ΔH) unchanged, both barriers drop by the same 30 kJ/mol as the transition state is lowered. A rising reverse barrier would change ΔH, and an unchanged reverse barrier would mean the catalyst speeds up only one direction, which would shift the equilibrium.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'activation-energy-arrhenius', formSet: 'B', part: 7 },
  // ── reaction-mechanisms ──
  { question: 'A proposed mechanism has two steps. Step 1: $A_{2} + B \\rightarrow AB + A$, with $E_{a}$ = 95 kJ/mol. Step 2: $A + B \\rightarrow AB$, with $E_{a}$ = 20 kJ/mol (each barrier measured from that step\'s own starting level). What rate law does the mechanism predict?', options: ['Rate = $k[A_{2}][B]$', 'Rate = $k[A][B]$', 'Rate = $k[A_{2}][B]^{2}$', 'Rate = $k[A_{2}]$'], correctAnswer: 0, explanation: 'The step with the larger activation energy is the slow, rate-determining step, so the rate law comes from step 1 as an elementary bimolecular step: Rate = $k[A_{2}][B]$. Using step 2 gives a law containing the intermediate A, using the overall coefficients ($A_{2}$ + 2B) gives $[B]^{2}$, and dropping B ignores that it collides in the slow step.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'A', part: 3 },
  { question: 'A proposed mechanism: Step 1 (fast, reversible): $A + B \\rightleftharpoons C$. Step 2 (slow): $C + B \\rightarrow D$. What rate law does this mechanism predict?', options: ['Rate = $k[A]^{2}[B]$', 'Rate = $k[C][B]$', 'Rate = $k[A][B]$', 'Rate = $k[A][B]^{2}$'], correctAnswer: 3, explanation: 'The slow step gives Rate = $k_{2}[C][B]$, but C is an intermediate; the fast equilibrium gives [C] = K[A][B], so Rate = $k_{2}K[A][B]^{2}$. Leaving [C] in the law keeps an intermediate, using step 1 alone ignores the slow step, and squaring [A] instead of [B] miscounts which reactant appears twice.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'B', part: 4 },
  { question: 'For $2NO_{2}Cl(g) \\rightarrow 2NO_{2}(g) + Cl_{2}(g)$, the experimental rate law is Rate = $k[NO_{2}Cl]$. Mechanism I: a single step as written. Mechanism II: $NO_{2}Cl \\rightarrow NO_{2} + Cl$ (slow), then $NO_{2}Cl + Cl \\rightarrow NO_{2} + Cl_{2}$ (fast). Mechanism III: $NO_{2}Cl \\rightleftharpoons NO_{2} + Cl$ (fast), then $NO_{2}Cl + Cl \\rightarrow NO_{2} + Cl_{2}$ (slow). Which mechanism is consistent with the data?', options: ['I only', 'III only', 'II only', 'II and III'], correctAnswer: 2, explanation: 'All three sum to the overall equation, so the rate law decides. Mechanism II has a unimolecular slow first step, giving Rate = $k[NO_{2}Cl]$, which matches. Mechanism I predicts $k[NO_{2}Cl]^{2}$, and mechanism III, after replacing [Cl] using the fast equilibrium, predicts $k[NO_{2}Cl]^{2}/[NO_{2}]$.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'both', part: 5 },
  { question: 'A proposed mechanism predicts the experimentally observed rate law, but its elementary steps add up to A + B → 2C instead of the observed overall reaction A + 2B → 2C. What should be concluded?', options: ['The mechanism is invalid because it adds up to the wrong equation', 'The mechanism is acceptable because its rate law matches', 'The mechanism is proven because its rate law matches', 'The mechanism is acceptable once an intermediate is detected'], correctAnswer: 0, explanation: 'A valid mechanism must meet both criteria: its steps must sum to the overall equation and it must predict the experimental rate law. Failing the first criterion rules it out no matter how well the rate law fits. Even a mechanism that passes both tests is only consistent with the data, never proven.', difficulty: 'easy', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'A', part: 5 },
  { question: 'In a two-step mechanism, step 1 (slow) has $E_{a}$ = 90 kJ/mol and ΔH = +20 kJ/mol, and step 2 (fast) has $E_{a}$ = 25 kJ/mol and ΔH = −70 kJ/mol. If the reactants are placed at 0 kJ on the energy profile, at what energy is the second transition state?', options: ['25 kJ', '45 kJ', '115 kJ', '−25 kJ'], correctAnswer: 1, explanation: 'The intermediate sits at 0 + 20 = +20 kJ, and the second barrier is measured from the intermediate, so the second transition state is at 20 + 25 = 45 kJ. Measuring the second barrier from 0 kJ gives 25 kJ, stacking it on top of the first transition state gives 115 kJ, and measuring it from the products (−50 kJ) gives −25 kJ.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'B', part: 6 },
  { question: 'A proposed mechanism for the oxidation of $Tl^{+}$ by $Ce^{4+}$: Step 1: $Ce^{4+} + Mn^{2+} \\rightarrow Ce^{3+} + Mn^{3+}$. Step 2: $Ce^{4+} + Mn^{3+} \\rightarrow Ce^{3+} + Mn^{4+}$. Step 3: $Mn^{4+} + Tl^{+} \\rightarrow Tl^{3+} + Mn^{2+}$. Which classification is correct?', options: ['Catalyst: $Mn^{3+}$; intermediates: $Ce^{3+}$ and $Mn^{4+}$', 'Catalyst: $Mn^{4+}$; intermediates: $Mn^{2+}$ and $Mn^{3+}$', 'Catalyst: $Ce^{4+}$; intermediates: $Mn^{3+}$ and $Mn^{4+}$', 'Catalyst: $Mn^{2+}$; intermediates: $Mn^{3+}$ and $Mn^{4+}$'], correctAnswer: 3, explanation: '$Mn^{2+}$ is consumed in step 1 and regenerated in step 3, so it is the catalyst; $Mn^{3+}$ and $Mn^{4+}$ are each produced in one step and consumed in a later one, so they are intermediates. $Ce^{4+}$ is a reactant used up in two steps and $Ce^{3+}$ is a product, and calling $Mn^{4+}$ the catalyst reverses the produced-then-consumed order.', difficulty: 'medium', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'A', part: 6 },
  { question: 'A proposed mechanism: Step 1 (fast, reversible): $2NO \\rightleftharpoons N_{2}O_{2}$. Step 2 (slow): $N_{2}O_{2} + Br_{2} \\rightarrow 2NOBr$. If [NO] is tripled and $[Br_{2}]$ is halved, by what factor does the rate change?', options: ['4.5', '1.5', '9.0', '18'], correctAnswer: 0, explanation: 'Replacing the intermediate with [$N_{2}O_{2}$] = K$[NO]^{2}$ gives Rate = $k[NO]^{2}[Br_{2}]$, so the factor is $3^{2} \\times 0.5$ = 4.5. Treating NO as first order gives 1.5, ignoring the change in $[Br_{2}]$ gives 9.0, and doubling instead of halving the $Br_{2}$ factor gives 18.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'B', part: 7 },
  { question: 'For $2NO(g) + 2H_{2}(g) \\rightarrow N_{2}(g) + 2H_{2}O(g)$, the experimental rate law is Rate = $k[NO]^{2}[H_{2}]$. Which statement about the mechanism is supported by this rate law?', options: ['One $H_{2}$ molecule reacts in or before the slow step', 'Both $H_{2}$ molecules react in the slow step', 'The reaction occurs in one step exactly as written', 'No intermediate is formed at any point in the reaction'], correctAnswer: 0, explanation: 'The rate law contains $[H_{2}]$ to the first power, so exactly one $H_{2}$ takes part in or before the rate-determining step; the second $H_{2}$ must react in a fast step afterward. A single step as written would require $[H_{2}]^{2}$ (and a four-particle collision), and a multistep mechanism necessarily forms intermediates.', difficulty: 'hard', domain: 'kinetics', topicSlug: 'reaction-mechanisms', formSet: 'both', part: 7 },
  // ── enthalpy-calorimetry ──
  { question: 'When solid KOH dissolves in water in an insulated cup, the temperature of the water rises. Which statement describes the dissolving process?', options: ['Heat flows from the dissolving KOH into the water; endothermic', 'Heat flows from the water into the dissolving KOH; endothermic', 'Heat flows from the water into the dissolving KOH; exothermic', 'Heat flows from the dissolving KOH into the water; exothermic'], correctAnswer: 3, explanation: 'The water (the surroundings) warms because it gains the energy the dissolving process (the system) releases, so q for the system is negative and the process is exothermic. Heat flowing from the water into the system would cool the water, which is what happens for an endothermic process such as dissolving $NH_{4}NO_{3}$.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'A', part: 1 },
  { question: 'For $2H_{2}(g) + O_{2}(g) \\rightarrow 2H_{2}O(l)$, ΔH = −572 kJ. How much heat is released when 8.0 g of $H_{2}$ (molar mass 2.0 g/mol) reacts with excess $O_{2}$?', options: ['572 kJ', '2288 kJ', '1144 kJ', '4576 kJ'], correctAnswer: 2, explanation: '8.0 g ÷ 2.0 g/mol = 4.0 mol $H_{2}$, which is 4.0 ÷ 2 = 2.0 moles of reaction as written, so q = 2.0 × 572 = 1144 kJ released. Multiplying 572 kJ by the 4.0 mol of $H_{2}$ (forgetting its coefficient of 2) gives 2288 kJ, multiplying by the 8.0 g gives 4576 kJ, and 572 kJ is the heat for only one mole of reaction.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'B', part: 2 },
  { question: 'Burning methane to form $CO_{2}(g)$ and $H_{2}O(l)$ has ΔH = −890 kJ. How does ΔH compare for the same combustion when the water is formed as $H_{2}O(g)$ instead?', options: ['It is less negative, since condensing the vapor would release heat', 'It is more negative, since water vapor holds more energy than liquid water', 'It is exactly the same, since ΔH does not depend on physical states', 'It is exactly zero, since gaseous products carry the heat out of the system'], correctAnswer: 0, explanation: 'Water vapor is higher in energy than liquid water, so stopping at the vapor releases less heat; the condensation step that would release more is missing, and ΔH is less negative. The higher energy of the vapor is exactly why less (not more) heat is given off, and the physical states written in a thermochemical equation are part of its ΔH.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'A', part: 2 },
  { question: 'Using average bond enthalpies C–H = 413, Cl–Cl = 242, C–Cl = 328, and H–Cl = 431 kJ/mol, estimate ΔH for $CH_{4}(g) + Cl_{2}(g) \\rightarrow CH_{3}Cl(g) + HCl(g)$.', options: ['−104 kJ', '+104 kJ', '−346 kJ', '−759 kJ'], correctAnswer: 0, explanation: 'Bonds broken: one C–H and one Cl–Cl, 413 + 242 = 655 kJ. Bonds formed: one C–Cl and one H–Cl, 328 + 431 = 759 kJ. ΔH ≈ 655 − 759 = −104 kJ; subtracting in the other order gives +104 kJ, leaving out the Cl–Cl bond gives −346 kJ, and counting only the bonds formed gives −759 kJ.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'both', part: 4 },
  { question: 'Given $\\Delta H°_f$ values of +90.3 kJ/mol for NO(g) and +33.2 kJ/mol for $NO_{2}(g)$, what is $\\Delta H°_{rxn}$ for $2NO(g) + O_{2}(g) \\rightarrow 2NO_{2}(g)$?', options: ['−57.1 kJ', '+114.2 kJ', '−114.2 kJ', '+247.0 kJ'], correctAnswer: 2, explanation: 'Products minus reactants: 2(+33.2) − [2(+90.3) + 0] = 66.4 − 180.6 = −114.2 kJ, with $\\Delta H°_f$ = 0 for $O_{2}(g)$. Ignoring the coefficients gives −57.1 kJ, subtracting products from reactants gives +114.2 kJ, and adding the two sums gives +247.0 kJ.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'B', part: 6 },
  { question: 'Which equation has a ΔH equal to the standard enthalpy of formation of methanol, $CH_{3}OH(l)$?', options: ['$CO(g) + 2H_{2}(g) \\rightarrow CH_{3}OH(l)$', '$C(s) + 4H(g) + O(g) \\rightarrow CH_{3}OH(l)$', '$2C(s) + 4H_{2}(g) + O_{2}(g) \\rightarrow 2CH_{3}OH(l)$', '$C(s) + 2H_{2}(g) + \\tfrac{1}{2}O_{2}(g) \\rightarrow CH_{3}OH(l)$'], correctAnswer: 3, explanation: 'A formation reaction makes exactly one mole of the compound from its elements in their standard states: C(s, graphite), $H_{2}(g)$ and $O_{2}(g)$. The equation with H and O atoms does not use standard states, the one with whole-number coefficients makes 2 mol, and CO is a compound rather than an element.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'A', part: 6 },
  { question: 'When 0.0250 mol of $NH_{4}NO_{3}$ dissolves in 60.0 g of water (c = 4.18 J/(g·°C)) in a coffee-cup calorimeter, the temperature falls from 23.0 °C to 19.0 °C. Ignoring the mass of the solid, what is ΔH of dissolution per mole of $NH_{4}NO_{3}$?', options: ['+191 kJ/mol', '−40.1 kJ/mol', '+1.00 kJ/mol', '+40.1 kJ/mol'], correctAnswer: 3, explanation: 'The water loses q = (60.0)(4.18)(−4.0) = −1003 J, so the dissolving process gains +1003 J, and ΔH = +1.003 kJ ÷ 0.0250 mol = +40.1 kJ/mol (endothermic, as the cooling shows). Keeping the sign of the water gives −40.1, stopping before dividing by moles gives +1.00, and using the final temperature in place of ΔT gives +191.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'both', part: 7 },
  { question: 'Given: (1) $2H_{2}(g) + O_{2}(g) \\rightarrow 2H_{2}O(l)$, ΔH = −571.6 kJ and (2) $H_{2}O_{2}(l) \\rightarrow H_{2}(g) + O_{2}(g)$, ΔH = +187.8 kJ. What is ΔH for $2H_{2}O_{2}(l) \\rightarrow 2H_{2}O(l) + O_{2}(g)$?', options: ['−947.2 kJ', '−383.8 kJ', '−196.0 kJ', '+196.0 kJ'], correctAnswer: 2, explanation: 'Doubling equation (2) gives $2H_{2}O_{2} \\rightarrow 2H_{2} + 2O_{2}$ with ΔH = +375.6 kJ; adding equation (1) cancels the $2H_{2}$ and one $O_{2}$, so ΔH = +375.6 + (−571.6) = −196.0 kJ. Forgetting to double (2) gives −383.8 kJ, reversing (2) gives −947.2 kJ, and +196.0 kJ has the sign flipped.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'enthalpy-calorimetry', formSet: 'B', part: 7 },
  // ── entropy-second-law ──
  { question: 'Which substance has the greatest standard molar entropy at 298 K?', options: ['$CH_{4}(g)$', '$C_{2}H_{6}(g)$', '$C(s, graphite)$', '$C_{3}H_{8}(g)$'], correctAnswer: 3, explanation: 'Gases have far higher molar entropies than solids, and among similar gases the molecule with more atoms has more ways to vibrate and rotate, so propane has the largest $S°$. Methane and ethane are simpler gases, and graphite is a solid with a very small $S°$ (5.7 J/(mol·K)).', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'A', part: 4 },
  { question: 'Using standard molar entropies in J/(mol·K) of $SO_{2}(g)$ = 248.2, $O_{2}(g)$ = 205.1 and $SO_{3}(g)$ = 256.8, calculate ΔS° for $2SO_{2}(g) + O_{2}(g) \\rightarrow 2SO_{3}(g)$.', options: ['−196.5 J/K', '−187.9 J/K', '+187.9 J/K', '+17.2 J/K'], correctAnswer: 1, explanation: 'ΔS° = 2(256.8) − [2(248.2) + 205.1] = 513.6 − 701.5 = −187.9 J/K, negative as expected because 3 mol of gas become 2 mol. Ignoring the coefficients gives −196.5 J/K, reversing the subtraction gives +187.9 J/K, and treating $S°$ of $O_{2}$ as zero (as if it were $\\Delta H°_f$) gives +17.2 J/K.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'B', part: 5 },
  { question: 'Using standard molar entropies in J/(mol·K) of $H_{2}O_{2}(l)$ = 109.6, $H_{2}O(l)$ = 69.9 and $O_{2}(g)$ = 205.1, calculate ΔS° for $2H_{2}O_{2}(l) \\rightarrow 2H_{2}O(l) + O_{2}(g)$.', options: ['−125.7 J/K', '+125.7 J/K', '+165.4 J/K', '−79.4 J/K'], correctAnswer: 1, explanation: 'ΔS° = [2(69.9) + 205.1] − 2(109.6) = 344.9 − 219.2 = +125.7 J/K, positive because a gas forms from liquids. Reversing the subtraction gives −125.7 J/K, ignoring the coefficients gives +165.4 J/K, and leaving out the element $O_{2}$ as if its $S°$ were zero gives −79.4 J/K.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'A', part: 5 },
  { question: 'The reaction $N_{2}O_{4}(g) \\rightarrow 2NO_{2}(g)$ has ΔH° = +58 kJ and ΔS° = +176 J/K. Above approximately what temperature is it thermodynamically favored?', options: ['0.330 K', '3.03 K', '330 K', '10,200 K'], correctAnswer: 2, explanation: 'The switch occurs where ΔG° = 0, so T = ΔH°/ΔS° = 58,000 J ÷ 176 J/K = 330 K; above it the −TΔS° term outweighs the positive ΔH°. Leaving ΔH° in kJ gives 0.330 K, dividing ΔS° by ΔH° gives 3.03 K, and multiplying the two values gives about 10,200 K.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'both', part: 6 },
  { question: 'For $N_{2}(g) + O_{2}(g) \\rightarrow 2NO(g)$, ΔH° = +180.6 kJ and ΔS° = +24.8 J/K. Is the reaction thermodynamically favored at 298 K?', options: ['Yes; ΔG° ≈ −7,210 kJ', 'No; ΔG° ≈ +173 kJ', 'No; ΔG° ≈ +188.0 kJ', 'Yes; ΔG° ≈ −173 kJ'], correctAnswer: 1, explanation: 'ΔG° = ΔH° − TΔS° = 180.6 − (298)(0.0248) = 180.6 − 7.4 = +173 kJ, so the reaction is not favored at 298 K; the small entropy gain cannot offset the large ΔH°. Using ΔS° in J/K with ΔH° in kJ gives −7,210 kJ, adding TΔS° gives +188.0 kJ, and −173 kJ has the sign reversed.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'B', part: 7 },
  { question: 'Solid carbon dioxide (dry ice) sublimes on its own at room temperature, even though sublimation is endothermic. Which statement best accounts for this?', options: ['A decrease in entropy on sublimation favors forming the gas phase', 'The energy released on sublimation outweighs the entropy loss at this temperature', 'The entropy gain from forming a gas outweighs the energy absorbed at this temperature', 'The sublimation is favored only because its activation energy is very small'], correctAnswer: 2, explanation: 'Sublimation has ΔH > 0 and ΔS > 0, so the two factors compete; at room temperature (well above the sublimation point) the large entropy increase of forming a gas dominates and the process is favored. Sublimation absorbs rather than releases energy, it increases rather than decreases entropy, and activation energy governs rate, not favorability.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'entropy-second-law', formSet: 'A', part: 7 },
  // ── gibbs-free-energy ──
  { question: 'Using $\\Delta G°_f$ values (kJ/mol) of $NH_{3}(g)$ = −16.4, NO(g) = +86.6 and $H_{2}O(g)$ = −228.6, calculate ΔG° for $4NH_{3}(g) + 5O_{2}(g) \\rightarrow 4NO(g) + 6H_{2}O(g)$.', options: ['−1090.8 kJ', '−125.6 kJ', '+959.6 kJ', '−959.6 kJ'], correctAnswer: 3, explanation: 'ΔG° = [4(+86.6) + 6(−228.6)] − [4(−16.4) + 5(0)] = (346.4 − 1371.6) + 65.6 = −959.6 kJ. Ignoring the coefficients gives −125.6 kJ, subtracting products from reactants gives +959.6 kJ, and adding (instead of subtracting) the reactant term gives −1090.8 kJ.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 3 },
  { question: 'Ethylene, $C_{2}H_{4}(g)$, has $\\Delta G°_f$ = +68.4 kJ/mol at 298 K. What does this value indicate?', options: ['It is more stable than its elements under standard conditions', 'Its formation from its elements is thermodynamically favored', 'Its decomposition into its elements is thermodynamically favored', 'It decomposes rapidly, because its formation is unfavored'], correctAnswer: 2, explanation: 'A positive $\\Delta G°_f$ means forming the compound from C(s) and $H_{2}(g)$ is unfavored, so the reverse, decomposition into the elements, has ΔG° = −68.4 kJ and is favored. That makes ethylene less (not more) stable than its elements, and favorability says nothing about how fast the decomposition happens; ethylene persists because the decomposition is extremely slow.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'B', part: 3 },
  { question: 'A reaction has K = $4.0 \\times 10^{6}$ at 298 K. What is ΔG° for the reaction? (R = 8.314 J/(mol·K))', options: ['−37.7 kJ/mol', '+37.7 kJ/mol', '−16.4 kJ/mol', '−3.16 kJ/mol'], correctAnswer: 0, explanation: 'ΔG° = −RT ln K = −(8.314)(298) ln($4.0 \\times 10^{6}$) = −(2478)(15.20) = −37,700 J = −37.7 kJ/mol; K > 1 must give a negative ΔG°. Dropping the minus sign gives +37.7, using log instead of ln gives −16.4, and using 25 (°C) instead of 298 K gives −3.16.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'both', part: 4 },
  { question: 'At 298 K, which value of ΔG° gives an equilibrium constant closest to $1 \\times 10^{-4}$?', options: ['−23 kJ/mol', '+4 kJ/mol', '+23 kJ/mol', '+57 kJ/mol'], correctAnswer: 2, explanation: 'At 298 K every 5.7 kJ/mol of ΔG° changes K by a factor of 10, and K < 1 requires a positive ΔG°, so four factors of ten correspond to about +23 kJ/mol. −23 kJ/mol gives K ≈ $10^{4}$, +4 kJ/mol gives K ≈ 0.2 (treating each kJ/mol as a power of ten), and +57 kJ/mol gives K ≈ $10^{-10}$.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 5 },
  { question: 'The reaction $Fe_{2}O_{3}(s) \\rightarrow 2Fe(s) + \\tfrac{3}{2}O_{2}(g)$ has ΔG° = +742 kJ. It is coupled with $CO(g) + \\tfrac{1}{2}O_{2}(g) \\rightarrow CO_{2}(g)$, ΔG° = −257 kJ, so that the $O_{2}$ cancels. How many times must the CO reaction be used, and what is the overall result?', options: ['2 times; ΔG° = +228 kJ, so it is unfavored', '1 time; ΔG° = +485 kJ, so it is unfavored', '3 times; ΔG° = +1513 kJ, so it is unfavored', '3 times; ΔG° = −29 kJ, so it is favored'], correctAnswer: 3, explanation: 'Canceling 3/2 mol $O_{2}$ requires the CO reaction three times (each uses 1/2 mol), and ΔG° values add: +742 + 3(−257) = −29 kJ, so the coupled reduction of iron ore by CO is favored. Using the CO reaction once or twice leaves $O_{2}$ uncanceled, and +1513 kJ adds the magnitude of the CO value instead of its negative value.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'B', part: 5 },
  { question: 'A reaction has ΔG° = −8.0 kJ/mol at 298 K, so K ≈ 25. A reaction mixture at 298 K has Q = 120. What happens?', options: ['The net reaction runs forward, because Q > 1', 'The net reaction runs forward, because ΔG° < 0', 'The net reaction reverses, because Q > K', 'No net reaction occurs, because Q and K both exceed 1'], correctAnswer: 2, explanation: 'Direction is set by comparing Q with K: Q = 120 is larger than K ≈ 25, so the mixture has too much product and shifts in reverse until Q = K. A negative ΔG° describes where equilibrium lies, not which way this mixture moves, and comparing Q with 1 instead of K is a common error.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 6 },
  { question: 'For $H_{2}O(l) \\rightarrow H_{2}O(g)$, ΔH° = +44.0 kJ and ΔS° = +118 J/K. What are ΔG° at 298 K and the size of K?', options: ['+79.2 kJ, so K < 1', '−8.8 kJ, so K > 1', '+8.8 kJ, so K < 1', '−35,100 kJ, so K > 1'], correctAnswer: 2, explanation: 'ΔG° = 44.0 − (298)(0.118) = 44.0 − 35.2 = +8.8 kJ, and a positive ΔG° means K < 1 (water does not fully vaporize at 1 atm and 298 K). Reversing the subtraction gives −8.8 kJ, adding TΔS° gives +79.2 kJ, and using ΔS° in J/K with ΔH° in kJ gives about −35,100 kJ.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'B', part: 6 },
  { question: 'For $2H_{2}(g) + O_{2}(g) \\rightarrow 2H_{2}O(l)$, ΔG° = −474 kJ at 298 K, yet a mixture of hydrogen and oxygen can sit at room temperature for years with no detectable reaction. What best explains this?', options: ['Its ΔG° is negative, so the mixture is already at equilibrium', 'Its K is so small that almost no water forms at equilibrium', 'Its ΔS° is negative, so it is unfavored at room temperature', 'Its activation energy is so high that the rate is tiny'], correctAnswer: 3, explanation: 'A large negative ΔG° means the reaction is strongly favored (K is enormous), but thermodynamics says nothing about rate; the high activation energy keeps the reaction under kinetic control until a spark supplies energy. K is huge, not small, ΔG° already includes the entropy term, and a mixture of pure reactants is far from equilibrium.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'both', part: 7 },
  { question: 'At 298 K, reaction 1 (A → B) has ΔG° = +10 kJ and reaction 2 (B → C) has ΔG° = −30 kJ. What is the equilibrium constant for A → C at 298 K? (R = 8.314 J/(mol·K))', options: ['$3.2 \\times 10^{3}$', '$3.1 \\times 10^{-4}$', '$1.01$', '$9.6 \\times 10^{-8}$'], correctAnswer: 0, explanation: 'ΔG° values add, so ΔG° for A → C = +10 + (−30) = −20 kJ, and K = $e^{20{,}000/(8.314 \\times 298)}$ = $e^{8.07}$ ≈ $3.2 \\times 10^{3}$. Dropping the minus sign in the exponent gives $3.1 \\times 10^{-4}$, leaving ΔG° in kJ gives about 1.01, and subtracting the two ΔG° values (+40 kJ) gives $9.6 \\times 10^{-8}$.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'gibbs-free-energy', formSet: 'A', part: 7 },
  // ── spontaneity-free-energy-applications ──
  { question: 'For $PCl_{3}(g) + Cl_{2}(g) \\rightarrow PCl_{5}(g)$, ΔH° = −88 kJ. Without a calculation, at which temperatures is the reaction thermodynamically favored?', options: ['Only below a certain temperature, because ΔS° < 0', 'Only above some temperature, because ΔS° > 0', 'At every temperature, because ΔH° < 0', 'At no temperature, because ΔS° < 0'], correctAnswer: 0, explanation: 'Two moles of gas become one, so ΔS° < 0, and with ΔH° < 0 the two factors compete: the reaction is favored only at low temperatures, where ΔH° outweighs −TΔS°. A negative ΔH° alone does not make a process favored at every temperature, and only ΔH° > 0 with ΔS° < 0 is never favored.', difficulty: 'medium', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'A', part: 2 },
  { question: 'Using $\\Delta G°_f$ values (kJ/mol) of $SO_{2}(g)$ = −300.1 and $SO_{3}(g)$ = −371.1, calculate ΔG° for $2SO_{2}(g) + O_{2}(g) \\rightarrow 2SO_{3}(g)$.', options: ['−71.0 kJ', '−142.0 kJ', '+142.0 kJ', '−1342.4 kJ'], correctAnswer: 1, explanation: 'ΔG° = 2(−371.1) − [2(−300.1) + 0] = −742.2 + 600.2 = −142.0 kJ, with $\\Delta G°_f$ = 0 for $O_{2}(g)$. Ignoring the coefficients gives −71.0 kJ, subtracting products from reactants gives +142.0 kJ, and adding the two sums gives −1342.4 kJ.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'B', part: 3 },
  { question: 'For $N_{2}(g) + 3H_{2}(g) \\rightarrow 2NH_{3}(g)$ at 298 K, ΔH° = −92.2 kJ and ΔS° = −198.7 J/K. What is $\\Delta G°_f$ of $NH_{3}(g)$?', options: ['−75.7 kJ/mol', '−33.0 kJ/mol', '−46.1 kJ/mol', '−16.5 kJ/mol'], correctAnswer: 3, explanation: 'ΔG° = −92.2 − (298)(−0.1987) = −92.2 + 59.2 = −33.0 kJ for 2 mol of $NH_{3}$; a formation value is per mole of compound, so $\\Delta G°_f$ = −16.5 kJ/mol. Stopping at −33.0 forgets that two moles form, −46.1 halves ΔH° and ignores entropy, and −75.7 comes from subtracting 59.2 instead of adding it.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'both', part: 3 },
  { question: 'A reaction has ΔG° = +12.0 kJ/mol at 500 K. What is its equilibrium constant at 500 K? (R = 8.314 J/(mol·K))', options: ['17.9', '0.056', '0.0079', '0.997'], correctAnswer: 1, explanation: 'K = $e^{-\\Delta G°/RT}$ = $e^{-12{,}000/(8.314 \\times 500)}$ = $e^{-2.89}$ = 0.056, less than 1 as a positive ΔG° requires. Dropping the minus sign gives 17.9, using 298 K instead of 500 K gives 0.0079, and leaving ΔG° in kJ gives 0.997.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'A', part: 4 },
  { question: 'A reaction has ΔH° = −120 kJ and ΔS° = −150 J/K. Over what temperature range is it thermodynamically favored?', options: ['At all temperatures', 'Above 800 K', 'Below 0.80 K', 'Below 800 K'], correctAnswer: 3, explanation: 'Both ΔH° and ΔS° are negative, so the reaction is favored at low temperature, below T = ΔH°/ΔS° = −120,000 J ÷ −150 J/K = 800 K. Above 800 K the −TΔS° term outweighs ΔH°; leaving ΔH° in kJ gives 0.80 K, and a negative ΔH° alone does not make it favored at all temperatures.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'B', part: 6 },
  { question: 'A reaction has ΔH° = +30.0 kJ and ΔS° = +120 J/K. What is K at 300 K? (R = 8.314 J/(mol·K))', options: ['11', '0.090', '2.4', '254'], correctAnswer: 0, explanation: 'ΔG° = 30.0 − (300)(0.120) = −6.0 kJ, so ln K = 6000/(8.314 × 300) = 2.41 and K = $e^{2.41}$ ≈ 11. Dropping the minus sign gives 0.090, stopping at ln K gives 2.4, and taking $10^{2.41}$ instead of $e^{2.41}$ gives 254.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'A', part: 6 },
  { question: 'A reaction has ΔH° = −20 kJ and ΔS° = −80 J/K. How does its equilibrium constant at 298 K compare with 1, and what happens to K at 400 K?', options: ['K > 1 at 298 K, and K rises even more at 400 K', 'K < 1 at 298 K, and K falls more at 400 K', 'K > 1 at 298 K, and K falls below 1 at 400 K', 'K < 1 at 298 K, and K rises above 1 at 400 K'], correctAnswer: 1, explanation: 'At 298 K, ΔG° = −20 − (298)(−0.080) = +3.8 kJ, so K < 1; at 400 K, ΔG° = −20 + 32 = +12 kJ, more positive, so K is smaller still. A negative ΔH° does not guarantee K > 1, because the −TΔS° term is positive here and grows with temperature.', difficulty: 'hard', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'both', part: 7 },
  { question: 'Decomposing liquid water into $H_{2}(g)$ and $O_{2}(g)$ has ΔG° = +474 kJ at 298 K, yet it proceeds steadily in an electrolysis apparatus at room temperature. Why?', options: ['Water decomposes because its ΔS° makes ΔG° negative', 'The electrodes act as catalysts that make ΔG° negative', 'Electrical energy supplied from outside drives the process', 'The reaction is fast enough that ΔG° no longer matters'], correctAnswer: 2, explanation: 'A thermodynamically unfavored process can be driven by an external energy source, here electrical energy from the power supply. A catalyst changes only the rate, never ΔG°; the stated ΔG° already includes the entropy term; and speed does not change whether a process is favored.', difficulty: 'easy', domain: 'thermodynamics', topicSlug: 'spontaneity-free-energy-applications', formSet: 'B', part: 7 },
  // ── intro-equilibrium ──
  { question: 'For $2NOCl(g) \\rightleftharpoons 2NO(g) + Cl_{2}(g)$ at equilibrium, $P_{NOCl}$ = 0.50 atm, $P_{NO}$ = 0.10 atm and $P_{Cl_{2}}$ = 0.20 atm. What is $K_{p}$?', options: ['125', '0.040', '0.080', '0.0080'], correctAnswer: 3, explanation: '$K_{p} = (P_{NO})^{2}(P_{Cl_{2}})/(P_{NOCl})^{2}$ = (0.010)(0.20)/(0.25) = 0.0080. Leaving out both squares gives 0.040, squaring only the NOCl pressure gives 0.080, and inverting the expression gives 125.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 2 },
  { question: 'What is the equilibrium expression for $Zn(s) + Cu^{2+}(aq) \\rightleftharpoons Zn^{2+}(aq) + Cu(s)$?', options: ['$K_{c} = [Zn^{2+}]/[Cu^{2+}]$', '$K_{c} = [Zn^{2+}][Cu]/([Zn][Cu^{2+}])$', '$K_{c} = [Cu^{2+}]/[Zn^{2+}]$', '$K_{c} = [Zn^{2+}][Cu^{2+}]$'], correctAnswer: 0, explanation: 'The solids Zn and Cu are left out, and the dissolved ions remain with products over reactants: $K_{c} = [Zn^{2+}]/[Cu^{2+}]$. Including the solids adds terms that are constant, the flipped fraction belongs to the reverse reaction, and a product of the two ions treats both as products.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'B', part: 3 },
  { question: 'For $2SO_{2}(g) + O_{2}(g) \\rightleftharpoons 2SO_{3}(g)$, $K_{c} = 2.5 \\times 10^{2}$ at a certain temperature. What is $K_{c}$ for $SO_{3}(g) \\rightleftharpoons SO_{2}(g) + \\tfrac{1}{2}O_{2}(g)$ at that temperature?', options: ['0.0040', '0.063', '16', '0.0020'], correctAnswer: 1, explanation: 'The target is the original reaction reversed and halved, so K = $(1/250)^{1/2}$ = $\\sqrt{0.0040}$ = 0.063. Reversing without halving gives 0.0040, halving without reversing gives $\\sqrt{250}$ ≈ 16, and dividing K by 2 instead of taking the square root gives 0.0020.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 4 },
  { question: 'Given X(g) ⇌ 2Y(g) with $K_{1}$ = 9.0 and Z(g) ⇌ Y(g) with $K_{2}$ = 0.50 at the same temperature, what is K for X(g) ⇌ 2Z(g)?', options: ['36', '18', '2.25', '4.5'], correctAnswer: 0, explanation: 'Reverse the second reaction (K = 1/0.50 = 2.0) and double it (K = $2.0^{2}$ = 4.0) to get 2Y ⇌ 2Z; adding it to the first reaction multiplies the constants: 9.0 × 4.0 = 36. Forgetting to square gives 18, forgetting to reverse gives 9.0 × 0.25 = 2.25, and doing neither gives 4.5.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'B', part: 4 },
  { question: 'An exothermic reaction has K = 50 at 300 K. Which value could be its equilibrium constant at 400 K?', options: ['2500', '50', '200', '12'], correctAnswer: 3, explanation: 'For an exothermic reaction heat acts as a product, so raising the temperature shifts the equilibrium toward reactants and K decreases; only the value below 50 fits. K stays the same only if the temperature is unchanged, and the larger values describe an endothermic reaction.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 5 },
  { question: 'The reaction A(aq) ⇌ B(aq) has K = $2.0 \\times 10^{-9}$ at 25 °C. A solution initially containing only A is allowed to reach equilibrium. Which describes the equilibrium mixture?', options: ['Mostly B, with a very small amount of A', 'Mostly A, with a little B', 'Roughly equal amounts of A and B', 'Only A, because no B can form at all'], correctAnswer: 1, explanation: 'K far below 1 means the equilibrium lies far to the left, so A dominates while a small but nonzero amount of B forms. A large K would favor B, K near 1 would give comparable amounts, and a small K does not mean that no product forms.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'both', part: 5 },
  { question: 'For $CO(g) + 2H_{2}(g) \\rightleftharpoons CH_{3}OH(g)$ at equilibrium, [CO] = 0.20 M, $[H_{2}]$ = 0.40 M and $[CH_{3}OH]$ = 0.080 M. What is $K_{c}$?', options: ['2.5', '1.00', '0.40', '0.50'], correctAnswer: 0, explanation: '$K_{c} = [CH_{3}OH]/([CO][H_{2}]^{2})$ = 0.080/[(0.20)(0.16)] = 0.080/0.032 = 2.5. Forgetting to square $[H_{2}]$ gives 1.00, inverting the expression gives 0.40, and multiplying $[H_{2}]$ by 2 instead of squaring it gives 0.50.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'B', part: 6 },
  { question: 'For $H_{2}(g) + I_{2}(g) \\rightleftharpoons 2HI(g)$, $K_{c}$ = 49 at a certain temperature. At equilibrium, $[H_{2}]$ = $[I_{2}]$ = 0.020 M. What is [HI]?', options: ['0.14 M', '0.020 M', '0.980 M', '0.070 M'], correctAnswer: 0, explanation: '$[HI]^{2}$ = $K_{c}[H_{2}][I_{2}]$ = 49(0.020)(0.020) = 0.0196, so [HI] = 0.14 M. Stopping at 0.0196 (forgetting the square root) gives about 0.020 M, multiplying K by only one concentration gives 0.980 M, and halving the correct value gives 0.070 M.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'A', part: 6 },
  { question: 'The reaction A(g) ⇌ 2B(g) has K = 4.0 at 300 K and K = 16 at 400 K. Which statement is correct?', options: ['K for 2B ⇌ A rises as T rises', 'The reverse reaction is endothermic', 'The forward reaction is endothermic as written', 'A catalyst would raise K at 300 K'], correctAnswer: 2, explanation: 'K increases with temperature, so heating shifts the equilibrium toward products, which means heat acts as a reactant: the forward reaction is endothermic and the reverse reaction is exothermic. The reverse reaction has K = 1/K, which falls (0.25 to 0.063) as T rises, and a catalyst never changes K.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'B', part: 7 },
  { question: 'At 25 °C, $K_{c}$ = 170 for $2NO_{2}(g) \\rightleftharpoons N_{2}O_{4}(g)$. What is $K_{c}$ for $N_{2}O_{4}(g) \\rightleftharpoons 2NO_{2}(g)$, and which gas is favored at equilibrium?', options: ['0.0059; $N_{2}O_{4}$ is favored', '170; $NO_{2}$ is favored', '0.0059; $NO_{2}$ is favored', '13; $NO_{2}$ is favored'], correctAnswer: 0, explanation: 'Reversing a reaction inverts K, so K = 1/170 = 0.0059; a value below 1 means the reactant of this reaction, $N_{2}O_{4}$, is favored (consistent with K = 170 favoring $N_{2}O_{4}$ in the original direction). Keeping 170 ignores the reversal, 13 takes a square root instead of a reciprocal, and a K below 1 never favors the products.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'intro-equilibrium', formSet: 'both', part: 7 },
  // ── equilibrium-constants-expressions ──
  { question: 'A sealed flask of $PCl_{5}$ is heated and held at 250 °C until its color and pressure stop changing. A student then finds that $[PCl_{5}]$ and $[Cl_{2}]$ are not equal. What does this show?', options: ['The system cannot be at equilibrium until they become equal', 'Equilibrium concentrations are constant but need not be equal', 'The forward reaction must have stopped at that point', 'The equilibrium constant must have changed during heating'], correctAnswer: 1, explanation: 'Constant color and pressure show the system has reached equilibrium, where the forward and reverse rates are equal and concentrations stop changing; their values are set by K, not required to be equal. Both reactions continue at equilibrium, and K changes only if the temperature changes.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 1 },
  { question: 'For $2NO(g) + Br_{2}(g) \\rightleftharpoons 2NOBr(g)$ at equilibrium, [NO] = 0.10 M, $[Br_{2}]$ = 0.050 M and [NOBr] = 0.20 M. What is $K_{c}$?', options: ['8.0', '40', '80', '0.0125'], correctAnswer: 2, explanation: '$K_{c} = [NOBr]^{2}/([NO]^{2}[Br_{2}])$ = 0.040/(0.010 × 0.050) = 0.040/0.00050 = 80. Leaving out both squares gives 40, squaring only [NOBr] gives 8.0, and inverting the expression gives 0.0125.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'B', part: 4 },
  { question: 'For $H_{2}(g) + Cl_{2}(g) \\rightleftharpoons 2HCl(g)$, $K_{c} = 1.6 \\times 10^{5}$ at a certain temperature. What is $K_{c}$ for $4HCl(g) \\rightleftharpoons 2H_{2}(g) + 2Cl_{2}(g)$?', options: ['$6.3 \\times 10^{-6}$', '$1.3 \\times 10^{-5}$', '$2.6 \\times 10^{10}$', '$3.9 \\times 10^{-11}$'], correctAnswer: 3, explanation: 'The target is the original reaction reversed (K = 1/(1.6 × 10⁵) = 6.25 × 10⁻⁶) and doubled, so K = $(6.25 \\times 10^{-6})^{2}$ = $3.9 \\times 10^{-11}$. Multiplying by 2 instead of squaring gives $1.3 \\times 10^{-5}$, squaring without reversing gives $2.6 \\times 10^{10}$, and reversing without squaring gives $6.3 \\times 10^{-6}$.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 5 },
  { question: 'Given (1) 2A ⇌ B, $K_{1}$ = 16, and (2) B + C ⇌ D, $K_{2}$ = 0.50, at the same temperature, what is K for A + ½C ⇌ ½D?', options: ['16.5', '8.0', '4.0', '2.8'], correctAnswer: 3, explanation: 'Adding (1) and (2) gives 2A + C ⇌ D with K = 16 × 0.50 = 8.0; halving every coefficient takes the square root, so K = $\\sqrt{8.0}$ = 2.8. Stopping at 8.0 skips the halving, dividing by 2 instead of taking a root gives 4.0, and adding the constants gives 16.5.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'B', part: 5 },
  { question: 'For $2SO_{2}(g) + O_{2}(g) \\rightleftharpoons 2SO_{3}(g)$, $K_{c}$ = 280 at a certain temperature. A mixture at that temperature has $[SO_{2}]$ = 0.20 M, $[O_{2}]$ = 0.10 M and $[SO_{3}]$ = 0.80 M. Which describes the mixture?', options: ['Q = 40, so the net reaction proceeds forward', 'Q = 160, so the net reaction proceeds in reverse', 'Q = 160, so the net reaction proceeds in the forward direction', 'Q = 16, so the net reaction proceeds forward'], correctAnswer: 2, explanation: 'Q = (0.80)²/[(0.20)²(0.10)] = 0.64/0.0040 = 160, which is less than K = 280, so the mixture has too little product and shifts forward. Q < K never means reverse; leaving out the squares gives Q = 40, and leaving $[O_{2}]$ out of the denominator gives Q = 16.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 6 },
  { question: 'For $CaCO_{3}(s) \\rightleftharpoons CaO(s) + CO_{2}(g)$, $K_{p}$ = 0.22 at 1000 K. A sealed flask at 1000 K contains $CaCO_{3}$, CaO and $CO_{2}$ at 0.35 atm. What happens?', options: ['Nothing changes, because the solids keep Q equal to K', 'More $CaCO_{3}$ decomposes until the $CO_{2}$ pressure rises', '$CO_{2}$ is used up until its pressure is 0.22 atm', '$K_{p}$ rises to 0.35 so that it matches the pressure'], correctAnswer: 2, explanation: 'With the solids left out, Q = $P_{CO_{2}}$ = 0.35, which is greater than $K_{p}$ = 0.22, so the reaction runs in reverse: $CO_{2}$ combines with CaO to form $CaCO_{3}$ until the pressure drops to 0.22 atm. Decomposition would raise Q further, the solids do not hold Q at K, and K changes only with temperature.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'B', part: 6 },
  { question: 'For A(g) ⇌ 2B(g), $K_{c}$ = 0.50 at a certain temperature. A flask at that temperature contains 0.50 M A and 0.50 M B. What happens?', options: ['A net shift right, because Q is less than K', 'No net change, because Q equals K', 'A net shift left, because Q is greater than K', 'A net shift right, because [A] is larger than K'], correctAnswer: 1, explanation: 'Q = $[B]^{2}$/[A] = 0.25/0.50 = 0.50, which equals K, so the mixture is already at equilibrium and shows no net change. Forgetting to square [B] gives Q = 1.0 > K and a false leftward shift, and comparing a single concentration with K is not a valid test.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'A', part: 7 },
  { question: 'For the endothermic reaction $N_{2}O_{4}(g) \\rightleftharpoons 2NO_{2}(g)$, $K_{p}$ = 0.15 at 298 K. Which change would make the value of $K_{p}$ larger?', options: ['Adding more $N_{2}O_{4}$ at constant temperature', 'Raising the temperature of the system', 'Compressing the container at constant temperature', 'Adding a catalyst at constant temperature'], correctAnswer: 1, explanation: 'Only temperature changes K; for an endothermic reaction heat acts as a reactant, so heating shifts the equilibrium toward $NO_{2}$ and increases $K_{p}$. Adding reactant or compressing shifts the position of equilibrium without changing K, and a catalyst changes neither.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'equilibrium-constants-expressions', formSet: 'both', part: 7 },
  // ── reaction-quotient-le-chatelier ──
  { question: 'For $C(s) + H_{2}O(g) \\rightleftharpoons CO(g) + H_{2}(g)$, a reaction mixture has $P_{H_{2}O}$ = 0.50 atm, $P_{CO}$ = 0.20 atm and $P_{H_{2}}$ = 0.30 atm. What is $Q_{p}$?', options: ['8.3', '0.12', '1.0', '0.060'], correctAnswer: 1, explanation: 'Solid carbon is left out, so $Q_{p} = (P_{CO})(P_{H_{2}})/P_{H_{2}O}$ = (0.20)(0.30)/0.50 = 0.12. Inverting the ratio gives 8.3, adding the product pressures gives 0.50/0.50 = 1.0, and leaving out the denominator gives 0.060.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 1 },
  { question: 'For $Fe^{3+}(aq) + SCN^{-}(aq) \\rightleftharpoons FeSCN^{2+}(aq)$, the product is deep red. Solid KSCN is dissolved in the equilibrium mixture. How do the color and $[Fe^{3+}]$ change as a new equilibrium forms?', options: ['The red fades and $[Fe^{3+}]$ increases', 'The red deepens and $[Fe^{3+}]$ falls', 'The red deepens and $[Fe^{3+}]$ increases', 'Neither changes, because K is constant'], correctAnswer: 1, explanation: 'Adding $SCN^{-}$ (a reactant) lowers Q below K, so the reaction shifts right: more red $FeSCN^{2+}$ forms and some $Fe^{3+}$ is used up. The red would fade only if the shift were to the left, the forward shift consumes rather than produces $Fe^{3+}$, and a constant K does not prevent a shift in position.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'B', part: 3 },
  { question: 'For $2NO_{2}(g) \\rightleftharpoons N_{2}O_{4}(g)$, ΔH < 0, the volume of the container is doubled at constant temperature. What happens?', options: ['It shifts toward $NO_{2}$, and K decreases', 'It shifts toward $N_{2}O_{4}$, and K is unchanged', 'It shifts toward the $NO_{2}$ side, and K is unchanged', 'No shift occurs, and K is unchanged'], correctAnswer: 2, explanation: 'A larger volume lowers every partial pressure, and the system shifts toward the side with more moles of gas (2 mol $NO_{2}$ versus 1 mol $N_{2}O_{4}$). K changes only with temperature, which is constant here; a shift toward $N_{2}O_{4}$ would follow a decrease in volume.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 4 },
  { question: 'At equilibrium, the forward and reverse rates of a reaction are each $2.0 \\times 10^{-3}$ M/s. A catalyst is added, and the forward rate immediately becomes $6.0 \\times 10^{-3}$ M/s. What is the reverse rate immediately after the catalyst is added?', options: ['$2.0 \\times 10^{-3}$ M/s', '$6.0 \\times 10^{-3}$ M/s', '$4.0 \\times 10^{-3}$ M/s', '$1.2 \\times 10^{-2}$ M/s'], correctAnswer: 1, explanation: 'A catalyst lowers the barrier for both directions and speeds them by the same factor (here 3), so the reverse rate also becomes $6.0 \\times 10^{-3}$ M/s and the system stays at equilibrium with no shift. An unchanged reverse rate would mean the catalyst shifted the equilibrium, and the other values do not keep the two rates equal.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'B', part: 5 },
  { question: 'For $H_{2}(g) + I_{2}(g) \\rightleftharpoons 2HI(g)$, $K_{c}$ = 54 at 425 °C. A mixture at 425 °C has $[H_{2}]$ = $[I_{2}]$ = 0.050 M and [HI] = 0.50 M. What happens to [HI] as the system approaches equilibrium?', options: ['[HI] increases, because Q = 100 is greater than K', '[HI] decreases, because Q = 100 exceeds K', '[HI] increases, because Q = 10 is less than K', '[HI] stays the same, because Q is equal to K'], correctAnswer: 1, explanation: 'Q = (0.50)²/[(0.050)(0.050)] = 0.25/0.0025 = 100, which exceeds K = 54, so the reaction shifts left and some HI is converted to $H_{2}$ and $I_{2}$. Q > K never drives the forward reaction, and Q = 10 comes from forgetting to square [HI] and dividing by only one reactant.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 6 },
  { question: 'For $CO(g) + 3H_{2}(g) \\rightleftharpoons CH_{4}(g) + H_{2}O(g)$, ΔH = −206 kJ. Which pair of changes would both shift the equilibrium toward $CH_{4}$?', options: ['Lowering the temperature and decreasing the volume', 'Raising the temperature and decreasing the volume', 'Cooling the system and increasing the volume', 'Raising the temperature and adding a catalyst'], correctAnswer: 0, explanation: 'The forward reaction is exothermic, so cooling shifts it right (and raises K), and it goes from 4 mol of gas to 2 mol, so decreasing the volume also shifts it right. Raising the temperature shifts it left, increasing the volume favors the side with more gas, and a catalyst does not shift an equilibrium.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'both', part: 6 },
  { question: 'For $PCl_{5}(g) \\rightleftharpoons PCl_{3}(g) + Cl_{2}(g)$, ΔH = +87 kJ and $K_{c}$ = 0.040 at 250 °C. A mixture at 250 °C has $[PCl_{5}]$ = 0.20 M and $[PCl_{3}]$ = $[Cl_{2}]$ = 0.10 M. Which way does it shift at 250 °C, and how does K respond if the system is then heated?', options: ['It shifts right; K increases on heating', 'It shifts left; K increases on heating', 'It shifts left; K decreases on heating', 'It shifts right; K decreases on heating'], correctAnswer: 1, explanation: 'Q = (0.10)(0.10)/0.20 = 0.050, which is greater than K = 0.040, so the mixture shifts left. The forward reaction is endothermic, so heat acts as a reactant and K increases with temperature.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'B', part: 7 },
  { question: 'More $N_{2}$ is injected into an equilibrium mixture of $N_{2}(g) + 3H_{2}(g) \\rightleftharpoons 2NH_{3}(g)$ at constant temperature and volume. Compared with the original equilibrium, which describes the new equilibrium?', options: ['All the concentrations return to their original values', '$[H_{2}]$ is higher, $[NH_{3}]$ is lower, and K is unchanged', '$[H_{2}]$ is lower, $[NH_{3}]$ is higher, and K has increased', '$[H_{2}]$ is lower, $[NH_{3}]$ is higher, and K stays the same'], correctAnswer: 3, explanation: 'Adding a reactant lowers Q below K, so the reaction shifts right, using up some $H_{2}$ (along with part of the added $N_{2}$) and forming more $NH_{3}$. K depends only on temperature, so it is unchanged, and the shift only partly offsets the change, so the concentrations do not return to their original values.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'reaction-quotient-le-chatelier', formSet: 'A', part: 7 },
  // ── le-chatelier-equilibrium-shifts ──
  { question: 'For $2NO(g) + O_{2}(g) \\rightleftharpoons 2NO_{2}(g)$, $K_{c} = 2.0 \\times 10^{2}$ at a certain temperature. A mixture has [NO] = 0.10 M, $[O_{2}]$ = 0.10 M and $[NO_{2}]$ = 0.050 M. Which describes the mixture?', options: ['Q = 2.5, so it shifts toward $NO_{2}$', 'Q = 2.5, so it shifts toward NO and $O_{2}$', 'Q = 5.0, so it shifts toward NO and $O_{2}$', 'Q = 0.40, so it shifts toward NO and $O_{2}$'], correctAnswer: 0, explanation: 'Q = $[NO_{2}]^{2}/([NO]^{2}[O_{2}])$ = 0.0025/(0.010 × 0.10) = 2.5, far below K = 200, so the mixture shifts forward toward $NO_{2}$. Q < K never means a reverse shift; 5.0 comes from leaving out the squares and 0.40 from inverting the expression.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'B', part: 1 },
  { question: 'A sealed flask initially contains only $NH_{3}(g)$. For $N_{2}(g) + 3H_{2}(g) \\rightleftharpoons 2NH_{3}(g)$, which statement describes Q and the initial net reaction?', options: ['Q is infinitely large, so $NH_{3}$ decomposes', 'Q is zero, so more $NH_{3}$ forms at first', 'Q equals K, so no net reaction occurs', 'Q equals 1, so the direction depends on K'], correctAnswer: 0, explanation: 'With no $N_{2}$ or $H_{2}$ present, the denominator of Q is zero, so Q is effectively infinite and greater than K; the net reaction runs in reverse, decomposing some $NH_{3}$. Q = 0 describes a flask of pure reactants, and a flask of pure product cannot already be at equilibrium.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'A', part: 1 },
  { question: 'A reaction has K = $3.5 \\times 10^{-4}$. A reaction mixture has Q = $1.0 \\times 10^{-3}$. What happens?', options: ['A net reverse reaction, because Q exceeds K', 'A net forward reaction, because Q is less than 1', 'No net reaction, because both values are very small', 'A net forward reaction, because K is less than 1'], correctAnswer: 0, explanation: '$1.0 \\times 10^{-3}$ is larger than $3.5 \\times 10^{-4}$, so Q > K and the mixture has too much product; the net reaction runs in reverse until Q = K. Direction depends on comparing Q with K, not on comparing either value with 1, and two small numbers are not automatically equal.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'B', part: 2 },
  { question: 'For A(aq) ⇌ B(aq) + C(aq), K = 0.20. A solution has [A] = 0.10 M, [B] = 0.10 M and [C] = 0.10 M. As it approaches equilibrium, what happens to Q and to [A]?', options: ['Q decreases and [A] increases', 'Q increases toward K and [A] decreases', 'Q increases and [A] increases', 'Q stays the same and [A] decreases'], correctAnswer: 1, explanation: 'Q = (0.10)(0.10)/0.10 = 0.10, less than K = 0.20, so the forward reaction runs: A is consumed and B and C form, which raises Q until it equals K. Q falls only during a reverse shift, the forward reaction cannot increase [A], and Q must change for the system to reach equilibrium.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'A', part: 2 },
  { question: 'In the equilibrium $2CrO_{4}^{2-}(aq) + 2H^{+}(aq) \\rightleftharpoons Cr_{2}O_{7}^{2-}(aq) + H_{2}O(l)$, chromate is yellow and dichromate is orange. Some NaOH solution is added. Which statement describes the change?', options: ['Orange dichromate increases as $OH^{-}$ is added', 'Yellow chromate increases as $H^{+}$ is removed', 'Orange dichromate increases as $H^{+}$ is removed', 'Yellow chromate decreases as $Na^{+}$ is added'], correctAnswer: 1, explanation: 'Hydroxide reacts with $H^{+}$ to form water, lowering $[H^{+}]$, a reactant; the equilibrium shifts left, converting orange dichromate into yellow chromate. Removing a reactant never shifts the reaction toward products, and $Na^{+}$ is only a spectator ion; the change is caused by the $OH^{-}$ that comes with it.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'both', part: 3 },
  { question: 'For A(g) + B(g) ⇌ C(g), K = 10 at a certain temperature. An equilibrium mixture has [A] = 0.20 M, [B] = 0.50 M and [C] = 1.0 M. Then [B] is suddenly raised to 1.0 M. What is Q immediately afterward, and which way does the system shift?', options: ['Q = 5.0, so the system shifts left', 'Q = 20, so the system shifts left', 'Q = 5.0, so the system shifts right', 'Q = 10, so the system stays put'], correctAnswer: 2, explanation: 'Q = 1.0/[(0.20)(1.0)] = 5.0, which is now less than K = 10 (the original mixture gave 1.0/(0.20 × 0.50) = 10), so the system shifts right, consuming A and B. Inverting the effect of the added B gives 20, Q < K never means a shift left, and the original Q no longer applies once [B] changes.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'B', part: 6 },
  { question: 'For $PCl_{5}(g) \\rightleftharpoons PCl_{3}(g) + Cl_{2}(g)$ at equilibrium, $[Cl_{2}]$ = 0.40 M. Some $Cl_{2}$ is removed so that $[Cl_{2}]$ momentarily drops to 0.10 M at constant temperature. What is $[Cl_{2}]$ at the new equilibrium?', options: ['Less than 0.10 M', 'Exactly 0.40 M again', 'Exactly 0.10 M again', 'Between 0.10 M and 0.40 M'], correctAnswer: 3, explanation: 'Removing a product makes Q < K, so the reaction shifts right and replaces some of the $Cl_{2}$, but the shift only partly offsets the change: $[Cl_{2}]$ rises from 0.10 M without returning to 0.40 M. A forward shift cannot lower $[Cl_{2}]$ further.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'A', part: 6 },
  { question: 'For $N_{2}O_{4}(g) \\rightleftharpoons 2NO_{2}(g)$, ΔH = +57 kJ, $N_{2}O_{4}$ is colorless and $NO_{2}$ is brown. A sealed tube of the equilibrium mixture is placed in ice water. What is observed, and how does K change?', options: ['The color fades, and K decreases', 'The color darkens, and K increases', 'The color lightens, and K is unchanged', 'The color darkens, and K is unchanged'], correctAnswer: 0, explanation: 'The forward reaction is endothermic, so heat acts as a reactant; cooling removes heat, shifting the equilibrium left toward colorless $N_{2}O_{4}$ and lowering K. Temperature is the one stress that changes K, so an unchanged K is wrong, and darkening would require a shift toward $NO_{2}$.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'le-chatelier-equilibrium-shifts', formSet: 'B', part: 7 },
  // ── ice-tables-calculations ──
  { question: 'For $2NOBr(g) \\rightleftharpoons 2NO(g) + Br_{2}(g)$, a flask initially contains 0.80 M NOBr and no products. At equilibrium, $[Br_{2}]$ = 0.10 M. What is $K_{c}$?', options: ['90', '0.0020', '0.033', '0.011'], correctAnswer: 3, explanation: 'With x = $[Br_{2}]$ = 0.10 M, [NO] = 2x = 0.20 M and [NOBr] = 0.80 − 2x = 0.60 M, so $K_{c}$ = (0.20)²(0.10)/(0.60)² = 0.0040/0.36 = 0.011. Ignoring the coefficients of 2 (using 0.10 M NO and 0.70 M NOBr) gives 0.0020, leaving out the squares gives 0.033, and inverting the expression gives 90.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 2 },
  { question: 'For $CO(g) + H_{2}O(g) \\rightleftharpoons CO_{2}(g) + H_{2}(g)$, $K_{c}$ = 4.0. A flask initially contains 0.30 M CO and 0.30 M $H_{2}O$ and no products. What is $[CO_{2}]$ at equilibrium?', options: ['0.10 M', '0.24 M', '0.20 M', '0.15 M'], correctAnswer: 2, explanation: 'The expression is a perfect square, $4.0 = x^{2}/(0.30 - x)^{2}$, so 2.0 = x/(0.30 − x), giving 0.60 − 2x = x and x = 0.20 M. Forgetting to take the square root of K (4.0 = x/(0.30 − x)) gives 0.24 M, 0.10 M is the CO left over, and 0.15 M assumes half the CO reacts.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'B', part: 3 },
  { question: 'For A(g) ⇌ B(g) + C(g), $K_{c} = 2.0 \\times 10^{-7}$. A flask initially contains 0.20 M A and no products. Using the small-x approximation, what is [B] at equilibrium?', options: ['$4.0 \\times 10^{-8}$ M', '$2.0 \\times 10^{-4}$ M', '$1.0 \\times 10^{-6}$ M', '$4.5 \\times 10^{-4}$ M'], correctAnswer: 1, explanation: 'With 0.20 − x ≈ 0.20, $x^{2}$ = (2.0 × 10⁻⁷)(0.20) = 4.0 × 10⁻⁸, so x = [B] = $2.0 \\times 10^{-4}$ M, only 0.1% of 0.20 M. Stopping before the square root gives $4.0 \\times 10^{-8}$, dividing K by 0.20 gives $1.0 \\times 10^{-6}$, and taking the square root of K alone gives $4.5 \\times 10^{-4}$.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 4 },
  { question: 'For A(g) ⇌ B(g) + C(g), $K_{c}$ = 0.10. A flask initially contains 0.60 M A and no products; the small-x approximation fails the 5% test here, so the full equation $x^{2} + 0.10x - 0.060 = 0$ must be solved. What is [B] at equilibrium?', options: ['0.24 M', '0.20 M', '0.40 M', '0.30 M'], correctAnswer: 1, explanation: 'The quadratic formula gives x = [−0.10 ± √(0.010 + 0.24)]/2 = (−0.10 ± 0.50)/2, so x = 0.20 or −0.30; only the positive root is physical, and [B] = 0.20 M (check: 0.040/0.40 = 0.10). The small-x shortcut √0.060 gives 0.24 M, 0.40 M is the remaining [A], and 0.30 M is the size of the rejected negative root.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'B', part: 5 },
  { question: 'For 2A(g) ⇌ B(g), $[A]_{0}$ = 0.30 M, no B is present initially, and the change in [A] is −2x. Solving the equilibrium expression gives two roots, x = 0.12 and x = −0.45. Which choice and result are correct?', options: ['Use x = 0.45, giving [A] = −0.60 M', 'Use x = 0.12, giving [A] = 0.180 M', 'Use x = −0.45, giving [A] = 1.20 M', 'Use x = 0.12, giving [A] = 0.06 M'], correctAnswer: 3, explanation: 'Only x = 0.12 gives positive concentrations, and because A changes by −2x, [A] = 0.30 − 2(0.12) = 0.06 M. Subtracting x instead of 2x gives 0.180 M, the negative root would make [B] negative, and the magnitude 0.45 makes [A] negative.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 5 },
  { question: 'For $H_{2}(g) + I_{2}(g) \\rightleftharpoons 2HI(g)$, $K_{c}$ = 49. A flask initially contains 0.10 M $H_{2}$, 0.10 M $I_{2}$ and 1.0 M HI. Which direction and change row are correct for the ICE table?', options: ['Shift left: $H_{2}$ +x, $I_{2}$ +x, HI −x', 'Shift right: $H_{2}$ −x, $I_{2}$ −x, HI +2x', 'Shift left: $H_{2}$ +x, $I_{2}$ +x, HI −2x', 'Shift right: $H_{2}$ −2x, $I_{2}$ −2x, HI +x'], correctAnswer: 2, explanation: 'Q = (1.0)²/[(0.10)(0.10)] = 100, which is greater than K = 49, so the reaction shifts left: HI is consumed and $H_{2}$ and $I_{2}$ form, with the 2:1:1 coefficients giving −2x for HI and +x for each reactant. Assuming a rightward shift ignores Q, and changing HI by only −x (or the reactants by 2x) breaks the stoichiometry.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'B', part: 6 },
  { question: 'For A(g) ⇌ 2B(g), 0.50 mol of A is placed in an empty 2.0 L flask. At equilibrium, [B] = 0.10 M. What is $K_{c}$?', options: ['0.067', '0.022', '0.050', '0.50'], correctAnswer: 2, explanation: '$[A]_{0}$ = 0.50 mol ÷ 2.0 L = 0.25 M; [B] = 2x = 0.10 M gives x = 0.050, so [A] = 0.20 M and $K_{c}$ = (0.10)²/0.20 = 0.050. Using 0.50 (moles, not molarity) for A gives 0.022, setting x equal to [B] gives 0.067, and leaving out the square gives 0.50.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'both', part: 6 },
  { question: 'Using the small-x approximation, a student finds x = $4.0 \\times 10^{-3}$ M for a reaction with an initial reactant concentration of 0.050 M. What does the 5% test show?', options: ['x is 0.80% of 0.050 M, so the approximation is acceptable', 'x is 8.0% of 0.050 M, so the approximation is acceptable', 'x is 8.0% of 0.050 M, so the quadratic is needed', 'x is 80% of 0.050 M, so the full quadratic is needed'], correctAnswer: 2, explanation: '($4.0 \\times 10^{-3}$ ÷ 0.050) × 100% = 8.0%, which exceeds 5%, so subtracting x cannot be ignored and the full equation should be solved. Accepting 8.0% misapplies the threshold, and 0.80% and 80% come from misplacing the decimal point.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'A', part: 7 },
  { question: 'For A(g) ⇌ 2B(g), $K_{c}$ = 0.020 and $[A]_{0}$ = 0.50 M with no B present. A student uses the small-x approximation. What [B] results, and does the 5% test pass?', options: ['[B] = 0.10 M, and the 5% test fails', '[B] = 0.10 M, and the 5% test passes', '[B] = 0.050 M, and the 5% test fails', '[B] = 0.200 M, and the 5% test fails'], correctAnswer: 0, explanation: 'With 0.50 − x ≈ 0.50, $(2x)^{2}$/0.50 = 0.020 gives $x^{2}$ = 0.0025 and x = 0.050, so [B] = 2x = 0.10 M; but x is 10% of 0.50 M, so the test fails and the quadratic is needed. Reporting x itself as [B] gives 0.050 M, and dropping the 4 from $(2x)^{2}$ gives x = 0.10 and [B] = 0.200 M.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'ice-tables-calculations', formSet: 'B', part: 7 },
  // ── solubility-ksp ──
  { question: 'What is the $K_{sp}$ expression for aluminum hydroxide, $Al(OH)_{3}(s) \\rightleftharpoons Al^{3+}(aq) + 3OH^{-}(aq)$?', options: ['$[Al^{3+}]^{3}[OH^{-}]$', '$3[Al^{3+}][OH^{-}]$', '$[Al^{3+}][OH^{-}]^{3}$', '$[Al^{3+}][OH^{-}]^{3}/[Al(OH)_{3}]$'], correctAnswer: 2, explanation: 'The coefficient 3 becomes the exponent on $[OH^{-}]$, and the solid is left out because its activity is 1: $K_{sp} = [Al^{3+}][OH^{-}]^{3}$. Using 3 as a multiplier, putting the exponent on the wrong ion, or dividing by the solid are the common errors.', difficulty: 'easy', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 1 },
  { question: 'What is the molar solubility of $Ag_{2}CrO_{4}$ ($K_{sp} = 1.1 \\times 10^{-12}$) in 0.010 M $K_{2}CrO_{4}$?', options: ['$1.1 \\times 10^{-10}$ M', '$1.0 \\times 10^{-5}$ M', '$5.2 \\times 10^{-6}$ M', '$6.5 \\times 10^{-5}$ M'], correctAnswer: 2, explanation: 'Chromate is the common ion, so $K_{sp} = (2s)^{2}(0.010 + s) \\approx 4s^{2}(0.010)$; then $s^{2}$ = $2.75 \\times 10^{-11}$ and s = $5.2 \\times 10^{-6}$ M. Dropping the 4 from $(2s)^{2}$ gives $1.0 \\times 10^{-5}$ (which is $[Ag^{+}]$, not s), stopping before the square root gives $1.1 \\times 10^{-10}$, and $6.5 \\times 10^{-5}$ M is the solubility in pure water.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'B', part: 3 },
  { question: '20.0 mL of 0.0030 M $Pb(NO_{3})_{2}$ is mixed with 30.0 mL of 0.0050 M KI. $K_{sp}$ of $PbI_{2}$ = $9.8 \\times 10^{-9}$. What is $Q_{sp}$ right after mixing, and does $PbI_{2}$ precipitate?', options: ['$Q_{sp}$ = $1.1 \\times 10^{-8}$; a precipitate forms', '$Q_{sp}$ = $1.1 \\times 10^{-8}$; no precipitate forms', '$Q_{sp}$ = $3.6 \\times 10^{-6}$; a precipitate forms', '$Q_{sp}$ = $7.5 \\times 10^{-8}$; a precipitate forms'], correctAnswer: 0, explanation: 'After mixing (50.0 mL total), $[Pb^{2+}]$ = 0.0030(20.0/50.0) = 0.0012 M and $[I^{-}]$ = 0.0050(30.0/50.0) = 0.0030 M, so $Q_{sp}$ = (0.0012)(0.0030)² = $1.1 \\times 10^{-8}$, slightly above $K_{sp}$, and a precipitate forms. Ignoring dilution gives $7.5 \\times 10^{-8}$, forgetting to square $[I^{-}]$ gives $3.6 \\times 10^{-6}$, and $Q_{sp} > K_{sp}$ always means precipitation.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 4 },
  { question: 'A solution contains 0.010 M $Ba^{2+}$ and 0.010 M $Sr^{2+}$. $Na_{2}CO_{3}$ is added slowly ($K_{sp}$: $BaCO_{3}$ = $2.6 \\times 10^{-9}$, $SrCO_{3}$ = $5.6 \\times 10^{-10}$). Which carbonate precipitates first, and at what $[CO_{3}^{2-}]$ does the second begin to precipitate?', options: ['$BaCO_{3}$ first; $SrCO_{3}$ begins at $2.6 \\times 10^{-7}$ M', '$BaCO_{3}$ first; $SrCO_{3}$ begins at $5.6 \\times 10^{-8}$ M', '$SrCO_{3}$ first; $BaCO_{3}$ begins at $5.6 \\times 10^{-8}$ M', '$SrCO_{3}$ first; $BaCO_{3}$ begins at $2.6 \\times 10^{-7}$ M'], correctAnswer: 3, explanation: 'Each salt starts to precipitate when $[CO_{3}^{2-}]$ = $K_{sp}$/0.010: $5.6 \\times 10^{-8}$ M for $SrCO_{3}$ and $2.6 \\times 10^{-7}$ M for $BaCO_{3}$, so $SrCO_{3}$ (smaller $K_{sp}$, same formula type and concentration) comes out first and $BaCO_{3}$ starts at $2.6 \\times 10^{-7}$ M. $5.6 \\times 10^{-8}$ M is where the first salt begins, and $BaCO_{3}$ cannot come out first because its larger $K_{sp}$ needs more carbonate.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'B', part: 5 },
  { question: 'The solubility of $CaF_{2}$ (molar mass 78.1 g/mol) in water is 0.016 g/L. What is its $K_{sp}$?', options: ['$4.2 \\times 10^{-8}$', '$3.4 \\times 10^{-11}$', '$8.6 \\times 10^{-12}$', '$1.6 \\times 10^{-5}$'], correctAnswer: 1, explanation: 's = 0.016 g/L ÷ 78.1 g/mol = $2.05 \\times 10^{-4}$ M, $[F^{-}]$ = 2s, so $K_{sp}$ = s(2s)² = $4s^{3}$ = $3.4 \\times 10^{-11}$. Treating $CaF_{2}$ as 1:1 ($s^{2}$) gives $4.2 \\times 10^{-8}$, forgetting the 4 gives $8.6 \\times 10^{-12}$, and using grams per liter in place of moles per liter gives $1.6 \\times 10^{-5}$.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 6 },
  { question: 'A solution contains 0.050 M $Mg^{2+}$. $K_{sp}$ of $Mg(OH)_{2}$ = $5.6 \\times 10^{-12}$. What is the minimum $[OH^{-}]$ at which $Mg(OH)_{2}$ begins to precipitate?', options: ['$1.1 \\times 10^{-4}$ M', '$1.1 \\times 10^{-10}$ M', '$5.3 \\times 10^{-6}$ M', '$1.1 \\times 10^{-5}$ M'], correctAnswer: 3, explanation: 'Precipitation begins when $Q_{sp}$ = $K_{sp}$: (0.050)$[OH^{-}]^{2}$ = $5.6 \\times 10^{-12}$, so $[OH^{-}]^{2}$ = $1.12 \\times 10^{-10}$ and $[OH^{-}]$ = $1.1 \\times 10^{-5}$ M. Stopping before the square root gives $1.1 \\times 10^{-10}$, inserting an extra factor of 4 gives $5.3 \\times 10^{-6}$, and $1.1 \\times 10^{-4}$ M is the molar solubility of $Mg(OH)_{2}$ in pure water.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'B', part: 6 },
  { question: 'Saturated solutions of four salts are each treated with a strong acid. Which salt\'s solubility increases noticeably?', options: ['$CaCO_{3}$', 'AgCl', 'AgBr', 'AgI'], correctAnswer: 0, explanation: 'Carbonate is a base: $H^{+}$ converts $CO_{3}^{2-}$ to $HCO_{3}^{-}$ (and $H_{2}CO_{3}$), removing it from solution, so the dissolution equilibrium shifts right and more $CaCO_{3}$ dissolves. Chloride, bromide and iodide are conjugate bases of strong acids, do not react with $H^{+}$, and so these silver salts are essentially unaffected by acid.', difficulty: 'medium', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'both', part: 7 },
  { question: 'Salt MX has $K_{sp} = 1.0 \\times 10^{-10}$ and salt $MX_{2}$ has $K_{sp} = 4.0 \\times 10^{-12}$. Which salt has the greater molar solubility in pure water, and by about what factor?', options: ['$MX_{2}$, about 25 times more soluble', 'MX, about 25 times more soluble', 'MX, about 10 times more soluble', '$MX_{2}$, roughly 10 times more soluble'], correctAnswer: 3, explanation: 'For MX, s = $\\sqrt{1.0 \\times 10^{-10}}$ = $1.0 \\times 10^{-5}$ M; for $MX_{2}$, $4s^{3}$ = $4.0 \\times 10^{-12}$ gives s = $1.0 \\times 10^{-4}$ M, ten times larger despite the smaller $K_{sp}$. Comparing the $K_{sp}$ values directly (a factor of 25) is valid only for salts of the same formula type.', difficulty: 'hard', domain: 'equilibrium', topicSlug: 'solubility-ksp', formSet: 'A', part: 7 },
  // ── acid-base-theories-ph ──
  { question: 'A solution at 25 °C has $[OH^{-}] = 2.5 \\times 10^{-4}$ M. What is $[H_{3}O^{+}]$?', options: ['$1.0 \\times 10^{-7}$ M', '$2.5 \\times 10^{-18}$ M', '$4.0 \\times 10^{-11}$ M', '$4.0 \\times 10^{3}$ M'], correctAnswer: 2, explanation: '$K_{w} = [H_{3}O^{+}][OH^{-}] = 1.0 \\times 10^{-14}$, so $[H_{3}O^{+}]$ = $(1.0 \\times 10^{-14})/(2.5 \\times 10^{-4})$ = $4.0 \\times 10^{-11}$ M. Multiplying instead of dividing gives $2.5 \\times 10^{-18}$, $1.0 \\times 10^{-7}$ M applies only to neutral water, and $4.0 \\times 10^{3}$ is simply 1 divided by $[OH^{-}]$.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'A', part: 1 },
  { question: 'Which 0.10 M aqueous solution contains essentially no un-ionized acid molecules?', options: ['HF', 'HBr', '$CH_{3}COOH$', 'HClO'], correctAnswer: 1, explanation: 'HBr is one of the six strong acids, so it ionizes completely and essentially no HBr molecules remain. HF, acetic acid and hypochlorous acid are weak acids that ionize only partly, so most of their molecules stay un-ionized.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'B', part: 1 },
  { question: 'Chlorous acid, $HClO_{2}$, is a stronger acid than hypochlorous acid, HClO. Which explanation is best?', options: ['The extra O pulls electron density from the O–H bond and helps spread the anion\'s charge', 'The extra O supplies a second acidic proton that ionizes along with the first one', 'The extra O strengthens the O–H bond so that it holds the proton more tightly', 'The extra O makes the central chlorine atom less electronegative than before'], correctAnswer: 0, explanation: 'The additional electronegative O atom withdraws electron density from the O–H bond (inductive effect) and lets the conjugate base spread its negative charge over more atoms, so $ClO_{2}^{-}$ is more stable and the acid is stronger. Both acids have one acidic H, a stronger O–H bond would make an acid weaker, and the O atom does not lower the electronegativity of Cl.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'A', part: 3 },
  { question: 'HOCl, HOBr and HOI are all weak acids. Which of their conjugate bases is the strongest base?', options: ['$OCl^{-}$', '$OBr^{-}$', '$OI^{-}$', 'All three are equally basic'], correctAnswer: 2, explanation: 'With one O atom each, acid strength follows the electronegativity of the central atom (HOCl > HOBr > HOI), and the weakest acid has the strongest conjugate base, so $OI^{-}$ is the strongest base. $OCl^{-}$ is the weakest of the three bases because HOCl is the strongest acid, and differing acid strengths rule out equal basicity.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'B', part: 3 },
  { question: '30.0 mL of 0.20 M NaOH is mixed with 20.0 mL of 0.10 M $H_{2}SO_{4}$. Both protons of $H_{2}SO_{4}$ react with the base. What is the pH of the mixture at 25 °C?', options: ['1.40', '12.90', '12.82', '12.60'], correctAnswer: 3, explanation: 'Moles $OH^{-}$ = 0.0300 × 0.20 = 0.0060; moles $H^{+}$ = 0.0200 × 0.10 × 2 = 0.0040; excess $OH^{-}$ = 0.0020 mol in 0.0500 L = 0.040 M, so pOH = 1.40 and pH = 12.60. Counting only one proton per $H_{2}SO_{4}$ gives 12.90, dividing by the 30.0 mL of base instead of the total volume gives 12.82, and 1.40 is the pOH.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'A', part: 6 },
  { question: 'At 40 °C, $K_{w} = 2.9 \\times 10^{-14}$. A solution at 40 °C has a pH of 6.90. How should it be classified?', options: ['Acidic, because its pH is below 7', 'Basic, because its pH is above the neutral pH of 6.77', 'Neutral, because pure water at 40 °C has pH 6.90', 'Acidic, because its pH is below 6.77'], correctAnswer: 1, explanation: 'In neutral water at 40 °C, $[H_{3}O^{+}]$ = $\\sqrt{2.9 \\times 10^{-14}}$ = $1.7 \\times 10^{-7}$ M, so the neutral pH is 6.77. A pH of 6.90 means $[H_{3}O^{+}]$ is below that value and $[OH^{-}]$ exceeds $[H_{3}O^{+}]$, so the solution is slightly basic; the pH 7 benchmark holds only at 25 °C.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'B', part: 6 },
  { question: '10.0 mL of 0.050 M $Ba(OH)_{2}$ is diluted with water to a total volume of 250.0 mL. What is the pH of the diluted solution at 25 °C?', options: ['13.00', '11.30', '11.60', '2.40'], correctAnswer: 2, explanation: 'After dilution, $[Ba(OH)_{2}]$ = 0.050(10.0/250.0) = 0.0020 M and $[OH^{-}]$ = 2(0.0020) = 0.0040 M, so pOH = 2.40 and pH = 11.60. Forgetting the two hydroxides per formula unit gives 11.30, ignoring the dilution gives 13.00, and 2.40 is the pOH.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'both', part: 7 },
  { question: 'A student claims that 0.10 M HF and 0.10 M HCl have the same pH because both are monoprotic acids at the same concentration. Which correction is right?', options: ['HF ionizes only partly, so its pH is higher', 'HF ionizes only partly, so its solution has the lower pH', 'HCl ionizes only partly, so its solution has the higher pH', 'Both acids ionize completely, so the claim is correct'], correctAnswer: 0, explanation: 'HCl is a strong acid that ionizes completely ($[H_{3}O^{+}]$ = 0.10 M, pH 1.00), while HF is a weak acid that ionizes only partly, giving a smaller $[H_{3}O^{+}]$ and therefore a higher pH. Less ionization cannot lower the pH, HCl is the strong acid of the pair, and equal concentration does not mean equal ionization.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-theories-ph', formSet: 'A', part: 7 },
  // ── weak-acids-bases-ka-kb ──
  { question: 'What is the pH of 0.040 M hypochlorous acid, HOCl ($K_{a} = 3.0 \\times 10^{-8}$)?', options: ['4.46', '8.92', '1.40', '7.52'], correctAnswer: 0, explanation: '$[H^{+}]$ = $\\sqrt{K_{a}C}$ = $\\sqrt{(3.0 \\times 10^{-8})(0.040)}$ = $\\sqrt{1.2 \\times 10^{-9}}$ = $3.5 \\times 10^{-5}$ M (far below 5% of 0.040 M), so pH = 4.46. Forgetting the square root gives 8.92, treating HOCl as a strong acid gives 1.40, and 7.52 is the $pK_{a}$.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 2 },
  { question: 'A 0.20 M solution of a weak monoprotic acid has a pH of 3.00. What is its percent ionization?', options: ['15%', '0.0050%', '0.50%', '5.0%'], correctAnswer: 2, explanation: '$[H^{+}]$ = $10^{-3.00}$ = $1.0 \\times 10^{-3}$ M, so percent ionization = (0.0010/0.20) × 100% = 0.50%. Forgetting to multiply by 100 gives 0.0050, dividing the pH by the concentration gives 15, and dividing by 0.020 instead of 0.20 gives 5.0%.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'B', part: 2 },
  { question: 'What is the pH of 0.080 M $NH_{3}$ ($K_{b} = 1.8 \\times 10^{-5}$) at 25 °C?', options: ['8.16', '2.92', '11.08', '12.90'], correctAnswer: 2, explanation: '$[OH^{-}]$ = $\\sqrt{(1.8 \\times 10^{-5})(0.080)}$ = $\\sqrt{1.44 \\times 10^{-6}}$ = $1.2 \\times 10^{-3}$ M, so pOH = 2.92 and pH = 14 − 2.92 = 11.08. Stopping at the pOH gives 2.92, forgetting the square root gives 8.16, and treating $NH_{3}$ as a strong base gives 12.90.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 3 },
  { question: 'In a 0.10 M solution of phosphoric acid, $H_{3}PO_{4}$ ($K_{a1} \\gg K_{a2} \\gg K_{a3}$), which two species have the most nearly equal concentrations?', options: ['$H_{3}O^{+}$ and $H_{2}PO_{4}^{-}$', '$H_{3}PO_{4}$ and $H_{2}PO_{4}^{-}$', '$H_{2}PO_{4}^{-}$ and $HPO_{4}^{2-}$', '$HPO_{4}^{2-}$ and $PO_{4}^{3-}$'], correctAnswer: 0, explanation: 'Almost all the $H_{3}O^{+}$ comes from the first ionization, which forms one $H_{2}PO_{4}^{-}$ for each $H_{3}O^{+}$, so these two are roughly equal. Most of the acid stays as $H_{3}PO_{4}$, well above $[H_{2}PO_{4}^{-}]$, and because each later step is much weaker, $HPO_{4}^{2-}$ and $PO_{4}^{3-}$ are progressively far smaller.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'B', part: 5 },
  { question: 'A 0.15 M solution of a weak monoprotic acid has a pH of 2.90. What is $K_{a}$?', options: ['$1.6 \\times 10^{-6}$', '$1.3 \\times 10^{-3}$', '$1.1 \\times 10^{-5}$', '$8.4 \\times 10^{-3}$'], correctAnswer: 2, explanation: '$[H^{+}]$ = $10^{-2.90}$ = $1.26 \\times 10^{-3}$ M, so $K_{a}$ = $x^{2}/(C - x)$ = $(1.26 \\times 10^{-3})^{2}$/0.149 = $1.1 \\times 10^{-5}$. $1.3 \\times 10^{-3}$ is $[H^{+}]$ itself, $1.6 \\times 10^{-6}$ is $x^{2}$ before dividing by the concentration, and $8.4 \\times 10^{-3}$ is the fraction ionized.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 6 },
  { question: 'What is the pH of 0.20 M $NH_{4}Cl$ at 25 °C? ($K_{b}$ of $NH_{3}$ = $1.8 \\times 10^{-5}$)', options: ['9.02', '4.98', '2.72', '9.95'], correctAnswer: 1, explanation: '$NH_{4}^{+}$ is a weak acid with $K_{a}$ = $K_{w}/K_{b}$ = $5.6 \\times 10^{-10}$, so $[H^{+}]$ = $\\sqrt{(5.6 \\times 10^{-10})(0.20)}$ = $1.05 \\times 10^{-5}$ M and pH = 4.98. Treating the result as $[OH^{-}]$ gives 9.02, using $K_{b}$ in place of $K_{a}$ gives 2.72, and forgetting the square root gives 9.95.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'B', part: 6 },
  { question: 'Rank these 0.10 M solutions from lowest to highest pH: NaF ($K_{a}$ of HF = $6.8 \\times 10^{-4}$), NaOCl ($K_{a}$ of HOCl = $3.0 \\times 10^{-8}$), NaCN ($K_{a}$ of HCN = $6.2 \\times 10^{-10}$).', options: ['NaF < NaCN < NaOCl', 'NaCN < NaOCl < NaF', 'NaOCl < NaF < NaCN', 'NaF < NaOCl < NaCN'], correctAnswer: 3, explanation: 'Each anion is a weak base with $K_{b}$ = $K_{w}/K_{a}$, so the weaker the parent acid, the stronger the base and the higher the pH: $F^{-}$ is the weakest base and $CN^{-}$ the strongest. Reversing the order confuses a weak parent acid with a weak conjugate base.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'both', part: 7 },
  { question: 'Pyridine, $C_{5}H_{5}N$, has $K_{b} = 1.7 \\times 10^{-9}$. What is $K_{a}$ of its conjugate acid, $C_{5}H_{5}NH^{+}$, and how does that acid compare with acetic acid ($K_{a} = 1.8 \\times 10^{-5}$)?', options: ['$5.9 \\times 10^{-6}$; stronger than acetic acid', '$5.9 \\times 10^{-6}$; weaker than acetic acid', '$1.7 \\times 10^{-9}$; weaker than acetic acid', '$1.7 \\times 10^{5}$; stronger than acetic acid'], correctAnswer: 1, explanation: '$K_{a}$ = $K_{w}/K_{b}$ = $(1.0 \\times 10^{-14})/(1.7 \\times 10^{-9})$ = $5.9 \\times 10^{-6}$, smaller than $1.8 \\times 10^{-5}$, so pyridinium is the weaker acid. Reusing $K_{b}$ as $K_{a}$ gives $1.7 \\times 10^{-9}$, dividing $K_{b}$ by $K_{w}$ gives $1.7 \\times 10^{5}$, and a smaller $K_{a}$ always means a weaker acid.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'weak-acids-bases-ka-kb', formSet: 'A', part: 7 },
  // ── buffer-solutions-henderson-hasselbalch ──
  { question: 'A particle diagram of a buffer shows 12 HA particles and 6 $A^{-}$ particles. Then 4 $OH^{-}$ ions are added and react completely. What does the diagram show afterward, and how does the pH change?', options: ['8 HA and 10 $A^{-}$; the pH rises slightly', '16 HA and 2 $A^{-}$; the pH falls slightly', '12 HA and 10 $A^{-}$; the pH rises slightly', '8 HA and 10 $A^{-}$; the pH falls slightly'], correctAnswer: 0, explanation: 'Added hydroxide is consumed by the weak acid, HA + $OH^{-}$ → $A^{-}$ + $H_{2}O$, so 4 HA become 4 $A^{-}$: 8 HA and 10 $A^{-}$. The ratio $[A^{-}]/[HA]$ rises from 0.5 to 1.25, so the pH rises slightly. Converting $A^{-}$ to HA is the response to added acid, and adding $A^{-}$ without removing HA ignores the reaction.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'A', part: 2 },
  { question: 'Buffer X contains 0.50 M HA and 0.50 M $A^{-}$; buffer Y contains 0.050 M HA and 0.050 M $A^{-}$ of the same weak acid. How do the two buffers compare?', options: ['Same pH; X and Y can absorb the same amount of acid or base', 'Same pH; X has about ten times the capacity', 'X has the lower pH; X can absorb more acid or base', 'Y has the lower pH; Y can absorb more acid or base'], correctAnswer: 1, explanation: 'Both buffers have $[A^{-}]/[HA]$ = 1, so both have pH = $pK_{a}$; but X holds ten times as many moles of each component per liter, so its capacity is about ten times greater. pH depends on the ratio, not the total concentration, while capacity depends on the amounts present.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'B', part: 4 },
  { question: 'A formic acid/formate buffer ($pK_{a}$ = 3.75) is to have a pH of 3.45. What ratio $[HCOO^{-}]/[HCOOH]$ is required?', options: ['−0.30', '2.0', '0.50', '0.70'], correctAnswer: 2, explanation: 'log($[A^{-}]/[HA]$) = pH − $pK_{a}$ = 3.45 − 3.75 = −0.30, so the ratio is $10^{-0.30}$ = 0.50: the buffer needs half as much formate as formic acid. Inverting the ratio gives 2.0, −0.30 is the logarithm rather than the ratio, and 0.70 subtracts 0.30 from 1 instead of taking the antilog.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'A', part: 5 },
  { question: 'Which conjugate pair is the best choice for preparing a buffer with a pH of 10.0?', options: ['$NH_{4}^{+}/NH_{3}$ ($pK_{a}$ = 9.25)', '$HCO_{3}^{-}/CO_{3}^{2-}$ ($pK_{a}$ = 10.33)', '$H_{2}PO_{4}^{-}/HPO_{4}^{2-}$ ($pK_{a}$ = 7.21)', '$CH_{3}COOH/CH_{3}COO^{-}$ ($pK_{a}$ = 4.74)'], correctAnswer: 1, explanation: 'The best buffer has a $pK_{a}$ as close as possible to the target pH, which keeps the ratio near 1:1; 10.33 is only 0.33 away. Ammonium (0.75 away) would still work but less evenly balanced, and phosphate and acetate are far outside their $pK_{a}$ ± 1 ranges at pH 10.', difficulty: 'easy', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'B', part: 5 },
  { question: '0.50 mol of formic acid, HCOOH ($pK_{a}$ = 3.75), and 0.20 mol of NaOH are dissolved in water to make 1.0 L of solution. What is the pH?', options: ['3.35', '3.93', '3.57', '3.75'], correctAnswer: 2, explanation: 'The NaOH converts 0.20 mol HCOOH to $HCOO^{-}$, leaving 0.30 mol HCOOH and 0.20 mol $HCOO^{-}$; pH = 3.75 + log(0.20/0.30) = 3.75 − 0.18 = 3.57. Inverting the ratio gives 3.93, skipping the stoichiometry and using 0.20/0.50 gives 3.35, and 3.75 would require equal amounts.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'A', part: 6 },
  { question: '60.0 mL of 0.20 M $NH_{3}$ is mixed with 40.0 mL of 0.10 M HCl. Given $pK_{a}$ = 9.25 for $NH_{4}^{+}$, what is the pH of the mixture?', options: ['9.55', '8.95', '9.73', '5.05'], correctAnswer: 0, explanation: 'Moles $NH_{3}$ = 0.0120 and moles HCl = 0.0040; the acid converts 0.0040 mol $NH_{3}$ to $NH_{4}^{+}$, leaving 0.0080 mol $NH_{3}$, so pH = 9.25 + log(0.0080/0.0040) = 9.25 + 0.30 = 9.55. Inverting the ratio gives 8.95, skipping the reaction (0.0120/0.0040) gives 9.73, and using $pK_{b}$ = 4.75 instead of $pK_{a}$ gives 5.05.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'B', part: 6 },
  { question: 'Each mixture below is dissolved in 1.0 L of water. Which one is NOT a buffer?', options: ['0.20 mol $NH_{3}$ and 0.10 mol HCl', '0.20 mol HF and 0.10 mol NaOH', '0.10 mol HCl and 0.10 mol NaCl', '0.10 mol $CH_{3}COOH$ and 0.10 mol $NaCH_{3}COO$'], correctAnswer: 2, explanation: 'HCl is a strong acid, and $Cl^{-}$ is too weak a base to absorb added acid, so HCl with NaCl gives no weak conjugate pair. Partly neutralizing HF with NaOH leaves HF and $F^{-}$, partly neutralizing $NH_{3}$ with HCl leaves $NH_{3}$ and $NH_{4}^{+}$, and acetic acid with sodium acetate is a weak acid with its conjugate base.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'both', part: 7 },
  { question: 'A buffer contains 0.020 mol of a weak acid HA and 0.050 mol of its conjugate base $A^{-}$. Which addition would overwhelm the buffer?', options: ['Adding 0.030 mol of HCl', 'Adding 0.030 mol of NaOH', 'Adding 0.010 mol of NaOH', 'Adding 0.010 mol of HCl'], correctAnswer: 1, explanation: 'Added base is consumed by HA, and only 0.020 mol HA is present, so 0.030 mol NaOH uses up all the HA and leaves 0.010 mol $OH^{-}$ free: the pH rises sharply. Added acid is consumed by $A^{-}$, and 0.050 mol $A^{-}$ can absorb 0.030 mol HCl, while the 0.010 mol additions are absorbed by either component.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'buffer-solutions-henderson-hasselbalch', formSet: 'A', part: 7 },
  // ── acid-base-titrations ──
  { question: 'A 20.0 mL sample of $Ba(OH)_{2}$ solution requires 32.0 mL of 0.125 M HCl to reach the equivalence point. What is the molarity of the $Ba(OH)_{2}$?', options: ['0.0500 M', '0.200 M', '0.0781 M', '0.100 M'], correctAnswer: 3, explanation: 'Moles HCl = 0.125 × 0.0320 = 0.00400 mol, and each $Ba(OH)_{2}$ supplies two $OH^{-}$, so moles $Ba(OH)_{2}$ = 0.00200 mol and the molarity is 0.00200/0.0200 L = 0.100 M. Ignoring the 2:1 ratio gives 0.200 M, swapping the two volumes gives 0.0781 M, and dividing by 2 twice gives 0.0500 M.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 1 },
  { question: 'During the titration of 25.0 mL of 0.100 M HCl with 0.100 M NaOH, what is the pH after 15.0 mL of NaOH has been added?', options: ['1.40', '1.60', '1.00', '12.40'], correctAnswer: 1, explanation: 'Moles $H^{+}$ = 0.00250 and moles $OH^{-}$ = 0.00150, leaving 0.00100 mol $H^{+}$ in 40.0 mL: $[H^{+}]$ = 0.0250 M and pH = 1.60. Ignoring the added volume (0.00100/0.0250 L) gives 1.40, 1.00 is the pH before any base is added, and 12.40 treats the excess as hydroxide.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'B', part: 1 },
  { question: '50.0 mL of 0.20 M $NH_{3}$ is titrated with 0.10 M HCl. What volume of HCl reaches the equivalence point, and how does the pH there compare with 7?', options: ['25.0 mL; the pH is equal to 7', '50.0 mL; the pH is below 7', '100 mL; the pH is above 7', '100 mL; the pH is below 7'], correctAnswer: 3, explanation: 'Moles $NH_{3}$ = 0.0100, so 0.0100 mol HCl ÷ 0.10 M = 100 mL are needed; at that point only $NH_{4}^{+}$ remains, and as a weak acid it makes the solution acidic. Using equal volumes ignores the different concentrations, and the equivalence pH is above 7 only for a weak acid titrated with a strong base.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 4 },
  { question: 'An indicator HIn has $pK_{In}$ = 7.1; HIn is yellow and $In^{-}$ is blue. What color is a solution containing this indicator at pH 9.0?', options: ['Green, because the two forms are equal', 'Yellow, because HIn is the dominant form', 'Blue, because $In^{-}$ is the dominant form', 'Colorless, because both forms are consumed'], correctAnswer: 2, explanation: 'At pH 9.0, nearly two units above $pK_{In}$, $[H^{+}]$ is low, the equilibrium HIn ⇌ $H^{+}$ + $In^{-}$ lies to the right, and $[In^{-}]/[HIn]$ is about 80, so the solution is blue. HIn dominates only below pH 6.1, the two forms are equal only at pH 7.1, and the indicator is not consumed.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'B', part: 5 },
  { question: '40.0 mL of 0.10 M weak acid HA ($pK_{a}$ = 4.20) is titrated with 0.10 M NaOH. What is the pH after 30.0 mL of NaOH has been added?', options: ['4.20', '3.72', '4.68', '4.08'], correctAnswer: 2, explanation: 'The base converts 0.0030 mol of the 0.0040 mol HA to $A^{-}$, leaving 0.0010 mol HA and 0.0030 mol $A^{-}$, so pH = 4.20 + log(3.0) = 4.68 (past the half-equivalence point at 20.0 mL, so above $pK_{a}$). Inverting the ratio gives 3.72, 4.20 is the half-equivalence pH, and skipping the stoichiometry (0.0030/0.0040) gives 4.08.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 6 },
  { question: 'A 0.250 g sample of an unknown monoprotic acid is titrated to the equivalence point with 20.5 mL of 0.100 M NaOH. What is the molar mass of the acid?', options: ['122 g/mol', '244 g/mol', '61.0 g/mol', '12.2 g/mol'], correctAnswer: 0, explanation: 'Moles NaOH = 0.100 × 0.0205 = $2.05 \\times 10^{-3}$ mol, which equals the moles of a monoprotic acid, so the molar mass is 0.250 g ÷ $2.05 \\times 10^{-3}$ mol = 122 g/mol. Treating the acid as diprotic gives 244, doubling the moles of acid gives 61.0, and using 0.0205 mol (a mL-to-L slip) gives 12.2.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'B', part: 6 },
  { question: '25.0 mL of 0.20 M weak acid HA ($K_{a} = 1.0 \\times 10^{-5}$) is titrated with 0.20 M NaOH. What is the pH at the equivalence point?', options: ['9.15', '9.00', '5.00', '7.00'], correctAnswer: 1, explanation: 'At equivalence 0.0050 mol $A^{-}$ is in 50.0 mL, so $[A^{-}]$ = 0.10 M; $K_{b}$ = $K_{w}/K_{a}$ = $1.0 \\times 10^{-9}$, $[OH^{-}]$ = $\\sqrt{(1.0 \\times 10^{-9})(0.10)}$ = $1.0 \\times 10^{-5}$ M, pOH = 5.00 and pH = 9.00. Forgetting the dilution (0.20 M $A^{-}$) gives 9.15, 5.00 is the pOH, and 7.00 applies only to a strong acid with a strong base.', difficulty: 'hard', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'both', part: 7 },
  { question: 'A weak diprotic acid, $H_{2}A$, is titrated with NaOH. Which species is present in the greatest amount at the first equivalence point?', options: ['$OH^{-}$', '$H_{2}A$', '$A^{2-}$', '$HA^{-}$'], correctAnswer: 3, explanation: 'At the first equivalence point exactly one mole of $OH^{-}$ has been added per mole of acid, converting essentially all $H_{2}A$ to $HA^{-}$. $H_{2}A$ dominates before this point, $A^{2-}$ dominates only after the second equivalence point, and excess $OH^{-}$ appears only after all protons are removed.', difficulty: 'medium', domain: 'acids-bases', topicSlug: 'acid-base-titrations', formSet: 'A', part: 7 },
  // ── galvanic-cells-potentials ──
  { question: 'How many electrons are transferred in the balanced reaction $3Ni^{2+}(aq) + 2Cr(s) \\rightarrow 3Ni(s) + 2Cr^{3+}(aq)$?', options: ['2', '3', '6', '12'], correctAnswer: 2, explanation: 'Each Cr loses 3 electrons (0 to +3), and two Cr atoms lose 6; each $Ni^{2+}$ gains 2 electrons, and three gain 6, so 6 electrons are transferred. 3 and 2 count the electrons for only one atom of each element, and 12 adds the electrons lost to the electrons gained.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'A', part: 1 },
  { question: 'Using $E°$($Pb^{2+}$/Pb) = −0.13 V and $E°$($Ag^{+}$/Ag) = +0.80 V, what is $E°_{cell}$ for a galvanic cell made from these two half-cells?', options: ['−0.93 V', '+0.67 V', '+1.73 V', '+0.93 V'], correctAnswer: 3, explanation: '$Ag^{+}$ has the higher reduction potential, so silver is the cathode and lead the anode: $E°_{cell}$ = 0.80 − (−0.13) = +0.93 V. Adding the two values gives 0.67 V, doubling the silver potential because of its coefficient gives 1.73 V (E° is intensive), and −0.93 V makes lead the cathode, which is not the spontaneous direction.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'B', part: 3 },
  { question: 'A galvanic cell has a cadmium electrode in 1 M $Cd(NO_{3})_{2}$ and a copper electrode in 1 M $Cu(NO_{3})_{2}$ ($E°$: $Cd^{2+}$/Cd = −0.40 V; $Cu^{2+}$/Cu = +0.34 V). Which observation is expected as the cell operates?', options: ['The cadmium electrode gains mass and $[Cu^{2+}]$ rises', 'The copper electrode gains mass and $[Cd^{2+}]$ rises', 'The copper electrode loses mass and $[Cd^{2+}]$ decreases', 'Both electrodes keep their mass, and only the voltage changes'], correctAnswer: 1, explanation: '$Cu^{2+}$ has the higher $E°$, so it is reduced and copper deposits on the cathode, while cadmium is oxidized at the anode and dissolves, raising $[Cd^{2+}]$. The other options reverse the roles of the electrodes or ignore that both electrodes take part in the reaction.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'A', part: 4 },
  { question: 'A platinum wire dips into a solution that is 1 M in both $Sn^{4+}$ and $Sn^{2+}$ ($E°$ = +0.15 V); the other half-cell is an aluminum strip in 1 M $Al^{3+}$ ($E°$ = −1.66 V). What happens at the platinum wire?', options: ['Platinum is oxidized, and the Pt electrode loses mass', '$Sn^{2+}$ is oxidized to $Sn^{4+}$, and the Pt mass stays the same', '$Sn^{4+}$ is reduced to $Sn^{2+}$, and the platinum mass stays the same', '$Sn^{4+}$ is reduced to tin metal, which coats the Pt'], correctAnswer: 2, explanation: 'The tin couple has the higher reduction potential, so the platinum wire is the cathode: $Sn^{4+}$ + 2$e^{-}$ → $Sn^{2+}$ occurs on its surface, and the inert Pt neither reacts nor changes mass. Oxidation happens at the aluminum anode, platinum only conducts electrons, and the half-reaction stops at $Sn^{2+}$ rather than tin metal.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'B', part: 4 },
  { question: 'A galvanic cell is built from an aluminum electrode in $Al^{3+}(aq)$ ($E°$ = −1.66 V) and a nickel electrode in $Ni^{2+}(aq)$ ($E°$ = −0.26 V). What are $E°_{cell}$ and the number of electrons transferred in the balanced equation?', options: ['+1.40 V with n = 6', '+1.40 V with n = 3', '+1.92 V with n = 6', '+2.54 V with n = 6'], correctAnswer: 0, explanation: 'Nickel has the higher $E°$ and is the cathode: $E°_{cell}$ = −0.26 − (−1.66) = +1.40 V. Balancing 2Al → 2$Al^{3+}$ + 6$e^{-}$ against 3$Ni^{2+}$ + 6$e^{-}$ → 3Ni gives n = 6. Using n = 3 balances only aluminum, 1.92 V adds the magnitudes, and 2.54 V multiplies the potentials by the coefficients.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'A', part: 6 },
  { question: 'A galvanic cell pairs Mg in $Mg^{2+}$ ($E°$ = −2.37 V) with Cu in $Cu^{2+}$ ($E°$ = +0.34 V). What is ΔG° for the cell reaction? (F = 96,485 C/mol)', options: ['−392 kJ', '−261 kJ', '+523 kJ', '−523 kJ'], correctAnswer: 3, explanation: '$E°_{cell}$ = 0.34 − (−2.37) = +2.71 V and n = 2, so ΔG° = −(2)(96,485)(2.71) = −523,000 J = −523 kJ. Using n = 1 gives −261 kJ, dropping the minus sign gives +523 kJ, and subtracting 0.34 from 2.37 (E° = 2.03 V) gives −392 kJ.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'B', part: 6 },
  { question: 'A half-cell of iron in 1 M $Fe^{2+}$ ($E°$ = −0.44 V) is to serve as the cathode of a galvanic cell. Which metal, in a 1 M solution of its own ion, could serve as the anode? ($E°$: $Zn^{2+}$/Zn = −0.76 V, $Ni^{2+}$/Ni = −0.26 V, $Cu^{2+}$/Cu = +0.34 V, $Ag^{+}$/Ag = +0.80 V)', options: ['Ag', 'Ni', 'Cu', 'Zn'], correctAnswer: 3, explanation: 'For $Fe^{2+}$ to be reduced, the anode couple must have a lower reduction potential than −0.44 V, and only zinc (−0.76 V) does, giving $E°_{cell}$ = +0.32 V. Nickel, copper and silver all have higher potentials, so with them iron would be oxidized instead.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'both', part: 7 },
  { question: 'A galvanic cell made from a zinc electrode in $Zn^{2+}(aq)$ and a silver electrode in $Ag^{+}(aq)$ operates for several hours. How do the ion concentrations change?', options: ['$[Zn^{2+}]$ falls and $[Ag^{+}]$ rises', '$[Zn^{2+}]$ rises and $[Ag^{+}]$ decreases', 'Both concentrations rise over time', 'Both concentrations stay constant'], correctAnswer: 1, explanation: 'Zinc (lower $E°$) is oxidized at the anode, adding $Zn^{2+}$ to its compartment, while $Ag^{+}$ is reduced to silver at the cathode, removing it from solution. Reversing the changes reverses the cell reaction, and the reacting ions cannot all stay constant while current flows.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-potentials', formSet: 'A', part: 7 },
  // ── galvanic-cells-thermo-applications ──
  { question: 'In the reaction $2MnO_{4}^{-} + 5H_{2}C_{2}O_{4} + 6H^{+} \\rightarrow 2Mn^{2+} + 10CO_{2} + 8H_{2}O$, which species is oxidized?', options: ['$H_{2}C_{2}O_{4}$', '$MnO_{4}^{-}$', '$H^{+}$', '$H_{2}O$'], correctAnswer: 0, explanation: 'Carbon goes from +3 in $H_{2}C_{2}O_{4}$ to +4 in $CO_{2}$, an increase, so oxalic acid is oxidized. Manganese drops from +7 to +2, so $MnO_{4}^{-}$ is reduced, while the oxidation numbers of H and O do not change.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 1 },
  { question: 'What is the oxidation number of chlorine in the chlorate ion, $ClO_{3}^{-}$?', options: ['−1', '+3', '+7', '+5'], correctAnswer: 3, explanation: 'With each O at −2, Cl + 3(−2) = −1, so Cl = +5. +7 is chlorine in perchlorate ($ClO_{4}^{-}$), +3 is chlorine in chlorite ($ClO_{2}^{-}$), and −1 is chloride.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 1 },
  { question: 'In a galvanic cell, magnesium is oxidized and $Ni^{2+}$ is reduced; the half-cells are joined by a $NaNO_{3}$ salt bridge. Which statement is correct?', options: ['Electrons move from Mg to Ni in the wire, and $Na^{+}$ moves toward the nickel half-cell', 'Electrons move from Ni to Mg in the wire, and $Na^{+}$ moves toward the magnesium half-cell', 'Electrons move from Mg to Ni in the bridge, and $NO_{3}^{-}$ moves toward the nickel half-cell', 'Electrons move from Mg to Ni in the wire, and $NO_{3}^{-}$ moves toward the nickel half-cell'], correctAnswer: 0, explanation: 'Electrons travel through the wire from the anode (Mg) to the cathode (Ni). Cations from the bridge move toward the cathode compartment, where $Ni^{2+}$ is being removed, and anions move toward the anode compartment, where $Mg^{2+}$ is being produced; electrons never pass through the salt bridge.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 2 },
  { question: 'At the cathode of a galvanic cell, $Cu^{2+}$ ions are reduced to copper metal. If no ions could flow in from the salt bridge, what would happen to the cathode compartment?', options: ['It would stay neutral, since the wire carries ions to balance the charge', 'It would become positively charged, since $Cu^{2+}$ is removed while anions remain', 'It would become negatively charged, since electrons collect in the solution', 'It would become negatively charged, since $Cu^{2+}$ is removed while anions remain behind'], correctAnswer: 3, explanation: 'Removing positive $Cu^{2+}$ ions leaves an excess of anions, so the compartment would build up negative charge that opposes further electron flow and stops the cell. Electrons do not enter the solution (they react at the electrode surface), and the wire carries electrons, not ions.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 2 },
  { question: 'Based on the standard reduction potentials $Ag^{+}$/Ag = +0.80 V, $Cu^{2+}$/Cu = +0.34 V, $Ni^{2+}$/Ni = −0.26 V and $Al^{3+}$/Al = −1.66 V, which ion is most easily reduced?', options: ['$Ni^{2+}$', '$Cu^{2+}$', '$Ag^{+}$', '$Al^{3+}$'], correctAnswer: 2, explanation: 'The most positive reduction potential belongs to the species with the greatest tendency to gain electrons, so $Ag^{+}$ (+0.80 V) is most easily reduced. $Al^{3+}$, with the most negative value, is the hardest to reduce, and aluminum metal is the most easily oxidized.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 3 },
  { question: 'A nickel strip is placed in 1 M $Cu^{2+}(aq)$ ($E°$: $Ni^{2+}$/Ni = −0.26 V, $Cu^{2+}$/Cu = +0.34 V). Does a reaction occur spontaneously, and what is $E°$ for it?', options: ['No; $E°$ = −0.60 V', 'Yes; $E°$ = +0.60 V', 'Yes; $E°$ = +0.08 V', 'No; $E°$ = −0.08 V'], correctAnswer: 1, explanation: '$Cu^{2+}$ (higher $E°$) is reduced and Ni is oxidized: $E°$ = 0.34 − (−0.26) = +0.60 V, positive, so nickel dissolves and copper plates out. −0.60 V describes the reverse reaction, and ±0.08 V comes from adding the two potentials instead of subtracting.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 3 },
  { question: 'A platinum electrode in 1 M HCl with $H_{2}$ gas at 1 atm bubbling over it is paired with a silver electrode in 1 M $Ag^{+}$ ($E°$: $H^{+}/H_{2}$ = 0.00 V; $Ag^{+}$/Ag = +0.80 V). What happens at the platinum electrode?', options: ['The Pt electrode dissolves into the acid', 'Hydrogen bubbles form, and the Pt mass is unchanged', 'Silver metal deposits onto the Pt electrode', 'Hydrogen gas is consumed, and the Pt mass is unchanged'], correctAnswer: 3, explanation: 'The hydrogen couple has the lower $E°$, so the platinum electrode is the anode, where $H_{2}$ → 2$H^{+}$ + 2$e^{-}$ uses up hydrogen gas; platinum is an inert surface and keeps its mass. Hydrogen bubbles would form only if $H^{+}$ were reduced, silver deposits at the silver cathode, and Pt does not react.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 4 },
  { question: 'A platinum wire in a solution of $Fe^{3+}$ and $Fe^{2+}$ ($E°$ = +0.77 V) is paired with a copper electrode in blue $Cu^{2+}$ solution ($E°$ = +0.34 V). Which observation is expected?', options: ['The platinum wire gains mass as iron plates onto it', 'Copper plates onto its electrode and its solution turns paler', 'The copper electrode loses mass and its solution turns a deeper blue', 'The platinum wire loses mass as it is oxidized'], correctAnswer: 2, explanation: '$Fe^{3+}$ has the higher $E°$ and is reduced to $Fe^{2+}$ at the platinum wire, so copper is the anode: it dissolves, losing mass and raising $[Cu^{2+}]$, which deepens the blue color. Copper would gain mass only if it were the cathode, iron stays dissolved as $Fe^{2+}$, and inert platinum keeps its mass.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'A', part: 4 },
  { question: 'A cell reaction with n = 2 has $E°$ = +0.030 V at 298 K. What is its equilibrium constant? (F = 96,485 C/mol, R = 8.314 J/(mol·K))', options: ['10', '3.2', '0.097', '2.3'], correctAnswer: 0, explanation: 'Setting $\\Delta G° = -nFE°$ equal to $\\Delta G° = -RT\\ln K$ gives ln K = nFE°/(RT) = (2)(96,485)(0.030)/[(8.314)(298)] = 5789/2478 = 2.34, so K = $e^{2.34}$ ≈ 10. Using n = 1 gives 3.2, a sign error in the exponent gives 0.097, and 2.3 is ln K rather than K.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'both', part: 6 },
  { question: 'A redox reaction with n = 2 has ΔG° = −135 kJ. What is $E°$ for the reaction? (F = 96,485 C/mol)', options: ['−0.700 V', '+1.40 V', '+0.700 V', '+0.00140 V'], correctAnswer: 2, explanation: '$E°$ = −ΔG°/(nF) = 135,000 J ÷ [(2)(96,485)] = +0.700 V, positive because ΔG° is negative. Using n = 1 gives 1.40 V, dropping the sign gives −0.700 V, and leaving ΔG° in kJ gives 0.00140 V.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'galvanic-cells-thermo-applications', formSet: 'B', part: 6 },
  // ── nernst-equation-concentration ──
  { question: 'A cell runs $Cu(s) + 2Ag^{+}(aq) \\rightarrow Cu^{2+}(aq) + 2Ag(s)$, $E°$ = +0.46 V. It is built with 1.0 M $Ag^{+}$ but only 0.010 M $Cu^{2+}$. How does the measured potential compare with $E°$?', options: ['Equal to 0.46 V, because the silver side is standard', 'Less than 0.46 V, because Q is greater than 1', 'Greater than 0.46 V, since Q is below 1', 'Zero, because the cell is now at equilibrium'], correctAnswer: 2, explanation: '$Q = [Cu^{2+}]/[Ag^{+}]^{2}$ = 0.010/(1.0)² = 0.010, which is less than 1, so ln Q is negative and E is above $E°$: with little product ion present, the cell is farther from equilibrium. Q > 1 would require more product or less reactant, and every species, not just one, must be at standard concentration for E to equal $E°$.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'A', part: 2 },
  { question: 'A zinc concentration cell has one zinc electrode in 0.10 M $Zn^{2+}$ and another in 0.0010 M $Zn^{2+}$. Which statement describes the cell as it operates?', options: ['Electrons flow toward the 0.10 M side, where the zinc electrode gains mass', 'Electrons flow toward the 0.0010 M side, where the electrode gains mass', 'Electrons flow toward the 0.10 M side, where the electrode loses mass', 'No electrons flow, because both electrodes are made of zinc'], correctAnswer: 0, explanation: 'Each side changes so that the concentrations become more alike: zinc is oxidized on the dilute side (anode) and $Zn^{2+}$ is reduced on the concentrated side (cathode), so electrons travel to the 0.10 M side, where zinc plates out. Identical electrodes give $E°$ = 0, but the concentration difference still makes the cell run.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'B', part: 3 },
  { question: 'Two nickel electrodes stand in separate beakers of 0.50 M $Ni^{2+}$, joined by a wire and a salt bridge. One beaker is then diluted to 0.050 M $Ni^{2+}$. What happens?', options: ['A voltage develops, with the diluted side as the anode', 'A voltage develops, with the diluted side acting as the cathode', 'No voltage develops, because $E°$ for the cell is still zero', 'No voltage develops, because both electrodes are made of nickel'], correctAnswer: 0, explanation: 'Once the concentrations differ, Q is no longer equal to K (which is 1 for a concentration cell), so a nonzero potential appears; nickel is oxidized on the dilute side, raising its $[Ni^{2+}]$, so that side is the anode. $E°$ = 0 only means the voltage comes entirely from the concentration difference.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'A', part: 3 },
  { question: 'A redox reaction with n = 3 has $E°$ = −0.40 V. What are ΔG° and the size of K at 298 K? (F = 96,485 C/mol)', options: ['−116 kJ, so K > 1', '+116 kJ, so K < 1', '+38.6 kJ, so K < 1', '+116 kJ, so K > 1'], correctAnswer: 1, explanation: 'ΔG° = −nFE° = −(3)(96,485)(−0.40) = +116,000 J = +116 kJ, and a positive ΔG° means ln K < 0, so K < 1. Dropping the sign gives −116 kJ, using n = 1 gives +38.6 kJ, and a positive ΔG° can never pair with K > 1.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'B', part: 4 },
  { question: 'Sodium hydroxide is added to the copper half-cell of a working Zn/$Cu^{2+}$ galvanic cell, and solid $Cu(OH)_{2}$ precipitates. How does the cell potential change?', options: ['It increases, because removing $Cu^{2+}$ makes Q smaller', 'It decreases, because Q becomes larger', 'It stays the same, because $Cu(OH)_{2}$ is a solid', 'It falls to zero, because the cell reaches equilibrium at once'], correctAnswer: 1, explanation: 'For $Zn(s) + Cu^{2+}(aq) \\rightarrow Zn^{2+}(aq) + Cu(s)$, $Q = [Zn^{2+}]/[Cu^{2+}]$; precipitation lowers $[Cu^{2+}]$ in the denominator, so Q rises and E falls. The precipitate itself is not in Q, but the drop in dissolved $Cu^{2+}$ is, and a lower $[Cu^{2+}]$ moves the cell toward equilibrium without necessarily reaching it.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'A', part: 6 },
  { question: 'A galvanic cell reaction has K = $1 \\times 10^{12}$. At one moment during its operation, Q = 50. Which statement about the cell potential E at that moment is correct?', options: ['E is larger than $E°$', 'E is positive but smaller than $E°$', 'E is exactly zero', 'E is negative'], correctAnswer: 1, explanation: 'Q = 50 is greater than 1, so ln Q is positive and E is below $E°$; but Q is still far below K, so the cell has not reached equilibrium and E is still positive. E exceeds $E°$ only when Q < 1, E = 0 only when Q = K, and a negative E would require Q > K.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'B', part: 6 },
  { question: 'For $Fe(s) + Cu^{2+}(aq) \\rightarrow Fe^{2+}(aq) + Cu(s)$, $E°$ = +0.78 V. Which set of starting concentrations gives the largest initial cell potential?', options: ['$[Fe^{2+}]$ = 1.0 M and $[Cu^{2+}]$ = 1.0 M', '$[Fe^{2+}]$ = 0.010 M and $[Cu^{2+}]$ = 1.0 M', '$[Fe^{2+}]$ = 1.0 M and $[Cu^{2+}]$ = 0.010 M', '$[Fe^{2+}]$ = 0.10 M and $[Cu^{2+}]$ = 0.10 M'], correctAnswer: 1, explanation: 'Q = $[Fe^{2+}]/[Cu^{2+}]$; the smallest Q (0.010) puts the cell farthest from equilibrium, so its potential is largest and above $E°$. Equal concentrations give Q = 1 and E = $E°$, and excess product ion (Q = 100) gives E below $E°$.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'both', part: 7 },
  { question: 'A cell based on $Cu(s) + 2Ag^{+}(aq) \\rightarrow Cu^{2+}(aq) + 2Ag(s)$ ($E°$ = +0.46 V) runs until its measured potential is zero. Which statement is now true?', options: ['Q equals 1, and $E°$ has fallen to zero', 'Q equals K, and $E°$ is still +0.46 V', 'Q equals K, and $E°$ has fallen to zero', 'Q equals 1, and $E°$ is still +0.46 V'], correctAnswer: 1, explanation: 'A measured potential of zero means the reaction has reached equilibrium, so Q = K. $E°$ is a fixed property of the reaction at standard conditions and does not change as the cell runs; Q = 1 would give E = $E°$, not zero.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'nernst-equation-concentration', formSet: 'A', part: 7 },
  // ── electrolytic-cells-faraday ──
  { question: 'A reaction to be run in an electrolytic cell has $E°_{cell}$ = −0.95 V and n = 2. What minimum voltage must the power source supply, and what is ΔG° for the reaction? (F = 96,485 C/mol)', options: ['0.95 V; ΔG° = +183 kJ', '0.95 V; ΔG° = −183 kJ', '1.90 V; ΔG° = +183 kJ', '0.95 V; ΔG° = +91.7 kJ'], correctAnswer: 0, explanation: 'The source must overcome the unfavorable potential, at least |−0.95| = 0.95 V, and ΔG° = −nFE° = −(2)(96,485)(−0.95) = +183,000 J = +183 kJ, positive because the reaction is not favored. A negative ΔG° drops a sign, 1.90 V multiplies the voltage by n (E is intensive), and +91.7 kJ uses n = 1.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 1 },
  { question: 'In a galvanic cell, magnesium is oxidized and $Ni^{2+}$ is reduced. The cell is later recharged with an external power source. During charging, what happens at the magnesium electrode?', options: ['It is the cathode, and Mg is oxidized to $Mg^{2+}$', 'It is the anode, and Mg is oxidized to $Mg^{2+}$', 'It is the cathode, where $Mg^{2+}$ is reduced', 'It is the anode, and $Mg^{2+}$ is reduced to Mg'], correctAnswer: 2, explanation: 'Charging forces the cell reaction backward, so $Mg^{2+}$ gains electrons and plates out as magnesium; reduction always occurs at the cathode, so the magnesium electrode is now the cathode. The electrode names swap because the half-reactions reverse, and oxidation can never take place at a cathode or reduction at an anode.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'B', part: 2 },
  { question: 'Which description fits every electrolytic cell?', options: ['ΔG° < 0, and electrical energy is converted to chemical energy', 'ΔG° < 0, and chemical energy is converted to electrical energy', 'ΔG° > 0, and chemical energy is converted to electrical energy', 'ΔG° > 0, and electrical energy is converted into chemical energy'], correctAnswer: 3, explanation: 'An electrolytic cell drives a reaction that is not thermodynamically favored (ΔG° > 0, $E°$ < 0), so the external source supplies electrical energy that ends up stored in the products. ΔG° < 0 with chemical-to-electrical conversion describes a galvanic cell, and the mixed pairings contradict each other.', difficulty: 'easy', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 2 },
  { question: 'Aqueous $Ni(NO_{3})_{2}$ is electrolyzed with inert electrodes. Using $E°$($Ni^{2+}$/Ni) = −0.26 V and $E°$ = −0.83 V for $2H_{2}O + 2e^{-} \\rightarrow H_{2} + 2OH^{-}$, what forms at each electrode?', options: ['Cathode: $H_{2}$; anode: $NO_{2}$', 'Cathode: $H_{2}$; anode: $O_{2}$', 'Cathode: Ni; anode: $NO_{2}$', 'Cathode: Ni; anode: $O_{2}$'], correctAnswer: 3, explanation: '$Ni^{2+}$ (−0.26 V) is easier to reduce than water (−0.83 V), so nickel deposits at the cathode. Nitrate already holds nitrogen in its highest oxidation state, so water is oxidized to $O_{2}$ at the anode. $H_{2}$ forms only for ions whose potentials lie below −0.83 V, and nitrate is not oxidized.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'B', part: 3 },
  { question: 'What constant current is needed to deposit 2.50 g of chromium (52.00 g/mol) from a solution of $Cr^{3+}$ in 30.0 minutes? (F = 96,485 C/mol)', options: ['7.73 A', '2.58 A', '5.15 A', '464 A'], correctAnswer: 0, explanation: 'Moles Cr = 2.50/52.00 = 0.0481; with 3 electrons per $Cr^{3+}$, moles $e^{-}$ = 0.144, so q = 0.144 × 96,485 = 13,900 C and I = q/t = 13,900 C ÷ 1800 s = 7.73 A. Using 1 electron gives 2.58 A, using 2 gives 5.15 A, and leaving the time in minutes gives 464 A.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 6 },
  { question: 'Two electrolytic cells are connected in series. In the first, 0.635 g of copper (63.55 g/mol) deposits from $Cu^{2+}$. What mass of gold (197.0 g/mol) deposits from $Au^{3+}$ in the second cell?', options: ['1.31 g', '1.97 g', '2.95 g', '3.94 g'], correctAnswer: 0, explanation: 'Moles Cu = 0.635/63.55 = 0.0100, which took 0.0200 mol $e^{-}$; the same charge passes through the gold cell, depositing 0.0200/3 = 0.00667 mol Au, or 1.31 g. Assuming equal moles of metal gives 1.97 g, inverting the electron ratio (×3/2) gives 2.95 g, and depositing one Au per electron gives 3.94 g.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'B', part: 6 },
  { question: 'Aqueous KI is electrolyzed with inert electrodes using a current of 0.500 A for 965 s. Which statement describes the products? (F = 96,485 C/mol)', options: ['Anode: 0.00250 mol $I_{2}$; cathode: K metal', 'Anode: 0.00500 mol $I_{2}$; cathode: $H_{2}$', 'Anode: 0.00250 mol $I_{2}$; cathode: $H_{2}$', 'Anode: 0.00250 mol $O_{2}$; cathode: $H_{2}$'], correctAnswer: 2, explanation: 'q = (0.500)(965) = 482.5 C = 0.00500 mol $e^{-}$; at the anode 2$I^{-}$ → $I_{2}$ + 2$e^{-}$ gives 0.00250 mol $I_{2}$, and because $K^{+}$ is far harder to reduce than water, $H_{2}$ forms at the cathode. 0.00500 mol forgets the 2 electrons per $I_{2}$, potassium cannot be deposited from water, and iodide (couple +0.54 V) is oxidized in preference to water.', difficulty: 'hard', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'both', part: 7 },
  { question: 'A brass key is copper-plated in $CuSO_{4}(aq)$ using a pure copper anode. As plating continues, what happens to $[Cu^{2+}]$ in the solution?', options: ['It decreases steadily, because $Cu^{2+}$ plates onto the key', 'It stays about the same, because the anode replaces the $Cu^{2+}$ that plates out', 'It increases steadily, because the copper anode dissolves', 'It drops to zero, because all the ions migrate to the anode'], correctAnswer: 1, explanation: 'The same number of electrons passes through both electrodes, so for every $Cu^{2+}$ reduced onto the key (cathode) one copper atom is oxidized at the anode; the anode loses the mass the key gains and $[Cu^{2+}]$ stays nearly constant. Considering only one electrode gives a steady decrease or increase, and cations move toward the cathode, not the anode.', difficulty: 'medium', domain: 'electrochemistry', topicSlug: 'electrolytic-cells-faraday', formSet: 'A', part: 7 },
]

/* ------------------------------------------------------------------ */
/*  Generator function — used by exit quiz registry                   */
/* ------------------------------------------------------------------ */

/** This pool honours the AP track mixes (track-mix.ts); index.ts reads the flag. */
export const supportsTrackMix = true

export function generateExitQuiz(count = 10, topicSlug?: string, difficulty?: string): { id: string; question: string; options: string[]; correctIndex: number; explanation: string; category: string; partNumber?: number }[] {
  let pool = apChemQuestionPool
  if (topicSlug) pool = relevantPool(pool, topicSlug)
  // Untracked: the plain shuffle, unchanged (old attempts replay exactly).
  return drawWithTrackMix(pool, count, difficulty, () => shuffleArray(pool).slice(0, count)).map((q, i) => ({
    id: `${q.topicSlug}-q${i}`,
    question: q.question,
    options: q.options,
    correctIndex: q.correctAnswer,
    explanation: q.explanation,
    category: q.domain,
    topicSlug: q.topicSlug,
    // The lesson part the item tests, so a failed quiz sends the student
    // back to that part instead of the whole lesson.
    partNumber: q.part,
  }))
}
