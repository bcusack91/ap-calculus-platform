import { equilibriumRatesFig } from './chem-figures'

export const chemIntroEquilibriumPart1Data = {
  topicSlug: 'intro-equilibrium',
  sections: [
    {
      id: 'ie1-intro',
      type: 'text' as const,
      content: `# ⚖️ Dynamic Equilibrium

**Part 1 of 7 — Forward and Reverse Rates**

---

### Topics in This Part

| Section |
|---------|
| ⚗️ Reversible Reactions |
| What "Dynamic" Means |
| ⏱️ Rates Over Time |
| Before Equilibrium |
| At Equilibrium |

> 🔑 **Key Concept:** Mastering this material will strengthen your foundation for both the AP Chemistry exam and more advanced chemistry topics.

---

### What You'll Master in Part 1
- Understanding the core concepts covered in Part 1
- Applying these ideas to solve practice problems
- Building toward AP exam readiness for this topic`
    },
    {
      id: 'ie1-reversible-reactions',
      type: 'text' as const,
      content: `
## ⚗️ Reversible Reactions

Consider the reaction:

$$\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\,\\text{NO}_2(g)$$

- The **forward reaction**: $N_{2}O_{4}$ decomposes into $NO_{2}$
- The **reverse reaction**: $NO_{2}$ molecules recombine to form $N_{2}O_{4}$

Initially, only the forward reaction occurs. As products build up, the reverse reaction begins and accelerates. Eventually, both reactions proceed at the **same rate**.


---

### What "Dynamic" Means

At equilibrium:
- Both forward and reverse reactions **continue to occur**
- There is no **net** change in concentrations
- The system is NOT static — it is constantly reacting in both directions

This is why we call it **dynamic** equilibrium.

> 🔑 **Key Concept:** Dynamic equilibrium means both forward and reverse reactions continue at equal rates — the system is NOT static, it is constantly reacting.
      `
    },
    {
      id: 'ie1-rate-graph',
      figure: equilibriumRatesFig,
      type: 'text' as const,
      content: `
## ⏱️ Rates Over Time

### Before Equilibrium

| Time Period | Forward Rate | Reverse Rate | Net Change |
|-------------|-------------|--------------|------------|
| $t = 0$ | Maximum | Zero | Products forming rapidly |
| Early | Decreasing | Increasing | Products still forming |
| Approaching eq. | Converging | Converging | Slowing net change |


---

### At Equilibrium

$$\\boxed{\\text{Rate}_{\\text{forward}} = \\text{Rate}_{\\text{reverse}}}$$

- Concentrations of reactants and products remain **constant** (not necessarily equal!)
- The ratio $[\\text{products}]/[\\text{reactants}]$ stays fixed at a given temperature


---

> ⚠️ **Common Misconception:** Equilibrium does **NOT** mean the reaction has stopped, that concentrations of reactants and products are equal, or that nothing is happening. It means the rates are balanced so there is no **net** change.
      `
    },
    {
      id: 'ie1-concept-check',
      type: 'multiple-choice' as const,
      content: `
**Concept Check — Dynamic Equilibrium** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'At dynamic equilibrium, which statement is true?',
            options: [
              'The forward reaction has stopped completely',
              'The concentrations of reactants and products are equal',
              'Forward and reverse rates are equal',
              'Only the reverse reaction is still occurring'
            ],
            correctAnswer: 2,
            explanation: 'At dynamic equilibrium, both reactions continue to occur but at the same rate, resulting in no net change in concentrations. The concentrations are constant but NOT necessarily equal.'
          },
          {
            question: 'Which observation indicates a system has reached equilibrium?',
            options: ['All reactants have been consumed', 'The color of the solution stops changing', 'The forward and reverse reactions stop', 'Reactant and product concentrations become equal'],
            correctAnswer: 1,
            explanation: 'Any observable property (color, pressure, etc.) becoming constant over time can indicate equilibrium. A stable color signals that concentrations are no longer changing; the forward and reverse reactions continue at equal rates, and concentrations need not be equal.'
          },
          {
            question: 'A sealed container holds $N_{2}O_{4}$ and $NO_{2}$ at equilibrium. If you could tag individual molecules, you would observe:',
            options: [
              'No molecules changing identity once equilibrium is reached',
              'Only $N_{2}O_{4}$ splitting, faster than it re-forms',
              'Only $NO_{2}$ combining, since splitting has ended',
              '$N_{2}O_{4}$ splitting and $NO_{2}$ combining at equal rates'
            ],
            correctAnswer: 3,
            explanation: 'Dynamic equilibrium means both forward ($N_{2}O_{4}$ → 2 $NO_{2}$) and reverse (2 $NO_{2}$ → $N_{2}O_{4}$) reactions continue. Individual molecules constantly interconvert, but the overall amounts stay the same.'
          }
        ]
      }
    },
    {
      id: 'ie1-characteristics',
      type: 'text' as const,
      content: `
## ⚖️ Conditions for Equilibrium

For a system to reach equilibrium, several conditions must be met:

<div class="my-8 rounded-2xl border border-sky-200/80 dark:border-sky-700/60 bg-gradient-to-br from-sky-50 via-white to-indigo-50 dark:from-sky-950/30 dark:via-gray-900 dark:to-indigo-950/30 p-6 shadow-lg">
  <p class="m-0 text-base md:text-lg font-semibold text-sky-900 dark:text-sky-100">
    Quick frame: equilibrium is about stable macroscopic behavior, not a stopped reaction.
  </p>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-8">
  <div class="rounded-2xl border border-emerald-200 dark:border-emerald-700/60 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 p-5 shadow-md">
    <h3 class="mt-0 mb-2 text-xl font-extrabold text-emerald-900 dark:text-emerald-100">1) Closed System</h3>
    <p class="mb-2 text-emerald-900/90 dark:text-emerald-100/90">No matter enters or leaves (energy transfer can still occur).</p>
    <p class="mb-0 text-emerald-900 dark:text-emerald-100"><strong>Key idea:</strong> if matter escapes, concentrations cannot stabilize.</p>
  </div>

  <div class="rounded-2xl border border-violet-200 dark:border-violet-700/60 bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/30 dark:to-fuchsia-950/30 p-5 shadow-md">
    <h3 class="mt-0 mb-2 text-xl font-extrabold text-violet-900 dark:text-violet-100">2) Reversible Reaction</h3>
    <p class="mb-0 text-violet-900 dark:text-violet-100">The process must proceed in both directions so forward and reverse rates can eventually match.</p>
  </div>

  <div class="rounded-2xl border border-amber-200 dark:border-amber-700/60 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 p-5 shadow-md">
    <h3 class="mt-0 mb-2 text-xl font-extrabold text-amber-900 dark:text-amber-100">3) Constant Temperature</h3>
    <p class="mb-0 text-amber-900 dark:text-amber-100">Temperature must stay fixed. Changing temperature shifts the equilibrium position.</p>
  </div>

  <div class="rounded-2xl border border-rose-200 dark:border-rose-700/60 bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-950/30 dark:to-red-950/30 p-5 shadow-md">
    <h3 class="mt-0 mb-2 text-xl font-extrabold text-rose-900 dark:text-rose-100">4) Sufficient Time</h3>
    <p class="mb-0 text-rose-900 dark:text-rose-100">Some systems equilibrate in milliseconds; others require hours or days.</p>
  </div>
