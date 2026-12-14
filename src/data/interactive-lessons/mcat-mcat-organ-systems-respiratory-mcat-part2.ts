export const mcatRespSubPart2Data = {
  topicSlug: 'mcat-organ-systems-respiratory-mcat',
  sections: [
    {
      id: 'rsp2-intro',
      type: 'text' as const,
      content: `# Respiratory System

**Part 2 of 4 — Gas Exchange & Transport (O2, CO2 & Hemoglobin)**

### Partial Pressures Drive Everything

Dalton's law: each gas in a mixture exerts its own partial pressure, $P_x = F_x \\times P_{total}$. Henry's law: the amount of gas **dissolved** in a liquid is proportional to its partial pressure above the liquid, $C = k_H \\times P$, where $k_H$ is that gas's solubility in that liquid. Double the partial pressure and the dissolved amount doubles. CO2 is about 20 times more soluble in plasma than O2, which is why CO2 crosses easily on a gradient of only 5 mmHg. A diver breathing air at depth dissolves extra N2 in blood and tissue; surfacing too fast drops the pressure and the gas leaves solution as bubbles (decompression sickness), the same thing that happens when a soda bottle is opened. Gases always diffuse **down partial-pressure gradients** — never "toward where they're needed."

| Location | $P_{O_2}$ (mmHg) | $P_{CO_2}$ (mmHg) |
|----------|------------------|-------------------|
| Atmosphere (sea level) | ~160 | ~0.3 |
| Alveolar air | ~100 | ~40 |
| Systemic arterial blood | ~95–100 | ~40 |
| Tissues / mixed venous blood | ~40 | ~46 |

- Alveolar $P_{O_2}$ is below atmospheric because inspired air is humidified (water vapor dilutes it) and mixes with CO2-rich residual gas.
- At the alveolus: O2 moves alveolus → blood; CO2 moves blood → alveolus. At the tissues, both gradients reverse.`
    },
    {
      id: 'rsp2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Respiratory System** 🎯`,
      exercise: {
        questions: [
          {
            question: `A diver breathes air at a depth where total pressure is three times sea level. Compared with the surface, the amount of N2 dissolved in her blood is:`,
            options: [`About three times higher, matching its partial pressure`, `Unchanged, because the body does not use nitrogen at all`, `About one third, since high pressure squeezes gas out`, `Higher only if she breathes faster than she does at rest`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `By Dalton's law the N2 partial pressure triples with total pressure, and by Henry's law dissolved gas is proportional to its partial pressure, so dissolved N2 roughly triples. Whether the body uses a gas does not affect how much dissolves. Pressure drives gas into solution rather than out of it, which is why surfacing too fast forms bubbles.`
          },
          {
            question: `Alveolar PO2 is about 100 mmHg, well below the roughly 160 mmHg of atmospheric air. The main reason is that:`,
            options: [`Alveolar wall cells consume most of the incoming oxygen`, `The alveoli sit at a lower total pressure than the air`, `Inspired air is humidified and mixed with CO2-rich gas`, `Nitrogen becomes concentrated as air travels inward`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `Water vapor added in the airways and mixing with CO2-rich residual gas dilute oxygen, lowering its partial pressure. Alveolar wall cells use only a tiny share of the oxygen. Total pressure in the alveoli is essentially atmospheric between breaths, and nitrogen is not selectively concentrated.`
          }
        ]
      }
    },
    {
      id: 'rsp2-intro-2',
      type: 'text' as const,
      content: `### Diffusion Across the Alveolar Membrane

Fick's law of diffusion (for the membrane):

$$\\text{Rate} \\propto \\frac{A \\cdot D \\cdot \\Delta P}{T}$$

- $A$ = surface area (emphysema destroys alveolar walls → ↓A), $T$ = membrane thickness (fibrosis, edema → ↑T), $D$ = diffusivity, $\\Delta P$ = partial-pressure gradient.
- CO2 diffuses ~20× faster than O2 (much higher solubility), so diffusion disease impairs **O2 exchange first**.

### Hemoglobin and the Oxygen Dissociation Curve

Dissolved O2 is tiny (~1.5%); **~98.5% rides on hemoglobin** (4 subunits, each with a heme Fe$^{2+}$; up to 4 O2).

- **Cooperativity:** binding one O2 shifts Hb toward the high-affinity **R state**, making the next binding easier → a **sigmoidal** curve. Myoglobin (single subunit, muscle storage) is **hyperbolic**, with higher affinity — it takes O2 FROM Hb.
- The flat top (loading plateau) means arterial saturation stays ~97% even if alveolar $P_{O_2}$ dips modestly; the steep middle means large unloading at tissue pressures (~75% saturation at $P_{O_2} = 40$).

### Right Shift = Easier Unloading (the Bohr Effect)

A **right shift** lowers Hb's O2 affinity (higher $P_{50}$), releasing more O2 at the same tissue $P_{O_2}$. Right-shifters — all signatures of active tissue:

- ↑ $P_{CO_2}$, ↑ H$^+$ (lower pH) — the **Bohr effect**
- ↑ temperature
- ↑ **2,3-BPG** (chronic hypoxia, altitude, anemia)

Left shift (higher affinity, harder unloading): the opposites, plus **fetal hemoglobin** (HbF binds 2,3-BPG poorly → pulls O2 across the placenta from maternal HbA) and **carbon monoxide**.

- **CO poisoning is a double hit:** CO binds heme ~250× more tightly than O2 (↓ carrying capacity) AND shifts the remaining sites left (↓ unloading). Arterial $P_{O_2}$ — dissolved gas — reads **normal**.

### CO2 Transport — Three Forms

| Form | Share | Mechanism |
|------|-------|-----------|
| **Bicarbonate** | ~70% | RBC carbonic anhydrase makes H$^+$ + HCO3$^-$; HCO3$^-$ exits in exchange for Cl$^-$ (**chloride shift**); Hb buffers the H$^+$ |
| Carbamino-Hb | ~20% | CO2 binds Hb's globin amino groups (not the heme) |
| Dissolved | ~7–10% | Henry's law |

The bicarbonate reaction is the hinge of blood pH:

$$CO_2 + H_2O \\rightleftharpoons H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-$$

- **Haldane effect** (Bohr's mirror): deoxygenated Hb is a better buffer and carbamino carrier, so venous blood carries extra CO2; oxygenation in the lungs pushes CO2 off for exhalation.
- Everything reverses in the lungs: HCO3$^-$ re-enters RBCs, recombines with H$^+$, and carbonic anhydrase regenerates CO2 for exhalation.`
    },
    {
      id: 'rsp2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Gas Exchange & Transport** 🎯`,
      exercise: {
        questions: [
          {
            question: `A firefighter with carbon monoxide poisoning has a normal arterial partial pressure of oxygen but severe tissue hypoxia. The best explanation is:`,
            options: [`CO blocks O2 diffusion across the alveolar membrane, lowering dissolved O2`, `CO occupies heme sites and left-shifts the curve, cutting O2 content`, `CO drives hyperventilation that blows off O2 before tissue delivery`, `CO oxidizes heme iron to the ferric state, forming methemoglobin`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Arterial $P_{O_2}$ measures only DISSOLVED oxygen, which depends on the alveoli — and alveolar exchange is fine, so dissolved O2 is unchanged. CO outcompetes O2 for heme (~250x affinity), slashing O2 content, and shifts remaining sites toward the R state (left shift), impairing unloading as well. (Oxidized Fe$^{3+}$ is methemoglobin — a different lesion, not caused by CO.)`
          },
          {
            question: `Compared with hemoglobin, myoglobin's oxygen-binding curve is:`,
            options: [`Sigmoidal, with higher O2 affinity than hemoglobin`, `Sigmoidal but right-shifted, favoring O2 release in muscle`, `Hyperbolic, with higher O2 affinity than hemoglobin`, `Hyperbolic, with lower O2 affinity than hemoglobin`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Cooperativity requires multiple interacting subunits; monomeric myoglobin binds one O2 with simple saturable (hyperbolic) kinetics, so no sigmoidal shape is possible. Its affinity is HIGHER than hemoglobin's at every relevant pressure, not lower — that is precisely what lets muscle strip O2 from arriving blood and store it for use when demand spikes.`
          }
        ]
      }
    },
    {
      id: 'rsp2-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Curves & Transport

**Problem 1.** A passage shows Hb saturation curves at pH 7.2 and pH 7.4. At a tissue $P_{O_2}$ of 40 mmHg, the pH 7.2 curve reads 60% saturation versus 75% at pH 7.4.

- **(a)** Which way has the lower pH shifted the curve, and what does that mean for Hb's affinity?
- **(b)** How much extra O2 is released to the tissue?
- **(c)** Why is this shift useful physiologically?
- **(d)** Does this shift hurt O2 loading in the lungs?

**(a) Right shift.** Lower pH shifts the curve **right** (Bohr effect): at the same $P_{O_2}$, Hb holds LESS O2, so its affinity is lower.

**(b) Extra unloading.** Saturation dropping from 75% to 60% means an extra 15 percentage points of Hb's O2 capacity is **released** to the tissue.

**(c) Delivery matches demand.** Acidic microenvironments are exactly where metabolism is fastest (CO2 and lactic acid production), so the shift automatically delivers more O2 where demand is highest.

**(d) Barely.** Loading happens on the flat plateau ($P_{O_2}$ ≈ 100), so a right shift lowers arterial saturation only slightly; blowing off CO2 in the lungs also raises pH and partly undoes the shift.`
    },
    {
      id: 'rsp2-quiz1-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Examples: Curves & Transport** 🎯`,
      exercise: {
        questions: [
          {
            question: `Most carbon dioxide produced by tissues travels to the lungs:`,
            options: [`Bound to heme iron, competing with oxygen`, `As CO2 physically dissolved in plasma`, `As carbamino compounds on hemoglobin`, `As bicarbonate ion in the plasma`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `About 70% of CO2 is converted inside RBCs (carbonic anhydrase) to H$^+$ + HCO3$^-$; the bicarbonate is exported to plasma via the chloride shift. Carbamino-Hb (~20%) binds CO2 to GLOBIN amino groups — never to the heme iron, which is oxygen's seat, so CO2 does not compete with O2 for it — and only ~7-10% travels dissolved.`
          },
          {
            question: `During intense exercise, the pH in working muscle falls from 7.4 to 7.2. At the same tissue PO2, hemoglobin passing through that muscle will:`,
            options: [`Release less O2, because its curve shifts left`, `Bind more O2, because acid raises its affinity`, `Release the same O2, since only PO2 matters`, `Release more O2, because the curve shifts right`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Lower pH shifts the hemoglobin dissociation curve right (the Bohr effect), lowering affinity so that more O2 is unloaded at the same PO2. That delivers extra oxygen where metabolism is fastest. A left shift and raised affinity are the opposite effect, and the curve's position depends on pH as well as on PO2.`
          }
        ]
      }
    },
    {
      id: 'rsp2-worked-examples-2',
      type: 'text' as const,
      content: `**Problem 2.** A patient's hemoglobin falls from 15 to 7.5 g/dL (severe anemia), but arterial saturation stays 98%. Use $O_2 \\text{ content} = 1.34 \\times [Hb] \\times S_{a}$ (ignore dissolved gas).

- **(a)** What is the normal O2 content?
- **(b)** What is the anemic O2 content?
- **(c)** Why is the patient hypoxic at 98% saturation, and how does the body compensate?

**(a) Normal content.** $1.34 \\times 15 \\times 0.98 \\approx 19.7$ mL O2/dL.

**(b) Anemic content.** $1.34 \\times 7.5 \\times 0.98 \\approx 9.8$ mL O2/dL — **half the content of (a) at the same saturation**.

**(c) Seats, not percentages.** Saturation is a percentage of AVAILABLE seats; anemia removes seats. Delivery = cardiac output × content, so the heart compensates with tachycardia, and 2,3-BPG rises to right-shift the curve. Passage skill: saturation, partial pressure and content are three different axes — identify which one a figure plots.

**Problem 3.** A CO2 molecule is produced in exercising muscle and is eventually exhaled.

- **(a)** How does it get from the muscle into a red blood cell?
- **(b)** What happens to it inside the red blood cell?
- **(c)** What happens in the pulmonary capillaries?

**(a) Diffusion.** CO2 diffuses muscle → interstitium → plasma → **into an RBC**, all down partial-pressure gradients.

**(b) Conversion to bicarbonate.** Carbonic anhydrase: CO2 + H2O → H2CO3 → H$^+$ + HCO3$^-$. HCO3$^-$ swaps out for Cl$^-$ (chloride shift); deoxy-Hb buffers the H$^+$ (Haldane).

**(c) Reversal in the lungs.** Everything reverses: HCO3$^-$ re-enters, joins H$^+$, and carbonic anhydrase regenerates CO2, which diffuses into the alveolus ($P_{CO_2}$ 46 → 40) and is exhaled.`
    },
    {
      id: 'rsp2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Gradients drive gas.** Gases diffuse down partial pressures; anchors: alveolar 100/40, venous 40/46 mmHg for O2/CO2.
- **Fick diffusion.** Rate ∝ area × gradient / thickness; emphysema cuts area, fibrosis thickens; CO2 diffuses ~20× faster.
- **Curve shifts.** Right shift (↑CO2, ↑H⁺, ↑temp, ↑2,3-BPG) eases unloading; HbF and carbon monoxide shift left.
- **CO2 as bicarbonate.** ~70% as HCO3⁻ (carbonic anhydrase, chloride shift), ~20% carbamino; Haldane: deoxy-Hb carries more CO2.

**Common traps**

- **Myoglobin as sigmoidal.** Single-subunit myoglobin is hyperbolic with HIGHER affinity; only cooperative Hb is sigmoidal.
- **Normal $P_{O_2}$ means safe.** In CO poisoning arterial $P_{O_2}$ (dissolved O2) is normal while content and unloading fall.
- **Carbamino on heme.** CO2 binds globin amino groups, not the heme iron, so it does not compete with O2 for heme.
- **Saturation as content.** Anemia leaves saturation at 98% but cuts O2 content in proportion to Hb; check which axis a figure plots.`
    }
  ]
};
