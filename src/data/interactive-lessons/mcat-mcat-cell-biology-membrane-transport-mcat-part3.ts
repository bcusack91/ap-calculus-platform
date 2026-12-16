export const mcatCellMembraneTransportPart3Data = {
  topicSlug: 'mcat-cell-biology-membrane-transport-mcat',
  sections: [
    {
      id: 'mt3-intro',
      type: 'text' as const,
      content: `# Membrane Transport for the MCAT

**Part 3 of 4 — Active Transport & the Na$^+$/K$^+$ ATPase**

### Primary Active Transport — ATP Pays Directly

Primary active transport moves solutes **against** their electrochemical gradient using ATP hydrolysis directly.

**The Na$^+$/K$^+$ ATPase (the pump to know cold):**

$$3\\ \\text{Na}^+_{in} + 2\\ \\text{K}^+_{out} + \\text{ATP} \\to 3\\ \\text{Na}^+_{out} + 2\\ \\text{K}^+_{in} + \\text{ADP} + \\text{P}_i$$

- **3 Na$^+$ out, 2 K$^+$ in** per ATP — net export of one positive charge → the pump is **electrogenic** (contributes a few mV to the negative resting potential; the K$^+$ leak channels do most of the work)
- Mechanism: phosphorylation of the pump drives conformational changes that alternate ion-binding access between the two sides`
    },
    {
      id: 'mt3-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The Na$^+$/K$^+$ pump is phosphorylated during its cycle, which makes it a **P-type ATPase**, the pump family that also includes the Ca$^{2+}$ and gastric H$^+$/K$^+$ pumps
<!-- /yield -->

- The Na$^+$/K$^+$ pump is inhibited by **ouabain** and **digoxin** (cardiac glycosides) from the extracellular side
- It maintains the Na$^+$ gradient that powers secondary transport, osmotic balance (preventing cell swelling), and the resting membrane potential

### Other Primary Pumps

| Pump | Job |
|------|-----|
| Ca$^{2+}$ ATPase (PMCA, SERCA) | Keeps cytosolic Ca$^{2+}$ ~100 nM (pumps out of cell or into ER/SR) |
| H$^+$/K$^+$ ATPase | Acidifies the stomach lumen (target of proton pump inhibitors like omeprazole) |
| V-type H$^+$ ATPase | Acidifies lysosomes and endosomes |
| ABC transporters | ATP-binding cassette family: multidrug-resistance pumps (export chemotherapy drugs from cancer cells) and **CFTR**, an ATP-gated Cl$^-$ channel that conducts rather than pumps |

<!-- yield:low -->
- The best-known multidrug-resistance pump is MDR1, also called P-glycoprotein
<!-- /yield -->

### Secondary Active Transport — Riding the Na$^+$ Gradient

Secondary (coupled) transport uses the energy **stored in one gradient** (almost always Na$^+$, built by the Na$^+$/K$^+$ ATPase) to move another solute uphill. No ATP is hydrolyzed by the transporter itself — but the process is still ultimately ATP-dependent.

| Type | Directions | Classic Examples |
|------|-----------|------------------|
| **Symport** (cotransport) | Both solutes same direction | SGLT1 (2 Na$^+$ + glucose into intestinal cells); Na$^+$-amino acid symporters; NKCC (Na$^+$/K$^+$/2Cl$^-$) |
| **Antiport** (exchange) | Opposite directions | Na$^+$/Ca$^{2+}$ exchanger (3 Na$^+$ in : 1 Ca$^{2+}$ out); Na$^+$/H$^+$ exchanger; Cl$^-$/HCO$_3^-$ exchanger in RBCs |

### The Intestinal Glucose Circuit — A Complete MCAT Story

1. **Basolateral** Na$^+$/K$^+$ ATPase keeps intracellular Na$^+$ low
2. **Apical** SGLT1 symports 2 Na$^+$ (downhill) + 1 glucose (uphill) from the gut lumen — glucose can be concentrated far above luminal levels
3. **Basolateral** GLUT2 lets glucose exit passively into the blood
4. Water follows the absorbed solute osmotically

> This is why **oral rehydration therapy** contains both glucose AND salt: SGLT1 needs both, and the co-absorbed solute pulls water out of the gut lumen — lifesaving in cholera.`
    },
    {
      id: 'mt3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Active Transport** 🎯`,
      exercise: {
        questions: [
          {
            question: `Ouabain is applied to intestinal epithelial cells, inhibiting the basolateral Na$^+$/K$^+$ ATPase. Over time, apical glucose uptake via SGLT1 will:`,
            options: [`Decrease, as the Na$^+$ gradient dissipates`, `Increase, as more ATP is free for SGLT1`, `Be unaffected, as SGLT1 ignores Na$^+$`, `Reverse, secreting glucose into the lumen`],
            correctAnswer: 0,
            yield: 'ULTRA_HIGH',
            explanation: `SGLT1 is a secondary active transporter: it has no ATPase activity and depends entirely on the inward Na$^+$ gradient maintained by the Na$^+$/K$^+$ pump. Block the pump, intracellular Na$^+$ rises, the gradient collapses, and glucose can no longer be moved uphill. This "poison the pump, kill the symporter" logic is the single most-tested secondary transport concept.`
          },
          {
            question: `Per catalytic cycle, the Na$^+$/K$^+$ ATPase moves:`,
            options: [`3 Na$^+$ in and 2 K$^+$ out, depolarizing the cell`, `2 Na$^+$ out and 3 K$^+$ in, importing net charge`, `3 Na$^+$ out and 2 K$^+$ in, net charge exported`, `Equal Na$^+$ and K$^+$, so it is electroneutral`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `The stoichiometry is fixed: 3 Na$^+$ exported, 2 K$^+$ imported per ATP. The unequal exchange exports one net positive charge per cycle (electrogenic), making a small direct contribution to the negative resting potential — though the dominant determinant of resting potential is K$^+$ leak permeability.`
          },
          {
            question: `Cardiac glycosides like digoxin increase the strength of heart contraction. The mechanism chain is:`,
            options: [`Higher intracellular K$^+$ speeds up action potentials`, `Higher intracellular Na$^+$ slows Ca$^{2+}$ export`, `Pump stimulation gives more ATP for contraction`, `Digoxin opens voltage-gated Ca$^{2+}$ channels`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Digoxin inhibits the Na$^+$/K$^+$ ATPase, raising intracellular Na$^+$. This shrinks the Na$^+$ gradient that drives the Na$^+$/Ca$^{2+}$ antiporter (3 Na$^+$ in per Ca$^{2+}$ out), so less Ca$^{2+}$ is extruded. Elevated Ca$^{2+}$ loads the SR and strengthens contraction (positive inotropy). A two-transporter chain like this is textbook MCAT integration.`
          }
        ]
      }
    },
    {
      id: 'mt3-deep',
      type: 'text' as const,
      content: `### Energetics — Is Transport Uphill or Downhill?

For an uncharged solute, the free energy of moving it from outside to inside:

$$\\Delta G = RT \\ln \\frac{[S]_{in}}{[S]_{out}}$$

For an ion, add the electrical term:

$$\\Delta G = RT \\ln \\frac{[S]_{in}}{[S]_{out}} + zF\\Delta V$$

- $z$ = ion charge, $F$ = Faraday constant, $\\Delta V$ = membrane potential (inside relative to outside)
- Na$^+$ entry is doubly downhill (chemical gradient inward AND negative interior attracts cations) — a rich energy source
- One ATP (~$-30$ kJ/mol under standard conditions, roughly $-50$ kJ/mol in the cell) can drive substantial concentration work; coupling stoichiometry (2 Na$^+$ per glucose in SGLT1 vs. 1 in SGLT2) sets how steep a glucose gradient can be built

### CFTR and Cystic Fibrosis — Transport Pathophysiology

- **CFTR** is an ABC-family, ATP-gated **Cl$^-$ channel** on the apical surface of epithelia, activated by cAMP/PKA phosphorylation
- In cystic fibrosis, functional CFTR is missing from the apical membrane → no apical Cl$^-$ secretion
- The most common CF mutation, $\\Delta$F508, is an in-frame three-nucleotide deletion that removes one phenylalanine; the protein misfolds and is degraded by ER quality control instead of reaching the membrane
- Airway logic: no Cl$^-$ (and water) secretion + excess Na$^+$ absorption → dehydrated, thick mucus → infections
- Sweat gland logic runs the other way: CFTR normally **reabsorbs** Cl$^-$ from sweat → CF patients have salty sweat (the diagnostic sweat chloride test)

### Cholera — The Opposite Lesion

Cholera toxin locks Gs "on" → cAMP soars → CFTR is **hyperactivated** → massive Cl$^-$ and water secretion into the gut → secretory diarrhea. Treated with oral rehydration solution because SGLT1 (a separate, unaffected pathway) can still pull Na$^+$, glucose, and water back in.`
    },
    {
      id: 'mt3-quiz2',
      type: 'multiple-choice' as const,
      content: `**Transport Energetics & Disease** 🎯`,
      exercise: {
        questions: [
          {
            question: `SGLT1 couples 2 Na$^+$ per glucose, while SGLT2 couples only 1 Na$^+$ per glucose. Compared with SGLT2, SGLT1 can:`,
            options: [`Transport glucose with no Na$^+$ gradient at all`, `Move glucose faster, but only down its gradient`, `Generate ATP from the movement of glucose`, `Concentrate glucose against a steeper gradient`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Coupling stoichiometry sets the maximum gradient: with 2 Na$^+$ per glucose, twice the downhill free energy is harvested per glucose moved, so a much steeper uphill glucose gradient can be sustained. That is why SGLT1 handles the last glucose in the late proximal tubule, where luminal glucose is scarce and must be scavenged, while high-capacity SGLT2 does the bulk reabsorption upstream.`
          },
          {
            question: `In cystic fibrosis airways, chloride secretion fails. Mucus becomes thick and dehydrated because:`,
            options: [`No apical Cl$^-$ efflux means no osmotic pull for water`, `Na$^+$ absorption ceases, trapping water inside cells`, `CFTR normally transports mucin proteins out of cells`, `The mutation structurally destroys the airway cilia`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Water follows solute. Apical Cl$^-$ secretion through CFTR creates the osmotic gradient that hydrates the airway surface liquid; losing it (plus unchecked Na$^+$ absorption via ENaC) dehydrates mucus, crippling mucociliary clearance. The cilia themselves are normal — they simply cannot beat through thick mucus. Note the contrast with cholera, where CFTR overactivity floods the gut with fluid.`
          }
        ]
      }
    },
    {
      id: 'mt3-worked',
      type: 'text' as const,
      content: `### Worked Example — Uphill or Downhill at the Enterocyte

**Problem.** In an intestinal enterocyte, glucose is more concentrated in the cytosol than in the gut lumen, Na$^+$ is far more concentrated in the lumen than in the cytosol, and the cell interior is electrically negative.

- **(a)** What is the sign of $\\Delta G$ for moving glucose into the cell?
- **(b)** Is Na$^+$ entry uphill or downhill?
- **(c)** Which transporter couples the two, and what kind of transport is it?
- **(d)** The Na$^+$ that entered is pumped back out across the basolateral membrane. What is the sign of $\\Delta G$ for that step, and what pays for it?

**(a) Glucose goes uphill.** With $[S]_{in} > [S]_{out}$, the ratio in $\\Delta G = RT \\ln ([S]_{in}/[S]_{out})$ exceeds 1, so $\\Delta G > 0$. Glucose entry needs an energy source.

**(b) Doubly downhill.** The chemical term is negative because $[\\text{Na}^+]_{in} < [\\text{Na}^+]_{out}$, and $zF\\Delta V$ is negative because $z = +1$ and the interior is negative. Both terms favor entry.

**(c) SGLT1, a symporter.** SGLT1 carries 2 Na$^+$ downhill with each glucose it moves uphill from the lumen. It hydrolyzes no ATP itself, so this is secondary active transport.

**(d) Doubly uphill, paid by ATP.** Exporting Na$^+$ reverses (b): it runs against the concentration gradient and against the negative interior, so $\\Delta G > 0$. The Na$^+$/K$^+$ ATPase pays with ATP hydrolysis, which is why glucose uptake is still ultimately ATP-dependent.`
    },
    {
      id: 'mt3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **The Na$^+$/K$^+$ ATPase.** 3 Na$^+$ out and 2 K$^+$ in per ATP; electrogenic, and blocked by ouabain and digoxin.
- **Secondary active transport.** Symporters and antiporters spend the Na$^+$ gradient; the transporter hydrolyzes no ATP itself.
- **Ion energetics.** $\\Delta G$ adds chemical and electrical terms; Na$^+$ entry is doubly downhill.
- **CFTR and disease.** CFTR is an ATP-gated Cl$^-$ channel: too little in CF (thick mucus), overactive in cholera (diarrhea).

**Common traps**

- **Symporters outlast the pump.** Poisoning the Na$^+$/K$^+$ ATPase collapses the Na$^+$ gradient and stops SGLT1 too.
- **The pump sets resting potential.** It adds only a few mV; K$^+$ leak channels do most of the work.
- **Digoxin stimulates the pump.** Digoxin inhibits the pump; higher Na$^+$ slows Ca$^{2+}$ export, so contraction strengthens.
- **CFTR is a pump.** CFTR is an ABC-family protein that conducts Cl$^-$ as a channel rather than pumping it.

<!-- yield:low -->
**Low-yield extras**

- The Na$^+$/K$^+$ pump is a P-type ATPase (phosphorylated intermediate); the classic multidrug-resistance pump is MDR1/P-glycoprotein
<!-- /yield -->`
    }
  ]
};
