export const mcatTranscriptionPart3Data = {
  topicSlug: 'mcat-molecular-biology-transcription-mcat',
  sections: [
    {
      id: 'txn3-intro',
      type: 'text' as const,
      content: `# Transcription for the MCAT

**Part 3 of 4 — Regulation: Operons, Enhancers & Epigenetics**

### Prokaryotic Logic: The Operon

An **operon** = one promoter driving several genes onto ONE polycistronic mRNA — coordinated control of a whole pathway.

**The lac operon (inducible, catabolic)** — two inputs, an AND gate:

| Glucose | Lactose | Repressor (LacI) | CAP-cAMP | Transcription |
|---------|---------|------------------|----------|---------------|
| High | Absent | Bound to operator | Inactive (low cAMP) | OFF |
| High | Present | Released (allolactose binds it) | Inactive | Barely on |
| Low | Absent | Bound | Active | OFF (repressor wins) |
| Low | Present | Released | Active | **Strongly ON** |

- **Negative control**: the LacI repressor sits on the **operator** (DNA between promoter and genes) until the inducer **allolactose** pulls it off.
- **Positive control**: low glucose raises **cAMP**; cAMP-CAP binds upstream and recruits polymerase. Both conditions must be right — use lactose only when the better fuel is gone.

**The trp operon (repressible, anabolic)**: the repressor is INACTIVE alone; **tryptophan is a corepressor** that activates it. Product shuts off its own synthesis — end-product feedback at the gene level.`
    },
    {
      id: 'txn3-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
Attenuation adds a second, translation-coupled brake on the trp operon.
<!-- /yield -->

> Classify any operon question fast: catabolic pathways are inducible (substrate turns them ON); anabolic pathways are repressible (product turns them OFF).

### Cis vs Trans — The Genetics of Regulation

- **Cis-acting elements** (promoter, operator, enhancer): DNA sites serving only the genes on their OWN molecule. An operator mutation (O$^c$) that cannot bind repressor makes its own operon constitutive — a second normal copy elsewhere cannot fix it.
- **Trans-acting factors** (repressors, activators, sigma): diffusible proteins acting on ANY copy. A lacI$^-$ mutation is rescued by a good lacI gene on a plasmid. Merodiploid (F') puzzles all reduce to: elements = cis, products = trans.

### Eukaryotic Layers

1. **Enhancers/silencers**: cis elements that work at huge distances, in either orientation, upstream or downstream — DNA **looping** brings their bound activators to the promoter's mediator complex. Contrast with the fixed, close-range prokaryotic operator.
2. **Chromatin**: **histone acetylation** (HATs) neutralizes lysine's positive charge, loosening DNA-histone grip → transcription up; **HDACs** reverse it. **DNA methylation** of CpG islands (promoter regions) silences — stable, heritable through division = **epigenetics** (genomic imprinting, where a gene is silenced according to which parent it came from; X-inactivation/Barr body).
3. **Combinatorial control**: each gene's promoter integrates many transcription factors; tissue identity = the combination of factors present. No polycistronic mRNAs — each eukaryotic mRNA is monocistronic (one gene, one message).`
    },
    {
      id: 'txn3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Gene Regulation** 🎯`,
      exercise: {
        questions: [
          {
            question: `E. coli are grown with abundant glucose AND abundant lactose. Lac operon transcription is minimal because:`,
            options: [`The repressor remains bound to the operator despite lactose`, `Allolactose is only produced when glucose is absent`, `High glucose keeps cAMP low, so CAP cannot assist polymerase`, `Glucose directly inhibits beta-galactosidase enzyme activity`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Both switches must be ON: lactose (via allolactose) removes the repressor — negative control cleared — but the weak lac promoter still needs cAMP-CAP to recruit polymerase effectively, and glucose suppresses adenylate cyclase, keeping cAMP low. Result: a trickle, not full expression. This is catabolite repression, the cell's fuel-preference circuit. The "repressor remains bound" and "allolactose only without glucose" options misstate inducer logic (allolactose forms whenever lactose enters), and direct inhibition of beta-galactosidase confuses gene regulation with enzyme inhibition.`
          },
          {
            question: `In the trp operon, tryptophan functions as a corepressor. This means high tryptophan levels:`,
            options: [`Enable the repressor to bind the operator`, `Bind the repressor and pull it off the operator`, `Directly inhibit RNA polymerase in all operons`, `Raise cAMP levels so CAP recruits polymerase`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Anabolic logic runs opposite to catabolic: the trp repressor is born unable to bind DNA and needs its corepressor (the pathway's END PRODUCT) to fold into binding shape — so abundance of tryptophan shuts down its own production line. Compare lac: there the small molecule (allolactose, the substrate signal) INACTIVATES the repressor. One sentence to memorize: inducers disable repressors of catabolic operons; corepressors enable repressors of anabolic operons.`
          },
          {
            question: `An enhancer located 40,000 base pairs downstream of a human gene strongly increases its transcription. Deleting the enhancer reduces expression of this gene but no others, and supplying the enhancer sequence on a separate plasmid does not restore expression. The enhancer is best described as:`,
            options: [`A trans-acting factor, since it works at a distance`, `A cis-acting element that acts through DNA looping`, `A silencer element with repressive activity`, `An alternative promoter located downstream`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Distance does not make something trans — physical connectivity is the criterion. Enhancers act on genes sharing their DNA molecule (cis), which is exactly why a detached plasmid copy fails: looping can only deliver activators to promoters on the same chromosome. Trans factors are the diffusible PROTEINS that bind the enhancer. Positioning (40 kb away, orientation-independent, downstream-capable) distinguishes enhancers from promoters, which sit at fixed short range and set the start site.`
          }
        ]
      }
    },
    {
      id: 'txn3-worked',
      type: 'text' as const,
      content: `### Worked Example — Merodiploid Operon Genetics

Each E. coli strain has the chromosomal lac region plus an F' plasmid copy; LacZ activity is measured with and without inducer, no glucose. I = lacI (repressor), O = operator, Z = lacZ; + is wild type, minus is loss of function, O$^c$ is an operator that cannot bind repressor.

**Problem 1.** Strain 1 is I$^+$ O$^c$ Z$^+$ / F' I$^+$ O$^+$ Z$^-$. It makes enzyme even WITHOUT inducer (constitutive).

- **(a)** Which Z gene is functional, and which operator controls it?
- **(b)** Why can't repressor from either lacI copy shut that gene off?
- **(c)** What does the plasmid's normal operator accomplish, and what does the strain show about O$^c$?

**(a) The working gene.** Ask of each Z$^+$ gene: what controls MY operator? The only functional Z$^+$ is on the chromosome, downstream of O$^c$.

**(b) Cis protection.** O$^c$ cannot bind any repressor, from either lacI copy: repressor acts in trans, but an operator only protects its own DNA (cis). So Z$^+$ is always on.

**(c) The verdict.** The plasmid's normal operator dutifully represses... a dead Z$^-$. Constitutive expression confirmed: **O$^c$ is cis-dominant**.`
    },
    {
      id: 'txn3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Merodiploid Operon Genetics** 🎯`,
      exercise: {
        questions: [
          {
            question: `A drug inhibiting histone deacetylases (HDACs) is applied to cells. The predicted direct consequence for chromatin and transcription is:`,
            options: [`Increased DNA methylation and gene silencing`, `Tighter DNA-histone binding and heterochromatin spread`, `Complete loss of nucleosomes from promoters`, `More acetylated histones and increased transcription`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `Acetylation is written by HATs and erased by HDACs; block the eraser and acetyl marks accumulate. Acetyl groups neutralize the lysine positive charges that grip the negatively charged backbone, so nucleosomes loosen and promoters become accessible — transcription rises. Work the causal chain: enzyme inhibited, mark accumulates, charge neutralized, packing opens, output up. HDAC inhibitors are real chemotherapeutics that de-repress silenced tumor-suppressor genes; methylation is an entirely separate silencing system.`
          },
          {
            question: `A female mammal silences one X chromosome in each cell (the Barr body), and daughter cells maintain the SAME silenced X through many divisions without any DNA sequence change. The property that best explains this stable inheritance is:`,
            options: [`A mutation in the silenced X's promoters`, `Sequence-specific repressors bound to X-linked promoters`, `Epigenetic marks like DNA methylation`, `Loss of the silenced chromosome during mitosis`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Heritable-but-not-genetic is the definition of epigenetics: methylated CpGs are restored on new daughter strands by maintenance methyltransferases that recognize hemimethylated sites, so the silent state survives replication indefinitely — sequence untouched, chromosome retained (it is visible as the Barr body). The same machinery underlies genomic imprinting. Calico cat coat patterns are the standard phenotypic evidence: patches descend from single cells that fixed one X's inactivation early.`
          }
        ]
      }
    },
    {
      id: 'txn3-worked-2',
      type: 'text' as const,
      content: `**Problem 2.** Strain 2 is I$^-$ O$^+$ Z$^+$ / F' I$^+$ O$^+$ Z$^-$. Its enzyme is inducible (normal regulation).

- **(a)** The chromosome makes no repressor. How is the chromosomal Z$^+$ still controlled?
- **(b)** What does this strain show about I$^+$ and I$^-$?
- **(c)** What algorithm solves any merodiploid strain?

**(a) Repressor in trans.** The plasmid's I$^+$ produces diffusible repressor that finds and binds the chromosomal O$^+$, restoring control of Z$^+$.

**(b) The verdict.** **I$^+$ is trans-dominant over I$^-$**: the defining demonstration that repressor is a diffusible product.

**(c) The algorithm.** (1) Inventory every functional Z; (2) examine only the operator physically attached to it; (3) let all repressor genes contribute one shared repressor pool; (4) remember O$^c$ = cis-constitutive, I$^-$ = trans-recessive.

<!-- yield:low -->
**Problem 3.** Strain 3 is I$^s$ (super-repressor that cannot bind allolactose) O$^+$ Z$^+$ / F' I$^+$ O$^+$ Z$^-$. It makes NO enzyme even WITH inducer.

- **(a)** How does the I$^s$ repressor behave at the operators?
- **(b)** Why can't wild-type repressor rescue the strain, and how is I$^s$ classified?

**(a) A repressor that never lets go.** I$^s$ repressor binds operators normally but ignores the inducer. Because it diffuses, it clamps every O$^+$ in the cell.

**(b) The verdict.** Wild-type repressor cannot displace it (an empty operator is instantly rebound). **I$^s$ is trans-dominant negative**: the super-repressor is uninducible, and adds a fifth rule to the algorithm.
<!-- /yield -->`
    },
    {
      id: 'txn3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **Inducible vs. repressible.** One promoter drives a polycistronic mRNA; catabolic lac is inducible, anabolic trp repressible.
- **lac is an AND gate.** Full output needs allolactose to remove the repressor AND low glucose so cAMP-CAP recruits polymerase.
- **Cis vs. trans by connectivity.** O$^c$ stays on despite good repressor (cis); a plasmid I$^+$ rescues I$^-$ (trans); consult only each Z's own operator.
- **Chromatin sets access.** HATs open chromatin, HDACs close it; CpG methylation silences heritably (X-inactivation, imprinting).

**Common traps**

- **Distance means trans.** An enhancer 40 kb away still acts in cis, by looping; only diffusible proteins act in trans.
- **Lactose alone switches lac on.** With glucose high, cAMP stays low and CAP is inactive, so transcription stays minimal.
- **Tryptophan pulls the repressor off.** Tryptophan is a corepressor: it arms the trp repressor to bind the operator.
- **Rescuing an operator in trans.** O$^c$ keeps its own operon on; a normal operator on a plasmid cannot fix it.

<!-- yield:low -->
**Low-yield extras**

- The I$^s$ super-repressor is trans-dominant and uninducible; attenuation is trp's second, translation-coupled brake
<!-- /yield -->`
    }
  ]
};
