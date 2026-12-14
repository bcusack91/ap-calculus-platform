import { indicatorChoiceFig } from './chem-figures'

export const chemAcidBaseTitrationsPart5Data = {
  topicSlug: 'acid-base-titrations',
  sections: [
    {
      id: 'at5-intro',
      type: 'text' as const,
      content: `# 🎨 Acid-Base Indicators

**Part 5 of 7 — Choosing the Right Indicator**

---

### Indicator Selection at a Glance

| Indicator | Color Change | pH Range | Best For |
|-----------|-------------|----------|----------|
| Methyl orange | Red → Yellow | 3.1–4.4 | Strong base titrating strong acid |
| Bromothymol blue | Yellow → Blue | 6.0–7.6 | Strong-strong titrations |
| Phenolphthalein | Colorless → Pink | 8.2–10.0 | Weak acid–strong base |
| Alizarin yellow R | Yellow → Red | 10.1–12.0 | Very basic equivalence points |

> 🔑 **Why this matters:** Choosing the wrong indicator gives a false endpoint — the AP exam tests whether you can match an indicator's range to the equivalence point pH.

---

### What You'll Master in Part 5
- Understanding how indicators work as weak acids that change color
- Matching indicator pH range to the equivalence point pH
- Comparing indicators to pH meters for accuracy`
    },
    {
      id: 'at5-how-indicators-work',
      type: 'text' as const,
      content: `
## 🔧 How Indicators Work

An indicator ($HIn$) is itself a weak acid with different colored forms:

$$HIn(aq) \\rightleftharpoons H^+(aq) + In^-(aq)$$

$$\\text{Color A} \\quad\\quad\\quad\\quad\\quad \\text{Color B}$$


---

### Color Change Rules

- **Acidic solution** ($[H^+]$ high): Equilibrium shifts left → $HIn$ form dominates → **Color A**
- **Basic solution** ($[H^+]$ low): Equilibrium shifts right → $In^-$ form dominates → **Color B**
- **Transition range**: Both forms present → intermediate color


---

### The Transition Range

The indicator changes color when:

$$\\frac{[In^-]}{[HIn]} = \\frac{1}{10} \\text{ to } \\frac{10}{1}$$

Using Henderson-Hasselbalch for the indicator:

$$\\boxed{pH = pK_{In} \\pm 1}$$

The indicator changes color over approximately **2 pH units** centered on its $pK_{In}$.

> 🔑 **Key Rule:** An indicator is useful when its $pK_{In}$ is close to the equivalence point pH.
      `
    },
    {
      id: 'at5-common-indicators',
      figure: indicatorChoiceFig,
      type: 'text' as const,
      content: `
## 📌 Common Indicators

| Indicator | $pK_{In}$ | pH Range | Acid Color | Base Color |
|-----------|----------|----------|------------|------------|
| Thymol blue | 1.7 | 1.2 – 2.8 | Red | Yellow |
| Methyl orange | 3.4 | 3.1 – 4.4 | Red | Yellow |
| Methyl red | 5.0 | 4.4 – 6.2 | Red | Yellow |
| Bromothymol blue | 7.1 | 6.0 – 7.6 | Yellow | Blue |
| Phenolphthalein | 9.1 | 8.2 – 10.0 | Colorless | Pink |
| Alizarin yellow | 11.0 | 10.1 – 12.0 | Yellow | Red |


---

### Choosing the Right Indicator

**Match the indicator range to the equivalence point pH!**

> ⚠️ **Common AP Error:** Students pick phenolphthalein for every titration. It only works when equivalence pH is 8–10 (weak acid + strong base).

| Titration Type | Equivalence pH | Best Indicator |
|---------------|----------------|----------------|
| Strong acid + Strong base | 7 | Bromothymol blue |
| Weak acid + Strong base | 8 – 10 | Phenolphthalein |
| Strong acid + Weak base | 3 – 5 | Methyl orange or methyl red |
      `
    },
    {
      id: 'at5-concept-quiz',
      type: 'multiple-choice' as const,
      content: `
**Indicator Concepts** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'For titrating $CH_3COOH$ with $NaOH$ (equivalence pH ≈ 8.7), the best indicator is:',
            options: [
              'Methyl orange (range 3.1 – 4.4)',
              'Bromothymol blue (range 6.0 – 7.6)',
              'Phenolphthalein (range 8.2 – 10.0)',
              'Methyl red (range 4.4 – 6.2)'
            ],
            correctAnswer: 2,
            explanation: 'The equivalence point is at pH ≈ 8.7 (basic because $A^-$ hydrolyzes). Phenolphthalein changes color in the range 8.2 – 10.0, which includes pH 8.7. The other indicators change too early.'
          },
          {
            question: 'An indicator with $pK_{In} = 5.0$ changes color in which pH range?',
            options: [
              'pH 3 – 5',
              'pH 4 – 6',
              'pH 5 – 7',
              'pH 5 only'
            ],
            correctAnswer: 1,
            explanation: 'The transition range is $pK_{In} \\pm 1 = 5.0 \\pm 1 = 4.0$ to $6.0$.'
          },
          {
            question: 'Why would phenolphthalein be a poor choice for titrating $NH_3$ with $HCl$?',
            options: [
              'Its range (8.2–10.0) is below the equivalence pH, which is near 11',
              'Its range (8.2–10.0) is far above the equivalence pH (~5)',
              'It works only for strong acid–strong base titrations, never weak bases',
              'It changes color too slowly to mark a sharp equivalence point'
            ],
            correctAnswer: 1,
            explanation: 'The equivalence point of $NH_3 + HCl$ is at pH ≈ 5 (acidic — $NH_4^+$ hydrolyzes). Phenolphthalein changes at pH 8.2–10.0, far above the equivalence point, so it would change color early. Methyl red or methyl orange would be better. The equivalence pH of a weak base–strong acid titration is below 7, not near 11.'
          }
        ]
      }
    },
    {
      id: 'at5-practice',
      type: 'dropdown-select' as const,
      content: `
**Indicator Selection Practice** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'For $HCl + NaOH$ (equivalence pH = 7), the indicator whose range brackets the equivalence pH is',
            options: ['methyl orange', 'bromothymol blue', 'phenolphthalein', 'alizarin yellow']
          },
          {
            label: 'For $HCOOH + NaOH$ (equivalence pH ≈ 8.4), use',
            options: ['methyl orange', 'methyl red', 'phenolphthalein', 'bromothymol blue']
          },
          {
            label: 'For $NH_3 + HCl$ (equivalence pH ≈ 5.1), use',
            options: ['phenolphthalein', 'alizarin yellow', 'methyl red', 'thymol blue']
          },
          {
            label: 'Phenolphthalein is colorless in',
            options: ['acidic solution', 'basic solution', 'neutral solution only', 'all solutions']
          }
        ],
        correctAnswers: ['bromothymol blue', 'phenolphthalein', 'methyl red', 'acidic solution'],
        hint1: 'Bromothymol blue range (6.0-7.6) brackets pH 7.',
        hint2: 'Phenolphthalein range (8.2-10.0) brackets pH 8.4.',
        hint3: 'Methyl red range (4.4-6.2) brackets pH 5.1.',
        explanation: 'Match indicator range to equivalence pH. Bromothymol blue for pH 7, phenolphthalein for pH 8-9, methyl red for pH 5. Phenolphthalein is colorless in acid (its $HIn$ form), pink in base ($In^-$ form).'
      }
    },
    {
      id: 'at5-ph-meter',
      type: 'text' as const,
      content: `
## 📌 pH Meters vs. Indicators

### Advantages of pH Meters

- Continuous pH readings throughout the titration
- More precise than indicators
- Can identify the exact equivalence point
- Can generate a complete titration curve
- No color interpretation needed


---

### When Indicators Are Still Used

- Quick, inexpensive field tests
- Visual demonstration in teaching
- When a pH meter is not available
- For routine quality control with known endpoints


---

### Finding Equivalence with a pH Meter

Plot pH vs. volume. The equivalence point is at the **inflection point** — where the curve is steepest (maximum $\\Delta pH/\\Delta V$).

Alternatively, plot the **first derivative** ($\\Delta pH/\\Delta V$ vs. $V$). The equivalence point is at the **peak** of this graph.

> 💡 **Tip:** On the AP exam, a pH meter graph with a clear inflection point is a strong clue to identify the equivalence volume.
      `
    },
    {
      id: 'at5-input-drill',
      type: 'input-boxes' as const,
      content: `
**Indicator Calculations** 🧮

**1)** An indicator has $K_{In} = 1.0 \\times 10^{-7}$. What is its $pK_{In}$?

**2)** What is the lower limit of its transition range? (3 significant figures)

**3)** What is the upper limit of its transition range? (3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['7', '6.0', '8.0'],
        hint1: '$pK_{In} = -\\log(K_{In})$.',
        hint2: 'Lower = $pK_{In} - 1$.',
        hint3: 'Upper = $pK_{In} + 1$.',
        explanation: '1) $pK_{In} = -\\log(1.0 \\times 10^{-7}) = 7.0$. 2) $7.0 - 1 = 6.0$. 3) $7.0 + 1 = 8.0$. This indicator transitions between pH 6.0 and 8.0.'
      }
    },
    {
      id: 'at5-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Indicators** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A student titrates a weak acid with $NaOH$ using methyl orange (range 3.1-4.4). The color changes before the equivalence point is reached. This means:',
            options: [
              'The indicator was appropriate, since any color change marks equivalence',
              'It changed too early, since equivalence is well above pH 4.4',
              'The acid must have been strong, which reaches equivalence earlier',
              'More indicator was needed to shift the color change to equivalence'
            ],
            correctAnswer: 1,
            explanation: 'For weak acid + strong base, equivalence pH > 7. Methyl orange changes at pH 3-4, which is in the buffer region (before equivalence). The student would underestimate the volume needed. Phenolphthalein would be more appropriate.'
          },
          {
            question: 'At the endpoint when using phenolphthalein, the solution has just turned faint pink. This means:',
            options: [
              'pH is about 8.2, the bottom of its range',
              'pH is exactly 7, the equivalence point',
              'pH is about 14, as all acid is gone',
              'pH is about 10, the top of its range'
            ],
            correctAnswer: 0,
            explanation: 'Phenolphthalein is colorless below pH ≈ 8.2 and turns pink above it. The first appearance of faint pink indicates the pH has just entered the transition range at about pH 8.2; by pH 10 the solution is deep pink.'
          }
        ]
      }
    }
  ]
}
