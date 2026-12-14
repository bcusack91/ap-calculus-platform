export const mcatTranscriptionPart4Data = {
  topicSlug: 'mcat-molecular-biology-transcription-mcat',
  sections: [
    {
      id: 'txn4-intro',
      type: 'text' as const,
      content: `# Transcription for the MCAT

**Part 4 of 4 — Reading Transcription Experiments & MCAT Integration**

### The Question Behind Every Technique

| Technique | Question it answers | Readout |
|---|---|---|
| Northern blot | How much of a specific RNA, and what size? | Band intensity = amount, position = length (splice variants) |
| RT-qPCR | How much of a transcript, precisely? | Fewer cycles to threshold = more starting mRNA |
| Reporter assay | Does this DNA element drive transcription? | Luciferase or GFP output from the element fused to a reporter |
| ChIP (chromatin immunoprecipitation) | Is protein X on DNA site Y in living cells? | Pulls down X with its crosslinked DNA; PCR asks which sites came along |
| EMSA (gel shift) | Does protein X bind sequence Y in a tube? | Bound probe runs slower: the band shifts up |

**Hormone response elements.** Steroid hormone receptors are nuclear receptors that bind DNA as dimers, so their hormone response elements (HREs) are palindromes: two matching half-sites, one for each partner.

**Steady state is a balance**: an mRNA's level (northern/qPCR) = synthesis MINUS decay. A rise in mRNA alone does not prove the gene is transcribed faster — the mRNA could simply be decaying more slowly.`
    },
    {
      id: 'txn4-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- **Nuclear run-on** asks whether regulation is at transcription itself or at mRNA stability: it labels only the RNAs being actively transcribed at that moment. If a treatment doubles mRNA but run-on shows unchanged transcription, the treatment stabilized the mRNA — a stability story wearing a transcription costume.
<!-- /yield -->

### Reporter Dissection — The Standard Puzzle Format

Fuse candidate DNA fragments to luciferase; measure light:

- Full promoter region: 100% activity
- Delete segment A: activity drops to 5% — segment A contains an essential element (or the core promoter)
- Delete segment B: activity RISES to 300% — segment B contains a **silencer**
- Move segment C 2 kb away or flip it: activity unchanged — orientation/distance independence marks C as an **enhancer**

### Integration Rules for Passage Day

1. **Locate the level**: DNA element (cis) vs protein factor (trans) vs chromatin state vs RNA stability — each has a diagnostic experiment (reporter, expression rescue, ChIP for histone marks, measures of synthesis rate).
2. **In-vitro binding is not in-vivo function**: EMSA shows CAN bind; ChIP shows IS bound; the reporter shows binding DOES something. Strong passages stack all three — track which claim each figure supports.
3. **Controls are answers**: the no-antibody ChIP lane, the empty reporter vector, the scrambled probe in EMSA — when a question asks "why include X," name the artifact X rules out.

<!-- yield:low -->
- **Kinetics order the cascade**: after a stimulus, transcription factors activate in minutes (pre-existing protein, phosphorylation), immediate-early mRNAs rise in ~15-30 min, protein products follow, and secondary target genes rise only after those proteins accumulate. A gene needing new protein synthesis to respond (blocked by the translation inhibitor cycloheximide) is a SECONDARY response gene.
<!-- /yield -->`
    },
    {
      id: 'txn4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Transcription Experiments** 🎯`,
      exercise: {
        questions: [
          {
            question: `A treatment triples the steady-state level of an mRNA, but nuclear run-on assays show no change in its transcription rate. The best interpretation is that the treatment:`,
            options: [`Slowed degradation of the existing mRNA`, `Activated the gene's distal enhancer elements`, `Recruited more RNA polymerase to the promoter`, `Amplified the gene's copy number in the genome`],
            correctAnswer: 0,
            yield: 'LOW',
            explanation: `Steady-state mRNA is a bathtub level set by faucet (synthesis) and drain (decay). Run-on measures the faucet directly and found it unchanged, so the drain must have narrowed: stabilization. Enhancer activation or polymerase recruitment would have raised the run-on signal. This synthesis-vs-stability dissection is the single most common analytical trap in transcription passages — never infer "transcriptional activation" from steady-state levels alone.`
          },
          {
            question: `An EMSA shows that purified protein R shifts a labeled DNA probe containing sequence S. Which conclusion goes beyond what this experiment can support?`,
            options: [`R can bind DNA containing S in vitro`, `R activates transcription of genes near S in living cells`, `The R-probe complex migrates more slowly than free probe`, `R and the S probe form a complex stable enough to run through a gel`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `A gel shift is a binding assay in a tube: it establishes physical interaction (and, with cold-competitor and mutant-probe lanes, its specificity) — nothing more. Whether R ever reaches that site through chromatin in a cell (ChIP's question) or changes transcription when it does (the reporter's question) are separate claims needing separate data. MCAT answer choices routinely smuggle in-vivo function into in-vitro binding results; police the boundary.`
          },
          {
            question: `Gene A's induction by a growth factor is unaffected by cycloheximide, while gene B's induction is completely blocked by it. The relationship between the genes is most likely that:`,
            options: [`Gene B's mRNA is less stable than gene A's`, `Gene A is induced by transcription, gene B by mRNA stabilization`, `Both are primary response genes with different kinetics`, `A is a primary response gene; B is a secondary response gene`],
            correctAnswer: 3,
            yield: 'LOW',
            explanation: `Cycloheximide freezes the proteome: anything inducible under it uses only pre-existing proteins (primary response — e.g., phosphorylation of a waiting factor), while anything blocked needed new protein made first (secondary response). The classic architecture is a cascade: primary gene products (like Fos/Jun) are themselves transcription factors for secondary genes. Because gene B needs a newly made protein, suspect gene A's product as its activator — cascades are the point of the two-tier design.`
          },
          {
            question: `A reporter construct containing a gene's upstream region produces strong luciferase signal. Deleting a 200 bp internal segment INCREASES the signal fourfold. The deleted segment most likely contained:`,
            options: [`The TATA box of the core promoter`, `A silencer bound by a repressor`, `The luciferase reporter coding sequence`, `An enhancer bound by an activator`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Read deletions by their direction of effect: removing an ACTIVATING element (enhancer, core promoter) drops output — deleting the TATA box would nearly abolish it — while removing a REPRESSIVE element releases the brake and output rises. A fourfold gain means the segment was restraining transcription: a silencer. Deleting luciferase itself would kill all signal. This up-means-brake, down-means-gas rule solves reporter-dissection figures almost mechanically.`
          }
        ]
      }
    },
    {
      id: 'txn4-worked',
      type: 'text' as const,
      content: `### Worked Example — A Hormone-Response Passage, Assembled

**Problem 1.** A steroid hormone induces gene G. Fig 1 (RT-qPCR): G mRNA rises 20-fold in 60 min. Fig 2 (anti-receptor ChIP): the receptor is recovered with DNA 3 kb upstream of G only when hormone is present, and never at a control locus. Fig 3: that fragment makes luciferase hormone-responsive unless a 15 bp palindrome in it is deleted.

- **(a)** What does Fig 1 establish, and what can it not say?
- **(b)** What does Fig 2 add that Fig 1 cannot?
- **(c)** What does Fig 3 show that the ChIP cannot?
- **(d)** What does the palindromic shape of the deleted element suggest about how the receptor binds DNA?

**(a) Amount.** The G transcript accumulates, but RT-qPCR measures a steady-state level, so it cannot say why: faster synthesis or slower decay.

**(b) Occupancy.** The receptor is physically at the upstream site in living cells, and only when hormone is present. Recovery at G but never at the control locus shows the binding is site-specific.

**(c) Function.** That site is FUNCTIONAL: it converts hormone into transcription, and the 15 bp palindrome is the responsible element, a hormone response element (HRE). Amount (Fig 1), occupancy (Fig 2), function (Fig 3): three claims, three techniques.

**(d) A dimer.** A palindrome is two matching half-sites, one for each partner: the receptor binds the HRE as a dimer.`
    },
    {
      id: 'txn4-worked-2',
      type: 'text' as const,
      content: `**Problem 2.** The receptor binds the 15 bp palindromic HRE as a dimer. Researchers then study a receptor mutant that binds hormone but cannot dimerize.

- **(a)** What happens to ChIP recovery, the reporter response and G induction?
- **(b)** Can wild-type receptor restore them?
- **(c)** What if instead the HRE were deleted from the genome?

**(a) Everything downstream is lost.** ChIP recovery is lost (weak or no binding to the palindromic HRE), the reporter response is lost, and G induction is lost.

**(b) Trans rescue.** Yes. The mutant is trans-acting, so supplying wild-type receptor restores everything.

**(c) No cis rescue.** Deleting the HRE in the genome is cis: no amount of good receptor rescues gene G, though other hormone targets respond normally. The template generalizes: every regulation passage is a few of these claims (amount, occupancy, function) in some order, so name which claim a figure makes before answering anything about it.

<!-- yield:low -->
Two more results, for students going deeper:

**Problem 3.** Fig 4 (nuclear run-on): transcription of G increases 20-fold with hormone, matching the mRNA rise.

- **(a)** Which term of the steady-state balance does run-on measure?
- **(b)** Why did G mRNA rise?

**(a) Synthesis only.** Run-on labels only the RNAs being actively transcribed, so it isolates the synthesis term.

**(b) Mechanism.** The mRNA rose because synthesis increased, not because decay slowed.

**Problem 4.** Fig 5 (RT-qPCR with cycloheximide): the rise in G mRNA persists when cycloheximide (a translation inhibitor) is present.

- **(a)** What does cycloheximide block?
- **(b)** Is G a primary or a secondary response gene?

**(a) New protein.** Cycloheximide blocks synthesis of NEW protein.

**(b) Primary.** Since induction survives cycloheximide, everything required (the receptor) pre-existed. Secondary response genes, needing a freshly made transcription factor, would be silenced by cycloheximide. One drug cleanly cuts the cascade in two.
<!-- /yield -->`
    },
    {
      id: 'txn4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Problem 2** 🎯`,
      exercise: {
        questions: [
          {
            question: `In a ChIP experiment for transcription factor X at promoter P, the essential control demonstrating that DNA recovery depends on the antibody's specific target is:`,
            options: [`Doubling the amount of specific antibody`, `Sonicating the chromatin into smaller fragments`, `An identical sample with a nonspecific IgG antibody`, `PCR at promoter P with more amplification cycles`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `ChIP's central artifact is nonspecific pulldown — sticky chromatin riding along with beads regardless of antibody. The no-antibody/isotype control quantifies exactly that background; specific enrichment is signal ABOVE it. (A second useful control is PCR at an unrelated locus, testing site specificity rather than antibody specificity — know which control answers which doubt.) More antibody or more PCR cycles amplify background and signal alike, proving nothing.`
          },
          {
            question: `A cell line expresses a mutant hormone receptor that binds hormone normally but cannot dimerize, so gene G is no longer induced. Which change would restore hormone induction of gene G?`,
            options: [`Adding far more hormone to the culture medium`, `Inserting an extra copy of the palindromic element`, `Supplying wild-type receptor from a separate gene`, `Deleting the palindromic element upstream of G`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `The receptor is a diffusible, trans-acting protein, so wild-type receptor made from another gene can bind the response element as a dimer and restore induction. The mutant already binds hormone, so more hormone does not fix dimerization. An extra copy of the element still needs a dimer to bind it, and deleting the element removes the cis site that every receptor needs.`
          }
        ]
      }
    },
    {
      id: 'txn4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **Map technique to claim.** Northern or RT-qPCR = RNA amount; ChIP = in-vivo occupancy; EMSA = in-vitro binding; reporter = function.
- **Steady state is a balance.** mRNA level is synthesis minus decay, so a rise alone does not prove faster transcription.
- **Read deletions by direction.** Reporter activity down means an activator or core element went; up means a silencer went.
- **Rescue assigns the level.** Factor mutations are rescued in trans by a good copy; deleted cis elements cannot be.

**Common traps**

- **Binding taken as function.** EMSA shows a protein CAN bind in a tube; only ChIP shows it IS bound, and a reporter that it MATTERS.
- **An mRNA rise read as activation.** A higher steady-state level can come from slower decay; synthesis must be measured separately.
- **Skipping the background control.** ChIP enrichment counts only above a nonspecific-antibody sample; more antibody proves nothing.
- **A movable element called a promoter.** An element that still works moved 2 kb away or flipped is an enhancer.

<!-- yield:low -->
**Low-yield extras**

- Nuclear run-on measures synthesis rate directly — mRNA up with flat run-on means stabilization, not activation; cycloheximide splits cascades: induction that survives it = primary response (pre-existing factors), induction it blocks = secondary response (needs a newly made protein, often the primary gene's product)
<!-- /yield -->`
    }
  ]
};
