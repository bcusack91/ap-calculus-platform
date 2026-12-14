export const mcatTranslationPart2Data = {
  topicSlug: 'mcat-molecular-biology-translation-mcat',
  sections: [
    {
      id: 'tln2-intro',
      type: 'text' as const,
      content: `# Translation for the MCAT

**Part 2 of 4 — Ribosome Mechanics: Initiation, Elongation, Termination**

### The Machine

- **Prokaryotic ribosome**: 70S = 30S small + 50S large subunit. **Eukaryotic**: 80S = 40S + 60S. (S values do not add — sedimentation is shape-dependent; a favorite detail.)
- Three tRNA slots spanning both subunits: **A site** (aminoacyl — incoming), **P site** (peptidyl — holds the growing chain), **E site** (exit). Mnemonic: APE, reading in the direction tRNAs move.
- **Peptidyl transferase** — the catalyst forming peptide bonds — is **ribosomal RNA** of the large subunit: the ribosome is a ribozyme.`
    },
    {
      id: 'tln2-intro-2',
      type: 'text' as const,
      content: `### Initiation — Where Prokaryotes and Eukaryotes Diverge Most

| Feature | Prokaryote | Eukaryote |
|---------|-----------|-----------|
| Start signal location | **Shine-Dalgarno** sequence upstream of each AUG base-pairs with 16S rRNA | 5' cap recognized; 40S **scans** to the first AUG |
| First amino acid | **fMet** (formylated) | Met (unformylated) |
| Internal starts? | YES — polycistronic mRNAs have a Shine-Dalgarno before each gene | Generally NO — one start per mRNA (monocistronic) |
| Timing | Can begin while mRNA is still being transcribed | Only after processing and export |

<!-- yield:low -->
- In eukaryotes the cap is bound by the initiation factor **eIF4E**, and the scanning 40S favors an AUG embedded in a favorable surrounding sequence (the **Kozak** context).
<!-- /yield -->

Order of assembly (both systems): small subunit + initiator tRNA find the start codon FIRST; the large subunit joins LAST, with the initiator tRNA landing directly in the **P site** — the only tRNA that ever enters there.

### Elongation — The Three-Step Loop

1. **Delivery**: a GTP-bound elongation factor escorts aminoacyl-tRNA into the **A site**; correct codon-anticodon pairing triggers GTP hydrolysis and release — the pairing check IS the proofreading step.
2. **Peptide bond**: the P-site chain is transferred onto the A-site amino acid (peptidyl transferase, rRNA-catalyzed, no extra energy input — the ester bond pays).
3. **Translocation**: a second elongation factor + GTP ratchets the ribosome one codon 3'-ward; tRNAs shift A-to-P and P-to-E; the E-site tRNA leaves.

<!-- yield:low -->
- The elongation factors by name: delivery is **EF-Tu** (eukaryotic **eEF1**); translocation is **EF-G** (eukaryotic **eEF2**).
<!-- /yield -->

**Energy audit per peptide bond**: 2 ATP equivalents (charging) + 1 GTP (delivery) + 1 GTP (translocation) = **~4 high-energy bonds per residue** — protein synthesis is the cell's biggest energy line item.

### Termination & Recycling

- A stop codon enters the A site; no tRNA fits. **Release factors** (proteins mimicking tRNA shape) bind and make peptidyl transferase hydrolyze the chain onto water — releasing the protein.
- Subunits dissociate and recycle. Multiple ribosomes read one mRNA simultaneously = a **polysome** (more protein per transcript per unit time; the 5'-most ribosome started LAST).`
    },
    {
      id: 'tln2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Ribosome Mechanics** 🎯`,
      exercise: {
        questions: [
          {
            question: `During initiation, the initiator tRNA is unique among all tRNAs because it:`,
            options: [`Carries no amino acid until it binds the P site`, `Binds the A site with help from an elongation factor`, `Enters the P site directly, not via the A site`, `Pairs with stop codons instead of the AUG start codon`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Every elongator tRNA is delivered into the A site and reaches the P site only by translocation; the initiator (fMet-tRNA in prokaryotes, Met-tRNAi in eukaryotes) instead assembles with the SMALL subunit at the start codon and occupies the P site from the outset — so the first incoming elongator finds codon 2 waiting in the A site. This P-site-first geometry is why the first peptide bond can form immediately after the large subunit docks.`
          },
          {
            question: `The Shine-Dalgarno sequence positions bacterial ribosomes by base-pairing with:`,
            options: [`The 16S rRNA of the 30S subunit`, `The anticodon of the initiator tRNA`, `The 5' cap on the bacterial mRNA`, `The sigma factor of RNA polymerase`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Bacterial start-site selection is an RNA-RNA handshake: the purine-rich Shine-Dalgarno element upstream of the AUG pairs with a complementary stretch of 16S rRNA, parking the 30S subunit so the proper AUG sits in the P site. Because each cistron of a polycistronic mRNA carries its own Shine-Dalgarno, ribosomes can initiate internally — impossible in the eukaryotic cap-and-scan system, which finds only the first AUG. Bacteria have no caps, and sigma belongs to transcription.`
          },
          {
            question: `Peptide bond formation on the ribosome is catalyzed by rRNA and consumes no GTP or ATP at that step. The energetic price of the bond was paid earlier, during:`,
            options: [`GTP hydrolysis during tRNA delivery`, `GTP-driven ribosome translocation`, `Ribosome assembly in the nucleolus`, `Aminoacyl-tRNA charging by synthetases`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `The ester bond joining amino acid to tRNA is higher-energy than a peptide bond, so transfer of the chain onto the A-site amino group is thermodynamically downhill — the rRNA peptidyl transferase merely positions substrates. GTP spent by the elongation factors on delivery and translocation buys accuracy and movement, not bond formation. Full audit for exam math: ~4 high-energy phosphate bonds per residue added (2 from charging + 2 GTP).`
          }
        ]
      }
    },
    {
      id: 'tln2-worked',
      type: 'text' as const,
      content: `### Worked Example — Locating a Block in the Elongation Cycle

Each problem is one in vitro translation reaction: identical mRNA and components, plus one inhibitor. Products are analyzed for peptide length, and ribosome-bound tRNAs are probed.

**Problem 1.** Only dipeptides form. Ribosomes stall with peptidyl-tRNA in the A site and a deacylated (empty) tRNA still in the P site.

- **(a)** Did a peptide bond form?
- **(b)** Which step of the elongation cycle is blocked?
- **(c)** Why is the chain's position on the ribosome the fingerprint?

**(a) Bond formed.** Yes. A dipeptide exists, so the aminoacyl-tRNA was delivered and peptidyl transfer worked.

**(b) The block.** The bond formed but the tRNAs never shifted A→P, so **translocation** (the GTP-driven translocation factor) is blocked.

**(c) Fingerprint.** Transfer happens before movement, so a translocation block leaves the grown chain stuck in the A site, with the emptied tRNA still in the P site.

**Problem 2.** Initiation complexes assemble on the start codon, but no first peptide bond ever forms; probing finds only the initiator tRNA, in the P site.

- **(a)** Which step fails?
- **(b)** Why does no first peptide bond form?
- **(c)** How would a peptidyl-transferase inhibitor look different?
- **(d)** Name a real drug that causes this block, and one that blocks peptidyl transferase.

**(a) The failed step.** Initiation is fine; the failure is **A-site delivery** (a defective delivery factor, or a drug that blocks the A site).

**(b) No substrate.** No delivery means no substrate for peptidyl transferase, so no first bond.

**(c) The contrast.** With a peptidyl-transferase inhibitor, the A site LOADS but the bond never forms.

**(d) Real drugs.** Tetracycline keeps aminoacyl-tRNA out of the A site; chloramphenicol inhibits peptidyl transferase.`
    },
    {
      id: 'tln2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Locating a Block in the Elongation Cycle** 🎯`,
      exercise: {
        questions: [
          {
            question: `Release factors terminate translation at stop codons. Structurally and functionally, they succeed because they:`,
            options: [`Are special tRNAs whose anticodons pair with stop codons`, `Are proteins that mimic tRNA and trigger hydrolysis`, `Degrade the mRNA at the stop codon to eject the ribosome`, `Occupy the E site and push the peptidyl-tRNA out`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `No tRNA reads UAA, UAG, or UGA; release factors are molecular mimics — proteins whose shape lets them dock in the A site where a tRNA would. Instead of donating an amino group, they position a water molecule, so peptidyl transferase hydrolyzes rather than aminolyzes the peptidyl-tRNA ester, freeing the finished protein. The mRNA itself is untouched and can be re-translated. Mimicry-as-mechanism recurs across biochemistry — recognize the pattern, not just this instance.`
          },
          {
            question: `In an electron micrograph, a single bacterial mRNA is being translated by eight ribosomes at once while RNA polymerase is still elongating the transcript's 3' end. Which statement about this image is correct?`,
            options: [`This must be a eukaryotic cell, since polysomes exist only in eukaryotes`, `The image is impossible — translation requires a finished mRNA`, `The ribosome closest to the mRNA's 5' end loaded most recently`, `The eight ribosomes will produce one protein eight times longer than normal`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Two testable ideas in one picture. Polysomes: ribosomes load at the fixed 5' start site and travel 3'-ward, so the 5'-most ribosome is the newest — spatial order encodes temporal order. Coupling: bacterial ribosomes engage nascent mRNA the moment a Shine-Dalgarno emerges, feasible only because no nuclear envelope separates the machineries (eukaryotes must finish processing and export first — Organelles Part 4 crossover). Each ribosome makes a complete, normal-length protein independently.`
          }
        ]
      }
    },
    {
      id: 'tln2-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** When a compound resembling the 3' end of an aminoacyl-tRNA is added, short peptides of random lengths are released from ribosomes as free peptides; full-length protein never appears.

- **(a)** Which stage of translation is being forced early?
- **(b)** How does the compound release the chain?
- **(c)** How do these products differ from a translocation block's?

**(a) Forced termination.** Premature release at random positions = forced early **termination**.

**(b) Mechanism.** The compound (puromycin behaves this way) enters the A site as an aminoacyl-tRNA look-alike, accepts the growing chain in a normal peptidyl transfer, and then falls off the ribosome carrying it.

**(c) The tell.** Random-length free peptides are the tell; a translocation block gives stuck ribosomes, not released chains.

**Problem 4.** On eukaryotic ribosomes only, elongation halts; analysis shows eEF2, the eukaryotic translocation factor, carries an ADP-ribose group. The inhibitor is diphtheria toxin.

- **(a)** What would the stalled ribosomes look like? (Compare Problem 1.)
- **(b)** Why are bacterial ribosomes spared?
- **(c)** Why can a single toxin molecule kill a cell?

**(a) Stalled ribosomes.** Diphtheria toxin ADP-ribosylates **eEF2**, the eukaryotic translocation factor, so translocation halts: as in Problem 1, ribosomes stall with the grown chain in the A site and an empty tRNA in the P site.

**(b) Species specificity.** The bacterial counterpart lacks the specially modified residue the toxin attacks, so bacterial ribosomes are spared.

**(c) Potency.** One toxin molecule is an ENZYME: it modifies thousands of eEF2 copies, shutting down all translation in the cell.

<!-- yield:low -->
Further detail: NAD$^+$ is the ADP-ribose donor; the modified residue is diphthamide (a modified histidine); the vaccine targets the toxin, not the bacterium (toxoid); Pseudomonas exotoxin A shares the identical mechanism.
<!-- /yield -->`
    },
    {
      id: 'tln2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Ribosome basics.** 70S = 30S + 50S, 80S = 40S + 60S (S values do not add); A accepts, P holds the chain, E exits.
- **Finding the start.** Shine-Dalgarno pairs 16S rRNA; eukaryotes scan from the cap to the first AUG; bacteria translate while transcribing.
- **Elongation loop.** Deliver to A (GTP), bond P to A, translocate (GTP): about 4 high-energy bonds per residue.
- **Termination.** Release factors are tRNA-shaped proteins that make the ribosome hydrolyze the chain onto water.

**Common traps**

- **Initiator via the A site.** The initiator tRNA (fMet in bacteria) enters the P site directly, with the small subunit.
- **GTP pays for the bond.** The charging ester prepays the peptide bond; elongation GTP buys accuracy and movement.
- **Newest ribosome at 3'.** Ribosomes load at the 5' start and move 3'-ward, so the 5'-most ribosome started last.
- **Mixing up block fingerprints.** Chain stuck in A = translocation; empty A = delivery (tetracycline); loaded A, no bond = peptidyl transferase (chloramphenicol).

<!-- yield:low -->
**Low-yield extras**

- eIF4E binds the cap and Kozak context marks the preferred AUG; the elongation factors are EF-Tu/eEF1 (delivery) and EF-G/eEF2 (translocation); diphtheria toxin uses NAD$^+$ to modify diphthamide, is countered by a toxoid vaccine, and shares its mechanism with Pseudomonas exotoxin A
<!-- /yield -->`
    }
  ]
};
