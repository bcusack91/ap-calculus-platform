import { dipoleCancelFig } from './chem-figures'

export const chemVseprMolecularGeometryPart6Data = {
  topicSlug: 'vsepr-molecular-geometry',
  sections: [
    {
      id: 'vg-6-1',
      type: 'text',
      title: 'Molecular Polarity and Dipoles',
      content: `# ⚡ Polarity of Molecules

**Part 6 of 7 — From Bond Dipoles to Molecular Dipoles**

---

### From Shape to Polarity

A polar bond is not enough to make a polar molecule. Whether the bond dipoles add up or cancel depends on the molecular geometry you learned to predict in Parts 1–5.

> 🔑 **Why this matters:** Polarity decides which intermolecular forces a substance has, so AP questions on boiling point and solubility usually start with "Is this molecule polar?"

---

### What You'll Master in Part 6
- Deciding whether bond dipoles cancel from the molecular geometry
- Explaining how lone pairs on the central atom affect polarity
- Connecting molecular polarity to boiling point and solubility`
    },
    {
      id: 'vg-6-2',
      figure: dipoleCancelFig,
      type: 'text',
      title: 'Symmetric vs. Asymmetric Geometries',
      content: `## Symmetry Is the Key

### Nonpolar Molecules (Symmetric — Dipoles Cancel)

Even if individual bonds are polar, the molecule can be nonpolar if the geometry is **symmetric** and all outer atoms are the **same**:

| Molecule | Geometry | Polar Bonds? | Molecular Dipole? | Why? |
|----------|----------|-------------|-------------------|------|
| $CO_{2}$ | Linear | Yes (C=O) | **No** | Two equal dipoles point in opposite directions → cancel |
| $BF_{3}$ | Trigonal planar | Yes (B–F) | **No** | Three equal dipoles at 120° → cancel |
| $CH_{4}$ | Tetrahedral | Yes (C–H) | **No** | Four equal dipoles in tetrahedral arrangement → cancel |
| $SF_{6}$ | Octahedral | Yes (S–F) | **No** | Six equal dipoles → cancel |
| $XeF_{2}$ | Linear | Yes (Xe–F) | **No** | Two equal dipoles 180° apart → cancel |

### Polar Molecules (Asymmetric — Dipoles Don\'t Cancel)

| Molecule | Geometry | Why Polar? |
|----------|----------|-----------|
| $H_{2}O$ | Bent | Two O–H dipoles point in same general direction |
| $NH_{3}$ | Trigonal pyramidal | Three N–H dipoles point "upward" — no opposing dipole |
| HCl | Linear (diatomic) | Only one bond, so the bond dipole IS the molecular dipole |
| $SO_{2}$ | Bent | Two S=O dipoles don\'t cancel due to bent shape |
| $CHCl_{3}$ | Tetrahedral | Different atoms → dipoles don\'t fully cancel |

### The Two Requirements for a Nonpolar Molecule

> 💡 **Tip:** A molecule is nonpolar only when **both** conditions are met: (1) the geometry is **symmetric**, and (2) all surrounding atoms are **identical**. If either fails, the molecule is polar.

1. The geometry must be **symmetric**
2. All surrounding atoms must be **identical**

If either condition fails, the molecule is polar.

---`
    },
    {
      id: 'vg-6-3',
      type: 'multiple-choice',
      title: 'Polarity Identification',
      content: 'Determine whether each molecule is polar or nonpolar.',
      exercise: {
        questions: [
          {
            question: 'Is $CCl_{4}$ polar or nonpolar?',
            options: [
              'Polar — each C–Cl bond is polar, so the molecule is too',
              'Nonpolar — its four equal bond dipoles cancel by symmetry',
              'Polar — electronegative chlorine creates a net dipole',
              'Nonpolar — C and Cl have equal electronegativity'
            ],
            correctAnswer: 1,
            explanation: 'Although each C–Cl bond is polar, $CCl_{4}$ has a symmetric tetrahedral geometry with 4 identical Cl atoms. The 4 bond dipoles cancel exactly, making the molecule nonpolar.'
          },
          {
            question: 'Is $H_{2}O$ polar or nonpolar?',
            options: [
              'Nonpolar — the two O–H bond dipoles cancel each other',
              'Polar — the bent geometry means bond dipoles don\'t cancel',
              'Nonpolar — O and H have similar electronegativity',
              'Polar — any molecule with lone pairs is polar'
            ],
            correctAnswer: 1,
            explanation: '$H_{2}O$ has a bent geometry (104.5°). The two O–H bond dipoles both point away from the oxygen, but because the molecule is bent (not linear), they don\'t cancel. The net dipole points toward oxygen.'
          },
          {
            question: '$CH_{2}Cl_{2}$ has a tetrahedral geometry with 2 H and 2 Cl around carbon. Is it polar?',
            options: [
              'Nonpolar — tetrahedral shapes always cancel dipoles',
              'Polar — C–Cl and C–H dipoles differ, so they don\'t cancel',
              'Nonpolar — H and Cl have the same electronegativity',
              'Nonpolar — the two C–Cl dipoles cancel each other out'
            ],
            correctAnswer: 1,
            explanation: 'Even though the geometry is tetrahedral, the surrounding atoms are NOT all the same. C–Cl dipoles are much stronger than C–H dipoles, so the net dipole does not cancel. $CH_{2}Cl_{2}$ is polar.'
          }
        ]
      }
    },
    {
      id: 'vg-6-4',
      type: 'text',
      title: 'Lone Pairs and Polarity',
      content: `## Lone Pairs Usually Create Asymmetry

> 🔑 **Key Concept:** A molecule with polar bonds and lone pairs on the central atom is usually polar, because the lone pairs leave the bond dipoles unbalanced. The exception is when the lone pairs themselves sit symmetrically, as in $XeF_{2}$ and $XeF_{4}$.

Most molecules with **lone pairs on the central atom** and **polar bonds** are polar, because the lone pairs push the bonded atoms into an asymmetric arrangement.

### Why?

Lone pairs contribute to the electron density around the central atom but don\'t have a corresponding atom on the opposite side to balance them. This creates a region of high electron density with no opposing dipole.

### Examples

| Molecule | Lone Pairs | Geometry | Polar? |
|----------|-----------|----------|--------|
| $NH_{3}$ | 1 | Trigonal pyramidal | **Yes** — lone pair creates net dipole |
| $H_{2}O$ | 2 | Bent | **Yes** — lone pairs enhance net dipole |
| $SF_{4}$ | 1 | Seesaw | **Yes** — asymmetric shape |
| $ClF_{3}$ | 2 | T-shaped | **Yes** — asymmetric shape |

### Exception: Symmetric Lone Pair Arrangements

> 💡 **Tip:** Some molecules with lone pairs are still nonpolar — if the lone pairs are arranged symmetrically (e.g., $XeF_{2}$ with 3 equatorial lone pairs, $XeF_{4}$ with trans lone pairs), the overall dipole cancels.

Some molecules have lone pairs but are still **nonpolar** because the lone pairs are arranged symmetrically:

- **$XeF_{2}$**: 3 lone pairs (all equatorial) + 2 bonds (axial) → **linear** → nonpolar
- **$XeF_{4}$**: 2 lone pairs (trans) + 4 bonds → **square planar** → nonpolar

The key is whether the overall arrangement (bonds + lone pairs) produces a net dipole.`
    },
    {
      id: 'vg-6-5',
      type: 'dropdown-select',
      title: 'Polar or Nonpolar?',
      content: 'Classify each molecule as polar or nonpolar.',
      exercise: {
        dropdowns: [
          {
            id: 'vg-6-5-dd1',
            label: '$\\text{BF}_3$ (trigonal planar)',
            options: ['Polar', 'Nonpolar'],
            correctIndex: 1,
            explanation: '$BF_{3}$ has a symmetric trigonal planar geometry with 3 identical F atoms. Bond dipoles cancel → nonpolar.'
          },
          {
            id: 'vg-6-5-dd2',
            label: '$\\text{SO}_2$ (bent)',
            options: ['Polar', 'Nonpolar'],
            correctIndex: 0,
            explanation: '$SO_{2}$ has a bent geometry (steric number 3, 1 lone pair). The two S=O dipoles don\'t cancel → polar.'
          },
          {
            id: 'vg-6-5-dd3',
            label: '$\\text{XeF}_4$ (square planar)',
            options: ['Polar', 'Nonpolar'],
            correctIndex: 1,
            explanation: '$XeF_{4}$ has a square planar geometry with lone pairs in trans positions. The four Xe–F dipoles cancel → nonpolar.'
          },
          {
            id: 'vg-6-5-dd4',
            label: '$\\text{SF}_4$ (seesaw)',
            options: ['Polar', 'Nonpolar'],
            correctIndex: 0,
            explanation: '$SF_{4}$ has a seesaw geometry (steric number 5, 1 lone pair). The asymmetric shape means dipoles don\'t fully cancel → polar.'
          },
          {
            id: 'vg-6-5-dd5',
            label: '$\\text{CO}_2$ (linear)',
            options: ['Polar', 'Nonpolar'],
            correctIndex: 1,
            explanation: '$CO_{2}$ is linear with 2 identical C=O double bonds pointing in opposite directions. Dipoles cancel → nonpolar.'
          }
        ]
      }
    },
    {
      id: 'vg-6-6',
      type: 'text',
      title: 'Polarity and Physical Properties',
      content: `## Why Polarity Matters

Molecular polarity directly affects physical properties:

### Solubility
- **"Like dissolves like"**
- Polar molecules dissolve in polar solvents (e.g., water)
- Nonpolar molecules dissolve in nonpolar solvents (e.g., hexane)

### Boiling Point
- Polar molecules have stronger **intermolecular forces** (dipole–dipole interactions)
- Higher polarity → higher boiling point (generally)
- Nonpolar molecules rely on weaker London dispersion forces

### Intermolecular Forces Hierarchy

$$\\boxed{\\text{Ion–ion} > \\text{Hydrogen bonding} > \\text{Dipole–dipole} > \\text{London dispersion}}$$

Polar molecules with N–H, O–H, or F–H bonds can form **hydrogen bonds** — the strongest type of intermolecular force (excluding ionic).

### Example Comparison

| Property | $CO_{2}$ (nonpolar) | $H_{2}O$ (polar) |
|----------|----------------|-------------|
| Boiling point | −78.5°C (sublimes) | 100°C |
| Solubility in water | Slightly soluble | N/A (is water) |
| Dominant IMF | London dispersion | H-bonding |

The dramatic difference in boiling points is largely due to water\'s strong hydrogen bonding, which is possible because of its polar bent geometry.

---`
    },
    {
      id: 'vg-6-7',
      type: 'input-boxes',
      title: 'Polarity Analysis Practice',
      content: 'Answer these questions about molecular polarity.',
      exercise: {
        inputs: [
          {
            label: 'Is $PCl_{3}$ polar or nonpolar? (Type "polar" or "nonpolar")',
            correctAnswer: 'polar',
            explanation: '$PCl_{3}$ has a trigonal pyramidal geometry (3 bonds + 1 lone pair). The asymmetric shape means bond dipoles don\'t cancel → polar.'
          },
          {
            label: 'Is $SF_{6}$ polar or nonpolar? (Type "polar" or "nonpolar")',
            correctAnswer: 'nonpolar',
            explanation: '$SF_{6}$ has a perfectly symmetric octahedral geometry with 6 identical F atoms. All bond dipoles cancel → nonpolar.'
          },
          {
            label: 'Is $NF_{3}$ polar or nonpolar? (Type "polar" or "nonpolar")',
            correctAnswer: 'polar',
            explanation: '$NF_{3}$ has a trigonal pyramidal geometry (3 bonds + 1 lone pair). Like $NH_{3}$, the asymmetric shape creates a net dipole → polar.'
          }
        ]
      }
    },
    {
      id: 'vg-6-8',
      type: 'multiple-choice',
      title: 'Part 6 Check',
      content: 'Test your understanding of molecular polarity.',
      exercise: {
        questions: [
          {
            question: 'Which of the following molecules is nonpolar despite having polar bonds?',
            options: ['$NH_{3}$', '$H_{2}O$', '$CCl_{4}$', '$PCl_{3}$'],
            correctAnswer: 2,
            explanation: '$CCl_{4}$ has polar C–Cl bonds, but its symmetric tetrahedral geometry causes all bond dipoles to cancel, resulting in a nonpolar molecule.'
          },
          {
            question: 'Two molecules have the same molar mass. Molecule A is polar and molecule B is nonpolar. Which likely has the higher boiling point?',
            options: [
              'Molecule B (nonpolar)',
              'Molecule A (polar)',
              'They would have the same boiling point',
              'Cannot be determined'
            ],
            correctAnswer: 1,
            explanation: 'Polar molecules have additional dipole–dipole intermolecular forces beyond London dispersion forces. These stronger IMFs require more energy to overcome, resulting in a higher boiling point for the polar molecule.'
          }
        ]
      }
    }
  ]
};
