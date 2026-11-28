export const physics2ModernPart5Data = {
  topicSlug: 'photons-atomic-nuclear',
  sections: [
    {
      id: 'mp5-intro',
      type: 'text' as const,
      content: `
# ☢️ Nuclear Physics Fundamentals

**Part 5 of 7 — Inside the Nucleus**

Atoms have a tiny, dense nucleus containing protons and neutrons held together by the **strong nuclear force**. Understanding nuclear structure is essential for radioactivity, nuclear energy, and AP Physics 2.
      `
    },
    {
      id: 'mp5-nuclear-notation',
      type: 'text' as const,
      content: `
## Nuclear Notation

A nucleus is described by:

$$^{A}_{Z}X$$

where:
- $X$ = element symbol
- $Z$ = **atomic number** = number of protons (defines the element)
- $A$ = **mass number** = total number of nucleons (protons + neutrons)
- Number of neutrons: $N = A - Z$

### Examples

| Nucleus | $Z$ | $A$ | Protons | Neutrons |
|---------|-----|-----|---------|----------|
| $^{1}_{1}\\text{H}$ | 1 | 1 | 1 | 0 |
| $^{4}_{2}\\text{He}$ | 2 | 4 | 2 | 2 |
| $^{12}_{6}\\text{C}$ | 6 | 12 | 6 | 6 |
| $^{238}_{92}\\text{U}$ | 92 | 238 | 92 | 146 |

### Isotopes

**Isotopes** are atoms of the same element (same $Z$) with different numbers of neutrons (different $A$):

- $^{12}_{6}\\text{C}$ (6 neutrons) and $^{14}_{6}\\text{C}$ (8 neutrons) are both carbon
- Same chemical properties, different nuclear properties
- Some isotopes are stable, others are radioactive
      `
    },
    {
      id: 'mp5-nuclear-forces',
      type: 'text' as const,
      content: `
## Nuclear Forces

### The Problem
Protons are all positively charged → they repel each other via the **electromagnetic (Coulomb) force**. So why doesn't the nucleus fly apart?

### The Strong Nuclear Force

The **strong nuclear force** holds nucleons together:

| Property | Strong Force | Electromagnetic Force |
|----------|-------------|----------------------|
| Range | Very short (~$10^{-15}$ m) | Infinite ($1/r^2$) |
| Strength (at nuclear range) | ~100× stronger | Weaker |
| Acts on | All nucleons (p-p, p-n, n-n) | Only charged particles |
| Charge dependent? | No | Yes |

### Key Points for AP
- The strong force is **attractive** and acts between all nucleon pairs
- It is **short-range** — only acts between neighboring nucleons
- In large nuclei, distant protons repel but the strong force cannot reach across the entire nucleus → large nuclei tend to be **unstable**
- Neutrons help: they contribute to the strong force without adding electromagnetic repulsion
      `
    },
    {
      id: 'mp5-binding-energy',
      type: 'text' as const,
      content: `
## Binding Energy & Mass-Energy Equivalence

### Mass Defect

The mass of a nucleus is **less** than the sum of its individual protons and neutrons:

$$\\Delta m = (Zm_p + Nm_n) - m_{\\text{nucleus}}$$

This "missing mass" is the **mass defect**.

### Where Did the Mass Go?

Einstein's mass-energy equivalence:

$$E = mc^2$$

The mass defect was converted to **binding energy** — the energy holding the nucleus together:

$$E_b = \\Delta m \\cdot c^2$$

### Energy Released in Nuclear Reactions

The same idea explains why some nuclear reactions release energy. Nucleon number and charge are conserved, but mass is not: if the products have **less total mass** than the reactants, the missing mass $\\Delta m$ is released as energy, $E = \\Delta m\\,c^2$, mostly as kinetic energy of the products.

- **Fission:** a very heavy nucleus splits into two smaller nuclei (plus a few neutrons) whose total mass is less than the original
- **Fusion:** light nuclei combine into a heavier nucleus whose mass is less than the total mass of the nuclei that fused

### Useful Conversion
$$1 \\text{ u} = 931.5 \\text{ MeV/c}^2$$

where 1 u = 1 atomic mass unit = $1.66 \\times 10^{-27}$ kg.
      `
    },
    {
      id: 'mp5-concept-quiz',
      type: 'multiple-choice' as const,
      content: `
**Nuclear Physics Concept Quiz**
      `,
      exercise: {
        questions: [
          {
            question: 'The nucleus $^{56}_{26}\\text{Fe}$ contains:',
            options: [
              '56 protons and 26 neutrons',
              '26 protons and 56 neutrons',
              '26 protons and 30 neutrons',
              '30 protons and 26 neutrons'
            ],
            correctAnswer: 2,
            explanation: '$Z = 26$ protons, $A = 56$ total nucleons. Neutrons $= A - Z = 56 - 26 = 30$.'
          },
          {
            question: 'Two isotopes of an element have:',
            options: [
              'The same number of neutrons but different protons',
              'The same number of protons but different neutrons',
              'The same mass number but different atomic numbers',
              'Different numbers of electrons'
            ],
            correctAnswer: 1,
            explanation: 'Isotopes have the same atomic number $Z$ (same element, same number of protons) but different mass numbers $A$ (different numbers of neutrons).'
          },
          {
            question: 'The strong nuclear force:',
            options: [
              'Acts only between protons in the nucleus',
              'Is always weaker than the electric force',
              'Has infinite range like gravity',
              'Acts between all nucleons and is very short-range'
            ],
            correctAnswer: 3,
            explanation: 'The strong force acts between all nucleon pairs (p-p, p-n, n-n), is about 100× stronger than the EM force at nuclear distances, but drops to effectively zero beyond about $10^{-15}$ m.'
          },
          {
            question: 'The mass of a helium-4 nucleus is less than the combined mass of 2 free protons and 2 free neutrons. The "missing" mass corresponds to:',
            options: [
              'Measurement error in the nucleon masses',
              'The binding energy of the nucleus',
              'The kinetic energy of the bound nucleons',
              'Energy absorbed from the surroundings'
            ],
            correctAnswer: 1,
            explanation: 'The mass defect $\\Delta m$ was converted to binding energy: $E_b = \\Delta m \\cdot c^2$. This energy would need to be supplied to break the nucleus apart into individual nucleons.'
          }
        ]
      }
    },
    {
      id: 'mp5-binding-drill',
      type: 'input-boxes' as const,
      content: `
**Binding Energy Drill**

The mass of a $^{4}_{2}\\text{He}$ nucleus is 4.0015 u. Use $m_p = 1.0073$ u, $m_n = 1.0087$ u, and 1 u = 931.5 MeV/$c^2$.

1) Total mass of 2 free protons + 2 free neutrons (in u, to 4 decimal places)

2) Mass defect $\\Delta m$ (in u, 3 significant figures)

3) Binding energy of $^{4}_{2}\\text{He}$ (in MeV, 3 significant figures)

4) Binding energy of $^{4}_{2}\\text{He}$ in joules, using 1 MeV = $1.6 \\times 10^{-13}$ J (scientific notation like 6.2e-11, 3 significant figures)
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['4.0320', '0.0305', '28.4', '4.54e-12'],
        hint1: 'Total mass $= 2(1.0073) + 2(1.0087)$.',
        hint2: '$\\Delta m = 4.0320 - 4.0015$.',
        hint3: '$E_b = \\Delta m \\times 931.5$ MeV. In joules: multiply by $1.6 \\times 10^{-13}$ J/MeV.',
        explanation: 'Total mass $= 2(1.0073) + 2(1.0087) = 2.0146 + 2.0174 = 4.0320$ u. $\\Delta m = 4.0320 - 4.0015 = 0.0305$ u. $E_b = 0.0305 \\times 931.5 = 28.41 \\approx 28.4$ MeV. In joules: $(28.4)(1.6 \\times 10^{-13}) = 4.54 \\times 10^{-12}$ J. (Use the nucleus mass with bare proton masses; an atomic mass of 4.0026 u includes 2 electrons and would need hydrogen-atom masses instead.)'
      }
    },
    {
      id: 'mp5-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Exit Quiz — Nuclear Physics**
      `,
      exercise: {
        questions: [
          {
            question: 'Splitting a very heavy nucleus into two medium-mass nuclei releases energy because:',
            options: [
              'The products have less total mass than the nucleus',
              'The products have more total mass than the original nucleus',
              'Some neutrons are destroyed and turned into energy',
              'The atom\'s electrons are released as photons'
            ],
            correctAnswer: 0,
            explanation: 'The two product nuclei (and freed neutrons) have less total mass than the original nucleus; that mass difference is released as energy ($E = mc^2$). Nucleon number is conserved, so no neutrons are destroyed.'
          }
        ]
      }
    }
  ]
}
