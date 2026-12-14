export const mcatCellOrganellesPart4Data = {
  topicSlug: 'mcat-cell-biology-organelles-mcat',
  sections: [
    {
      id: 'org4-intro',
      type: 'text' as const,
      content: `# Organelles for the MCAT

**Part 4 of 4 — The Nucleus, Organelle Dynamics & MCAT Integration**

### The Nucleus — Gatekeeping the Genome

- **Nuclear envelope**: two membranes; the outer one is continuous with the rough ER and can carry ribosomes. The envelope is perforated by **nuclear pore complexes (NPCs)**.
- **Traffic rules**: ions and proteins under ~40 kDa diffuse through pores freely; larger proteins need a **nuclear localization signal (NLS)** recognized by importins, and export needs a nuclear export signal (NES) with exportins. The **Ran-GTP gradient** (high GTP-bound Ran inside the nucleus) gives transport its direction — cargo drops off where Ran-GTP binds importin.
- **Nuclear lamina**: a mesh of lamin **intermediate filaments** under the inner membrane. Phosphorylation of lamins by mitotic CDKs disassembles the envelope in prometaphase; dephosphorylation reassembles it in telophase.

<!-- yield:low -->
- Lamin mutations cause progeria (Hutchinson-Gilford premature aging).
<!-- /yield -->

- **Nucleolus**: not membrane-bound; the site of rRNA transcription (RNA Pol I) and ribosomal subunit assembly. Cells ramping up protein synthesis grow larger nucleoli.
- Key consequence of the envelope: **transcription and translation are uncoupled in eukaryotes** — splicing happens before export, so introns never meet a ribosome. Prokaryotes, lacking a nucleus, translate mRNA while it is still being made.`
    },
    {
      id: 'org4-intro-2',
      type: 'text' as const,
      content: `### Organelles Are Not Static — Dynamics & Contact Sites

| Process | Machinery | Why it matters |
|---------|-----------|----------------|
| Mitochondrial fission | A dynamin-like GTPase constricts the organelle | Distributes mitochondria to daughter cells; isolates damaged segments for mitophagy |
| Mitochondrial fusion | Fusion GTPases on the outer and inner membranes | Mixes contents, buffers mtDNA mutations — complements heteroplasmy logic from Part 3 |
| ER-mitochondria contact sites | Tethering proteins | Direct Ca$^{2+}$ transfer and lipid exchange without vesicles |
| Autophagy/mitophagy | Double-membrane autophagosome, then lysosome fusion | Quality control; induced by starvation (mTOR off) |

<!-- yield:low -->
- Machinery names: **Drp1** drives fission; **mitofusins** (outer membrane) and **OPA1** (inner membrane) drive fusion; ER-mitochondria contacts are called **MAMs** (mitochondria-associated membranes).
<!-- /yield -->

- **Inheritance at division**: organelles are not built from scratch — ER, Golgi fragments, and mitochondria are partitioned to daughters, and mitochondria arise only from existing mitochondria (fission), echoing endosymbiosis.
- **Vesicle identity refresher** (from Part 2): ER-to-Golgi vesicles run anterograde, Golgi-to-ER vesicles retrieve escaped ER residents; **clathrin** coats vesicles from the trans-Golgi to lysosomes and in receptor-mediated endocytosis.

<!-- yield:low -->
- Coat names: COPII = ER to Golgi (anterograde); COPI = Golgi to ER (retrograde, KDEL receptors).
<!-- /yield -->

### The Passage-Strategy Layer

Organelle passages almost never ask "what does the Golgi do?" They give you an **experiment** and expect you to run four moves:

1. **Localize**: use fractionation speed, marker enzymes, or microscopy tags to decide which compartment the data describe.
2. **Trace the route**: any secreted or membrane protein must run rough ER to Golgi to vesicle; any break in the chain strands cargo one station upstream of the lesion.
3. **Classify the lesion**: enzyme broken, delivery broken (I-cell, ALD), or compartment missing (Zellweger) — Part 3's taxonomy.
4. **Check the gradient**: pH, Ca$^{2+}$, redox, or Ran-GTP — many answers reduce to "the gradient that powers this step collapsed."`
    },
    {
      id: 'org4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Nucleus, Dynamics & Integration** 🎯`,
      exercise: {
        questions: [
          {
            question: `A 100 kDa transcription factor accumulates in the nucleus in healthy cells. After a mutation deletes a short basic stretch of its sequence, the protein remains functional in vitro but stays cytosolic. The deleted element is most likely:`,
            options: [`A signal peptide for the rough ER`, `A mannose-6-phosphate sorting tag`, `A transmembrane anchor sequence`, `A nuclear localization signal`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `A 100 kDa protein is far above the nuclear pore's passive diffusion limit, so nuclear entry requires an NLS — classically a short, basic (lysine/arginine-rich) stretch bound by importins. A signal peptide would have sent it INTO the ER lumen (and it was nuclear before the mutation), M6P routes lysosomal hydrolases, and a transmembrane anchor would place it in a membrane, not the nucleoplasm.`
          },
          {
            question: `In prokaryotes, ribosomes commonly translate an mRNA while RNA polymerase is still transcribing it. The reason this is impossible for a eukaryotic nuclear gene is that:`,
            options: [`Eukaryotic RNA polymerase degrades ribosomes it meets`, `The nuclear envelope separates the two processes`, `Eukaryotic ribosomes need a Shine-Dalgarno sequence`, `Eukaryotic mRNA is translated in the nucleolus`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Compartmentalization uncouples the two processes: pre-mRNA is capped, spliced, and polyadenylated inside the nucleus, and only mature mRNA is exported through nuclear pores to meet ribosomes. This is why intron-containing transcripts are never translated in healthy cells. The Shine-Dalgarno point is a prokaryotic initiation detail, not the barrier; the nucleolus assembles ribosomal subunits and translates nothing.`
          },
          {
            question: `At the onset of mitosis, the nuclear envelope disassembles. The direct molecular trigger is:`,
            options: [`The envelope fuses with the plasma membrane and is lost`, `Lysosomal hydrolases digest the nuclear envelope`, `CDK phosphorylation of lamins disassembles the lamina`, `Ran-GTP hydrolysis seals the nuclear pore complexes`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `The lamina is a shell of lamin intermediate filaments; mitotic CDK (cyclin B-CDK1) phosphorylation makes lamins disassemble, and the envelope fragments into vesicles/ER until telophase, when phosphatases reverse the modification. It is a reversible phosphorylation switch — no proteolysis or membrane fusion with the cell surface is involved. The same add-phosphate/remove-phosphate logic runs the whole cell cycle lesson.`
          }
        ]
      }
    },
    {
      id: 'org4-worked',
      type: 'text' as const,
      content: `### Worked Example — A Nuclear Transport Experiment

**Problem 1.** Fluorescent proteins are microinjected into fibroblast cytosol and imaged 30 minutes later. **Protein A** (25 kDa, no targeting sequences) equilibrates between cytosol and nucleus; **Protein B** (90 kDa, carries an NLS) concentrates strongly in the nucleus.

- **(a)** Why does Protein A enter the nucleus without an NLS, and why does it equilibrate rather than accumulate?
- **(b)** How does Protein B get into the nucleus?
- **(c)** What does Protein B's bright nucleus say about energy, and where does that energy come from?

**(a) Passive diffusion.** At 25 kDa, Protein A is below the ~40 kDa passive-diffusion limit of the nuclear pore. Diffusion cannot concentrate anything, so it reaches equal brightness on both sides rather than accumulating.

**(b) Signal-dependent import.** At 90 kDa, Protein B is too large to diffuse through. Importins bind its NLS and ferry it through the pore — receptor-mediated import.

**(c) Uphill transport.** The nucleus becomes BRIGHTER than the cytosol: movement against a concentration gradient, which requires energy. The energy source is the Ran-GTP gradient, not ATP hydrolysis at the pore itself.`
    },
    {
      id: 'org4-worked-2',
      type: 'text' as const,
      content: `**Problem 2.** **Protein C** is the same 90 kDa NLS protein, injected into cells pretreated with a drug that locks Ran in its GDP-bound state everywhere. Its fluorescence stays cytosolic.

- **(a)** Why does the drug block import of Protein C?
- **(b)** Would 25 kDa Protein A still reach the nucleus in drug-treated cells?
- **(c)** Which step of import does the drug leave intact, and which does it break?

**(a) No cargo release.** Cargo release inside the nucleus requires Ran-GTP binding to importin. With Ran trapped as Ran-GDP, import complexes cannot be dissociated and importins cannot be recycled, so signal-dependent transport stalls.

**(b) Diffusion is unaffected.** Yes. Passive diffusion of small proteins does not use Ran, so Protein A still equilibrates between cytosol and nucleus.

**(c) Recognition vs direction.** The drug separates the **recognition step** (NLS binding by importin, intact) from the **directionality step** (the Ran gradient, broken).

**Problem 3.** A passage reports that a protein kept out of the nucleus in interphase suddenly gains access to chromatin only in M phase.

- **(a)** Does this observation need a nuclear-transport explanation?
- **(b)** What molecular event removes the barrier, and when is it restored?

**(a) No transport needed.** During mitosis the whole pore system is moot: the nuclear envelope breaks down, so compartmentalization vanishes and any protein can reach chromatin.

**(b) Lamin phosphorylation.** Mitotic CDKs phosphorylate the lamins, dissolving the envelope in prometaphase; dephosphorylation rebuilds it in telophase, restoring the barrier.`
    },
    {
      id: 'org4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Problem 2** 🎯`,
      exercise: {
        questions: [
          {
            question: `Cells expressing a dominant-negative Drp1 (blocking mitochondrial fission) accumulate elongated, hyperfused mitochondria. Which downstream defect is the most direct prediction?`,
            options: [`Damaged segments cannot be pinched off and sent to mitophagy`, `Loss of the proton gradient across the inner membrane`, `Failure to transcribe nuclear-encoded mitochondrial genes`, `Immediate arrest of glycolysis in the cytosol`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Fission serves logistics: it pinches off damaged segments so autophagosomes can engulf them (mitophagy) and creates enough discrete units to distribute to daughter cells. Blocking it therefore lets damage accumulate in the network and skews inheritance. Fusion, not fission, mixes contents; the ETC can still run in a hyperfused network, and glycolysis is cytosolic — deliberately placed distractors from adjacent compartments.`
          },
          {
            question: `A secreted protease is normal in sequence, yet in patient cells it accumulates in the Golgi and never reaches secretory vesicles; all other secreted proteins behave normally. The most focused hypothesis is a defect in:`,
            options: [`The signal recognition particle in the cytosol`, `ER-associated proteasomal degradation of the protein`, `General vesicle fusion machinery at the surface`, `A sorting receptor specific to this one cargo`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Localization plus specificity is the whole question: the block is AFTER the ER (protein reached the Golgi, so SRP and translocation work) and affects ONE cargo (so shared machinery like ER-to-Golgi transport and vesicle fusion is intact). That leaves a cargo-specific sorting event at the trans-Golgi — the same one-station-upstream logic as I-cell disease, where the M6P tag fails and hydrolases are missorted. Broken-shared-machinery answers contradict the normal behavior of other proteins. ER-associated degradation destroys misfolded proteins in the ER, which would deplete the protein rather than strand it in the Golgi.`
          }
        ]
      }
    },
    {
      id: 'org4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **The pore size rule.** Proteins under ~40 kDa diffuse through pores; larger cargo needs an NLS and importins (NES + exportins out).
- **Accumulation needs energy.** Equilibration = passive diffusion; accumulation = signal + receptor + the Ran-GTP gradient.
- **Lamins gate mitosis.** CDK phosphorylation of lamins dissolves the envelope in prometaphase; dephosphorylation rebuilds it.
- **The envelope uncouples expression.** Splicing precedes export, so introns never meet a ribosome; prokaryotes translate as they transcribe.

**Common traps**

- **Powering import with ATP at the pore.** Direction and energy come from the Ran-GTP gradient, high inside the nucleus.
- **Mixing up fission and fusion.** Fission isolates damaged segments for mitophagy; fusion mixes contents and buffers mtDNA mutations.
- **Blaming shared machinery.** A defect in one cargo points to its own sorting signal or receptor; shared-machinery defects hit all cargo.
- **Expecting cargo at the broken step.** A break in the secretory route strands cargo one station upstream of the lesion, not at it.

<!-- yield:low -->
- Low-yield extras: lamin mutations cause progeria; Drp1 drives fission, mitofusins (outer) and OPA1 (inner) drive fusion, ER-mitochondria contacts are MAMs; COPII = anterograde coat, COPI = retrograde coat (KDEL)
<!-- /yield -->`
    }
  ]
};
