export const mcatTranscriptionPart2Data = {
  topicSlug: 'mcat-molecular-biology-transcription-mcat',
  sections: [
    {
      id: 'txn2-intro',
      type: 'text' as const,
      content: `# Transcription for the MCAT

**Part 2 of 4 — Eukaryotic mRNA Processing**

### Three Modifications, All Before Export

The primary transcript (pre-mRNA, hnRNA) is processed co-transcriptionally inside the nucleus; only the finished product leaves through nuclear pores.

1. **5' cap**: a **7-methylguanosine** added backwards, via an unusual **5'-to-5' triphosphate linkage**, as soon as the transcript emerges. Jobs: shields the 5' end from exonucleases and docks the ribosome (scanning starts here).

<!-- yield:low -->
- The cap-binding initiation factor is **eIF4E**.
<!-- /yield -->

2. **3' poly-A tail**: after cleavage, **poly-A polymerase** adds ~200 adenosines **with no template**. Jobs: stability (tail length is a decay timer), export, translation efficiency.

<!-- yield:low -->
- Cleavage is signalled by the sequence AAUAAA, ~10-30 nt upstream of the cut. Histone mRNAs are the famous exception: they have no tail.
<!-- /yield -->

3. **Splicing**: introns are removed and exons are **joined**. The joined exons leave the nucleus as mRNA; the introns are degraded.`
    },
    {
      id: 'txn2-intro-2',
      type: 'text' as const,
      content: `### Splicing Mechanics

- Carried out by the **spliceosome**: **snRNPs** ("snurps," small nuclear RNA + protein) assembled on the intron.

<!-- yield:low -->
- The spliceosome's snRNPs are U1, U2, U4, U5 and U6 (U4 and U6 work as a pair).
<!-- /yield -->

- Landmarks: intron begins with **GU** (5' splice/donor site), ends with **AG** (3' splice/acceptor site), with a **branch-point A** upstream of the 3' end.
- The intron is cut out as a looped **lariat**, and the two exons are joined.

<!-- yield:low -->
- The chemistry is two transesterifications: the branch A's 2'-OH attacks the 5' splice site, forming the lariat; the freed exon's 3'-OH then attacks the 3' splice site, joining the exons and releasing the lariat intron.
<!-- /yield -->

- Some RNAs self-splice (group I/II introns) — RNA acting as an enzyme, i.e., a **ribozyme** (the spliceosome's catalytic core and rRNA's peptidyl transferase are also RNA catalysis — a recurring MCAT theme).

### Why Bother? Alternative Splicing & One Gene, Many Proteins

- ~20,000 human genes produce far more proteins because exons can be **included or skipped combinatorially** — tissue-specific splicing factors decide.
- Consequences for analysis: one gene can yield several mRNA sizes (northern blot bands) and several protein isoforms (western bands) from a single locus.

<!-- yield:low -->
- **RNA editing** (rare, e.g., ApoB): base changes post-transcriptionally create tissue-specific variants — ApoB-100 (liver) vs ApoB-48 (intestine, where editing creates a premature stop).
<!-- /yield -->

### When Processing Breaks — Clinical Anchors

- **Beta-thalassemia**: many alleles are **splice-site mutations** in the beta-globin gene — a destroyed GU donor site forces the spliceosome to use a **cryptic splice site**, yielding a frameshifted or intron-retaining mRNA and little functional globin.
- Intron retention usually shifts the reading frame or introduces premature stop codons.

<!-- yield:low -->
- Such transcripts are often destroyed by **nonsense-mediated decay**, a surveillance pathway that flags stop codons upstream of the final exon junction.
- **Systemic lupus erythematosus**: autoantibodies against snRNPs (anti-Smith) — spliceosome components as autoantigens.
<!-- /yield -->`
    },
    {
      id: 'txn2-quiz1',
      type: 'multiple-choice' as const,
      content: `**mRNA Processing** 🎯`,
      exercise: {
        questions: [
          {
            question: `The 5' cap of eukaryotic mRNA is distinctive because it is attached through:`,
            options: [`A standard 3'-5' phosphodiester bond`, `A peptide bond to the first amino acid`, `Hydrogen bonds pairing it with the poly-A tail`, `An inverted 5'-to-5' triphosphate linkage`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `The cap is added "backwards": the 7-methylguanosine's 5' carbon connects through three phosphates to the 5' end of the mRNA — a 5'-to-5' bridge found nowhere else in the molecule. This odd geometry is functional: 5' exonucleases cannot engage it (stability), and the cap-binding initiation factor eIF4E recognizes it specifically to begin ribosome loading. The standard 3'-5' phosphodiester bond describes the backbone everywhere EXCEPT the cap.`
          },
          {
            question: `Poly-A polymerase adds roughly 200 adenosines to cleaved pre-mRNA. This synthesis is unusual among nucleic acid polymerizations because it:`,
            options: [`Occurs in the cytoplasm before splicing`, `Proceeds with no nucleic acid template`, `Proceeds in the 3' to 5' direction`, `Requires a short DNA primer`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Search the gene for 200 consecutive T's and you will not find them: the tail is added untemplated after cleavage at the AAUAAA signal. (Synthesis is still chemically 5' to 3' — additions to a free 3'-OH.) Exam relevance is practical too: oligo-dT primers exploit the tail to reverse-transcribe mRNA selectively into cDNA, and tail shortening in the cytoplasm times mRNA decay. Processing happens in the nucleus, and histone mRNAs are the tail-less exception.`
          },
          {
            question: `During splicing, the intron is released as a lariat. The loop of the lariat forms when:`,
            options: [`The branch-point A's 2'-OH attacks the 5' splice site`, `Exon 1's free 3'-OH attacks the 3' splice site`, `A guanosine cofactor attacks the 5' splice site`, `DNA ligase circularizes the excised intron`],
            correctAnswer: 0,
            yield: 'LOW',
            explanation: `First transesterification: the branch A — using the 2'-OH that only RNA possesses — attacks the GU donor site, looping the intron's 5' end back onto the branch point via a 2'-5' phosphodiester bond. The second transesterification then joins the exons and releases the lariat. Note the chemistry lesson embedded here: RNA's "destabilizing" 2'-OH is precisely what makes splicing (and ribozymes generally) possible. An exogenous guanosine attacking the 5' splice site is group I self-splicing, which releases a linear intron rather than a lariat, and exon 1's 3'-OH attacking the 3' splice site is the SECOND step, which joins exons rather than closing the loop.`
          }
        ]
      }
    },
    {
      id: 'txn2-worked',
      type: 'text' as const,
      content: `### Worked Example — A Splicing Mutation Passage

**Problem 1.** A patient with severe anemia has normal beta-globin promoter and coding sequences, but sequencing reveals a G-to-A change at the first base of intron 1.

- **(a)** Why does this single intronic base matter when introns are discarded anyway?
- **(b)** What would the same G-to-A change do at the LAST base of the intron?

**(a) The donor site.** The first two intron bases are the invariant **GU donor site** the U1 snRNP recognizes. G-to-A destroys it: the spliceosome cannot initiate splicing of intron 1 at the correct position. "Introns don't matter" is true of their middles, not their boundaries; boundaries are functional sequence.

**(b) The acceptor site.** The acceptor AG would become AA, also destroyed, with the same class of outcome (skipped acceptor, cryptic 3' site or exon skipping). Donor GU and acceptor AG are equally mutable Achilles heels; the branch-point A completes the trio of vulnerable positions.

**Problem 2.** In the same patient, a northern blot of reticulocyte RNA shows one sharp mRNA band in a healthy control, but a faint band of normal size plus a prominent LARGER band in the patient. A western blot shows drastically reduced beta-globin protein.

- **(a)** What does the larger northern band mean?
- **(b)** Why is protein lost if the gene is still transcribed, and where is the lesion?
<!-- yield:low -->
- **(c)** Why does a faint normal-size band persist?
<!-- /yield -->

**(a) The larger band.** RNA larger than normal mRNA from the same gene means **intron retention** (or use of a cryptic splice site adding partial intron).

**(b) Localizing the lesion.** The retained intron adds length AND, almost inevitably, premature stop codons or a frameshift, hence the protein loss on the western. Transcription is fine; PROCESSING is broken: the northern/western combination localizes the lesion between synthesis and translation.

<!-- yield:low -->
**(c) The faint normal band.** Not from this allele: the G at the first intron position is invariant, so changing it abolishes correct splicing (a beta-zero allele). The faint band comes from the patient's other beta-globin allele, a milder mutation that still allows some correct splicing (a beta-plus allele). Severity tracks how much correct splicing survives.
<!-- /yield -->`
    },
    {
      id: 'txn2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: A Splicing Mutation Passage** 🎯`,
      exercise: {
        questions: [
          {
            question: `A single human gene produces one protein isoform in muscle and a different, shorter isoform in liver. Genomic DNA from both tissues is identical. The most likely mechanism is:`,
            options: [`A somatic mutation present only in liver`, `Two different promoters transcribing two different genes`, `Alternative splicing of the same pre-mRNA`, `Faster mRNA degradation in muscle`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Same DNA, different mature mRNAs is the definition of alternative splicing: regulatory proteins expressed differently in each tissue bind the pre-mRNA and shift splice-site choice, so the liver product simply omits exons the muscle product keeps. This is how ~20,000 genes yield a far larger proteome. A somatic mutation contradicts the identical-DNA finding, and degradation rates change protein AMOUNT, not length. (ApoB is the related but distinct RNA-editing example — a created stop codon, not exon skipping.)`
          },
          {
            question: `A mutation deep inside an intron, 400 bases from either splice site, creates a new AG sequence followed by a strong downstream GU. Patient mRNA is longer than normal and contains a premature stop. The best mechanistic explanation is:`,
            options: [`The mutation blocked the poly-A signal`, `Intronic sequence was included as a pseudo-exon`, `The promoter was relocated into the intron`, `The mutation prevented 5' capping`],
            correctAnswer: 1,
            yield: 'LOW',
            explanation: `New splice-site consensus sequences arising within introns can compete with the real ones: a new acceptor AG with a new donor GU downstream of it outlines an exon-shaped block in mid-intron, so the spliceosome joins the authentic donor to the new AG and the new GU to the authentic acceptor, stitching that block into the mature mRNA as a pseudo-exon. Extra sequence brings frameshifts and premature stops — typically triggering nonsense-mediated decay. The lesson generalizes: intron interiors are usually silent, EXCEPT where a mutation creates splicing signals; boundaries and branch points are always critical.`
          },
          {
            question: `A patient has a G-to-A change at the final base of an intron in an otherwise normal gene. What is the most likely consequence?`,
            options: [`The AG acceptor site is destroyed, so this intron is spliced abnormally`, `Nothing changes, because intron sequences are removed and discarded`, `Transcription halts at the altered base, so no pre-mRNA is completed`, `The 5' cap cannot be added, so the transcript is degraded at once`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Introns end with an invariant AG at the 3' acceptor site; changing the G makes it AA, so the spliceosome must skip the site, use a cryptic site or skip an exon. Intron middles are expendable but their boundaries are functional sequence. The change does not stop RNA polymerase, and capping happens at the 5' end, unrelated to this base.`
          }
        ]
      }
    },
    {
      id: 'txn2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Three nuclear edits.** A 7-methylguanosine cap, an untemplated poly-A tail and splicing finish the mRNA before export.
- **Cap and tail protect.** The 5'-to-5' cap blocks exonucleases and docks ribosomes; the tail sets stability and export.
- **Splice-site landmarks.** snRNPs read GU, branch A and AG and excise a lariat; the spliceosome core is a ribozyme.
- **Alternative splicing multiplies proteins.** Tissue-specific exon choice turns one gene into several mRNAs and isoforms.

**Common traps**

- **Introns don't matter.** Intron boundaries are functional: a GU or AG mutation causes retention, exon skipping or cryptic sites.
- **A templated poly-A tail.** The gene holds no run of T's: poly-A polymerase adds the tail with no template.
- **Larger mRNA, transcription defect.** A larger band plus less protein means processing failed, between synthesis and translation.
- **Isoforms need different DNA.** Identical DNA gives tissue-specific isoforms through alternative splicing, not mutation.

<!-- yield:low -->
**Low-yield extras**

- The snRNPs are U1, U2, U4/U6 and U5; splicing is two transesterifications, closing the lariat with a 2'-5' bond only RNA's 2'-OH can make; eIF4E binds the cap; AAUAAA signals cleavage; histone mRNAs lack a tail; ApoB is RNA editing (a created stop), not splicing; nonsense-mediated decay removes premature-stop transcripts; anti-snRNP (anti-Smith) antibodies mark lupus; a deep intronic mutation matters when it CREATES splice signals (a pseudo-exon)
<!-- /yield -->`
    }
  ]
};