</div>

### Recognizing Equilibrium

You know a system is at equilibrium when:
- All macroscopic properties (concentration, pressure, color, pH) remain **constant**
- The system is **closed**
- The reaction is **reversible**

> 💡 **Tip:** On the AP exam, look for phrases like "constant concentration," "no further change," or "sealed container" as clues that a system is at equilibrium.
      `
    },
    {
      id: 'ie1-dropdown-check',
      type: 'dropdown-select' as const,
      content: `
**Equilibrium Conditions** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'At equilibrium, the concentrations of reactants and products are',
            options: ['always equal to each other', 'constant, not always equal', 'zero for the limiting reactant', 'still steadily increasing']
          },
          {
            label: 'A system at equilibrium requires a',
            options: ['closed system', 'open system', 'constant pressure', 'catalyst']
          },
          {
            label: 'The word "dynamic" in dynamic equilibrium means',
            options: ['the reaction has stopped', 'concentrations keep changing', 'both reactions still occur', 'energy is still being released']
          },
          {
            label: 'If you open a container of a gaseous equilibrium to the atmosphere, the system',
            options: ['stays at equilibrium', 'is no longer at equilibrium', 'reaches a new equilibrium instantly', 'reverses direction']
          }
        ],
        correctAnswers: [
          'constant, not always equal',
          'closed system',
          'both reactions still occur',
          'is no longer at equilibrium'
        ],
        hint1: 'Equilibrium means no net change, not that amounts are the same.',
        hint2: 'Equilibrium requires that no matter enters or leaves.',
        hint3: 'Opening the container allows gases to escape — the system is no longer closed.',
        explanation: 'At equilibrium, concentrations are constant but can be very different from each other. The system must be closed (no matter exchange). "Dynamic" means reactions continue in both directions. Opening the system breaks the closed-system requirement.'
      }
    },
    {
      id: 'ie1-input-practice',
      type: 'input-boxes' as const,
      content: `
**Equilibrium Practice** 🧮

Consider the reaction: $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\,\\text{HI}(g)$

At a certain temperature, the following data are collected at equilibrium:

| Species | Concentration (M) |
|---------|-------------------|
| $H_{2}$ | 0.10 |
| $I_{2}$ | 0.20 |
| HI | 0.40 |

**1)** What is the rate of the forward reaction compared to the reverse reaction at equilibrium? (Enter "greater", "less" or "equal")

**2)** If the forward reaction rate is $2.0 \\times 10^{-3}$ M/s, what is the reverse reaction rate in M/s? (Enter as a decimal, e.g. 0.035)

**3)** Is the concentration of HI changing at equilibrium? (Enter "yes" or "no")

*Round all answers to 3 significant figures.*
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['equal', '0.002', 'no'],
        hint1: 'At equilibrium, the forward and reverse rates are always...',
        hint2: 'If the forward rate equals the reverse rate, what must the reverse rate be?',
        hint3: 'At equilibrium, all concentrations are constant.',
        explanation: '1) At equilibrium, forward rate = reverse rate (by definition). 2) Since the rates are equal at equilibrium, reverse rate = $2.0 \\times 10^{-3}$ M/s = 0.002 M/s. 3) No — concentrations do not change at equilibrium.'
      }
    },
    {
      id: 'ie1-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Dynamic Equilibrium** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A reaction reaches equilibrium in a sealed flask. Which is true?',
            options: [
              'The amounts of reactants and products must be equal',
              'The forward reaction rate exceeds the reverse rate',
              'Both reactions continue at equal rates',
              'All chemical change has ceased at the molecular level'
            ],
            correctAnswer: 2,
            explanation: 'At equilibrium, forward rate = reverse rate. Both reactions continue (dynamic), but there is no net change in concentrations.'
          },
          {
            question: 'Which of the following is NOT a requirement for chemical equilibrium?',
            options: [
              'The system must be closed to matter',
              'The reaction must be reversible',
              'Reactant and product concentrations must be equal',
              'The temperature must be constant'
            ],
            correctAnswer: 2,
            explanation: 'Equilibrium does NOT require equal concentrations. It only requires that concentrations be constant (no net change). The system must be closed, the reaction reversible, and the temperature constant.'
          }
        ]
      }
    }
  ]
}
