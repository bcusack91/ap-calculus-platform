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

export const hardBioBiochemQuestions: McatBankQuestion[] = [
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "The tetrapeptide Glu-His-Lys-Gly has these $\\text{p}K_a$ values: C-terminus 3.0, Glu side chain 4.0, His side chain 6.0, N-terminus 8.0, Lys side chain 10.0. It is loaded in low salt onto a cation-exchange column (negatively charged resin) equilibrated at pH 7.5. Which statement gives the peptide's isoelectric point and its behavior on the column?",
    "options": [
      "pI is 5.0, and the peptide flows through",
      "pI is 7.0, and the peptide flows through",
      "pI is 9.0, and the peptide binds the resin",
      "pI is 6.2, and the peptide binds the resin"
    ],
    "correctAnswer": 1,
    "explanation": "Fully protonated, the peptide is +3; losing protons at 3.0, 4.0 and 6.0 brings it to zero, and the next loss (8.0) makes it negative, so pI = (6.0 + 8.0)/2 = 7.0. At pH 7.5 it is slightly negative and passes through a negatively charged resin. Averaging the two highest values (8.0 and 10.0) to get 9.0 is the usual mistake: the species between those two steps carries a charge of −1, not zero.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A purified protein elutes from a gel-filtration column at $200\\ \\text{kDa}$. On SDS-PAGE without a reducing agent it gives a single band at $100\\ \\text{kDa}$. With β-mercaptoethanol added, SDS-PAGE gives two bands, at $60\\ \\text{kDa}$ and $40\\ \\text{kDa}$. Which description of the native protein fits all three results?",
    "options": [
      "Two 60/40 pairs; disulfides within pairs, none between pairs",
      "Two 60/40 pairs; disulfides link only the two 60 kDa chains",
      "One 60/40 pair; a single disulfide links the two chains",
      "Two 60/40 pairs; disulfides link all four chains together"
    ],
    "correctAnswer": 0,
    "explanation": "SDS breaks noncovalent contacts only, so the 100 kDa band is a covalent unit, and reduction shows that unit is one 60 kDa chain disulfide-bonded to one 40 kDa chain. The native mass of 200 kDa means two such units associate noncovalently. A single 60/40 pair explains both gels but ignores the gel-filtration mass, which is the tempting shortcut.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A small enzyme contains four cysteines that form two specific disulfide bonds in its native state. It is fully reduced and unfolded in $8\\ \\text{M}$ urea, then reoxidized by air while still in urea, so that two intramolecular disulfides form at random. Finally the urea is removed by dialysis, with no thiol reagent present. About what fraction of the original activity is recovered?",
    "options": [
      "About 25%",
      "About 50%",
      "About 33%",
      "Nearly 100%"
    ],
    "correctAnswer": 2,
    "explanation": "The first cysteine can pair with any of 3 partners, and the remaining two must then pair with each other, so there are 3 equally likely pairings and only 1 is native: about 33%. With no thiol present the wrong disulfides cannot reshuffle after the urea is gone. \"Nearly 100%\" applies the idea that sequence determines structure, which holds only when the disulfides form after the chain has folded.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "In a wild-type protein, a surface aspartate (side chain $\\text{p}K_a$ 4.0) and a nearby histidine (side chain $\\text{p}K_a$ 6.5) form a salt bridge. A mutant replaces the aspartate with asparagine. Melting temperatures of both proteins are compared at four pH values. At which pH should the mutant be most destabilized relative to the wild type?",
    "options": [
      "pH 2.0",
      "pH 5.0",
      "pH 8.5",
      "pH 11.0"
    ],
    "correctAnswer": 1,
    "explanation": "The salt bridge exists only when aspartate is deprotonated (pH above 4.0) and histidine is protonated (pH below 6.5), so it contributes to stability at pH 5.0 and removing it costs the most there. Choosing pH 8.5 assumes histidine is positively charged near physiological pH because it is classed as basic, but above 6.5 its side chain is mostly neutral and the wild type has already lost the interaction.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "An octapeptide is digested separately with two proteases. Trypsin yields Gly-Tyr-Lys, Ala-Phe-Arg and Ser-Leu. Chymotrypsin yields Gly-Tyr, Lys-Ala-Phe and Arg-Ser-Leu. Which amino acid would the first cycle of Edman degradation release from the intact peptide, and what is the net charge of the intact peptide at pH 7?",
    "options": [
      "Glycine, with net charge +2",
      "Alanine, with net charge +2",
      "Glycine, with net charge +3",
      "Alanine, with net charge +3"
    ],
    "correctAnswer": 0,
    "explanation": "Ser-Leu has no Lys or Arg, so it is the C-terminal tryptic piece, and the chymotryptic fragment Lys-Ala-Phe shows that Lys comes directly before Ala: the sequence is Gly-Tyr-Lys-Ala-Phe-Arg-Ser-Leu, with glycine at the N-terminus. At pH 7 the N-terminus, Lys and Arg are each +1 and the C-terminus is −1, for +2. A charge of +3 forgets the C-terminal carboxylate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A protein with an isoelectric point of 10.5 gives a sharp band on SDS-PAGE. The same sample is then run on a native polyacrylamide gel at pH 8.3, with the sample wells at the cathode (negative) end and the anode at the far end. After staining, no band is found anywhere in the gel. What best explains the missing band?",
    "options": [
      "It is net negative and ran off the anode end of the gel",
      "It has no net charge and slowly diffused out of the well",
      "It is unfolded at this pH and cannot enter the gel pores",
      "It is net positive and moved from the well to the cathode"
    ],
    "correctAnswer": 3,
    "explanation": "At pH 8.3, below its pI of 10.5, the protein is net positive, so without SDS it moves toward the cathode, which is behind the wells, and never enters the gel. In SDS-PAGE the bound detergent gives every protein a large negative charge, which is why that gel worked. Saying it is net negative reverses the pI rule: a protein is negative only when the pH is above its pI.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "Calorimetry shows that folding of a small globular protein at $25\\ ^{\\circ}\\text{C}$ is endothermic ($\\Delta H > 0$), yet the folded state is favored. Folding buries many nonpolar side chains. Assume $\\Delta H$ and $\\Delta S$ of folding do not change with temperature. Which statement identifies the driving force and predicts the effect of cooling the solution toward $0\\ ^{\\circ}\\text{C}$?",
    "options": [
      "The chain gains conformational entropy; cooling destabilizes the fold",
      "Release of ordered water raises entropy; cooling stabilizes the fold",
      "Release of ordered water raises entropy; cooling destabilizes the fold",
      "New hydrogen bonds release heat; cooling stabilizes the fold"
    ],
    "correctAnswer": 2,
    "explanation": "With $\\Delta H > 0$, folding can be spontaneous only if $\\Delta S > 0$, and that entropy comes from water released from the nonpolar side chains, since the chain itself loses conformational entropy. Because $\\Delta G = \\Delta H - T\\Delta S$, lowering $T$ shrinks the favorable term and the fold becomes less stable. The intuition that cold always stabilizes proteins applies to enthalpy-driven processes, not to this one.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A $0.50\\ \\text{mmol}$ sample of the dipeptide Glu-Lys is dissolved with every ionizable group protonated and no excess acid present. It is titrated with $0.10\\ \\text{M}$ NaOH. The $\\text{p}K_a$ values are: C-terminus 3.5, Glu side chain 4.2, N-terminus 8.0, Lys side chain 10.5. What volume of NaOH has been added when the solution reaches the peptide's isoelectric point?",
    "options": [
      "$5\\ \\text{mL}$",
      "$10\\ \\text{mL}$",
      "$15\\ \\text{mL}$",
      "$20\\ \\text{mL}$"
    ],
    "correctAnswer": 1,
    "explanation": "The fully protonated peptide is +2 (N-terminus and Lys), so two protons, from the C-terminus and the Glu side chain, must be removed to reach net zero. That takes 2 × 0.50 = 1.0 mmol of base, or 10 mL of 0.10 M NaOH. The 5 mL answer treats the peptide like a simple amino acid that needs one equivalent, and 20 mL is the volume that removes all four protons.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A designer wants an 11-residue peptide to lie flat on a membrane surface as an α-helix, with one face buried in the lipid and the opposite face exposed to water. Every position will be lysine except for five leucines. Which set of positions for the leucines best produces this amphipathic helix?",
    "options": [
      "1, 3, 5, 7, 9",
      "1, 2, 3, 4, 5",
      "1, 3, 6, 8, 11",
      "1, 4, 5, 8, 11"
    ],
    "correctAnswer": 3,
    "explanation": "An α-helix has 3.6 residues per turn, about 100° per residue, so residues spaced 3, 4 and 7 apart fall on the same face: positions 1, 4, 5, 8 and 11 all lie within an arc of about 120°. Alternating positions (1, 3, 5, 7, 9) put side chains on one face of a β-strand, but in a helix they are spread around the whole circumference.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-amino-acids-proteins-mcat",
    "question": "A hemoglobin variant has a mutation that removes a salt bridge present only in the deoxygenated (T) state. The variant makes up half of a carrier's hemoglobin. Arterial oxygen saturation and lung function are normal. Compared with a person who has only normal hemoglobin, which pair of findings is most likely in the carrier?",
    "options": [
      "Lower $P_{50}$ and an elevated hematocrit",
      "Lower $P_{50}$ and a reduced hematocrit",
      "Higher $P_{50}$ and an elevated hematocrit",
      "Higher $P_{50}$ and a reduced hematocrit"
    ],
    "correctAnswer": 0,
    "explanation": "Destabilizing the T state shifts the equilibrium toward the high-affinity R state, so $P_{50}$ falls and less oxygen is unloaded in the tissues. The kidney senses the resulting tissue hypoxia and releases erythropoietin, which raises the hematocrit. Predicting a reduced hematocrit assumes any abnormal hemoglobin causes anemia, but this variant is stable and simply holds oxygen too tightly.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "Initial rates for an enzyme were measured without and with a fixed concentration of inhibitor I:\n\n| [S] (mM) | No inhibitor (µM/s) | With I (µM/s) |\n|---|---|---|\n| 1 | 9.1 | 8.3 |\n| 10 | 50 | 33 |\n| 1000 | 99 | 50 |\n\nTo which form of the enzyme does I most likely bind?",
    "options": [
      "Only the enzyme-substrate complex",
      "Only the free enzyme, at its active site",
      "Free enzyme and complex, equally well",
      "The active site, through a covalent bond"
    ],
    "correctAnswer": 0,
    "explanation": "Without I the data fit $V_{\\text{max}} = 100$ and $K_m = 10$; with I they fit $V_{\\text{max}} = 50$ and $K_m = 5$, since inhibition is slight at low [S] and reaches 50% at saturation. Both constants falling by the same factor means I binds only the ES complex (uncompetitive). A competitive inhibitor gives the opposite trend, strong inhibition at low [S] that vanishes at 1000 mM.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "An enzyme with $K_m = 200\\ \\mu\\text{M}$ is assayed at an enzyme concentration that gives $V_{\\text{max}} = 2.0\\ \\mu\\text{M/s}$. The reaction is started with only $2.0\\ \\mu\\text{M}$ substrate. The product neither inhibits the enzyme nor reacts back. About how long does it take for the substrate concentration to fall to $0.50\\ \\mu\\text{M}$?",
    "options": [
      "$70\\ \\text{s}$",
      "$75\\ \\text{s}$",
      "$100\\ \\text{s}$",
      "$140\\ \\text{s}$"
    ],
    "correctAnswer": 3,
    "explanation": "Because [S] is far below $K_m$, the rate is $(V_{\\text{max}}/K_m)[\\text{S}]$, a first-order decay with $k = 2.0/200 = 0.010\\ \\text{s}^{-1}$ and a half-life of about 0.69/0.010 = 69 s. Falling from 2.0 to 0.50 µM takes two half-lives, about 140 s. The 75 s answer assumes the initial rate of 0.02 µM/s stays constant while 1.5 µM is consumed, but the rate drops as the substrate is used up.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "A Lineweaver-Burk plot for an enzyme has a y-intercept of $0.020\\ \\text{s}/\\mu\\text{M}$ and an x-intercept of $-0.10\\ \\mu\\text{M}^{-1}$. Adding an inhibitor doubles the slope of the line but leaves the y-intercept unchanged. What is the initial velocity in the presence of the inhibitor when the substrate concentration is $20\\ \\mu\\text{M}$?",
    "options": [
      "$17\\ \\mu\\text{M/s}$",
      "$25\\ \\mu\\text{M/s}$",
      "$33\\ \\mu\\text{M/s}$",
      "$50\\ \\mu\\text{M/s}$"
    ],
    "correctAnswer": 1,
    "explanation": "The intercepts give $V_{\\text{max}} = 1/0.020 = 50\\ \\mu\\text{M/s}$ and $K_m = 1/0.10 = 10\\ \\mu\\text{M}$. The slope is $K_m/V_{\\text{max}}$, so doubling it with $V_{\\text{max}}$ unchanged means the apparent $K_m$ is 20 µM, and $v = 50 \\times 20/(20 + 20) = 25\\ \\mu\\text{M/s}$. The 33 µM/s answer uses the uninhibited $K_m$ of 10 µM, and 17 µM/s wrongly halves $V_{\\text{max}}$ instead.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "A multisubunit enzyme shows sigmoidal kinetics and is inhibited by the end product of its pathway. Its regulatory subunits bind the end product and stabilize the low-affinity T state. Gentle chemical treatment removes the regulatory subunits and leaves intact catalytic subunits with an unchanged $V_{\\text{max}}$. Which description fits the treated enzyme?",
    "options": [
      "Hyperbolic curve, higher $K_{0.5}$, no response to end product",
      "Sigmoidal curve, lower $K_{0.5}$, still inhibited by end product",
      "Hyperbolic curve, lower $K_{0.5}$, no response to end product",
      "Sigmoidal curve, higher $K_{0.5}$, no response to end product"
    ],
    "correctAnswer": 2,
    "explanation": "Without the subunits that hold the T state, the catalytic subunits stay in the high-affinity form, so the curve becomes hyperbolic and half-saturation occurs at a lower [S]. The binding site for the end product is gone, so inhibition is lost. Expecting a higher $K_{0.5}$ assumes that damaging a regulated enzyme must make it worse, when here regulation was what restrained it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "An enzyme incubated with compound X loses 80% of its activity, and extensive dialysis against buffer does not restore any of it. In a second experiment the enzyme is first saturated with its substrate, then exposed to X for the same time and dialyzed; it retains nearly full activity. Which conclusion about X is best supported?",
    "options": [
      "It reversibly competes with substrate for the active site",
      "It covalently modifies a residue within the active site",
      "It covalently modifies a residue at an allosteric site",
      "It reversibly binds only the enzyme-substrate complex"
    ],
    "correctAnswer": 1,
    "explanation": "Activity that does not return after dialysis shows the inhibitor is not in a freely reversible equilibrium, so it is bound covalently. Substrate occupying the active site protects the enzyme, which places the modified residue in that site. Calling X a competitive inhibitor explains the protection by substrate but not the failure of dialysis to remove it.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "Catalysis by an enzyme requires an active-site histidine (side chain $\\text{p}K_a$ 6.0) to act as a general base and a lysine (side chain $\\text{p}K_a$ 10.0) to act as a general acid in the first step. Assuming these are the only pH effects and that substrate is saturating, the rate at pH 5.0 is about what percentage of the maximal rate measured near pH 8.0?",
    "options": [
      "About 9%",
      "About 50%",
      "About 91%",
      "About 1%"
    ],
    "correctAnswer": 0,
    "explanation": "A general base must be deprotonated and a general acid protonated. At pH 5.0, one unit below the histidine $\\text{p}K_a$, the ratio of deprotonated to protonated histidine is 1:10, so only 1/11, about 9%, of the enzyme is active, while lysine is fully protonated. Answering 91% takes the protonated fraction of histidine, which is the inactive form here.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "An infant has an inherited absence of enteropeptidase, the brush-border enzyme of the duodenum. Pancreatic secretion is normal in volume, every pancreatic gene product is normal, and gastric function is normal. Which pattern of enzyme activity is expected in the lumen of the small intestine after a mixed meal?",
    "options": [
      "Only trypsin activity is lost; other proteases are normal",
      "All pancreatic enzymes, including amylase, are inactive",
      "All pancreatic proteases are inactive; amylase is normal",
      "Only pepsin activity is lost; pancreatic enzymes normal"
    ],
    "correctAnswer": 2,
    "explanation": "Enteropeptidase cleaves trypsinogen to trypsin, and trypsin then activates the other zymogens (chymotrypsinogen, proelastase, procarboxypeptidases), so without it the whole protease cascade fails. Amylase is secreted in active form and does not depend on the cascade. Saying only trypsin is lost misses the fact that trypsin is the activator of the other proteases.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "A point mutation makes an enzyme bind its substrate 100 times more tightly, lowering the free energy of the ES complex, but does not change how well the enzyme binds the transition state. Substrate binding is at rapid equilibrium and the chemical step is rate-limiting. How do $k_{\\text{cat}}$ and $k_{\\text{cat}}/K_m$ of the mutant compare with the wild type?",
    "options": [
      "$k_{\\text{cat}}$ is unchanged; $k_{\\text{cat}}/K_m$ rises 100-fold",
      "$k_{\\text{cat}}$ rises 100-fold; $k_{\\text{cat}}/K_m$ rises 100-fold",
      "$k_{\\text{cat}}$ falls 100-fold; $k_{\\text{cat}}/K_m$ falls 100-fold",
      "$k_{\\text{cat}}$ falls 100-fold; $k_{\\text{cat}}/K_m$ is unchanged"
    ],
    "correctAnswer": 3,
    "explanation": "Lowering ES without lowering the transition state deepens the well the complex must climb out of, so $k_{\\text{cat}}$ falls 100-fold. $K_m$ also falls 100-fold, and $k_{\\text{cat}}/K_m$, which depends only on the gap between free E + S and the transition state, is unchanged. The tempting error is to assume tighter substrate binding always improves an enzyme; catalysis comes from binding the transition state better than the substrate.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "Enzyme A converts S to P. Its activity is measured with a coupled assay in which enzyme B oxidizes P using NAD⁺, and NADH formation is followed at $340\\ \\text{nm}$. Doubling the amount of A leaves the rate of absorbance change the same, while doubling the amount of B doubles it. S and NAD⁺ are saturating. What should the investigator conclude?",
    "options": [
      "Enzyme B limits the rate, so the assay does not report on A",
      "Enzyme A is saturated, so the assay shows its true $V_{\\text{max}}$",
      "Enzyme A is inhibited by NADH, so extra A cannot raise the rate",
      "NADH absorbance has saturated the detector at this wavelength"
    ],
    "correctAnswer": 0,
    "explanation": "A valid coupled assay must respond in proportion to the enzyme being measured. Here the signal tracks the amount of B and ignores the amount of A, so the coupling step is the slow step and P is piling up. Saturation of A with substrate is the tempting explanation, but at saturation the rate equals $k_{\\text{cat}}[\\text{E}]$ and would still double when A is doubled.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biochemistry-enzymes-kinetics-mcat",
    "question": "Three consecutive steps of a pathway were studied in resting muscle:\n\n| Enzyme | $K_{eq}$ | Mass-action ratio in the cell |\n|---|---|---|\n| X | 2000 | 0.1 |\n| Y | 0.4 | 0.3 |\n| Z | 5 | 4 |\n\nA drug that halves the activity of one enzyme is wanted to lower flux through the pathway. Which target is most effective, and why?",
    "options": [
      "Y, because its equilibrium constant is the smallest",
      "Z, because its mass-action ratio is the largest",
      "X, because its reaction is held far from equilibrium",
      "Any of them, because steady-state flux is equal in all"
    ],
    "correctAnswer": 2,
    "explanation": "For X the mass-action ratio is 20,000 times smaller than $K_{eq}$, so the enzyme is too slow to bring its reaction to equilibrium and its activity sets the flux. Y and Z run close to equilibrium (ratios of 0.75 and 0.8 of $K_{eq}$), with ample spare capacity, so halving them barely matters. A small $K_{eq}$ for Y is the tempting choice, but an unfavorable equilibrium constant does not make a step rate-limiting.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "Human red blood cells are incubated with glucose labeled with ¹⁴C at carbon 1, and a small, steady release of ¹⁴CO₂ is detected. Adding methylene blue, a dye that oxidizes NADPH nonenzymatically, increases the ¹⁴CO₂ release several-fold. Which explanation accounts for both observations?",
    "options": [
      "Pyruvate dehydrogenase releases C1, and the dye regenerates NAD⁺",
      "The citric acid cycle releases C1, and the dye accepts electrons",
      "The pentose phosphate pathway releases C1, and NADP⁺ speeds it",
      "Pyruvate decarboxylase releases C1, and the dye regenerates NAD⁺"
    ],
    "correctAnswer": 2,
    "explanation": "Red cells have no mitochondria, so their only CO₂-releasing reaction is 6-phosphogluconate dehydrogenase in the oxidative pentose phosphate pathway, which removes C1 of glucose. That pathway is limited by NADP⁺ supply, so a dye that reoxidizes NADPH speeds it. Pyruvate dehydrogenase is the reflex answer for CO₂ from glucose, but it is mitochondrial, and C1 of glucose becomes the methyl carbon of pyruvate anyway.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A mouse is engineered so that the liver bifunctional enzyme PFK-2/FBPase-2 has alanine in place of the serine normally phosphorylated by protein kinase A. After a long fast, when glucagon is high and liver glycogen is depleted, how do hepatic fructose 2,6-bisphosphate and blood glucose in the mutant compare with those in a wild-type mouse?",
    "options": [
      "Fructose 2,6-bisphosphate higher; blood glucose lower",
      "Fructose 2,6-bisphosphate higher; blood glucose higher",
      "Fructose 2,6-bisphosphate lower; blood glucose lower",
      "Fructose 2,6-bisphosphate lower; blood glucose higher"
    ],
    "correctAnswer": 0,
    "explanation": "Phosphorylation by protein kinase A normally switches the liver enzyme from kinase to phosphatase, which lowers fructose 2,6-bisphosphate. The mutant cannot be phosphorylated, so the level stays high, PFK-1 stays activated and fructose 1,6-bisphosphatase stays inhibited. Gluconeogenesis is therefore impaired and fasting glucose is lower. Pairing a high level with high glucose forgets that this signal favors glycolysis over glucose output.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A patient lacks the muscle isoform of glycogen phosphorylase; the liver isoform is normal. The patient performs forearm exercise while a blood-pressure cuff blocks arterial inflow, and venous blood from that arm is sampled. On another day, blood glucose is measured after an overnight fast. Which results are expected?",
    "options": [
      "Lactate fails to rise; fasting glucose is low",
      "Lactate fails to rise; fasting glucose is normal",
      "Lactate rises excessively; fasting glucose is normal",
      "Lactate rises excessively; fasting glucose is low"
    ],
    "correctAnswer": 1,
    "explanation": "With blood flow blocked, the working muscle can use only its own glycogen, and without phosphorylase it cannot feed glycolysis, so lactate does not rise. Fasting blood glucose depends on liver glycogen and gluconeogenesis, which are intact, and muscle never exports glucose because it lacks glucose 6-phosphatase. Expecting fasting hypoglycemia confuses the muscle and liver isoforms.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "During an anaerobic sprint, a muscle fiber removes 10 glucose residues from a glycogen particle. Nine of them were held by α-1,4 linkages at chain ends and one was the residue attached by an α-1,6 linkage at a branch point. All ten are converted to lactate. What is the net yield of ATP?",
    "options": [
      "20 ATP",
      "27 ATP",
      "29 ATP",
      "30 ATP"
    ],
    "correctAnswer": 2,
    "explanation": "Phosphorylase releases the nine α-1,4 residues as glucose 1-phosphate using inorganic phosphate, so the hexokinase step is skipped and each yields 3 ATP net, for 27. The debranching enzyme releases the α-1,6 residue by hydrolysis as free glucose, which costs an ATP at hexokinase and nets 2. The total is 29; the answer of 30 treats every residue as released by phosphorolysis, and 20 treats them all as free glucose.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A person who has fasted long enough to deplete liver glycogen drinks a large amount of ethanol, which the liver oxidizes to acetate. Compared with the same fast without ethanol, which set of blood changes is expected over the next few hours?",
    "options": [
      "Glucose higher; lactate/pyruvate ratio higher",
      "Glucose higher; lactate/pyruvate ratio lower",
      "Glucose lower; lactate/pyruvate ratio lower",
      "Glucose lower; lactate/pyruvate ratio higher"
    ],
    "correctAnswer": 3,
    "explanation": "Both steps of ethanol oxidation reduce NAD⁺, so the liver NADH/NAD⁺ ratio rises sharply. High NADH pushes pyruvate to lactate and oxaloacetate to malate, removing the substrates of gluconeogenesis at a time when it is the only source of glucose, so glucose falls and the lactate/pyruvate ratio rises. Predicting higher glucose treats ethanol as a carbohydrate-like fuel, but its carbons leave as acetate and cannot yield glucose.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A rat is fed raw egg white for several weeks; the avidin in it binds dietary biotin tightly and makes the animal biotin deficient. After a fast that exhausts liver glycogen, the rat is given one of four compounds. Which compound can still be converted to glucose at a normal rate?",
    "options": [
      "Lactate",
      "Glycerol",
      "Alanine",
      "Propionate"
    ],
    "correctAnswer": 1,
    "explanation": "Biotin is the cofactor of carboxylases. Lactate and alanine enter gluconeogenesis as pyruvate and need pyruvate carboxylase, and propionate needs propionyl-CoA carboxylase to reach succinyl-CoA, so all three are blocked. Glycerol is phosphorylated and oxidized to dihydroxyacetone phosphate, entering above the carboxylation step. Propionate is the tempting choice because it bypasses pyruvate, but its own entry route uses biotin.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A person is heterozygous for a pancreatic β-cell glucokinase variant whose $K_m$ for glucose is $2\\ \\text{mM}$ instead of the normal $8\\ \\text{mM}$; its $V_{\\text{max}}$ is normal. Glucose transport into β cells is rapid at all blood glucose concentrations. What is the most likely clinical picture?",
    "options": [
      "Fasting hypoglycemia with inappropriately high insulin",
      "Fasting hyperglycemia with inappropriately low insulin",
      "Normal fasting glucose with large post-meal glucose spikes",
      "Normal glucose control, because hexokinase sets the rate"
    ],
    "correctAnswer": 0,
    "explanation": "Glucokinase is the β-cell glucose sensor: insulin secretion follows the rate of glucose phosphorylation, which normally rises steeply only above fasting glucose (about 5 mM). With a $K_m$ of 2 mM the enzyme is already largely saturated at fasting glucose, so insulin is secreted when it should be shut off and glucose is driven low. Fasting hyperglycemia is the result of the opposite change, a higher $K_m$ or lost activity.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "Cultured muscle cells are exposed briefly to epinephrine, which is then washed out. Half of the cells are next given a membrane-permeant inhibitor of protein phosphatase 1, and all cells receive insulin and glucose. In the inhibitor-treated cells, what is the state of glycogen synthase and glycogen phosphorylase, and what happens to glycogen?",
    "options": [
      "Both are dephosphorylated; glycogen storage speeds up",
      "Both are dephosphorylated; glycogen is not stored",
      "Both remain phosphorylated; glycogen storage speeds up",
      "Both remain phosphorylated; glycogen is not stored"
    ],
    "correctAnswer": 3,
    "explanation": "Epinephrine leaves both enzymes phosphorylated, and insulin reverses this mainly through protein phosphatase 1. With the phosphatase blocked, both stay phosphorylated: synthase is inactive and phosphorylase is active, so glycogen is not stored despite insulin. The trap is to read \"phosphorylated\" as \"active\" for both enzymes; phosphorylation has opposite effects on the two.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "A tumor cell line has a complete deletion of the gene for glucose 6-phosphate dehydrogenase, yet it divides rapidly in glucose medium and makes nucleotides at a normal rate. Transketolase and transaldolase are normal. Which statement best describes the pentose phosphate pathway in these cells?",
    "options": [
      "Ribose 5-phosphate from 6-phosphogluconate; no NADPH is made",
      "Ribose 5-phosphate from glycolytic intermediates; no NADPH is made",
      "Ribose 5-phosphate from glycolytic intermediates; NADPH yield is normal",
      "Ribose 5-phosphate from 6-phosphogluconate; NADPH yield is halved"
    ],
    "correctAnswer": 1,
    "explanation": "The nonoxidative branch is reversible, so transketolase and transaldolase can build ribose 5-phosphate from fructose 6-phosphate and glyceraldehyde 3-phosphate with no oxidative step. Both NADPH-producing reactions lie in the oxidative branch, which cannot start without the deleted enzyme, so the pathway makes no NADPH. Assuming ribose can come only from 6-phosphogluconate treats the pathway as a one-way sequence.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-carbohydrate-metabolism-mcat",
    "question": "Arsenate can replace inorganic phosphate in the glyceraldehyde 3-phosphate dehydrogenase reaction. The product, 1-arseno-3-phosphoglycerate, hydrolyzes spontaneously and immediately to 3-phosphoglycerate. In a cell where arsenate fully replaces phosphate at this step, what are the net yields of ATP and NADH per glucose converted to pyruvate?",
    "options": [
      "Net 0 ATP and 2 NADH",
      "Net 2 ATP and 0 NADH",
      "Net −2 ATP and 2 NADH",
      "Net 0 ATP and 0 NADH"
    ],
    "correctAnswer": 0,
    "explanation": "The dehydrogenase still oxidizes the aldehyde, so 2 NADH form, but the acyl arsenate breaks down without passing through phosphoglycerate kinase, so those 2 ATP are lost. Pyruvate kinase still makes 2 ATP, which just repay the 2 ATP invested early: net zero. The answer of −2 ATP forgets pyruvate kinase, and \"0 ATP and 0 NADH\" assumes glycolysis is blocked when it is only uncoupled from ATP gain.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "During a prolonged fast, a person's liver breaks down $2\\ \\text{mol}$ of heptadecanoic acid, a saturated 17-carbon fatty acid, by β-oxidation. Counting only the carbon skeletons that β-oxidation releases, what is the maximum amount of glucose that can be produced by net synthesis from these fatty acids?",
    "options": [
      "$0\\ \\text{mol}$",
      "$1\\ \\text{mol}$",
      "$2\\ \\text{mol}$",
      "$5\\ \\text{mol}$"
    ],
    "correctAnswer": 1,
    "explanation": "Each 17-carbon chain gives seven acetyl-CoA and one propionyl-CoA. Acetyl-CoA cannot give net glucose because two carbons are lost as CO₂ in the citric acid cycle, but propionyl-CoA is carboxylated to succinyl-CoA and reaches oxaloacetate. Two three-carbon units make one glucose, so 2 mol of fatty acid gives 1 mol. Zero is the memorized rule for even-chain fatty acids, and 5 mol counts all 34 carbons.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Mice lacking acetyl-CoA carboxylase 2, the isoform attached to the outer mitochondrial membrane in muscle, are fed a high-carbohydrate diet. Compared with wild-type mice on the same diet, how does regulation of carnitine acyltransferase I in muscle differ, and how does the whole-body respiratory quotient (CO₂ produced per O₂ consumed) change?",
    "options": [
      "Carnitine acyltransferase I is less inhibited; the quotient falls",
      "Carnitine acyltransferase I is less inhibited; the quotient rises",
      "Carnitine acyltransferase I is more inhibited; the quotient falls",
      "Carnitine acyltransferase I is more inhibited; the quotient rises"
    ],
    "correctAnswer": 0,
    "explanation": "The carboxylase makes malonyl-CoA, the inhibitor of carnitine acyltransferase I. Without it malonyl-CoA is low, fatty acids enter mitochondria even in the fed state, and more fat is burned. Fat oxidation has a quotient near 0.7 compared with 1.0 for carbohydrate, so the quotient falls. Choosing a rise in the quotient gets the regulation right but reverses which fuel gives the lower ratio.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "A healthy volunteer fasts for four weeks under medical supervision, drinking only water. Urinary urea excretion is high during the first few days, then falls to less than half of that value by week four, although body fat and muscle are still plentiful. What best explains the fall?",
    "options": [
      "The brain oxidizes fatty acids directly, so less glucose is needed from protein",
      "The liver converts fatty acid carbon to glucose, so protein breakdown slows",
      "The brain oxidizes ketone bodies, so less amino acid carbon is needed for glucose",
      "Muscle protein is exhausted by week four, so little substrate is left for urea"
    ],
    "correctAnswer": 2,
    "explanation": "Early in a fast the brain runs on glucose made largely from amino acids, and their nitrogen leaves as urea. As ketone bodies rise, the brain takes most of its energy from them, glucose demand drops, and less muscle protein is broken down, so urea falls. Fatty acids do not cross the blood-brain barrier in useful amounts and even-chain fatty acids cannot be made into glucose, which rules out the two most tempting alternatives.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "A patient's plasma is milky after an overnight fast: triacylglycerol is extremely high while LDL cholesterol is low. Lipoprotein lipase protein is present on capillary endothelium in normal amounts. Infusing plasma from a healthy donor clears the patient's plasma for several days. A deficiency of which component best explains these findings?",
    "options": [
      "Apolipoprotein C-II",
      "Lipoprotein lipase",
      "The LDL receptor",
      "Apolipoprotein B-48"
    ],
    "correctAnswer": 0,
    "explanation": "Persistent chylomicrons and VLDL mean triacylglycerol is not being hydrolyzed at the capillary wall. The lipase is present, and the defect is corrected by donor plasma, so the missing factor circulates on lipoproteins: apolipoprotein C-II, the activator of lipoprotein lipase. Lipoprotein lipase deficiency gives the same plasma picture, but the enzyme is bound to endothelium and plasma would not supply it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "A statin lowers plasma LDL by about 40% in most patients. In a patient homozygous for a null mutation in the LDL receptor gene, the same dose inhibits hepatic HMG-CoA reductase equally well but lowers plasma LDL very little. Which statement best explains the difference?",
    "options": [
      "LDL falls mainly because less newly made cholesterol is exported",
      "LDL falls mainly because statins block cholesterol uptake in the gut",
      "LDL falls mainly because statins move cholesterol from LDL to HDL",
      "LDL falls mainly because low cell cholesterol induces LDL receptors"
    ],
    "correctAnswer": 3,
    "explanation": "When hepatocyte cholesterol falls, the cell raises transcription of the LDL receptor gene and clears more LDL from plasma; this is the main way statins lower LDL. A patient with no functional receptor gene cannot respond. The direct explanation, that less cholesterol is made and so less is exported, is tempting but is ruled out by the data: synthesis is inhibited equally in this patient, yet LDL barely changes.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Hepatocytes synthesize palmitate in medium containing H¹⁴CO₃⁻ and unlabeled glucose. Removing bicarbonate from the medium stops palmitate synthesis, confirming that it is required. When newly made palmitate is isolated from the labeled cells, where is the ¹⁴C found?",
    "options": [
      "In every even-numbered carbon",
      "In every odd-numbered carbon",
      "In none of the carbons",
      "In carbons 15 and 16 only"
    ],
    "correctAnswer": 2,
    "explanation": "Acetyl-CoA carboxylase adds the labeled CO₂ to acetyl-CoA to form malonyl-CoA, but that same carbon is released as CO₂ when malonyl units condense with the growing chain. The carboxylation serves only to make each condensation favorable, so every carbon of palmitate comes from acetyl groups and none is labeled. Expecting label in alternate carbons assumes all three carbons of malonyl-CoA are kept.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "A toddler with a deficiency of medium-chain acyl-CoA dehydrogenase becomes lethargic after a 14-hour fast during a viral illness. Insulin is appropriately low and glucagon is high. Which set of blood findings is expected at presentation?",
    "options": [
      "Low glucose, high ketones, high free fatty acids",
      "Low glucose, low ketones, high free fatty acids",
      "Normal glucose, low ketones, low free fatty acids",
      "High glucose, high ketones, high free fatty acids"
    ],
    "correctAnswer": 1,
    "explanation": "The hormonal response is normal, so adipose tissue releases fatty acids, but the liver cannot finish β-oxidation and makes little acetyl-CoA, hence few ketones. Gluconeogenesis also fails because it depends on ATP, NADH and acetyl-CoA (the activator of pyruvate carboxylase) from β-oxidation, while tissues without ketones burn more glucose. Low glucose with high ketones is the normal fasting pattern, which this defect prevents.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Isolated adipocytes are incubated with insulin in a medium that contains ¹⁴C-labeled glycerol and albumin-bound fatty acids, with no glucose or other carbon source. After an hour very little triacylglycerol has been made and almost none is labeled. Adding unlabeled glucose restores rapid triacylglycerol synthesis. What explains these results?",
    "options": [
      "Adipocytes lack fatty acyl-CoA synthetase and need glucose to activate fatty acids",
      "Insulin signaling requires glucose entry before lipoprotein lipase is activated",
      "Glucose supplies the NADPH needed to reduce fatty acids before esterification",
      "Adipocytes lack glycerol kinase and need glycolysis for glycerol 3-phosphate"
    ],
    "correctAnswer": 3,
    "explanation": "Triacylglycerol is built on glycerol 3-phosphate. Adipocytes have very little glycerol kinase, so free glycerol cannot be used and is not incorporated; they make the backbone by reducing dihydroxyacetone phosphate from glycolysis, which is why glucose rescues synthesis. The NADPH answer confuses esterification of ready-made fatty acids with fatty acid synthesis, which is not needed here.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Oleate is an 18-carbon fatty acid with one cis double bond at carbon 9. During its β-oxidation, an isomerase converts a cis-Δ³ intermediate into the trans-Δ² enoyl-CoA of the normal pathway. Using 2.5 ATP per NADH and 1.5 ATP per FADH₂, how does the ATP yield from complete oxidation of oleate compare with that of stearate (18:0)?",
    "options": [
      "1.5 ATP lower",
      "2.5 ATP lower",
      "4 ATP lower",
      "10 ATP lower"
    ],
    "correctAnswer": 0,
    "explanation": "In each normal round, acyl-CoA dehydrogenase makes the trans-Δ² double bond and produces one FADH₂. In one round of oleate oxidation the double bond is already there after isomerization, so that dehydrogenation is skipped and one FADH₂, worth 1.5 ATP, is not made. The number of rounds, NADH and acetyl-CoA are unchanged, so 4 ATP (a whole round) and 10 ATP (an acetyl-CoA) both overcount the loss.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "In hepatocytes from a well-fed rat, a drug blocks the citrate transporter of the inner mitochondrial membrane; no enzyme is affected directly. Compared with untreated fed hepatocytes, how do the rate of fatty acid synthesis and the activity of phosphofructokinase-1 change?",
    "options": [
      "Fatty acid synthesis falls; phosphofructokinase-1 activity falls",
      "Fatty acid synthesis rises; phosphofructokinase-1 activity falls",
      "Fatty acid synthesis falls; phosphofructokinase-1 activity rises",
      "Fatty acid synthesis is unchanged; phosphofructokinase-1 activity rises"
    ],
    "correctAnswer": 2,
    "explanation": "Acetyl-CoA for fatty acid synthesis leaves mitochondria as citrate, and cytosolic citrate also activates acetyl-CoA carboxylase, so blocking export cuts synthesis. Cytosolic citrate is an allosteric inhibitor of phosphofructokinase-1, so its fall relieves that inhibition and the enzyme becomes more active. Predicting that both fall treats citrate as a general \"fed\" signal instead of a specific inhibitor of glycolysis.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Isolated liver mitochondria supplied with ADP and phosphate consume O₂ rapidly when given glutamate plus malate. Compound X stops this O₂ consumption. Adding succinate then restores O₂ consumption and ATP synthesis. Which statement identifies the site blocked by X and the approximate ATP made per oxygen atom reduced once succinate is added?",
    "options": [
      "Complex I; about 1.5 ATP per oxygen atom",
      "Complex I; about 2.5 ATP per oxygen atom",
      "Complex III; about 1.5 ATP per oxygen atom",
      "ATP synthase; about 2.5 ATP per oxygen atom"
    ],
    "correctAnswer": 0,
    "explanation": "Glutamate and malate generate NADH, which enters at Complex I; succinate feeds electrons through Complex II to ubiquinone. Rescue by succinate means everything from ubiquinone onward works, so the block is at Complex I. Electrons from succinate skip the proton pumping of Complex I and give about 1.5 ATP per oxygen atom; 2.5 is the value for NADH, which is no longer being oxidized.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Mitochondria from two tissues are given succinate, ADP and phosphate. Oligomycin lowers O₂ consumption by 80% in liver mitochondria but by only 10% in mitochondria from tissue T. In both preparations cyanide abolishes O₂ consumption completely. What best explains the result in tissue T?",
    "options": [
      "Electrons bypass Complex IV and reduce oxygen directly",
      "ATP is made mainly by substrate-level phosphorylation",
      "Protons re-enter the matrix through an uncoupling protein",
      "ADP enters the matrix faster through its translocase"
    ],
    "correctAnswer": 2,
    "explanation": "Oligomycin blocks proton flow through ATP synthase; in coupled mitochondria the gradient then builds up and stalls electron transport. If respiration continues, protons must be returning to the matrix by another route, as through the uncoupling protein of brown fat. A bypass of Complex IV is ruled out because cyanide, which inhibits Complex IV, still stops all O₂ consumption.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "In a cell, the ATP/ADP concentration ratio is 10 and phosphate is $1\\ \\text{mM}$. For ATP hydrolysis, $\\Delta G^{\\circ\\prime} = -30\\ \\text{kJ/mol}$, and $RT\\ln 10 \\approx 6\\ \\text{kJ/mol}$. Each proton that returns to the matrix through ATP synthase releases $20\\ \\text{kJ/mol}$. What is the minimum whole number of protons needed to make one ATP under these conditions?",
    "options": [
      "1 proton",
      "2 protons",
      "3 protons",
      "4 protons"
    ],
    "correctAnswer": 2,
    "explanation": "For hydrolysis, $Q = [\\text{ADP}][\\text{P}_i]/[\\text{ATP}] = (0.1)(10^{-3}) = 10^{-4}$, so $\\Delta G = -30 + 6(-4) = -54\\ \\text{kJ/mol}$ and synthesis costs +54 kJ/mol. That needs 54/20 = 2.7, so at least 3 protons. Using the standard value of 30 kJ/mol, or leaving out the phosphate concentration (36 kJ/mol), gives 2 protons, which would not supply enough energy in the cell.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Standard reduction potentials: NAD⁺/NADH $-0.32\\ \\text{V}$; ubiquinone/ubiquinol $+0.05\\ \\text{V}$; cytochrome c (Fe³⁺/Fe²⁺) $+0.25\\ \\text{V}$; O₂/H₂O $+0.82\\ \\text{V}$. A substrate couple has $E^{\\circ\\prime} = +0.15\\ \\text{V}$. Its dehydrogenase passes electrons to the earliest of these carriers that can accept them spontaneously under standard conditions. Which carrier is that, and how does the ATP yield compare with that of FADH₂?",
    "options": [
      "Ubiquinone; the yield is the same as that of FADH₂",
      "Cytochrome c; the yield is lower than that of FADH₂",
      "Cytochrome c; the yield is the same as that of FADH₂",
      "NAD⁺; the yield is higher than that of FADH₂"
    ],
    "correctAnswer": 1,
    "explanation": "Electrons flow spontaneously only to a couple with a more positive potential, so a donor at +0.15 V cannot reduce NAD⁺ or ubiquinone (+0.05 V) but can reduce cytochrome c (+0.25 V). Entering at cytochrome c, the electrons pass only Complex IV and miss the proton pumping of Complex III that FADH₂ electrons use, so the yield is lower. Choosing ubiquinone copies the FADH₂ route without checking the potentials.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Heart mitochondria are given acetyl-CoA labeled with ¹⁴C only in its carbonyl carbon, together with unlabeled oxaloacetate. Follow one labeled acetyl group through exactly one full turn of the citric acid cycle, ending with regenerated oxaloacetate. What fraction of the ¹⁴C is released as CO₂ during that first turn?",
    "options": [
      "None of it",
      "One quarter of it",
      "One half of it",
      "All of it"
    ],
    "correctAnswer": 0,
    "explanation": "The two CO₂ molecules released in a turn come from the carboxyl groups that were contributed by oxaloacetate, not from the acetyl group that has just entered. The labeled carbon is carried through succinate into the new oxaloacetate and is lost only in later turns. \"All of it\" follows from the bookkeeping that two carbons enter and two leave per turn, which is true for the count but not for the identity of the atoms.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Perfused, well-oxygenated heart muscle oxidizing glucose is treated with aminooxyacetate, which inhibits aspartate aminotransferase in both the cytosol and the mitochondria. The electron transport chain and the dehydrogenases of the citric acid cycle are not directly affected. What is the most likely immediate metabolic change?",
    "options": [
      "Lactate production falls as pyruvate oxidation speeds up",
      "Glycolysis is unaffected, since NADH crosses the inner membrane",
      "Fatty acid oxidation stops, since its NADH cannot be reoxidized",
      "Lactate production rises although oxygen supply is plentiful"
    ],
    "correctAnswer": 3,
    "explanation": "Heart muscle moves the electrons of cytosolic NADH into mitochondria with the malate-aspartate shuttle, which needs aspartate aminotransferase on both sides of the membrane. With the shuttle blocked, glycolytic NADH accumulates and is reoxidized by lactate dehydrogenase instead, so lactate rises even with ample oxygen. NADH itself cannot cross the inner membrane, and NADH from fatty acid oxidation is already in the matrix.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "Mice lacking all pyruvate dehydrogenase kinase activity in liver and muscle are fasted for 24 hours. Compared with fasted wild-type mice, what is the state of the pyruvate dehydrogenase complex in these tissues, and how do blood glucose and blood lactate differ?",
    "options": [
      "Complex stays active; glucose is higher and lactate is lower",
      "Complex stays active; glucose and lactate are both lower",
      "Complex stays inactive; glucose is lower and lactate is higher",
      "Complex stays inactive; glucose and lactate are both higher"
    ],
    "correctAnswer": 1,
    "explanation": "The kinase inactivates the complex by phosphorylation during fasting, which saves pyruvate, lactate and alanine for gluconeogenesis. Without the kinase the complex stays active and burns these three-carbon units to acetyl-CoA, which cannot be turned back into glucose, so both lactate and fasting glucose are lower. Thinking that loss of a kinase leaves the complex inactive reverses the rule: this enzyme is active when dephosphorylated.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "In working muscle, adenylate kinase keeps the reaction 2 ADP ⇌ ATP + AMP close to equilibrium. During a sprint, ATP falls by only about 10% while ADP doubles. About how does the AMP concentration change, and what does this imply for enzymes that sense the energy status of the cell?",
    "options": [
      "AMP rises about 2-fold, the same relative signal as that of ADP",
      "AMP falls about 10%, the same relative signal as that of ATP",
      "AMP rises about 10%, a mirror image of the change seen in ATP",
      "AMP rises about 4-fold, a far larger signal than that of ATP"
    ],
    "correctAnswer": 3,
    "explanation": "At equilibrium $[\\text{AMP}] = K[\\text{ADP}]^2/[\\text{ATP}]$, so doubling ADP with ATP nearly constant raises AMP by a factor of 4/0.9, a little over 4. A 10% dip in ATP is therefore amplified into a several-fold rise in AMP, which is why phosphofructokinase-1 and AMP-activated protein kinase respond to AMP. The 2-fold answer forgets that ADP is squared in the equilibrium expression.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "A firefighter rescued from a fire of burning plastics is confused and breathing rapidly. Hemoglobin concentration and arterial $P_{\\text{O}_2}$ are normal, and no carbon monoxide is detected. The toxin involved binds the Fe³⁺ form of cytochrome a₃. Which additional blood findings are expected?",
    "options": [
      "High venous O₂ content and high blood lactate",
      "Low venous O₂ content and high blood lactate",
      "High venous O₂ content and low blood lactate",
      "Low venous O₂ content and low blood lactate"
    ],
    "correctAnswer": 0,
    "explanation": "Cytochrome a₃ is part of Complex IV, so the toxin stops the transfer of electrons to oxygen. Oxygen is delivered normally but cannot be used, so venous blood returns still rich in oxygen, and cells fall back on glycolysis with lactate as the end product. Low venous oxygen is the pattern of poor delivery (low flow or low arterial oxygen), where tissues extract more, not of blocked utilization.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biochemistry-bioenergetics-mcat",
    "question": "In an ATP synthase, each c subunit of the membrane ring carries one proton across per full rotation, and one full rotation makes 3 ATP. A bacterium pumps 10 protons per NADH oxidized and has a ring of 12 c subunits. Ignoring transport costs, how many ATP does it make per NADH, and how would a ring of 8 subunits change this?",
    "options": [
      "3.6 ATP; a ring of 8 would give fewer",
      "2.5 ATP; a ring of 8 would give more",
      "2.5 ATP; a ring of 8 would give fewer",
      "0.83 ATP; a ring of 8 would give more"
    ],
    "correctAnswer": 1,
    "explanation": "A ring of 12 uses 12 protons per rotation for 3 ATP, or 4 protons per ATP, so 10 protons give 10/4 = 2.5 ATP. A ring of 8 needs only 8/3 protons per ATP, so the same 10 protons give 3.75 ATP, which is more. The 0.83 answer divides 10 by 12 and forgets that each rotation makes 3 ATP; expecting fewer ATP from a smaller ring assumes more subunits means more output.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "Fibroblasts from a patient accumulate undigested material in lysosomes and secrete many different acid hydrolases into the culture medium. The secreted enzymes are fully active when assayed at pH 5, but normal fibroblasts cannot take them up. When the patient's cells are grown in medium conditioned by normal fibroblasts, they take up hydrolases from the medium and the stored material is cleared. The patient's cells most likely lack a functional:",
    "options": [
      "receptor that sorts tagged hydrolases in the trans Golgi",
      "Golgi enzyme that adds the sorting tag to hydrolases",
      "proton pump that acidifies the lumen of the lysosome",
      "particle that directs nascent hydrolases into the ER"
    ],
    "correctAnswer": 1,
    "explanation": "The patient's cells can capture normal hydrolases and deliver them to working lysosomes, so the receptor and the acidic lysosome are intact. Their own enzymes are active but are not recognized by normal cells, so they must lack the mannose 6-phosphate tag added in the Golgi. A missing receptor is tempting because it also causes secretion, but then enzymes supplied from outside could not be taken up and routed either.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "A red blood cell with an internal osmolarity of 300 mOsm is placed in a solution containing 200 mOsm NaCl plus 300 mOsm urea. The membrane is highly permeable to water, slowly permeable to urea, and effectively impermeable to NaCl. Assuming the cell does not lyse, which description of its volume over time is most accurate?",
    "options": [
      "It shrinks and then remains shrunken at equilibrium",
      "It shrinks and then returns to its starting volume",
      "It keeps its starting volume during the entire test",
      "It shrinks briefly, then swells past its starting volume"
    ],
    "correctAnswer": 3,
    "explanation": "Water moves faster than urea, so the 500 mOsm solution first pulls water out. Urea then equilibrates across the membrane and stops exerting an osmotic effect, leaving only 200 mOsm of nonpenetrating solute outside against 300 mOsm inside, so the cell ends larger than it began. Choosing permanent shrinkage treats total osmolarity as if it were tonicity.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "Sealed vesicles made from intestinal brush-border membrane contain the Na⁺-glucose cotransporter but no Na⁺/K⁺ pump and no ATP. When the vesicles are placed in medium containing NaCl and labeled glucose, glucose inside the vesicles rises above the medium concentration within one minute, then falls back to equal it. Which change would eliminate the transient overshoot without changing the final glucose level?",
    "options": [
      "Loading the vesicles with the same NaCl level as the medium",
      "Adding ouabain to the medium before the vesicles are added",
      "Doubling the labeled glucose concentration in the medium",
      "Adding ATP to the medium at the time glucose is added"
    ],
    "correctAnswer": 0,
    "explanation": "The overshoot is driven by the inward Na⁺ gradient, and it fades because nothing in the vesicle restores that gradient. With equal Na⁺ on both sides from the start, glucose simply equilibrates to the same final level with no overshoot. Ouabain and ATP are tempting because the process is called active transport, but the cotransporter itself uses no ATP and the vesicles contain no pump.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "A secretory protein with a cleavable N-terminal signal sequence is engineered to contain a 22-residue hydrophobic stop-transfer segment at its midpoint. Its mRNA is translated in vitro in the presence of ER-derived microsomes. The intact microsomes are then treated with a protease that cannot cross membranes. Which result is expected?",
    "options": [
      "The full-length protein is protected from the protease",
      "The entire protein is digested into small fragments",
      "Only the N-terminal half is protected from the protease",
      "Only the C-terminal half is protected from the protease"
    ],
    "correctAnswer": 2,
    "explanation": "The signal sequence starts translocation, so the N-terminal half is threaded into the lumen until the hydrophobic segment halts transfer and anchors in the membrane. The C-terminal half is then made on the cytosolic side, which is the outside of a microsome and exposed to protease. Full protection would be correct for the original secretory protein, which misses the effect of the added stop-transfer segment.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "A diploid cell in G1 (DNA content 2C) is placed in medium containing a drug that prevents actin filament assembly but has no effect on microtubules or on progression through the cell cycle. The cell is examined after two full cell cycle times have passed and it has returned to G1. What is observed?",
    "options": [
      "Four cells, each with one nucleus and 2C of DNA",
      "One cell with one nucleus containing 8C of DNA",
      "Two cells, each with two nuclei and 4C of DNA",
      "One cell with four nuclei and 8C of DNA in total"
    ],
    "correctAnswer": 3,
    "explanation": "Replication and the microtubule spindle are unaffected, so chromosomes segregate and nuclei re-form in each cycle, but without actin there is no contractile ring and no cytokinesis. Two rounds give 1, then 2, then 4 diploid nuclei in one cell, for 8C in total. A single 8C nucleus would result from a spindle poison, not from a block of actin.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "Two cultures of the same bacterial strain are grown for many generations, one at 20°C and one at 37°C. Membranes are isolated from each, and the lateral diffusion of a fluorescent lipid is measured by recovery after photobleaching, with both samples held at 30°C. Which result and explanation are most likely?",
    "options": [
      "Cold-grown recovers faster: it has more unsaturated tails",
      "Cold-grown recovers slower: it has more saturated tails",
      "Warm-grown recovers faster: it has more unsaturated tails",
      "Both recover equally: lipid makeup is fixed by the genome"
    ],
    "correctAnswer": 0,
    "explanation": "Cells adjust lipid composition to keep fluidity roughly constant, so cold-grown cells make more unsaturated (and shorter) tails. Compared at one temperature, that membrane is the more fluid and its bleached spot recovers faster. The opposite choice confuses the direct effect of cold on a membrane with the composition the cell builds in response to cold.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "A confluent epithelial monolayer is treated with a peptide that specifically disrupts tight junction strands and nothing else. Three measurements are compared before and after treatment: electrical resistance across the monolayer, spread of a small injected dye from one cell into its neighbors, and the location of a lipid-anchored protein normally restricted to the apical surface. What is expected after treatment?",
    "options": [
      "Resistance falls, dye spread stops, and the protein stays apical",
      "Resistance is unchanged, dye spread stops, and the protein stays apical",
      "Resistance falls, dye still spreads, and the protein reaches the basolateral side",
      "Resistance is unchanged, dye still spreads, and the protein reaches the basolateral side"
    ],
    "correctAnswer": 2,
    "explanation": "Tight junctions seal the paracellular path, so losing them lowers transepithelial resistance, and they also act as a fence, so an outer-leaflet apical protein can now diffuse to the basolateral surface. Dye passing from cytoplasm to cytoplasm travels through gap junctions, which are untouched. Picking the option where dye spread stops confuses the sealing junction with the communicating junction.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "Glucose uptake by isolated fat cells was measured with and without insulin (rates in arbitrary units).\n\n| Glucose (mM) | No insulin | Insulin |\n|---|---|---|\n| 1 | 8 | 25 |\n| 5 | 25 | 75 |\n| 20 | 40 | 120 |\n| 100 | 48 | 143 |\n\nWhich mechanism best accounts for the effect of insulin?",
    "options": [
      "Each transporter binds glucose with a higher affinity",
      "More transporters are present in the plasma membrane",
      "Glucose now crosses through an open, nonsaturable pore",
      "Transport becomes coupled to the inward Na⁺ gradient"
    ],
    "correctAnswer": 1,
    "explanation": "Both curves saturate, with maximal rates near 50 and 150, and both reach half of their maximum at 5 mM. An unchanged half-saturation concentration with a tripled maximum means three times as many identical carriers at the surface, which is how insulin acts on fat cells. Higher affinity is the tempting choice, but it would lower the half-saturation concentration and leave the maximum unchanged.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "In a temperature-sensitive yeast mutant, transport vesicles cannot bud from the ER at 37°C, but all other processes are normal. Cells are shifted to 37°C and then begin synthesizing a secreted glycoprotein that normally carries N-linked sugars and is made with a cleavable signal sequence. In what state does this protein accumulate?",
    "options": [
      "In the ER lumen, signal removed, core sugars attached",
      "In the ER lumen, signal intact, with no sugars attached",
      "In the cytosol, signal intact, with no sugars attached",
      "In the Golgi, signal removed, sugars fully processed"
    ],
    "correctAnswer": 0,
    "explanation": "Translocation into the ER, signal peptide cleavage, and addition of the core N-linked oligosaccharide all happen in the ER before any vesicle forms, so the protein gets that far and no farther. Only the later trimming and extension of the sugars, which occur in the Golgi, are missing. Choosing an intact signal with no sugars wrongly assumes those steps depend on leaving the ER.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "LDL dissociates from its receptor only in the acidic endosome, after which the receptor recycles to the cell surface and the LDL is delivered to lysosomes for digestion. Cultured liver cells are treated for several hours with a weak base that accumulates in endosomes and lysosomes and raises their pH to 7. Compared with untreated cells, treated cells will show:",
    "options": [
      "more surface LDL receptors and less cholesterol synthesis",
      "more surface LDL receptors and more cholesterol synthesis",
      "fewer surface LDL receptors and less cholesterol synthesis",
      "fewer surface LDL receptors and more cholesterol synthesis"
    ],
    "correctAnswer": 3,
    "explanation": "At neutral pH the receptor cannot release LDL, so receptors stay trapped inside with their cargo and the surface pool shrinks. Lysosomal hydrolases also fail at pH 7, so little free cholesterol is released, and the cell responds to the shortage by making more of its own. Predicting less synthesis assumes that LDL taken into the cell still delivers usable cholesterol.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "An asynchronous culture of human cells is treated with drug X for 24 hours. Flow cytometry then shows nearly all cells with a 4C DNA content. Microscopy shows intact nuclear envelopes and uncondensed chromatin, and biochemical assays show abundant cyclin B but very low CDK1 kinase activity. Drug X most likely inhibits:",
    "options": [
      "the assembly of tubulin into spindle microtubules",
      "the protease that cleaves cohesin at anaphase onset",
      "the phosphatase that removes inhibitory phosphate from CDK1",
      "the DNA polymerase that extends the leading strand"
    ],
    "correctAnswer": 2,
    "explanation": "The cells have finished S phase (4C) but show no sign of mitosis, so they are held in G2. Cyclin B is present, so CDK1 must be held off by its inhibitory phosphates, which the activating phosphatase normally removes. A spindle poison also gives 4C cells, which makes it tempting, but those cells arrest in mitosis with condensed chromosomes, no nuclear envelope, and high CDK1 activity.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "A boy with Klinefelter syndrome (47,XXY) has red-green color blindness, an X-linked recessive trait. His father has normal color vision, and his mother is a heterozygous carrier with normal vision. Assuming no crossing over between the color vision gene and the centromere, the nondisjunction event that produced this boy occurred in:",
    "options": [
      "maternal meiosis I",
      "maternal meiosis II",
      "paternal meiosis I",
      "paternal meiosis II"
    ],
    "correctAnswer": 1,
    "explanation": "To be color blind with two X chromosomes, the boy needs two copies of the mutant allele, and the father's only X is normal, so both X chromosomes came from the mother. Two identical copies of her mutant X are sister chromatids that failed to separate in meiosis II. Maternal meiosis I nondisjunction would deliver both homologs, one normal and one mutant, and the boy would have normal vision.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "In an animal with 2n = 8, one pair of homologous chromosomes fails to separate during meiosis I of a spermatocyte, and both homologs move to the same pole. Meiosis II then proceeds normally in both daughter cells. How many chromatids are present at metaphase II in the daughter cell that received the extra chromosome, and how many of the four resulting sperm carry a normal haploid set?",
    "options": [
      "10 chromatids; none of the four sperm",
      "10 chromatids; two of the four sperm",
      "5 chromatids; none of the four sperm",
      "8 chromatids; two of the four sperm"
    ],
    "correctAnswer": 0,
    "explanation": "The cell with the extra homolog holds 5 replicated chromosomes, which is 10 chromatids, and its partner holds 3. Normal meiosis II then gives two sperm with 5 chromosomes and two with 3, so none has the normal 4. Two normal sperm out of four is the outcome of nondisjunction in meiosis II, not meiosis I.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "Cyclin D-CDK4/6 drives the G1 to S transition by phosphorylating Rb, which then releases the transcription factor E2F. Tumor line 1 has lost both copies of the Rb gene. Tumor line 2 has intact Rb but greatly overexpresses cyclin D. Both lines are treated with a selective inhibitor of CDK4/6. Which outcome is expected?",
    "options": [
      "Line 1 arrests in G1 and line 2 arrests in G1",
      "Line 1 arrests in G1 and line 2 keeps dividing",
      "Line 1 arrests in G2 and line 2 arrests in G2",
      "Line 1 keeps dividing and line 2 arrests in G1"
    ],
    "correctAnswer": 3,
    "explanation": "In line 2 the only defect is upstream of Rb, so blocking the kinase leaves Rb unphosphorylated, E2F stays bound, and the cells stop in G1. Line 1 has no Rb at all, so E2F is free whether or not the kinase works, and the drug has nothing to act through. Expecting both to arrest ignores that a drug cannot restore a brake that is missing downstream of its target.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "A cell in S phase is fused with a cell in G2, producing a single cell with two nuclei in a shared cytoplasm. Replication origins can be prepared for firing only during G1, and the fused cell has normal checkpoint controls. What happens next?",
    "options": [
      "The G2 nucleus replicates its DNA again and reaches 8C",
      "The G2 nucleus does not replicate and waits to enter mitosis",
      "The S nucleus halts replication and enters mitosis early",
      "The G2 nucleus divides on schedule as the S nucleus replicates"
    ],
    "correctAnswer": 1,
    "explanation": "The S-phase cytoplasm contains replication activators, but the G2 nucleus has already used its origins and cannot prepare them again until it passes through G1, so it does not replicate a second time. The ongoing replication in the S nucleus also keeps the checkpoint active in the shared cytoplasm, so mitosis is delayed until both nuclei are ready. Rereplication is tempting because S-phase cytoplasm does trigger replication in a G1 nucleus.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "Yeast cells are engineered so that, only during meiosis, the cohesin subunit normally cut by separase is replaced with a version that cannot be cleaved. Chromosome replication, pairing of homologs, and crossing over all occur normally. What is the first defect expected?",
    "options": [
      "Homologs joined by chiasmata fail to separate in anaphase I",
      "Sister chromatids first fail to separate in anaphase II",
      "Spindle fibers fail to attach to kinetochores in metaphase I",
      "Sister chromatids separate prematurely during anaphase I"
    ],
    "correctAnswer": 0,
    "explanation": "After a crossover, homologs are held together because cohesin along the sister chromatid arms locks the exchanged segments in place. Anaphase I therefore requires cleavage of arm cohesin, and without it the bivalents cannot come apart. The anaphase II answer comes from thinking of cohesin only as the glue between sisters at the centromere and missing its role in holding chiasmata.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "A woman is heterozygous (Aa) for a recessive disease allele. During in vitro fertilization, the first polar body from one of her oocytes is removed and genotyped, and it contains both the A allele and the a allele. No nondisjunction has occurred. What can be concluded about the allele that the mature egg will carry?",
    "options": [
      "It will carry the normal allele, as the other was discarded",
      "It will carry the disease allele, as the other was discarded",
      "It may carry either one; the second polar body will show which",
      "It will carry both alleles, as the homologs did not separate"
    ],
    "correctAnswer": 2,
    "explanation": "The first polar body receives one replicated homolog, so finding both alleles in it means a crossover between the gene and the centromere made its two chromatids different. The homolog kept by the secondary oocyte is then also A on one chromatid and a on the other, and meiosis II decides which one stays in the egg. The first two options assume that meiosis I always separates the two alleles, which is true only without a crossover.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "In a mitotic cell, all chromosomes but one are attached to both spindle poles, and anaphase has not begun after a long delay. A researcher uses a laser to destroy the one kinetochore that has no microtubules attached. Anaphase then begins within minutes for all of the other chromosomes. This result best supports which model?",
    "options": [
      "Attached kinetochores each add to a signal that triggers anaphase",
      "Anaphase begins a fixed time after the nuclear envelope breaks down",
      "Damage to chromosomal DNA activates the anaphase-promoting complex",
      "An unattached kinetochore emits a signal that blocks anaphase"
    ],
    "correctAnswer": 3,
    "explanation": "Destroying the unattached kinetochore did not add any attachment, yet anaphase began, so the delay must have been caused by something that kinetochore was producing. That is a diffusible inhibitory signal from unattached kinetochores. The model in which attached kinetochores sum to a trigger fails because the number of attached kinetochores was the same before and after the laser pulse.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "Cells with unlabeled DNA complete exactly one S phase in medium containing a labeled nucleotide and are then moved to unlabeled medium for all later cycles. Chromosomes are examined at the third metaphase after the label was first added, counting the metaphase that directly follows the labeled S phase as the first. Assuming no exchange between sister chromatids, what labeling pattern is expected?",
    "options": [
      "Every chromosome has exactly one labeled chromatid",
      "About half the chromosomes have one labeled chromatid",
      "About a quarter of chromosomes have both chromatids labeled",
      "Every chromosome has two faintly labeled chromatids"
    ],
    "correctAnswer": 1,
    "explanation": "After the labeled S phase each chromatid has one labeled strand. At the second metaphase each chromosome has one labeled and one unlabeled chromatid, and these go to different daughter cells at random. In the third cycle a labeled chromosome yields one labeled chromatid and an unlabeled chromosome yields none, so about half show a single labeled chromatid. One labeled chromatid on every chromosome describes the second metaphase.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-cycle-mcat",
    "question": "The anaphase-promoting complex (APC/C) marks both securin and cyclin B for destruction. Cells are made to express a cyclin B that lacks the sequence recognized by APC/C, so it cannot be degraded, while securin is destroyed normally. Where do these cells arrest?",
    "options": [
      "After sister separation, with chromosomes still condensed",
      "At metaphase, with sister chromatids still held together",
      "In G2, with duplicated DNA and an intact nuclear envelope",
      "In the next G1, after cytokinesis has been completed"
    ],
    "correctAnswer": 0,
    "explanation": "Securin loss frees separase, so cohesin is cut and sister chromatids separate on time. Leaving mitosis requires CDK1 activity to fall, and with stable cyclin B it stays high, so chromosomes remain condensed and the cell cannot finish telophase and cytokinesis. A metaphase arrest is tempting but would require securin, not cyclin B, to be the protein that resists destruction.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "In a dideoxy sequencing reaction, a primer is extended along a single-stranded template. After electrophoresis, the six shortest extension products, listed from fastest-migrating to slowest-migrating, end in ddG, ddA, ddT, ddC, ddC and ddA. What is the sequence of the corresponding region of the template strand?",
    "options": [
      "5′-GATCCA-3′",
      "5′-TGGATC-3′",
      "5′-CTAGGT-3′",
      "5′-ACCTAG-3′"
    ],
    "correctAnswer": 1,
    "explanation": "The fastest fragment is the shortest, so reading from fast to slow gives the new strand 5′ to 3′: 5′-GATCCA-3′. The template is complementary and antiparallel, 3′-CTAGGT-5′, which written 5′ to 3′ is 5′-TGGATC-3′. The most common mistake is to report the newly made strand itself, or to write the complement without reversing its polarity.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "A researcher wants to amplify a double-stranded DNA segment by PCR. One strand of the segment reads 5′-ATGCCA...(300 bases)...GGTTAC-3′. Six-base primers are used here for simplicity, and each primer is written 5′ to 3′. Which pair of primers would amplify the entire segment exponentially?",
    "options": [
      "5′-ATGCCA-3′ and 5′-GTAACC-3′",
      "5′-ATGCCA-3′ and 5′-GGTTAC-3′",
      "5′-TACGGT-3′ and 5′-CCAATG-3′",
      "5′-TGGCAT-3′ and 5′-GGTTAC-3′"
    ],
    "correctAnswer": 0,
    "explanation": "One primer must match the 5′ end of the given strand so it can anneal to the complementary strand and extend inward: 5′-ATGCCA-3′. The other must anneal to the 3′ end of the given strand, so it is the reverse complement of GGTTAC, which is 5′-GTAACC-3′. Using GGTTAC as written gives two primers that both bind the same strand, so no exponential product forms.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "In the lac operon, the $I^{s}$ allele encodes a repressor that cannot bind inducer, and the $O^{c}$ allele is an operator that cannot bind repressor. A partial diploid E. coli has the chromosomal genotype $I^{s}\\,O^{+}\\,Z^{+}$ and carries a plasmid with $I^{+}\\,O^{c}\\,Z^{-}$. Glucose is absent. When is functional β-galactosidase produced?",
    "options": [
      "Both with and without lactose in the medium",
      "Only when lactose is present in the medium",
      "Only when lactose is absent from the medium",
      "Neither with nor without lactose in the medium"
    ],
    "correctAnswer": 3,
    "explanation": "The only functional Z gene sits behind a normal operator, and the diffusible super-repressor binds that operator whether or not lactose is present, so it is never transcribed. The operator that escapes repression acts only on the gene beside it, and that gene is the defective one. Choosing constant expression treats the constitutive operator as if it could act on the other DNA molecule.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "Cells homozygous for a mutation in gene Q have no detectable Q protein on a Western blot. A Northern blot shows Q mRNA of normal size and abundance. In a 5-minute pulse with labeled methionine, full-length Q protein is made at the normal rate, but it disappears during a 30-minute chase unless a proteasome inhibitor is present. The mutation is most likely a:",
    "options": [
      "nonsense mutation located early in the coding region",
      "promoter mutation that weakens RNA polymerase binding",
      "missense mutation that causes the protein to misfold",
      "splice site mutation that causes an exon to be skipped"
    ],
    "correctAnswer": 2,
    "explanation": "Transcription and translation are both normal, since the mRNA is unchanged and full-length protein is made at the usual rate. The protein is lost afterward by proteasomal degradation, which is the fate of a misfolded missense product. A nonsense mutation also gives a blank Western blot, but it could not yield a full-length protein in the pulse.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "A gene has three exons of 200, 150 and 150 bp. Primers at the start of exon 1 and the end of exon 3 give a 2,000 bp product from genomic DNA of both liver and brain. The same primers used on cDNA give a 500 bp product from liver and a 350 bp product from brain. Exon 2 lies entirely within the coding region. Compared with the liver protein, the brain protein most likely:",
    "options": [
      "lacks 50 internal residues but has the same C-terminus",
      "has the same N-terminus but a frameshifted C-terminus",
      "is identical, since both tissues carry the same gene",
      "has 50 extra residues encoded by a retained intron"
    ],
    "correctAnswer": 0,
    "explanation": "The liver product equals all three exons, so the brain product, 150 bp shorter with both primer sites present, has skipped exon 2. Because 150 is a multiple of 3, the reading frame continues unchanged into exon 3, and the protein simply lacks 50 amino acids. A frameshift is the tempting choice, but it would require the skipped length not to be divisible by 3.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "E. coli grown for many generations in ¹⁵N medium are transferred to ¹⁴N medium and allowed to divide exactly three times. Their DNA is then isolated, heated to separate the two strands of every duplex, and centrifuged in a density gradient that resolves single strands. What fraction of the single strands is found in the heavy band?",
    "options": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$0$",
      "$\\dfrac{1}{8}$"
    ],
    "correctAnswer": 3,
    "explanation": "Each original duplex becomes 8 duplexes, or 16 strands, after three rounds, and only the 2 original strands are heavy, so the fraction is 2 out of 16. The value $\\dfrac{1}{4}$ is the fraction of intact duplexes that are hybrid, which answers the usual version of this experiment but not the question about separated strands.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "In a mutant bacterial strain, mass spectrometry shows valine in place of isoleucine at about 5% of isoleucine positions across the whole proteome, equally for all three isoleucine codons. No other substitutions are found, and the DNA and mRNA sequences are normal. The most likely defect is in:",
    "options": [
      "the decoding site of the small ribosomal subunit",
      "the editing site of isoleucyl-tRNA synthetase",
      "the amino acid binding site of valyl-tRNA synthetase",
      "the nucleotide selection site of RNA polymerase"
    ],
    "correctAnswer": 1,
    "explanation": "The ribosome checks only codon-anticodon pairing, so a single specific amino acid swap at every codon for one amino acid points to tRNA carrying the wrong cargo. Valine is slightly smaller than isoleucine and fits the isoleucine enzyme, which normally removes it at an editing site. A ribosomal decoding defect is tempting, but it would produce many different substitutions that depend on codon similarity.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "Upstream DNA from a gene was fused to a reporter and tested in two cell types (activity in arbitrary units; +1 is the transcription start).\n\n| Construct | Liver | Kidney |\n|---|---|---|\n| Full, −1000 to +1 | 100 | 5 |\n| Lacking −1000 to −800 | 10 | 5 |\n| Lacking −500 to −300 | 100 | 60 |\n\nWhich interpretation is best supported?",
    "options": [
      "−1000 to −800 binds a repressor in liver; −500 to −300 binds an activator in kidney",
      "−1000 to −800 binds an activator in kidney; −500 to −300 binds a repressor in liver",
      "−1000 to −800 binds an activator in liver; −500 to −300 binds a repressor in kidney",
      "−1000 to −800 holds the core promoter; −500 to −300 binds an activator in kidney"
    ],
    "correctAnswer": 2,
    "explanation": "Removing the distal region cuts liver expression tenfold and does nothing in kidney, so it is an enhancer bound by an activator that works in liver. Removing the proximal region raises kidney expression and does nothing in liver, so it is a silencer bound by a repressor found in kidney. The reversed answers come from reading a loss of activity after deletion as proof of a repressor.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "A 10 kb circular plasmid is cut with restriction enzymes and the fragments are sized on a gel. EcoRI alone gives one 10 kb band. BamHI alone gives 6 kb and 4 kb bands. Both enzymes together give 5 kb, 4 kb and 1 kb bands. A labeled probe that hybridizes only to the 1 kb fragment is used on a Southern blot of the BamHI-only digest. Which band or bands are detected?",
    "options": [
      "The 6 kb band only",
      "The 4 kb band only",
      "The 6 kb and 4 kb bands",
      "The 10 kb band only"
    ],
    "correctAnswer": 0,
    "explanation": "In the double digest the 4 kb BamHI fragment survives intact while the 6 kb fragment is replaced by 5 kb and 1 kb pieces, so the single EcoRI site lies inside the 6 kb fragment. The 1 kb sequence is therefore part of the 6 kb BamHI band. Expecting both bands assumes that the probe spans a BamHI site, but the 1 kb piece lies entirely on one side of it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "A bacterial gene lies to the right of the only replication origin on a chromosome drawn horizontally. The gene's coding (nontemplate) strand is the top strand, written 5′ to 3′ from left to right. As the rightward-moving replication fork passes through this gene, which statement correctly describes the strand that RNA polymerase reads and the direction in which RNA polymerase travels?",
    "options": [
      "It is the lagging-strand template; RNA polymerase moves with the fork",
      "It is the lagging-strand template; RNA polymerase moves against the fork",
      "It is the leading-strand template; RNA polymerase moves against the fork",
      "It is the leading-strand template; RNA polymerase moves with the fork"
    ],
    "correctAnswer": 3,
    "explanation": "RNA polymerase reads the bottom strand, which runs 3′ to 5′ from left to right, so the RNA grows rightward, the same way the fork moves. The leading strand also grows 5′ to 3′ in the direction of the fork, so it too must be copied from the strand running 3′ to 5′ left to right, which is that same bottom strand. Calling it the lagging-strand template comes from assigning the leading strand to the top strand without checking polarity.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Bacteria are infected with a lytic phage whose normal latent period is 25 minutes. Ten minutes after infection, a sample of the infected cells is broken open with chloroform, which does not harm free phage particles. The lysate contains far fewer infectious particles than the number of phages that originally adsorbed. What best explains this result?",
    "options": [
      "Phage genomes and proteins are being made, but none are assembled yet",
      "Phage genomes have integrated into the chromosome as stable prophages",
      "Most phages are still attached outside and have not injected DNA yet",
      "Host restriction enzymes have destroyed nearly all of the phage DNA"
    ],
    "correctAnswer": 0,
    "explanation": "After injection the parental particle no longer exists as an infectious unit: its DNA is inside the cell and its coat is an empty shell outside. Until new genomes are packaged into new capsids, breaking the cell open releases only naked DNA and loose proteins. Phages that had not yet injected would still be intact and infectious, so that choice predicts no drop at all.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Purified genomic RNA from three viruses is tested. RNA from virus A, introduced alone into host cells, yields progeny virus. RNA from virus B is translated into viral proteins by ribosomes in a cell-free system, but infection by intact B virions is blocked by a drug that terminates growing DNA chains, which has no effect on A or C. RNA from virus C is not translated and yields no progeny when introduced alone. Which assignment fits best?",
    "options": [
      "A is a retrovirus; B is positive-sense; C is negative-sense",
      "A is positive-sense; B is negative-sense; C is a retrovirus",
      "A is positive-sense; B is a retrovirus; C is negative-sense",
      "A is negative-sense; B is positive-sense; C is a retrovirus"
    ],
    "correctAnswer": 2,
    "explanation": "A genome that is infectious by itself must act directly as mRNA and encode its own replicase, which is a positive-sense RNA virus. B is also readable by ribosomes, but it must pass through a DNA copy, so it is a retrovirus. C cannot be translated and needs the polymerase packaged in its virion, which marks a negative-sense virus. Calling B negative-sense overlooks that its RNA is translated directly.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "In interrupted-mating experiments, Hfr strain 1 transfers thr at 8 minutes, lac at 17 minutes and gal at 25 minutes. Hfr strain 2, in which the F factor is integrated at a different site and in the opposite orientation, transfers gal at 5 minutes and lac at 13 minutes. Assuming a constant rate of transfer, when does strain 2 transfer thr?",
    "options": [
      "16 minutes",
      "21 minutes",
      "30 minutes",
      "22 minutes"
    ],
    "correctAnswer": 3,
    "explanation": "Strain 1 shows that thr and lac are 9 minutes apart and lac and gal are 8 minutes apart, and these distances do not depend on where F is integrated. Strain 2 runs through the same genes in reverse, so thr enters 9 minutes after lac, at 13 + 9 = 22 minutes. The answer 21 minutes reuses the 8-minute lac to gal interval for the lac to thr step.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Phage-sensitive bacteria are grown in two ways and then spread on agar coated with phage. Twenty separate small cultures, each started from a few cells, give resistant colony counts ranging from 0 to more than 300. Twenty samples of equal size drawn from a single large culture give counts between 12 and 20. Which conclusion do these data support?",
    "options": [
      "Contact with phage induced resistance in a fixed fraction of the cells",
      "Resistance mutations arose at random times before phage exposure",
      "Resistance spread between cells by conjugation on the agar surface",
      "Phage became lysogenic in some cultures and protected those cells"
    ],
    "correctAnswer": 1,
    "explanation": "If phage induced resistance at plating, every plate would be an equal trial and independent cultures would vary no more than samples of one culture. The huge spread among independent cultures means that mutations occurred during growth, early in some cultures (many resistant descendants) and late or never in others. The induced-resistance choice is the intuitive one, but it predicts the narrow range seen only in the single-culture samples.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Phage λ integrates into the E. coli chromosome next to the gal genes and far from the leu genes. One lysate is made by inducing a λ lysogen of a gal⁺ leu⁺ strain with UV light. A second lysate is made by lytic infection of a nonlysogenic gal⁺ leu⁺ strain, with no integration. Each lysate is used to infect gal⁻ leu⁻ recipients. Which transductants are expected?",
    "options": [
      "gal⁺ and leu⁺, obtained from both lysates",
      "gal⁺ only, but obtained from both lysates",
      "gal⁺ only, and only from the induced lysate",
      "leu⁺ only, and only from the lytic lysate"
    ],
    "correctAnswer": 2,
    "explanation": "λ carries host genes only when an integrated prophage excises imprecisely and takes neighboring DNA with it, so only the induced lysate contains transducing particles and they carry only genes next to the integration site. In a purely lytic infection the phage DNA never joins the chromosome, so no host genes are picked up. Expecting any gene from any lysate describes generalized transduction, which λ does not perform.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "A culture of growing bacteria is split three ways. With penicillin alone, viable counts fall 1,000-fold in 2 hours. With a ribosome inhibitor alone, counts stay constant. With both drugs added together, counts fall only 2-fold. The ribosome inhibitor does not change the uptake or the stability of penicillin. What best explains the result with both drugs?",
    "options": [
      "Penicillin kills only cells that are actively building new wall",
      "The two drugs compete for one binding site on the ribosome",
      "The ribosome inhibitor induces enzymes that cleave penicillin",
      "Penicillin can enter only cells that are making new proteins"
    ],
    "correctAnswer": 0,
    "explanation": "Penicillin blocks peptidoglycan cross-linking, which is lethal only when a cell is enlarging and remodeling its wall, so that weak spots form and the cell bursts. A drug that halts protein synthesis stops growth, and a nongrowing cell keeps its existing wall and survives. Enzyme induction cannot be the answer, since making a new enzyme is exactly what the ribosome inhibitor prevents.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Brain extract from scrapie-infected mice remains infectious after treatment with nucleases and ultraviolet light but is inactivated by agents that denature protein. Mice lacking both copies of the gene for the normal cellular protein PrP are healthy. If these knockout mice are inoculated with the infectious extract, what is expected?",
    "options": [
      "They sicken sooner, with no normal PrP to dilute the agent",
      "They stay healthy, and infectivity in the brain declines",
      "They stay healthy, but infectivity in the brain increases",
      "They sicken on schedule, as the agent encodes its own PrP"
    ],
    "correctAnswer": 1,
    "explanation": "The agent is a misfolded protein with no nucleic acid, so it multiplies only by converting the host's normal PrP into the misfolded form. With no PrP to convert, the inoculum cannot be amplified and is slowly cleared, and the mice remain well. Expecting faster disease treats normal PrP as a defense when it is actually the raw material for the agent.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "HIV-infected cells treated with drug Z release normal numbers of virus particles that contain viral RNA and normal total amounts of viral protein. These particles bind and fuse with fresh, drug-free cells, but no viral DNA is made. Drug Z has no effect on purified reverse transcriptase in a test tube. Drug Z most likely inhibits:",
    "options": [
      "the integrase that inserts viral DNA into the host genome",
      "the envelope protein that mediates fusion with host cells",
      "the host RNA polymerase that transcribes the provirus",
      "the viral protease that cleaves the precursor polyprotein"
    ],
    "correctAnswer": 3,
    "explanation": "The defect is built into the particles while they form, and it stops the first step after entry even though the drug does not touch reverse transcriptase. Reverse transcriptase is made as part of a long polyprotein and works only after the viral protease cuts it free, so uncut particles enter cells but cannot copy their RNA. Integrase is tempting, but it acts after viral DNA has been made.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Two auxotrophic bacterial strains are placed on opposite sides of a U-tube, separated by a filter whose pores pass fluid and viruses but not bacteria. Medium is pumped back and forth. Prototrophs appear on one side only. They still appear when DNase is added to the medium, and neither strain yields prototrophs when grown alone. The gene transfer mechanism is most likely:",
    "options": [
      "transformation by DNA released from lysed donor cells",
      "conjugation through pili that span the filter pores",
      "transduction by a phage carried by one of the strains",
      "reversion by spontaneous mutation in one of the strains"
    ],
    "correctAnswer": 2,
    "explanation": "The filter rules out any mechanism that needs cell contact, and DNase would destroy free DNA, so the genes must cross inside something small that protects them: a phage capsid. Transformation is the tempting choice because it also needs no contact, but naked DNA in the medium would not survive the DNase.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "E. coli transformed with a plasmid encoding a secreted β-lactamase are plated on ampicillin agar. After two days, each large colony is ringed by many tiny colonies. When the tiny colonies are restreaked onto fresh ampicillin plates, none grow; on plates without antibiotic, all grow. The tiny colonies most likely consist of cells that:",
    "options": [
      "received the plasmid by conjugation from the large colony",
      "lack the plasmid and grew where ampicillin was destroyed",
      "carry the plasmid but lost it during the restreaking step",
      "gained chromosomal mutations that block ampicillin entry"
    ],
    "correctAnswer": 1,
    "explanation": "The secreted enzyme diffuses outward and destroys the ampicillin around each resistant colony, creating a drug-free zone in which untransformed, sensitive cells can finally grow. Their failure on fresh ampicillin shows that they have no heritable resistance of their own. Plasmid transfer and resistance mutations both predict growth on the fresh ampicillin plates.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "An affected woman and an unaffected man have two sons and two daughters, all affected. One affected son and his unaffected wife have three unaffected children, including two daughters. One affected daughter and her unaffected husband have four children, two boys and two girls, all affected. If one of these affected grandsons has a child with an unaffected woman, what is the most likely probability that the child is affected?",
    "options": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$1$",
      "$0$"
    ],
    "correctAnswer": 3,
    "explanation": "Every child of an affected mother is affected and no child of the affected father is, which is the signature of mitochondrial inheritance. A man does not pass on his mitochondria, so the grandson's children should be unaffected. The answer $\\dfrac{1}{2}$ assumes autosomal dominance, and X-linked dominance is excluded because the affected son has unaffected daughters.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "In a dog breed, allele B (black pigment) is dominant to b (brown), and a second, unlinked gene controls pigment deposition: ee dogs are yellow regardless of their genotype at the B gene. A yellow dog is mated repeatedly to a brown dog, and the litters include black, brown and yellow puppies. Which description of the two parents is correct?",
    "options": [
      "Yellow is heterozygous at B; brown is heterozygous at E",
      "Yellow is homozygous dominant at B; brown is heterozygous at E",
      "Yellow is heterozygous at B; brown is homozygous dominant at E",
      "Yellow is homozygous recessive at B; brown is heterozygous at E"
    ],
    "correctAnswer": 0,
    "explanation": "The brown parent is bb with at least one E. Yellow puppies need an e from each parent, so the brown parent is bbEe. Black puppies need a B, which can only come from the yellow parent, and brown puppies need a b from the yellow parent as well, so the yellow parent is Bbee. A BBee parent would make every pigmented puppy black, so no brown puppies could appear.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "A plant heterozygous at two loci is testcrossed to an aabb plant, giving 1,000 offspring: 420 Aabb, 420 aaBb, 80 AaBb and 80 aabb. If the same heterozygous plant is instead self-fertilized, what fraction of its offspring is expected to be aabb?",
    "options": [
      "0.0625",
      "0.1764",
      "0.0064",
      "0.0400"
    ],
    "correctAnswer": 2,
    "explanation": "The common classes show that the parental chromosomes are Ab and aB, so ab is a recombinant gamete made at a frequency of 80 out of 1,000, or 0.08. An aabb offspring from selfing needs two such gametes: 0.08 × 0.08 = 0.0064. The value 0.0625 assumes independent assortment, and 0.1764 squares the frequency of a parental gamete instead of the ab recombinant.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "An autosomal recessive disorder affects 1 in 10,000 newborns in a population in Hardy-Weinberg equilibrium. A healthy man whose sister has the disorder (their parents are healthy) plans a child with a healthy woman who has no family history of it. What is the approximate probability that their first child is affected?",
    "options": [
      "$\\dfrac{1}{400}$",
      "$\\dfrac{1}{300}$",
      "$\\dfrac{1}{150}$",
      "$\\dfrac{1}{600}$"
    ],
    "correctAnswer": 1,
    "explanation": "The man's parents are both carriers, and since he is known to be healthy, his chance of being a carrier is $\\dfrac{2}{3}$. For the woman, q = 0.01, so her carrier chance is about 2pq, or $\\dfrac{1}{50}$. Two carriers have an affected child with probability $\\dfrac{1}{4}$, and the product of the three is $\\dfrac{1}{300}$. Using $\\dfrac{1}{2}$ for the man gives $\\dfrac{1}{400}$, which ignores the fact that he is known not to be affected.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "An autosomal dominant disorder shows 80% penetrance. An affected heterozygous woman and a man who is homozygous for the normal allele have many children. Among their children who are unaffected, what fraction is expected to carry the disease allele?",
    "options": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{2}$"
    ],
    "correctAnswer": 0,
    "explanation": "Half of the children inherit the allele, and 20% of those show no disease, so 0.10 of all children are unaffected carriers. Another 0.50 are unaffected because they did not inherit it. Among unaffected children the carrier fraction is 0.10 divided by 0.60, which is $\\dfrac{1}{6}$. The answer $\\dfrac{1}{10}$ is the fraction of all children, not of the unaffected ones.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "A woman with blood type A, Rh negative, has two children with the same man: one is type O, Rh positive, and the other is type AB, Rh negative. Rh positive is dominant to Rh negative. Which description of the father's genotype is consistent with both children?",
    "options": [
      "Homozygous for type B and heterozygous for Rh",
      "Heterozygous for type B and homozygous for Rh positive",
      "Type AB at ABO and homozygous for Rh negative",
      "Heterozygous for type B and heterozygous for Rh"
    ],
    "correctAnswer": 3,
    "explanation": "The type O child needs an i allele from each parent, and the type AB child needs a B allele from the father, so he has one B allele and one i allele. The mother can give only the Rh negative allele, so the Rh positive child received a positive allele from him and the Rh negative child a negative one, which makes him heterozygous. A homozygous type B father fits the AB child but could never have a type O child.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "In mice, crosses between two yellow animals always give yellow and gray offspring in a 2:1 ratio. At an unlinked locus, smooth coat (S) is dominant to rough coat (s). Two yellow mice that are both heterozygous Ss are crossed. What fraction of their live-born offspring is expected to be yellow with a rough coat?",
    "options": [
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$"
    ],
    "correctAnswer": 1,
    "explanation": "A constant 2:1 ratio means every yellow mouse is heterozygous and the homozygous yellow class dies before birth, so $\\dfrac{2}{3}$ of live offspring are yellow. Rough coat appears in $\\dfrac{1}{4}$ of offspring, and the product is $\\dfrac{1}{6}$. The answer $\\dfrac{3}{16}$ comes from treating yellow as an ordinary dominant with a 3:1 ratio.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "In chickens, females are the heterogametic sex (ZW) and males are ZZ. When true-breeding barred hens are crossed with non-barred roosters, all F₁ sons are barred and all F₁ daughters are non-barred. If the F₁ birds are interbred, what is expected in the F₂?",
    "options": [
      "All males barred; half of the females barred",
      "All females barred; half of the males barred",
      "Half of the males and half of the females barred",
      "Three quarters barred in each of the two sexes"
    ],
    "correctAnswer": 2,
    "explanation": "The crisscross result shows that barring is Z-linked and dominant: F₁ sons carry one barred Z from their mother and one non-barred Z, and F₁ daughters carry only the non-barred Z from their father. F₁ fathers give either Z to each chick, and F₁ mothers give sons only a non-barred Z, so half of each sex is barred. The all-males-barred answer copies the mammalian pattern without reversing which sex has two copies.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "A man and a woman are both deaf, and each has an autosomal recessive form of deafness with complete penetrance. All ten of their children have normal hearing. One of these children has a child with a partner of identical genotype. Assuming independent assortment, what is the probability that this grandchild is deaf?",
    "options": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{9}{16}$",
      "$\\dfrac{7}{16}$"
    ],
    "correctAnswer": 3,
    "explanation": "Hearing children from two recessively deaf parents mean the parents are homozygous for mutations in different genes (aaBB and AAbb), so each child is AaBb. In an AaBb × AaBb cross, hearing requires at least one normal allele of both genes, which is $\\dfrac{9}{16}$, leaving $\\dfrac{7}{16}$ deaf. The answer $\\dfrac{1}{16}$ counts only the double homozygote and forgets that being homozygous recessive at either gene alone causes deafness.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-mendelian-mcat",
    "question": "Gene G is imprinted: only the copy inherited from the father is expressed, and a child with no expressed copy is affected. A healthy woman is heterozygous for a deletion of G that she inherited from her mother. Her partner has two normal copies. Which prediction about her descendants is correct?",
    "options": [
      "No child of hers is affected, but children of her carrier sons may be",
      "Half of her children are affected, whether they are sons or daughters",
      "Half of her sons are affected, and none of her daughters is affected",
      "No child of hers is affected, but children of her carrier daughters may be"
    ],
    "correctAnswer": 0,
    "explanation": "Any copy passed on by a mother is silent anyway, so her children are unaffected whether they receive her deletion or her normal copy, as long as the father gives a working copy. A son who carries the deletion will pass it to half of his children as their paternal copy, the only one that would have been expressed, so those children are affected. The half-of-her-children answer treats the deletion as an ordinary dominant allele.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A bacterial strain cannot grow without histidine because of a UAG nonsense mutation early in a his gene. A derivative that grows without histidine still has the UAG mutation but carries a second mutation, in one of several genes for tyrosine tRNA, that changes the anticodon so that it pairs with UAG. Which additional effect is expected in the derivative?",
    "options": [
      "All tyrosine codons in the cell are now read as stop signals",
      "The his mRNA in the cell is restored to its original sequence",
      "Some proteins whose genes end in UAG gain C-terminal extensions",
      "Ribosomes no longer terminate at UAA or at UGA stop codons"
    ],
    "correctAnswer": 2,
    "explanation": "The altered tRNA inserts tyrosine at UAG wherever that codon appears, so besides rescuing the his gene it sometimes reads through normal UAG stop codons and lengthens those proteins. Tyrosine codons are still read by the unchanged tRNA genes, and the other two stop codons do not pair with the new anticodon. Restoration of the mRNA is tempting but wrong: the fix acts during translation and the message still contains UAG.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A phage gene is inactivated by insertion of a single base pair near the start of its coding region. Researchers screen for second mutations within the same gene that restore partial function while the original insertion remains. Which second mutation is most likely to be recovered?",
    "options": [
      "Insertion of one base pair a few codons downstream",
      "Deletion of one base pair a few codons downstream",
      "Deletion of one base pair near the end of the gene",
      "Substitution creating a stop codon just downstream"
    ],
    "correctAnswer": 1,
    "explanation": "The insertion shifts the reading frame, and a nearby deletion of one base shifts it back, so only the few codons between the two changes are wrong and the protein may still work. A deletion near the end of the gene also restores the frame, which makes it tempting, but nearly the whole protein would be read in the wrong frame first and would probably meet an early stop codon.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "Compound X is tested on two histidine-requiring Salmonella strains: strain 1 carries a single-base deletion in a his gene, and strain 2 carries a base substitution. X alone gives only background numbers of his⁺ colonies in both strains, as does rat liver extract alone. X plus liver extract gives a 50-fold increase in his⁺ colonies in strain 1 only. Which conclusion is best supported?",
    "options": [
      "X itself causes base substitutions in bacterial DNA",
      "X itself causes frameshift mutations in bacterial DNA",
      "A liver metabolite of X causes base substitutions",
      "A liver metabolite of X causes frameshift mutations"
    ],
    "correctAnswer": 3,
    "explanation": "X does nothing alone, so the active mutagen is a product made by liver enzymes. The his⁺ colonies are revertants, and a single-base deletion is reverted by a mutation that restores the reading frame, such as a nearby insertion. No effect on the substitution strain shows that the metabolite does not swap one base for another. The substitution answer comes from matching the mutagen to the strain that did not respond.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "In E. coli, the parental DNA strand is methylated at GATC sites, while the newly made strand remains unmethylated for a few minutes after replication. Mismatch repair proteins excise the mismatched base from the unmethylated strand. If the methylase is greatly overproduced, so that new strands are methylated almost immediately, what happens to the spontaneous mutation rate?",
    "options": [
      "It rises, because repair cannot identify the new strand",
      "It falls, because methylated bases resist chemical damage",
      "It falls, because mismatches are now repaired more rapidly",
      "It is unchanged, because polymerase proofreading is unaffected"
    ],
    "correctAnswer": 0,
    "explanation": "A mismatch reveals that one of two bases is wrong but not which one, and the brief lack of methylation is what marks the new strand as the one holding the error. If both strands are methylated at once, the mark is gone and replication errors are left in place or corrected at random. Proofreading still works, but it is a separate, earlier check, and losing the second check raises the error rate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A child with Down syndrome has 46 chromosomes. The mother is healthy but has 45 chromosomes, including one large chromosome formed by fusion of the long arms of chromosomes 14 and 21. The father's karyotype is normal. Which maternal gamete, fertilized by a normal sperm, produced this child?",
    "options": [
      "One with a free 14 and two free copies of 21",
      "One with the fusion chromosome and a free 21",
      "One with the fusion chromosome and a free 14",
      "One with the fusion chromosome and no free 14 or 21"
    ],
    "correctAnswer": 1,
    "explanation": "The egg must supply two doses of chromosome 21 in only 23 chromosomes: the fusion chromosome, which also provides the single dose of 14, plus a free 21. Adding the sperm's 14 and 21 gives 46 chromosomes with three copies of the long arm of 21. An egg with two free copies of 21 also gives trisomy 21, but the child would then have 47 chromosomes.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A child inherits a mutant RB tumor suppressor allele from an affected father. A DNA marker very close to RB gives a 3 kb band from the father's mutant chromosome and a 5 kb band from the chromosome the child received from the unaffected mother. The child's blood cells show both bands. What pattern is most likely in DNA from the child's retinal tumor?",
    "options": [
      "The 3 kb and 5 kb bands, as in blood",
      "The 5 kb band only, with 3 kb absent",
      "The 3 kb band only, with 5 kb absent",
      "Neither the 3 kb nor the 5 kb band"
    ],
    "correctAnswer": 2,
    "explanation": "A tumor suppressor must be lost from both chromosomes, and the child already has one mutant copy in every cell. The tumor arises from a cell that lost the remaining normal copy, often by deletion or by replacement with the mutant region, and that removes the linked 5 kb marker from the mother. Choosing the 5 kb band reverses which chromosome carries the working allele.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "An enzyme is active only as a tetramer of four identical subunits. A missense allele produces a subunit that is made in normal amounts and assembles at random with normal subunits, but any tetramer containing at least one mutant subunit is inactive. Relative to a homozygous normal cell, what fraction of enzyme activity is expected in a heterozygote?",
    "options": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{15}{16}$"
    ],
    "correctAnswer": 0,
    "explanation": "Half of the subunits in a heterozygote are normal, and a tetramer works only if all four positions happen to be filled by normal subunits: $\\left(\\dfrac{1}{2}\\right)^{4} = \\dfrac{1}{16}$. This is why such an allele is dominant even though it destroys function. The answer $\\dfrac{1}{2}$ would be right for a null allele that makes no subunit at all.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A woman is heterozygous for two forms of the X-linked enzyme G6PD, A and B, which separate on a gel. Samples of her normal tissue contain both forms, but single-cell clones grown from that tissue contain only A or only B. Each of her ten independent uterine tumors contains a single form: six have only A and four have only B. All tumor cells have two intact X chromosomes. What do the tumor data indicate?",
    "options": [
      "Each tumor grew from many cells of the normal tissue",
      "The A form of the enzyme promotes tumor cell growth",
      "X inactivation is reversed when cells become tumors",
      "Each tumor grew from one cell after X inactivation"
    ],
    "correctAnswer": 3,
    "explanation": "Each cell expresses only one X, and all of its descendants keep the same choice, so normal tissue is a mixture of A cells and B cells. A tumor with only one form must descend from a single founder cell. Tumors of both kinds occur, so neither form is driving growth, and a tumor founded by many cells or one with a reactivated X would show both forms.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "Tryptophan is encoded only by 5′-UGG-3′. In a gene, the template DNA strand for one tryptophan codon reads 3′-ACC-5′. A chemical converts a single cytosine in this template triplet to uracil, which is copied as if it were thymine, so after replication the template carries T at that position. Considering each of the two cytosines separately, what is the effect on the protein?",
    "options": [
      "One change is silent and the other is a missense change",
      "Both changes are missense, replacing the tryptophan",
      "Both changes are nonsense, truncating the protein",
      "One change is nonsense and the other is a silent change"
    ],
    "correctAnswer": 2,
    "explanation": "Changing the middle template base gives 3′-ATC-5′, which is transcribed as UAG. Changing the last gives 3′-ACT-5′, which is transcribed as UGA. Both are stop codons, so either change truncates the protein. Expecting a silent change at the third codon position overlooks that tryptophan has only one codon, so no change to it can be silent.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A gene silenced by promoter CpG methylation is reactivated when cells replicate for several generations in a cytosine analog that cannot be methylated. After the drug is washed out, the gene stays active for dozens of generations, although the promoter sequence is unchanged and the methyltransferase is again fully active. What best explains the persistence?",
    "options": [
      "The analog stays in the promoter DNA and keeps blocking the enzyme",
      "The enzyme methylates only sites paired with a methylated old strand",
      "The drug selected for cells carrying a mutant promoter sequence",
      "The active gene's own product degrades the methyltransferase"
    ],
    "correctAnswer": 1,
    "explanation": "Methylation patterns are inherited because the maintenance enzyme copies the mark onto a new strand only where the old strand already carries it. Once both strands of a site are unmethylated there is nothing to copy, so the unmethylated, active state is passed on as stably as the silent state was. Lingering analog cannot be the cause, since analog-containing strands are diluted by half at each division.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "An X-linked recessive form of color blindness affects 10% of the men in a large, randomly mating population with equal numbers of men and women. Of all the color-blind people in this population, what fraction is female?",
    "options": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{11}$",
      "$\\dfrac{1}{100}$",
      "$\\dfrac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Men have one X, so the allele frequency q equals the male frequency, 0.10, and affected women occur at q² = 0.01. Per 100 men and 100 women there are 10 affected men and 1 affected woman, so 1 of every 11 affected people is female. The answer $\\dfrac{1}{100}$ is the fraction of women who are affected, and $\\dfrac{1}{10}$ compares affected women with affected men only.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "A sample of 1,000 fish from a lake is genotyped at a neutral DNA marker: 500 are AA, 200 are Aa and 300 are aa. Genotyping errors have been ruled out. Which explanation best accounts for these numbers?",
    "options": [
      "The fish form one large population that mates at random",
      "Heterozygous fish survive better than either homozygote",
      "Allele a is recessive, so heterozygotes are undercounted",
      "The sample mixes two groups that rarely interbreed"
    ],
    "correctAnswer": 3,
    "explanation": "The frequency of A is (1,000 + 200) / 2,000 = 0.6, so random mating predicts 2(0.6)(0.4)(1,000) = 480 heterozygotes, far more than the 200 observed. A shortage of heterozygotes at a neutral marker is what pooling two groups with different allele frequencies produces. Heterozygote advantage would create an excess of heterozygotes, and dominance does not matter when genotypes are read directly from DNA.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "In a large, randomly mating population, a recessive allele that is lethal before reproductive age has a frequency of 0.2 among newborns. Heterozygotes have normal fitness. Ignoring new mutation, what is the allele's frequency among the newborns of the next generation?",
    "options": [
      "0.167",
      "0.160",
      "0.040",
      "0.100"
    ],
    "correctAnswer": 0,
    "explanation": "Newborn genotypes are 0.64, 0.32 and 0.04, and the 0.04 die. Among the surviving 0.96, the allele frequency is half of 0.32 divided by 0.96, which is 0.16 / 0.96 = 1/6, about 0.167. The answer 0.160 subtracts the lost homozygotes but forgets to divide by the smaller surviving population.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "One hundred laboratory lines of fruit flies are each founded with 8 males and 8 females, all heterozygous for two neutral alleles of an eye-color gene. Each line is continued with 16 randomly chosen breeding adults per generation. After 60 generations, which outcome is most likely?",
    "options": [
      "Most lines stay near 0.5, and the mean of all lines stays near 0.5",
      "Most lines fix the same allele, and the mean of all lines nears 1.0",
      "Many lines fix either allele, and the mean of all lines stays near 0.5",
      "Many lines fix either allele, and the mean of all lines falls to 0.1"
    ],
    "correctAnswer": 2,
    "explanation": "With only 16 breeders, sampling error shifts allele frequencies every generation, and many lines wander all the way to loss or fixation. Drift has no preferred direction, so about as many lines fix one allele as the other, and the average across lines stays at the starting value. Expecting every line to stay near 0.5 applies the Hardy-Weinberg result to populations far too small for it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "Fly populations from one stock were kept for many generations on starch medium or on maltose medium. Afterward, starch-line flies mated preferentially with starch-line flies and maltose-line flies with maltose-line flies. The researchers concluded that mating isolation arose as a by-product of adaptation to different diets, not from random divergence of separated lines. Which additional result best supports that conclusion?",
    "options": [
      "Starch-line flies digest starch faster than the maltose-line flies do",
      "Hybrids between the two diet lines are fully viable and fertile",
      "The preference vanishes after one generation on a shared medium",
      "Flies from two separate starch lines mate with each other randomly"
    ],
    "correctAnswer": 3,
    "explanation": "If separation alone caused the preference, any two lines kept apart should come to avoid each other, including two lines on the same diet. Random mating between separately kept starch lines shows that separation and drift were not enough and that the different diets made the difference. Faster starch digestion shows adaptation, but it says nothing about what caused the mating preference.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "Comparing a protein-coding gene between two mammal species shows 40 differences at synonymous sites but only 2 at nonsynonymous sites, although nonsynonymous sites are about three times as numerous. A duplicated, untranscribed copy of the gene in one species has accumulated changes at equal rates per site in both classes. What best explains the pattern in the functional gene?",
    "options": [
      "Mutations arise less often at nonsynonymous sites in this gene",
      "Most amino acid changes were harmful and removed by selection",
      "Selection has favored new amino acids in one of the lineages",
      "Genetic drift acts more weakly on sites that alter the protein"
    ],
    "correctAnswer": 1,
    "explanation": "The silent duplicate shows what mutation alone does: both kinds of site change at the same rate. In the working gene the changes that alter the protein are nearly absent, so they must have arisen and then been removed because they harmed function. A lower mutation rate at those sites is the tempting alternative, but the duplicate copy rules it out.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "An antibiotic-resistant bacterial mutant is mixed 1:1 with its sensitive ancestor in drug-free medium, and after 50 generations it makes up 5% of the culture. A separate line of the resistant mutant is grown alone in drug-free medium for 500 generations. It is still fully resistant, yet it now holds steady at 50% when competed against the original sensitive ancestor. What most likely occurred in this line?",
    "options": [
      "Second mutations offset the cost and resistance was kept",
      "The resistance mutation reverted to the sensitive sequence",
      "The sensitive ancestor lost fitness during the experiment",
      "Drift fixed the resistance allele despite its fitness cost"
    ],
    "correctAnswer": 0,
    "explanation": "The first competition shows that resistance carries a fitness cost without the drug. The evolved line is still resistant, so it did not revert. Selection instead favored additional mutations that removed the cost. Reversion is the intuitive prediction, but it is ruled out by the retained resistance, and the competitor was the original ancestor, so it did not change.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "In a population in Hardy-Weinberg equilibrium, the ABO allele frequencies are 0.3 for $I^{A}$, 0.1 for $I^{B}$ and 0.6 for $i$. A randomly chosen person with type A blood has a child with a person with type O blood. What is the probability that the child has type O blood?",
    "options": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{10}$"
    ],
    "correctAnswer": 2,
    "explanation": "Type A people are either homozygous (0.3² = 0.09) or heterozygous with i (2 × 0.3 × 0.6 = 0.36), so 0.36 / 0.45 = $\\dfrac{4}{5}$ of them carry i. A carrier passes i to half of the children, giving $\\dfrac{4}{5} \\times \\dfrac{1}{2} = \\dfrac{2}{5}$. The answer $\\dfrac{1}{2}$ assumes that every type A person is heterozygous.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "At one locus in an insect, the relative fitnesses are 1.0 for AA, 0.6 for Aa and 1.0 for aa. Two large, isolated, randomly mating populations begin with allele A at frequencies of 0.7 and 0.3, respectively. Ignoring mutation and drift, what is expected after many generations?",
    "options": [
      "Each fixes the allele that was initially more common",
      "Both converge on an allele frequency of 0.5 for A",
      "Both remain at their starting allele frequencies",
      "Each fixes the allele that was initially less common"
    ],
    "correctAnswer": 0,
    "explanation": "Selection removes heterozygotes, and each heterozygote lost takes one copy of each allele. The rarer allele has a larger share of its copies in heterozygotes, so it loses proportionally more each generation and declines until it is gone. Convergence on 0.5 is what happens in the opposite case, when heterozygotes are the fittest genotype.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "In a malaria parasite population, a drug-resistance allele has recently risen to near fixation. Neutral DNA markers within 50 kb of the resistance gene show almost no variation among parasites, while markers elsewhere on the same chromosome and on other chromosomes show normal levels of variation. What best explains the low variation near the gene?",
    "options": [
      "A population bottleneck that removed most neutral variation",
      "A lower mutation rate in the region that surrounds the gene",
      "Balancing selection that maintains several alleles at the gene",
      "Linked neutral variants rose along with the favored allele"
    ],
    "correctAnswer": 3,
    "explanation": "The resistance mutation arose on one chromosome, and as selection spread it, the neutral variants sitting next to it on that chromosome spread too, before recombination could separate them. Farther away, recombination kept the original variety. A bottleneck is tempting because it also removes variation, but it would do so across the whole genome and not just beside one gene.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "An isolated neuron is bathed in a solution in which extracellular K⁺ has been raised from $4\\ \\text{mM}$ to $12\\ \\text{mM}$ and held there for several minutes. A stimulating electrode then delivers a strong depolarizing pulse. Compared with the same neuron in normal solution, how do the resting potential and the amplitude of the evoked action potential differ?",
    "options": [
      "More negative rest; smaller spike, as K⁺ driving force grows",
      "Less negative rest; larger spike, as rest is nearer threshold",
      "Less negative rest; smaller spike, as Na⁺ channels inactivate",
      "More negative rest; equal spike, as spikes are all or none"
    ],
    "correctAnswer": 2,
    "explanation": "Raising outside K⁺ shrinks the K⁺ gradient, so the resting potential becomes less negative. Held depolarization leaves many voltage-gated Na⁺ channels inactivated, so fewer are available and the spike is smaller. The tempting error is to stop at \"closer to threshold means more excitable\" and ignore inactivation.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "A toxin strips the myelin from a short stretch of a motor axon. The newly exposed internodal membrane contains voltage-gated K⁺ channels but very few Na⁺ channels. Action potentials reach the damaged stretch normally but die out inside it. Which drug action would be most likely to restore conduction through the damaged stretch?",
    "options": [
      "Blocking voltage-gated K⁺ channels along the axon",
      "Blocking voltage-gated Na⁺ channels at the nodes",
      "Opening extra K⁺ leak channels along the axon",
      "Inhibiting the Na⁺/K⁺ ATPase along the axon"
    ],
    "correctAnswer": 0,
    "explanation": "Conduction fails because depolarizing current leaks out through the bare internode before it can bring the next node to threshold. Blocking the exposed K⁺ channels raises membrane resistance and prolongs each spike, so more charge reaches the next node. Opening more K⁺ channels does the opposite, and blocking Na⁺ channels removes the only source of inward current.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "A developing neuron expresses a transporter that loads Cl⁻ into the cell, giving a Cl⁻ equilibrium potential of $-50\\ \\text{mV}$. Its resting potential is $-65\\ \\text{mV}$ and its threshold is $-55\\ \\text{mV}$. GABA now binds an ionotropic receptor that is a Cl⁻ channel. What happens when the channel opens?",
    "options": [
      "Cl⁻ enters the cell and the membrane hyperpolarizes",
      "Cl⁻ enters the cell and the membrane depolarizes",
      "Cl⁻ leaves the cell and the membrane hyperpolarizes",
      "Cl⁻ leaves the cell and the membrane depolarizes"
    ],
    "correctAnswer": 3,
    "explanation": "An open channel drives the membrane toward that ion's equilibrium potential, here from $-65\\ \\text{mV}$ toward $-50\\ \\text{mV}$. Moving in the positive direction with a negative ion requires Cl⁻ to leave the cell, so GABA depolarizes this neuron and can even bring it past threshold. The trap is to assume that GABA and Cl⁻ always mean influx and hyperpolarization, which holds only when the Cl⁻ equilibrium potential lies below rest.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "A farm worker is exposed to an insecticide that irreversibly inhibits acetylcholinesterase. He develops a slow heart rate, pinpoint pupils, heavy salivation and skeletal muscle weakness. Which drug would relieve the heart, pupil and gland signs while leaving the skeletal muscle weakness unchanged?",
    "options": [
      "A nicotinic receptor antagonist",
      "A muscarinic receptor antagonist",
      "A β-adrenergic receptor antagonist",
      "An α-adrenergic receptor antagonist"
    ],
    "correctAnswer": 1,
    "explanation": "Excess acetylcholine acts on muscarinic receptors at parasympathetic target organs (heart, iris, glands) and on nicotinic receptors at the neuromuscular junction. A muscarinic antagonist blocks only the first group, so the autonomic signs clear while the muscle problem stays. A nicotinic antagonist would act on the muscle end plate instead, and adrenergic blockers would not oppose acetylcholine at all.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "After a spinal injury, a patient cannot voluntarily move the left leg. Touch sensation from the leg is intact, the quadriceps is not wasted, and a tap on the left patellar tendon produces a kick much stronger than normal. Which site of damage best explains all of these findings?",
    "options": [
      "Descending motor tracts above the lumbar cord",
      "Ventral roots of the lumbar spinal nerves",
      "Dorsal roots of the lumbar spinal nerves",
      "Neuromuscular junctions of the quadriceps"
    ],
    "correctAnswer": 0,
    "explanation": "A brisk reflex proves that the whole reflex arc works: sensory fiber, dorsal root, cord synapse, ventral root, junction and muscle. Loss of voluntary movement with an exaggerated reflex points to the descending pathways, which normally carry commands and also restrain the reflex. Ventral root damage is the tempting choice for paralysis, but it would abolish the reflex rather than strengthen it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "A frog nerve-muscle preparation is placed in a Ca²⁺-free bath that also contains a Ca²⁺ chelator. The motor nerve is stimulated, and in a separate trial acetylcholine is applied directly to the motor end plate. Recordings confirm normal action potentials in the nerve. What is the most likely response of the skeletal muscle in the two trials?",
    "options": [
      "Twitch with nerve stimulation; twitch with applied acetylcholine",
      "Twitch with nerve stimulation; none with applied acetylcholine",
      "None with nerve stimulation; twitch with applied acetylcholine",
      "None with nerve stimulation; none with applied acetylcholine"
    ],
    "correctAnswer": 2,
    "explanation": "Vesicle fusion at the nerve terminal needs Ca²⁺ entering from outside, so nerve stimulation releases no transmitter and the muscle stays quiet. Skeletal muscle contracts with Ca²⁺ released from its own sarcoplasmic reticulum, so acetylcholine applied directly still produces a twitch. Choosing no response in both trials assumes skeletal muscle depends on outside Ca²⁺ the way the nerve terminal does.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "Tetrodotoxin, which blocks voltage-gated Na⁺ channels, is applied to a touch receptor neuron whose sensory ending has mechanically gated cation channels. Light and then firm pressure are applied to the ending while electrodes record from the ending and from the axon. What is recorded?",
    "options": [
      "No change at the ending; no action potentials in the axon",
      "Larger graded change with firm pressure; no action potentials",
      "Larger graded change with firm pressure; faster firing in axon",
      "Same graded change for both; action potentials at a fixed rate"
    ],
    "correctAnswer": 1,
    "explanation": "The receptor potential comes from mechanically gated channels, which the toxin does not touch, so it still grows with stimulus strength. Converting that graded signal into spikes requires voltage-gated Na⁺ channels, so the axon stays silent. The common error is to treat every depolarization as dependent on voltage-gated Na⁺ channels.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "Ouabain, an inhibitor of the Na⁺/K⁺ ATPase, is applied to a squid giant axon. Immediately afterward, the axon is stimulated 100 times in 10 seconds. Which outcome is most likely during this train of stimuli, and why?",
    "options": [
      "No spikes fire, as the pump drives each repolarization",
      "Spikes shrink steadily, as each one empties the Na⁺ gradient",
      "Only the first spike fires, as K⁺ cannot be returned",
      "Spikes stay near normal, as each one moves very few ions"
    ],
    "correctAnswer": 3,
    "explanation": "Repolarization is carried by K⁺ leaving through voltage-gated channels, not by the pump. Each spike moves a tiny fraction of the cell's ions, so the stored gradients support thousands of spikes before running down. The pump matters over long times, and the frequent mistake is to give it a role in each individual action potential.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "An experimenter stimulates a long axon at both of its ends at the same instant, so that two action potentials travel toward each other. A recording electrode sits just past the midpoint. What happens when the two action potentials meet, and why?",
    "options": [
      "Both stop, as each runs into refractory membrane",
      "Both pass through, as spikes are all or none",
      "They add, as depolarizations sum at the midpoint",
      "One continues, as axons conduct toward terminals"
    ],
    "correctAnswer": 0,
    "explanation": "Each action potential leaves a trail of membrane with inactivated Na⁺ channels. At the meeting point, the membrane ahead of each spike has just been fired by the other, so neither can advance and both die. Axon membrane can conduct in either direction, and one-way travel in the body arises only because spikes normally start at one end.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "Rats receive a dopamine receptor antagonist daily for six weeks. The drug is then stopped, and two days later the rats and untreated controls are given the same dose of a dopamine receptor agonist. The treated rats show a much stronger behavioral response than controls. Which change during treatment best explains this result?",
    "options": [
      "Presynaptic cells stored less dopamine in vesicles",
      "Postsynaptic cells removed receptors from the membrane",
      "Postsynaptic cells added receptors to the membrane",
      "Glial cells increased dopamine uptake at synapses"
    ],
    "correctAnswer": 2,
    "explanation": "Chronic blockade deprives the postsynaptic cell of signal, and it compensates by placing more receptors on its surface. Once the antagonist is gone, the same agonist dose activates more receptors and gives a larger response. Receptor removal is what follows long exposure to an agonist, which is the reverse of this experiment.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A climber who lives at sea level spends five days at an altitude of 4,500 m. Compared with her sea-level values, which set of findings is expected on day five, after renal compensation and red blood cell adaptation have had time to occur?",
    "options": [
      "Low arterial PCO₂, high plasma HCO₃⁻, left-shifted O₂ curve",
      "Low arterial PCO₂, low plasma HCO₃⁻, right-shifted O₂ curve",
      "High arterial PCO₂, high plasma HCO₃⁻, right-shifted O₂ curve",
      "High arterial PCO₂, low plasma HCO₃⁻, left-shifted O₂ curve"
    ],
    "correctAnswer": 1,
    "explanation": "Low inspired O₂ drives faster breathing, which blows off CO₂ and lowers arterial PCO₂. The kidneys answer the resulting alkalosis by excreting HCO₃⁻, and red cells make more 2,3-BPG, which shifts the hemoglobin curve right to unload more O₂. Pairing low PCO₂ with high HCO₃⁻ gets the direction of renal compensation backward.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A man rescued from a house fire has 40% of his hemoglobin bound to carbon monoxide. His tissues are short of oxygen, yet his breathing rate is nearly normal, and a blood gas shows a normal arterial PO₂. Which statement best explains the lack of a strong drive to breathe?",
    "options": [
      "Central chemoreceptors are directly poisoned by carbon monoxide",
      "Carbon monoxide lowers arterial PCO₂, which removes the main drive",
      "Hemoglobin releases O₂ to tissues more readily, masking the deficit",
      "Chemoreceptors sense dissolved O₂, which stays at a normal level"
    ],
    "correctAnswer": 3,
    "explanation": "PO₂ reflects only O₂ dissolved in plasma, which is set by the lungs and is unchanged when carbon monoxide occupies hemoglobin. Peripheral chemoreceptors respond to PO₂, not to total O₂ content, so they do not signal for more ventilation. Carbon monoxide actually makes the remaining hemoglobin hold O₂ more tightly, so the claim of easier release is backward.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "Two arterioles of equal length and radius branch in parallel from one artery and rejoin at one vein. A plaque then halves the radius of one arteriole along its whole length, while the other is unchanged. Assuming laminar flow, by about what factor does the total resistance of the pair increase?",
    "options": [
      "About 2 times",
      "About 8 times",
      "About 16 times",
      "About 17 times"
    ],
    "correctAnswer": 0,
    "explanation": "Resistance varies as $\\dfrac{1}{r^4}$, so the narrowed vessel goes from $R$ to $16R$. The pair started at $\\dfrac{R}{2}$ and becomes $\\dfrac{R \\cdot 16R}{R + 16R} = \\dfrac{16}{17}R$, which is close to $R$, about double the original. Answering 16 applies the single-vessel change to the whole parallel network, and 17 adds the two resistances as if they were in series.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A healthy adult rapidly loses 1 L of whole blood and receives no fluids by mouth or by vein. Hematocrit is measured five minutes after the bleeding stops and again six hours later. How do these values compare with the hematocrit before the blood loss?",
    "options": [
      "Lower at five minutes, then back to normal at six hours",
      "Higher at five minutes, then lower than normal at six hours",
      "Unchanged at five minutes, then lower than normal at six hours",
      "Unchanged at five minutes, then higher than normal at six hours"
    ],
    "correctAnswer": 2,
    "explanation": "Whole blood leaves with cells and plasma in the same ratio, so the remaining blood has the same hematocrit at first. Lower capillary hydrostatic pressure then lets plasma oncotic pressure pull interstitial fluid into the vessels, diluting the red cells over hours. Expecting an immediate drop confuses the loss of red cell mass with a fall in red cell fraction.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "After a childhood infection, a patient's mitral valve has narrowed so that it opens only partway. Cardiac output at rest is mildly reduced. Which pair of consequences follows most directly from this single valve defect?",
    "options": [
      "Ankle swelling, with reduced filling of the right ventricle",
      "Ankle swelling, with raised pressure in the aortic arch",
      "Fluid in the lungs, with raised filling of the left ventricle",
      "Fluid in the lungs, with reduced filling of the left ventricle"
    ],
    "correctAnswer": 3,
    "explanation": "The mitral valve lies between the left atrium and left ventricle, so narrowing it dams blood back into the left atrium and pulmonary capillaries. Raised capillary hydrostatic pressure pushes fluid into the lungs, while the ventricle downstream fills less. Ankle swelling is the direct result of back pressure in the systemic veins, which begins on the right side of the heart.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A drug that enters red blood cells and fully inhibits carbonic anhydrase is given to a resting subject whose metabolic rate does not change. As blood passes through systemic capillaries, which of the following is reduced compared with the untreated state?",
    "options": [
      "The partial pressure of CO₂ in venous blood",
      "The movement of Cl⁻ into red blood cells",
      "The share of CO₂ carried dissolved in plasma",
      "The amount of CO₂ bound to hemoglobin itself"
    ],
    "correctAnswer": 1,
    "explanation": "Normally CO₂ is converted quickly to HCO₃⁻ inside red cells, and HCO₃⁻ leaves in exchange for Cl⁻. With the enzyme blocked, little HCO₃⁻ forms during capillary transit, so less Cl⁻ enters. The CO₂ that is not converted stays as dissolved gas or binds hemoglobin, so venous PCO₂ and the other two forms rise rather than fall.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A clot completely blocks the artery supplying the lower lobe of the right lung, while the airways to that lobe stay open and it continues to be ventilated. Compared with alveoli in normally perfused lung, how does the gas in the alveoli of the blocked lobe differ?",
    "options": [
      "Higher PO₂ and lower PCO₂",
      "Lower PO₂ and higher PCO₂",
      "Lower PO₂ and lower PCO₂",
      "Higher PO₂ and higher PCO₂"
    ],
    "correctAnswer": 0,
    "explanation": "With no blood arriving, nothing removes O₂ from these alveoli or delivers CO₂ to them, so their gas approaches the composition of inspired air: high PO₂ and almost no CO₂. Lower PO₂ with higher PCO₂ is what a blocked airway with continued blood flow would give. The trap is to link any lung clot with oxygen-poor alveoli.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A researcher asks whether fetal hemoglobin binds O₂ more tightly than adult hemoglobin because of its heme pocket or because it binds 2,3-BPG weakly. She measures O₂ binding curves for both purified proteins with and without 2,3-BPG. Which result supports the weak 2,3-BPG binding explanation?",
    "options": [
      "Without 2,3-BPG, the fetal curve lies far left of the adult curve",
      "With 2,3-BPG, both curves shift right by the same amount",
      "Without 2,3-BPG, the two curves lie almost on top of each other",
      "With 2,3-BPG, the adult curve lies to the left of the fetal curve"
    ],
    "correctAnswer": 2,
    "explanation": "If the affinity difference comes only from 2,3-BPG, removing 2,3-BPG should erase it, so the stripped proteins should bind O₂ alike. A fetal curve that stays far left without 2,3-BPG would point to the heme pocket instead. Equal right shifts with 2,3-BPG would mean both proteins respond to it equally, which contradicts the hypothesis.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A resting patient consumes $300\\ \\text{mL}$ of O₂ per minute. Arterial blood carries $200\\ \\text{mL}$ of O₂ per liter, and mixed venous blood from the pulmonary artery carries $140\\ \\text{mL}$ of O₂ per liter. The heart rate is 125 beats per minute. What is the stroke volume?",
    "options": [
      "$12\\ \\text{mL}$",
      "$40\\ \\text{mL}$",
      "$17\\ \\text{mL}$",
      "$60\\ \\text{mL}$"
    ],
    "correctAnswer": 1,
    "explanation": "Each liter of blood gives up $200 - 140 = 60\\ \\text{mL}$ of O₂, so supplying $300\\ \\text{mL}$ per minute takes $\\dfrac{300}{60} = 5\\ \\text{L/min}$ of flow. Stroke volume is $\\dfrac{5000\\ \\text{mL/min}}{125\\ \\text{/min}} = 40\\ \\text{mL}$. Dividing O₂ use by the arterial content alone gives $1.5\\ \\text{L/min}$ and the wrong answer of $12\\ \\text{mL}$.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-cardio-resp-mcat",
    "question": "A stab wound opens the right pleural space to the atmosphere, and air enters until pressures equalize. The airways are not blocked. What happens to the right lung and to the right side of the chest wall, compared with their positions at the end of a normal quiet breath out?",
    "options": [
      "Lung expands outward; chest wall springs outward",
      "Lung collapses inward; chest wall is pulled inward",
      "Lung expands outward; chest wall is pulled inward",
      "Lung collapses inward; chest wall springs outward"
    ],
    "correctAnswer": 3,
    "explanation": "At rest the lung's inward elastic recoil and the chest wall's outward recoil pull against each other across the pleural space, which keeps its pressure below atmospheric. Once air breaks that coupling, each structure follows its own recoil: the lung shrinks and the chest wall moves out. Saying both move inward treats the chest wall as if it shared the lung's recoil direction.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "A patient has fatigue and low blood pressure. Plasma cortisol and ACTH are both low. After an injection of corticotropin-releasing hormone, ACTH rises briskly and cortisol follows within the hour. Where is the primary defect most likely located?",
    "options": [
      "Adrenal cortex",
      "Adrenal medulla",
      "Anterior pituitary",
      "Hypothalamus"
    ],
    "correctAnswer": 3,
    "explanation": "Low cortisol with low ACTH rules out a primary adrenal problem, which would raise ACTH through lost feedback. Because the pituitary and adrenal cortex both respond once the releasing hormone is supplied, the missing piece is the releasing hormone itself, made in the hypothalamus. Choosing the anterior pituitary ignores the brisk ACTH response to the injection.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "An athlete secretly takes large daily doses of thyroxine (T₄) tablets for several months to lose weight. Plasma T₄ is well above normal. A physician measures plasma TSH and estimates the size of the thyroid gland by ultrasound. Which pair of findings is expected?",
    "options": [
      "High TSH and an enlarged thyroid gland",
      "Low TSH and a shrunken thyroid gland",
      "Low TSH and an enlarged thyroid gland",
      "High TSH and a shrunken thyroid gland"
    ],
    "correctAnswer": 1,
    "explanation": "Swallowed T₄ feeds back on the hypothalamus and pituitary, so TSH falls. TSH is also the growth signal for the gland, so without it the thyroid shrinks and makes little hormone of its own. Low TSH with an enlarged gland fits a condition where something other than TSH stimulates the gland, not hormone taken by mouth.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "Proinsulin is cleaved in the β cell into one insulin molecule and one C-peptide, which are secreted together. A nondiabetic nurse is found unconscious with very low blood glucose, very high plasma insulin and nearly undetectable C-peptide. What is the most likely cause?",
    "options": [
      "A tumor of β cells that secretes insulin",
      "A mutation that inactivates insulin receptors",
      "A self-injection of manufactured insulin",
      "A drug that stimulates β cell secretion"
    ],
    "correctAnswer": 2,
    "explanation": "Any insulin made by the body arrives with an equal amount of C-peptide, so high insulin without C-peptide must have come from outside. The injected insulin also lowers glucose, which shuts off the patient's own β cells and drives C-peptide even lower. A β cell tumor or a secretion-stimulating drug would raise insulin and C-peptide together.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "A patient with long-standing kidney failure filters very little plasma and has lost most of the renal enzyme that activates vitamin D. No treatment has been given. Which set of plasma values is expected, compared with a healthy person?",
    "options": [
      "Low Ca²⁺, high phosphate, high parathyroid hormone",
      "Low Ca²⁺, low phosphate, low parathyroid hormone",
      "High Ca²⁺, high phosphate, low parathyroid hormone",
      "High Ca²⁺, low phosphate, high parathyroid hormone"
    ],
    "correctAnswer": 0,
    "explanation": "Poor filtration retains phosphate, and without active vitamin D the gut absorbs little Ca²⁺, so plasma Ca²⁺ falls. Low Ca²⁺ is the direct stimulus for the parathyroid glands, so parathyroid hormone rises. High Ca²⁺ with high parathyroid hormone describes a gland that oversecretes on its own, where the hormone is the cause rather than the response.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "A patient passes 10 L of dilute urine per day and is always thirsty. Plasma osmolarity is slightly high and plasma ADH is well above normal. An injection of additional ADH does not raise urine osmolarity. Where is the defect?",
    "options": [
      "Hypothalamic neurons that synthesize ADH",
      "Collecting duct cells that respond to ADH",
      "Posterior pituitary terminals that release ADH",
      "Thirst centers that drive excess water intake"
    ],
    "correctAnswer": 1,
    "explanation": "High plasma ADH shows that synthesis and release are working and are responding properly to the raised osmolarity. Dilute urine despite high ADH, with no response to more ADH, places the fault in the target cells of the collecting duct. Excess drinking as the primary problem would dilute the plasma and suppress ADH, the opposite of what is seen.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "Two patients have high blood pressure, low plasma K⁺ and high plasma aldosterone. Patient 1 has high plasma renin, and patient 2 has very low plasma renin. Which pairing of causes best fits these findings?",
    "options": [
      "Patient 1: adrenal cortex tumor; patient 2: narrowed renal artery",
      "Patient 1: adrenal cortex tumor; patient 2: adrenal medulla tumor",
      "Patient 1: narrowed renal artery; patient 2: adrenal medulla tumor",
      "Patient 1: narrowed renal artery; patient 2: adrenal cortex tumor"
    ],
    "correctAnswer": 3,
    "explanation": "A narrowed renal artery lowers pressure at the kidney, which releases renin and drives aldosterone up through angiotensin II. A tumor of the adrenal cortex makes aldosterone on its own, and the resulting high blood pressure and volume suppress renin. The adrenal medulla secretes catecholamines, not aldosterone, so it cannot explain either patient.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "Permeabilized liver cells are loaded with a GTP analog that G proteins bind normally but cannot hydrolyze. The cells receive a 10-second pulse of glucagon, which is then washed away completely. What happens to glycogen phosphorylase activity over the next several minutes?",
    "options": [
      "It stays high, as the Gα subunit cannot shut itself off",
      "It returns to baseline, as glucagon has left its receptor",
      "It never rises, as GTP hydrolysis powers adenylate cyclase",
      "It stays high, as the receptor is locked in its bound form"
    ],
    "correctAnswer": 0,
    "explanation": "The receptor's only job is to make Gα swap GDP for GTP. Gα then activates adenylate cyclase until it hydrolyzes its GTP, and with the analog that never happens, so cAMP, protein kinase A and phosphorylase stay active after the hormone is gone. GTP hydrolysis is the off switch, not an energy source for the cyclase.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "Fat cells secrete a satiety hormone that acts on the hypothalamus. Two obese mouse strains are each surgically joined to a lean normal mouse so that they share blood. Strain 1 eats less and slims down. Strain 2 stays obese, while its lean partner stops eating and starves. What is the most likely defect in strain 2?",
    "options": [
      "No hormone is made; the receptor works normally",
      "No hormone is made; fat cells are fewer than normal",
      "The receptor is defective; hormone levels are very high",
      "The receptor is overactive; hormone levels are very low"
    ],
    "correctAnswer": 2,
    "explanation": "Strain 2 does not respond to the lean partner's hormone, so its receptor must be faulty. With no feedback, its large fat stores pour out hormone, and that excess crosses into the lean partner, whose working receptors shut down feeding. A mouse that only lacks the hormone would be rescued by the partner's blood, which is the pattern seen in strain 1.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "In an animal experiment, the pituitary stalk is cut, ending all blood flow and all axon traffic from the hypothalamus to the pituitary, while the gland keeps its own arterial supply. Weeks later, the plasma level of which hormone is most likely to be higher than before surgery?",
    "options": [
      "Cortisol",
      "Thyroxine",
      "Oxytocin",
      "Prolactin"
    ],
    "correctAnswer": 3,
    "explanation": "Most anterior pituitary hormones need a releasing hormone from the hypothalamus, so ACTH and TSH fall, and cortisol and thyroxine fall with them. Prolactin is the exception: it is held down by dopamine from the hypothalamus, so cutting the stalk removes the brake. Oxytocin is made in hypothalamic neurons and released from their endings in the posterior pituitary, so cutting those axons lowers it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "A teenager with type 1 diabetes stops taking insulin for three days and becomes drowsy. Plasma glucose and ketone bodies are both very high. Which set of additional findings is expected to have developed over these three days?",
    "options": [
      "High plasma HCO₃⁻, slow shallow breathing, high urine volume",
      "Low plasma HCO₃⁻, fast deep breathing, high urine volume",
      "Low plasma HCO₃⁻, fast deep breathing, low urine volume",
      "Low plasma HCO₃⁻, slow shallow breathing, low urine volume"
    ],
    "correctAnswer": 1,
    "explanation": "Ketone bodies are acids, so they consume HCO₃⁻, and the lungs compensate by blowing off CO₂ with fast deep breaths. Glucose beyond the kidney's reabsorptive capacity stays in the tubule and holds water there, so urine volume rises. Predicting low urine volume overlooks this osmotic effect, which is what causes the dehydration in the first place.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A gallstone lodges in the common bile duct below the point where the cystic duct joins it, and stays there for a month. The pancreatic duct is not affected. Besides pale, fatty stools, which finding is most likely to develop?",
    "options": [
      "Slow blood clotting, from poor vitamin K uptake",
      "Muscle wasting, from poor amino acid uptake",
      "Low blood glucose, from poor starch digestion",
      "Nerve damage, from poor vitamin B₁₂ uptake"
    ],
    "correctAnswer": 0,
    "explanation": "Without bile salts, fats are not emulsified or packaged into micelles, so fat-soluble vitamins A, D, E and K are absorbed poorly. Vitamin K is needed to make several clotting factors, so clotting slows. Protein and starch digestion depend on pancreatic and brush border enzymes, and vitamin B₁₂ is water soluble, so none of those is tied to bile.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "An infant is born without enteropeptidase, the brush border enzyme of the duodenum. The pancreas is normal and secretes its usual zymogens and enzymes, and gastric function is normal. How is digestion in the small intestine affected?",
    "options": [
      "Only trypsin is missing; chymotrypsin covers its role",
      "Protein, starch and fat digestion all fall about equally",
      "Protein digestion falls sharply; starch and fat do not",
      "Nothing changes, as pepsin activates the zymogens instead"
    ],
    "correctAnswer": 2,
    "explanation": "Enteropeptidase converts trypsinogen to trypsin, and trypsin then activates the other pancreatic zymogens, including chymotrypsinogen and procarboxypeptidase. Losing the first step silences the whole protease cascade. Pancreatic amylase and lipase are secreted in active form, so starch and fat digestion continue, and chymotrypsin cannot stand in because it is never activated.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A patient takes a proton pump inhibitor daily for a year, which keeps gastric pH near 6. Compared with before treatment, how do the plasma gastrin level and the activity of pepsin in the stomach lumen change?",
    "options": [
      "Gastrin falls; pepsin activity falls",
      "Gastrin rises; pepsin activity falls",
      "Gastrin rises; pepsin activity rises",
      "Gastrin falls; pepsin activity rises"
    ],
    "correctAnswer": 1,
    "explanation": "Acid in the stomach normally inhibits gastrin release, so removing the acid removes the brake and gastrin climbs. Pepsinogen needs low pH to convert to pepsin, and pepsin works best near pH 2, so its activity drops. Predicting low gastrin assumes the drug acts upstream of the pump, when it actually breaks the feedback loop downstream.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A hiker who is dehydrated, with high plasma ADH, is given a drug that blocks NaCl transport out of the thick ascending limb of the loop of Henle. Over the next hours, what happens to the osmolarity of the urine, and why?",
    "options": [
      "It stays very high, as ADH still inserts aquaporins",
      "It rises further, as more NaCl reaches the final urine",
      "It falls far below plasma, as ducts lose aquaporins",
      "It nears plasma, as the medullary gradient fades"
    ],
    "correctAnswer": 3,
    "explanation": "The ascending limb's salt transport builds the concentrated medullary interstitium. Without it the gradient washes out, so even with ADH making the collecting duct permeable, there is nothing to draw water out, and urine ends up near plasma osmolarity. ADH only opens the path for water, and the gradient supplies the driving force.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A freely filtered drug has a plasma concentration of $0.1\\ \\text{mg/mL}$. Urine is produced at $2\\ \\text{mL/min}$ and contains the drug at $10\\ \\text{mg/mL}$. The glomerular filtration rate, measured with inulin, is $125\\ \\text{mL/min}$. What is the net tubular handling of the drug?",
    "options": [
      "Net reabsorption of $7.5\\ \\text{mg/min}$",
      "Net secretion of $20\\ \\text{mg/min}$",
      "Net secretion of $7.5\\ \\text{mg/min}$",
      "Net reabsorption of $12.5\\ \\text{mg/min}$"
    ],
    "correctAnswer": 2,
    "explanation": "The filtered load is $125 \\times 0.1 = 12.5\\ \\text{mg/min}$, and the excretion rate is $2 \\times 10 = 20\\ \\text{mg/min}$. More leaves in the urine than was filtered, so the tubules add the difference, $20 - 12.5 = 7.5\\ \\text{mg/min}$. Answering $20\\ \\text{mg/min}$ forgets that most of the excreted drug arrived by filtration.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A child vomits stomach contents repeatedly for two days and takes in little fluid. Before any treatment, an arterial blood sample is drawn. Compared with normal, which set of values is expected once respiratory compensation has occurred?",
    "options": [
      "High HCO₃⁻, high pH, high PCO₂",
      "High HCO₃⁻, high pH, low PCO₂",
      "Low HCO₃⁻, low pH, low PCO₂",
      "Low HCO₃⁻, low pH, high PCO₂"
    ],
    "correctAnswer": 0,
    "explanation": "Each H⁺ secreted into the stomach leaves one HCO₃⁻ in the blood, so losing gastric acid raises plasma HCO₃⁻ and pH. The lungs compensate by slowing ventilation, which retains CO₂ and raises PCO₂, pulling pH back toward normal without fully correcting it. Low PCO₂ would push pH even higher, so it cannot be the compensation.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A healthy volunteer receives 1.5 L of isotonic saline by vein over 20 minutes. Plasma osmolarity does not change, yet over the next hours the kidneys excrete the extra salt and water. Which hormonal change is mainly responsible?",
    "options": [
      "ADH falls, in response to hypothalamic osmoreceptors",
      "Aldosterone rises, and atrial natriuretic peptide falls",
      "ADH rises, in response to stretch of the atria",
      "Aldosterone falls, and atrial natriuretic peptide rises"
    ],
    "correctAnswer": 3,
    "explanation": "Isotonic saline expands volume without changing osmolarity, so osmoreceptors see nothing. The body detects the volume instead: higher renal perfusion suppresses renin and so aldosterone, and stretched atria release atrial natriuretic peptide, and both changes increase Na⁺ excretion with water following. Attributing the response to osmoreceptors confuses a volume load with a water load.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "In a patient with advanced liver failure, most hepatocytes have been replaced by scar tissue, so the synthetic and detoxifying work of the liver is greatly reduced. The kidneys are normal. Which set of findings is most likely, compared with a healthy person eating the same diet?",
    "options": [
      "High blood urea, high blood ammonia, tissue swelling",
      "Low blood urea, high blood ammonia, tissue swelling",
      "Low blood urea, low blood ammonia, no tissue swelling",
      "High blood urea, low blood ammonia, no tissue swelling"
    ],
    "correctAnswer": 1,
    "explanation": "The liver converts ammonia from amino acid breakdown into urea, so a failing liver leaves ammonia high and urea low. It also makes albumin, and low albumin lowers plasma oncotic pressure, letting fluid collect in tissues. Expecting high urea treats urea as a waste the liver removes, when the liver is the organ that makes it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "In a dog, all nerves to a loop of duodenum and to the pancreas are cut. Acid placed in the loop still evokes a watery, HCO₃⁻-rich pancreatic juice. Acid injected into a vein does not. An extract of acid-treated duodenal lining injected into a vein does. What do these results show?",
    "options": [
      "Acid makes the duodenal lining release a blood-borne signal",
      "Acid absorbed into the blood acts directly on the pancreas",
      "A local nerve reflex still links the duodenum and pancreas",
      "Pancreatic secretion needs no signal from the duodenum"
    ],
    "correctAnswer": 0,
    "explanation": "Cutting the nerves rules out a reflex, and the failure of acid in the blood rules out acid as the messenger. Because an extract of acid-exposed lining works when given by vein, the lining must produce a chemical that travels in the blood to the pancreas, which is how secretin acts. The direct-acid idea is tempting but is the one the vein injection tested and refuted.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "Cholera toxin locks open Cl⁻ channels in intestinal crypt cells, causing massive watery diarrhea, but it does not damage the absorptive cells of the villi. Patients recover far better on a drink containing both NaCl and glucose than on salt water alone. Why does the glucose help?",
    "options": [
      "Glucose supplies ATP that closes the open Cl⁻ channels",
      "Glucose raises lumen osmolarity, which holds Cl⁻ in cells",
      "Na⁺ and glucose are absorbed together, and water follows",
      "Glucose binds the toxin, which blocks its entry to cells"
    ],
    "correctAnswer": 2,
    "explanation": "Villus cells still carry the Na⁺-glucose cotransporter, which moves Na⁺ into the cell only when glucose is present. Each absorbed pair of solutes draws water after it by osmosis, offsetting the secretory loss. Raising the osmolarity of the lumen would pull more water into the gut, so that option describes a way to worsen the diarrhea.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A mouse strain is born without a thymus. It receives a skin graft from an unrelated strain and is immunized with a purified foreign protein. B cell numbers in its bone marrow and spleen are normal. What outcome is expected?",
    "options": [
      "Graft rejected quickly; strong IgG response to protein",
      "Graft accepted; strong IgG response to the protein",
      "Graft accepted; very little IgG made to the protein",
      "Graft rejected quickly; very little IgG to the protein"
    ],
    "correctAnswer": 2,
    "explanation": "Without a thymus no T cells mature. Graft rejection is carried out by T cells, so the graft survives. B cells also need helper T cells to proliferate fully and to switch from IgM to IgG against protein antigens, so the IgG response is poor even though B cells are present. Counting normal B cells as proof of a normal antibody response overlooks that dependence.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A virus encodes a protein that keeps MHC class I molecules trapped in the endoplasmic reticulum of infected cells, so almost none reach the surface. How does this change the infected cell's interactions with cytotoxic T cells and natural killer cells?",
    "options": [
      "More visible to cytotoxic T cells; ignored by NK cells",
      "Hidden from cytotoxic T cells; also ignored by NK cells",
      "More visible to cytotoxic T cells; attacked by NK cells",
      "Hidden from cytotoxic T cells; now attacked by NK cells"
    ],
    "correctAnswer": 3,
    "explanation": "Cytotoxic T cells recognize viral peptides only when they are displayed on MHC class I, so a cell without surface MHC I is invisible to them. Natural killer cells are held back by MHC I on healthy cells, and they kill cells that lack it. Stopping at the escape from T cells misses this backup check by the innate system.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "Blood taken from a newborn in the first hour of life contains IgG, but no IgM, against virus A. It contains IgM against virus B. The mother has IgG against both viruses. What is the most reasonable conclusion about the newborn?",
    "options": [
      "Infected with A before birth; no evidence of B infection",
      "Infected with B before birth; no evidence of A infection",
      "Infected with each of the two viruses before birth",
      "Infected with neither; all antibodies are maternal"
    ],
    "correctAnswer": 1,
    "explanation": "IgG crosses the placenta, so IgG in a newborn may simply be the mother's. IgM does not cross, so IgM against virus B must have been made by the fetus itself, which means the fetus met virus B. Reading the IgG against virus A as proof of fetal infection ignores the passive transfer.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "An Rh-negative woman delivers her first child, who is Rh-positive, and is injected with anti-Rh antibodies within hours of delivery. Two years later, her second Rh-positive fetus is unharmed. How did the injection protect the second fetus?",
    "options": [
      "It cleared fetal red cells before her B cells were primed",
      "It destroyed the memory B cells she had already formed",
      "It stayed in her blood and coated the next fetus's cells",
      "It trained her T cells to tolerate the Rh antigen for life"
    ],
    "correctAnswer": 0,
    "explanation": "Fetal red cells enter the mother's blood mainly at delivery. The injected antibodies bind and remove those cells quickly, so her own lymphocytes never mount a primary response and no memory cells form. The injected antibodies are gone within months, so they could not be acting directly during the second pregnancy, and if they did coat fetal cells they would cause harm.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "One vaccine contains a purified viral coat protein. Another contains a weakened virus that infects cells and replicates briefly. Both raise strong antibody responses. Which response is expected to be much weaker after the protein vaccine than after the weakened virus, and why?",
    "options": [
      "Helper T cells, as the protein never reaches lysosomes",
      "Memory B cells, as soluble protein cannot bind antibody",
      "Plasma cells, as free protein is not shown on MHC II",
      "Cytotoxic T cells, as the protein is not made in cells"
    ],
    "correctAnswer": 3,
    "explanation": "MHC class I displays peptides from proteins made inside the cell, and that display is what activates cytotoxic T cells. A purified protein is taken up from outside, processed in endosomes and shown on MHC class II, which activates helper T cells and supports antibody production. The helper T cell option is wrong because uptake into endosomes and lysosomes is exactly the route such a protein follows.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A muscle fiber with its membrane removed is in rigor: no ATP is present and Ca²⁺ is high. A nonhydrolyzable ATP analog that binds the myosin head exactly as ATP does is then added, with Ca²⁺ still high. What happens?",
    "options": [
      "Heads stay locked to actin and the fiber stays stiff",
      "Heads cycle normally and the fiber shortens steadily",
      "Heads release actin and the fiber develops no force",
      "Heads perform one power stroke and then lock again"
    ],
    "correctAnswer": 2,
    "explanation": "Binding of ATP, not its hydrolysis, is what makes the myosin head let go of actin, so the analog ends rigor. Hydrolysis is needed to cock the head for the next power stroke, so with the analog the heads detach and cannot generate force. Expecting continued rigor assumes that detachment requires the energy of hydrolysis.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "In a muscle, each thick filament is $1.6\\ \\mu\\text{m}$ long and each thin filament extends $1.0\\ \\mu\\text{m}$ from its Z line. A fiber is stretched in steps beyond its resting length and stimulated at each step, and Ca²⁺ release is normal throughout. At what sarcomere length does active force first reach zero?",
    "options": [
      "$3.6\\ \\mu\\text{m}$",
      "$2.6\\ \\mu\\text{m}$",
      "$3.2\\ \\mu\\text{m}$",
      "$2.0\\ \\mu\\text{m}$"
    ],
    "correctAnswer": 0,
    "explanation": "Active force needs overlap between thick and thin filaments. Overlap disappears when the two thin filaments, $1.0\\ \\mu\\text{m}$ from each Z line, just clear the ends of the central thick filament: $1.0 + 1.6 + 1.0 = 3.6\\ \\mu\\text{m}$. Adding only one thin filament to the thick filament gives $2.6\\ \\mu\\text{m}$, a length at which overlap is still extensive.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A drug that blocks the Ca²⁺ pump of the sarcoplasmic reticulum is applied to a rested skeletal muscle fiber, and one action potential is triggered immediately afterward. How does this first twitch compare with a normal twitch?",
    "options": [
      "No force develops, as the reticulum cannot release Ca²⁺",
      "Force lasts far longer, as Ca²⁺ stays bound to troponin",
      "Force is normal, as Ca²⁺ leaves through the cell membrane",
      "Force ends sooner, as cytosolic Ca²⁺ is quickly used up"
    ],
    "correctAnswer": 1,
    "explanation": "The reticulum of a rested fiber is already full, and release happens through channels, not the pump, so the twitch begins normally. Relaxation requires the pump to return Ca²⁺ to the reticulum, so with the pump blocked Ca²⁺ stays in the cytosol and force persists. The no-force answer mixes up the release channel with the reuptake pump.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "After four months in orbit, an astronaut's unloaded leg bones have lost mineral steadily through osteoclast activity that outpaces osteoblast activity. Diet has not changed. Compared with preflight values, what is expected for plasma parathyroid hormone (PTH) and for Ca²⁺ excreted in the urine?",
    "options": [
      "PTH high; urinary Ca²⁺ high",
      "PTH high; urinary Ca²⁺ low",
      "PTH low; urinary Ca²⁺ low",
      "PTH low; urinary Ca²⁺ high"
    ],
    "correctAnswer": 3,
    "explanation": "Here bone loss is driven by unloading, not by hormone, and the released mineral nudges plasma Ca²⁺ upward. The parathyroid glands respond by cutting PTH secretion, and with less PTH the kidney reabsorbs less Ca²⁺, so the excess is lost in urine. Choosing high PTH assumes the hormone must be the cause of any bone resorption, when in this case it is responding to it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A patient's skeletal muscle lacks glycogen phosphorylase, while the liver enzyme is normal. A cuff blocks blood flow to the forearm while the patient squeezes a grip device as hard as possible for one minute. Compared with a healthy person, what is found in blood leaving the forearm afterward, and how does the muscle perform?",
    "options": [
      "Lactate rises steeply; the muscle fatigues early",
      "Lactate barely rises; the muscle fatigues early",
      "Lactate barely rises; endurance is normal",
      "Lactate rises steeply; endurance is prolonged"
    ],
    "correctAnswer": 1,
    "explanation": "With blood flow blocked, the muscle has no O₂ and no blood glucose, so a healthy muscle relies on its own glycogen and makes lactate by anaerobic glycolysis. This patient cannot break down muscle glycogen, so glycolysis has no fuel: little lactate appears and ATP runs short quickly. Linking early fatigue with high lactate misses that lactate here is a marker of the pathway that is missing.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A bodybuilder injects high doses of testosterone for a year. His blood testosterone is far above the normal range, yet a semen analysis shows almost no sperm. Hormone tests are ordered. Which findings explain the infertility?",
    "options": [
      "LH is high, and Leydig cells are overstimulated",
      "LH is low, and testosterone inside the testes is low",
      "FSH is high, and Sertoli cells are desensitized",
      "LH is low, but testosterone inside the testes is high"
    ],
    "correctAnswer": 1,
    "explanation": "Injected testosterone suppresses GnRH, LH and FSH by negative feedback. Without LH the Leydig cells stop making testosterone, and sperm production depends on the very high local testosterone they normally supply, along with FSH acting on Sertoli cells. Blood levels from injections do not reproduce that local concentration, which is the step the last option gets wrong.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A woman with regular 28-day cycles is given, on days 11 through 14, a drug that completely blocks estrogen receptors in the hypothalamus and anterior pituitary. Her dominant follicle is mature and plasma estradiol has been at its peak. What is the most likely effect in this cycle?",
    "options": [
      "No LH surge occurs, and ovulation fails",
      "LH surges early, and ovulation comes sooner",
      "FSH falls to zero, and the follicle regresses",
      "Progesterone rises early, and menses is delayed"
    ],
    "correctAnswer": 0,
    "explanation": "Late in the follicular phase, sustained high estradiol switches from negative to positive feedback, and that signal through estrogen receptors triggers the LH surge. Blocking the receptors at this point removes the trigger, so there is no surge and no ovulation. Predicting an early surge applies the negative feedback rule that holds in the early follicular phase to the one window where it reverses.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "In two pregnant women, both ovaries must be removed surgically: in one at week 5 of pregnancy and in the other at week 20. No hormones are given afterward. What is the most likely outcome for each pregnancy?",
    "options": [
      "Both pregnancies are lost within days",
      "Both pregnancies continue normally",
      "Lost at week 5; continues at week 20",
      "Continues at week 5; lost at week 20"
    ],
    "correctAnswer": 2,
    "explanation": "Early in pregnancy, progesterone comes from the corpus luteum in the ovary, kept alive by hCG, and the endometrium is shed without it. By the second trimester the placenta makes enough progesterone and estrogen itself, so the ovaries are no longer needed. Expecting both to be lost assumes the ovary remains the source of progesterone throughout.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A drug that inhibits aromatase, the enzyme that converts androgens to estrogens, is given to a woman on days 3 through 7 of her cycle. Over the following week, what happens to FSH secretion and to follicle growth?",
    "options": [
      "FSH falls; follicle growth stops",
      "FSH falls; follicle growth speeds up",
      "FSH rises; follicle growth stops",
      "FSH rises; follicle growth is promoted"
    ],
    "correctAnswer": 3,
    "explanation": "Early in the cycle, estrogen from growing follicles restrains FSH by negative feedback. Lowering estrogen lifts that restraint, FSH rises, and FSH is the hormone that drives follicle growth, so more follicles are recruited. The tempting chain \"less estrogen, so less follicle activity\" skips the feedback step through the pituitary.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "An XY embryo has a normal SRY gene but carries a mutation that makes the androgen receptor completely nonfunctional in every tissue. Sertoli cells and Leydig cells form and secrete their usual products. Which combination of structures is expected at birth?",
    "options": [
      "Testes, no uterus, female external genitalia",
      "Testes, a uterus, female external genitalia",
      "Ovaries, a uterus, female external genitalia",
      "Testes, no uterus, male external genitalia"
    ],
    "correctAnswer": 0,
    "explanation": "SRY directs the gonads to become testes regardless of androgen signaling. Sertoli cells secrete anti-Müllerian hormone, which does not use the androgen receptor, so the Müllerian ducts regress and no uterus forms. External genitalia need androgen action to masculinize, so they develop along the female path. Including a uterus forgets that its loss depends on a different hormone.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A woman is heterozygous (Aa) for a gene. One of her oocytes completes meiosis I, and the first polar body is removed and genotyped. It contains both the A and the a allele. No chromosome is missing or extra. What does this result indicate?",
    "options": [
      "Nondisjunction occurred, so the egg carries neither allele",
      "A crossover occurred, so the egg may carry either allele",
      "Sister chromatids separated early, so the egg carries A",
      "No crossover occurred, so the egg must carry both alleles"
    ],
    "correctAnswer": 1,
    "explanation": "Meiosis I separates homologs, each still made of two sister chromatids. Without a crossover, the polar body would get two identical chromatids, AA or aa. Finding A and a together means a crossover between the gene and the centromere swapped one chromatid, so the oocyte also holds one A and one a, and meiosis II will decide which enters the egg. Nondisjunction is excluded by the normal chromosome count.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A man has a mutation that inactivates the FSH receptor. His LH receptor and all other genes are normal. He is evaluated in adulthood with a semen analysis and blood tests. Which set of findings is expected?",
    "options": [
      "Low testosterone, low sperm count, low FSH",
      "Low testosterone, normal sperm count, high FSH",
      "Normal testosterone, normal sperm count, low FSH",
      "Normal testosterone, low sperm count, high FSH"
    ],
    "correctAnswer": 3,
    "explanation": "LH acts on Leydig cells to make testosterone, so testosterone is normal. FSH acts on Sertoli cells, which support developing sperm and secrete inhibin, the hormone that feeds back on FSH. Without a working receptor, sperm output drops, inhibin falls and FSH rises. Predicting low testosterone assigns FSH the job that belongs to LH.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A man has both vasa deferentia cut and tied. Six months later, after full recovery, three things are compared with their values before surgery: plasma testosterone, the volume of the ejaculate, and the number of sperm in it. What is found?",
    "options": [
      "Testosterone lower; volume much lower; sperm absent",
      "Testosterone same; volume much lower; sperm absent",
      "Testosterone same; volume nearly same; sperm absent",
      "Testosterone lower; volume nearly same; sperm fewer"
    ],
    "correctAnswer": 2,
    "explanation": "Testosterone leaves the testes through the blood, not through the duct, so it is unchanged. Most of the fluid in semen is added by the seminal vesicles and prostate, which join the tract beyond the cut, so volume barely changes while sperm are blocked. Expecting a large drop in volume assumes the testes supply most of the fluid.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "During a difficult delivery, a woman's posterior pituitary is destroyed while her anterior pituitary is spared. Her healthy newborn latches and suckles vigorously many times a day. What is expected over the following days?",
    "options": [
      "No milk is made, as prolactin secretion has stopped",
      "Milk is made, but little is ejected during suckling",
      "Milk is made and ejected, but ovulation resumes early",
      "No milk is made, as estrogen stays at pregnancy levels"
    ],
    "correctAnswer": 1,
    "explanation": "Prolactin from the anterior pituitary drives milk synthesis, and that gland still works. Milk ejection requires oxytocin, released from the posterior pituitary in response to suckling, to contract the cells around the alveoli. With no oxytocin the milk is produced but stays in the breast. The first option assigns prolactin to the wrong lobe.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "Red-green color blindness is X-linked recessive. A color-blind boy has the karyotype XXY. His father has normal color vision, and his mother has normal color vision, but her own father was color-blind. In which parent and in which division did nondisjunction most likely occur?",
    "options": [
      "Mother, meiosis II",
      "Mother, meiosis I",
      "Father, meiosis I",
      "Father, meiosis II"
    ],
    "correctAnswer": 0,
    "explanation": "The boy must carry the recessive allele on both X chromosomes. His father's X is normal, so both must come from his carrier mother, and they must be two copies of the same X, which means sister chromatids failed to separate in meiosis II. An error in her meiosis I would give him both of her different X chromosomes, one of them normal, and he would see color normally.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "A toxin given to a pregnant mouse selectively kills neural crest cells just after they leave the neural folds, sparing the neural tube and all mesoderm. Which pair of structures would both be missing or severely reduced in the offspring?",
    "options": [
      "Adrenal cortex and skin pigment cells",
      "Spinal motor neurons and sensory ganglia",
      "Lens of the eye and adrenal medulla",
      "Adrenal medulla and skin pigment cells"
    ],
    "correctAnswer": 3,
    "explanation": "Neural crest cells migrate to form the adrenal medulla, melanocytes, sensory and autonomic ganglia and Schwann cells. The adrenal cortex comes from mesoderm, spinal motor neurons arise within the neural tube, and the lens forms from surface ectoderm, so each other pair includes a structure that is spared. Treating the whole adrenal gland as one tissue is the usual slip.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "Dorsal lip cells from a dye-labeled amphibian gastrula are grafted onto the belly side of an unlabeled gastrula. The host develops a second body axis there. The second neural tube is made almost entirely of unlabeled cells. What does this show?",
    "options": [
      "Grafted cells became neural tissue on their own",
      "Host belly cells were already fated to form neural tube",
      "Grafted cells signaled host cells to change their fate",
      "Dye from the graft blocked host cell differentiation"
    ],
    "correctAnswer": 2,
    "explanation": "The new neural tube is built from host cells that would normally have become belly skin, so their fate was changed. The only new element is the graft, so it must have sent signals that redirected its neighbors, which is induction. If the graft had simply differentiated by itself, the second neural tube would be labeled.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "Sea urchin blastomeres separated at the four-cell stage each form a small but complete larva. The third cleavage is horizontal and gives equal-sized upper and lower tiers. When the upper four cells of an eight-cell embryo are isolated, they form a hollow ciliated ball with no gut, while the lower four form a nearly normal larva. What best explains the difference?",
    "options": [
      "The third cleavage divided cytoplasmic factors unequally",
      "The upper cells lost gut genes during the third cleavage",
      "All cells become fixed in fate after three cleavages",
      "The upper cells received too little cytoplasm to develop"
    ],
    "correctAnswer": 0,
    "explanation": "The first two cleavages are vertical, so each of the four cells receives a share of everything along the top-to-bottom axis and can form a whole larva. The horizontal third cleavage separates upper from lower cytoplasm, and the factors needed to make gut stay in the lower tier. Cells do not lose genes as they divide, and the lower tier's success shows that cell number and size are not the limit.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "In a newborn who is breathing normally, the ductus arteriosus fails to close. Pulmonary vascular resistance has dropped as expected after the first breaths. In which direction does blood flow through the open duct, and what is the main consequence?",
    "options": [
      "Pulmonary artery to aorta; the body receives O₂-poor blood",
      "Aorta to pulmonary artery; the lungs receive excess flow",
      "Aorta to pulmonary artery; the lungs receive too little flow",
      "Pulmonary artery to aorta; the lungs receive excess flow"
    ],
    "correctAnswer": 1,
    "explanation": "Before birth, the collapsed lungs have high resistance, so blood flows from the pulmonary artery through the duct into the aorta. After birth, pulmonary pressure falls below aortic pressure, so flow through an open duct reverses and sends already oxygenated blood back to the lungs. Choosing pulmonary artery to aorta keeps the fetal direction after the pressures have changed.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "Ultrasound shows identical twins who share a single chorion and placenta but lie in two separate amniotic sacs. The chorion derives from the trophoblast, and the amnion forms from the inner cell mass after implantation. When did the embryo most likely split?",
    "options": [
      "At the two-cell stage, before the trophoblast formed",
      "Before fertilization, when two oocytes were ovulated",
      "In the blastocyst, when the inner cell mass divided",
      "After gastrulation, when the primitive streak divided"
    ],
    "correctAnswer": 2,
    "explanation": "A shared chorion means the trophoblast had already formed as one layer before the split, which rules out separation at the two-cell stage. Separate amnions mean the split came before the amnion formed, so the inner cell mass divided within a single blastocyst. Two ovulated oocytes would give fraternal twins, each with its own chorion.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "In a chick wing bud, a patch of posterior tissue secretes a protein. Wings normally form digits in the order 2, 3, 4 from anterior to posterior. Grafting a second patch to the anterior edge gives digits 4, 3, 2, 2, 3, 4. A bead soaked in a low dose of the protein, placed anteriorly, adds only an extra digit 2. What do the results suggest?",
    "options": [
      "Digit identity is fixed before the limb bud forms",
      "The protein acts only on cells that touch its source",
      "Anterior cells cannot respond to the secreted protein",
      "Cells choose digit identity by local protein level"
    ],
    "correctAnswer": 3,
    "explanation": "Digits nearest either source become digit 4 and those farthest become digit 2, a mirror pattern that tracks distance from the source. A low dose yields only the low-level fate, digit 2, which shows that concentration, not mere presence, sets identity. The contact-only idea fails because cells several positions away from the graft still change fate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "In chick embryos, far more spinal motor neurons are born than survive. Grafting an extra limb bud onto one side raises the number of surviving motor neurons on that side, with no change in the number born. Removing a limb bud has the opposite effect. What best explains these results?",
    "options": [
      "Limb tissue stimulates division of motor neuron precursors",
      "Limb tissue supplies a limited factor that blocks apoptosis",
      "Motor neurons migrate across the cord toward extra targets",
      "Limb tissue converts sensory neurons into motor neurons"
    ],
    "correctAnswer": 1,
    "explanation": "Since the number of neurons born does not change, the limb must affect how many die. Neurons compete for a survival signal from their target, and those that get too little undergo programmed cell death, so more target tissue rescues more neurons. The division option is ruled out directly by the unchanged birth count.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "A drug blocks limb bud outgrowth but is cleared from the body within a day. One woman takes it only on days 5 to 9 after fertilization, and another takes it only on days 28 to 35. If each embryo survives to birth, what is expected?",
    "options": [
      "First child normal; second child has limb defects",
      "First child has limb defects; second child normal",
      "Both children have limb defects of similar severity",
      "Both children normal, as the drug is cleared quickly"
    ],
    "correctAnswer": 0,
    "explanation": "On days 5 to 9 the embryo is a blastocyst with no limb buds, and its cells can still replace one another, so an embryo that survives develops normally. Limb buds appear and grow out during weeks 4 to 8, the period of organ formation, so exposure then leaves a lasting structural defect. Earlier exposure is not automatically worse: what matters is whether the target structure is forming at that time.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "Hox genes give body segments their identity along the head-to-tail axis. Where a given Hox gene is missing, a segment tends to take on the identity of the segment in front of it. A mouse lacks a Hox gene normally expressed in the first lumbar vertebra. What is the most likely phenotype?",
    "options": [
      "The first lumbar vertebra is missing altogether",
      "The first lumbar vertebra resembles a sacral one",
      "The first lumbar vertebra carries a pair of ribs",
      "The last thoracic vertebra loses its pair of ribs"
    ],
    "correctAnswer": 2,
    "explanation": "The segment in front of the first lumbar vertebra is the last thoracic vertebra, and thoracic vertebrae carry ribs. Without its own identity gene, the first lumbar vertebra still forms but adopts the thoracic pattern and grows ribs. Hox genes assign identity rather than build the segment, so the vertebra is transformed, not deleted.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-embryology-mcat",
    "question": "Dye-labeled cells from the inner cell mass of one mouse blastocyst are injected into the cavity of a second blastocyst, which is implanted and develops to mid-gestation. Labeled cells are found in the fetal brain, gut lining, muscle and germ cells, but never in the fetal part of the placenta. How are the injected cells best classified?",
    "options": [
      "Totipotent, as they formed all three germ layers",
      "Multipotent, as they were limited to a few cell lines",
      "Unipotent, as they were excluded from the placenta",
      "Pluripotent, as they formed all but trophoblast tissue"
    ],
    "correctAnswer": 3,
    "explanation": "Brain, gut lining and muscle represent ectoderm, endoderm and mesoderm, so the cells can form every tissue of the embryo itself. Totipotent cells can also form the trophoblast and its placental derivatives, which these cells never did. Forming all three germ layers is the mark of pluripotency, and calling it totipotency ignores the placental result.",
    "difficulty": "easy"
  }
]
