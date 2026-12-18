/**
 * MCAT competitive questions: the application tier (Dec 2026).
 *
 * Written to fill the bank's missing hard end: short scenarios that need two or
 * more reasoning steps. Every key was confirmed by a blind solve, and each
 * `difficulty` is the BLIND SOLVER'S rating, not the author's.
 *
 * Competitive mode only: registered in mcat-bank.ts and deliberately NOT in
 * exit-quizzes/mcat-authored-pool.ts, so exit quizzes are unchanged.
 * Source batches and briefs: ~/.claude/projects/<project>/mcat-comp-hard/.
 */
import type { McatBankQuestion } from './mcat-question-types'

export const hardChemPhysQuestions: McatBankQuestion[] = [
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "Light of wavelength 400 nm (photon energy 3.1 eV) ejects electrons with a maximum kinetic energy of 1.1 eV from a clean metal surface. The lamp is replaced with one that emits 800 nm light at twice the original intensity. Which outcome is expected?",
    "options": [
      "Twice as many electrons leave, each with 1.1 eV",
      "No electrons leave the surface, at any intensity",
      "The same number of electrons leave, with 0.55 eV",
      "Twice as many electrons leave, each with 0.55 eV"
    ],
    "correctAnswer": 1,
    "explanation": "The work function is $3.1 - 1.1 = 2.0\\ \\text{eV}$. Doubling the wavelength halves the photon energy to 1.55 eV, which is below the work function, so no electron is ejected however intense the light. The tempting error is to halve the kinetic energy to 0.55 eV instead of halving the photon energy.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "The energy levels of a one-electron species with nuclear charge $Z$ are $E_n = -13.6\\,\\dfrac{Z^2}{n^2}\\ \\text{eV}$. A He⁺ ion ($Z = 2$) emits a photon as its electron falls from $n = 4$ to $n = 2$. Compared with the photon emitted when the electron of a hydrogen atom falls from $n = 2$ to $n = 1$, the He⁺ photon has:",
    "options": [
      "Exactly half the wavelength",
      "Exactly twice the wavelength",
      "One-fourth the wavelength",
      "Exactly the same wavelength"
    ],
    "correctAnswer": 3,
    "explanation": "For He⁺ the energy is $13.6(4)\\left(\\dfrac{1}{4} - \\dfrac{1}{16}\\right) = 10.2\\ \\text{eV}$, and for H it is $13.6\\left(1 - \\dfrac{1}{4}\\right) = 10.2\\ \\text{eV}$, so the wavelengths match. Choosing one-fourth the wavelength comes from applying the $Z^2$ factor of 4 without accounting for the different levels involved.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "The first five ionization energies of a period 3 element X are listed below.\n\n| Ionization | 1st | 2nd | 3rd | 4th | 5th |\n|---|---|---|---|---|---|\n| Energy (kJ/mol) | 580 | 1820 | 2750 | 11600 | 14800 |\n\nIf 0.20 mol of X reacts completely with sulfur to form a binary ionic sulfide, how many moles of sulfur atoms are consumed?",
    "options": [
      "$0.10\\ \\text{mol}$",
      "$0.13\\ \\text{mol}$",
      "$0.30\\ \\text{mol}$",
      "$0.20\\ \\text{mol}$"
    ],
    "correctAnswer": 2,
    "explanation": "The large jump after the third ionization energy shows three valence electrons, so X forms X³⁺ and the sulfide is X₂S₃. Then 0.20 mol of X needs $0.20 \\times \\dfrac{3}{2} = 0.30\\ \\text{mol}$ of S. The answer 0.13 mol comes from inverting the ratio, as if the formula were X₃S₂.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "The species F⁻, Ne, Na⁺ and Mg²⁺ each have 10 electrons in the configuration 1s²2s²2p⁶. A researcher uses gas-phase photoionization to measure the minimum energy needed to remove one electron from each species. Which species requires the most energy?",
    "options": [
      "Mg²⁺",
      "Ne",
      "Na⁺",
      "F⁻"
    ],
    "correctAnswer": 0,
    "explanation": "All four have the same electron arrangement and the same shielding, so the species with the most protons (Mg²⁺, $Z = 12$) holds its electrons most tightly. Choosing Ne relies on the memorized rule that noble gases have the highest ionization energies, which applies only when comparing neutral atoms in a period.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "A sample is weighed in a magnetic field, and the pull toward the magnet per mole of metal increases with the number of unpaired electrons on each atom or ion. Each change below converts gaseous ground-state atoms into gaseous ground-state ions. For which change does the pull per mole increase? (Atomic numbers: Cr 24, Mn 25, Fe 26, Cu 29)",
    "options": [
      "Cr → Cr³⁺",
      "Fe → Fe³⁺",
      "Mn → Mn²⁺",
      "Cu → Cu⁺"
    ],
    "correctAnswer": 1,
    "explanation": "Fe is [Ar]4s²3d⁶ with 4 unpaired electrons, and because the 4s electrons leave first, Fe³⁺ is 3d⁵ with 5 unpaired electrons. Cr (4s¹3d⁵) falls from 6 to 3, Cu (4s¹3d¹⁰) falls from 1 to 0, and Mn stays at 5. The common mistake is to remove 3d electrons before 4s, which makes iron appear to lose unpaired electrons.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "A neutral gas has the formula AF₄, in which a single main-group atom A is bonded to four fluorine atoms. Microwave spectroscopy shows that the molecule has a permanent dipole moment. A strong Lewis acid then removes one fluoride ion, F⁻, from each molecule. According to VSEPR theory, which description fits the F–A–F bond angles in the resulting AF₃⁺ cation?",
    "options": [
      "All equal to 120°",
      "All less than 109.5°",
      "All equal to 109.5°",
      "Two near 90°, one near 180°"
    ],
    "correctAnswer": 1,
    "explanation": "Four identical bonds give a dipole only in the seesaw shape, so A carries exactly one lone pair (tetrahedral and square planar AF₄ are nonpolar). Fluoride leaves with its bonding pair, so AF₃⁺ has three bonds and one lone pair: trigonal pyramidal, with angles compressed below 109.5°. Choosing 120° forgets that the lone pair stays on A.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "A spectroscopist compares nitrogen-oxygen bond lengths in four species, reasoning that bond length decreases as the average bond order increases. After drawing all important resonance structures, which species should she predict to have the shortest nitrogen-oxygen bond?",
    "options": [
      "NO₂⁺",
      "NO₂⁻",
      "NO₃⁻",
      "NH₂OH"
    ],
    "correctAnswer": 0,
    "explanation": "NO₂⁺ is linear, O=N=O, with a bond order of 2. Resonance gives NO₂⁻ a bond order of 1.5 and NO₃⁻ about 1.33, and NH₂OH has a single N-O bond. Picking NO₂⁻ usually comes from giving NO₂⁺ the same resonance structures as nitrite and overlooking that it has two fewer electrons.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. A mass spectrometer analyzes intact Cl₂ molecules that formed by random pairing of chlorine atoms from a natural sample. What fraction of the Cl₂ molecules have a mass of 72 u?",
    "options": [
      "$\\dfrac{3}{16}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "A 72 u molecule holds one ³⁵Cl and one ³⁷Cl, which can form in two orders, so the fraction is $2 \\times \\dfrac{3}{4} \\times \\dfrac{1}{4} = \\dfrac{3}{8}$. The answer $\\dfrac{3}{16}$ comes from forgetting the factor of 2 for the two possible arrangements.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "A heavy nuclide X decays through several steps and ends as a nuclide that is an isotope of the same element X, with a mass number lower by 8. Gamma rays aside, which set of emissions accounts for this overall change?",
    "options": [
      "2 alpha and 4 beta-minus particles",
      "2 alpha and 2 beta-minus particles",
      "2 alpha particles and 4 positrons",
      "4 alpha and 2 beta-minus particles"
    ],
    "correctAnswer": 0,
    "explanation": "Only alpha decay changes the mass number, so a drop of 8 needs 2 alpha particles, which lower $Z$ by 4. Four beta-minus decays each raise $Z$ by 1 and restore the original element. Choosing 2 beta-minus treats each alpha as lowering $Z$ by only 1, and positrons would lower $Z$ even further.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-atomic-structure-mcat",
    "question": "Arsenic ($Z = 33$) has the ground-state configuration [Ar]4s²3d¹⁰4p³. Assuming Hund's rule is obeyed in every partly filled subshell, how many electrons in a ground-state arsenic atom have the quantum numbers $l = 1$ and $m_l = 0$?",
    "options": [
      "6",
      "5",
      "3",
      "15"
    ],
    "correctAnswer": 1,
    "explanation": "Each p subshell has one orbital with $m_l = 0$. The filled 2p and 3p subshells contribute 2 electrons each, and the half-filled 4p subshell has one electron per orbital, so it adds 1, for a total of 5. The answer 6 assumes the 4p electrons pair up in one orbital, which violates Hund's rule.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "Aluminum reacts with chlorine gas: 2Al + 3Cl₂ → 2AlCl₃. A sealed vessel contains 54 g of Al (27 g/mol) and 142 g of Cl₂ (71 g/mol), and the reaction goes to completion. What mass of the excess reactant remains?",
    "options": [
      "$36\\ \\text{g}$",
      "$47\\ \\text{g}$",
      "$18\\ \\text{g}$",
      "$27\\ \\text{g}$"
    ],
    "correctAnswer": 2,
    "explanation": "There are 2.0 mol of each reactant, and 2.0 mol of Cl₂ can consume only $2.0 \\times \\dfrac{2}{3} = 1.33\\ \\text{mol}$ of Al (36 g), leaving $54 - 36 = 18\\ \\text{g}$ of Al. The answer 36 g is the mass of aluminum used, not the mass left over.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "A 2.3 g sample of a compound containing only carbon, hydrogen and oxygen is burned completely in excess O₂. The products are 4.4 g of CO₂ (44 g/mol) and 2.7 g of H₂O (18 g/mol). What is the empirical formula of the compound?",
    "options": [
      "C₂H₆O",
      "C₂H₃O",
      "CH₃O",
      "CH₃"
    ],
    "correctAnswer": 0,
    "explanation": "The sample holds 0.10 mol C (1.2 g) and $2 \\times 0.15 = 0.30\\ \\text{mol}$ H (0.3 g), leaving $2.3 - 1.5 = 0.8\\ \\text{g}$ of O, which is 0.05 mol. The ratio 0.10 : 0.30 : 0.05 gives C₂H₆O. Forgetting that each water molecule carries two hydrogen atoms leads to C₂H₃O.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "In acidic solution, MnO₄⁻ is reduced to Mn²⁺ as it oxidizes Fe²⁺ to Fe³⁺. A 25.0 mL sample of an iron(II) solution requires 20.0 mL of 0.020 M KMnO₄ to reach the endpoint. What is the concentration of Fe²⁺ in the original sample?",
    "options": [
      "$0.016\\ \\text{M}$",
      "$0.0032\\ \\text{M}$",
      "$0.048\\ \\text{M}$",
      "$0.080\\ \\text{M}$"
    ],
    "correctAnswer": 3,
    "explanation": "Mn goes from +7 to +2, gaining 5 electrons, while each Fe²⁺ loses 1, so 5 Fe²⁺ react per MnO₄⁻. Moles of Fe²⁺ are $5 \\times (0.020)(0.0200) = 2.0 \\times 10^{-3}$, and dividing by 0.0250 L gives 0.080 M. Assuming a 1 : 1 ratio gives 0.016 M.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "Pure ammonia gas at 2.0 atm is sealed in a rigid container at constant temperature, where it slowly decomposes: 2NH₃(g) → N₂(g) + 3H₂(g). What is the total pressure in the container at the moment when exactly half of the ammonia has decomposed?",
    "options": [
      "$2.0\\ \\text{atm}$",
      "$3.0\\ \\text{atm}$",
      "$2.5\\ \\text{atm}$",
      "$4.0\\ \\text{atm}$"
    ],
    "correctAnswer": 1,
    "explanation": "Losing 1.0 atm of NH₃ produces 0.5 atm of N₂ and 1.5 atm of H₂, so the total is $1.0 + 0.5 + 1.5 = 3.0\\ \\text{atm}$. The answer 4.0 atm is the pressure after complete decomposition, and 2.5 atm leaves out the N₂.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "A 10.0 g sample of impure limestone contains CaCO₃ (100 g/mol) and unreactive silica. Strong heating drives the reaction CaCO₃ → CaO + CO₂ (44 g/mol) to completion, and the solid residue weighs 7.8 g. What was the mass percent of CaCO₃ in the original sample?",
    "options": [
      "22%",
      "78%",
      "28%",
      "50%"
    ],
    "correctAnswer": 3,
    "explanation": "The 2.2 g lost is CO₂, which is 0.050 mol, so the sample held 0.050 mol of CaCO₃, or 5.0 g, which is 50% of 10.0 g. The answer 22% reports the mass lost as if it were the carbonate itself, and 78% treats the whole residue as carbonate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "In a breath alcohol analyzer, acidic dichromate (Cr₂O₇²⁻) oxidizes ethanol (CH₃CH₂OH) to acetic acid (CH₃COOH) and is itself reduced to Cr³⁺. How many moles of dichromate ion are required to oxidize 3 mol of ethanol completely to acetic acid?",
    "options": [
      "$1\\ \\text{mol}$",
      "$2\\ \\text{mol}$",
      "$3\\ \\text{mol}$",
      "$4\\ \\text{mol}$"
    ],
    "correctAnswer": 1,
    "explanation": "The oxygen-bearing carbon goes from $-1$ in ethanol to $+3$ in acetic acid, so each ethanol loses 4 electrons and 3 mol lose 12. Each dichromate has two Cr atoms going from +6 to +3 and accepts 6 electrons, so 2 mol are needed. Counting only one chromium per dichromate gives 4 mol.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "A student mixes 100 mL of 0.30 M CaCl₂ with 100 mL of 0.20 M AgNO₃. Essentially all of the silver precipitates as AgCl, and the volumes are additive. What is the concentration of chloride ion remaining in the mixture?",
    "options": [
      "$0.20\\ \\text{M}$",
      "$0.050\\ \\text{M}$",
      "$0.40\\ \\text{M}$",
      "$0.30\\ \\text{M}$"
    ],
    "correctAnswer": 0,
    "explanation": "CaCl₂ supplies $2 \\times 0.030 = 0.060\\ \\text{mol}$ of Cl⁻, and 0.020 mol is removed by Ag⁺, leaving 0.040 mol in 0.200 L, which is 0.20 M. Forgetting the two chlorides per CaCl₂ gives 0.050 M, and forgetting that the volume doubled gives 0.40 M.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "A two-step synthesis proceeds as 2A → B, then B → C. The first step has an 80% yield and the second step has a 50% yield. Starting from 0.50 mol of A, what mass of C (120 g/mol) is obtained?",
    "options": [
      "$24\\ \\text{g}$",
      "$30\\ \\text{g}$",
      "$12\\ \\text{g}$",
      "$15\\ \\text{g}$"
    ],
    "correctAnswer": 2,
    "explanation": "The theoretical amount of B is 0.25 mol, and 80% of that is 0.20 mol. Half of that becomes C, so 0.10 mol forms, which is 12 g. The answer 24 g ignores the 2 : 1 ratio in the first step, and 30 g ignores both yields.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "Complete combustion of a gaseous hydrocarbon gives CO₂ and H₂O in a 1:1 mole ratio. At 546 K and 1.0 atm, the hydrocarbon gas has a density of 1.25 g/L. One mole of an ideal gas occupies 22.4 L at 273 K and 1.0 atm. How many moles of O₂ are needed to burn 1.0 mol of the hydrocarbon completely?",
    "options": [
      "$6.0\\ \\text{mol}$",
      "$3.0\\ \\text{mol}$",
      "$4.5\\ \\text{mol}$",
      "$9.0\\ \\text{mol}$"
    ],
    "correctAnswer": 0,
    "explanation": "Equal moles of CO₂ and H₂O mean an empirical formula of CH₂ (14 g/mol). At 546 K the molar volume doubles to 44.8 L, so the molar mass is 1.25 × 44.8 = 56 g/mol and the gas is C₄H₈, which burns as C₄H₈ + 6O₂ → 4CO₂ + 4H₂O. Using 22.4 L/mol gives 28 g/mol, C₂H₄, and only 3.0 mol of O₂.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-stoichiometry-mcat",
    "question": "A 0.90 g sample of an unidentified pure metal dissolves completely in excess hydrochloric acid and releases 0.050 mol of H₂ gas. The solution is then evaporated to dryness, and the metal is recovered entirely as its anhydrous chloride. Given that chlorine has a molar mass of 35.5 g/mol, what mass of metal chloride is recovered?",
    "options": [
      "$2.68\\ \\text{g}$",
      "$4.45\\ \\text{g}$",
      "$8.00\\ \\text{g}$",
      "$3.55\\ \\text{g}$"
    ],
    "correctAnswer": 1,
    "explanation": "Each H₂ released comes from 2 HCl, whose 2 Cl⁻ stay with the metal, so the chloride contains 0.10 mol of Cl (3.55 g) whatever the metal is. The chloride mass is 0.90 + 3.55 = 4.45 g. Using one Cl per H₂ gives 2.68 g, and 3.55 g leaves out the mass of the metal itself.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "For the unfolding of a small protein, $\\Delta H = +180\\ \\text{kJ/mol}$ and $\\Delta S = +600\\ \\text{J/(mol·K)}$, and both values are roughly constant with temperature. Which statement describes the protein in a patient with a body temperature of 310 K?",
    "options": [
      "$\\Delta G_{\\text{unfold}} = +6\\ \\text{kJ/mol}$; mostly folded",
      "$\\Delta G_{\\text{unfold}} = -6\\ \\text{kJ/mol}$; mostly folded",
      "$\\Delta G_{\\text{unfold}} = +6\\ \\text{kJ/mol}$; mostly unfolded",
      "$\\Delta G_{\\text{unfold}} = -6\\ \\text{kJ/mol}$; mostly unfolded"
    ],
    "correctAnswer": 3,
    "explanation": "$\\Delta G = 180 - (310)(0.600) = 180 - 186 = -6\\ \\text{kJ/mol}$, so unfolding is favorable and the unfolded form dominates. The protein is half unfolded at 300 K, and 310 K is above that point. Subtracting in the wrong order gives $+6\\ \\text{kJ/mol}$ and the mostly folded choice.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "The following enthalpy changes are known: C(s) + O₂(g) → CO₂(g), $\\Delta H = -394\\ \\text{kJ}$, and CO(g) + ½O₂(g) → CO₂(g), $\\Delta H = -283\\ \\text{kJ}$. When 1.0 mol of carbon burns completely in a limited supply of O₂, the only products are CO and CO₂, and 252.5 kJ of heat is released. How many moles of O₂ were consumed?",
    "options": [
      "$0.50\\ \\text{mol}$",
      "$0.64\\ \\text{mol}$",
      "$1.0\\ \\text{mol}$",
      "$0.75\\ \\text{mol}$"
    ],
    "correctAnswer": 3,
    "explanation": "Forming CO releases 394 − 283 = 111 kJ per mole of carbon. The observed 252.5 kJ is exactly midway between 111 and 394, so half the carbon became CO₂ and half became CO. The O₂ used is 0.50(1) + 0.50(½) = 0.75 mol. Stopping at the 0.50 mol of CO₂ formed, or dividing 252.5 by 394, gives the wrong options.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "Mixing 50 mL of 1.0 M HCl with 50 mL of 1.0 M NaOH, both at 22.0°C, in a foam cup raises the temperature by 6.5°C. The experiment is repeated with 100 mL of each of the same solutions in a larger foam cup of negligible heat capacity. What temperature rise is expected?",
    "options": [
      "$13.0\\ ^\\circ\\text{C}$",
      "$6.5\\ ^\\circ\\text{C}$",
      "$3.3\\ ^\\circ\\text{C}$",
      "$26.0\\ ^\\circ\\text{C}$"
    ],
    "correctAnswer": 1,
    "explanation": "Doubling both volumes doubles the moles neutralized and so doubles the heat released, but it also doubles the mass of solution that must be warmed. Since $\\Delta T = \\dfrac{q}{mc}$, the rise is unchanged at 6.5°C. The answer 13.0°C accounts for the extra heat but not for the extra mass.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "A metabolic step S → P has $\\Delta G^{\\circ\\prime} = +5.7\\ \\text{kJ/mol}$ at 298 K, where $2.3RT = 5.7\\ \\text{kJ/mol}$. In a living cell, downstream enzymes consume P fast enough to hold the ratio [P]/[S] at $1 \\times 10^{-3}$. What is $\\Delta G$ for the step under these cellular conditions?",
    "options": [
      "$+22.8\\ \\text{kJ/mol}$",
      "$-17.1\\ \\text{kJ/mol}$",
      "$-11.4\\ \\text{kJ/mol}$",
      "$+5.7\\ \\text{kJ/mol}$"
    ],
    "correctAnswer": 2,
    "explanation": "$\\Delta G = \\Delta G^{\\circ\\prime} + 2.3RT\\log Q = 5.7 + 5.7(-3) = -11.4\\ \\text{kJ/mol}$, so the step runs forward even though its standard free energy change is positive. The answer $-17.1$ leaves out the standard term, and $+22.8$ uses the wrong sign for the log term.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "Two gas-phase molecules combine to form a single gas-phase dimer, with no other products and no phase change. The dimerization is observed to be spontaneous under standard conditions at 298 K. Which statement about this reaction must be true?",
    "options": [
      "It is exothermic, and $K$ falls as $T$ rises",
      "It is exothermic, and $K$ rises as $T$ rises",
      "It is endothermic, and $K$ rises as $T$ rises",
      "It is endothermic, and $K$ falls as $T$ rises"
    ],
    "correctAnswer": 0,
    "explanation": "Two moles of gas become one, so $\\Delta S$ is negative, and the reaction can only be spontaneous if $\\Delta H$ is negative. For an exothermic reaction, heating shifts the equilibrium toward reactants and lowers $K$. A common error is to assume that higher temperature always raises $K$ because it raises the rate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "An ideal gas in a cylinder first expands isothermally while absorbing 500 J of heat from a reservoir. The cylinder is then insulated, and the gas is compressed adiabatically by 300 J of work done on it. What is the net change in the internal energy of the gas over both steps?",
    "options": [
      "$+800\\ \\text{J}$",
      "$+200\\ \\text{J}$",
      "$-200\\ \\text{J}$",
      "$+300\\ \\text{J}$"
    ],
    "correctAnswer": 3,
    "explanation": "The internal energy of an ideal gas depends only on temperature, so the isothermal step has $\\Delta U = 0$ (the 500 J of heat leaves as work). In the adiabatic step $q = 0$, so $\\Delta U = +300\\ \\text{J}$. The answer $+800\\ \\text{J}$ adds the absorbed heat without subtracting the work the gas did while expanding.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "In the gas-phase reaction X₂ + Y₂ → 2XY, the enthalpy change is $-100\\ \\text{kJ}$ per mole of X₂ consumed. The X-X bond energy is 200 kJ/mol and the Y-Y bond energy is 300 kJ/mol. What is the X-Y bond energy?",
    "options": [
      "$200\\ \\text{kJ/mol}$",
      "$300\\ \\text{kJ/mol}$",
      "$600\\ \\text{kJ/mol}$",
      "$250\\ \\text{kJ/mol}$"
    ],
    "correctAnswer": 1,
    "explanation": "$\\Delta H$ equals bonds broken minus bonds formed: $-100 = (200 + 300) - 2E$, so $2E = 600$ and $E = 300\\ \\text{kJ/mol}$. Using bonds formed minus bonds broken gives 200 kJ/mol, and forgetting that two X-Y bonds form gives 600 kJ/mol.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "In an insulated container, 100 g of ice at 0°C is added to 100 g of liquid water at 60°C. The heat of fusion of ice is 80 cal/g and the specific heat of liquid water is 1.0 cal/(g·°C). What is the final state of the mixture?",
    "options": [
      "0°C, with 75 g of ice remaining",
      "0°C, with all of the ice melted",
      "0°C, with 25 g of ice remaining",
      "30°C, with all of the ice melted"
    ],
    "correctAnswer": 2,
    "explanation": "Cooling the water to 0°C releases $100 \\times 1.0 \\times 60 = 6000\\ \\text{cal}$, which melts only $\\dfrac{6000}{80} = 75\\ \\text{g}$ of ice, so 25 g remains at 0°C. The 30°C answer averages the two temperatures and ignores the heat of fusion entirely.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "A pure liquid has a normal melting point of 300 K and an enthalpy of fusion of 6.0 kJ/mol; treat the enthalpy and entropy of fusion as independent of temperature. One mole of the liquid is supercooled to 250 K in contact with a large reservoir at 250 K, and it then freezes completely. What is the entropy change of the universe for this process?",
    "options": [
      "$-20\\ \\text{J/K}$",
      "$0\\ \\text{J/K}$",
      "$+24\\ \\text{J/K}$",
      "$+4\\ \\text{J/K}$"
    ],
    "correctAnswer": 3,
    "explanation": "The entropy of fusion is 6000/300 = 20 J/K, so the freezing system changes by −20 J/K. The 6000 J released enters surroundings at 250 K, raising their entropy by 6000/250 = +24 J/K. The total is +4 J/K, positive as required for a spontaneous change. Answering 0 treats freezing below the melting point as reversible, and −20 J/K counts the system alone.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-thermodynamics-mcat",
    "question": "The complete combustion of 1 mol of acetylene, C₂H₂(g), to CO₂(g) and H₂O(l) releases 1300 kJ of heat. The standard enthalpies of formation are $-394\\ \\text{kJ/mol}$ for CO₂(g) and $-286\\ \\text{kJ/mol}$ for H₂O(l). What is the standard enthalpy of formation of acetylene?",
    "options": [
      "$-226\\ \\text{kJ/mol}$",
      "$+226\\ \\text{kJ/mol}$",
      "$+620\\ \\text{kJ/mol}$",
      "$+512\\ \\text{kJ/mol}$"
    ],
    "correctAnswer": 1,
    "explanation": "One mole of C₂H₂ gives 2CO₂ and 1H₂O, so $-1300 = [2(-394) + (-286)] - \\Delta H_f$, which gives $\\Delta H_f = -1074 + 1300 = +226\\ \\text{kJ/mol}$. Counting only one CO₂ gives $+620$, and reversing products and reactants gives $-226$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "Initial rates were measured for the reaction A + B → C, which goes to completion.\n\n| Trial | [A] (M) | [B] (M) | Rate (M/s) |\n|---|---|---|---|\n| 1 | 0.10 | 0.10 | $2.0 \\times 10^{-3}$ |\n| 2 | 0.20 | 0.10 | $8.0 \\times 10^{-3}$ |\n| 3 | 0.40 | 0.20 | $6.4 \\times 10^{-2}$ |\n\nTrial 1 is allowed to continue at the same temperature. What is the reaction rate at the moment when half of the A initially present has been consumed?",
    "options": [
      "$1.0 \\times 10^{-3}\\ \\text{M/s}$",
      "$2.5 \\times 10^{-4}\\ \\text{M/s}$",
      "$5.0 \\times 10^{-4}\\ \\text{M/s}$",
      "$1.25 \\times 10^{-4}\\ \\text{M/s}$"
    ],
    "correctAnswer": 1,
    "explanation": "Trials 1 and 2 show second order in A. From trial 2 to 3, doubling A alone would give a factor of 4, and the observed factor is 8, so the reaction is first order in B. In trial 1, A and B are consumed 1:1, so both are 0.050 M at the half point and the rate is $(\\tfrac{1}{2})^2(\\tfrac{1}{2}) = \\tfrac{1}{8}$ of the initial rate. Forgetting that B also falls gives $5.0 \\times 10^{-4}$ M/s.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "A reaction follows a two-step mechanism. Step 1 is a fast, reversible equilibrium, A ⇌ B + C. Step 2 is slow: C + A → 2D. If the concentration of B is doubled by adding extra B while the concentration of A is held constant, the overall rate of formation of D will:",
    "options": [
      "Fall to half its original value",
      "Rise to twice its original value",
      "Fall to a quarter of its value",
      "Stay the same as it was before"
    ],
    "correctAnswer": 0,
    "explanation": "The slow step gives rate $= k_2[\\text{C}][\\text{A}]$, and the fast equilibrium gives $[\\text{C}] = \\dfrac{K_1[\\text{A}]}{[\\text{B}]}$, so rate $= \\dfrac{k_2K_1[\\text{A}]^2}{[\\text{B}]}$. Doubling B halves the rate. Saying the rate is unchanged assumes that a species absent from the slow step can never appear in the rate law.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "A drug is eliminated from the blood by first-order kinetics. A patient receives a single 80 mg intravenous dose, and 6 hours later 10 mg of the drug remains in the body. How much drug remained in the body 4 hours after the dose was given?",
    "options": [
      "$33\\ \\text{mg}$",
      "$40\\ \\text{mg}$",
      "$20\\ \\text{mg}$",
      "$30\\ \\text{mg}$"
    ],
    "correctAnswer": 2,
    "explanation": "Going from 80 mg to 10 mg is three half-lives, so the half-life is 2 hours. After 4 hours, two half-lives have passed and $80 \\to 40 \\to 20\\ \\text{mg}$ remains. The answer 33 mg assumes a constant loss of about 11.7 mg per hour, which would be zero-order elimination.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "An enzyme catalyzes the reversible reaction S ⇌ P. Compared with the uncatalyzed reaction at the same temperature, the enzyme increases the forward rate constant by a factor of $10^6$. What effect does the enzyme have on the rate constant of the reverse reaction, P → S?",
    "options": [
      "It decreases by a factor of $10^6$",
      "It increases by a factor of $10^3$",
      "It is unchanged by the enzyme",
      "It increases by a factor of $10^6$"
    ],
    "correctAnswer": 3,
    "explanation": "A catalyst lowers the transition state energy, which lowers the forward and reverse barriers by the same amount. Because $K = \\dfrac{k_f}{k_r}$ cannot change, $k_r$ must also rise by $10^6$. Saying the reverse constant is unchanged would mean the enzyme shifted the equilibrium constant, which no catalyst can do.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "The concentration of reactant A was 0.80 M, 0.40 M, 0.20 M and 0.10 M at 0 s, 10 s, 30 s and 70 s. If the experiment is repeated at the same temperature with an initial concentration of 1.60 M, how long will it take for the concentration of A to fall to 0.20 M?",
    "options": [
      "$35\\ \\text{s}$",
      "$30\\ \\text{s}$",
      "$40\\ \\text{s}$",
      "$50\\ \\text{s}$"
    ],
    "correctAnswer": 0,
    "explanation": "Successive half-lives of 10, 20 and 40 s double each time the concentration halves, which is second-order behavior with half-life inversely proportional to the starting concentration. From 1.60 M the half-lives are 5, 10 and 20 s, for a total of 35 s. Assuming a constant 10 s half-life gives 30 s, and adding one 10 s half-life to the original 30 s gives 40 s.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "For the decomposition of a compound A, a plot of $\\dfrac{1}{[\\text{A}]}$ against time is a straight line with a slope of $0.50\\ \\text{M}^{-1}\\text{s}^{-1}$. If the initial concentration of A is 0.50 M, how long does it take for the concentration to fall to 0.10 M?",
    "options": [
      "$0.80\\ \\text{s}$",
      "$3.2\\ \\text{s}$",
      "$16\\ \\text{s}$",
      "$4.0\\ \\text{s}$"
    ],
    "correctAnswer": 2,
    "explanation": "A linear plot of $\\dfrac{1}{[\\text{A}]}$ means second order, with $\\dfrac{1}{[\\text{A}]} = \\dfrac{1}{[\\text{A}]_0} + kt$. So $10 - 2 = 0.50t$ and $t = 16\\ \\text{s}$. The answer 3.2 s comes from using the first-order equation, $\\ln 5 = 0.50t$, and 0.80 s from the zero-order equation.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "In heat treatment of milk, the reaction that kills bacterial spores has an activation energy of 300 kJ/mol, and the reaction that destroys a vitamin has an activation energy of 100 kJ/mol. Raising the temperature from $T_1$ to $T_2$ makes the vitamin loss 10 times faster. By what factor does the spore-killing rate increase?",
    "options": [
      "30-fold",
      "1000-fold",
      "10-fold",
      "300-fold"
    ],
    "correctAnswer": 1,
    "explanation": "From the Arrhenius equation, $\\ln\\dfrac{k_2}{k_1}$ is proportional to $E_a$ for a given pair of temperatures. Tripling $E_a$ triples the logarithm, so the factor is $10^3 = 1000$. The answer 30-fold comes from multiplying the factor by 3 instead of raising it to the third power.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "On a reaction coordinate diagram for a two-step reaction, energies relative to the reactants are: first transition state $+60\\ \\text{kJ/mol}$, intermediate $+20\\ \\text{kJ/mol}$, second transition state $+50\\ \\text{kJ/mol}$, products $-30\\ \\text{kJ/mol}$. A catalyst that lowers only the second transition state by 15 kJ/mol would:",
    "options": [
      "Raise the overall rate and increase K",
      "Raise the overall rate but leave K fixed",
      "Make the overall reaction more exothermic",
      "Leave the overall rate nearly unchanged"
    ],
    "correctAnswer": 3,
    "explanation": "The first step has the larger barrier (60 kJ/mol, against $50 - 20 = 30\\ \\text{kJ/mol}$ for the second) and the highest transition state, so it limits the rate. Speeding up a step that is already fast changes little. Choosing a faster rate with fixed $K$ applies the general rule for catalysts without checking which step is rate-determining.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "An ester is hydrolyzed by OH⁻ that is present in large excess, so the ester concentration decays exponentially in every run. With 0.10 M OH⁻ the ester half-life is 40 s, and with 0.20 M OH⁻ it is 20 s. In 0.40 M OH⁻, how long will it take for the ester to fall to 25% of its initial concentration?",
    "options": [
      "$10\\ \\text{s}$",
      "$40\\ \\text{s}$",
      "$20\\ \\text{s}$",
      "$5\\ \\text{s}$"
    ],
    "correctAnswer": 2,
    "explanation": "The half-life halves when OH⁻ doubles, so the observed rate constant is proportional to [OH⁻] and the reaction is first order in each reactant. In 0.40 M OH⁻ the half-life is 10 s, and reaching 25% takes two half-lives, or 20 s. The answer 10 s stops at one half-life.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-kinetics-mcat",
    "question": "Dinitrogen pentoxide decomposes in a rigid, sealed flask at constant temperature: 2N₂O₅(g) → 4NO₂(g) + O₂(g). At a certain moment the partial pressure of N₂O₅ is falling at a rate of 0.20 atm/min. At what rate is the total pressure in the flask rising at that moment?",
    "options": [
      "$0.30\\ \\text{atm/min}$",
      "$0.50\\ \\text{atm/min}$",
      "$0.20\\ \\text{atm/min}$",
      "$0.60\\ \\text{atm/min}$"
    ],
    "correctAnswer": 0,
    "explanation": "For each 0.20 atm of N₂O₅ lost, 0.40 atm of NO₂ and 0.10 atm of O₂ form, so the net change is $0.40 + 0.10 - 0.20 = +0.30\\ \\text{atm/min}$. The answer 0.50 atm/min counts the products formed but forgets to subtract the reactant consumed.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "A 1.0 L buffer contains 0.30 mol of a weak acid HA ($\\text{p}K_a = 4.7$) and 0.30 mol of its sodium salt NaA. Solid NaOH (0.10 mol) is dissolved in the buffer with no change in volume. Using $\\log 2 = 0.3$, what is the final pH?",
    "options": [
      "4.4",
      "4.8",
      "5.0",
      "13.0"
    ],
    "correctAnswer": 2,
    "explanation": "The NaOH converts 0.10 mol of HA to A⁻, leaving 0.20 mol HA and 0.40 mol A⁻. Then $\\text{pH} = 4.7 + \\log\\dfrac{0.40}{0.20} = 5.0$. The answer 4.8 adds the base to A⁻ but forgets to remove it from HA, and 13.0 treats the NaOH as if no buffer were present.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "A 0.10 M solution of a monoprotic acid HA has a pH of 3.0. A technician needs a solution of the same acid with a pH of 4.0 and plans to prepare it by diluting 10 mL of the 0.10 M solution with pure water. To approximately what final volume should the 10 mL portion be diluted?",
    "options": [
      "$100\\ \\text{mL}$",
      "$320\\ \\text{mL}$",
      "$10\\ \\text{L}$",
      "$1.0\\ \\text{L}$"
    ],
    "correctAnswer": 3,
    "explanation": "A 0.10 M acid with [H⁺] = $10^{-3}$ M is weak, with $K_a \\approx 10^{-5}$. For a weak acid [H⁺] is about $\\sqrt{K_a C}$, so a 10-fold drop in [H⁺] needs a 100-fold drop in concentration: 10 mL diluted to 1.0 L. Diluting 10-fold to 100 mL would work only for a strong acid and gives a pH near 3.5 here.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "A 20.0 mL sample of a 0.10 M weak acid HA is titrated with 0.10 M NaOH. After 10.0 mL of NaOH has been added, the pH is 5.00. Using $\\log 7 = 0.85$, what is the pH at the equivalence point?",
    "options": [
      "9.00",
      "7.00",
      "5.15",
      "8.85"
    ],
    "correctAnswer": 3,
    "explanation": "At half-equivalence $\\text{pH} = \\text{p}K_a = 5.00$, so $K_b$ of A⁻ is $10^{-9}$. At equivalence the volume is 40.0 mL and $[\\text{A}^-] = 0.050\\ \\text{M}$, so $[\\text{OH}^-] = \\sqrt{5 \\times 10^{-11}} \\approx 7 \\times 10^{-6}\\ \\text{M}$, pOH is 5.15 and pH is 8.85. Forgetting the dilution to 0.050 M gives 9.00.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "The equilibrium N₂O₄(g) ⇌ 2NO₂(g) is established in a cylinder, with $[\\text{NO}_2] = 0.20\\ \\text{M}$. The volume of the cylinder is then suddenly doubled at constant temperature, and the system is allowed to reach equilibrium again. The new equilibrium concentration of NO₂ is:",
    "options": [
      "Somewhat above 0.20 M",
      "Between 0.10 and 0.20 M",
      "Exactly equal to 0.10 M",
      "Somewhat below 0.10 M"
    ],
    "correctAnswer": 1,
    "explanation": "Doubling the volume first drops NO₂ to 0.10 M, and then the system shifts toward the side with more gas moles, producing more NO₂. The shift only partly offsets the dilution, so the concentration ends between 0.10 M and 0.20 M. The answer above 0.20 M confuses a rise in moles of NO₂ with a rise in its concentration.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "A sugar exists in solution as three interconverting isomers. For A ⇌ B the equilibrium constant is 4.0, and for B ⇌ C it is 0.50. A solution of pure A comes to equilibrium, an enzyme then rapidly and irreversibly converts all of the C present into a product, and the enzyme is removed. After the remaining sugar re-equilibrates, what fraction of the original sugar molecules are isomer C?",
    "options": [
      "$\\dfrac{2}{7}$",
      "$\\dfrac{4}{49}$",
      "$\\dfrac{10}{49}$",
      "$\\dfrac{1}{7}$"
    ],
    "correctAnswer": 2,
    "explanation": "At equilibrium A : B : C = 1 : 4 : 2, so C is 2/7 of the sugar. The enzyme removes that 2/7, leaving 5/7 of the original molecules, which re-equilibrate to the same 1 : 4 : 2 ratio. C is then 2/7 of 5/7, or 10/49 of the original. Answering 2/7 forgets that the pool of sugar has shrunk.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "For HF, $K_a = 7 \\times 10^{-4}$, and for NH₃, $K_b = 2 \\times 10^{-5}$. A chemist dissolves the salt NH₄F in pure water at 25°C to make a 0.10 M solution. Which statement correctly describes the solution?",
    "options": [
      "Acidic, as NH₄⁺ is a stronger acid than F⁻ is a base",
      "Basic, as F⁻ is a stronger base than NH₄⁺ is an acid",
      "Basic, as HF is a stronger acid than NH₃ is a base",
      "Neutral, as the two hydrolysis reactions cancel out"
    ],
    "correctAnswer": 0,
    "explanation": "$K_a$ of NH₄⁺ is $\\dfrac{10^{-14}}{2 \\times 10^{-5}} = 5 \\times 10^{-10}$, and $K_b$ of F⁻ is $\\dfrac{10^{-14}}{7 \\times 10^{-4}} \\approx 1.4 \\times 10^{-11}$. The cation is the stronger of the two, so the solution is acidic. It is true that HF is stronger than NH₃, but that makes F⁻ the weaker conjugate, which points to an acidic solution, not a basic one.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "An amine drug crosses membranes only in its neutral, unprotonated form, and its conjugate acid has a $\\text{p}K_a$ of 9.4. The drug distributes between the cytosol (pH 7.4) and the interior of a lysosome (pH 5.4) until the neutral form has the same concentration on both sides of the lysosomal membrane. Compared with the cytosol, the total drug concentration inside the lysosome is then:",
    "options": [
      "About 100 times higher",
      "About 100 times lower",
      "About 2 times higher",
      "About the same value"
    ],
    "correctAnswer": 0,
    "explanation": "The ratio of protonated to neutral drug is $10^{\\text{p}K_a - \\text{pH}}$: 100 in the cytosol and 10 000 in the lysosome. With equal neutral concentrations, the totals are about 101 and 10 001 units, so the lysosome holds roughly 100 times more drug, trapped in its charged form. Choosing 100 times lower confuses the smaller neutral fraction with a smaller total.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "The autoionization of water, 2H₂O ⇌ H₃O⁺ + OH⁻, is endothermic. A sealed sample of pure water is warmed from 25°C to 60°C and its pH is measured with a meter calibrated at the higher temperature. Which result is expected at 60°C?",
    "options": [
      "A pH below 7, and an acidic solution",
      "A pH below 7, and a neutral solution",
      "A pH equal to 7, and a neutral solution",
      "A pH above 7, and a basic solution"
    ],
    "correctAnswer": 1,
    "explanation": "Heating an endothermic equilibrium raises $K_w$, so $[\\text{H}_3\\text{O}^+]$ rises above $10^{-7}\\ \\text{M}$ and the pH falls below 7. The water is still neutral because $[\\text{H}_3\\text{O}^+]$ and $[\\text{OH}^-]$ remain equal. Calling it acidic assumes that pH 7 marks neutrality at every temperature.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "A student mixes 50 mL of 0.30 M HCl with 50 mL of 0.10 M Ba(OH)₂. Both solutes are fully dissociated and the volumes are additive. Using $\\log 5 = 0.7$, what is the pH of the resulting mixture?",
    "options": [
      "1.3",
      "1.0",
      "0.7",
      "12.7"
    ],
    "correctAnswer": 0,
    "explanation": "There are 15 mmol of H⁺ and $2 \\times 5 = 10\\ \\text{mmol}$ of OH⁻, leaving 5 mmol of H⁺ in 100 mL, or 0.050 M, so $\\text{pH} = 2 - 0.7 = 1.3$. Counting only one hydroxide per Ba(OH)₂ leaves 10 mmol of H⁺ and gives a pH of 1.0.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-acid-base-equilibrium-mcat",
    "question": "Pure PCl₅ gas is placed in a rigid, evacuated flask at an initial pressure of 1.0 atm and held at constant temperature. It partly dissociates: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g). At equilibrium the total pressure in the flask is 1.5 atm. What is $K_p$ for the dissociation?",
    "options": [
      "0.25",
      "2.0",
      "0.50",
      "0.17"
    ],
    "correctAnswer": 2,
    "explanation": "If $x$ atm dissociates, the total pressure is $1.0 + x = 1.5$, so $x = 0.50\\ \\text{atm}$. Then $K_p = \\dfrac{(0.50)(0.50)}{0.50} = 0.50$. The answer 0.25 keeps the PCl₅ pressure at its initial 1.0 atm in the denominator.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "For CaF₂, $K_{sp} = 4 \\times 10^{-11}$. A technician adds excess solid CaF₂ to a 0.10 M solution of NaF, a fully soluble salt, and stirs until equilibrium is reached. What is the molar solubility of CaF₂ in this solution?",
    "options": [
      "$4 \\times 10^{-10}\\ \\text{M}$",
      "$1 \\times 10^{-9}\\ \\text{M}$",
      "$2 \\times 10^{-4}\\ \\text{M}$",
      "$4 \\times 10^{-9}\\ \\text{M}$"
    ],
    "correctAnswer": 3,
    "explanation": "The fluoride from NaF dominates, so $K_{sp} = s(0.10)^2$ and $s = \\dfrac{4 \\times 10^{-11}}{10^{-2}} = 4 \\times 10^{-9}\\ \\text{M}$. Dividing by 0.10 without squaring gives $4 \\times 10^{-10}$, and doubling the NaF concentration before squaring gives $1 \\times 10^{-9}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "Two sparingly soluble salts are compared at 25°C. Salt MX dissociates into M⁺ and X⁻ and has $K_{sp} = 1 \\times 10^{-10}$. Salt M₂Y dissociates into 2M⁺ and Y²⁻ and has $K_{sp} = 4 \\times 10^{-12}$. Which salt has the greater molar solubility in pure water, and by about what factor?",
    "options": [
      "MX, by a factor of about 25",
      "M₂Y, by a factor of about 10",
      "MX, by a factor of about 5",
      "M₂Y, by a factor of about 16"
    ],
    "correctAnswer": 1,
    "explanation": "For MX, $s = \\sqrt{10^{-10}} = 10^{-5}\\ \\text{M}$. For M₂Y, $4s^3 = 4 \\times 10^{-12}$, so $s = 10^{-4}\\ \\text{M}$, which is 10 times greater even though its $K_{sp}$ is smaller. Comparing the $K_{sp}$ values directly gives MX by a factor of 25, which ignores the different ion ratios.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "Silver nitrate is added slowly to a solution that is 0.010 M in Cl⁻ and 0.010 M in CrO₄²⁻. Take $K_{sp} = 1 \\times 10^{-10}$ for AgCl and $1 \\times 10^{-12}$ for Ag₂CrO₄, and ignore volume changes. What is the chloride concentration at the moment red Ag₂CrO₄ first begins to precipitate?",
    "options": [
      "$1 \\times 10^{-5}\\ \\text{M}$",
      "$1 \\times 10^{-8}\\ \\text{M}$",
      "$1 \\times 10^{-2}\\ \\text{M}$",
      "$1 \\times 10^{-6}\\ \\text{M}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ag₂CrO₄ begins to form when $[\\text{Ag}^+] = \\sqrt{\\dfrac{10^{-12}}{10^{-2}}} = 10^{-5}\\ \\text{M}$. AgCl has been precipitating since $[\\text{Ag}^+] = 10^{-8}\\ \\text{M}$, so now $[\\text{Cl}^-] = \\dfrac{10^{-10}}{10^{-5}} = 10^{-5}\\ \\text{M}$. The answer $10^{-2}$ assumes the salt with the smaller $K_{sp}$ precipitates first.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "Milk of magnesia is a suspension of Mg(OH)₂, for which $K_{sp} = 1 \\times 10^{-11}$. Excess solid Mg(OH)₂ is stirred into a solution that is buffered at pH 10.0 at 25°C. What is the concentration of Mg²⁺ in the solution at equilibrium?",
    "options": [
      "$1 \\times 10^{-7}\\ \\text{M}$",
      "$1 \\times 10^{-1}\\ \\text{M}$",
      "$1 \\times 10^{-3}\\ \\text{M}$",
      "$1 \\times 10^{-4}\\ \\text{M}$"
    ],
    "correctAnswer": 2,
    "explanation": "At pH 10 the buffer fixes $[\\text{OH}^-]$ at $10^{-4}\\ \\text{M}$, so $[\\text{Mg}^{2+}] = \\dfrac{10^{-11}}{(10^{-4})^2} = 10^{-3}\\ \\text{M}$. Dividing by $[\\text{OH}^-]$ only once gives $10^{-7}$, and using $[\\text{H}^+] = 10^{-10}$ in place of $[\\text{OH}^-]$ gives $10^{-1}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "A salt MX₂ has $K_{sp} = 4 \\times 10^{-9}$. Equal volumes of $2.0 \\times 10^{-3}\\ \\text{M}$ M(NO₃)₂ and $2.0 \\times 10^{-3}\\ \\text{M}$ NaX are mixed, and both of these salts are fully soluble. Does a precipitate of MX₂ form?",
    "options": [
      "Yes, since $Q = 8 \\times 10^{-9}$ is above $K_{sp}$",
      "No, since $Q = 1 \\times 10^{-9}$ is below $K_{sp}$",
      "Yes, since $Q = 1 \\times 10^{-6}$ is above $K_{sp}$",
      "No, since $Q = 2 \\times 10^{-9}$ is below $K_{sp}$"
    ],
    "correctAnswer": 1,
    "explanation": "Mixing equal volumes halves each concentration to $1.0 \\times 10^{-3}\\ \\text{M}$, so $Q = (10^{-3})(10^{-3})^2 = 1 \\times 10^{-9}$, which is less than $K_{sp}$. Using the undiluted concentrations gives $Q = 8 \\times 10^{-9}$ and the false conclusion that a precipitate forms.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "A student adds 0.10 mol of AgNO₃ and 0.10 mol of NaCl to 1.0 kg of water, and essentially all of the silver precipitates as AgCl. For water, $K_f = 1.86\\ ^\\circ\\text{C·kg/mol}$. By approximately how much is the freezing point of the liquid lowered?",
    "options": [
      "$0.74\\ ^\\circ\\text{C}$",
      "$0.19\\ ^\\circ\\text{C}$",
      "$0.56\\ ^\\circ\\text{C}$",
      "$0.37\\ ^\\circ\\text{C}$"
    ],
    "correctAnswer": 3,
    "explanation": "The precipitated AgCl is no longer dissolved, so only 0.10 mol of Na⁺ and 0.10 mol of NO₃⁻ remain, for 0.20 mol of particles per kilogram. Then $\\Delta T_f = 1.86 \\times 0.20 = 0.37\\ ^\\circ\\text{C}$. Counting all four ions as dissolved gives 0.74°C.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "For AgCl, $K_{sp} = 2 \\times 10^{-10}$, and for Ag⁺ + 2NH₃ ⇌ Ag(NH₃)₂⁺, $K_f = 2 \\times 10^{7}$. Excess solid AgCl is stirred into aqueous ammonia. Assuming the free NH₃ concentration stays at 1.0 M, what is the approximate molar solubility of AgCl in this solution?",
    "options": [
      "$6 \\times 10^{-2}\\ \\text{M}$",
      "$4 \\times 10^{-3}\\ \\text{M}$",
      "$1 \\times 10^{-5}\\ \\text{M}$",
      "$2 \\times 10^{-3}\\ \\text{M}$"
    ],
    "correctAnswer": 0,
    "explanation": "Adding the two reactions gives AgCl + 2NH₃ ⇌ Ag(NH₃)₂⁺ + Cl⁻ with $K = K_{sp}K_f = 4 \\times 10^{-3}$. Then $\\dfrac{s^2}{(1.0)^2} = 4 \\times 10^{-3}$ and $s \\approx 6 \\times 10^{-2}\\ \\text{M}$. Forgetting the square root gives $4 \\times 10^{-3}$, and $1 \\times 10^{-5}$ is the solubility in pure water.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "At the surface, a diver breathes air (80% N₂) at 1.0 atm. At depth, the diver breathes a gas mixture containing 50% N₂ at a total pressure of 4.0 atm. Compared with the surface, the equilibrium concentration of N₂ dissolved in the diver's blood at depth is greater by a factor of:",
    "options": [
      "4.0",
      "2.0",
      "2.5",
      "0.63"
    ],
    "correctAnswer": 2,
    "explanation": "By Henry's law, dissolved gas is proportional to its partial pressure. The N₂ partial pressure is 0.80 atm at the surface and $0.50 \\times 4.0 = 2.0\\ \\text{atm}$ at depth, a ratio of 2.5. The answer 4.0 uses total pressure and ignores the change in gas composition.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "A solution of Ba(OH)₂ is titrated with H₂SO₄ while a probe monitors the electrical conductivity of the mixture. Both solutes are strong electrolytes, and BaSO₄ is very insoluble. As acid is added up to and then well beyond the equivalence point, the conductivity will:",
    "options": [
      "Fall steadily, then stay near zero",
      "Stay nearly constant the whole time",
      "Rise steadily during the whole time",
      "Fall to nearly zero, then rise again"
    ],
    "correctAnswer": 3,
    "explanation": "Each addition of acid removes Ba²⁺ as solid BaSO₄ and OH⁻ as water, so at equivalence almost no ions remain and conductivity is near zero. Excess H₂SO₄ then adds new ions and conductivity climbs. Expecting constant conductivity assumes the reaction only swaps one set of dissolved ions for another, as in an HCl and NaOH titration.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-general-chemistry-solubility-ions-mcat",
    "question": "A salt MX, which dissolves as M⁺ and X⁻, has $K_{sp} = 1 \\times 10^{-6}$ at 50°C and $1 \\times 10^{-8}$ at 25°C. A saturated solution with no excess solid is prepared at 50°C, diluted with an equal volume of water at 50°C, and then cooled slowly to 25°C until equilibrium is reached. What percentage of the dissolved salt precipitates?",
    "options": [
      "90%",
      "80%",
      "0%",
      "50%"
    ],
    "correctAnswer": 1,
    "explanation": "The saturated solution at 50°C is $1 \\times 10^{-3}$ M, and dilution makes it $5 \\times 10^{-4}$ M. At 25°C the solubility is $1 \\times 10^{-4}$ M, so $4 \\times 10^{-4}$ M of the $5 \\times 10^{-4}$ M comes out: 80%. Ignoring the dilution gives 90%, and 0% assumes that a solution diluted below saturation at 50°C stays unsaturated when cooled.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "The imidazole ring of histidine contains two nitrogens: N-1 bears a hydrogen, and N-3 has no hydrogen and is double-bonded to a ring carbon. When imidazole is treated with dilute acid, the proton adds almost exclusively to N-3. Which statement best explains this selectivity?",
    "options": [
      "The N-1 lone pair lies in an sp³ orbital that is too hindered to react",
      "The N-3 lone pair is part of the six-electron aromatic π system",
      "The N-3 lone pair lies in an sp² orbital outside the aromatic π system",
      "The N-1 hydrogen bonds to N-3 and guides the incoming proton there"
    ],
    "correctAnswer": 2,
    "explanation": "The N-1 lone pair is in a p orbital and supplies two of the six aromatic π electrons, so protonating it would destroy aromaticity. The N-3 lone pair sits in an sp² orbital in the ring plane, is not part of the π system, and is free to accept a proton. The tempting error is to swap the roles of the two lone pairs.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "Three isomers of formula C₃H₇NO have similar dipole moments: propanamide (CH₃CH₂CONH₂), N-methylacetamide (CH₃CONHCH₃) and N,N-dimethylformamide (HCON(CH₃)₂). Their boiling points are 213 °C, 205 °C and 153 °C in some order. Which compound boils at 153 °C, and why?",
    "options": [
      "N,N-Dimethylformamide: it has no N–H bond to donate hydrogen bonds",
      "N,N-Dimethylformamide: it has the lowest molar mass of the three",
      "Propanamide: its two N–H bonds repel neighboring amide molecules",
      "N-Methylacetamide: its methyl group blocks the carbonyl oxygen"
    ],
    "correctAnswer": 0,
    "explanation": "All three are isomers with the same molar mass, so the difference comes from hydrogen bonding. The tertiary amide has no N–H bond, so it cannot donate hydrogen bonds to a neighbor and has the weakest intermolecular attraction. Choosing molar mass ignores that the three compounds share one formula.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "A synthetic route includes four separate steps: (1) a nitrile, R–C≡N, is converted to a primary amine, R–CH₂NH₂; (2) an alkene is converted to an epoxide; (3) an aldehyde is converted to a dimethyl acetal; (4) a secondary alcohol is converted to an alkyl chloride. In which steps does the oxidation state of carbon change?",
    "options": [
      "Steps 1 and 3 only",
      "Steps 2 and 4 only",
      "Steps 1, 2 and 4 only",
      "Steps 1 and 2 only"
    ],
    "correctAnswer": 3,
    "explanation": "In step 1 the carbon gains two C–H bonds (reduction), and in step 2 each alkene carbon gains a C–O bond (oxidation). An acetal carbon still has two C–O bonds like the aldehyde, and swapping C–O for C–Cl keeps one bond to an electronegative atom, so steps 3 and 4 are not redox. The common error is to count any change of heteroatom, as in step 4, as an oxidation or reduction.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "In an ordinary amide the nitrogen is planar and its lone pair overlaps with the carbonyl. In a rigid bicyclic lactam with the nitrogen at a bridgehead, the ring system holds the nitrogen lone pair at a right angle to the carbonyl π orbitals, so the two cannot overlap. Compared with an ordinary amide, how should this lactam differ in C=O stretching frequency, basicity of nitrogen, and rate of hydrolysis?",
    "options": [
      "Higher C=O frequency, more basic nitrogen, faster hydrolysis",
      "Lower C=O frequency, more basic nitrogen, faster hydrolysis",
      "Higher C=O frequency, less basic nitrogen, slower hydrolysis",
      "Lower C=O frequency, less basic nitrogen, slower hydrolysis"
    ],
    "correctAnswer": 0,
    "explanation": "Without lone-pair donation the carbonyl keeps its full double-bond character (higher frequency, like a ketone), the nitrogen lone pair stays localized (basic, like an amine), and the carbonyl carbon is more electrophilic, so water attacks faster. The tempting error is to get the direction of the IR shift backward: resonance donation is what lowers an amide C=O frequency, so removing it raises the frequency.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "A chemist measures the pKa values of phenol, 3-methoxyphenol and 4-methoxyphenol in water and obtains 9.6, 10.0 and 10.2, in some order. The methoxy group is attached through an electronegative oxygen that also carries lone pairs next to the ring. Which list places the three compounds in order from the lowest pKa to the highest pKa?",
    "options": [
      "4-Methoxyphenol, 3-methoxyphenol, phenol",
      "3-Methoxyphenol, phenol, 4-methoxyphenol",
      "3-Methoxyphenol, 4-methoxyphenol, phenol",
      "Phenol, 3-methoxyphenol, 4-methoxyphenol"
    ],
    "correctAnswer": 1,
    "explanation": "From the para position the methoxy oxygen donates a lone pair by resonance onto the same ring carbons that carry the phenoxide charge, which destabilizes the anion and makes 4-methoxyphenol the weakest acid (10.2). From the meta position that resonance donation cannot reach those carbons, so only the inductive withdrawal by oxygen operates and 3-methoxyphenol is slightly stronger than phenol (9.6). Treating methoxy as a donor at every position puts phenol first, and treating it as purely withdrawing puts phenol last.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "2-Nitrophenol and 4-nitrophenol are isomers. When a mixture is steam distilled, 2-nitrophenol passes over with the steam while 4-nitrophenol stays in the flask. 2-Nitrophenol also melts about 70 °C lower. Which explanation accounts for both observations?",
    "options": [
      "2-Nitrophenol is the stronger acid, so it ionizes in steam and its ions escape more easily",
      "4-Nitrophenol has no dipole moment, so its molecules pack into a tight nonpolar lattice",
      "2-Nitrophenol forms an internal hydrogen bond, so its molecules attract each other weakly",
      "4-Nitrophenol forms an internal hydrogen bond, so it cannot bond to passing water vapor"
    ],
    "correctAnswer": 2,
    "explanation": "In the ortho isomer the –OH and –NO₂ groups are adjacent, so the hydrogen bond forms within one molecule and is not available to hold neighbors together. The para isomer can only hydrogen-bond between molecules, which raises its melting point and lowers its volatility. Assigning the internal hydrogen bond to the para isomer ignores that its two groups are on opposite sides of the ring.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "An unknown compound has the formula C₅H₁₀O. It is not oxidized by pyridinium chlorochromate (PCC) in dichloromethane. Treatment with NaBH₄ followed by aqueous workup converts it to a secondary alcohol of formula C₅H₁₂O. Which compound is consistent with all of these results?",
    "options": [
      "3-Methylbutanal",
      "Pentan-3-one",
      "Cyclopentanol",
      "Tetrahydropyran"
    ],
    "correctAnswer": 1,
    "explanation": "Reduction by NaBH₄ to a secondary alcohol requires a ketone, and a ketone is not oxidized by PCC. The aldehyde would give a primary alcohol, cyclopentanol would be oxidized by PCC, and the cyclic ether would not react with NaBH₄. The tempting error is to pick the aldehyde because it is also a carbonyl compound that NaBH₄ reduces.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "4-Hydroxybutanoic acid, HOCH₂CH₂CH₂COOH, is warmed with a trace of strong acid. A neutral product of formula C₄H₆O₂ forms, and one equivalent of water is released. Unlike the starting material, the product does not produce bubbles with aqueous NaHCO₃. What is the product?",
    "options": [
      "A four-membered cyclic ester (lactone)",
      "A five-membered cyclic hemiacetal",
      "A four-membered cyclic acid anhydride",
      "A five-membered cyclic ester (lactone)"
    ],
    "correctAnswer": 3,
    "explanation": "Loss of water between the –OH and –COOH groups of one molecule is an intramolecular Fischer esterification. The ring contains the four carbons plus the alcohol oxygen, so it is five-membered. Counting only the four carbons and forgetting the ring oxygen leads to the four-membered answer.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "An active-site cysteine thiol has a pKa of 8.5, and only its thiolate form reacts with the alkylating agent iodoacetamide. A mutation places a positively charged residue nearby and lowers the thiol pKa to 6.5, without changing the reactivity of the thiolate itself. At pH 7.5, how does the rate of alkylation of the mutant compare with that of the wild-type enzyme?",
    "options": [
      "About 2 times faster",
      "About 100 times faster",
      "About 10 times slower",
      "About 10 times faster"
    ],
    "correctAnswer": 3,
    "explanation": "At pH 7.5 the wild-type thiol (pKa 8.5) has a thiolate to thiol ratio of 1:10, so about 1/11 is reactive; the mutant (pKa 6.5) has a ratio of 10:1, so about 10/11 is reactive. The rate rises by a factor of about 10. The tempting answer of 100 comes from converting the 2-unit pKa shift directly into a rate factor, which ignores that the mutant thiol is already nearly fully deprotonated.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-functional-groups-mcat",
    "question": "At 25 °C the ¹H NMR spectrum of N,N-dimethylformamide, HCON(CH₃)₂, shows two methyl singlets that merge into one above about 120 °C. When the amide is dissolved in a strong acid and fully protonated, the methyl groups still give two singlets at different chemical shifts, neither one split by an N–H hydrogen, and they no longer merge even at 150 °C. Which conclusion about the protonated amide is best supported?",
    "options": [
      "Oxygen is protonated, which raises the C–N double-bond character",
      "Nitrogen is protonated, which raises the C–N double-bond character",
      "Nitrogen is protonated, which frees rotation about the C–N bond",
      "Oxygen is protonated, which removes the C–N double-bond character"
    ],
    "correctAnswer": 0,
    "explanation": "Two methyl signals mean rotation about the C–N bond is slow, and a higher merging temperature means the barrier has risen. Protonation on oxygen makes the nitrogen lone pair donate even more strongly, giving a cation that is close to a full C=N double bond. Protonation on nitrogen would use up the lone pair, remove the double-bond character, make the methyls equivalent, and split their signal through coupling to the new N–H, none of which is seen.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "The pure R enantiomer of a compound has a specific rotation of −80°. A chemist dissolves 6.0 g of the R enantiomer and 2.0 g of the S enantiomer together in an achiral solvent and measures the specific rotation of the mixture under the same conditions. What value is expected?",
    "options": [
      "−60°",
      "−40°",
      "−20°",
      "+40°"
    ],
    "correctAnswer": 1,
    "explanation": "The 2.0 g of S cancels 2.0 g of R, leaving an excess of 4.0 g of R in 8.0 g, an enantiomeric excess of 50%. The rotation is 50% of −80°, or −40°. Using the mole fraction of R (75%) instead of the enantiomeric excess gives the wrong value of −60°.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "Dimethylcyclohexane has three constitutional isomers in which the two methyl groups are on different ring carbons: 1,2, 1,3 and 1,4. A student draws every stereoisomer of all three, treating the ring as flat because the chairs interconvert rapidly. Counting each enantiomer separately, how many stereoisomers exist in total, and how many of them are optically active when pure?",
    "options": [
      "8 stereoisomers; 4 are optically active",
      "9 stereoisomers; 6 are optically active",
      "12 stereoisomers; 8 are optically active",
      "6 stereoisomers; 0 are optically active"
    ],
    "correctAnswer": 0,
    "explanation": "The 1,2 and 1,3 isomers each have a meso cis form and a trans pair of enantiomers, for 3 stereoisomers and 2 active ones apiece. In the 1,4 isomer C1 and C4 are not stereocenters in the usual sense, because the two ring paths from each are identical; only cis and trans exist and both have a mirror plane. The total is 3 + 3 + 2 = 8, with 4 active. Giving the 1,4 isomer the same pattern as the others yields 9 and 6.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "(R)-2-Bromo-1-methoxypropane, CH₃CH(Br)CH₂OCH₃, reacts with NaCN in DMSO by a clean SN2 mechanism to give CH₃CH(CN)CH₂OCH₃. A student assumes that the product must be labeled S because SN2 reactions invert. Which statement correctly describes the product at the stereocenter?",
    "options": [
      "It is R: the geometry inverts, but –CN ranks below –CH₂OCH₃",
      "It is S: the geometry inverts, and –CN takes the rank that –Br had",
      "It is R: the geometry is retained, because –CN ranks below –Br",
      "It is racemic: cyanide attacks a planar cation from both faces"
    ],
    "correctAnswer": 0,
    "explanation": "SN2 always inverts the spatial arrangement. Bromine was priority 1, but –CN (carbon bonded to N, N, N) ranks below –CH₂OCH₃ (carbon bonded to O, H, H), so the new group takes priority 2 and the old priority 2 becomes priority 1. Inversion plus this swap of ranks returns the label R; assuming inversion always changes the letter gives S.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "In the Fischer projection of D-glucose, the –OH groups on C2, C3, C4 and C5 point right, left, right and right. Nitric acid oxidizes both C1 and C6 of an aldohexose to –COOH groups without disturbing any stereocenter. Four aldohexoses are oxidized this way, and exactly one of them gives an optically inactive diacid. Which sugar is it?",
    "options": [
      "D-Glucose itself",
      "The C2 epimer of D-glucose",
      "The C4 epimer of D-glucose",
      "The C5 epimer of D-glucose"
    ],
    "correctAnswer": 2,
    "explanation": "Once both ends are –COOH, the diacid is meso only if a mirror plane between C3 and C4 relates C2 to C5 and C3 to C4, which requires each pair to point the same way. The C4 epimer (right, left, left, right) meets this test; glucose (right, left, right, right), the C2 epimer (left, left, right, right) and the C5 epimer (right, left, right, left) do not. The C2 epimer is the trap: its pattern looks balanced, but its two halves are related by rotation, not reflection, so its diacid is still chiral.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "Four dimethylcyclohexane isomers are compared in their most stable chair conformations: cis-1,2, trans-1,3, cis-1,3 and cis-1,4. Assume each axial methyl group adds the same amount of strain. Which isomer is the most stable, and why?",
    "options": [
      "trans-1,3, because trans isomers keep both groups equatorial",
      "cis-1,4, because its methyl groups are farthest from each other",
      "cis-1,2, because a ring flip relieves both axial positions",
      "cis-1,3, because both methyl groups can be equatorial at once"
    ],
    "correctAnswer": 3,
    "explanation": "On a chair, axial positions alternate up and down around the ring, so two groups on the same face at C1 and C3 are either both axial or both equatorial. The cis-1,3 isomer therefore has a diequatorial chair, while the other three isomers listed must each keep one methyl axial. The error is to assume trans is always the diequatorial arrangement, which holds for 1,2 and 1,4 but not for 1,3.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "A single enantiomer of 3-hydroxybutan-2-one, CH₃COCH(OH)CH₃, is reduced with NaBH₄ under conditions that do not disturb the existing stereocenter, and hydride adds to both faces of the carbonyl. The crude butane-2,3-diol is then separated completely on an ordinary silica column, which is achiral, and each fraction is examined in a polarimeter. What is observed?",
    "options": [
      "One fraction, a racemic mixture that does not rotate light",
      "One fraction, a single stereoisomer that rotates light",
      "Two fractions, and both of them rotate light",
      "Two fractions, and only one of them rotates light"
    ],
    "correctAnswer": 3,
    "explanation": "Attack on the two faces gives two diols that differ only at the new stereocenter, so they are diastereomers and separate on achiral silica. Because the two carbons of butane-2,3-diol carry identical groups, the diol with opposite configurations at C2 and C3 is meso and inactive, while the one with matching configurations is a single chiral stereoisomer. The trap is the general rule that diastereomers made from an optically pure reactant are both optically active.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "A teaching lab places four samples, each at the same concentration in an achiral solvent, in a polarimeter. Each sample is chemically pure, but only one of the four gives a nonzero reading. Which sample is it?",
    "options": [
      "Pure (2R,3S)-2,3-dibromobutane",
      "Racemic trans-1,2-dimethylcyclopentane",
      "Pure (2R,3S)-2-bromo-3-chlorobutane",
      "Pure cis-1,2-dimethylcyclopentane"
    ],
    "correctAnswer": 2,
    "explanation": "With two different halogens, the two halves of the molecule are not mirror images, so the (2R,3S) compound has no internal mirror plane and is chiral. (2R,3S)-2,3-Dibromobutane and cis-1,2-dimethylcyclopentane are meso, and a racemic mixture cancels. The error is to read every (R,S) label as meso without checking that the two stereocenters carry identical groups.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "Natural L-threonine is (2S,3R)-2-amino-3-hydroxybutanoic acid. A synthesis yields a mixture of the (2S,3R) and (2S,3S) isomers. The chemist wants to know whether an ordinary silica column with an achiral solvent can separate them. Which statement is correct?",
    "options": [
      "They are diastereomers, so an achiral column can separate them",
      "They are enantiomers, so only a chiral column can separate them",
      "They are diastereomers, so only a chiral column can separate them",
      "They are enantiomers, so an achiral column can separate them"
    ],
    "correctAnswer": 0,
    "explanation": "The two isomers differ at C3 only, so they are diastereomers, not mirror images. Diastereomers have different physical properties, including polarity and adsorption to silica, so an achiral method works. A chiral column is needed only for enantiomers, which would require both centers to be inverted.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "In a tetrasubstituted alkene, one alkene carbon carries –CH=O and –CH₂Br, and the other alkene carbon carries –CH₂CH₂Br and –CH(CH₃)₂. The –CH=O and –CH(CH₃)₂ groups lie on the same side of the double bond. What is the configuration of the alkene, and which two groups have the higher priority on their respective carbons?",
    "options": [
      "E, because –CH₂Br and –CH(CH₃)₂ are the higher-priority groups",
      "Z, because –CH=O and –CH(CH₃)₂ are the higher-priority groups",
      "Z, because –CH₂Br and –CH₂CH₂Br are the higher-priority groups",
      "E, because –CH=O and –CH₂CH₂Br are the higher-priority groups"
    ],
    "correctAnswer": 0,
    "explanation": "Both groups on each carbon are attached through carbon, so the atoms on those carbons are compared, highest first. –CH₂Br (Br, H, H) beats –CH=O (O, O, H) because Br outranks O at the first point of difference, and –CH(CH₃)₂ (C, C, H) beats –CH₂CH₂Br (C, H, H) because the bromine is one atom too far away to count. The two winners are on opposite sides, so the alkene is E. Counting the doubled oxygen as outranking one bromine gives Z.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-stereochemistry-mcat",
    "question": "A solution of a pure enantiomer gives a polarimeter reading that could be either +30° or −150°, since the two analyzer positions are identical. The chemist dilutes the solution to exactly half its concentration and measures again in the same tube. Which new reading would show that the compound is levorotatory?",
    "options": [
      "+15°",
      "−75°",
      "−15°",
      "+60°"
    ],
    "correctAnswer": 1,
    "explanation": "Observed rotation is proportional to concentration, and an analyzer cannot tell apart readings that differ by 180°. A true rotation of +30° would become +15°, while a true rotation of −150° would become −75°. Halving the apparent +30° without considering the alternative leads to +15°, the reading for a dextrorotatory sample.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "The reaction of an alkyl chloride, RCl, with NaOH in aqueous ethanol gives the initial rates below.\n\n| Trial | [RCl] (M) | [OH⁻] (M) | Rate (M/s) |\n|---|---|---|---|\n| 1 | 0.10 | 0.10 | $2.0 \\times 10^{-5}$ |\n| 2 | 0.20 | 0.10 | $4.0 \\times 10^{-5}$ |\n| 3 | 0.20 | 0.40 | $4.0 \\times 10^{-5}$ |\n\nWhich change would most increase the rate of substitution?",
    "options": [
      "Doubling the hydroxide concentration once more",
      "Replacing hydroxide with the better nucleophile HS⁻",
      "Switching the solvent to anhydrous acetone",
      "Replacing the chloride leaving group with iodide"
    ],
    "correctAnswer": 3,
    "explanation": "The rate doubles with [RCl] and ignores [OH⁻], so the mechanism is SN1 and the slow step is ionization. A better leaving group speeds ionization, while the identity or concentration of the nucleophile does not appear in the rate law. A less polar, aprotic solvent would slow carbocation formation; choosing it applies an SN2 rule to an SN1 reaction.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "trans-1-Chloro-2-methylcyclohexane is heated with sodium ethoxide in ethanol, and elimination occurs by the E2 mechanism only. The ring can flip freely between its two chair conformations during the reaction. Which alkene is the major product, and why?",
    "options": [
      "1-Methylcyclohexene, because the more substituted alkene always forms",
      "3-Methylcyclohexene, because C2 has no axial hydrogen anti to chlorine",
      "1-Methylcyclohexene, because ethoxide removes the more acidic hydrogen",
      "Methylenecyclohexane, because the methyl hydrogens are least hindered"
    ],
    "correctAnswer": 1,
    "explanation": "E2 on a cyclohexane needs the leaving group and the β-hydrogen both axial and anti. In the trans isomer, the chair with axial chlorine also has an axial methyl on C2, so the C2 hydrogen is equatorial and cannot be removed. Only the axial hydrogen on C6 is anti to chlorine, which places the double bond away from the methyl group.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "3,3-Dimethylbutan-2-ol, (CH₃)₃CCH(OH)CH₃, is heated with concentrated H₂SO₄. Dehydration proceeds by the E1 mechanism, and the product mixture is analyzed by gas chromatography to find the most abundant alkene. Which alkene is expected to be the major product?",
    "options": [
      "2,3-Dimethylbut-2-ene",
      "2,3-Dimethylbut-1-ene",
      "3,3-Dimethylbut-1-ene",
      "2-Methylpent-2-ene"
    ],
    "correctAnswer": 0,
    "explanation": "Loss of water gives a secondary carbocation next to a quaternary carbon, and a methyl shift converts it to a more stable tertiary carbocation. Loss of a proton then gives the tetrasubstituted alkene as the Zaitsev product. Picking 3,3-dimethylbut-1-ene ignores the rearrangement that E1 intermediates undergo.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "A chemist needs tert-butyl methyl ether, (CH₃)₃C–O–CH₃, and considers two routes. Route 1 combines sodium methoxide with 2-bromo-2-methylpropane. Route 2 combines potassium tert-butoxide with iodomethane. Both are run in a polar aprotic solvent. Which outcome is expected?",
    "options": [
      "Route 1 gives the ether; Route 2 gives mainly 2-methylpropene",
      "Both routes give the ether, but Route 1 is the faster of the two",
      "Route 2 gives the ether; Route 1 gives mainly 2-methylpropene",
      "Neither route gives the ether, since tert-butoxide is too bulky"
    ],
    "correctAnswer": 2,
    "explanation": "Ether formation here is an SN2 reaction, so the electrophile must be unhindered. Iodomethane has no β-hydrogens and cannot eliminate, so even a bulky alkoxide substitutes cleanly. A tertiary halide cannot undergo backside attack, and a strong base such as methoxide gives E2 elimination to the alkene instead.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "Iodomethane reacts with halide ions by the SN2 mechanism. In methanol, iodide reacts much faster than fluoride. In dimethyl sulfoxide (DMSO), the order reverses and fluoride is faster. Which explanation best accounts for the reversal?",
    "options": [
      "Methanol hydrogen-bonds tightly to small F⁻, while DMSO leaves anions poorly solvated",
      "DMSO hydrogen-bonds tightly to large I⁻, while methanol leaves anions poorly solvated",
      "Methanol stabilizes a carbocation for I⁻ attack, while DMSO favors a concerted path",
      "DMSO makes iodomethane a harder electrophile, which reacts only with small anions"
    ],
    "correctAnswer": 0,
    "explanation": "A protic solvent forms strong hydrogen bonds to small, charge-dense anions, so fluoride is caged and iodide is the better nucleophile. A polar aprotic solvent solvates cations but not anions, so nucleophilicity follows basicity and fluoride is faster. DMSO has no O–H or N–H bond, so it cannot hydrogen-bond to iodide.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "To compare steric effects, four alkyl bromides react separately with NaI in acetone under identical SN2 conditions: bromomethane, 1-bromobutane, 2-bromobutane and 1-bromo-2,2-dimethylpropane. The reactions are followed by the appearance of insoluble NaBr. Which substrate reacts most slowly, and why?",
    "options": [
      "2-Bromobutane: a secondary carbon is more hindered than any primary carbon can be",
      "Bromomethane: with no alkyl groups, its transition state is the least stabilized",
      "1-Bromobutane: its longer chain folds back and shields the carbon bearing bromine",
      "1-Bromo-2,2-dimethylpropane: the adjacent tert-butyl group blocks backside attack"
    ],
    "correctAnswer": 3,
    "explanation": "SN2 rates depend on crowding along the backside path, not only on the degree of the carbon. Three methyl groups on the neighboring carbon of the neopentyl bromide block the nucleophile so well that it reacts more slowly than a secondary halide. The rule that primary halides are always faster than secondary ones fails when the β-carbon is heavily branched.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "In warm water, 3-chlorobut-1-ene and 1-chlorobut-2-ene each undergo solvolysis. Both starting materials give the same mixture of two alcohols, but-3-en-2-ol and but-2-en-1-ol, in nearly the same ratio, and the rate does not depend on added hydroxide. Which explanation best accounts for this result?",
    "options": [
      "Both react by SN2, and water attacks either end of the double bond",
      "The two chlorides interconvert by a hydride shift before reacting",
      "Both ionize to the same resonance-delocalized allylic carbocation",
      "The two alcohols form as one product and then equilibrate in water"
    ],
    "correctAnswer": 2,
    "explanation": "Loss of chloride from either compound gives the same allylic cation, with positive charge shared between C1 and C3 of the three-carbon allyl unit. Water attacks either end, so both substrates give the same two alcohols. A direct SN2 reaction would give a different single alcohol from each chloride, not a common mixture.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "(R)-Butan-2-ol is treated with tosyl chloride and pyridine, and the isolated tosylate is then heated with sodium azide, NaN₃, in DMF. Neither step is run under conditions that favor ionization. What is the configuration of the 2-azidobutane product, and why?",
    "options": [
      "R: tosylation inverts the carbon, then azide attacks with a second inversion",
      "S: tosylation leaves the C–O bond intact, then azide attacks with inversion",
      "R: neither step breaks a bond to the stereocenter, so configuration is kept",
      "Racemic: the tosylate ionizes in DMF, and azide attacks a planar carbocation"
    ],
    "correctAnswer": 1,
    "explanation": "Tosylation takes place at oxygen, so the stereocenter is untouched and the tosylate is still R. Azide then displaces the tosylate by SN2 on a secondary carbon in a polar aprotic solvent, giving one inversion, and since azide takes the same top priority the label becomes S. Counting tosylation as an inversion gives a false double inversion.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "trans-1-Bromo-2-methylcyclohexane, in which the bromine and the methyl group are on opposite faces of the ring, is heated with sodium ethoxide in ethanol. The rate depends on the concentrations of both the alkyl bromide and the ethoxide. What is the major organic product of the reaction?",
    "options": [
      "1-Methylcyclohexene, the more substituted alkene",
      "Methylenecyclohexane, by loss of a methyl hydrogen",
      "cis-1-Ethoxy-2-methylcyclohexane, by backside attack",
      "3-Methylcyclohexene, the less substituted alkene"
    ],
    "correctAnswer": 3,
    "explanation": "The second-order rate with a strong base on a secondary halide means E2, which needs the bromine axial and a β-hydrogen axial on the opposite face. With bromine axial at C1, the trans methyl group occupies the axial position on C2, so the C2 hydrogen is equatorial and cannot be removed; only C6 has an axial hydrogen anti to bromine. Elimination therefore gives 3-methylcyclohexene. Choosing 1-methylcyclohexene applies the more-substituted-alkene rule without checking the geometry.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-sn1-sn2-e1-e2-mcat",
    "question": "2-Bromo-2-methylbutane is heated in ethanol with no added base, and alkenes form at a rate that is unchanged when a little sodium acetate is added. The experiment is repeated with (CH₃)₂CBr–CD₂CH₃, in which only the hydrogens on C3 are replaced by deuterium. C–D bonds break more slowly than C–H bonds. Compared with the unlabeled compound, what is expected?",
    "options": [
      "Same rate of bromide loss; a smaller share of 2-methylbut-2-ene",
      "Same rate of bromide loss; the same share of 2-methylbut-2-ene",
      "Slower bromide loss; a smaller share of 2-methylbut-2-ene",
      "Slower bromide loss; the same share of 2-methylbut-2-ene"
    ],
    "correctAnswer": 0,
    "explanation": "The rate ignores the base, so the slow step is ionization of the C–Br bond (E1) and deuterium on C3 does not change the rate. The carbocation then loses a proton in a fast step that decides the product: removing D from C3 gives 2-methylbut-2-ene, and removing H from a methyl gives 2-methylbut-1-ene. Slower C–D cleavage shifts the mixture toward the less substituted alkene. The trap is to say that no isotope effect on the rate means no effect at all.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Methyl 4-oxopentanoate, CH₃COCH₂CH₂COOCH₃, is subjected to four different reaction sequences, each carried out in the order listed. Which sequence gives a final product that both shows a C=O stretch in its IR spectrum and contains a stereocenter?",
    "options": [
      "LiAlH₄ in ether; then dilute aqueous acid",
      "Ethylene glycol with acid; LiAlH₄; then aqueous acid",
      "Ethylene glycol with acid; NaBH₄; then aqueous acid",
      "NaBH₄ in methanol; then neutral aqueous workup"
    ],
    "correctAnswer": 3,
    "explanation": "NaBH₄ reduces the ketone but not the ester, giving methyl 4-hydroxypentanoate, which keeps the ester C=O and has a new stereocenter at C4. LiAlH₄ alone reduces both groups (a stereocenter but no C=O). Protecting the ketone as an acetal and then using LiAlH₄ gives 5-hydroxypentan-2-one, and protecting it and then using NaBH₄ returns the keto compound; both have a C=O but no stereocenter. The trap is to assume the protecting-group route is always the one wanted.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Benzaldehyde and acetone are stirred with aqueous NaOH, and the mixture is heated until condensation is complete. One crossed product is isolated in high yield, with almost no self-condensation product. Which statement correctly describes how it forms?",
    "options": [
      "Benzaldehyde enolate attacks acetone, giving 4-phenylbut-3-en-2-one",
      "Acetone enolate attacks acetone, giving 4-methylpent-3-en-2-one",
      "Hydroxide attacks benzaldehyde, giving benzyl alcohol and benzoate",
      "Acetone enolate attacks benzaldehyde, giving 4-phenylbut-3-en-2-one"
    ],
    "correctAnswer": 3,
    "explanation": "Benzaldehyde has no α-hydrogens, so it cannot form an enolate and can only be the electrophile. Acetone supplies the enolate, which prefers the more reactive, less hindered aldehyde over another ketone, and heating dehydrates the aldol to the conjugated enone. Writing an enolate of benzaldehyde is the key error.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Fresh solutions of β-D-glucopyranose and of methyl β-D-glucopyranoside are prepared in neutral water. Over several hours, the optical rotation of the glucose solution drifts to a new constant value, while that of the methyl glucoside solution never changes. Which explanation is best?",
    "options": [
      "The glucoside is a hemiacetal, which opens too slowly to be seen in water",
      "The methyl group makes the glucoside achiral, so its rotation cannot change",
      "The glucoside is an acetal, which cannot open to the aldehyde without acid",
      "The glucoside is already at its anomeric equilibrium when it dissolves"
    ],
    "correctAnswer": 2,
    "explanation": "Mutarotation requires the ring to open to the free aldehyde and reclose, which a hemiacetal does readily in water. Replacing the anomeric –OH with –OCH₃ makes an acetal, which is stable in neutral and basic solution and is locked in the β form. The glucoside is still chiral; it simply cannot interconvert with its α anomer.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Cyclohexanone is mixed with a primary amine (conjugate acid pKa 8.0) in water buffered at pH 11. Spectroscopy shows that the ketone C=O signal fades within minutes, but the C=N signal of the imine grows in only over many hours. Which species accumulates in the meantime, and why does it react so slowly?",
    "options": [
      "The carbinolamine: too little acid is present to turn its –OH into water",
      "The ammonium ion: the protonated amine cannot attack the carbonyl carbon",
      "The iminium ion: too little base is present to remove its N–H proton",
      "The enamine: a primary amine loses an α-hydrogen faster than an N–H"
    ],
    "correctAnswer": 0,
    "explanation": "At pH 11 the amine is almost entirely in its free, nucleophilic form, so addition to the carbonyl is fast and the ketone signal fades. The next step, loss of water from the carbinolamine, needs the –OH to be protonated, and at high pH that step becomes the bottleneck. A protonated, unreactive amine explains slow imine formation at low pH, not at pH 11, where the ketone would not be consumed quickly if the amine could not attack.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "In water, carbonyl compounds exist in equilibrium with their hydrates (geminal diols). Four compounds are dissolved separately in water: acetone, acetaldehyde, trichloroacetaldehyde and acetophenone. Which has the largest fraction present as the hydrate, and why?",
    "options": [
      "Acetaldehyde: it has the least steric hindrance, since chlorine atoms are quite large",
      "Trichloroacetaldehyde: three chlorines withdraw electrons and destabilize the carbonyl",
      "Acetone: two methyl groups donate electrons and stabilize the hydrate that forms",
      "Acetophenone: the phenyl ring delocalizes charge and stabilizes the hydrate that forms"
    ],
    "correctAnswer": 1,
    "explanation": "Electron-withdrawing groups make the carbonyl carbon more electron poor and raise the energy of the C=O form, pushing the equilibrium toward the hydrate. Alkyl donation and conjugation with a phenyl ring stabilize the carbonyl and disfavor hydration. Steric size matters less here than the strong inductive effect of three chlorines.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "2-Methylcyclohexanone is added slowly to a slight excess of the strong, hindered base lithium diisopropylamide (LDA) in THF at −78 °C. After enolate formation is complete, iodomethane is added. Which product is the major one, and why?",
    "options": [
      "2,2-Dimethylcyclohexanone: the bulky base forms the more substituted, more stable enolate",
      "2,2-Dimethylcyclohexanone: the tertiary α-hydrogen is the most acidic hydrogen present",
      "2,6-Dimethylcyclohexanone: the enolates equilibrate, and the less substituted one is favored",
      "2,6-Dimethylcyclohexanone: the bulky base removes the less hindered α-hydrogen fastest"
    ],
    "correctAnswer": 3,
    "explanation": "A strong, bulky base at low temperature deprotonates irreversibly at the more accessible CH₂ side, giving the kinetic enolate, which is then methylated at C6. The more substituted enolate is the more stable one, but it forms only when the enolates can equilibrate, with a weaker base or higher temperature. Equilibration would therefore favor the 2,2 product, not the 2,6 product.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Four isomeric hydroxy acids of formula C₅H₁₀O₃ are each treated with aqueous chromic acid, and each isolated product, or recovered starting material, is then warmed gently in dilute acid. Only one of the four samples releases CO₂ during the warming step. Which hydroxy acid was that sample made from?",
    "options": [
      "4-Hydroxypentanoic acid",
      "3-Hydroxypentanoic acid",
      "3-Hydroxy-3-methylbutanoic acid",
      "5-Hydroxypentanoic acid"
    ],
    "correctAnswer": 1,
    "explanation": "Easy loss of CO₂ needs a carbonyl β to the carboxyl group, so that a six-membered cyclic transition state can form. Oxidizing the secondary alcohol of 3-hydroxypentanoic acid gives 3-oxopentanoic acid, a β-keto acid. 3-Hydroxy-3-methylbutanoic acid is the trap: its –OH is also on the β carbon, but it is tertiary and cannot be oxidized. The 4-hydroxy acid gives a γ-keto acid and the 5-hydroxy acid gives a 1,5-diacid, neither of which decarboxylates readily.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Ethyl acetate is hydrolyzed with NaOH in water enriched in ¹⁸O, so that the hydroxide ions carry the label. The reaction is stopped as soon as the ester is consumed, and the products are analyzed by mass spectrometry. Where is the ¹⁸O label found?",
    "options": [
      "In the acetate ion only, since the acyl C–O bond breaks",
      "In the ethanol only, since the alkyl C–O bond breaks",
      "In both products equally, since either C–O bond can break",
      "In neither product, since hydroxide only removes a proton"
    ],
    "correctAnswer": 0,
    "explanation": "Hydroxide adds to the carbonyl carbon to form a tetrahedral intermediate, which then expels ethoxide. The bond that breaks is between the carbonyl carbon and the ethoxy oxygen, so the ethanol keeps its original oxygen and the label stays in the acetate. Labeled ethanol would require an SN2 attack on the ethyl carbon, which does not occur.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "Optically pure (R)-3-methyl-3-phenylpentan-2-one, CH₃CO–C(CH₃)(C₆H₅)–CH₂CH₃, is stirred for a day in D₂O containing a little NaOD at room temperature. No carbon-carbon bonds are formed or broken. How many deuterium atoms does each recovered molecule carry, and is the recovered sample still optically active?",
    "options": [
      "Three deuteriums; the sample is still optically pure",
      "Three deuteriums; the sample is now racemic",
      "Five deuteriums; the sample is now racemic",
      "No deuterium; the sample is still optically pure"
    ],
    "correctAnswer": 0,
    "explanation": "Only hydrogens on carbons next to the carbonyl exchange through the enolate, and here those are the three hydrogens of the C1 methyl group. The other α-carbon, C3, is the stereocenter, but it has no hydrogen, so an enolate can never form toward it and its configuration is untouched. The trap is the rule that base racemizes an α stereocenter, which applies only when that carbon bears a hydrogen. The ethyl CH₂ is β to the carbonyl and does not exchange.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-carbonyls-mcat",
    "question": "A student mixes equimolar acetic acid and ethylamine in water at room temperature, expecting N-ethylacetamide. After an hour, no amide is detected. What is the main species present, and why did the amide fail to form?",
    "options": [
      "An unreacted mixture: the amine lone pair is delocalized and cannot attack or accept a proton",
      "Ethylammonium acetate: proton transfer leaves a non-nucleophilic cation and an unreactive anion",
      "A tetrahedral intermediate: it is stable in water and cannot expel hydroxide without heating",
      "Acetic anhydride: the acid condenses with itself faster than the amine can attack the carbonyl"
    ],
    "correctAnswer": 1,
    "explanation": "Acid-base reactions are much faster than acyl substitution, and with pKa values near 4.8 and 10.6 the proton transfer is essentially complete. The ammonium ion has no lone pair, and the carboxylate is a very poor electrophile with a poor leaving group, so substitution stops. Amides are made instead from activated derivatives such as acid chlorides, anhydrides or coupling reagents.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "Pentan-1-ol is heated with excess aqueous chromic acid until the starting material is consumed, and the organic product is purified. A student then records its IR spectrum to identify the functional group formed. Which set of absorptions is expected?",
    "options": [
      "Two weak bands near 2720 and 2820 cm⁻¹ and a strong band near 1725 cm⁻¹",
      "A broad band from 3200 to 3550 cm⁻¹ and no band from 1650 to 1800 cm⁻¹",
      "A very broad band from 2500 to 3300 cm⁻¹ and a strong band near 1710 cm⁻¹",
      "A strong band near 1740 cm⁻¹ and no absorption at all above 3000 cm⁻¹"
    ],
    "correctAnswer": 2,
    "explanation": "Aqueous chromic acid oxidizes a primary alcohol past the aldehyde to the carboxylic acid. A carboxylic acid shows a very broad O–H stretch that overlaps the C–H region, plus a C=O stretch near 1710 cm⁻¹. The aldehyde pattern is the tempting choice, but the aldehyde survives only with anhydrous reagents such as PCC.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "An ester of formula C₄H₈O₂ must be identified from among its isomers. Its ¹H NMR spectrum shows three signals: a singlet at 3.7 ppm (3 H), a quartet at 2.3 ppm (2 H) and a triplet at 1.1 ppm (3 H). Which compound is it?",
    "options": [
      "Methyl propanoate",
      "Ethyl acetate",
      "Propyl formate",
      "Isopropyl formate"
    ],
    "correctAnswer": 0,
    "explanation": "A 3 H singlet at 3.7 ppm is a methyl on oxygen, and a quartet at 2.3 ppm is a CH₂ next to a carbonyl and coupled to a methyl. Ethyl acetate has the same splitting pattern, but its quartet (OCH₂) would be near 4.1 ppm and its singlet (CH₃C=O) near 2.0 ppm. Matching multiplicity alone without checking the shifts leads to ethyl acetate.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "A hydrocarbon of formula C₈H₁₀ shows only two ¹H NMR signals: a singlet at 7.1 ppm (4 H) and a singlet at 2.3 ppm (6 H). Its ¹³C NMR spectrum shows exactly three signals. Which compound is it?",
    "options": [
      "1,2-Dimethylbenzene",
      "1,3-Dimethylbenzene",
      "Ethylbenzene",
      "1,4-Dimethylbenzene"
    ],
    "correctAnswer": 3,
    "explanation": "Only the para isomer has enough symmetry to make all four ring hydrogens equivalent and to give just three carbon environments: methyl, ring CH and ring carbon bearing methyl. The ortho isomer has four carbon environments and the meta isomer five. Ethylbenzene is excluded at once because an ethyl group would give a quartet and a triplet.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "The ¹H NMR spectrum of 2-aminoethanol, H₂NCH₂CH₂OH, is recorded in dry CDCl₃. A few drops of D₂O are added, the tube is shaken, and the spectrum is recorded again. Which description fits the second spectrum?",
    "options": [
      "Two triplets and two singlets, total 7 H",
      "Two triplets with a combined area of 4 H",
      "One singlet with a combined area of 4 H",
      "Two singlets with a combined area of 3 H"
    ],
    "correctAnswer": 1,
    "explanation": "The three hydrogens on N and O exchange with D₂O and vanish from the spectrum, leaving only the four C–H hydrogens. The two CH₂ groups are different, one next to N and one next to O, and each is split into a triplet by the two hydrogens on the neighboring carbon. Treating the two CH₂ groups as equivalent gives the single 4 H singlet.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "Bromine occurs as ⁷⁹Br and ⁸¹Br in nearly equal abundance. A chemist records the mass spectrum of 1,4-dibromobenzene, C₆H₄Br₂ (C = 12, H = 1). Which pattern of peaks is expected in the molecular ion region?",
    "options": [
      "Peaks at m/z 234, 236 and 238 in a 1:2:1 ratio",
      "Peaks at m/z 234 and 238 only, in a 1:1 ratio",
      "Peaks at m/z 234, 236 and 238 in a 9:6:1 ratio",
      "Peaks at m/z 234, 236 and 238 in a 1:1:1 ratio"
    ],
    "correctAnswer": 0,
    "explanation": "The C₆H₄ unit weighs 76, so the ions are 76 + 158 = 234, 76 + 160 = 236 and 76 + 162 = 238. Two bromines can be 79/79, 79/81, 81/79 or 81/81 with equal probability, and the mixed ion arises two ways, giving 1:2:1. The 9:6:1 pattern belongs to two chlorines, whose isotopes occur 3:1.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "A pigment with a long conjugated system absorbs strongly at 450 nm (blue) and at 650 nm (red), and absorbs little in between. A mutant organism makes a version of the pigment with a shorter conjugated system, and both absorption maxima move by about 150 nm. How do the original pigment and the mutant pigment appear in white light?",
    "options": [
      "Original appears green; mutant appears blue",
      "Original appears purple; mutant appears orange",
      "Original appears green; mutant appears red",
      "Original appears purple; mutant appears blue-green"
    ],
    "correctAnswer": 2,
    "explanation": "A pigment shows the light it does not absorb, so removing blue and red leaves green. Shorter conjugation widens the energy gap and moves both bands to shorter wavelengths, 300 nm (ultraviolet, invisible) and 500 nm (blue-green), and a compound that absorbs blue-green appears red. Moving the bands the wrong way puts one at 600 nm (orange) and gives blue; naming the absorbed colors instead of the transmitted ones gives the purple answers.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "The C=O stretch of ethyl acetate, CH₃COOCH₂CH₃, appears at 1740 cm⁻¹, while that of phenyl acetate, CH₃COOC₆H₅, appears at 1765 cm⁻¹. In phenyl acetate the ring is bonded to the ester oxygen, not to the carbonyl carbon. Which explanation best accounts for the higher C=O frequency of phenyl acetate?",
    "options": [
      "The phenyl ring is conjugated with the C=O, which gains single-bond character",
      "The phenyl group is heavier than ethyl, which raises the reduced mass of C=O",
      "The ring donates electrons to the ester oxygen, which then donates more to C=O",
      "The ring shares the ester oxygen lone pair, which then donates less to C=O"
    ],
    "correctAnswer": 3,
    "explanation": "Donation of the ester oxygen lone pair into the carbonyl gives C=O some single-bond character and lowers its frequency. In phenyl acetate the same lone pair is also delocalized into the ring, so less of it reaches the carbonyl, the C=O bond is stiffer, and the frequency rises. Each of the other choices would lower the frequency, and the conjugation answer also puts the ring on the wrong atom.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "4-Methylbenzaldehyde is reduced with NaBH₄ and worked up with water. A student compares the ¹H NMR spectra of the starting material and the product to confirm that the reaction went to completion. Which change is expected?",
    "options": [
      "A 1 H singlet near 10 ppm vanishes; a 3 H singlet near 2.3 ppm appears",
      "A 1 H singlet near 10 ppm vanishes; a 2 H signal near 4.6 ppm appears",
      "A 1 H singlet near 12 ppm vanishes; a 2 H signal near 4.6 ppm appears",
      "A 1 H singlet near 10 ppm moves to 7 ppm; no new signal appears at all"
    ],
    "correctAnswer": 1,
    "explanation": "The aldehyde hydrogen near 10 ppm is lost, and the new benzylic CH₂ attached to oxygen appears near 4.6 ppm, along with an exchangeable O–H signal. The 3 H singlet near 2.3 ppm is the ring methyl, which is present before and after. A signal near 12 ppm would belong to a carboxylic acid, not an aldehyde.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "A chemist checks a bottle of 1,1,2-trichloroethane, Cl₂CH–CH₂Cl, by recording its ¹H NMR spectrum. Considering both the splitting and the relative chemical shifts of the two kinds of hydrogen, which description of the spectrum is correct?",
    "options": [
      "A 1 H doublet downfield of a 2 H triplet",
      "A 2 H doublet downfield of a 1 H triplet",
      "A 1 H triplet downfield of a 2 H doublet",
      "A 1 H singlet downfield of a 2 H singlet"
    ],
    "correctAnswer": 2,
    "explanation": "The single CHCl₂ hydrogen has two neighbors and is a triplet; the two CH₂Cl hydrogens have one neighbor and are a doublet. The hydrogen on the carbon bearing two chlorines is more deshielded, so the triplet lies downfield. Assigning each signal the multiplicity that matches its own hydrogen count, instead of its neighbors, swaps the patterns.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organic-chemistry-spectroscopy-mcat",
    "question": "A compound of formula C₉H₁₀O has a strong IR band at 1690 cm⁻¹. Its ¹H NMR spectrum shows a multiplet from 7.4 to 8.0 ppm (5 H), a quartet at 3.0 ppm (2 H) and a triplet at 1.2 ppm (3 H). Which structure fits?",
    "options": [
      "1-Phenylpropan-1-one",
      "1-Phenylpropan-2-one",
      "3-Phenylpropanal",
      "4-Methylacetophenone"
    ],
    "correctAnswer": 0,
    "explanation": "Five aromatic hydrogens mean a monosubstituted ring, and a quartet and triplet mean an ethyl group; the quartet at 3.0 ppm puts the CH₂ next to a carbonyl, and 1690 cm⁻¹ fits a ketone conjugated with the ring. 1-Phenylpropan-2-one would show two singlets (CH₂ and CH₃) and an unconjugated C=O near 1715 cm⁻¹. The aldehyde would show a signal near 9.8 ppm.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "Benzoic acid (pKa 4.2), phenol (pKa 10.0), aniline (conjugate acid pKa 4.6) and naphthalene are dissolved in diethyl ether. A student extracts first with 1 M NaOH, then extracts the remaining ether layer with 1 M HCl. Which statement describes the final result, after both extractions?",
    "options": [
      "Benzoate and phenoxide share the first aqueous layer; naphthalene stays in ether",
      "Benzoate alone enters the first aqueous layer; phenol and naphthalene stay in ether",
      "Phenoxide and anilinium share the first aqueous layer; naphthalene stays in ether",
      "Benzoate and phenoxide share the first aqueous layer; aniline stays in the ether"
    ],
    "correctAnswer": 0,
    "explanation": "Hydroxide is a strong enough base to deprotonate both the carboxylic acid and the phenol, so both move into the first aqueous layer together. HCl then protonates aniline and carries it into the second aqueous layer, leaving only naphthalene in ether. Benzoate alone would be extracted only by a weak base such as NaHCO₃, which should have been used first.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "Benzoic acid, benzyl alcohol and toluene are separated by reverse-phase HPLC on a C18 column with a water-methanol mobile phase buffered at pH 7. The same mixture is also spotted on a normal-phase silica TLC plate developed in hexane-ethyl acetate. Which result is expected?",
    "options": [
      "Toluene elutes first from the column; toluene has the highest Rf",
      "Benzoic acid elutes first from the column; benzoic acid has the highest Rf",
      "Benzoic acid elutes first from the column; toluene has the highest Rf",
      "Toluene elutes first from the column; benzoic acid has the highest Rf"
    ],
    "correctAnswer": 2,
    "explanation": "In reverse phase the stationary phase is nonpolar, so the most polar solute, here the benzoate ion at pH 7, is retained least and elutes first. On polar silica the least polar compound, toluene, binds least and travels farthest. Applying the normal-phase rule to both systems leads to toluene eluting first from the C18 column.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "An equimolar liquid mixture of hexane (bp 69 °C) and toluene (bp 111 °C), which behaves as a nearly ideal solution, is heated slowly in a simple distillation apparatus at 1 atm. Which statement describes the start of the distillation?",
    "options": [
      "The pot boils at 69 °C; the distillate is pure hexane until all of it is gone",
      "The pot boils between 69 and 111 °C; the distillate is hexane-rich but impure",
      "The pot boils between 69 and 111 °C; the distillate matches the pot mixture",
      "The pot boils at 111 °C only; the distillate is toluene-rich but impure"
    ],
    "correctAnswer": 1,
    "explanation": "By Raoult's law each component contributes a partial pressure in proportion to its mole fraction, so the mixture reaches 1 atm at a temperature between the two boiling points. The vapor is enriched in the more volatile hexane but still contains toluene, which is why one simple distillation does not give a pure product when boiling points are this close. Treating the mixture as two liquids that boil one at a time gives the pure hexane answer.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A purified protein elutes from a size-exclusion column at 150 kDa. On SDS-PAGE without a reducing agent it runs as a single 150 kDa band. With β-mercaptoethanol added, it gives two bands, at 50 kDa and 25 kDa, in equal molar amounts. Which structure is most consistent with these data?",
    "options": [
      "Two 50 kDa and two 25 kDa chains held by noncovalent forces",
      "One 50 kDa and four 25 kDa chains joined by disulfide bonds",
      "Three 50 kDa chains, one of which is cleaved by the reductant",
      "Two 50 kDa and two 25 kDa chains joined by disulfide bonds"
    ],
    "correctAnswer": 3,
    "explanation": "SDS alone disrupts noncovalent contacts, so a complex that stays at 150 kDa in SDS must be held together covalently, and its separation by a reducing agent identifies disulfide bonds. Equal molar amounts of 50 and 25 kDa chains adding to 150 kDa require two of each. A noncovalent complex would already have fallen apart in the nonreducing SDS gel.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "Three proteins, X (pI 4.5), Y (pI 6.5) and Z (pI 9.0), are loaded at pH 7.0 onto a DEAE column, whose resin carries fixed positive charges. The column is then washed with a gradient of increasing NaCl concentration. In what order do the proteins leave the column?",
    "options": [
      "X first, then Y, then Z",
      "Y first, then X, then Z",
      "Z first, then Y, then X",
      "Z first, then X, then Y"
    ],
    "correctAnswer": 2,
    "explanation": "At pH 7.0, Z is below its pI and positively charged, so it is repelled by the resin and flows straight through. Y is just above its pI and weakly negative, so little salt releases it, while X is far above its pI, strongly negative, and elutes last. Reversing the charge rule, as if the resin were negative, gives the opposite order.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A size-exclusion column has an exclusion limit of 100 kDa: larger proteins cannot enter the pores of the beads. A mixture of three globular proteins of 30 kDa, 150 kDa and 300 kDa is applied. Which elution pattern is expected?",
    "options": [
      "The 150 and 300 kDa proteins elute together first; 30 kDa elutes later",
      "300 kDa elutes first, 150 kDa second and 30 kDa last, as three peaks",
      "30 kDa elutes first; the 150 and 300 kDa proteins elute together later",
      "30 kDa elutes first, 150 kDa second and 300 kDa last, as three peaks"
    ],
    "correctAnswer": 0,
    "explanation": "Proteins above the exclusion limit cannot enter any pores, so they all travel only through the volume between beads and leave together in the void volume. The 30 kDa protein enters the pores, follows a longer path, and elutes later. Expecting three resolved peaks ignores that size exclusion separates only proteins within the fractionation range of the beads.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A crude solid holds 9.0 g of product P and 1.0 g of impurity Q. Solubilities are in g per 100 mL.\n\n| Solvent | P at 25 °C | P at boiling | Q at 25 °C | Q at boiling |\n|---|---|---|---|---|\n| Ethanol | 0.4 | 18 | 10 | 40 |\n| Acetone | 20 | 45 | 0.2 | 0.4 |\n| Hexane | 0.2 | 15 | 0.1 | 14 |\n\nThe solid is dissolved in the minimum boiling solvent needed to dissolve all of P, then cooled to 25 °C. Which solvent gives the most pure crystalline P, and how much?",
    "options": [
      "Hexane; about 8.9 g",
      "Ethanol; about 9.0 g",
      "Ethanol; about 8.8 g",
      "Acetone; about 5.0 g"
    ],
    "correctAnswer": 2,
    "explanation": "Dissolving 9.0 g of P in boiling ethanol takes 50 mL; at 25 °C that volume holds 0.2 g of P, so 8.8 g crystallizes, while all 1.0 g of Q stays dissolved (50 mL can hold 5 g). Hexane would return slightly more P, but 60 mL of cold hexane holds only 0.06 g of Q, so most of the impurity crystallizes with the product. Acetone keeps 4 g of P in solution. Forgetting the P left in the cold solvent gives 9.0 g.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A weak acid HA (pKa 4.0) has a partition coefficient of 22 between ether and water for its neutral form (concentration of HA in ether divided by concentration of HA in water); the anion A⁻ does not enter ether. A 100 mL aqueous solution buffered at pH 5.0 holds 9.0 g of the acid in all its forms. It is extracted once with 100 mL of ether. About how much of the acid remains in the water?",
    "options": [
      "0.4 g",
      "3.0 g",
      "8.2 g",
      "4.5 g"
    ],
    "correctAnswer": 1,
    "explanation": "At pH 5.0, one unit above the pKa, the water layer holds A⁻ and HA in a 10:1 ratio, so only 1/11 of the acid in water is extractable HA. With equal volumes, the ether holds 22 × 1/11 = 2 times as much as the water, so one third of the total, 3.0 g, stays in the water. Ignoring ionization gives 9.0/23, about 0.4 g; treating the ionized 10/11 as fixed and unextractable gives about 8.2 g, which ignores that the buffer keeps converting A⁻ to HA as HA is removed.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A His-tagged protein is bound at pH 7.5 to a nickel affinity column through six consecutive histidine side chains (imidazole groups, pKa about 6), which coordinate Ni²⁺ through nitrogen lone pairs. Contaminants have been washed away. Which pair of buffer changes would each release the protein?",
    "options": [
      "Adding free imidazole, or raising the pH to 9.5",
      "Adding free imidazole, or lowering the pH to 4.5",
      "Adding 1 M NaCl, or lowering the pH to 4.5",
      "Adding 1 M NaCl, or raising the pH to 9.5"
    ],
    "correctAnswer": 1,
    "explanation": "Free imidazole competes with the histidine side chains for the nickel sites and displaces the protein. Lowering the pH below the side-chain pKa protonates the imidazole nitrogens, which removes the lone pair needed to coordinate the metal. High salt elutes proteins from ion-exchange resins, not from a metal coordination site.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-lab-separations-mcat",
    "question": "A 5 kb circular plasmid is cut with restriction enzymes and run on an agarose gel. Enzyme A alone gives one band at 5 kb. Enzyme B alone gives bands at 3 kb and 2 kb. The single A site lies inside the 3 kb fragment, 1 kb from one of the B sites. Which bands appear after digestion with both enzymes?",
    "options": [
      "Three bands, at 3 kb, 2 kb and 1 kb",
      "Three bands, at 2 kb, 1.5 kb and 1.5 kb",
      "Two bands, at 2 kb and 1 kb",
      "Two bands, at 4 kb and 1 kb"
    ],
    "correctAnswer": 2,
    "explanation": "Enzyme B makes a 3 kb and a 2 kb fragment, and enzyme A then cuts the 3 kb fragment into 1 kb and 2 kb pieces. The products are 2 kb, 2 kb and 1 kb, and the two 2 kb fragments run to the same position, so only two bands are seen. Listing 3, 2 and 1 kb forgets that the 3 kb fragment no longer exists once A has cut it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "A cohort study finds that coffee drinkers have twice the rate of a pancreatic disease as non-drinkers (relative risk 2.0). When the data are split by smoking status, the relative risk for coffee is 1.0 among smokers and 1.0 among nonsmokers. Which interpretation is best supported?",
    "options": [
      "Smoking is an effect modifier: coffee is harmful only when combined with it",
      "Coffee causes the disease: the crude relative risk is the unbiased estimate",
      "Stratifying caused selection bias: the subgroups are too small to show an effect",
      "Smoking is a confounder: it is linked to both coffee use and the disease"
    ],
    "correctAnswer": 3,
    "explanation": "When an association disappears within every level of a third variable, that variable explains the crude association: smokers drink more coffee and also get the disease more often. Effect modification would show different relative risks in the two strata, not the same null value in both. The crude estimate is the biased one here, not the stratified estimates.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "A screening test has 90% sensitivity and 90% specificity. It is used in a population of 1,000 people in which 10% have the disease. A patient from this population tests positive. What is the probability that this patient actually has the disease?",
    "options": [
      "90%",
      "50%",
      "81%",
      "10%"
    ],
    "correctAnswer": 1,
    "explanation": "Of 100 people with the disease, 90 test positive; of 900 without it, 10% or 90 also test positive. The positive predictive value is $\\dfrac{90}{90 + 90} = 50\\%$. Answering 90% confuses sensitivity, the chance of a positive test given disease, with the chance of disease given a positive test.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "Two randomized trials test the same drug. Trial A (10,000 patients) reports a relative risk of death of 0.80 with a 95% confidence interval of 0.70 to 0.92. Trial B (100 patients) reports 0.60 with a 95% confidence interval of 0.30 to 1.20. Which conclusion is justified?",
    "options": [
      "Only Trial A is significant at 0.05; Trial B is too imprecise to conclude",
      "Only Trial B is significant at 0.05; its relative risk is farther from 1",
      "Both are significant at 0.05; each relative risk estimate is below 1",
      "Neither is significant at 0.05; the two confidence intervals overlap"
    ],
    "correctAnswer": 0,
    "explanation": "A relative risk is significant at the 0.05 level only if its 95% confidence interval excludes 1. Trial A's interval does; Trial B's interval includes 1 because its small sample gives a wide interval, even though its point estimate looks stronger. Judging by the size of the point estimate alone ignores precision.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "Researchers compare 20 independent blood markers between a supplement group and a placebo group, testing each at α = 0.05 with no correction. One marker differs with p = 0.03, and the authors report that the supplement alters that marker. Which critique is most valid?",
    "options": [
      "A p-value of 0.03 means there is a 97% chance that the effect is real",
      "One significant marker out of 20 proves the other 19 were underpowered",
      "About one false positive is expected among 20 tests at this threshold",
      "The result is invalid because p-values below 0.05 need larger samples"
    ],
    "correctAnswer": 2,
    "explanation": "If the supplement did nothing, each test would still have a 5% chance of a false positive, so $20 \\times 0.05 = 1$ significant result is expected by chance alone. A single hit among 20 uncorrected tests is therefore weak evidence. A p-value is the probability of data this extreme if the null hypothesis is true, not the probability that the effect is real.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "A study measures systolic blood pressure in a random sample of 100 adults and finds a mean of 130 mmHg with a standard deviation of 20 mmHg. A reviewer asks that the 95% confidence interval for the population mean be narrowed to about 129 to 131 mmHg. Assuming the standard deviation stays the same, how many additional adults must be sampled?",
    "options": [
      "300",
      "400",
      "1,500",
      "1,600"
    ],
    "correctAnswer": 2,
    "explanation": "A 95% interval is about two standard errors on each side, so a margin of 1 mmHg needs a standard error of 0.5 mmHg. Since the standard error is $\\dfrac{20}{\\sqrt{n}}$, $\\sqrt{n} = 40$ and $n = 1{,}600$, which is 1,500 more than the 100 already sampled. The interval is now 130 ± 4, and the tempting error is to cut the margin by a factor of 4 with 4 times the sample (400); precision improves only with the square root of n.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "In a randomized trial of a new anticoagulant, 30% of patients in the drug arm stop treatment because of side effects, and the investigators analyze only those who completed treatment. The drug arm shows better outcomes than placebo. Which statement identifies the main flaw and its remedy?",
    "options": [
      "Dropouts reduce the sample size and power; recruit more patients per arm",
      "Dropouts break the balance from randomization; analyze by intention to treat",
      "Patients knew their assignment; add a double-blind design with placebo",
      "Completers recall outcomes better; switch to a prospective cohort design"
    ],
    "correctAnswer": 1,
    "explanation": "Randomization balances known and unknown prognostic factors only if everyone is analyzed in the group assigned. Patients who tolerate and finish a drug may be healthier than those who quit, so a completers-only analysis compares unlike groups. Intention-to-treat analysis keeps the original groups; adding patients would not remove the bias from selective dropout.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "A lab runs a PCR assay for a viral gene on a patient sample, a positive control containing viral DNA, and a negative control containing water. After gel electrophoresis, none of the three lanes shows a band. Which conclusion is justified?",
    "options": [
      "The run is invalid, and no conclusion about the patient can be drawn",
      "The patient is negative, since the negative control is also clean",
      "The patient is negative, since no lane shows any contamination",
      "The patient is positive, but the viral load is below detection"
    ],
    "correctAnswer": 0,
    "explanation": "The positive control should always give a band; its failure shows that the reaction itself did not work, for example because of a bad reagent or cycling error. With a failed assay, the absence of a band in the patient lane carries no information. A clean negative control only rules out contamination; it cannot show that the assay is able to detect the target.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "Across 200 adults, weekly exercise hours and resting heart rate show a linear relationship with a correlation coefficient of $r = -0.60$. No other variables were measured. Which statement is supported by this result alone?",
    "options": [
      "About 60% of the variance in heart rate is linked to exercise hours",
      "Each added hour of exercise lowers heart rate by 0.60 beats per minute",
      "About 36% of the variance in heart rate is linked to exercise hours",
      "Exercise causes about 60% of adults to have a lower resting heart rate"
    ],
    "correctAnswer": 2,
    "explanation": "The share of variance accounted for by a linear relationship is $r^2 = 0.36$, not the absolute value of r. The correlation coefficient has no units and is not the slope of the line, and an observational correlation cannot establish that exercise causes the lower heart rate. Reading r directly as a percentage is the common error.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "In a case-control study, 100 patients with a rare cancer and 100 matched controls are asked about past solvent exposure. Among the cases, 40 were exposed; among the controls, 20 were exposed. Which measure of association is appropriate, and what is its value?",
    "options": [
      "Relative risk, about 2.0",
      "Odds ratio, about 2.0",
      "Relative risk, about 2.7",
      "Odds ratio, about 2.7"
    ],
    "correctAnswer": 3,
    "explanation": "Case-control studies fix the number of cases, so incidence and relative risk cannot be calculated; the odds ratio is used. The odds of exposure are $\\dfrac{40}{60}$ in cases and $\\dfrac{20}{80}$ in controls, and their ratio is $\\dfrac{40 \\times 80}{60 \\times 20} \\approx 2.7$. Dividing 40 by 20 gives 2.0, which is a ratio of exposure proportions, not an odds ratio.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-research-methods-biostats-mcat",
    "question": "A student titrates five identical samples and records 24.9, 25.1, 25.0, 25.0 and 25.0 mL of titrant. The accepted value is 23.0 mL. Which description of the data and which corrective step are most appropriate?",
    "options": [
      "Precise but inaccurate; recalibrate the buret to remove systematic error",
      "Precise but inaccurate; run more trials to average out the random error",
      "Accurate but imprecise; recalibrate the buret to remove systematic error",
      "Accurate but imprecise; run more trials to average out the random error"
    ],
    "correctAnswer": 0,
    "explanation": "The values agree closely with each other, so they are precise, but all lie about 2 mL from the accepted value, so they are inaccurate. A consistent offset in one direction is systematic error, which comes from the method or instrument and is not reduced by averaging. More trials only shrink random scatter, which is already small here.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A small sample vial is dropped from rest down a tall evacuated tower. Sensors show that it covers the final $35\\ \\text{m}$ of its fall during the last $1\\ \\text{s}$ before reaching the bottom. Taking $g = 10\\ \\text{m/s}^2$, how fast was the vial moving as it passed the point halfway down the tower?",
    "options": [
      "$20\\ \\text{m/s}$",
      "$30\\ \\text{m/s}$",
      "$28\\ \\text{m/s}$",
      "$35\\ \\text{m/s}$"
    ],
    "correctAnswer": 2,
    "explanation": "An average speed of $35\\ \\text{m/s}$ over the last second means the vial was moving at $35\\ \\text{m/s}$ at $3.5\\ \\text{s}$, so the fall lasts $4\\ \\text{s}$ and the tower is $80\\ \\text{m}$ tall. After falling $40\\ \\text{m}$, $v = \\sqrt{2(10)(40)} \\approx 28\\ \\text{m/s}$. The tempting $20\\ \\text{m/s}$ is half the final speed, which is the speed at half the time, not at half the height.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A ball rolls off a horizontal lab bench at speed $v$ and strikes the floor with its velocity directed $45^\\circ$ below the horizontal. The experiment is repeated from the same bench with the launch speed doubled to $2v$. Ignoring air resistance, at approximately what angle below the horizontal does the ball now strike the floor?",
    "options": [
      "$27^\\circ$",
      "$22.5^\\circ$",
      "$45^\\circ$",
      "$63^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "The fall height is unchanged, so the vertical impact speed is still $v$ (it equaled the horizontal speed in the first trial). Now $\\tan\\theta = \\dfrac{v}{2v} = 0.5$, which gives about $27^\\circ$. Halving the angle to $22.5^\\circ$ assumes the angle itself, instead of its tangent, scales inversely with launch speed.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A car moving at a constant $20\\ \\text{m/s}$ passes a parked motorcycle officer. The officer starts from rest $1.0\\ \\text{s}$ later, accelerates at a constant $5\\ \\text{m/s}^2$ in the same direction until reaching a top speed of $30\\ \\text{m/s}$, and then holds that speed. How far from the officer's starting point does the officer draw level with the car?",
    "options": [
      "$160\\ \\text{m}$",
      "$180\\ \\text{m}$",
      "$200\\ \\text{m}$",
      "$240\\ \\text{m}$"
    ],
    "correctAnswer": 3,
    "explanation": "The officer needs $6\\ \\text{s}$ and $90\\ \\text{m}$ to reach $30\\ \\text{m/s}$, by which time the car, moving for $7\\ \\text{s}$, is at $140\\ \\text{m}$. The $50\\ \\text{m}$ gap closes at $10\\ \\text{m/s}$ in $5\\ \\text{s}$, so they meet $12\\ \\text{s}$ after the car passed, at $240\\ \\text{m}$. Setting $\\dfrac{1}{2}at^2 = vt$ ignores both the delay and the speed cap and gives $160\\ \\text{m}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A ball is thrown straight up from ground level at $20\\ \\text{m/s}$. Ignoring air resistance and taking $g = 10\\ \\text{m/s}^2$, what is the speed of the ball at the moment it has risen to half of its maximum height?",
    "options": [
      "$5\\ \\text{m/s}$",
      "$10\\ \\text{m/s}$",
      "$14\\ \\text{m/s}$",
      "$17\\ \\text{m/s}$"
    ],
    "correctAnswer": 2,
    "explanation": "Maximum height is $\\dfrac{v_0^2}{2g} = 20\\ \\text{m}$, so half height is $10\\ \\text{m}$, where $v^2 = 400 - 2(10)(10) = 200$ and $v \\approx 14\\ \\text{m/s}$. Choosing $10\\ \\text{m/s}$ assumes speed falls linearly with height, but speed falls linearly with time, and the ball spends less time covering the lower half.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A sober driver has a reaction time of $0.5\\ \\text{s}$. After drinking, the same driver's reaction time is $1.0\\ \\text{s}$. In both cases the car travels at $20\\ \\text{m/s}$ and, once the brakes are applied, slows at a constant $5\\ \\text{m/s}^2$. By what percentage does drinking increase the total stopping distance?",
    "options": [
      "25%",
      "50%",
      "100%",
      "20%"
    ],
    "correctAnswer": 3,
    "explanation": "Braking distance is $\\dfrac{v^2}{2a} = 40\\ \\text{m}$ in both cases, while reaction distance rises from $10\\ \\text{m}$ to $20\\ \\text{m}$. Total distance goes from $50\\ \\text{m}$ to $60\\ \\text{m}$, a 20% increase. The 100% choice doubles the whole stopping distance, although only the constant-speed reaction segment depends on reaction time.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A rescue boat that moves at $5\\ \\text{m/s}$ relative to the water must cross a $120\\ \\text{m}$ wide river and land at the point directly opposite its start. The current flows at $3\\ \\text{m/s}$ parallel to the banks. How long does the crossing take?",
    "options": [
      "$15\\ \\text{s}$",
      "$24\\ \\text{s}$",
      "$30\\ \\text{s}$",
      "$40\\ \\text{s}$"
    ],
    "correctAnswer": 2,
    "explanation": "To travel straight across, the boat must point partly upstream so that $3\\ \\text{m/s}$ of its speed cancels the current, leaving $\\sqrt{5^2 - 3^2} = 4\\ \\text{m/s}$ across the river. The time is $\\dfrac{120}{4} = 30\\ \\text{s}$. The $24\\ \\text{s}$ choice uses the full $5\\ \\text{m/s}$, which is correct only if the boat points straight across and lets itself drift downstream.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A cart on a straight track has a velocity that changes at a constant rate, as recorded below.\n\n| Time (s) | 0 | 2 | 4 | 6 |\n|---|---|---|---|---|\n| Velocity (m/s) | 12 | 4 | -4 | -12 |\n\nWhat total distance does the cart travel between $t = 0$ and $t = 6\\ \\text{s}$?",
    "options": [
      "$0\\ \\text{m}$",
      "$36\\ \\text{m}$",
      "$18\\ \\text{m}$",
      "$72\\ \\text{m}$"
    ],
    "correctAnswer": 1,
    "explanation": "The acceleration is $-4\\ \\text{m/s}^2$, so the cart stops at $t = 3\\ \\text{s}$ after moving $\\dfrac{1}{2}(12)(3) = 18\\ \\text{m}$ forward, then travels $18\\ \\text{m}$ back, for a distance of $36\\ \\text{m}$. The $0\\ \\text{m}$ choice is the displacement, which cancels because the cart returns to its starting point.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A sample tube sits $10\\ \\text{cm}$ from the axis of a centrifuge spinning at 6000 rpm. A second tube is placed $5\\ \\text{cm}$ from the axis of a centrifuge spinning at 12 000 rpm. Compared with the first tube, the centripetal acceleration of the second tube is larger by what factor?",
    "options": [
      "2",
      "1",
      "4",
      "8"
    ],
    "correctAnswer": 0,
    "explanation": "With rotation rate given, use $a = \\omega^2 r$: doubling $\\omega$ multiplies $a$ by 4 and halving $r$ multiplies it by $\\dfrac{1}{2}$, for a net factor of 2. The factor of 8 comes from using $a = \\dfrac{v^2}{r}$ while assuming the linear speed doubled, but $v = \\omega r$ is actually unchanged here.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A ball is thrown straight up at $10\\ \\text{m/s}$ from the edge of a roof that is $40\\ \\text{m}$ above the ground, and it misses the roof on the way down. Ignoring air resistance and taking $g = 10\\ \\text{m/s}^2$, how long after release does the ball reach the ground?",
    "options": [
      "$2.0\\ \\text{s}$",
      "$2.8\\ \\text{s}$",
      "$3.8\\ \\text{s}$",
      "$4.0\\ \\text{s}$"
    ],
    "correctAnswer": 3,
    "explanation": "Taking up as positive, $-40 = 10t - 5t^2$, so $t^2 - 2t - 8 = 0$ and $t = 4.0\\ \\text{s}$. The $3.8\\ \\text{s}$ choice adds the $1\\ \\text{s}$ rise time to the $2.8\\ \\text{s}$ needed to fall $40\\ \\text{m}$ from rest, but the ball falls from $45\\ \\text{m}$ after rising, which takes $3\\ \\text{s}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-kinematics-mcat",
    "question": "A pacing robot moves at constant speed along a $100\\ \\text{m}$ track. At the instant it crosses the start line, a sprinter starts from rest beside it, accelerates uniformly for $5.0\\ \\text{s}$, and then holds the speed she has reached. Both cross the finish line together, $12.5\\ \\text{s}$ after the start. What is the greatest distance by which the robot leads the sprinter during the race?",
    "options": [
      "$15\\ \\text{m}$",
      "$20\\ \\text{m}$",
      "$25\\ \\text{m}$",
      "$16\\ \\text{m}$"
    ],
    "correctAnswer": 3,
    "explanation": "The robot moves at $8\\ \\text{m/s}$. If the sprinter's top speed is $v$, then $\\dfrac{1}{2}v(5) + v(7.5) = 100$, so $v = 10\\ \\text{m/s}$ and $a = 2\\ \\text{m/s}^2$. The lead is greatest when her speed equals the robot's, at $t = 4\\ \\text{s}$: $32 - 16 = 16\\ \\text{m}$. Evaluating the gap at the end of her acceleration, $40 - 25 = 15\\ \\text{m}$, misses that she is already closing by then.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "To locate a patient's center of mass, a clinician lays the patient on a light rigid board supported by a scale under the head and a scale under the feet, $2.0\\ \\text{m}$ apart. With the board's weight zeroed out, the head scale reads $300\\ \\text{N}$ and the foot scale reads $500\\ \\text{N}$. How far from the feet is the center of mass?",
    "options": [
      "$1.00\\ \\text{m}$",
      "$1.20\\ \\text{m}$",
      "$1.25\\ \\text{m}$",
      "$0.75\\ \\text{m}$"
    ],
    "correctAnswer": 3,
    "explanation": "The patient weighs $800\\ \\text{N}$. Taking torques about the foot support, $300(2.0) = 800x$, so $x = 0.75\\ \\text{m}$ from the feet, closer to the scale with the larger reading. The $1.25\\ \\text{m}$ choice is the distance from the head, which results from taking torques about the wrong support.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $5\\ \\text{kg}$ crate is pushed up a ramp inclined at $37^\\circ$ ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$) by a force that is directed horizontally, not parallel to the ramp. The coefficient of kinetic friction between crate and ramp is 0.5 and $g = 10\\ \\text{m/s}^2$. What magnitude of this horizontal force keeps the crate moving up the ramp at constant speed?",
    "options": [
      "$50\\ \\text{N}$",
      "$63\\ \\text{N}$",
      "$100\\ \\text{N}$",
      "$80\\ \\text{N}$"
    ],
    "correctAnswer": 2,
    "explanation": "A horizontal push has a component $0.8F$ up the ramp and a component $0.6F$ into the ramp, which raises the normal force to $40 + 0.6F$. Balance along the ramp: $0.8F = 30 + 0.5(40 + 0.6F)$, so $0.5F = 50$ and $F = 100\\ \\text{N}$. Dividing the $50\\ \\text{N}$ needed for a parallel push by $\\cos 37^\\circ$ gives $63\\ \\text{N}$ and misses the extra friction the push itself creates.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $2\\ \\text{kg}$ block and a $6\\ \\text{kg}$ block sit in contact on a frictionless table. In trial 1 a horizontal $16\\ \\text{N}$ force pushes on the $2\\ \\text{kg}$ block toward the other block. In trial 2 the same force pushes on the $6\\ \\text{kg}$ block toward the other block. What is the contact force between the blocks in each trial?",
    "options": [
      "$4\\ \\text{N}$, then $12\\ \\text{N}$",
      "$12\\ \\text{N}$, then $4\\ \\text{N}$",
      "$8\\ \\text{N}$, then $8\\ \\text{N}$",
      "$16\\ \\text{N}$, then $16\\ \\text{N}$"
    ],
    "correctAnswer": 1,
    "explanation": "Both trials give $a = \\dfrac{16}{8} = 2\\ \\text{m/s}^2$. The contact force is the only horizontal force on the block that is not being pushed, so it is $6(2) = 12\\ \\text{N}$ in trial 1 and $2(2) = 4\\ \\text{N}$ in trial 2. Choosing $16\\ \\text{N}$ both times assumes the applied force is passed along undiminished, which would leave the pushed block with no net force.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $70\\ \\text{kg}$ pilot flies a vertical circular loop of radius $500\\ \\text{m}$ and passes through the lowest point at $100\\ \\text{m/s}$. Taking $g = 10\\ \\text{m/s}^2$, the force the seat exerts on the pilot at the lowest point is what multiple of the pilot's weight?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "The centripetal acceleration is $\\dfrac{v^2}{r} = 20\\ \\text{m/s}^2$, directed upward at the bottom, so $N - mg = m(20)$ and $N = m(30) = 3mg$. The answer 2 sets the seat force equal to $\\dfrac{mv^2}{r}$ alone, forgetting that the seat must also support the pilot's weight.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A skydiver falls through air in which the drag force is proportional to the square of her speed. Her terminal speed is $60\\ \\text{m/s}$. Taking $g = 10\\ \\text{m/s}^2$, what is the magnitude of her acceleration at the instant her speed is $30\\ \\text{m/s}$?",
    "options": [
      "$2.5\\ \\text{m/s}^2$",
      "$5.0\\ \\text{m/s}^2$",
      "$10\\ \\text{m/s}^2$",
      "$7.5\\ \\text{m/s}^2$"
    ],
    "correctAnswer": 3,
    "explanation": "At terminal speed drag equals $mg$. At half that speed, drag is $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$ of $mg$, so the net force is $\\dfrac{3}{4}mg$ and $a = 7.5\\ \\text{m/s}^2$. The $5.0\\ \\text{m/s}^2$ choice treats drag as proportional to speed, making it half the weight at half the terminal speed.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "In a leg traction setup, a single rope attached to a hanging $5\\ \\text{kg}$ mass passes around a frictionless pulley fixed to the patient's foot. The two rope segments leaving the foot pulley each make a $60^\\circ$ angle with the axis of the leg, one above it and one below. Taking $g = 10\\ \\text{m/s}^2$, what net traction force acts along the leg?",
    "options": [
      "$50\\ \\text{N}$",
      "$25\\ \\text{N}$",
      "$87\\ \\text{N}$",
      "$100\\ \\text{N}$"
    ],
    "correctAnswer": 0,
    "explanation": "The tension is $50\\ \\text{N}$ everywhere in the rope. Each segment contributes $50\\cos 60^\\circ = 25\\ \\text{N}$ along the leg, and the perpendicular components cancel, giving $50\\ \\text{N}$. The $100\\ \\text{N}$ choice adds the two tensions as if both segments pulled straight along the leg.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $10\\ \\text{kg}$ crate rests on a level floor with a coefficient of static friction of 0.5. A worker pulls on it with a $40\\ \\text{N}$ force directed $37^\\circ$ above the horizontal ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$). Taking $g = 10\\ \\text{m/s}^2$, what is the magnitude of the friction force on the crate?",
    "options": [
      "$38\\ \\text{N}$",
      "$32\\ \\text{N}$",
      "$40\\ \\text{N}$",
      "$50\\ \\text{N}$"
    ],
    "correctAnswer": 1,
    "explanation": "The upward pull of $24\\ \\text{N}$ lowers the normal force to $76\\ \\text{N}$, so static friction can reach $38\\ \\text{N}$. The horizontal pull is only $32\\ \\text{N}$, so the crate stays put and friction equals $32\\ \\text{N}$. The $38\\ \\text{N}$ choice reports the maximum static friction, but static friction only matches the force it opposes.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $600\\ \\text{N}$ person balances on the ball of one foot. The foot acts as a lever: the floor pushes up on the ball of the foot $15\\ \\text{cm}$ in front of the ankle joint, and the Achilles tendon pulls straight up on the heel $5\\ \\text{cm}$ behind the joint. Neglecting the foot's weight, what force does the tibia exert downward on the ankle joint?",
    "options": [
      "$600\\ \\text{N}$",
      "$1200\\ \\text{N}$",
      "$1800\\ \\text{N}$",
      "$2400\\ \\text{N}$"
    ],
    "correctAnswer": 3,
    "explanation": "Torques about the ankle give $T(5) = 600(15)$, so the tendon pulls up with $1800\\ \\text{N}$. Vertical force balance then requires the tibia to push down with $1800 + 600 = 2400\\ \\text{N}$. The $1800\\ \\text{N}$ choice stops at the tendon force, and $600\\ \\text{N}$ assumes the joint carries only body weight.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "A $2\\ \\text{kg}$ block on a frictionless $30^\\circ$ incline is connected by a light string to a second $2\\ \\text{kg}$ block hanging freely. The string runs parallel to the incline, passes over an ideal pulley at the top, and then hangs vertically. The blocks are released from rest. Taking $g = 10\\ \\text{m/s}^2$, what is the magnitude of the total force the string exerts on the pulley while they move?",
    "options": [
      "$15\\ \\text{N}$",
      "$26\\ \\text{N}$",
      "$30\\ \\text{N}$",
      "$35\\ \\text{N}$"
    ],
    "correctAnswer": 1,
    "explanation": "The system accelerates at $\\dfrac{20 - 10}{4} = 2.5\\ \\text{m/s}^2$, so the tension is $20 - 2(2.5) = 15\\ \\text{N}$. The two string segments pull on the pulley along directions $60^\\circ$ apart, so the resultant is $2(15)\\cos 30^\\circ \\approx 26\\ \\text{N}$. Adding the tensions as if they were parallel gives $30\\ \\text{N}$, and using the hanging weight as the tension gives about $35\\ \\text{N}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-forces-newton-laws-mcat",
    "question": "On a dry day, the greatest speed at which a car can round a certain flat, unbanked curve without sliding is $20\\ \\text{m/s}$. Rain reduces the coefficient of static friction between the tires and the road to one quarter of its dry value. What is the greatest safe speed on the wet curve?",
    "options": [
      "$10\\ \\text{m/s}$",
      "$5\\ \\text{m/s}$",
      "$14\\ \\text{m/s}$",
      "$20\\ \\text{m/s}$"
    ],
    "correctAnswer": 0,
    "explanation": "Static friction supplies the centripetal force, so $\\mu_s mg = \\dfrac{mv^2}{r}$ and $v_{max} = \\sqrt{\\mu_s g r}$. Cutting $\\mu_s$ to one quarter halves the maximum speed to $10\\ \\text{m/s}$. The $5\\ \\text{m/s}$ choice scales speed directly with the friction coefficient, ignoring that the required force depends on $v^2$.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $2\\ \\text{kg}$ block is released from rest and slides $5\\ \\text{m}$ along a ramp inclined at $37^\\circ$ ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$), dropping $3\\ \\text{m}$ in height. The coefficient of kinetic friction is 0.25 and $g = 10\\ \\text{m/s}^2$. What is the block's kinetic energy at the bottom?",
    "options": [
      "$20\\ \\text{J}$",
      "$40\\ \\text{J}$",
      "$35\\ \\text{J}$",
      "$60\\ \\text{J}$"
    ],
    "correctAnswer": 1,
    "explanation": "Gravity supplies $mgh = 60\\ \\text{J}$. Friction is $0.25(20)(0.8) = 4\\ \\text{N}$ and removes $4(5) = 20\\ \\text{J}$ over the slide, leaving $40\\ \\text{J}$. The $35\\ \\text{J}$ choice uses the full weight as the normal force, giving a friction force of $5\\ \\text{N}$ and a loss of $25\\ \\text{J}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A cyclist and bicycle have a combined mass of $80\\ \\text{kg}$. Riding on level ground at a steady $10\\ \\text{m/s}$, the cyclist must supply $200\\ \\text{W}$, essentially all of it to overcome air drag, which is proportional to the square of the speed. Taking $g = 10\\ \\text{m/s}^2$, what power must the cyclist supply to ride at a steady $5\\ \\text{m/s}$ up a hill that rises $1\\ \\text{m}$ for every $20\\ \\text{m}$ of road?",
    "options": [
      "$25\\ \\text{W}$",
      "$200\\ \\text{W}$",
      "$300\\ \\text{W}$",
      "$225\\ \\text{W}$"
    ],
    "correctAnswer": 3,
    "explanation": "The drag force at $10\\ \\text{m/s}$ is $\\dfrac{200}{10} = 20\\ \\text{N}$, so at half the speed it is $5\\ \\text{N}$ and costs $25\\ \\text{W}$. The slope adds a force of $800 \\times \\dfrac{1}{20} = 40\\ \\text{N}$, which costs $200\\ \\text{W}$ at $5\\ \\text{m/s}$, for a total of $225\\ \\text{W}$. Halving the drag power to $100\\ \\text{W}$ treats power as proportional to speed, when it scales with the cube.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $1\\ \\text{kg}$ block is released from rest $0.40\\ \\text{m}$ above the top of a light vertical spring of force constant $100\\ \\text{N/m}$. The block lands on the spring and compresses it. Ignoring air resistance and taking $g = 10\\ \\text{m/s}^2$, what is the greatest speed the block reaches during its motion?",
    "options": [
      "$2.6\\ \\text{m/s}$",
      "$2.8\\ \\text{m/s}$",
      "$3.0\\ \\text{m/s}$",
      "$3.2\\ \\text{m/s}$"
    ],
    "correctAnswer": 2,
    "explanation": "The block keeps speeding up after touching the spring until the spring force equals its weight, at a compression of $\\dfrac{mg}{k} = 0.10\\ \\text{m}$. Energy from release to that point: $\\dfrac{1}{2}(1)v^2 = (1)(10)(0.50) - \\dfrac{1}{2}(100)(0.10)^2 = 4.5\\ \\text{J}$, so $v = 3.0\\ \\text{m/s}$. The speed at first contact, $\\sqrt{2(10)(0.40)} \\approx 2.8\\ \\text{m/s}$, is not the maximum.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $60\\ \\text{kg}$ hiker climbs a trail that gains $500\\ \\text{m}$ of elevation. Her muscles convert metabolic energy into mechanical work with an efficiency of 25%. Taking $g = 10\\ \\text{m/s}^2$ and counting only the work done against gravity, how much energy does her body release as heat during the climb?",
    "options": [
      "$900\\ \\text{kJ}$",
      "$75\\ \\text{kJ}$",
      "$300\\ \\text{kJ}$",
      "$1200\\ \\text{kJ}$"
    ],
    "correctAnswer": 0,
    "explanation": "Work against gravity is $60(10)(500) = 300\\ \\text{kJ}$, which is 25% of the metabolic input, so the input is $1200\\ \\text{kJ}$. The remaining $1200 - 300 = 900\\ \\text{kJ}$ appears as heat. The $1200\\ \\text{kJ}$ choice is the total energy expended, not the wasted portion.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $3\\ \\text{kg}$ cart starts from rest on a frictionless level track. A horizontal force on it rises linearly from zero to $30\\ \\text{N}$ over the first $2\\ \\text{m}$ of travel, then stays constant at $30\\ \\text{N}$ for the next $4\\ \\text{m}$. How far from its starting point is the cart when it reaches half of the speed it will have at the $6\\ \\text{m}$ mark?",
    "options": [
      "$1.5\\ \\text{m}$",
      "$2.25\\ \\text{m}$",
      "$3.0\\ \\text{m}$",
      "$3.5\\ \\text{m}$"
    ],
    "correctAnswer": 1,
    "explanation": "The total work is $\\dfrac{1}{2}(30)(2) + 30(4) = 150\\ \\text{J}$, so the final speed is $10\\ \\text{m/s}$. Half that speed means one quarter of the kinetic energy, $37.5\\ \\text{J}$. The rising part of the force supplies $30\\ \\text{J}$, and the remaining $7.5\\ \\text{J}$ takes $0.25\\ \\text{m}$ at $30\\ \\text{N}$. Taking half the work, $75\\ \\text{J}$, gives $3.5\\ \\text{m}$, but that is where the speed is about 71% of the final value.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $0.5\\ \\text{kg}$ pendulum bob on a light string is held with the string taut and horizontal, then released from rest. Ignoring air resistance and taking $g = 10\\ \\text{m/s}^2$, what is the tension in the string as the bob passes through the lowest point of its swing?",
    "options": [
      "$5\\ \\text{N}$",
      "$10\\ \\text{N}$",
      "$15\\ \\text{N}$",
      "$20\\ \\text{N}$"
    ],
    "correctAnswer": 2,
    "explanation": "Falling a height equal to the string length $L$ gives $v^2 = 2gL$, so the required centripetal force is $\\dfrac{mv^2}{L} = 2mg$. Tension must supply this and also support the weight: $T = 3mg = 15\\ \\text{N}$. The $10\\ \\text{N}$ choice equates tension with the centripetal force alone, and $5\\ \\text{N}$ equates it with the weight alone.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A hospital lift uses a pulley system in which four rope segments support a movable pulley block and the load. The bearings are essentially frictionless, but the movable block is heavy. A steady pull of $250\\ \\text{N}$ on the free end raises an $800\\ \\text{N}$ patient sling at constant speed. What is the efficiency of the same system when it raises an $1800\\ \\text{N}$ load at constant speed?",
    "options": [
      "90%",
      "75%",
      "80%",
      "100%"
    ],
    "correctAnswer": 0,
    "explanation": "Four segments at $250\\ \\text{N}$ support $1000\\ \\text{N}$, so the movable block weighs $200\\ \\text{N}$. With an $1800\\ \\text{N}$ load the system lifts $2000\\ \\text{N}$ in total, and the useful fraction of the work is $\\dfrac{1800}{2000} = 90\\%$. The trap is to compute 80% from the first lift and treat efficiency as a fixed property of the machine. Here the wasted work is lifting the block, which is a smaller share of a heavier load.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $60\\ \\text{kg}$ nurse stands in an elevator that rises $10\\ \\text{m}$ at constant speed. Taking $g = 10\\ \\text{m/s}^2$, what are the work done on the nurse by the normal force from the floor and the net work done on the nurse during the ride?",
    "options": [
      "$6000\\ \\text{J}$; $0\\ \\text{J}$",
      "$0\\ \\text{J}$; $6000\\ \\text{J}$",
      "$6000\\ \\text{J}$; $6000\\ \\text{J}$",
      "$0\\ \\text{J}$; $0\\ \\text{J}$"
    ],
    "correctAnswer": 0,
    "explanation": "At constant speed the normal force equals the $600\\ \\text{N}$ weight and acts along the upward displacement, so it does $+6000\\ \\text{J}$ while gravity does $-6000\\ \\text{J}$. Net work is zero, matching the zero change in kinetic energy. Saying the normal force does no work confuses this case with a surface that does not move.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "A $50\\ \\text{kg}$ bungee jumper steps off a platform attached to a cord with an unstretched length of $20\\ \\text{m}$ and a spring constant of $100\\ \\text{N/m}$. Treating the cord as an ideal spring once taut and taking $g = 10\\ \\text{m/s}^2$, how far below the platform is the jumper at the lowest point?",
    "options": [
      "$25\\ \\text{m}$",
      "$30\\ \\text{m}$",
      "$34\\ \\text{m}$",
      "$40\\ \\text{m}$"
    ],
    "correctAnswer": 3,
    "explanation": "At the lowest point all lost gravitational energy is stored in the cord: $500(20 + x) = \\dfrac{1}{2}(100)x^2$, so $x^2 - 10x - 200 = 0$ and $x = 20\\ \\text{m}$, for a total drop of $40\\ \\text{m}$. The $25\\ \\text{m}$ choice is where the cord force equals the weight, but the jumper is moving fastest there and continues downward.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-work-energy-power-mcat",
    "question": "At rest, the left ventricle pumps about $5\\ \\text{L}$ of blood per minute into the aorta against a mean pressure of roughly $12\\ \\text{kPa}$ above the filling pressure. Neglecting the kinetic energy given to the blood, which value best estimates the mechanical power output of the left ventricle?",
    "options": [
      "$1\\ \\text{W}$",
      "$60\\ \\text{W}$",
      "$1\\ \\text{kW}$",
      "$60\\ \\text{kW}$"
    ],
    "correctAnswer": 0,
    "explanation": "Power equals pressure times volume flow rate. The flow is $\\dfrac{5 \\times 10^{-3}\\ \\text{m}^3}{60\\ \\text{s}} \\approx 8.3 \\times 10^{-5}\\ \\text{m}^3\\text{/s}$, and multiplying by $1.2 \\times 10^4\\ \\text{Pa}$ gives about $1\\ \\text{W}$. The $60\\ \\text{W}$ choice fails to convert minutes to seconds, and $1\\ \\text{kW}$ fails to convert liters to cubic meters.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A $10\\ \\text{g}$ projectile moving horizontally at $400\\ \\text{m/s}$ embeds itself in a $1.99\\ \\text{kg}$ block of ballistic gel hanging at rest from long vertical cords. Taking $g = 10\\ \\text{m/s}^2$, to what maximum height above its starting level does the block swing?",
    "options": [
      "$0.40\\ \\text{m}$",
      "$0.20\\ \\text{m}$",
      "$2.0\\ \\text{m}$",
      "$40\\ \\text{m}$"
    ],
    "correctAnswer": 1,
    "explanation": "Momentum is conserved in the embedding collision: $0.01(400) = 2.0v$, so $v = 2\\ \\text{m/s}$. Energy is then conserved in the swing: $h = \\dfrac{v^2}{2g} = 0.20\\ \\text{m}$. The $40\\ \\text{m}$ choice sets the projectile's initial $800\\ \\text{J}$ equal to $mgh$, ignoring that nearly all of it is lost as heat and deformation in the collision.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A $0.5\\ \\text{kg}$ ball strikes a hard floor moving straight down at $6\\ \\text{m/s}$ and leaves moving straight up at $4\\ \\text{m/s}$. It is in contact with the floor for $0.05\\ \\text{s}$. Taking $g = 10\\ \\text{m/s}^2$, what average force does the floor exert on the ball during contact?",
    "options": [
      "$20\\ \\text{N}$",
      "$25\\ \\text{N}$",
      "$100\\ \\text{N}$",
      "$105\\ \\text{N}$"
    ],
    "correctAnswer": 3,
    "explanation": "The velocity change is $4 - (-6) = 10\\ \\text{m/s}$, so the average net force is $\\dfrac{0.5(10)}{0.05} = 100\\ \\text{N}$ upward. The net force is the floor force minus the $5\\ \\text{N}$ weight, so the floor exerts $105\\ \\text{N}$. The $20\\ \\text{N}$ choice subtracts the speeds, ignoring the reversal of direction.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A particle of mass $m$ moving at speed $v$ collides head-on and elastically with a stationary particle of mass $3m$, as when a neutron is slowed by a light nucleus in a moderator. What fraction of the incoming particle's kinetic energy is transferred to the heavier particle?",
    "options": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{9}{16}$"
    ],
    "correctAnswer": 2,
    "explanation": "Conserving momentum and kinetic energy gives the light particle a final velocity of $\\dfrac{m - 3m}{m + 3m}v = -\\dfrac{v}{2}$. It keeps $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$ of its kinetic energy, so $\\dfrac{3}{4}$ is transferred. The $\\dfrac{1}{4}$ choice reports the energy the light particle retains, not the amount handed over.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A nucleus of mass $100\\ \\text{u}$ at rest decays by emitting an alpha particle of mass $4\\ \\text{u}$, leaving a daughter nucleus of mass $96\\ \\text{u}$. Treating the decay as a non-relativistic two-body breakup, what is the ratio of the alpha particle's kinetic energy to the daughter's kinetic energy?",
    "options": [
      "$24:1$",
      "$1:1$",
      "$1:24$",
      "$576:1$"
    ],
    "correctAnswer": 0,
    "explanation": "Starting from rest, the fragments have equal and opposite momenta, and $KE = \\dfrac{p^2}{2m}$, so kinetic energy is inversely proportional to mass. The alpha gets $\\dfrac{96}{4} = 24$ times the daughter's energy. The $1:1$ choice confuses equal momentum with equal kinetic energy, and $576:1$ squares the mass ratio.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A $1500\\ \\text{kg}$ car traveling east and a $1000\\ \\text{kg}$ car traveling north collide at an intersection and lock together. The wreckage slides $40\\ \\text{m}$ in a straight line directed $53^\\circ$ north of east ($\\sin 53^\\circ = 0.8$, $\\cos 53^\\circ = 0.6$) before stopping. The coefficient of kinetic friction with the road is 0.5 and $g = 10\\ \\text{m/s}^2$. How fast was the northbound car moving just before the collision?",
    "options": [
      "$16\\ \\text{m/s}$",
      "$20\\ \\text{m/s}$",
      "$40\\ \\text{m/s}$",
      "$50\\ \\text{m/s}$"
    ],
    "correctAnswer": 2,
    "explanation": "The wreckage decelerates at $\\mu g = 5\\ \\text{m/s}^2$, so its initial speed is $\\sqrt{2(5)(40)} = 20\\ \\text{m/s}$ and its momentum is $(2500)(20) = 50\\,000\\ \\text{kg·m/s}$. The northward part, $0.8 \\times 50\\,000 = 40\\,000\\ \\text{kg·m/s}$, was carried entirely by the $1000\\ \\text{kg}$ car, giving $40\\ \\text{m/s}$. Taking the north component of the wreckage velocity, $16\\ \\text{m/s}$, forgets that the mass changes in the collision.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A $60\\ \\text{kg}$ person stands at one end of a $120\\ \\text{kg}$ canoe at rest on still water. The person walks $3.0\\ \\text{m}$ along the canoe toward the other end. Neglecting water resistance, how far does the person move relative to the water?",
    "options": [
      "$1.0\\ \\text{m}$",
      "$1.5\\ \\text{m}$",
      "$2.0\\ \\text{m}$",
      "$3.0\\ \\text{m}$"
    ],
    "correctAnswer": 2,
    "explanation": "With no external horizontal force, the center of mass stays fixed, so $60d_p = 120d_c$ with $d_p + d_c = 3.0\\ \\text{m}$. The canoe slides back $1.0\\ \\text{m}$ and the person advances $2.0\\ \\text{m}$ relative to the water. The $3.0\\ \\text{m}$ choice ignores the canoe's recoil, and $1.0\\ \\text{m}$ is the canoe's displacement.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "An open $4\\ \\text{kg}$ cart coasts at $3\\ \\text{m/s}$ on a frictionless level track. Rain falling straight down adds $2\\ \\text{kg}$ of water to the cart. Later, the rain stops and all the water drains out through a hole in the cart's floor. What is the cart's speed after the water collects, and then after it drains?",
    "options": [
      "$2\\ \\text{m/s}$, then $2\\ \\text{m/s}$",
      "$2\\ \\text{m/s}$, then $3\\ \\text{m/s}$",
      "$3\\ \\text{m/s}$, then $3\\ \\text{m/s}$",
      "$3\\ \\text{m/s}$, then $2\\ \\text{m/s}$"
    ],
    "correctAnswer": 0,
    "explanation": "The rain arrives with no horizontal momentum, so $4(3) = 6v$ and the cart slows to $2\\ \\text{m/s}$. The draining water leaves still moving horizontally at $2\\ \\text{m/s}$, carrying its share of momentum and exerting no horizontal force on the cart, so the speed stays $2\\ \\text{m/s}$. Expecting a return to $3\\ \\text{m/s}$ treats draining as the reverse of the inelastic capture.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A dispenser releases 50 pellets per second from rest $1.8\\ \\text{m}$ above the pan of a balance that has been zeroed with the empty pan in place. Each pellet has a mass of $0.02\\ \\text{kg}$ and comes to rest in the pan without bouncing. Taking $g = 10\\ \\text{m/s}^2$, what force does the balance register at the instant when $10\\ \\text{kg}$ of pellets has collected and more are still arriving?",
    "options": [
      "$6\\ \\text{N}$",
      "$106\\ \\text{N}$",
      "$100\\ \\text{N}$",
      "$112\\ \\text{N}$"
    ],
    "correctAnswer": 1,
    "explanation": "Pellets arrive at $\\sqrt{2(10)(1.8)} = 6\\ \\text{m/s}$ at a rate of $1\\ \\text{kg/s}$, so stopping them requires a steady force of $(1)(6) = 6\\ \\text{N}$. This adds to the $100\\ \\text{N}$ weight of the pellets already at rest, giving $106\\ \\text{N}$. Reading only the weight ignores the momentum the pan must absorb each second, and $112\\ \\text{N}$ would apply if the pellets rebounded at full speed.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A $2\\ \\text{kg}$ glider moving right at $6\\ \\text{m/s}$ on an air track strikes a stationary $4\\ \\text{kg}$ glider. Four students each report a different velocity for the $2\\ \\text{kg}$ glider just after the collision. Which reported velocity could be correct only if energy stored in the gliders, as in a compressed spring bumper, were released during the collision?",
    "options": [
      "$4\\ \\text{m/s}$ to the left",
      "$2\\ \\text{m/s}$ to the left",
      "$0\\ \\text{m/s}$ (at rest)",
      "$2\\ \\text{m/s}$ to the right"
    ],
    "correctAnswer": 0,
    "explanation": "Momentum fixes the $4\\ \\text{kg}$ glider's velocity in each case. A rebound at $4\\ \\text{m/s}$ requires the other glider to move at $5\\ \\text{m/s}$, for a total of $16 + 50 = 66\\ \\text{J}$, more than the initial $36\\ \\text{J}$. A rebound at $2\\ \\text{m/s}$ gives exactly $36\\ \\text{J}$ (elastic), and the other two give less. The error is to check only momentum, which every one of the four reports can satisfy.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-momentum-collisions-mcat",
    "question": "A loaded truck and a small car are moving with equal momentum on a level road. Identical constant braking forces are applied to each vehicle until it stops. How do the stopping times and stopping distances of the two vehicles compare?",
    "options": [
      "Equal times; equal distances traveled",
      "Car stops sooner; equal distances",
      "Equal times; the car travels farther",
      "Equal times; the truck travels farther"
    ],
    "correctAnswer": 2,
    "explanation": "Stopping time is $\\dfrac{\\Delta p}{F}$, which is the same for both. Stopping distance is $\\dfrac{KE}{F} = \\dfrac{p^2}{2mF}$, so the lighter car, which has more kinetic energy at equal momentum, travels farther. Choosing equal distances assumes equal momentum implies equal kinetic energy.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "A metal sample weighs $30\\ \\text{N}$ in air and has an apparent weight of $20\\ \\text{N}$ when fully submerged in water (density $1000\\ \\text{kg/m}^3$). A beaker of oil (density $800\\ \\text{kg/m}^3$) sits on a scale that reads $50\\ \\text{N}$. The sample, hanging from a thread, is lowered into the oil until it is fully submerged without touching the beaker. What does the scale read now?",
    "options": [
      "$50\\ \\text{N}$",
      "$60\\ \\text{N}$",
      "$80\\ \\text{N}$",
      "$58\\ \\text{N}$"
    ],
    "correctAnswer": 3,
    "explanation": "The buoyant force in water is $10\\ \\text{N}$, so in oil of 0.8 times the density it is $8\\ \\text{N}$. The oil pushes up on the sample with $8\\ \\text{N}$, so the sample pushes down on the oil with $8\\ \\text{N}$, and the scale reads $58\\ \\text{N}$. Reasoning that the thread carries the sample, so nothing changes, ignores this reaction force. Adding the full $30\\ \\text{N}$ would be right only if the sample rested on the bottom.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "Blood (density about $1000\\ \\text{kg/m}^3$) flows at $0.5\\ \\text{m/s}$ through a horizontal artery. A plaque narrows a short segment to half the normal diameter. Treating blood as an ideal fluid, how does the pressure inside the narrowed segment compare with the pressure in the normal segment?",
    "options": [
      "Lower by about $1900\\ \\text{Pa}$",
      "Higher by about $1900\\ \\text{Pa}$",
      "Lower by about $375\\ \\text{Pa}$",
      "Higher by about $375\\ \\text{Pa}$"
    ],
    "correctAnswer": 0,
    "explanation": "Halving the diameter cuts the area to one quarter, so continuity raises the speed to $2\\ \\text{m/s}$. Bernoulli then gives a drop of $\\dfrac{1}{2}(1000)(2^2 - 0.5^2) \\approx 1900\\ \\text{Pa}$. The $375\\ \\text{Pa}$ choice only doubles the speed, forgetting that area depends on the square of the diameter.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "Vasoconstriction reduces the radius of an arteriole by 20% while its length and the blood's viscosity stay the same. Assuming laminar flow that obeys Poiseuille's law, by approximately what factor must the pressure difference across the arteriole increase to keep the volume flow rate unchanged?",
    "options": [
      "1.3",
      "1.6",
      "2.0",
      "2.4"
    ],
    "correctAnswer": 3,
    "explanation": "Flow rate is proportional to $\\Delta P\\, r^4$, and $0.8^4 = (0.64)^2 \\approx 0.41$, so $\\Delta P$ must rise by $\\dfrac{1}{0.41} \\approx 2.4$. The 1.6 choice uses $\\dfrac{1}{0.8^2}$, as if flow depended only on cross-sectional area, which is the continuity idea and not the viscous resistance.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "Saline (density $1000\\ \\text{kg/m}^3$) is to be infused by gravity into a vein in which the gauge pressure is $12\\ \\text{mmHg}$. Given that $1\\ \\text{mmHg} \\approx 133\\ \\text{Pa}$ and $g = 10\\ \\text{m/s}^2$, what is the minimum height of the saline surface above the vein for fluid to enter?",
    "options": [
      "$0.012\\ \\text{m}$",
      "$0.16\\ \\text{m}$",
      "$1.6\\ \\text{m}$",
      "$16\\ \\text{m}$"
    ],
    "correctAnswer": 1,
    "explanation": "The venous gauge pressure is $12(133) \\approx 1600\\ \\text{Pa}$, and the saline column must match it: $h = \\dfrac{P}{\\rho g} = \\dfrac{1600}{(1000)(10)} = 0.16\\ \\text{m}$. The $0.012\\ \\text{m}$ choice reads $12\\ \\text{mmHg}$ as a $12\\ \\text{mm}$ column of saline, ignoring that mercury is over 13 times denser.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "A solid wooden block floats in water (density $1000\\ \\text{kg/m}^3$) with 60% of its volume below the surface. The same block is then placed in an oil of density $800\\ \\text{kg/m}^3$. What fraction of the block's volume is below the surface when it floats in the oil?",
    "options": [
      "48%",
      "60%",
      "75%",
      "80%"
    ],
    "correctAnswer": 2,
    "explanation": "A floating object's submerged fraction equals its density divided by the fluid's density, so the wood's density is $600\\ \\text{kg/m}^3$. In oil the fraction is $\\dfrac{600}{800} = 75\\%$. The 48% choice multiplies 60% by 0.8, but a less dense fluid requires more displaced volume to support the same weight, not less.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "Blood moves at $40\\ \\text{cm/s}$ through an artery of radius $4\\ \\text{mm}$. The artery divides into 32 identical smaller vessels, each of radius $1\\ \\text{mm}$. Assuming steady laminar flow of an incompressible fluid of constant viscosity, the pressure drop per unit length along each smaller vessel is what multiple of the pressure drop per unit length along the artery?",
    "options": [
      "0.5",
      "16",
      "256",
      "8"
    ],
    "correctAnswer": 3,
    "explanation": "Each small vessel carries $\\dfrac{1}{32}$ of the flow, and for laminar flow the pressure drop per unit length is proportional to $\\dfrac{Q}{r^4}$. The radius factor is $4^4 = 256$, so the ratio is $\\dfrac{256}{32} = 8$. Using 256 alone forgets that the flow is shared among 32 vessels, and 0.5 is only the ratio of flow speeds from continuity.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "A large open tank of water rests on a platform. A small hole in its side is $0.80\\ \\text{m}$ below the water surface and $1.25\\ \\text{m}$ above the ground. Taking $g = 10\\ \\text{m/s}^2$ and neglecting viscosity, how far horizontally from the hole does the emerging stream strike the ground?",
    "options": [
      "$0.5\\ \\text{m}$",
      "$1.0\\ \\text{m}$",
      "$4.0\\ \\text{m}$",
      "$2.0\\ \\text{m}$"
    ],
    "correctAnswer": 3,
    "explanation": "Bernoulli gives an exit speed of $\\sqrt{2(10)(0.80)} = 4\\ \\text{m/s}$, directed horizontally. The stream falls $1.25\\ \\text{m}$ in $\\sqrt{\\dfrac{2(1.25)}{10}} = 0.5\\ \\text{s}$, so it lands $4(0.5) = 2.0\\ \\text{m}$ away. The $4.0\\ \\text{m}$ choice is the exit speed multiplied by one full second instead of the actual fall time.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "In a hydraulic lift filled with incompressible oil, a $50\\ \\text{N}$ force pushes a small piston of area $2\\ \\text{cm}^2$ down through $20\\ \\text{cm}$. The large piston has an area of $40\\ \\text{cm}^2$. Neglecting friction, what force is exerted on the large piston and how far does it rise?",
    "options": [
      "$1000\\ \\text{N}$; $20\\ \\text{cm}$",
      "$1000\\ \\text{N}$; $1\\ \\text{cm}$",
      "$50\\ \\text{N}$; $400\\ \\text{cm}$",
      "$1000\\ \\text{N}$; $400\\ \\text{cm}$"
    ],
    "correctAnswer": 1,
    "explanation": "Pressure is transmitted equally, so force scales with area: $50(20) = 1000\\ \\text{N}$. The displaced volume is the same on both sides, so the large piston moves $\\dfrac{20}{20} = 1\\ \\text{cm}$, and work in equals work out at $10\\ \\text{J}$. The $20\\ \\text{cm}$ choice would have the lift put out 20 times more work than was put in.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "A beaker of water sits on a scale that reads $10\\ \\text{N}$. A metal block of weight $3\\ \\text{N}$ and volume $100\\ \\text{cm}^3$ is lowered on a thin string until it is fully submerged without touching the beaker, and no water spills. Taking $g = 10\\ \\text{m/s}^2$ and the density of water as $1000\\ \\text{kg/m}^3$, what does the scale now read?",
    "options": [
      "$10\\ \\text{N}$",
      "$12\\ \\text{N}$",
      "$11\\ \\text{N}$",
      "$13\\ \\text{N}$"
    ],
    "correctAnswer": 2,
    "explanation": "The water pushes up on the block with a buoyant force of $(1000)(10^{-4})(10) = 1\\ \\text{N}$, so by Newton's third law the block pushes down on the water with $1\\ \\text{N}$, raising the reading to $11\\ \\text{N}$. The $13\\ \\text{N}$ choice adds the block's whole weight, but the string still carries $2\\ \\text{N}$ of it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-mechanics-fluids-mcat",
    "question": "The Reynolds number for flow in a vessel is proportional to the flow speed and inversely proportional to the fluid's viscosity. In a patient with severe anemia, blood viscosity falls to half its normal value and the flow speed in the aorta rises to 1.5 times normal. What happens to the Reynolds number in the aorta, and to the likelihood of turbulence?",
    "options": [
      "It triples; turbulence is more likely",
      "It triples; turbulence is less likely",
      "It falls by 25%; turbulence is less likely",
      "It rises by 33%; turbulence is more likely"
    ],
    "correctAnswer": 0,
    "explanation": "The Reynolds number changes by $\\dfrac{1.5}{0.5} = 3$, and a higher Reynolds number makes the transition from laminar to turbulent flow more likely, which is why anemia can produce audible flow murmurs. The 25% decrease comes from multiplying 1.5 by 0.5, treating viscosity as if it were in the numerator.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "A Doppler ultrasound probe emits $5\\ \\text{MHz}$ sound into tissue, where the speed of sound is $1500\\ \\text{m/s}$. The beam makes a $60^\\circ$ angle with the direction of blood flowing at $0.30\\ \\text{m/s}$, and the probe detects the echo from the moving red blood cells. What is the approximate frequency shift of the detected echo?",
    "options": [
      "$500\\ \\text{Hz}$",
      "$1000\\ \\text{Hz}$",
      "$1700\\ \\text{Hz}$",
      "$2000\\ \\text{Hz}$"
    ],
    "correctAnswer": 1,
    "explanation": "Only the velocity component along the beam matters, $0.30\\cos 60^\\circ = 0.15\\ \\text{m/s}$, and reflection shifts the frequency twice, once on reception by the cells and once on re-emission. So $\\Delta f = 2(5 \\times 10^6)\\dfrac{0.15}{1500} = 1000\\ \\text{Hz}$. The $500\\ \\text{Hz}$ choice forgets the doubling for an echo, and $2000\\ \\text{Hz}$ ignores the angle.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "A single ventilator alarm produces a sound level of $80\\ \\text{dB}$ at a point $2\\ \\text{m}$ away. Ten identical alarms, sounding together from essentially the same location, are heard from $20\\ \\text{m}$ away. Treating each alarm as a point source in open space, what sound level is heard?",
    "options": [
      "$50\\ \\text{dB}$",
      "$60\\ \\text{dB}$",
      "$80\\ \\text{dB}$",
      "$70\\ \\text{dB}$"
    ],
    "correctAnswer": 3,
    "explanation": "Ten times the distance cuts intensity by a factor of 100, which is $-20\\ \\text{dB}$, while ten sources raise intensity by a factor of 10, which is $+10\\ \\text{dB}$. The result is $80 - 20 + 10 = 70\\ \\text{dB}$. The $80\\ \\text{dB}$ choice assumes ten sources cancel a tenfold distance, overlooking the inverse-square dependence.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "The human ear canal behaves approximately like a tube $2.5\\ \\text{cm}$ long that is open at the outer end and closed at the eardrum. Taking the speed of sound in air as $340\\ \\text{m/s}$, what is the next resonant frequency of the canal above its fundamental?",
    "options": [
      "$3\\,400\\ \\text{Hz}$",
      "$6\\,800\\ \\text{Hz}$",
      "$10\\,200\\ \\text{Hz}$",
      "$13\\,600\\ \\text{Hz}$"
    ],
    "correctAnswer": 2,
    "explanation": "A tube closed at one end has a fundamental of $\\dfrac{v}{4L} = \\dfrac{340}{0.10} = 3400\\ \\text{Hz}$ and supports only odd harmonics, so the next resonance is $3(3400) = 10\\,200\\ \\text{Hz}$. The $6800\\ \\text{Hz}$ choice assumes every integer multiple is allowed, which is true only for tubes open at both ends or closed at both ends.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "A violin string is sounded together with a $440\\ \\text{Hz}$ tuning fork, and 4 beats per second are heard. The violinist then slightly increases the tension in the string, and the beat rate rises steadily from 4 to 6 beats per second. What was the original frequency of the string?",
    "options": [
      "$444\\ \\text{Hz}$",
      "$434\\ \\text{Hz}$",
      "$436\\ \\text{Hz}$",
      "$446\\ \\text{Hz}$"
    ],
    "correctAnswer": 0,
    "explanation": "Four beats per second means the string was at either 436 or $444\\ \\text{Hz}$. Raising the tension raises the string's frequency, and since the beat rate grew, the string moved farther from $440\\ \\text{Hz}$, so it started above the fork at $444\\ \\text{Hz}$. Had it started at $436\\ \\text{Hz}$, tightening would have reduced the beat rate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "A tube of unknown construction is driven by a variable-frequency speaker. Strong resonances occur at $300\\ \\text{Hz}$ and at $500\\ \\text{Hz}$, with no resonance at any frequency in between. Which description of the tube and its fundamental frequency is consistent with these observations?",
    "options": [
      "Open at both ends; $100\\ \\text{Hz}$",
      "Closed at one end; $100\\ \\text{Hz}$",
      "Closed at one end; $200\\ \\text{Hz}$",
      "Open at both ends; $200\\ \\text{Hz}$"
    ],
    "correctAnswer": 1,
    "explanation": "A tube open at both ends has resonances spaced by the fundamental, which would have to be $200\\ \\text{Hz}$, but 300 is not a multiple of 200. A tube closed at one end has odd harmonics spaced by twice the fundamental, so $f_1 = 100\\ \\text{Hz}$ and the resonances are the 3rd and 5th harmonics. The $200\\ \\text{Hz}$ choices mistake the spacing for the fundamental.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "A small speaker radiates sound uniformly in all directions in open air. A microphone measures the pressure amplitude of the wave at a distance $r$ from the speaker and again at a distance $3r$. Ignoring absorption, the pressure amplitude at $3r$ is what fraction of the amplitude at $r$?",
    "options": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{27}$",
      "$\\dfrac{1}{\\sqrt{3}}$",
      "$\\dfrac{1}{3}$"
    ],
    "correctAnswer": 3,
    "explanation": "Intensity from a point source falls as $\\dfrac{1}{r^2}$, so it drops to $\\dfrac{1}{9}$ at $3r$. Intensity is proportional to amplitude squared, so the amplitude drops only to $\\sqrt{\\dfrac{1}{9}} = \\dfrac{1}{3}$. The $\\dfrac{1}{9}$ choice applies the inverse-square law directly to amplitude instead of to intensity.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "Two steel guitar strings are held at the same tension. String B has twice the diameter of string A and is made of the same steel. String A has vibrating length $L$. What vibrating length must string B have for the two strings to share the same fundamental frequency?",
    "options": [
      "$\\dfrac{L}{2}$",
      "$\\dfrac{L}{4}$",
      "$\\dfrac{L}{\\sqrt{2}}$",
      "$2L$"
    ],
    "correctAnswer": 0,
    "explanation": "Doubling the diameter quadruples the mass per unit length, and wave speed $\\sqrt{\\dfrac{T}{\\mu}}$ is therefore halved. Since $f_1 = \\dfrac{v}{2L}$, halving $v$ requires halving the length to keep the same frequency. The $\\dfrac{L}{4}$ choice forgets the square root in the wave speed, and $\\dfrac{L}{\\sqrt{2}}$ assumes the linear density only doubles.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "Two loudspeakers driven in phase by the same signal generator face a listener who sits $4.0\\ \\text{m}$ from one speaker and $5.5\\ \\text{m}$ from the other. The speed of sound is $340\\ \\text{m/s}$. As the generator's frequency is slowly raised from near zero, at approximately what frequency does the listener first hear a minimum in loudness?",
    "options": [
      "$57\\ \\text{Hz}$",
      "$227\\ \\text{Hz}$",
      "$113\\ \\text{Hz}$",
      "$340\\ \\text{Hz}$"
    ],
    "correctAnswer": 2,
    "explanation": "The path difference is $1.5\\ \\text{m}$. The first destructive interference occurs when this equals half a wavelength, so $\\lambda = 3.0\\ \\text{m}$ and $f = \\dfrac{340}{3.0} \\approx 113\\ \\text{Hz}$. The $227\\ \\text{Hz}$ choice sets the path difference equal to a full wavelength, which gives the first maximum instead.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "Soft tissue attenuates ultrasound by about $1\\ \\text{dB}$ per centimeter of path for each megahertz of frequency. A $5\\ \\text{MHz}$ probe can detect an echo only if its intensity is at least $10^{-8}$ of the emitted intensity. A certain tissue boundary reflects 1% of the intensity that reaches it. What is the greatest depth at which this boundary can be detected?",
    "options": [
      "$8\\ \\text{cm}$",
      "$6\\ \\text{cm}$",
      "$12\\ \\text{cm}$",
      "$16\\ \\text{cm}$"
    ],
    "correctAnswer": 1,
    "explanation": "A factor of $10^{-8}$ is a loss of $80\\ \\text{dB}$, and reflecting 1% costs $20\\ \\text{dB}$, leaving $60\\ \\text{dB}$ for attenuation. At $5\\ \\text{dB/cm}$ that allows $12\\ \\text{cm}$ of path, which is a depth of $6\\ \\text{cm}$ because the pulse travels down and back. Reporting $12\\ \\text{cm}$ forgets the return trip, and $8\\ \\text{cm}$ ignores the reflection loss.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-waves-sound-mcat",
    "question": "The resonances of the vocal tract are set by standing waves in the air column between the vocal folds and the lips. A speaker inhales helium, in which the speed of sound is about 3 times that in air, and holds the vocal tract in the same shape. How do the resonant wavelengths and resonant frequencies of the tract change?",
    "options": [
      "Wavelengths 3 times longer; same frequencies",
      "Wavelengths 3 times shorter; same frequencies",
      "Same wavelengths; frequencies 3 times lower",
      "Same wavelengths; frequencies 3 times higher"
    ],
    "correctAnswer": 3,
    "explanation": "Standing-wave wavelengths are fixed by the geometry of the air column, which has not changed. Since $f = \\dfrac{v}{\\lambda}$, tripling the sound speed triples every resonant frequency. Keeping frequency fixed and lengthening the wavelength describes a wave crossing between media, not a resonator whose length sets the wavelength.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "Two identical air-filled parallel-plate capacitors are wired in parallel with each other and charged by a battery to voltage $V$, so each holds charge $Q_0$. The battery is then removed, leaving the two capacitors connected to each other but otherwise isolated. A slab of dielectric constant 3 is slid in to fill one capacitor completely. What are the final voltage across the pair and the final charge on the slab-filled capacitor?",
    "options": [
      "$\\dfrac{V}{2}$ and $\\dfrac{3Q_0}{2}$",
      "$\\dfrac{V}{3}$ and $Q_0$",
      "$\\dfrac{V}{2}$ and $Q_0$",
      "$V$ and $3Q_0$"
    ],
    "correctAnswer": 0,
    "explanation": "The isolated pair keeps a total charge of $2Q_0$ while the total capacitance rises from $2C$ to $C + 3C = 4C$, so the shared voltage is $\\dfrac{2Q_0}{4C} = \\dfrac{V}{2}$. The filled capacitor then holds $3C \\times \\dfrac{V}{2} = \\dfrac{3Q_0}{2}$, because charge flows to it from its partner. The answer $\\dfrac{V}{3}$ with $Q_0$ treats the filled capacitor as if it were isolated on its own, and $V$ with $3Q_0$ assumes the battery is still attached.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "Two point charges are held in place on the x-axis: $+4q$ at $x = 0$ and $-q$ at $x = d$. A small test charge is placed at the one finite point on the axis where it feels no net electric force. Taking the potential to be zero at infinity and $k$ as the Coulomb constant, what is the electric potential at that point?",
    "options": [
      "$0$",
      "$\\dfrac{kq}{d}$",
      "$\\dfrac{2kq}{d}$",
      "$\\dfrac{3kq}{d}$"
    ],
    "correctAnswer": 1,
    "explanation": "The fields cancel only outside the pair on the side of the smaller charge, at $x = 2d$, where $\\dfrac{k(4q)}{(2d)^2} = \\dfrac{kq}{d^2}$. The potential there is the scalar sum $\\dfrac{k(4q)}{2d} - \\dfrac{kq}{d} = \\dfrac{kq}{d}$. Assuming that zero field means zero potential gives $0$, and $\\dfrac{3kq}{d}$ comes from using $x = \\dfrac{2d}{3}$, where the field magnitudes match but the fields add.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "In a particle therapy facility, a proton (charge $+e$, mass $m$) and an alpha particle (charge $+2e$, mass $4m$) are each accelerated from rest through the same potential difference. What is the ratio of the proton's final speed to the alpha particle's final speed?",
    "options": [
      "$2$",
      "$\\sqrt{2}$",
      "$\\dfrac{1}{\\sqrt{2}}$",
      "$1$"
    ],
    "correctAnswer": 1,
    "explanation": "Each particle gains kinetic energy $qV$, so $v = \\sqrt{\\dfrac{2qV}{m}}$ and speed depends on $\\sqrt{q/m}$. The ratio is $\\sqrt{\\dfrac{e/m}{2e/4m}} = \\sqrt{2}$. The answer 2 comes from giving both particles the same kinetic energy and ignoring that the alpha particle's double charge gains twice as much.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "Charges $+Q$ and $-Q$ are fixed a distance $2a$ apart. A small test charge $+q$ is brought slowly from very far away to the midpoint between them. Which statement gives the total work done by the external agent and the electric force on the test charge once it is at the midpoint?",
    "options": [
      "Positive work; zero force at the midpoint",
      "Zero work; zero force at the midpoint",
      "Positive work; a force directed toward $-Q$",
      "Zero work; a force directed toward $-Q$"
    ],
    "correctAnswer": 3,
    "explanation": "Potential is a scalar, so at the midpoint $\\dfrac{kQ}{a} + \\dfrac{k(-Q)}{a} = 0$, the same as at infinity, and the total work is $q\\Delta V = 0$. Field is a vector: both charges push the positive test charge toward $-Q$, so the fields add. Assuming that zero potential means zero field is the tempting mistake.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "A charged oil droplet hangs motionless between two horizontal plates that are connected to a battery. With the battery still connected, the plate separation is doubled. The battery is then disconnected, and the plates are moved back to their original separation. The droplet is still between the plates. Taking $g = 10\\ \\text{m/s}^2$, what is the droplet's acceleration after both steps are complete?",
    "options": [
      "$5\\ \\text{m/s}^2$ downward",
      "$0\\ \\text{m/s}^2$, at equilibrium",
      "$10\\ \\text{m/s}^2$ upward",
      "$10\\ \\text{m/s}^2$ downward"
    ],
    "correctAnswer": 0,
    "explanation": "With the battery attached the voltage is fixed, so doubling the gap halves the field $E = \\dfrac{V}{d}$ and the plate charge. Once the battery is removed the charge is fixed, and the field between the plates depends only on the charge per area, so it stays at half its original value when the plates move back. The electric force is $\\dfrac{mg}{2}$ upward, leaving a net $\\dfrac{mg}{2}$ downward. Assuming that restoring the gap restores the original field gives zero.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "Two identical small conducting spheres carry charges $+6q$ and $-2q$ and attract each other with a force of magnitude $F$ when their centers are a distance $r$ apart. They are touched together briefly and then returned to the same separation. What is the force between them now?",
    "options": [
      "$\\dfrac{F}{3}$, repulsive",
      "$\\dfrac{F}{3}$, attractive",
      "$\\dfrac{4F}{3}$, repulsive",
      "$F$, repulsive"
    ],
    "correctAnswer": 0,
    "explanation": "The net charge $+4q$ is shared equally, so each sphere ends with $+2q$. The product of charges falls from $12q^2$ to $4q^2$, so the force is $\\dfrac{F}{3}$, and like charges repel. The value $\\dfrac{4F}{3}$ comes from adding the magnitudes to get $8q$ and giving each sphere $4q$, which ignores the sign of the negative charge.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "A proton fired from far away directly at a fixed gold nucleus with speed $v$ comes momentarily to rest at a distance $d$ from the center of the nucleus. An alpha particle (twice the proton's charge, four times its mass) is then fired from far away directly at the same nucleus with the same speed $v$. What is the alpha particle's speed at the instant it is a distance $d$ from the center of the nucleus?",
    "options": [
      "$0$",
      "$\\dfrac{v}{2}$",
      "$\\dfrac{v}{\\sqrt{2}}$",
      "$\\dfrac{\\sqrt{3}\\,v}{2}$"
    ],
    "correctAnswer": 2,
    "explanation": "For the proton, the potential energy at $d$ equals its initial kinetic energy $K_0 = \\dfrac{1}{2}mv^2$. The alpha particle starts with $4K_0$ and at distance $d$ has potential energy $2K_0$ because of its double charge, so it keeps $2K_0 = \\dfrac{1}{2}(4m)u^2$, giving $u = \\dfrac{v}{\\sqrt{2}}$. Forgetting the doubled charge leaves $3K_0$ and gives $\\dfrac{\\sqrt{3}\\,v}{2}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "At a point P near an isolated point charge, the electric potential is $300\\ \\text{V}$ (taking zero at infinity) and the electric field magnitude is $100\\ \\text{N/C}$. A probe is moved directly away from the charge to a point where the field magnitude is $25\\ \\text{N/C}$. What is the potential at the new point?",
    "options": [
      "$75\\ \\text{V}$",
      "$600\\ \\text{V}$",
      "$1200\\ \\text{V}$",
      "$150\\ \\text{V}$"
    ],
    "correctAnswer": 3,
    "explanation": "Field falls as $\\dfrac{1}{r^2}$, so a field one fourth as large means the distance has doubled. Potential falls only as $\\dfrac{1}{r}$, so it is halved to $150\\ \\text{V}$. The answer $75\\ \\text{V}$ comes from scaling the potential by the same factor of one fourth as the field.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "Points X, Y and Z lie in that order along a straight line in a uniform electric field, with X and Y $2\\ \\text{cm}$ apart and Y and Z $1\\ \\text{cm}$ apart. An electron released from rest at X travels along the line and reaches Y with $30\\ \\text{eV}$ of kinetic energy. An alpha particle (charge $+2e$) is then launched from X toward Z with $100\\ \\text{eV}$ of kinetic energy. What is its kinetic energy when it reaches Z?",
    "options": [
      "$10\\ \\text{eV}$",
      "$40\\ \\text{eV}$",
      "$55\\ \\text{eV}$",
      "$190\\ \\text{eV}$"
    ],
    "correctAnswer": 0,
    "explanation": "The electron speeds up from X to Y, so the potential rises by $30\\ \\text{V}$ over $2\\ \\text{cm}$, and in a uniform field it rises by $45\\ \\text{V}$ from X to Z. A positive charge moving toward higher potential slows down: the alpha particle loses $(2e)(45\\ \\text{V}) = 90\\ \\text{eV}$ and arrives with $10\\ \\text{eV}$. Stopping at Y gives $40\\ \\text{eV}$, using a charge of $e$ gives $55\\ \\text{eV}$, and treating the alpha particle like the electron gives $190\\ \\text{eV}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrostatics-mcat",
    "question": "A $2\\ \\mu\\text{F}$ capacitor is charged to $12\\ \\text{V}$, disconnected from the battery, and then wired plate to plate across an uncharged $4\\ \\mu\\text{F}$ capacitor. After charge stops flowing, what is the voltage across the pair, and what fraction of the originally stored energy has been dissipated?",
    "options": [
      "$6\\ \\text{V}$; one half of the energy",
      "$4\\ \\text{V}$; none of the energy",
      "$4\\ \\text{V}$; two thirds of the energy",
      "$12\\ \\text{V}$; none of the energy"
    ],
    "correctAnswer": 2,
    "explanation": "Charge is conserved: $24\\ \\mu\\text{C}$ spreads over $6\\ \\mu\\text{F}$ in total, giving $4\\ \\text{V}$. The energy falls from $\\dfrac{1}{2}(2)(12)^2 = 144\\ \\mu\\text{J}$ to $\\dfrac{1}{2}(6)(4)^2 = 48\\ \\mu\\text{J}$, so two thirds is lost in the connecting wires. Assuming energy is conserved instead of charge is the tempting mistake.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "A battery with emf $12\\ \\text{V}$ and internal resistance $2\\ \\Omega$ is connected to a single $4\\ \\Omega$ heating element, which dissipates $16\\ \\text{W}$. A second identical $4\\ \\Omega$ element is then connected in parallel with the first. How much power does the original element dissipate now?",
    "options": [
      "$16\\ \\text{W}$",
      "$9\\ \\text{W}$",
      "$8\\ \\text{W}$",
      "$18\\ \\text{W}$"
    ],
    "correctAnswer": 1,
    "explanation": "The external resistance drops to $2\\ \\Omega$, so the current is $\\dfrac{12}{2 + 2} = 3\\ \\text{A}$ and the terminal voltage is $12 - (3)(2) = 6\\ \\text{V}$. The original element now dissipates $\\dfrac{6^2}{4} = 9\\ \\text{W}$. The answer $16\\ \\text{W}$ treats the battery as ideal, and $18\\ \\text{W}$ is the total for both elements.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "Three identical bulbs are wired to an ideal battery. Bulb A is in series with the battery, and the current leaving A splits between bulbs B and C, which are in parallel with each other. Bulb C is then unscrewed from its socket. Assuming constant bulb resistance, what happens to the brightness of bulbs A and B?",
    "options": [
      "A brightens; B dims",
      "A dims; B dims",
      "A is unchanged; B brightens",
      "A dims; B brightens"
    ],
    "correctAnswer": 3,
    "explanation": "With resistance $R$ per bulb, the total rises from $1.5R$ to $2R$, so the current through A falls from $\\dfrac{V}{1.5R}$ to $\\dfrac{V}{2R}$ and A dims. B used to carry half the total, $\\dfrac{V}{3R}$, and now carries all of $\\dfrac{V}{2R}$, so B brightens. Treating A as unaffected ignores that the battery current depends on the whole circuit.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "Two $10\\ \\text{k}\\Omega$ resistors are connected in series across an ideal $12\\ \\text{V}$ battery. A voltmeter connected across either resistor reads $4\\ \\text{V}$. The resistors are then replaced with two $20\\ \\text{k}\\Omega$ resistors, still in series across the same battery. What does the same voltmeter read when it is connected across one of the $20\\ \\text{k}\\Omega$ resistors?",
    "options": [
      "$2\\ \\text{V}$",
      "$4\\ \\text{V}$",
      "$3\\ \\text{V}$",
      "$6\\ \\text{V}$"
    ],
    "correctAnswer": 2,
    "explanation": "A reading of $4\\ \\text{V}$ leaves $8\\ \\text{V}$ on the other resistor, so the meter and its resistor together are $5\\ \\text{k}\\Omega$, which means the meter's own resistance is $10\\ \\text{k}\\Omega$. Across a $20\\ \\text{k}\\Omega$ resistor the combination is $\\dfrac{20}{3}\\ \\text{k}\\Omega$, which takes $\\dfrac{20/3}{20/3 + 20} = \\dfrac{1}{4}$ of $12\\ \\text{V}$, or $3\\ \\text{V}$. Using $5\\ \\text{k}\\Omega$ as the meter resistance gives $2\\ \\text{V}$, and an ideal meter would read $6\\ \\text{V}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "An ideal $12\\ \\text{V}$ battery is connected to a $2\\ \\Omega$ resistor in series with a parallel combination. One branch of the combination is a $4\\ \\Omega$ resistor, and the other branch is a $3\\ \\mu\\text{F}$ capacitor. After the circuit has been connected for a long time, how much charge is stored on the capacitor?",
    "options": [
      "$36\\ \\mu\\text{C}$",
      "$12\\ \\mu\\text{C}$",
      "$24\\ \\mu\\text{C}$",
      "$0\\ \\mu\\text{C}$"
    ],
    "correctAnswer": 2,
    "explanation": "At steady state no current flows in the capacitor branch, so $\\dfrac{12}{2 + 4} = 2\\ \\text{A}$ flows through both resistors. The capacitor shares the $4\\ \\Omega$ resistor's voltage, $8\\ \\text{V}$, so $Q = CV = 24\\ \\mu\\text{C}$. The answer $36\\ \\mu\\text{C}$ puts the full battery voltage across the capacitor.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "A nichrome heating wire connected across a fixed voltage source dissipates power $P$. The wire is removed, drawn through a die until it is twice its original length with its volume unchanged, and reconnected to the same source. Ignoring any temperature dependence of resistivity, what power does it dissipate now?",
    "options": [
      "$\\dfrac{P}{2}$",
      "$\\dfrac{P}{4}$",
      "$2P$",
      "$4P$"
    ],
    "correctAnswer": 1,
    "explanation": "At constant volume, doubling the length halves the cross-sectional area, so $R = \\dfrac{\\rho L}{A}$ becomes 4 times larger. At fixed voltage $P = \\dfrac{V^2}{R}$, so the power falls to $\\dfrac{P}{4}$. The answer $\\dfrac{P}{2}$ accounts for the length but not the thinner cross section.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "Two incandescent bulbs are rated $60\\ \\text{W}$ and $30\\ \\text{W}$ for use at $120\\ \\text{V}$. By mistake they are wired in series with each other across a $120\\ \\text{V}$ supply. Assuming their resistances stay constant, which bulb glows brighter, and what total power do the two bulbs draw?",
    "options": [
      "The $30\\ \\text{W}$ bulb; $20\\ \\text{W}$ in total",
      "The $60\\ \\text{W}$ bulb; $20\\ \\text{W}$ in total",
      "The $30\\ \\text{W}$ bulb; $90\\ \\text{W}$ in total",
      "The $60\\ \\text{W}$ bulb; $90\\ \\text{W}$ in total"
    ],
    "correctAnswer": 0,
    "explanation": "From $R = \\dfrac{V^2}{P}$ the resistances are $240\\ \\Omega$ and $480\\ \\Omega$. In series the total is $720\\ \\Omega$, so the total power is $\\dfrac{120^2}{720} = 20\\ \\text{W}$, and with the same current in both, the larger resistance (the $30\\ \\text{W}$ bulb) dissipates more. The ratings apply only when each bulb has the full $120\\ \\text{V}$ across it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "A defibrillator capacitor discharges through a patient's chest, which acts as a resistor. With good electrode contact, the capacitor voltage falls to half its starting value in $7\\ \\text{ms}$. With poor contact, the resistance of the discharge path is three times as large. In that case, what fraction of the capacitor's initial stored energy is still in the capacitor $42\\ \\text{ms}$ after the discharge begins?",
    "options": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{64}$",
      "$\\dfrac{1}{4096}$"
    ],
    "correctAnswer": 1,
    "explanation": "The halving time is proportional to $RC$, so tripling the resistance makes it $21\\ \\text{ms}$, and $42\\ \\text{ms}$ is two halvings: the voltage is $\\dfrac{1}{4}$ of its starting value. Stored energy is $\\dfrac{1}{2}CV^2$, so $\\dfrac{1}{16}$ remains. The answer $\\dfrac{1}{4}$ reports the voltage fraction instead of the energy fraction, and $\\dfrac{1}{4096}$ uses six halvings by ignoring the larger resistance.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "A single loop contains a $12\\ \\text{V}$ battery, a $6\\ \\text{V}$ rechargeable battery, a $2\\ \\Omega$ resistor and a $1\\ \\Omega$ resistor, all in series. The batteries are connected positive terminal to positive terminal, so the $6\\ \\text{V}$ battery is being recharged. Both batteries are ideal. At what total rate is energy converted to heat in the resistors?",
    "options": [
      "$24\\ \\text{W}$",
      "$108\\ \\text{W}$",
      "$12\\ \\text{W}$",
      "$48\\ \\text{W}$"
    ],
    "correctAnswer": 2,
    "explanation": "The emfs oppose, so the current is $\\dfrac{12 - 6}{3} = 2\\ \\text{A}$ and the resistors dissipate $I^2R = (4)(3) = 12\\ \\text{W}$. The $12\\ \\text{V}$ battery supplies $24\\ \\text{W}$, but half of that is stored chemically in the $6\\ \\text{V}$ battery. Adding the emfs instead gives $6\\ \\text{A}$ and $108\\ \\text{W}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "A $3\\ \\Omega$ resistor and a $6\\ \\Omega$ resistor are connected in parallel with each other, and this pair is connected in series with a $2\\ \\Omega$ resistor across an ideal variable voltage supply. Each of the three resistors will burn out if it dissipates more than $18\\ \\text{W}$. What is the largest supply voltage that can be applied without burning out any of the resistors?",
    "options": [
      "$6\\ \\text{V}$",
      "$15\\ \\text{V}$",
      "$21\\ \\text{V}$",
      "$12\\ \\text{V}$"
    ],
    "correctAnswer": 3,
    "explanation": "The pair is equivalent to $2\\ \\Omega$, so it takes half the supply voltage, the same as the $2\\ \\Omega$ resistor. The $2\\ \\Omega$ resistor carries the full current $I$ and dissipates $2I^2$, more than the $3\\ \\Omega$ resistor ($\\dfrac{4I^2}{3}$) or the $6\\ \\Omega$ resistor ($\\dfrac{2I^2}{3}$), so it reaches $18\\ \\text{W}$ first, at $I = 3\\ \\text{A}$ and a supply voltage of $(3)(4) = 12\\ \\text{V}$. Stopping at the $6\\ \\text{V}$ across that resistor, or assuming a parallel resistor is the limit, gives the other values.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-circuits-mcat",
    "question": "An immersion heater plugged into a $100\\ \\text{V}$ outlet brings a beaker of water from room temperature to a target temperature in $40\\ \\text{s}$. The same heater is then run from a $50\\ \\text{V}$ supply to heat an identical beaker through the same temperature change. Assuming constant heater resistance and no heat loss, how long does the heating take?",
    "options": [
      "$80\\ \\text{s}$",
      "$160\\ \\text{s}$",
      "$20\\ \\text{s}$",
      "$10\\ \\text{s}$"
    ],
    "correctAnswer": 1,
    "explanation": "The water needs the same energy, and $P = \\dfrac{V^2}{R}$ with fixed $R$, so halving the voltage cuts the power to one fourth. The time is 4 times longer, $160\\ \\text{s}$. The answer $80\\ \\text{s}$ assumes power is proportional to voltage, which forgets that the current also halves.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "In a mass spectrometer, ions first pass through a velocity selector, so every ion enters the uniform magnetic field of the analyzer with the same speed, moving perpendicular to the field. The ion ¹⁴N⁺ strikes the detector at a certain point. Which of the following ions would strike the detector at the same point?",
    "options": [
      "²⁸Si²⁺",
      "²⁸Si⁺",
      "¹⁴N²⁺",
      "⁷Li²⁺"
    ],
    "correctAnswer": 0,
    "explanation": "The radius is $r = \\dfrac{mv}{qB}$, so at equal speed and field the landing point depends only on the mass-to-charge ratio. ²⁸Si²⁺ has $\\dfrac{28}{2} = 14$, the same as ¹⁴N⁺. ¹⁴N²⁺ has the same mass but half the ratio, so it curves with half the radius.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A beam of positive ions travels due east through a region where a uniform electric field points vertically downward. A uniform magnetic field is added so that the ions pass through undeflected. In which direction does the magnetic field point, and what happens to an electron that enters with the same velocity?",
    "options": [
      "North; the electron deflects upward",
      "South; the electron is undeflected",
      "North; the electron is undeflected",
      "South; the electron deflects downward"
    ],
    "correctAnswer": 2,
    "explanation": "The electric force on a positive ion is downward, so the magnetic force must be upward, and the right-hand rule (east crossed with north is up) gives a field pointing north. For an electron both forces reverse, so they still cancel: the balance $v = \\dfrac{E}{B}$ does not depend on charge. Reversing only one of the two forces for the electron is the tempting error.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A proton moving at speed $v$ perpendicular to a uniform magnetic field completes one circular orbit in time $T$. An alpha particle (charge $+2e$, mass four times the proton's) moves at speed $2v$ perpendicular to the same field. How long does the alpha particle take to complete one orbit?",
    "options": [
      "$T$",
      "$\\dfrac{T}{2}$",
      "$4T$",
      "$2T$"
    ],
    "correctAnswer": 3,
    "explanation": "Setting $qvB = \\dfrac{mv^2}{r}$ gives a period $\\dfrac{2\\pi m}{qB}$ that does not depend on speed, because a faster particle travels a proportionally larger circle. The alpha particle has 4 times the mass and 2 times the charge, so its period is $2T$. The answer $T$ comes from dividing by the doubled speed as well.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A proton enters a region of uniform magnetic field with its velocity at $30^\\circ$ to the field direction. No electric field is present and gravity is negligible. Which description of the proton's path and kinetic energy inside the field is correct?",
    "options": [
      "A circle, traveled at constant kinetic energy",
      "A helix, traveled at constant kinetic energy",
      "A helix, traveled with rising kinetic energy",
      "A parabola, traveled with rising kinetic energy"
    ],
    "correctAnswer": 1,
    "explanation": "The velocity component along the field feels no force and stays constant, while the perpendicular component is turned in a circle, so the path is a helix. The magnetic force is always perpendicular to the velocity, so it does no work and the kinetic energy is constant. A circle results only when the velocity is entirely perpendicular to the field.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "Two long parallel wires a distance $d$ apart carry equal currents in the same direction. The current in one wire is then reversed without changing its magnitude. What happens to the magnetic field at the point midway between the wires and to the force between the wires?",
    "options": [
      "Field goes from zero to nonzero; force becomes repulsive",
      "Field goes from nonzero to zero; force becomes repulsive",
      "Field goes from zero to nonzero; force becomes attractive",
      "Field goes from nonzero to zero; force becomes attractive"
    ],
    "correctAnswer": 0,
    "explanation": "With parallel currents the two fields at the midpoint circle in opposite senses and cancel, and the wires attract. With antiparallel currents the fields at the midpoint point the same way and add, and the wires repel. The tempting mistake is to reason by analogy with charges, expecting like currents to repel and opposite currents to cancel in between.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A straight horizontal rod carrying a steady current lies perpendicular to a uniform horizontal magnetic field, and the magnetic force exactly supports the rod's weight. The rod is then rotated in the horizontal plane until it makes a $30^\\circ$ angle with the field, with the current unchanged. Taking $g = 10\\ \\text{m/s}^2$, what is the rod's acceleration at that instant?",
    "options": [
      "$0\\ \\text{m/s}^2$, still supported",
      "$1.3\\ \\text{m/s}^2$ downward",
      "$5\\ \\text{m/s}^2$ downward",
      "$8.7\\ \\text{m/s}^2$ downward"
    ],
    "correctAnswer": 2,
    "explanation": "Initially $BIL = mg$. At $30^\\circ$ the force is $BIL\\sin 30^\\circ = \\dfrac{mg}{2}$, still vertical, so the net force is $\\dfrac{mg}{2}$ downward and the acceleration is $5\\ \\text{m/s}^2$. Using $\\cos 30^\\circ$ instead of $\\sin 30^\\circ$ leaves a magnetic force of $0.87mg$ and gives $1.3\\ \\text{m/s}^2$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A velocity selector has a uniform electric field between a top plate and a bottom plate, and a uniform magnetic field perpendicular to both the electric field and the beam. Protons entering with speed $v$ pass straight through, while a proton entering along the same line with speed $2v$ is deflected toward the top plate. Toward which plate is an electron entering along that line with speed $\\dfrac{v}{2}$ deflected, and which force on it is larger?",
    "options": [
      "Top plate; the magnetic force is larger",
      "Top plate; the electric force is larger",
      "Bottom plate; the electric force is larger",
      "Bottom plate; the magnetic force is larger"
    ],
    "correctAnswer": 1,
    "explanation": "For the fast proton the magnetic force $qvB$ exceeds $qE$, so the magnetic force on a proton points toward the top plate and the electric force toward the bottom plate. For an electron both forces reverse: electric toward the top, magnetic toward the bottom. At $\\dfrac{v}{2}$ the magnetic force is only half the electric force, so the electron goes to the top plate. Forgetting that both forces reverse with the sign of the charge gives the bottom plate.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A long horizontal wire carries conventional current due east. An electron located directly above the wire is moving due east, parallel to the wire. What is the direction of the magnetic force on the electron at that instant?",
    "options": [
      "Horizontally toward the north",
      "Horizontally toward the south",
      "Vertically down, toward the wire",
      "Vertically up, away from the wire"
    ],
    "correctAnswer": 3,
    "explanation": "By the right-hand rule, the field above an eastward current points south. For a positive charge moving east, east crossed with south is downward, so the force on the negative electron is upward, away from the wire. This matches the rule for wires: an electron moving east is a westward current, and antiparallel currents repel. Forgetting the electron's negative charge gives the downward answer.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "An electromagnetic flowmeter applies a magnetic field perpendicular to an artery. Ions in the flowing blood are pushed to opposite walls until the voltage across the artery's diameter stops changing, and the meter reads $0.4\\ \\text{mV}$. Farther along, the artery narrows to half the diameter while carrying the same volume flow rate. In the same field, what does the meter read there?",
    "options": [
      "$0.8\\ \\text{mV}$",
      "$1.6\\ \\text{mV}$",
      "$0.2\\ \\text{mV}$",
      "$0.4\\ \\text{mV}$"
    ],
    "correctAnswer": 0,
    "explanation": "The voltage settles when the electric force balances the magnetic force, $qE = qvB$, so $V = Ed = vBd$. By continuity, half the diameter means one fourth the area and 4 times the speed, and $V = (4v)B\\left(\\dfrac{d}{2}\\right)$ is doubled to $0.8\\ \\text{mV}$. The answer $1.6\\ \\text{mV}$ includes the faster flow but not the shorter distance between the walls.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-magnetism-mcat",
    "question": "A rectangular wire loop lies in the same plane as a long straight wire. The loop's near side is parallel to the wire and carries current in the same direction as the wire's current, so its far side carries current in the opposite direction. What is the direction of the net magnetic force on the loop?",
    "options": [
      "Away from the wire, in the plane of the loop",
      "Toward the wire, in the plane of the loop",
      "Parallel to the wire, along its current",
      "No direction, since the net force is zero"
    ],
    "correctAnswer": 1,
    "explanation": "The near side is attracted (parallel currents) and the far side is repelled (antiparallel currents), but the wire's field weakens with distance, so the attraction on the near side is stronger. The forces on the two remaining sides are equal and opposite and cancel. A net force of zero would be correct only in a uniform field.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "A nearsighted student can see clearly only between $10\\ \\text{cm}$ (her near point) and $50\\ \\text{cm}$ (her far point) from her eyes. She is fitted with contact lenses that let her relaxed eyes focus on very distant objects. While wearing the contacts, what is the closest distance at which she can see an object clearly?",
    "options": [
      "$8.3\\ \\text{cm}$",
      "$10\\ \\text{cm}$",
      "$12.5\\ \\text{cm}$",
      "$40\\ \\text{cm}$"
    ],
    "correctAnswer": 2,
    "explanation": "The contacts must image distant objects at her far point, so $f = -50\\ \\text{cm}$. The closest usable object is one whose virtual image lands at her near point: $\\dfrac{1}{d_o} = \\dfrac{1}{-50} - \\dfrac{1}{-10} = \\dfrac{4}{50}$, so $d_o = 12.5\\ \\text{cm}$. Treating the image distance as positive gives $8.3\\ \\text{cm}$, but a diverging lens pushes the near point outward, not inward.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "The cornea has a refractive index of about 1.38, close to that of water (1.33), and it normally supplies most of the eye's focusing power at its boundary with air. A swimmer with normal vision opens her eyes underwater without goggles and looks at a distant object. Where does the image form, and why?",
    "options": [
      "In front of the retina; corneal refraction is stronger",
      "Behind the retina; corneal refraction is weaker",
      "Behind the retina; the lens cannot change its shape",
      "In front of the retina; light travels slower in water"
    ],
    "correctAnswer": 1,
    "explanation": "Bending at a surface depends on the difference in refractive index across it. Water against cornea (1.33 to 1.38) bends light far less than air against cornea (1.00 to 1.38), so the eye is underpowered and the rays would converge behind the retina, as in hyperopia. The lens can still accommodate, but it cannot make up for the lost corneal power.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "A bare glass fiber of refractive index 1.50 is used as a light guide. A ray inside the fiber strikes its wall at $50^\\circ$ from the normal ($\\sin 50^\\circ \\approx 0.77$). The fiber is tested first surrounded by air and then submerged in water of refractive index 1.33. What happens to this ray at the wall in each case?",
    "options": [
      "Totally reflected in air; totally reflected in water",
      "Partly transmitted in air; totally reflected in water",
      "Partly transmitted in air; partly transmitted in water",
      "Totally reflected in air; partly transmitted in water"
    ],
    "correctAnswer": 3,
    "explanation": "Total internal reflection requires $\\sin\\theta > \\dfrac{n_2}{n_1}$. In air the threshold is $\\dfrac{1}{1.50} \\approx 0.67$, which 0.77 exceeds, so the ray is totally reflected. In water the threshold rises to $\\dfrac{1.33}{1.50} \\approx 0.89$, so the same ray now leaks out. Assuming a denser surrounding medium traps light better reverses the result.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "An object is placed $30\\ \\text{cm}$ to the left of a converging lens of focal length $20\\ \\text{cm}$. A second converging lens of focal length $10\\ \\text{cm}$ sits $80\\ \\text{cm}$ to the right of the first lens. Which description fits the final image formed by the pair of lenses?",
    "options": [
      "Real, upright, twice the object's size",
      "Real, inverted, twice the object's size",
      "Virtual, upright, twice the object's size",
      "Real, upright, the same size as the object"
    ],
    "correctAnswer": 0,
    "explanation": "The first lens forms a real image at $60\\ \\text{cm}$ with magnification $-2$. That image is $20\\ \\text{cm}$ from the second lens, at twice its focal length, so the second image is real, $20\\ \\text{cm}$ beyond it, with magnification $-1$. The total magnification is $(-2)(-1) = +2$: two inversions give an upright real image. Stopping after the first lens gives the inverted answer.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "A dentist uses a small concave mirror with a radius of curvature of $4\\ \\text{cm}$ and wants an upright image of a tooth that is twice the tooth's actual size. How far from the mirror should the tooth be placed?",
    "options": [
      "$3\\ \\text{cm}$",
      "$1\\ \\text{cm}$",
      "$2\\ \\text{cm}$",
      "$6\\ \\text{cm}$"
    ],
    "correctAnswer": 1,
    "explanation": "The focal length is $\\dfrac{R}{2} = 2\\ \\text{cm}$. An upright image with $m = +2$ needs $d_i = -2d_o$, so $\\dfrac{1}{d_o} - \\dfrac{1}{2d_o} = \\dfrac{1}{2}$ and $d_o = 1\\ \\text{cm}$, inside the focal point. A distance of $3\\ \\text{cm}$ also gives a doubled image, but it is real and inverted, and $2\\ \\text{cm}$ comes from using the radius as the focal length.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "Orange light with a wavelength of $600\\ \\text{nm}$ in air enters the vitreous humor of the eye, which has a refractive index of about $\\dfrac{4}{3}$. Inside the vitreous humor, what are the wavelength of the light and the energy of each photon, compared with their values in air?",
    "options": [
      "$450\\ \\text{nm}$; photon energy is greater",
      "$800\\ \\text{nm}$; photon energy is unchanged",
      "$450\\ \\text{nm}$; photon energy is unchanged",
      "$600\\ \\text{nm}$; photon energy is smaller"
    ],
    "correctAnswer": 2,
    "explanation": "Frequency is set by the source and does not change at a boundary, so the photon energy $hf$ is unchanged. The speed falls by the factor $n$, so the wavelength becomes $\\dfrac{600}{4/3} = 450\\ \\text{nm}$. Claiming a higher photon energy misapplies $E = \\dfrac{hc}{\\lambda}$, which holds only for the vacuum wavelength.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "A converging lens projects a sharp image of a backlit tissue slide onto a screen. A technician accidentally slides an opaque card over the top half of the lens, leaving the slide and the screen where they were. How does the image on the screen change?",
    "options": [
      "The top half of the image disappears",
      "The bottom half of the image disappears",
      "The whole image remains at half the size",
      "The whole image remains but is dimmer"
    ],
    "correctAnswer": 3,
    "explanation": "Every point on the slide sends light to every part of the lens, and each part of the lens focuses that light to the same image point. Blocking half the lens removes half the rays from every point, so the full image stays in place at lower brightness. Losing half the image would happen only if the card covered half of the slide itself.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "A light ray traveling in water ($n = \\dfrac{4}{3}$) strikes the flat glass wall of an aquarium ($n = 1.5$) at $30^\\circ$ from the normal. The wall has parallel faces, and the ray passes through it into the air outside. What is the sine of the angle that the emerging ray makes with the normal in air?",
    "options": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{3}{8}$"
    ],
    "correctAnswer": 0,
    "explanation": "For parallel faces, $n\\sin\\theta$ is the same in every layer, so the glass drops out: $\\dfrac{4}{3}\\sin 30^\\circ = (1)\\sin\\theta$, giving $\\sin\\theta = \\dfrac{2}{3}$. The answer $\\dfrac{1}{2}$ assumes the ray leaves a slab at its entry angle, which is true only when the same medium lies on both sides.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "With age, a patient's eyes have lost most of their ability to accommodate: they can add only $2\\ \\text{D}$ of power beyond the relaxed state. When relaxed, her eyes focus distant objects sharply on the retina. What is the weakest power of reading glasses that would let her read print held $25\\ \\text{cm}$ from her eyes?",
    "options": [
      "$+4\\ \\text{D}$",
      "$+0.5\\ \\text{D}$",
      "$+2\\ \\text{D}$",
      "$-2\\ \\text{D}$"
    ],
    "correctAnswer": 2,
    "explanation": "Focusing at $0.25\\ \\text{m}$ instead of at infinity takes an extra $\\dfrac{1}{0.25} = 4\\ \\text{D}$. Her own accommodation supplies $2\\ \\text{D}$, so the glasses need to add only the remaining $+2\\ \\text{D}$. The answer $+4\\ \\text{D}$ ignores the accommodation she still has, so it is stronger than necessary.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-optics-mcat",
    "question": "An object is placed $20\\ \\text{cm}$ in front of a diverging lens whose focal length has a magnitude of $20\\ \\text{cm}$, so the object sits exactly one focal distance from the lens. Which description fits the image that the lens forms?",
    "options": [
      "No image forms; the rays emerge parallel",
      "Virtual, upright, $10\\ \\text{cm}$ from the lens",
      "Virtual, upright, $20\\ \\text{cm}$ from the lens",
      "Real, inverted, $10\\ \\text{cm}$ from the lens"
    ],
    "correctAnswer": 1,
    "explanation": "With $f = -20\\ \\text{cm}$, $\\dfrac{1}{d_i} = \\dfrac{1}{-20} - \\dfrac{1}{20} = -\\dfrac{1}{10}$, so the image is virtual, $10\\ \\text{cm}$ from the lens on the object's side, upright and half size. Parallel emerging rays with no image is the result for an object at the focal point of a converging lens, not a diverging one.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "A cell at $25^\\circ\\text{C}$ has two silver electrodes joined by a salt bridge. One electrode dips into $0.10\\ \\text{M}$ AgNO₃. The other dips into $0.10\\ \\text{M}$ KCl that is saturated with solid AgCl. The measured cell voltage is $0.47\\ \\text{V}$. Taking the Nernst factor as $0.059\\ \\text{V}$ for each tenfold concentration ratio in a one-electron process, what is the approximate $K_{sp}$ of AgCl?",
    "options": [
      "$10^{-10}$",
      "$10^{-9}$",
      "$10^{-8}$",
      "$10^{-18}$"
    ],
    "correctAnswer": 0,
    "explanation": "This is a concentration cell in Ag⁺, and $\\dfrac{0.47}{0.059} \\approx 8$, so the Ag⁺ concentrations differ by a factor of $10^8$: the chloride side has $10^{-9}\\ \\text{M}$ Ag⁺. With $0.10\\ \\text{M}$ Cl⁻ present, $K_{sp} = (10^{-9})(10^{-1}) = 10^{-10}$. Reporting the Ag⁺ concentration itself gives $10^{-9}$, and squaring it, as if Ag⁺ and Cl⁻ were equal, gives $10^{-18}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "For Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), a student records $E^\\circ$, $\\Delta G^\\circ$ and the equilibrium constant $K$. A classmate writes the same reaction with every coefficient doubled: 2Zn(s) + 2Cu²⁺(aq) → 2Zn²⁺(aq) + 2Cu(s). How do the classmate's three values compare with the student's?",
    "options": [
      "$E^\\circ$ is the same; $\\Delta G^\\circ$ doubles; $K$ is squared",
      "$E^\\circ$ doubles; $\\Delta G^\\circ$ doubles; $K$ is squared",
      "$E^\\circ$ is the same; $\\Delta G^\\circ$ doubles; $K$ doubles",
      "$E^\\circ$ is the same; $\\Delta G^\\circ$ and $K$ are also the same"
    ],
    "correctAnswer": 0,
    "explanation": "Cell potential is an intensive property (energy per unit charge), so $E^\\circ$ does not change. In $\\Delta G^\\circ = -nFE^\\circ$ the value of $n$ doubles, so $\\Delta G^\\circ$ doubles, and since $\\Delta G^\\circ = -RT\\ln K$, doubling it squares $K$. Doubling $K$ confuses a change in the exponent with a change in the constant itself.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "Two electrolytic cells are wired in series so that the same current passes through both. The first contains aqueous AgNO₃ and the second contains aqueous CuSO₄. When $21.6\\ \\text{g}$ of silver (molar mass $108\\ \\text{g/mol}$) has plated out in the first cell, what mass of copper (molar mass $63.5\\ \\text{g/mol}$) has plated out in the second?",
    "options": [
      "$12.7\\ \\text{g}$",
      "$25.4\\ \\text{g}$",
      "$6.35\\ \\text{g}$",
      "$3.18\\ \\text{g}$"
    ],
    "correctAnswer": 2,
    "explanation": "Series cells pass the same charge. Plating $0.2\\ \\text{mol}$ of Ag from Ag⁺ takes $0.2\\ \\text{mol}$ of electrons, which reduces only $0.1\\ \\text{mol}$ of Cu²⁺ because each ion needs two electrons: $0.1 \\times 63.5 = 6.35\\ \\text{g}$. The answer $12.7\\ \\text{g}$ assumes equal moles of the two metals.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "A strip of metal X placed in aqueous Cu²⁺ becomes coated with copper, but X shows no reaction in aqueous Fe²⁺. A strip of metal Y placed in aqueous Fe²⁺ becomes coated with iron. Both metals form 2+ ions. Based on these observations, which statement must be true?",
    "options": [
      "X²⁺ is a weaker oxidizing agent than Y²⁺",
      "Y is a stronger reducing agent than X",
      "X is the anode in a galvanic cell with Y",
      "Y²⁺ ions can oxidize solid copper metal"
    ],
    "correctAnswer": 1,
    "explanation": "X reduces Cu²⁺ but not Fe²⁺, so its reduction potential lies between those of iron and copper. Y reduces Fe²⁺, so its reduction potential lies below iron's, making Y the stronger reducing agent and the anode in an X and Y cell. Calling X²⁺ the weaker oxidizing agent reverses the link: the metal that is harder to oxidize (X) has the cation that is the stronger oxidizing agent.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "During discharge of a rechargeable cell, electrode P is the cathode. The cell is then connected to an external charger that forces current through it in the reverse direction. During recharging, what role does electrode P play, and to which terminal of the charger is it connected?",
    "options": [
      "Anode; connected to the positive terminal",
      "Anode; connected to the negative terminal",
      "Cathode; connected to the positive terminal",
      "Cathode; connected to the negative terminal"
    ],
    "correctAnswer": 0,
    "explanation": "Recharging reverses the half-reactions, so the species reduced at P during discharge is now oxidized there, making P the anode. The charger must pull electrons out of P, so P is wired to the charger's positive terminal. P is the positive electrode in both modes: the role (anode or cathode) flips, but the polarity does not, which is why the negative terminal answer tempts.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "A blue aqueous solution of CuSO₄ is electrolyzed between inert platinum electrodes. Copper metal plates onto one electrode while a colorless gas bubbles from the other. As the electrolysis continues, what happens to the pH of the solution and to the intensity of its blue color?",
    "options": [
      "The pH rises; the blue color fades",
      "The pH falls; the blue color deepens",
      "The pH is unchanged; the blue color fades",
      "The pH falls; the blue color fades"
    ],
    "correctAnswer": 3,
    "explanation": "Cu²⁺ is reduced at the cathode, removing the blue ion. Sulfate is not oxidized in water, so at the anode water is oxidized instead: 2H₂O → O₂ + 4H⁺ + 4e⁻, which releases H⁺ and lowers the pH. A rising pH would require water to be reduced to H₂ and OH⁻ at the cathode, but Cu²⁺ is reduced far more easily than water.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "A galvanic cell at $25^\\circ\\text{C}$ pairs a zinc electrode in $1\\ \\text{M}$ Zn²⁺ with a hydrogen electrode at $1\\ \\text{atm}$ H₂. With the hydrogen half-cell at pH 0, the cell voltage is $0.76\\ \\text{V}$. The hydrogen half-cell is then buffered at pH 2. Taking $\\dfrac{0.059\\ \\text{V}}{n}\\log Q$ as the Nernst term, what is the new cell voltage?",
    "options": [
      "$0.70\\ \\text{V}$",
      "$0.64\\ \\text{V}$",
      "$0.88\\ \\text{V}$",
      "$0.52\\ \\text{V}$"
    ],
    "correctAnswer": 1,
    "explanation": "For Zn + 2H⁺ → Zn²⁺ + H₂, $Q = \\dfrac{1}{(10^{-2})^2} = 10^4$ and $n = 2$, so $E = 0.76 - \\dfrac{0.059}{2}(4) = 0.64\\ \\text{V}$. Lowering a reactant concentration must lower the voltage. The answer $0.70\\ \\text{V}$ forgets to square the H⁺ concentration, and $0.52\\ \\text{V}$ uses $n = 1$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "At body temperature, the equilibrium potential of a monovalent cation changes by about $61\\ \\text{mV}$ for each tenfold concentration ratio across the membrane. In a certain cell, extracellular Ca²⁺ is 10,000 times more concentrated than intracellular Ca²⁺. What is the Ca²⁺ equilibrium potential, measured inside relative to outside?",
    "options": [
      "$+244\\ \\text{mV}$",
      "$-122\\ \\text{mV}$",
      "$+122\\ \\text{mV}$",
      "$-244\\ \\text{mV}$"
    ],
    "correctAnswer": 2,
    "explanation": "The Nernst potential is $\\dfrac{61\\ \\text{mV}}{z}\\log\\dfrac{[\\text{out}]}{[\\text{in}]}$. With $z = +2$ and a ratio of $10^4$, it is $\\dfrac{61}{2}(4) = +122\\ \\text{mV}$: the inside must be positive to hold a cation out against its inward gradient. The answer $+244\\ \\text{mV}$ leaves out the division by the ion's charge of 2.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "A galvanic cell joins a zinc electrode in Zn(NO₃)₂ solution to a copper electrode in Cu(NO₃)₂ solution through a KNO₃ salt bridge. Zinc is the more easily oxidized metal. While the cell delivers current, toward which half-cell do nitrate ions migrate through the bridge, and what happens to the mass of the electrode there?",
    "options": [
      "Toward the zinc half-cell; that electrode loses mass",
      "Toward the zinc half-cell; that electrode gains mass",
      "Toward the copper half-cell; that electrode loses mass",
      "Toward the copper half-cell; that electrode gains mass"
    ],
    "correctAnswer": 0,
    "explanation": "Zinc is oxidized at the anode, so the electrode dissolves and Zn²⁺ builds up in that solution. Anions from the bridge migrate toward the anode to balance the new positive charge, while K⁺ moves toward the copper side. Sending nitrate to the copper half-cell follows the electrons instead of the charge imbalance in the solutions.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-electricity-electrochemistry-mcat",
    "question": "Standard reduction potentials are $+0.34\\ \\text{V}$ for Cu²⁺ + 2e⁻ → Cu and $+0.52\\ \\text{V}$ for Cu⁺ + e⁻ → Cu. For the disproportionation 2Cu⁺ → Cu + Cu²⁺ in aqueous solution under standard conditions, what is $E^\\circ$, and is the reaction spontaneous as written?",
    "options": [
      "$+0.18\\ \\text{V}$; it is spontaneous",
      "$+0.36\\ \\text{V}$; it is spontaneous",
      "$-0.18\\ \\text{V}$; it is nonspontaneous",
      "$+0.86\\ \\text{V}$; it is spontaneous"
    ],
    "correctAnswer": 1,
    "explanation": "The oxidation half-reaction is Cu⁺ → Cu²⁺ + e⁻, whose couple is not given, and potentials for half-reactions with different electron counts must be combined through $\\Delta G^\\circ = -nFE^\\circ$. For Cu²⁺ + e⁻ → Cu⁺, $E^\\circ = (2)(0.34) - (1)(0.52) = +0.16\\ \\text{V}$, so the cell potential is $0.52 - 0.16 = +0.36\\ \\text{V}$ and the reaction is spontaneous. Subtracting the two listed values directly gives $0.18\\ \\text{V}$, which ignores the different numbers of electrons.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "Ultraviolet light of wavelength $200\\ \\text{nm}$ ejects electrons with a maximum kinetic energy of $2.0\\ \\text{eV}$ from a metal surface. The source is replaced with one of wavelength $100\\ \\text{nm}$ and half the intensity. Using $hc = 1240\\ \\text{eV}\\cdot\\text{nm}$, what is the new maximum kinetic energy of the ejected electrons?",
    "options": [
      "$4.0\\ \\text{eV}$",
      "$8.2\\ \\text{eV}$",
      "$1.0\\ \\text{eV}$",
      "$2.0\\ \\text{eV}$"
    ],
    "correctAnswer": 1,
    "explanation": "The $200\\ \\text{nm}$ photons carry $\\dfrac{1240}{200} = 6.2\\ \\text{eV}$, so the work function is $6.2 - 2.0 = 4.2\\ \\text{eV}$. The $100\\ \\text{nm}$ photons carry $12.4\\ \\text{eV}$, leaving $12.4 - 4.2 = 8.2\\ \\text{eV}$, and intensity changes only the number of electrons. Doubling the kinetic energy to $4.0\\ \\text{eV}$ ignores that the work function is subtracted, not scaled.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "The four lowest energy levels of hydrogen are $-13.6$, $-3.4$, $-1.5$ and $-0.85\\ \\text{eV}$. A cool gas of hydrogen atoms, all in the ground state, is illuminated with photons of energy $12.1\\ \\text{eV}$ only. How many different photon energies appear in the light that the gas subsequently emits?",
    "options": [
      "One",
      "Two",
      "Three",
      "Six"
    ],
    "correctAnswer": 2,
    "explanation": "A $12.1\\ \\text{eV}$ photon matches the gap from $-13.6$ to $-1.5\\ \\text{eV}$, so atoms are raised to $n = 3$. They can return by $3 \\to 1$ directly or by $3 \\to 2$ followed by $2 \\to 1$, giving three photon energies (12.1, 1.9 and 10.2 eV). Six would be the count for atoms excited to $n = 4$, and one assumes atoms can only re-emit what they absorbed.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "Hydrogen's ground state lies at $-13.6\\ \\text{eV}$ and its first excited state at $-3.4\\ \\text{eV}$. Ground-state atoms are exposed in one trial to a beam of $11.0\\ \\text{eV}$ photons and in another trial to a beam of $11.0\\ \\text{eV}$ electrons. In which trial can atoms be raised to the first excited state?",
    "options": [
      "Only the electron trial; each electron keeps $0.8\\ \\text{eV}$",
      "Only the photon trial; each photon keeps $0.8\\ \\text{eV}$",
      "Both trials; the extra $0.8\\ \\text{eV}$ is carried away",
      "Neither trial; $11.0\\ \\text{eV}$ matches no energy gap"
    ],
    "correctAnswer": 0,
    "explanation": "The gap is $10.2\\ \\text{eV}$. A photon is absorbed whole or not at all, so an $11.0\\ \\text{eV}$ photon, which matches no gap, passes through. A colliding electron can hand over exactly $10.2\\ \\text{eV}$ and leave with the remaining $0.8\\ \\text{eV}$ as kinetic energy. Applying the all-or-nothing photon rule to the electron gives the answer that neither works.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "Thorium-232 ($Z = 90$) decays through a long series of alpha and beta-minus emissions and ends as stable lead-208 ($Z = 82$). How many alpha particles and how many beta-minus particles are emitted in the complete series for one thorium nucleus?",
    "options": [
      "4 alpha and 6 beta-minus",
      "6 alpha and 2 beta-minus",
      "8 alpha and 6 beta-minus",
      "6 alpha and 4 beta-minus"
    ],
    "correctAnswer": 3,
    "explanation": "Only alpha decay changes the mass number, so $\\dfrac{232 - 208}{4} = 6$ alpha particles. Six alphas would lower $Z$ by 12, to 78, but the final $Z$ is 82, so 4 beta-minus decays must each raise $Z$ by 1. Stopping at the net change in $Z$ of 8 without accounting for the alphas' effect on $Z$ leads to the wrong beta count.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "A radiopharmacy vial contains two radioisotopes that decay to stable products. Isotope X has a half-life of 2 hours and isotope Y has a half-life of 8 hours. At noon each contributes $400\\ \\text{MBq}$, for a total activity of $800\\ \\text{MBq}$. What is the total activity of the vial at 8 p.m.?",
    "options": [
      "$225\\ \\text{MBq}$",
      "$50\\ \\text{MBq}$",
      "$400\\ \\text{MBq}$",
      "$100\\ \\text{MBq}$"
    ],
    "correctAnswer": 0,
    "explanation": "In 8 hours X passes through 4 half-lives, falling to $\\dfrac{400}{16} = 25\\ \\text{MBq}$, and Y through 1 half-life, falling to $200\\ \\text{MBq}$, for a total of $225\\ \\text{MBq}$. Each isotope decays on its own schedule. Applying X's 4 half-lives to the whole $800\\ \\text{MBq}$ gives $50\\ \\text{MBq}$, and applying Y's single half-life to all of it gives $400\\ \\text{MBq}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "Two freshly prepared samples have equal activities (decays per second). Isotope A has a half-life of 1 day and isotope B has a half-life of 4 days, and both decay to stable products. Four days later, what is the ratio of the number of undecayed B nuclei to the number of undecayed A nuclei?",
    "options": [
      "$4$",
      "$8$",
      "$32$",
      "$16$"
    ],
    "correctAnswer": 2,
    "explanation": "Activity is the decay constant times the number of nuclei, and B's decay constant is one fourth of A's, so equal activities mean B starts with 4 times as many nuclei. After 4 days B keeps $\\dfrac{1}{2}$ of its nuclei and A keeps $\\dfrac{1}{16}$, so the ratio is $4 \\times \\dfrac{1/2}{1/16} = 32$. Starting from equal numbers of nuclei gives 8, which is the ratio of the activities at that time.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "In the fusion reaction ²H + ³H → ⁴He + n, the binding energies per nucleon are $1.1\\ \\text{MeV}$ for ²H, $2.8\\ \\text{MeV}$ for ³H and $7.1\\ \\text{MeV}$ for ⁴He. The reacting nuclei have negligible kinetic energy and momentum, and the energy released appears as kinetic energy of the two products. Approximately how much kinetic energy does the neutron carry away?",
    "options": [
      "$17.8\\ \\text{MeV}$",
      "$8.9\\ \\text{MeV}$",
      "$3.6\\ \\text{MeV}$",
      "$14.2\\ \\text{MeV}$"
    ],
    "correctAnswer": 3,
    "explanation": "Total binding energy rises from $2(1.1) + 3(2.8) = 10.6\\ \\text{MeV}$ to $4(7.1) = 28.4\\ \\text{MeV}$, releasing $17.8\\ \\text{MeV}$. The products leave with equal and opposite momenta, and since $K = \\dfrac{p^2}{2m}$ the energy divides inversely with mass: the neutron takes $\\dfrac{4}{5}$, about $14.2\\ \\text{MeV}$. Giving the heavier helium nucleus the larger share assigns the neutron $3.6\\ \\text{MeV}$, and an equal split gives $8.9\\ \\text{MeV}$.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "In a PET scan, a glucose analog labeled with ¹⁸F ($Z = 9$) accumulates in metabolically active tissue, where the ¹⁸F nuclei decay by positron emission. The rest energy of an electron is $511\\ \\text{keV}$. What is the daughter nucleus, and what radiation reaches the detector ring from each decay?",
    "options": [
      "¹⁸Ne; two $511\\ \\text{keV}$ photons in opposite directions",
      "¹⁸O; one $1022\\ \\text{keV}$ photon in a random direction",
      "¹⁸Ne; one $1022\\ \\text{keV}$ photon in a random direction",
      "¹⁸O; two $511\\ \\text{keV}$ photons in opposite directions"
    ],
    "correctAnswer": 3,
    "explanation": "Positron emission converts a proton to a neutron, so $Z$ drops from 9 to 8 (oxygen) at the same mass number. The positron annihilates with a nearby electron, and because the pair is nearly at rest, momentum conservation requires two photons of $511\\ \\text{keV}$ traveling in opposite directions. Neon would be the daughter of beta-minus decay, and a single photon could not conserve momentum.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "For a one-electron species with nuclear charge $Z$, the energy levels are $E_n = -13.6\\ \\text{eV}\\times\\dfrac{Z^2}{n^2}$. Hydrogen emits a $10.2\\ \\text{eV}$ photon in the transition from $n = 2$ to $n = 1$. Which transition in the He⁺ ion ($Z = 2$) emits a photon of the same energy?",
    "options": [
      "$n = 4$ to $n = 2$",
      "$n = 2$ to $n = 1$",
      "$n = 3$ to $n = 2$",
      "$n = 8$ to $n = 4$"
    ],
    "correctAnswer": 0,
    "explanation": "With $Z = 2$ the levels are $-\\dfrac{54.4}{n^2}\\ \\text{eV}$, so He⁺ levels with $n = 2$ and $n = 4$ sit at $-13.6$ and $-3.4\\ \\text{eV}$, the same as hydrogen's $n = 1$ and $n = 2$. The $4 \\to 2$ transition therefore emits $10.2\\ \\text{eV}$. The $2 \\to 1$ transition in He⁺ emits 4 times as much, $40.8\\ \\text{eV}$.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-physics-atomic-nuclear-mcat",
    "question": "In an X-ray tube, electrons are accelerated from rest through the tube voltage and strike a metal target, producing photons with a range of energies. A radiographer raises the tube voltage from $50\\ \\text{kV}$ to $100\\ \\text{kV}$ and cuts the tube current in half. What happens to the shortest wavelength present in the X-ray beam?",
    "options": [
      "It becomes twice as long",
      "It becomes half as long",
      "It stays exactly the same",
      "It becomes one fourth as long"
    ],
    "correctAnswer": 1,
    "explanation": "The most energetic photon takes an electron's entire kinetic energy, $eV$, so $\\lambda_{\\min} = \\dfrac{hc}{eV}$. Doubling the voltage doubles the maximum photon energy and halves the shortest wavelength. The current sets only how many electrons arrive, and so how many photons are made, which is why combining the two changes to get no net effect is wrong.",
    "difficulty": "medium"
  }
]
