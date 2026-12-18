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
    "question": "An enzyme contains six cysteines that form three specific disulfide bonds in its native state. It is fully reduced and unfolded in $8\\ \\text{M}$ urea, then reoxidized by air while still in urea, so that three disulfides form at random. The urea is then removed by dialysis from two samples: sample 1 with no thiol present, and sample 2 with a trace of β-mercaptoethanol. About what fraction of the original activity does each sample recover?",
    "options": [
      "Sample 1 about 7%; sample 2 nearly 100%",
      "Sample 1 about 17%; sample 2 nearly 100%",
      "Sample 1 about 7%; sample 2 about 7%",
      "Sample 1 nearly 100%; sample 2 nearly 100%"
    ],
    "correctAnswer": 0,
    "explanation": "Six cysteines can pair in $5 \\times 3 \\times 1 = 15$ ways and only one is native, so random oxidation gives about 7% active enzyme, and without a thiol the wrong disulfides are locked in. A trace of thiol lets disulfides break and re-form until the most stable, native set is reached, so activity returns almost fully. Counting $3! = 6$ pairings gives the 17% trap, and assuming the sequence alone refolds the protein ignores the covalently trapped mispairs.",
    "difficulty": "hard"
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
    "question": "An octapeptide is digested separately with two proteases, and only the amino acid composition of each fragment is determined, not its sequence. Trypsin yields (Gly, Lys, Tyr), (Ala, Arg, Phe) and (Ser, Val). Chymotrypsin yields (Gly, Tyr), (Ala, Lys, Phe) and (Arg, Ser, Val). Assuming ideal cleavage specificity, which feature of the intact peptide can NOT be determined from these data?",
    "options": [
      "The identity of the N-terminal residue",
      "The identity of the C-terminal residue",
      "The residue that follows the lysine",
      "The residue that precedes the arginine"
    ],
    "correctAnswer": 1,
    "explanation": "Trypsin fragments must end in Lys or Arg and chymotrypsin fragments in Tyr or Phe, unless they come from the C-terminus, and the overlaps then fix the order as Gly-Tyr-Lys-Ala-Phe-Arg followed by Ser and Val. Neither enzyme cuts between Ser and Val, so their order, and therefore the C-terminal residue, stays unknown. The N-terminus looks like the natural unknown, but the (Gly, Tyr) chymotrypsin fragment must end in Tyr, which puts Gly first.",
    "difficulty": "hard"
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
    "question": "An 11-residue peptide made of lysines, with leucines at positions 1, 4, 5, 8 and 11, lies flat on a membrane surface as an α-helix with its leucine face buried in the lipid. To lengthen the helix, residues 12 through 15 are added. Two of the four new positions must be leucine to extend the nonpolar face, and the other two must be lysine. Which two positions should be leucine?",
    "options": [
      "13 and 15",
      "14 and 15",
      "12 and 13",
      "12 and 15"
    ],
    "correctAnswer": 3,
    "explanation": "An α-helix has 3.6 residues per turn, so each residue is rotated 100° from the last and positions on the same face as residue 1 fall near 1, 4.6, 8.2, 11.8 and 15.4. Position 12 sits 20° from residue 1 and position 15 sits 40° from it on the other side, both inside the leucine stripe, while 13 and 14 point toward the water. Copying the start of the pattern (1, then 4 and 5) onto residue 11 gives 14 and 15, but 14 lies about 140° away from residue 1.",
    "difficulty": "hard"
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
    "question": "A Lineweaver-Burk plot for an enzyme has a y-intercept of $0.020\\ \\text{s}/\\mu\\text{M}$ and an x-intercept of $-0.10\\ \\mu\\text{M}^{-1}$. Adding $5\\ \\mu\\text{M}$ of an inhibitor doubles the slope of the line but leaves the y-intercept unchanged. What initial velocity is expected at a substrate concentration of $10\\ \\mu\\text{M}$ when the inhibitor concentration is raised to $15\\ \\mu\\text{M}$?",
    "options": [
      "$7\\ \\mu\\text{M/s}$",
      "$10\\ \\mu\\text{M/s}$",
      "$17\\ \\mu\\text{M/s}$",
      "$25\\ \\mu\\text{M/s}$"
    ],
    "correctAnswer": 1,
    "explanation": "The intercepts give $V_{\\text{max}} = 50\\ \\mu\\text{M/s}$ and $K_m = 10\\ \\mu\\text{M}$, and an unchanged y-intercept means the inhibitor is competitive, multiplying $K_m$ by $1 + [I]/K_i$. A factor of 2 at $5\\ \\mu\\text{M}$ gives $K_i = 5\\ \\mu\\text{M}$, so at $15\\ \\mu\\text{M}$ the factor is 4, the apparent $K_m$ is $40\\ \\mu\\text{M}$, and $v = 50 \\times 10/(40 + 10) = 10\\ \\mu\\text{M/s}$. Tripling the factor itself to 6 gives about $7\\ \\mu\\text{M/s}$, and keeping the factor at 2 gives about $17\\ \\mu\\text{M/s}$.",
    "difficulty": "hard"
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
    "question": "Two patients have exercise cramps, and in both, venous lactate fails to rise during forearm exercise with arterial inflow blocked; fasting blood glucose is normal in both. One lacks the muscle isoform of glycogen phosphorylase and the other lacks the muscle isoform of phosphofructokinase-1. Which finding would identify the patient with the phosphorylase deficiency?",
    "options": [
      "Muscle biopsy shows more glycogen than normal muscle",
      "Exercise capacity improves during a glucose infusion",
      "Blood glucose rises normally after a glucagon injection",
      "Working muscle takes up fatty acids from the blood"
    ],
    "correctAnswer": 1,
    "explanation": "Blood glucose enters glycolysis as glucose 6-phosphate, below the phosphorylase step but above phosphofructokinase-1, so infused glucose can fuel muscle that lacks phosphorylase and cannot help muscle that lacks phosphofructokinase-1. Excess muscle glycogen is the tempting marker, but it builds up in both: one cannot break it down, and the other shunts accumulated glucose 6-phosphate into glycogen. The glucagon response depends on the liver isoforms, which are normal in both patients.",
    "difficulty": "hard"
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
    "question": "A tumor cell line lacks glucose 6-phosphate dehydrogenase yet makes nucleotides at a normal rate; transketolase and transaldolase are normal. These cells and wild-type cells are incubated with glucose labeled with ¹⁴C at carbon 1. Compared with wild-type cells, how should the ¹⁴C content of nucleotide ribose and the release of ¹⁴CO₂ differ in the mutant cells?",
    "options": [
      "Less ¹⁴C in ribose; less ¹⁴CO₂ released",
      "Less ¹⁴C in ribose; more ¹⁴CO₂ released",
      "More ¹⁴C in ribose; more ¹⁴CO₂ released",
      "More ¹⁴C in ribose; less ¹⁴CO₂ released"
    ],
    "correctAnswer": 3,
    "explanation": "The oxidative branch removes C1 of glucose as CO₂, so ribose made that way in wild-type cells is unlabeled. Without the dehydrogenase, ribose 5-phosphate must come from fructose 6-phosphate and glyceraldehyde 3-phosphate through the reversible transketolase and transaldolase steps, which keep C1, so more label ends up in ribose and less leaves as CO₂. The trap is assuming that a pentose phosphate pathway block means less glucose carbon of any kind reaches ribose.",
    "difficulty": "hard"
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
    "question": "Mice lack acetyl-CoA carboxylase 2, the isoform attached to the outer mitochondrial membrane in muscle; the cytosolic isoform used for fatty acid synthesis in liver is normal. After a high-carbohydrate meal, when insulin is high, how do fatty acid entry into muscle mitochondria and muscle pyruvate dehydrogenase activity compare with those of wild-type mice?",
    "options": [
      "Fatty acid entry is lower; pyruvate dehydrogenase is more active",
      "Fatty acid entry is higher; pyruvate dehydrogenase is less active",
      "Fatty acid entry is higher; pyruvate dehydrogenase is more active",
      "Fatty acid entry is lower; pyruvate dehydrogenase is less active"
    ],
    "correctAnswer": 1,
    "explanation": "In fed wild-type muscle this carboxylase makes malonyl-CoA, which inhibits carnitine acyltransferase I and keeps fatty acids out of the mitochondria. Without it, fatty acids keep entering and being oxidized, and the resulting acetyl-CoA and NADH inhibit pyruvate dehydrogenase, so less glucose carbon is oxidized. The trap is treating the enzyme only as a step in fat synthesis and expecting its loss to leave fuel choice unchanged or to favor glucose use.",
    "difficulty": "hard"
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
    "question": "A statin lowers plasma LDL by about 40% in most patients. In a patient homozygous for a null mutation in the LDL receptor gene, the same dose inhibits hepatic HMG-CoA reductase equally well but lowers plasma LDL very little. Which other treatment would still be expected to lower this patient's plasma LDL substantially?",
    "options": [
      "A drug that blocks assembly of VLDL particles in the liver",
      "A resin that binds bile acids within the intestinal lumen",
      "A second drug that inhibits hepatic cholesterol synthesis",
      "A drug that slows breakdown of the LDL receptor protein"
    ],
    "correctAnswer": 0,
    "explanation": "The statin result shows that LDL falls mainly because cholesterol-depleted liver cells make more LDL receptors, which this patient cannot do. LDL is formed in plasma from VLDL, so blocking VLDL assembly cuts LDL production and needs no receptor. The bile acid resin is tempting because it acts in the gut, but it also works by draining liver cholesterol and inducing receptors, and the other two choices depend on the receptor just as directly.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Purified fatty acid synthase is supplied with NADPH, unlabeled acetyl-CoA, and malonyl-CoA labeled with ¹⁴C only at C2, the methylene carbon between the free carboxyl group and the thioester carbonyl. Palmitate is isolated, and its carbons are numbered from the carboxyl carbon as C1. Which carbons of the palmitate contain ¹⁴C?",
    "options": [
      "All even-numbered carbons, C2 through C16",
      "Odd-numbered carbons C1 through C13 only",
      "Even-numbered carbons C2 through C14 only",
      "None, because the label is lost as CO₂"
    ],
    "correctAnswer": 2,
    "explanation": "Each malonyl unit loses its free carboxyl as CO₂ and adds two carbons: its thioester carbonyl becomes an odd-numbered carbon and its methylene becomes the even-numbered carbon next to it. Seven malonyl units build C1 through C14, so the label is at C2, C4 and so on up to C14, while C15 and C16 come from the unlabeled acetyl primer. Including C16 forgets the primer, and choosing no label confuses the methylene carbon with the carboxyl carbon that leaves as CO₂.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "A toddler becomes lethargic after a 14-hour fast and has low blood glucose with almost no ketones. Two explanations are considered: a defect in mitochondrial β-oxidation, or inappropriately high insulin secretion. Which pair of findings at presentation would support the β-oxidation defect over excess insulin?",
    "options": [
      "Low free fatty acids; glucagon then raises blood glucose sharply",
      "High free fatty acids; glucagon then barely raises blood glucose",
      "High free fatty acids; glucagon then raises blood glucose sharply",
      "Low free fatty acids; glucagon then barely raises blood glucose"
    ],
    "correctAnswer": 1,
    "explanation": "With a β-oxidation defect, insulin is appropriately low, so adipose lipolysis runs and free fatty acids are high even though they cannot be turned into ketones; liver glycogen has already been used up, so glucagon has nothing to release. Excess insulin suppresses lipolysis and preserves glycogen, giving low fatty acids and a sharp glucose response to glucagon. Low ketones are the trap: they occur in both conditions and decide nothing.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biochemistry-lipid-metabolism-mcat",
    "question": "Isolated adipocytes are stimulated with epinephrine. In medium containing glucose they release about 1.5 mol of fatty acid per mol of glycerol; in medium without glucose the ratio rises to nearly 3, while glycerol release is unchanged. Which explanation best accounts for both ratios?",
    "options": [
      "Glycerol is recycled by glycerol kinase, which glucose inhibits",
      "Glucose is made into fatty acids that add to those released",
      "Without glucose, lipases stop after removing two fatty acids",
      "Glycerol is not reused; glucose supplies backbone to re-esterify"
    ],
    "correctAnswer": 3,
    "explanation": "Adipocytes lack glycerol kinase, so every glycerol freed by lipolysis leaves the cell and glycerol release measures lipolysis itself, which is unchanged. With glucose, glycolysis supplies glycerol 3-phosphate and about half of the freed fatty acids are re-esterified, giving 1.5 instead of 3; without glucose there is no backbone, so all three fatty acids escape. If glucose were adding newly made fatty acids, the ratio would be higher with glucose, not lower.",
    "difficulty": "hard"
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
    "question": "Mitochondria from two tissues are given succinate, ADP and phosphate. Oligomycin lowers O₂ consumption by 80% in liver mitochondria but by only 10% in mitochondria from tissue T. Two explanations are proposed for tissue T: protons leak back through an uncoupling protein, or its ATP synthase cannot bind oligomycin. Which additional result with tissue T mitochondria would support the proton leak?",
    "options": [
      "Omitting ADP from the medium barely slows O₂ consumption",
      "Omitting ADP from the medium slows O₂ consumption by 80%",
      "Cyanide stops O₂ consumption as completely as in liver",
      "A chemical uncoupler raises O₂ consumption about fivefold"
    ],
    "correctAnswer": 0,
    "explanation": "If protons return through a leak, electron transport does not depend on ATP synthase turnover, so removing ADP changes little. A coupled preparation with an oligomycin-resistant synthase would still slow sharply without ADP and would speed up greatly when a chemical uncoupler is added. The cyanide result is tempting because it looks informative, but it only shows that O₂ is consumed at Complex IV, which is true under both explanations.",
    "difficulty": "hard"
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
    "question": "Fibroblasts from patients P and Q both accumulate undigested material in lysosomes and secrete acid hydrolases into the medium. Medium conditioned by normal fibroblasts clears the stored material from P cells but not from Q cells. Each patient has a single defect, either in the Golgi enzyme that adds the mannose 6-phosphate sorting tag or in the receptor that binds that tag. What is expected when each patient's cells are grown in medium conditioned by the other's cells?",
    "options": [
      "P medium clears Q cells; Q medium does not clear P cells",
      "Q medium clears P cells; P medium does not clear Q cells",
      "Each medium clears the storage in the other patient's cells",
      "Neither medium clears storage in the other patient's cells"
    ],
    "correctAnswer": 1,
    "explanation": "P cells take up normal tagged hydrolases, so their receptor works and their defect is in tagging; Q cells cannot take up tagged enzyme, so they lack the receptor. Q cells still tag their hydrolases and secrete them, so Q medium supplies usable enzyme to P cells, while P's untagged enzymes help no one and Q cells cannot import anything. The trap is assuming that enzymes secreted by any diseased cell must be defective, which gives \"neither\".",
    "difficulty": "hard"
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
    "question": "Sealed vesicles made from intestinal brush-border membrane contain the Na⁺-glucose cotransporter, which moves 2 Na⁺ with each uncharged glucose, but no pumps and no ATP. When the vesicles are placed in NaCl medium with labeled glucose, glucose inside transiently rises above the medium concentration. An ionophore that makes membranes permeable to K⁺ only is available. Which condition produces the largest overshoot?",
    "options": [
      "Ionophore present, with K⁺ added to the medium only",
      "Ionophore present, with equal K⁺ on the two sides",
      "Ionophore absent, with NaCl loaded inside the vesicles",
      "Ionophore present, with K⁺ loaded inside the vesicles only"
    ],
    "correctAnswer": 3,
    "explanation": "Each transport cycle carries net positive charge inward, so uptake is driven by the Na⁺ concentration gradient and by the membrane potential together. K⁺ leaving through the ionophore makes the vesicle interior negative, which adds to the driving force and raises the peak. K⁺ in the medium only makes the interior positive and opposes Na⁺ entry, and preloading NaCl removes the gradient entirely. The trap is treating the cotransporter as if only concentrations mattered.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "An engineered 400-residue secretory protein has a cleavable N-terminal signal sequence, a hydrophobic stop-transfer segment at residues 200 to 222, and N-linked glycosylation sequences at residues 100 and 300. Its mRNA is translated in vitro with ER-derived microsomes, and the intact microsomes are then treated with a protease that cannot cross membranes. What is recovered afterward?",
    "options": [
      "A fragment of about half length that carries one glycan",
      "A fragment of about half length that carries no glycan",
      "The full-length protein, which carries two glycans",
      "No fragment, since the whole protein is digested"
    ],
    "correctAnswer": 0,
    "explanation": "The signal sequence starts translocation, so the N-terminal half enters the microsome lumen, where residue 100 is glycosylated. The stop-transfer segment halts translocation and the C-terminal half stays outside, where residue 300 never meets the glycosylating enzyme and the protease digests it. Choosing the unglycosylated fragment reverses the topology: the microsome interior corresponds to the ER lumen, the protected side.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-cell-structure-mcat",
    "question": "A diploid cell in G1 (2C DNA content) is treated with drug A, which blocks only actin filament assembly. An identical cell is treated with drug B, which blocks spindle microtubule assembly; after a delay, cells in drug B exit mitosis without separating sister chromatids and re-form a single nucleus. Neither drug stops DNA replication or cell cycle progression. After two cycle times both cells are again in G1. Which measurement would NOT distinguish the two cells?",
    "options": [
      "Number of nuclei per cell",
      "DNA content of each nucleus",
      "Total DNA content per cell",
      "Chromosome count per nucleus"
    ],
    "correctAnswer": 2,
    "explanation": "Drug A allows nuclear division but not cytokinesis, giving one cell with four nuclei of 2C each. Drug B allows neither chromosome separation nor division, giving one cell with a single 8C nucleus. Both cells contain 8C in total, so total DNA per cell is identical, while nuclei per cell, DNA per nucleus and chromosomes per nucleus all differ. The trap is assuming that different mechanisms must give different DNA totals.",
    "difficulty": "hard"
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
    "question": "LDL dissociates from its receptor only in the acidic endosome; the receptor then recycles to the surface, and the LDL is digested in lysosomes, releasing free cholesterol into the cytosol. A fall in free cholesterol increases transcription of the LDL receptor gene. Cultured liver cells are treated for several hours with a weak base that raises endosomal and lysosomal pH to 7. Compared with untreated cells, the treated cells will show:",
    "options": [
      "more receptor mRNA, more surface receptors, faster LDL uptake",
      "less receptor mRNA, fewer surface receptors, slower LDL uptake",
      "more receptor mRNA, fewer surface receptors, slower LDL uptake",
      "less receptor mRNA, more surface receptors, faster LDL uptake"
    ],
    "correctAnswer": 2,
    "explanation": "At pH 7 LDL stays bound, so receptors are trapped inside instead of recycling, and surface receptors and uptake fall. The LDL that did enter is not digested, so free cholesterol falls and receptor transcription rises, yet the new receptors are trapped in turn after one trip. Two traps: assuming more mRNA must mean more surface receptor, and assuming LDL piled up inside the cell counts as available cholesterol.",
    "difficulty": "hard"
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
    "question": "A boy with Klinefelter syndrome (47,XXY) has red-green color blindness, an X-linked recessive trait. His father has normal color vision, and his mother is a carrier with normal vision. A DNA marker beside the X centromere shows that the boy carries both of his mother's two different marker alleles and no paternal X allele. The color vision gene lies far from the centromere. Which sequence of events produced the egg?",
    "options": [
      "A crossover between gene and centromere, then nondisjunction in meiosis II",
      "No crossover between gene and centromere, then nondisjunction in meiosis I",
      "No crossover between gene and centromere, then nondisjunction in meiosis II",
      "A crossover between gene and centromere, then nondisjunction in meiosis I"
    ],
    "correctAnswer": 3,
    "explanation": "Two different maternal centromere alleles mean both homologs entered the egg, which is nondisjunction in meiosis I. For that egg to be homozygous for the color-blindness allele, a crossover between the gene and the centromere must first have placed the allele on one chromatid of each homolog. The shortcut \"homozygous for the mother's recessive allele means meiosis II\" fails here, because a meiosis II error would give only one centromere marker allele.",
    "difficulty": "hard"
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
    "explanation": "The first polar body receives one replicated homolog, so finding both alleles in it means a crossover between the gene and the centromere made its two chromatids different. The homolog kept by the secondary oocyte is then also A on one chromatid and a on the other, and meiosis II decides which one stays in the egg. Answers naming a single allele assume that meiosis I always separates the two alleles, which is true only without a crossover.",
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
    "question": "In a dideoxy sequencing reaction, a primer is extended along a single-stranded template. The six shortest extension products, listed from slowest-migrating to fastest-migrating on the gel, end in ddA, ddC, ddC, ddT, ddA and ddG. The template used is the strand of a gene that RNA polymerase transcribes. What is the sequence of the mRNA for this region?",
    "options": [
      "5′-UGGAUC-3′",
      "5′-ACCUAG-3′",
      "5′-CUAGGU-3′",
      "5′-GAUCCA-3′"
    ],
    "correctAnswer": 3,
    "explanation": "The fastest fragment is the shortest, so the new strand reads 5′-GATCCA-3′ from the primer outward, the reverse of the listed order. That strand is complementary to the template, and so is the mRNA, so the mRNA has the same sequence with U for T. The answer 5′-UGGAUC-3′ is the template itself written as RNA, the result of taking one complement too many, and 5′-ACCUAG-3′ reads the gel in the wrong direction.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "One strand of a 312 bp DNA segment reads 5′-ATGCCA...(300 bases)...GGTTAC-3′. A student runs 20 PCR cycles on 100 copies of the isolated duplex segment, using the six-base primers (short for simplicity) 5′-ATGCCA-3′ and 5′-GGTTAC-3′. Assuming every primer that can be extended is extended in every cycle, about how many newly made strands spanning the whole segment are present at the end?",
    "options": [
      "About 2,000, all copies of one strand",
      "About 4,000, half copies of each strand",
      "About 10⁸, half copies of each strand",
      "None, since neither primer can anneal"
    ],
    "correctAnswer": 0,
    "explanation": "Both primers are identical to the written strand, so both pair only with the complementary strand. The first pairs at that strand's 3′ end and is extended across the segment; the second pairs at its 5′ end with no template ahead of it. The new strands are copies of the written strand and bind neither primer, so only the 100 original complementary strands serve as templates: 100 per cycle for 20 cycles. The 10⁸ answer assumes any two end sequences give exponential growth; the second primer needed to be 5′-GTAACC-3′.",
    "difficulty": "hard"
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
    "question": "A gene has three exons of 300, 100 and 200 bp. The start codon begins exon 1 and the normal stop codon ends exon 3. Primers at the start of exon 1 and the end of exon 3 give a 600 bp product from liver cDNA and a 500 bp product from brain cDNA. Antibody N binds a sequence encoded in exon 1; antibody C binds a sequence encoded at the end of exon 3. Both detect the liver protein. Which Western blot result is most likely for brain?",
    "options": [
      "Antibody C only, at a smaller size",
      "Antibody N only, at a smaller size",
      "Both antibodies, at a smaller size",
      "Both antibodies, at the same size"
    ],
    "correctAnswer": 1,
    "explanation": "Brain mRNA lacks the 100 bp exon 2, and 100 is not a multiple of 3, so exon 3 is read in the wrong frame. The exon 1 sequence is still made, but the exon 3 sequence is replaced by unrelated residues and a stop codon is soon reached, giving a shorter protein that only antibody N detects. The trap is assuming that a skipped exon simply removes its own residues, which is true only when its length is divisible by 3.",
    "difficulty": "hard"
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
    "question": "In a mutant bacterial strain, valine is found in place of isoleucine at about 5% of isoleucine positions across the proteome, equally for all three isoleucine codons. No other substitutions occur, and DNA and mRNA sequences are normal. Ribosomes purified from the mutant translate accurately when supplied with charged tRNAs from wild-type cells. Which change would be expected to lower the error rate in the mutant?",
    "options": [
      "Raising the isoleucine concentration in the growth medium",
      "Raising the valine concentration in the growth medium",
      "Introducing ribosomes that check codon pairing more strictly",
      "Introducing extra copies of the valyl-tRNA synthetase gene"
    ],
    "correctAnswer": 0,
    "explanation": "The errors are specific to isoleucine sites, independent of codon, and absent when wild-type charged tRNAs are used, so valine is being attached to isoleucine tRNA by an isoleucyl-tRNA synthetase that fails to edit. More isoleucine outcompetes valine at that enzyme's active site. A stricter ribosome cannot help, because the codon and anticodon pair correctly; the mistake is in the amino acid the tRNA carries.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "Upstream DNA from a gene was fused to a reporter and tested in two cell types (activity in arbitrary units; +1 is the transcription start).\n\n| Construct | Liver | Kidney |\n|---|---|---|\n| Full, −1000 to +1 | 100 | 5 |\n| Lacking −1000 to −800 | 10 | 5 |\n| Lacking −500 to −300 | 100 | 60 |\n\nEither kidney lacks the factor that acts through −1000 to −800, or kidney has it but its effect is blocked through −500 to −300. Which experiment distinguishes these possibilities?",
    "options": [
      "A construct lacking both regions, tested in liver",
      "A construct lacking −800 to −500, tested in kidney",
      "A construct lacking both regions, tested in kidney",
      "The full construct, tested in a third cell type"
    ],
    "correctAnswer": 2,
    "explanation": "Deleting −1000 to −800 has no effect in kidney only while the kidney repressor site at −500 to −300 is present, so that result cannot show whether the activator is there. Removing the repressor site first and then asking whether the far region still matters does: if activity drops from 60 when both are missing, kidney has the activator. The same double deletion in liver is tempting but tests nothing about kidney.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-molecular-biology-mcat",
    "question": "A 10 kb circular plasmid gives one 10 kb band with EcoRI, bands of 6 kb and 4 kb with BamHI, and bands of 5 kb, 4 kb and 1 kb with both enzymes. A 2 kb DNA fragment with EcoRI ends, containing one BamHI site 0.5 kb from one end, is ligated into the EcoRI site. Which set of BamHI fragments could be produced by one of the resulting recombinant plasmids?",
    "options": [
      "6 kb, 4 kb and 2 kb",
      "6.5 kb, 4 kb and 1.5 kb",
      "7 kb, 4 kb and 1 kb",
      "8 kb and 4 kb"
    ],
    "correctAnswer": 1,
    "explanation": "The double digest places the EcoRI site inside the 6 kb BamHI fragment, 1 kb from one end and 5 kb from the other. The insert enlarges that fragment to 8 kb and its own BamHI site splits it: 1 + 0.5 and 1.5 + 5 in one orientation (1.5 and 6.5 kb), or 1 + 1.5 and 0.5 + 5 in the other (2.5 and 5.5 kb). The set with 6 kb and 2 kb treats the insert as if BamHI released it whole, and 8 kb with 4 kb ignores the new BamHI site.",
    "difficulty": "hard"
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
    "question": "Phage are added to bacteria at 1 phage per 10 cells, and all adsorb at time zero. For this phage the first intracellular progeny are completed at 12 minutes and cells lyse at 25 minutes. At 10 minutes and again at 20 minutes, one sample is plated directly on a lawn of sensitive bacteria, and another is first treated with chloroform, which breaks open cells without harming phage. Relative to the number of input phage (1×), which plaque counts are expected at 10 and then 20 minutes?",
    "options": [
      "Direct: near 0 then 1×. Chloroform: near 0 then far above 1×",
      "Direct: 1× then far above 1×. Chloroform: near 0 then far above 1×",
      "Direct: 1× then 1×. Chloroform: 1× then 1×",
      "Direct: 1× then 1×. Chloroform: near 0 then far above 1×"
    ],
    "correctAnswer": 3,
    "explanation": "Until lysis at 25 minutes, each infected cell plated intact later bursts on the lawn and gives exactly one plaque, so direct counts equal the input at both times. Opening the cells at 10 minutes finds no finished particles, since the parental phage has been taken apart, while at 20 minutes it releases many completed progeny per cell. The trap is reading \"no infectious phage inside\" at 10 minutes as \"no plaques\", forgetting that the intact infected cell is itself a plaque-forming unit.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Purified genomic RNA from three viruses is tested. RNA from virus A, introduced alone into host cells, yields progeny virus. RNA from virus B is translated by ribosomes in a cell-free system but yields no progeny when introduced alone, and infection by intact B virions is blocked by a drug that terminates growing DNA chains. RNA from virus C is not translated and yields no progeny alone. Disrupted virions of each type are incubated with their own RNA and labeled nucleotides. Which virions incorporate label into nucleic acid?",
    "options": [
      "B virions using dNTPs and C virions using NTPs; A virions do not",
      "A virions using NTPs and B virions using dNTPs; C virions do not",
      "B virions using NTPs and C virions using dNTPs; A virions do not",
      "A virions using NTPs and C virions using dNTPs; B virions do not"
    ],
    "correctAnswer": 0,
    "explanation": "A is a positive-sense RNA virus: its genome is an mRNA, so its polymerase is made after entry and need not be packaged. B is a retrovirus that must copy RNA into DNA before any gene expression, so the particle carries reverse transcriptase, which uses dNTPs. C is negative-sense, cannot be translated, and so must carry its own RNA-dependent RNA polymerase, which uses NTPs. The trap is giving A a packaged polymerase because it encodes one.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "The circular E. coli chromosome takes 100 minutes to transfer completely. Hfr strain 1 transfers thr at 8 minutes, lac at 17, gal at 25 and his at 60 minutes. Hfr strain 2, with the F factor integrated at a different site and in the opposite orientation, transfers gal at 5 minutes and lac at 13 minutes. Assuming a constant transfer rate and uninterrupted mating, when does strain 2 transfer his?",
    "options": [
      "30 minutes",
      "40 minutes",
      "70 minutes",
      "65 minutes"
    ],
    "correctAnswer": 2,
    "explanation": "On strain 1's map, strain 2 starts 5 minutes beyond gal, at position 30, and moves toward lower numbers: gal at 5, lac at 13, thr at 22, position 0 at 30 minutes. It then continues around the circle from 100 down to his at 60, another 40 minutes, for 70 in all. The 30-minute answer measures from position 30 to his in the wrong direction, and 40 adds the gal to his distance to gal's entry time, again the wrong way around.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-biology-microbiology-mcat",
    "question": "Twenty small cultures of phage-sensitive bacteria, each started from a few cells and grown to the same final density, are spread on phage-coated agar. Resistant colony counts range from 0 to over 300; one culture gives 320 and another gives 5. Twenty equal samples from a single large culture of the same strain give 12 to 20 each. What most likely distinguishes the culture with 320 colonies from the one with 5?",
    "options": [
      "Its resistance mutation arose about sixty-four generations earlier",
      "Its resistance mutation arose about six generations earlier",
      "Its cells mutate to resistance at about sixty-four times the rate",
      "Its cells were induced by phage about sixty-four times as often"
    ],
    "correctAnswer": 1,
    "explanation": "The wide scatter among separate cultures, against the even counts from one culture, shows that resistance comes from random mutations during growth before the phage is met. A mutant clone doubles each generation, and 320 is 64 times 5, which is $2^6$, so the mutation arose about six generations earlier. The same strain has one mutation rate, and induction by phage would give every culture a similar count; confusing a 64-fold ratio with 64 generations is the arithmetic trap.",
    "difficulty": "hard"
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
    "question": "In a dog breed, allele B (black pigment) is dominant to b (brown), and at an unlinked gene, ee dogs are yellow regardless of their B genotype. A yellow dog is mated repeatedly to a brown dog, and the litters include black, brown and yellow puppies. A black puppy from these litters is later mated to a yellow littermate chosen at random. What is the probability that their first puppy is brown?",
    "options": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{3}{8}$"
    ],
    "correctAnswer": 2,
    "explanation": "The litters show the parents are Bb ee and bb Ee, so the black puppy is Bb Ee and a yellow littermate is ee with B genotype Bb or bb, each with probability $\\dfrac{1}{2}$. A brown puppy must be bb and carry E: the chance of bb is the average of $\\dfrac{1}{4}$ and $\\dfrac{1}{2}$, or $\\dfrac{3}{8}$, and the chance of E from Ee × ee is $\\dfrac{1}{2}$, giving $\\dfrac{3}{16}$. Assuming the yellow littermate must be Bb gives $\\dfrac{1}{8}$, and forgetting the E gene gives $\\dfrac{3}{8}$.",
    "difficulty": "hard"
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
    "question": "A rare autosomal recessive disorder affects a man's sister; he and both of his parents are healthy. He plans a child with his healthy first cousin, the daughter of his father's sister. No one else in the family is affected. Assume that only one of the father's parents carried the allele and that the cousin's father is not a carrier. What is the probability that the couple's first child is affected?",
    "options": [
      "$\\dfrac{1}{32}$",
      "$\\dfrac{1}{24}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{48}$"
    ],
    "correctAnswer": 1,
    "explanation": "The man is healthy with two carrier parents, so he is a carrier with probability $\\dfrac{2}{3}$. His father's allele came from one grandparent, so the father's sister carries it with probability $\\dfrac{1}{2}$ and her daughter with probability $\\dfrac{1}{4}$. The risk is $\\dfrac{2}{3} \\times \\dfrac{1}{4} \\times \\dfrac{1}{4} = \\dfrac{1}{24}$. Using $\\dfrac{1}{2}$ for the man, which ignores that he is known to be unaffected, gives $\\dfrac{1}{32}$.",
    "difficulty": "hard"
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
    "question": "A woman with blood type A, Rh negative, has two children with the same man: one is type O, Rh positive, and the other is type AB, Rh negative. Rh positive is dominant to Rh negative. Considering only the ABO and Rh antigens, what is the probability that the couple's next child could safely receive a transfusion of the mother's red blood cells?",
    "options": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "correctAnswer": 3,
    "explanation": "The type O child shows both parents carry $i$, and the type AB child shows the father carries $I^{B}$, so the cross is $I^{A}i \\times I^{B}i$ and the next child is A, B, AB or O with probability $\\dfrac{1}{4}$ each. The mother's cells carry the A antigen and no Rh antigen, so they are safe for any recipient without anti-A antibodies: types A and AB, whatever the Rh type. Requiring the child to be Rh negative as well gives $\\dfrac{1}{4}$, but Rh-negative cells can go to Rh-positive recipients.",
    "difficulty": "hard"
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
    "question": "A man and a woman are both deaf, each with a fully penetrant autosomal recessive form of deafness. All ten of their children have normal hearing. One of these children has a child with a partner of identical genotype, and this grandchild is deaf. Assuming independent assortment, what is the probability that the grandchild is homozygous recessive at more than one deafness gene?",
    "options": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Hearing children from two deaf parents show that the parents are homozygous for mutations in different genes, so each child is a double heterozygote. From two double heterozygotes, $\\dfrac{7}{16}$ of offspring are deaf and $\\dfrac{1}{16}$ are homozygous recessive at both genes, so among deaf grandchildren the fraction is $\\dfrac{1}{7}$. Answering $\\dfrac{1}{16}$ ignores the given fact that the grandchild is deaf.",
    "difficulty": "hard"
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
    "question": "The start of a phage mRNA reads 5′-AUG CCU AAC UGG AUC CAG-3′, shown in codons and continuing in frame for 300 more codons. A mutant gene has one extra G inserted immediately after the AUG, and it makes no functional protein. Researchers seek a second mutation in the same gene that restores function while the insertion remains. Which second mutation is most likely to succeed?",
    "options": [
      "Deletion of one base from the original second codon",
      "Deletion of one base from the original fifth codon",
      "Insertion of two bases into the original fifth codon",
      "Insertion of one base into the original second codon"
    ],
    "correctAnswer": 0,
    "explanation": "With the extra G the message reads AUG GCC UAA, so the shifted frame meets a stop codon at the third codon. A compensating change restores function only if it lies between the insertion and that stop, as a deletion in the original second codon does (giving AUG GCU AAC or AUG GCC AAC, then the normal frame). A deletion or two-base insertion in the fifth codon would restore the frame on paper, but the ribosome has already terminated upstream.",
    "difficulty": "hard"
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
    "question": "In E. coli, mismatch repair replaces the mismatched base on whichever strand lacks methyl groups at nearby GATC sites; a duplex methylated on both strands is not repaired. A plasmid duplex is built with a single mismatch, so that strand 1 carries sequence variant V1 and strand 2 carries variant V2. Both strands are fully methylated in vitro, and single plasmids are introduced into wild-type cells. What will the colonies grown from these cells contain?",
    "options": [
      "Half the colonies have only V1 and half only V2",
      "Each colony has both V1 and V2 plasmids",
      "Every colony has V1 plasmids and no V2 plasmids",
      "No colonies, as the mismatch blocks replication"
    ],
    "correctAnswer": 1,
    "explanation": "With both strands methylated the repair system has no strand to correct, so the mismatch survives until replication. Each strand is then copied faithfully, giving one V1 duplex and one V2 duplex in the same cell, and the colony inherits both. Half pure V1 and half pure V2 colonies is what random repair before replication would give, which requires an unmethylated duplex.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A healthy woman has 45 chromosomes, including one formed by fusion of the long arms of chromosomes 14 and 21, plus one free 14 and one free 21. Suppose each egg receives either one or two of these three chromosomes, with all six combinations equally likely, and that zygotes with any monosomy or with trisomy 14 do not survive. Her partner has a normal karyotype. Among her live-born children, what is expected?",
    "options": [
      "One third have 46 chromosomes; none of these have Down syndrome",
      "Two thirds have 46 chromosomes; none of these have Down syndrome",
      "One third have 46 chromosomes; all of these have Down syndrome",
      "Two thirds have 46 chromosomes; half of these have Down syndrome"
    ],
    "correctAnswer": 3,
    "explanation": "Three egg types survive: the fusion chromosome alone (a balanced child with 45), free 14 plus free 21 (a normal child with 46), and the fusion chromosome plus free 21 (46 chromosomes but three copies of 21 long arm, Down syndrome). So two of the three surviving classes have 46, and half of those are affected. The trap is equating 46 chromosomes with a normal karyotype; here the healthy carrier is the one with 45.",
    "difficulty": "hard"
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
    "question": "An enzyme is active only as a tetramer of four identical subunits. Allele M produces a missense subunit, made in normal amounts, that assembles at random with normal subunits and inactivates any tetramer containing it. Allele N is a null allele that produces no subunit at all. What is the enzyme activity of an M heterozygote as a fraction of the activity of an N heterozygote?",
    "options": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$"
    ],
    "correctAnswer": 2,
    "explanation": "In the M heterozygote half of the subunits are normal, so a tetramer is entirely normal with probability $\\left(\\dfrac{1}{2}\\right)^4 = \\dfrac{1}{16}$ of the usual number of tetramers. The N heterozygote makes half the usual number of subunits, all normal, so it has $\\dfrac{1}{2}$ of normal activity. The ratio is $\\dfrac{1}{16} \\div \\dfrac{1}{2} = \\dfrac{1}{8}$. Stopping at $\\dfrac{1}{16}$ compares with a normal homozygote, not with the null heterozygote.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-molecular-mcat",
    "question": "A woman is heterozygous for two forms of the X-linked enzyme G6PD, A and B. Samples of her normal uterine tissue contain both forms, but each of her ten independent uterine tumors contains only one: six have only A and four have only B. The researchers conclude that each tumor grew from a single cell. Which additional finding is most needed to rule out an origin from many neighboring cells?",
    "options": [
      "Tumor cells show a higher total G6PD activity than normal cells",
      "Normal tissue samples far smaller than a tumor contain both forms",
      "Her blood cells, like her uterine tissue, contain both enzyme forms",
      "Tumors in a woman homozygous for the A form contain only form A"
    ],
    "correctAnswer": 1,
    "explanation": "X inactivation is inherited by a cell's descendants, so normal tissue could consist of large patches that all express the same form. A tumor arising from many neighboring cells inside one patch would then also show a single form. Showing that even very small pieces of normal tissue contain both forms rules that out. The other findings do not address how finely the A and B cells are intermixed.",
    "difficulty": "hard"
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
    "question": "An X-linked recessive form of color blindness affects 10% of the men in a large, randomly mating population. A woman with normal color vision whose father was color-blind has a child with a man chosen at random from this population. What is the probability that the child is color-blind?",
    "options": [
      "$\\dfrac{11}{40}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{40}$"
    ],
    "correctAnswer": 0,
    "explanation": "The woman received her father's only X, so she is a carrier. A son (probability $\\dfrac{1}{2}$) is color-blind with probability $\\dfrac{1}{2}$, contributing $\\dfrac{1}{4}$. A daughter is color-blind only if the father is color-blind (0.1) and she also receives the mother's mutant X, contributing $\\dfrac{1}{2} \\times \\dfrac{1}{10} \\times \\dfrac{1}{2} = \\dfrac{1}{40}$. The total is $\\dfrac{11}{40}$; stopping at $\\dfrac{1}{4}$ leaves out affected daughters.",
    "difficulty": "hard"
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
    "question": "In a large, randomly mating population, a recessive allele that is lethal before reproductive age has a frequency of 0.20 among newborns. Heterozygotes have normal fitness, and new mutation is negligible. After how many generations will the allele's frequency among newborns first fall to 0.10?",
    "options": [
      "2 generations",
      "5 generations",
      "3 generations",
      "8 generations"
    ],
    "correctAnswer": 1,
    "explanation": "Removing the homozygotes leaves the allele only in carriers, and the new frequency is $\\dfrac{q}{1+q}$: from $\\dfrac{1}{5}$ to $\\dfrac{1}{6}$, then $\\dfrac{1}{7}$, $\\dfrac{1}{8}$, $\\dfrac{1}{9}$ and $\\dfrac{1}{10}$, which takes 5 generations. Selection slows as the allele becomes rare, because fewer copies are in homozygotes. Extending the first drop of about 0.033 in a straight line gives 3 generations, the tempting wrong answer.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "One hundred laboratory lines of fruit flies are each founded with 4 males heterozygous for a neutral autosomal allele A and 12 females that lack it. Each line is continued with 16 randomly chosen breeding adults per generation for 500 generations, with no migration between lines and no new mutation. Which outcome is most likely at the end?",
    "options": [
      "About 25 lines fixed for A; the rest have lost A",
      "About 50 lines fixed for A; the rest have lost A",
      "No lines fixed; A stays near its starting frequency",
      "About 12 lines fixed for A; the rest have lost A"
    ],
    "correctAnswer": 3,
    "explanation": "Each line starts with 4 copies of A among 32 alleles, a frequency of $\\dfrac{1}{8}$. In populations this small, drift fixes or loses a neutral allele well within 500 generations, and the chance of fixation equals the starting frequency, so about 12 or 13 of 100 lines fix A. The answer 25 counts carrier flies (4 of 16) in place of allele copies, and 50 assumes a neutral allele has an even chance whatever its frequency.",
    "difficulty": "hard"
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
    "question": "In a population in Hardy-Weinberg equilibrium, the ABO allele frequencies are 0.3 for $I^{A}$, 0.1 for $I^{B}$ and 0.6 for $i$. A randomly chosen person with type A blood and a partner with type O blood have a first child with type A blood. What is the probability that their second child has type O blood?",
    "options": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$"
    ],
    "correctAnswer": 1,
    "explanation": "Among type A people, $I^{A}I^{A}$ is 0.09 and $I^{A}i$ is 0.36, so the heterozygote starts at $\\dfrac{4}{5}$. A type A child is certain from the homozygote and has probability $\\dfrac{1}{2}$ from the heterozygote, so the weights become 0.2 and 0.4 and the heterozygote probability falls to $\\dfrac{2}{3}$. The second child is type O with probability $\\dfrac{2}{3} \\times \\dfrac{1}{2} = \\dfrac{1}{3}$. The answer $\\dfrac{2}{5}$ ignores what the first child reveals.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-genetics-evolution-mcat",
    "question": "Two forms of a chromosome, A and a, occur in an insect; relative fitnesses are 1.0 for AA, 0.6 for Aa and 1.0 for aa. A population of 3,000 in which A has frequency 0.7 merges permanently with a population of 1,000 in which A has frequency 0.3, and mating is random afterward. Ignoring mutation and drift, what is expected after many generations?",
    "options": [
      "a is fixed, since selection favors whichever form is rarer",
      "Both persist at 0.5, since the two homozygotes are equally fit",
      "Both persist at 0.6 and 0.4, since homozygote fitnesses match",
      "A is fixed, since selection favors whichever form is commoner"
    ],
    "correctAnswer": 3,
    "explanation": "The merged frequency of A is (2,100 + 300) / 4,000 = 0.6. When heterozygotes are the least fit, the rarer form is found in heterozygotes more often and so has the lower average fitness (here 0.76 for a against 0.84 for A), and it declines until it is lost. A frequency of 0.5 is an equilibrium but an unstable one, which is the trap in the answer that both persist.",
    "difficulty": "hard"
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
    "question": "A toxin strips the myelin from a short stretch of a motor axon. The exposed membrane has many voltage-gated K⁺ channels but very few Na⁺ channels, and action potentials die out inside the stretch. A drug that partly blocks voltage-gated K⁺ channels is applied to the whole axon. Spikes still repolarize, but more slowly. What is the most likely effect on conduction through the damaged stretch and on the highest firing rate the healthy axon can sustain?",
    "options": [
      "Conduction is restored; highest firing rate rises",
      "Conduction is restored; highest firing rate falls",
      "Conduction still fails; highest firing rate falls",
      "Conduction still fails; highest firing rate rises"
    ],
    "correctAnswer": 1,
    "explanation": "With fewer open K⁺ channels, less of the depolarizing current leaks out of the bare stretch, and the broader spike at the last healthy node supplies more charge, so the signal can reach the next node at threshold. The same broadening lengthens the refractory period, which lowers the maximum firing rate. The trap is to treat K⁺ channel block as purely harmful to conduction, or to assume that anything that helps conduction also speeds firing.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-nervous-mcat",
    "question": "An immature neuron has an intracellular Cl⁻ concentration of $30\\ \\text{mM}$, and a mature neuron has $5\\ \\text{mM}$. Extracellular Cl⁻ is $150\\ \\text{mM}$ for both, both rest at $-65\\ \\text{mV}$, and a tenfold concentration ratio corresponds to about $60\\ \\text{mV}$. GABA opens a Cl⁻ channel on each cell. In which direction does Cl⁻ move in each cell, and how does the membrane potential change?",
    "options": [
      "Immature: enters, hyperpolarizes; mature: enters, hyperpolarizes",
      "Immature: enters, hyperpolarizes; mature: exits, depolarizes",
      "Immature: exits, depolarizes; mature: exits, depolarizes",
      "Immature: exits, depolarizes; mature: enters, hyperpolarizes"
    ],
    "correctAnswer": 3,
    "explanation": "For an anion the equilibrium potential is negative when the outside concentration is higher: about $-60\\log 5 \\approx -42\\ \\text{mV}$ for the immature cell and $-60\\log 30 \\approx -89\\ \\text{mV}$ for the mature cell. The membrane moves toward that value, so at $-65\\ \\text{mV}$ the immature cell loses Cl⁻ and depolarizes while the mature cell gains Cl⁻ and hyperpolarizes. The trap is to follow the concentration gradient alone and conclude that Cl⁻ enters both cells.",
    "difficulty": "hard"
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
    "question": "A stimulating electrode at an axon's terminals evokes a spike that is recorded at the cell body 2 ms later. The neuron also fires spontaneously from the cell body, and its absolute refractory period is 1 ms. When the terminal stimulus is given 1 ms after a spontaneous spike leaves the cell body, no evoked spike reaches the cell body. Given 5 ms after a spontaneous spike, it arrives normally. What best explains the missing spike?",
    "options": [
      "The two spikes met in mid-axon, each halted by refractory membrane",
      "The terminals were still refractory when the stimulus was delivered",
      "The cell body was still refractory when the evoked spike arrived",
      "Axons conduct poorly from the terminals back toward the cell body"
    ],
    "correctAnswer": 0,
    "explanation": "At 1 ms the spontaneous spike is only halfway down the axon, so the terminals have not yet fired and are not refractory. The evoked spike would reach the cell body 3 ms after the spontaneous one, well past the 1 ms refractory period there. The only remaining explanation is a collision: each spike runs into membrane the other has just left refractory. The 5 ms control shows backward conduction itself is normal.",
    "difficulty": "hard"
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
    "question": "A drug that enters red blood cells and fully inhibits carbonic anhydrase is given to a resting subject. Metabolic rate is unchanged, so at steady state the same amount of CO₂ per minute is still carried from the tissues to the lungs. In blood passing through systemic capillaries, how do Cl⁻ entry into red cells and the amount of CO₂ carried bound to hemoglobin compare with the untreated state?",
    "options": [
      "Cl⁻ entry falls; hemoglobin-bound CO₂ rises",
      "Cl⁻ entry falls; hemoglobin-bound CO₂ falls",
      "Cl⁻ entry rises; hemoglobin-bound CO₂ rises",
      "Cl⁻ entry rises; hemoglobin-bound CO₂ falls"
    ],
    "correctAnswer": 0,
    "explanation": "Without the enzyme, little HCO₃⁻ forms inside red cells during capillary transit, so less HCO₃⁻ leaves in exchange for Cl⁻. The same CO₂ load must then travel by the other two routes, so tissue and venous PCO₂ rise, and both dissolved CO₂ and CO₂ bound to hemoglobin increase. The trap is to assume every form of CO₂ transport falls together.",
    "difficulty": "hard"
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
    "question": "A disease destroys elastic fibers in the lungs without changing the chest wall or the respiratory muscles. Consider the end of a quiet breath out, when the muscles are relaxed and the airways are open. Compared with a healthy person, how do the lung volume at this point and the pressure in the pleural space differ?",
    "options": [
      "Larger volume; pressure further below atmospheric",
      "Larger volume; pressure closer to atmospheric",
      "Smaller volume; pressure closer to atmospheric",
      "Smaller volume; pressure further below atmospheric"
    ],
    "correctAnswer": 1,
    "explanation": "The resting volume is where the inward recoil of the lungs balances the outward recoil of the chest wall. Weaker lung recoil lets the chest wall spring further out, so the balance is reached at a larger volume. Pleural pressure is below atmospheric by an amount equal to the lung recoil, which is now smaller, so it lies closer to atmospheric. The trap is to link a bigger chest with stronger suction in the pleural space.",
    "difficulty": "hard"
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
    "question": "Two patients have high blood pressure, low plasma K⁺ and high plasma aldosterone. Patient 1 has high plasma renin, and patient 2 has very low plasma renin. Each is given a drug that blocks the conversion of angiotensin I to angiotensin II. In which patient does aldosterone fall substantially, and what happens to that patient's plasma renin?",
    "options": [
      "Patient 1; renin rises even higher",
      "Patient 1; renin falls toward normal",
      "Patient 2; renin rises toward normal",
      "Patient 2; renin stays very low"
    ],
    "correctAnswer": 0,
    "explanation": "In patient 1 the aldosterone is driven by renin and angiotensin II, so blocking the conversion lowers aldosterone. Blood pressure and angiotensin II then fall, which removes the restraint on the kidney and pushes renin even higher. In patient 2 the adrenal cortex secretes aldosterone on its own, with renin suppressed by the high pressure, so the drug changes little. The trap is to expect renin to fall when the pathway is blocked downstream of it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-endocrine-mcat",
    "question": "Permeabilized liver cells are loaded with a GTP analog that G proteins bind normally but cannot hydrolyze. After a 10-second pulse of glucagon that is then washed away completely, glycogen phosphorylase activity stays high for many minutes. Which agent, added after the washout, would most quickly return phosphorylase activity toward baseline?",
    "options": [
      "A competitive blocker of the glucagon receptor",
      "An inhibitor of cAMP phosphodiesterase",
      "A direct inhibitor of protein kinase A",
      "An inhibitor of protein phosphatase 1"
    ],
    "correctAnswer": 2,
    "explanation": "The G protein α subunit cannot hydrolyze the analog, so it keeps adenylate cyclase active and cAMP high even with the receptor empty. Only a block downstream of the stuck G protein, such as inhibiting protein kinase A, lets phosphatases switch phosphorylase off. A receptor blocker acts upstream of the fault, and inhibiting phosphodiesterase or the phosphatase would keep activity high.",
    "difficulty": "hard"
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
    "question": "A drug that blocks NaCl transport out of the thick ascending limb of the loop of Henle is given to two subjects. One is dehydrated, with high plasma ADH. The other has just drunk a large volume of water, and ADH is nearly absent. Plasma osmolarity is about 300 mOsm/L. Ignoring minor effects of later tubule segments, which urine osmolarities are expected?",
    "options": [
      "Dehydrated: near 300; water-loaded: near 50",
      "Dehydrated: near 300; water-loaded: near 300",
      "Dehydrated: near 1200; water-loaded: near 50",
      "Dehydrated: near 1200; water-loaded: near 300"
    ],
    "correctAnswer": 1,
    "explanation": "Salt transport out of the water-impermeable ascending limb does two jobs: it builds the medullary gradient needed to concentrate urine, and it dilutes the tubular fluid below plasma. With it blocked, the dehydrated subject has no gradient to draw water out, and the water-loaded subject has no dilute fluid to excrete, so both make urine near plasma osmolarity. The trap is to recall only the concentrating role and expect very dilute urine without ADH.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A freely filtered drug has a plasma concentration of $0.1\\ \\text{mg/mL}$. Urine flows at $2\\ \\text{mL/min}$ and contains the drug at $10\\ \\text{mg/mL}$, and the glomerular filtration rate is $125\\ \\text{mL/min}$. The drug is not reabsorbed, and any carrier that handles it is already saturated. If the plasma concentration is doubled, what is the new excretion rate?",
    "options": [
      "$40\\ \\text{mg/min}$",
      "$27.5\\ \\text{mg/min}$",
      "$25\\ \\text{mg/min}$",
      "$32.5\\ \\text{mg/min}$"
    ],
    "correctAnswer": 3,
    "explanation": "Excretion is $2 \\times 10 = 20\\ \\text{mg/min}$ and filtration is $125 \\times 0.1 = 12.5\\ \\text{mg/min}$, so $7.5\\ \\text{mg/min}$ is secreted by a saturated carrier. Doubling the plasma level doubles filtration to $25\\ \\text{mg/min}$ but leaves secretion at $7.5\\ \\text{mg/min}$, for a total of $32.5\\ \\text{mg/min}$. The trap is to double the whole excretion rate to $40\\ \\text{mg/min}$, which ignores the transport maximum.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-digestive-renal-mcat",
    "question": "A child vomits stomach contents repeatedly for two days and takes in little fluid, so extracellular volume is clearly reduced. Blood is drawn before any treatment, after respiratory compensation has occurred. Compared with normal, which set of values is expected?",
    "options": [
      "High PCO₂, high aldosterone, low plasma K⁺",
      "Low PCO₂, high aldosterone, low plasma K⁺",
      "High PCO₂, low aldosterone, high plasma K⁺",
      "Low PCO₂, high aldosterone, high plasma K⁺"
    ],
    "correctAnswer": 0,
    "explanation": "Losing gastric acid raises plasma HCO₃⁻ and pH, and slower breathing retains CO₂ in compensation, so PCO₂ is high. Low volume activates renin and angiotensin, raising aldosterone, which reabsorbs Na⁺ while increasing K⁺ loss in urine, so plasma K⁺ falls. The trap is to assume compensation always means blowing off CO₂.",
    "difficulty": "hard"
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
    "question": "A virus makes one protein that traps MHC class I molecules in the endoplasmic reticulum and a second, decoy protein that sits on the cell surface and engages the inhibitory receptors of natural killer (NK) cells. A mutant virus lacks only the decoy gene. Compared with the original virus, how fast is the mutant cleared in normal mice and in mice that lack NK cells?",
    "options": [
      "Faster in normal mice; no faster in NK-deficient mice",
      "Faster in normal mice; faster in NK-deficient mice",
      "No faster in normal mice; faster in NK-deficient mice",
      "No faster in normal mice; no faster in NK-deficient mice"
    ],
    "correctAnswer": 0,
    "explanation": "Cells without surface MHC class I are hidden from cytotoxic T cells but are attacked by NK cells, which kill cells that fail to deliver an inhibitory signal. The decoy supplies that signal, so losing it exposes the mutant to NK cells in normal mice. In mice without NK cells the decoy has nothing to block, and both viruses stay hidden from cytotoxic T cells, so clearance is the same.",
    "difficulty": "hard"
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
    "question": "In a muscle, each thick filament is $1.6\\ \\mu\\text{m}$ long, with a central $0.2\\ \\mu\\text{m}$ zone that has no myosin heads. Each thin filament extends $1.0\\ \\mu\\text{m}$ from its Z line. Active force is proportional to the number of myosin heads that overlap thin filaments. A fiber is stretched to a sarcomere length of $2.9\\ \\mu\\text{m}$ and stimulated. About what fraction of its maximum active force does it produce?",
    "options": [
      "$50\\%$",
      "$44\\%$",
      "$76\\%$",
      "$25\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Force reaches zero when overlap ends, at $1.6 + 2(1.0) = 3.6\\ \\mu\\text{m}$, and is maximal once every head is covered, at $2(1.0) + 0.2 = 2.2\\ \\mu\\text{m}$. Force falls linearly between these lengths, so at $2.9\\ \\mu\\text{m}$ it is $\\dfrac{3.6 - 2.9}{3.6 - 2.2} = 50\\%$. Dividing the remaining overlap by the full thick filament length, $\\dfrac{0.7}{1.6}$, gives $44\\%$ and ignores the zone without heads.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-organ-systems-immune-musculoskeletal-mcat",
    "question": "A drug that completely blocks the Ca²⁺ pump of the sarcoplasmic reticulum is applied to a rested skeletal muscle fiber. The fiber is then stimulated once every ten seconds for several minutes, and Ca²⁺ slowly leaves the cytosol across the cell membrane between stimuli. Compared with normal twitches, how do the first twitch and the much later twitches differ?",
    "options": [
      "First lasts longer; later ones are stronger",
      "First is normal; later ones last longer",
      "First lasts longer; later ones are weaker",
      "First is weaker; later ones are weaker"
    ],
    "correctAnswer": 2,
    "explanation": "Release from the reticulum does not need the pump, so the first twitch develops normally, but Ca²⁺ stays in the cytosol and on troponin longer, so relaxation is slow. Because released Ca²⁺ is never returned to the store and instead leaves the cell, the reticulum empties and later twitches shrink. The trap is to assume a pump block stops release at once.",
    "difficulty": "hard"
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
    "question": "Patient X lacks muscle glycogen phosphorylase, and patient Y lacks muscle phosphofructokinase-1. In both, hard forearm exercise with blood flow blocked by a cuff produces early fatigue and almost no rise in lactate. Liver enzymes are normal in both. Which further test would be expected to give different results in the two patients?",
    "options": [
      "Whether a muscle biopsy shows abundant stored glycogen",
      "Whether glucose infused before exercise extends endurance",
      "Whether blood glucose rises after a glucagon injection",
      "Whether lactate rises when the cuff exercise is repeated"
    ],
    "correctAnswer": 1,
    "explanation": "Blood glucose enters glycolysis as glucose 6-phosphate, below the phosphorylase step but above phosphofructokinase-1. Extra glucose can therefore fuel patient X's muscle but not patient Y's. Both muscles keep their glycogen, both livers respond to glucagon, and neither muscle makes lactate under the cuff, so those tests do not separate them.",
    "difficulty": "hard"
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
    "explanation": "Injected testosterone suppresses GnRH, LH and FSH by negative feedback. Without LH the Leydig cells stop making testosterone, and sperm production depends on the very high local testosterone they normally supply, along with FSH acting on Sertoli cells. Blood levels from injections do not reproduce that local concentration, which is the step missed by the answer that keeps testosterone inside the testes high.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-organ-systems-reproductive-mcat",
    "question": "A drug blocks estrogen receptors only in the hypothalamus and anterior pituitary. A woman with regular 28-day cycles takes it on days 3 through 7 of one cycle. Months later she takes it on days 11 through 14 of another cycle, when her dominant follicle is mature and estradiol is at its peak. What is the most likely effect of each course while the drug is present?",
    "options": [
      "Early course: FSH rises; late course: LH surge fails",
      "Early course: FSH falls; late course: LH surge fails",
      "Early course: FSH rises; late course: LH surge comes early",
      "Early course: FSH falls; late course: LH surge comes early"
    ],
    "correctAnswer": 0,
    "explanation": "Early in the follicular phase, estrogen exerts negative feedback, so blocking its receptors releases the brake and FSH rises. Late in the follicular phase, sustained high estradiol exerts positive feedback that triggers the LH surge, so the same block prevents the surge. The trap is to apply one direction of feedback to both parts of the cycle.",
    "difficulty": "hard"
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
    "explanation": "Prolactin from the anterior pituitary drives milk synthesis, and that gland still works. Milk ejection requires oxytocin, released from the posterior pituitary in response to suckling, to contract the cells around the alveoli. With no oxytocin the milk is produced but stays in the breast. Blaming a halt in prolactin secretion assigns prolactin to the wrong lobe.",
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
    "question": "In an infant, the ductus arteriosus stays open. It joins the aorta beyond the branches that supply the head and arms. For years blood flows through it in one direction, and the extra load thickens the walls of the lung arteries until pulmonary artery pressure exceeds aortic pressure. Once this has happened, where is the O₂ saturation of arterial blood below normal?",
    "options": [
      "In the arms and head, but not in the legs",
      "In the legs, arms and head to the same degree",
      "In no region, since the lungs get extra flow",
      "In the legs, but not in the arms or head"
    ],
    "correctAnswer": 3,
    "explanation": "After birth, aortic pressure exceeds pulmonary pressure, so flow first runs from the aorta to the pulmonary artery and all systemic blood is oxygenated. When pulmonary pressure rises above aortic pressure, flow reverses and O₂-poor blood enters the aorta, but only beyond the branches to the head and arms. The trap is to keep the original flow direction after the pressures have reversed.",
    "difficulty": "hard"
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
    "question": "In a chick wing bud, a patch of posterior tissue secretes a protein, and digits form in the order 2, 3, 4 from anterior to posterior. Grafting a second patch to the anterior edge gives digits 4, 3, 2, 2, 3, 4. A bead with a low dose of the protein, placed anteriorly, adds only an extra digit 2. If the posterior patch is removed and a high-dose bead is placed at the anterior edge, which digits form, from anterior to posterior?",
    "options": [
      "2, 3, 4",
      "4, 3, 2, 2, 3, 4",
      "4, 3, 2",
      "2, 2, 2"
    ],
    "correctAnswer": 2,
    "explanation": "The results show that cells read the local concentration of the protein: high levels near the source give digit 4 and low levels far away give digit 2. With the only source now at the anterior edge, the gradient is reversed, so the pattern is 4, 3, 2 from anterior to posterior. The mirror pattern needs two sources, and the normal order needs a posterior source.",
    "difficulty": "hard"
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
