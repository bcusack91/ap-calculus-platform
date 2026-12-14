export const mcatDnaReplicationPart4Data = {
  topicSlug: 'mcat-molecular-biology-dna-replication-mcat',
  sections: [
    {
      id: 'dnar4-intro',
      type: 'text' as const,
      content: `# DNA Replication for the MCAT

**Part 4 of 4 — Replication in Context: Cell Cycle, Drugs & MCAT Integration**

### Once and Only Once — Licensing

- Replication is confined to **S phase**, and every origin must fire **at most once per cycle**; re-replication means amplified, unstable DNA.
- The trick is temporal separation: **licensing** (loading inactive helicases at origins) is allowed only in late M/G1 when CDK activity is LOW; **firing** (activating those helicases) requires the HIGH S-phase CDK activity that simultaneously forbids new licensing. The same signal that starts replication prevents relicensing — an elegant mutual-exclusion design the MCAT phrases as "why can't an origin fire twice?"
- Checkpoint coupling: stalled forks and damage activate checkpoint kinases that halt the cycle (DNA damage also acts through p53); S does not hand off to M until replication completes (G2/M checkpoint).`
    },
    {
      id: 'dnar4-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The sensor kinases are ATR (stalled forks, exposed single-stranded DNA) and ATM (double-strand breaks).
<!-- /yield -->

### Prokaryote vs Eukaryote Scorecard

| Feature | Prokaryote | Eukaryote |
|---------|-----------|-----------|
| Chromosome | Circular, one origin | Linear, many origins |
| Fork speed | Fast | Much slower (nucleosomes in the way) |
| Main polymerases | Pol III (synthesis), Pol I (primer removal) | Several specialized polymerases (one starts chains with primase, others extend each strand) |
| Ends | None — no telomere problem | Telomeres + telomerase |
| Timing | Continuous with growth | S phase only, licensed origins |
| Coupled processes | Replication, transcription, translation share one compartment | Replication in nucleus; chromatin must be disassembled/reassembled |

<!-- yield:low -->
- Table details: forks move roughly 1000 nt/s in bacteria vs about 50 nt/s in eukaryotes; the eukaryotic polymerases are Pol alpha-primase (starts chains), Pol delta (lagging) and Pol epsilon (leading).
<!-- /yield -->

### Drugs That Target Replication — Mechanism Classes

1. **Chain terminators (nucleoside analogs)**: look like nucleosides but lack a usable 3'-OH. **Acyclovir** (activated by viral thymidine kinase — selectivity!) and **AZT** (azide at the 3' position; inhibits HIV reverse transcriptase) get incorporated, then nothing can be added. Same chemistry as Sanger's dideoxynucleotides in biotechnology.
2. **Topoisomerase poisons**: fluoroquinolones (bacterial gyrase) and several anticancer drugs (human topoisomerases I and II). These trap cleavage complexes, converting a normal intermediate into double-strand breaks.
3. **Antimetabolites**: methotrexate (dihydrofolate reductase) and 5-fluorouracil (thymidylate synthase) starve the cell of dNTPs — replication stalls for lack of building blocks. Rapidly dividing tissues (marrow, gut, hair) take collateral damage: the classic chemotherapy side-effect triad.
4. **Crosslinkers/intercalators**: crosslinking drugs bond bases together into bulky lesions (an NER substrate); intercalators distort the helix and block fork passage.

<!-- yield:low -->
- Named examples: etoposide poisons human topo II and camptothecin analogs poison topo I; cisplatin crosslinks guanines.
<!-- /yield -->

**Selectivity logic** to carry into pharmacology passages: a good drug exploits a difference — a viral enzyme (thymidine kinase, reverse transcriptase), a bacterial-only target (gyrase), or merely a KINETIC difference (cancer cells divide more; antimetabolites hit them hardest).`
    },
    {
      id: 'dnar4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Replication Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `Origin licensing (helicase loading) occurs only when CDK activity is low, while origin firing requires high CDK activity that also blocks new licensing. This arrangement guarantees that:`,
            options: [`Replication can occur in any cell-cycle phase`, `Each origin fires no more than once in each cell cycle`, `Lagging strands are made before leading strands`, `Telomeres are always replicated first`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Because loading and firing demand mutually exclusive CDK states, an origin that has fired cannot be reloaded until the next G1 — the cycle must pass through mitosis and CDK reset first. That is the whole point: once-and-only-once replication. The design generalizes: whenever a process must happen exactly once per cycle, look for two steps requiring opposite states of the same global signal.`
          },
          {
            question: `AZT (zidovudine) is a thymidine analog bearing an azide group in place of the 3'-hydroxyl. After conversion to its triphosphate, it inhibits HIV replication because:`,
            options: [`It prevents the viral RNA genome from entering the nucleus`, `It methylates the proviral DNA, silencing its transcription`, `It is incorporated and terminates the growing DNA chain`, `It binds the ribosome and stops translation of viral proteins`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Chain termination again: every polymerase, reverse transcriptase included, elongates only from a free 3'-OH. AZT-triphosphate competes with dTTP, and once incorporated the azide dead-ends the strand. Selectivity is kinetic — HIV reverse transcriptase incorporates the analog far more readily than host polymerases do (though mitochondrial polymerase gamma inhibition explains AZT toxicity). Link this chemistry to acyclovir and to Sanger dideoxy sequencing: one mechanism, three exam contexts.`
          },
          {
            question: `Methotrexate inhibits dihydrofolate reductase, depleting the thymidylate (dTTP) supply. Bone marrow suppression and gut mucositis are predictable side effects because:`,
            options: [`Methotrexate also poisons gyrase in gut bacteria`, `dTTP is required for RNA synthesis in all cells equally`, `Marrow and gut cells uniquely lack dihydrofolate reductase`, `These tissues divide rapidly and so need the most dNTPs`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Antimetabolites have no molecular selectivity for tumors — their only filter is replication rate. Any tissue in constant S phase (marrow, intestinal epithelium, hair follicles) starves alongside the cancer, producing the classic triad of myelosuppression, mucositis, and alopecia. dTTP is a DNA-only nucleotide (RNA uses uracil), and DHFR is present in all human cells. Expect passages to test whether you see side effects as the mechanism applied to normal tissue.`
          }
        ]
      }
    },
    {
      id: 'dnar4-worked',
      type: 'text' as const,
      content: `### Worked Example — An Antiviral Passage, Fully Dissected

**Problem 1.** Acyclovir is a guanosine analog whose "sugar" is an open chain with no 3'-OH. It is inert until phosphorylated; only herpesvirus thymidine kinase (TK) efficiently adds the first phosphate, and host kinases then finish the triphosphate.

- **(a)** Why does acyclovir stop viral DNA synthesis?
- **(b)** Why does the drug act selectively in infected cells?
- **(c)** A passage shows acyclovir monophosphate accumulating but no triphosphate. Where is the block?

**(a) Chain termination.** The viral DNA polymerase incorporates the triphosphate opposite a template C, and the new 3' end has no hydroxyl to attack the next dNTP, so synthesis terminates absolutely. The principle is identical to a dideoxynucleotide in Sanger sequencing.

**(b) Two selectivity filters.** Uninfected cells lack viral TK, so the prodrug is never activated in them. The active triphosphate also inhibits, and is preferentially incorporated by, the VIRAL polymerase. Activation plus target preference gives a wide therapeutic index; antimetabolites' only filter is division rate.

**(c) The host kinase steps.** Monophosphate means viral TK did its job, so the block is at the HOST kinases. Always locate the failed step in the activation cascade before naming the mechanism; the MCAT loves handing you the intermediate that pinpoints it.

**Problem 2.** Acyclovir-resistant herpes isolates from immunocompromised patients frequently carry loss-of-function mutations in viral TK, the enzyme that performs the drug's FIRST phosphorylation.

- **(a)** Why do TK mutations cause resistance?
- **(b)** Which drugs should still work against these strains?

**(a) Failure to activate.** No viral TK, no first phosphorylation, no active drug: resistance by FAILURE TO ACTIVATE, not by target alteration.

**(b) Drugs that skip TK.** TK-negative strains remain sensitive to drugs that need no TK activation, such as ones that hit the viral polymerase directly. Resistance mechanisms are pathway-specific.

<!-- yield:low -->
The standard example is foscarnet, a pyrophosphate analog that blocks the viral DNA polymerase without any activation step.
<!-- /yield -->`
    },
    {
      id: 'dnar4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: An Antiviral Passage, Fully Dissected** 🎯`,
      exercise: {
        questions: [
          {
            question: `Etoposide traps human topoisomerase II after it has cut both DNA strands but before it reseals them. The lesion this creates, and the repair pathway a G2 cell would prefer for it, are:`,
            options: [`A double-strand break; homologous recombination`, `A mismatched base pair; post-replicative mismatch repair`, `A thymine dimer; nucleotide excision repair`, `An unsealed Okazaki fragment; DNA ligase alone`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Topo II's normal catalytic intermediate is a transient double-strand break held by the enzyme; the poison makes it permanent. In G2 a sister chromatid exists, so HR can repair the break faithfully — which is also why HR-deficient (BRCA-mutant) cells are hypersensitive to such drugs. The other options mispair lesion and pathway; matching lesion type to repair pathway is among the most re-tested skills in this unit.`
          },
          {
            question: `A researcher finds that a new compound halts DNA synthesis in bacterial cells within seconds, while RNA synthesis continues for several minutes and protein synthesis even longer. The compound most likely directly targets:`,
            options: [`Bacterial RNA polymerase`, `The DNA replication machinery`, `The 30S ribosomal subunit`, `Cell wall synthesis`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Kinetics reveal the primary target: the process that dies FIRST is the one directly hit; processes using pre-existing machinery and templates coast before decaying. Immediate DNA-synthesis arrest with delayed transcription/translation decline points to the replication apparatus itself. If RNA synthesis had stopped first, you would suspect RNA polymerase (rifampin's profile). This order-of-shutdown logic is a standard experimental-design question across the molecular biology lessons.`
          }
        ]
      }
    },
    {
      id: 'dnar4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **Once-per-cycle licensing.** Helicases load at low CDK and fire at high CDK, which also blocks relicensing, so origins fire once.
- **Chain terminators.** Acyclovir, AZT and Sanger dideoxynucleotides lack a usable 3'-OH, so the chain stops once they are added.
- **Topoisomerase poisons.** They trap cleavage complexes, which become double-strand breaks; HR-deficient tumors are hypersensitive.
- **Drug selectivity.** Good drugs exploit a viral enzyme, a bacterial-only target such as gyrase, or faster division.

**Common traps**

- **Antimetabolites target tumors.** Methotrexate and 5-FU starve every fast-dividing tissue, hence marrow, gut and hair side effects.
- **TK-negative resists everything.** TK-mutant herpes fails to activate acyclovir but stays sensitive to direct polymerase blockers.
- **Picking the last process to stop.** A compound's direct target is the process that shuts down FIRST; later declines are downstream.
- **Telomeres in bacteria.** Circular bacterial chromosomes have no ends, so only eukaryotes need telomeres and telomerase.

<!-- yield:low -->
- Low-yield extras: ATR (stalled forks) and ATM (double-strand breaks) are the checkpoint sensor kinases; fork speeds are roughly 1000 nt/s in bacteria vs 50 nt/s in eukaryotes; eukaryotic polymerases are alpha-primase (start), delta (lagging), epsilon (leading); etoposide (topo II), camptothecin analogs (topo I) and cisplatin (guanine crosslinks) are the named chemotherapy examples; foscarnet blocks the viral polymerase directly, so TK-negative herpes stays sensitive to it
<!-- /yield -->`
    }
  ]
};
