export const mcatBiotechnologyPart3Data = {
  topicSlug: 'mcat-molecular-biology-biotechnology-mcat',
  sections: [
    {
      id: 'biot3-intro',
      type: 'text' as const,
      content: `# Biotechnology for the MCAT

**Part 3 of 4 — Manipulating Genes in Cells & Organisms**

### Turning Genes Off (and Down)

| Method | Level | Mechanism | Reversible? |
|--------|-------|-----------|-------------|
| **Knockout** | DNA | Delete/disrupt the gene (homologous recombination in ES cells, or CRISPR) | No — permanent, complete |
| **Knockdown (RNAi)** | RNA | siRNA/shRNA guides RISC to cleave or repress complementary mRNA | Yes — partial, transient |
| **Dominant negative** | Protein | Express a mutant that poisons the wild-type protein's complex | While expressed |
| **Small-molecule inhibitor** | Protein | Block the protein's activity without altering the gene | Yes |

<!-- yield:low -->
- **CRISPR interference (CRISPRi)**: a catalytically dead Cas9, guided to the promoter, blocks transcription without altering the sequence — reversible, at the transcription level.
<!-- /yield -->

Interpretation rules: knockouts reveal what a gene is REQUIRED for (but beware developmental compensation and lethality); knockdown's residual expression can mask phenotypes; a knockout phenotype rescued by re-introducing the gene proves causality (the rescue is the control that eliminates off-target explanations).

### CRISPR-Cas9 — Programmable Cutting

- A **guide RNA** base-pairs with a chosen ~20 bp genomic sequence; **Cas9** makes a double-strand break there. Targeting is by RNA-DNA base pairing — reprogramming means changing a 20-nt RNA, not engineering a new protein.`
    },
    {
      id: 'biot3-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The target must sit next to a short PAM motif that Cas9 itself recognizes. Earlier editors (zinc-finger nucleases, TALENs) needed a newly engineered protein for every site, which is why CRISPR displaced them.
<!-- /yield -->

- The CELL's repair choice determines the outcome (DNA replication lesson crossover): **NHEJ** = error-prone indels → frameshift knockout; **HDR with a supplied template** = precise edits/insertions (efficient mainly in dividing cells).
- Origin: a bacterial adaptive immune system that stores snippets of past phage DNA as "mug shots" to recognize and cut repeat invaders — a natural defense repurposed as a lab tool, just like restriction enzymes.

### Transgenics, Knock-ins & Conditional Control

- **Transgenic** organism: foreign/extra DNA added (often random insertion; expression depends on the promoter you attach — a tissue-specific promoter confines expression to that tissue).
- **Knock-in**: precise replacement at the endogenous locus (keeps native regulation).
- **Cre-lox conditional knockout**: the target gene is flanked by loxP sites ("floxed"); **Cre recombinase** excises it — but ONLY in cells where Cre is expressed. Cre under a liver-specific promoter = gene deleted in liver alone. Solves embryonic lethality and isolates tissue-specific function; the exam loves asking WHY conditional systems are needed.
- **Reporter fusions**: GFP fused to a protein reports localization; a promoter driving GFP alone reports WHERE/WHEN the promoter is active — different constructs, different questions.

### Gene Therapy — Delivery Is the Hard Part

- Add a working gene copy (viral vectors: AAV — small capacity, low immunogenicity, largely non-integrating; retro/lentivirus — integrates into the genome = durable but **insertional mutagenesis risk**: a vector landing beside a proto-oncogene can switch it on).

<!-- yield:low -->
- Historical anchor: early retroviral SCID gene-therapy trials caused leukemias when the vector integrated beside the proto-oncogene LMO2.
<!-- /yield -->

- Ex vivo strategy: remove patient cells (e.g., hematopoietic stem cells), correct them in culture, verify, reinfuse — sickle cell and SCID successes; safer because correction is checked before return.
- Somatic editing affects the patient only; germline changes are heritable — the ethical bright line passages probe.`
    },
    {
      id: 'biot3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Gene Manipulation** 🎯`,
      exercise: {
        questions: [
          {
            question: `CRISPR-Cas9 is retargeted to a new genomic site by:`,
            options: [`Evolving a new Cas9 protein with different DNA-binding domains`, `Redesigning the ~20-nucleotide guide RNA sequence`, `Methylating the old target site to block Cas9 binding there`, `Swapping in the cutting domain of a different restriction enzyme`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Specificity lives in the guide RNA's Watson-Crick pairing with the target; Cas9 is a constant cutting chassis. Reprogramming is therefore an oligonucleotide-design problem — cheap and fast — where earlier protein-engineering tools required engineering a new PROTEIN for every site. This protein-vs-RNA recognition distinction is the conceptual heart of every CRISPR question; restriction enzymes, with fixed recognition sites, cannot be retargeted at all.`
          },
          {
            question: `After Cas9 creates a double-strand break in a gene, researchers who want a precise point-mutation knock-in must supply a homologous repair template and use dividing cells, because:`,
            options: [`Cas9 itself writes the new sequence into the break`, `NHEJ needs a donor template and works only in S/G2`, `Precise HDR needs a template and is active mainly in S/G2`, `Non-dividing cells cannot express Cas9 protein`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `Cas9 only cuts; the CELL repairs, and the repair pathway decides the product. NHEJ — templateless, active all cycle — glues ends with occasional indels (great for knockouts, useless for precision). HDR copies a provided donor template but essentially requires S/G2, when its machinery and (normally) a sister chromatid are available. This is the DNA-repair lesson operating as an engineering constraint: to control the edit, you must bias the pathway competition.`
          },
          {
            question: `Mice carrying a floxed gene X are crossed with mice that express Cre recombinase only in neurons. In offspring carrying both, gene X is deleted in:`,
            options: [`Neurons only, where Cre is expressed`, `Every cell, since loxP sites are everywhere`, `Every cell except neurons`, `Only cells that inherit two copies of Cre`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Cre-lox splits the deletion into two parts: the loxP sites flank the gene in every cell, but excision needs Cre recombinase, so the gene is removed only in cells that express Cre — here, neurons. That is the point of conditional systems: when a gene is essential early in development, restricting Cre by promoter (place) and by drug-inducible Cre (time) deletes it only where and when you choose, so the embryo survives. Floxing alone changes nothing, and a single Cre allele is enough to excise.`
          }
        ]
      }
    },
    {
      id: 'biot3-worked',
      type: 'text' as const,
      content: `### Worked Example — Designing the Right Perturbation

**Problem 1.** Gene Q is hypothesized to drive pathological cardiac hypertrophy in adult mice. Complication: Q-null embryos die at day 10 from failed heart tube formation.

- **(a)** Why can a conventional knockout not test Q's adult role?
- **(b)** What kind of knockout replaces it, and how is it built?
- **(c)** Would the line from (b) still delete Q in the embryonic heart, and how do you prevent that?

**(a) Early lethality.** The gene has an EARLIER essential function: constitutive deletion kills the embryo before adult hypertrophy can be studied — the lethality masks the phenotype of interest.

**(b) Conditional knockout.** Flox Q, and supply Cre under a cardiomyocyte-specific promoter, so Cre excises Q only in heart muscle.

**(c) Add a time switch.** Yes: a heart-specific promoter alone would still delete Q in the embryonic heart tube. Use a drug-inducible Cre (inactive until the drug is given), so deletion happens only when the adult mouse is dosed. Space and time are separate switches; the design needs both.`
    },
    {
      id: 'biot3-worked-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
The standard inducible version is **CreER**: Cre fused to a modified estrogen-receptor domain, held outside the nucleus until tamoxifen frees it.
<!-- /yield -->

**Problem 2.** The team also gives cultured cardiomyocytes siRNA against Q and sees only a 60% mRNA reduction, with no phenotype. A colleague concludes Q is not involved.

- **(a)** How much Q expression remains, and could it be enough?
- **(b)** Is the colleague's conclusion justified?
- **(c)** Which approaches would test whether Q is required?

**(a) Residual expression.** About 40% of the mRNA remains, and the protein it makes may exceed the functional threshold, especially for catalytic proteins, where a little enzyme suffices.

**(b) Not justified.** Knockdown is not knockout: absence of phenotype under PARTIAL loss cannot exclude the hypothesis.

**(c) Complete loss.** Only complete (conditional) deletion, or a dominant-negative, tests requirement cleanly.

**Problem 3.** Conditional deletion of Q in adult hearts prevents hypertrophy after pressure overload.

- **(a)** What single further experiment most strengthens the causal claim?
- **(b)** Which alternative explanations does that experiment exclude?

**(a) Rescue.** Re-express Q (knock-in or viral delivery) in the deleted hearts and show hypertrophy returns.

**(b) Artifacts excluded.** Rescue excludes off-target Cre effects, floxing artifacts, and strain background — the perturbation-rescue pair is the causal gold standard, exactly parallel to reintroducing a cloned gene into a knockout line.

**Problem 4.** The team now asks whether Q acts in cardiomyocytes themselves or in cardiac fibroblasts, using two conditional knockout lines.

- **(a)** What feature of the Cre system decides which cells lose Q?
- **(b)** Hypertrophy still develops when Q is deleted in cardiomyocytes but is prevented when Q is deleted in fibroblasts. Where does Q act?

**(a) Promoter choice.** Cre driven by a cardiomyocyte promoter deletes Q only there; a fibroblast-promoter Cre line deletes it only in fibroblasts.

**(b) In fibroblasts.** Q acts in fibroblasts, affecting the heart muscle cell-non-autonomously. Tissue-specific promoters convert a molecular tool into a cell-biology scalpel — and this promoter-defines-place logic is identical for GFP reporters and transgenes.`
    },
    {
      id: 'biot3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Problem 2** 🎯`,
      exercise: {
        questions: [
          {
            question: `In early gene-therapy trials using retroviral vectors, some treated SCID patients later developed leukemia. The mechanistic basis of this adverse outcome was:`,
            options: [`The therapeutic gene product was directly oncogenic`, `Patients rejected the vector immunologically`, `The corrected T cells could not proliferate`, `Insertional mutagenesis activating a proto-oncogene`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Integration is a double-edged sword: it makes correction permanent in dividing cells, but the insertion site is poorly controlled, and a strong viral promoter/enhancer landing beside a proto-oncogene can drive it — a somatic gain-of-function event, connecting to the cancer framework of the cell-cycle lesson. Non-integrating vectors like AAV trade durability for this safety; expect questions weighing that exact trade-off. The therapy worked — cells proliferated all too well.`
          },
          {
            question: `A mouse line expresses GFP under the control of gene X's promoter (promoter-GFP, no X coding sequence). Green fluorescence appears only in kidney tubules. This experiment demonstrates:`,
            options: [`That protein X localizes to the tubule cell membrane`, `That gene X's promoter is active in kidney tubules`, `That GFP is required for kidney development`, `That gene X has been knocked out in all other tissues`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Construct anatomy determines the claim: promoter-GFP borrows only X's regulatory switch, so fluorescence maps promoter ACTIVITY (which cells transcribe X). To ask where protein X GOES, you need a FUSION of GFP to X's coding sequence — a different construct whose fluorescence follows the protein (its subcellular address, its trafficking). Confusing the two constructs is the designed trap whenever GFP appears in a passage; neither reports function, and no endogenous gene was altered.`
          }
        ]
      }
    },
    {
      id: 'biot3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **Knockout vs. knockdown.** A knockout permanently removes the gene; RNAi knockdown is partial and reversible, so leftover protein can hide phenotypes.
- **CRISPR: RNA aims, cell repairs.** A ~20-nt guide RNA aims Cas9's cut; NHEJ indels knock genes out, HDR with a template makes precise edits.
- **Conditional Cre-lox.** A floxed gene plus tissue-specific, inducible Cre is deleted only where and when chosen, bypassing early lethality.
- **Gene therapy vectors.** Integrating vectors risk insertional mutagenesis, AAV less so; somatic edits stay with the patient, germline edits are inherited.

**Common traps**

- **No phenotype, no role.** A partial knockdown with no phenotype cannot exclude a gene; only complete loss tests requirement.
- **Cas9 writing the edit.** Cas9 only cuts; a precise edit needs HDR with a supplied template, active mainly in dividing cells.
- **Promoter-GFP as localization.** Promoter-GFP maps where the promoter fires; only a GFP fusion shows where the protein goes.
- **Knockout alone as proof.** A knockout phenotype proves causality only when re-expressing the gene rescues it.

<!-- yield:low -->
**Low-yield extras**

- CRISPR interference (dead Cas9 blocks transcription); the PAM motif beside every Cas9 target; zinc-finger nucleases and TALENs as the protein-engineered predecessors; tamoxifen-activated CreER; the LMO2 leukemias of the early retroviral SCID trials
<!-- /yield -->`
    }
  ]
};
