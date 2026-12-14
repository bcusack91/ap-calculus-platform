export const chemReactionMechanismsPart7Data = {
  topicSlug: 'reaction-mechanisms',
  sections: [
    {
      id: 'rm7-intro',
      type: 'text' as const,
      content: `# 🎓 Synthesis & AP Review

**Part 7 of 7 — Comprehensive Mechanism Problems**

---

### Bringing It All Together

This comprehensive review connects every concept from Parts 1–6 with AP-style problems. The questions are designed to mirror what you'll see on the actual exam — multi-step, multi-concept, and requiring clear written explanations.

> 🔑 **Why this matters:** AP Chemistry exam questions rarely test one concept in isolation — success requires connecting ideas across topics.

---

### What You'll Master in Part 7
- Solving AP-style questions that integrate multiple concepts from this unit
- Writing clear, concise explanations using proper chemistry terminology
- Identifying and avoiding common AP exam traps and mistakes`
    },
    {
      id: 'rm7-key-concepts',
      type: 'text' as const,
      content: `
## 📋 Key Concepts Summary

---

### 🧪 Mechanism Fundamentals

| Concept | Definition |
|---------|-----------|
| Mechanism | Series of **elementary steps** that sum to the overall reaction |
| Molecularity | Number of reactant particles in an elementary step (1, 2, or 3) |
| Elementary rate law | Exponents = stoichiometric coefficients (only for elementary steps!) |

---

### 📌 Species Classification

| Species | How to Identify | Appears in Overall Equation? |
|---------|----------------|------------------------------|
| **Intermediate** | Produced in one step, consumed in another | ❌ No |
| **Catalyst** | Consumed early, regenerated later | ❌ No (but present at start & end) |
| **Transition state** | One per elementary step | ❌ No |

> 💡 **Counting rule:** $n$ steps → $n$ transition states and $n - 1$ intermediates

---

### 🎯 Rate Law Derivation

| Step | Action |
|------|--------|
| 1 | Identify the **RDS** (slowest step = highest $E_a$) |
| 2 | Write its elementary rate law |
| 3 | Eliminate intermediates using the **pre-equilibrium** approximation |

$$\\text{Overall Rate} \\approx \\text{Rate of the slowest step (RDS)}$$

---

### ✅ Validation Checklist

| Test | Requirement |
|------|-------------|
| Steps sum correctly | Elementary steps must add up to the overall equation |
| Rate law matches | Derived rate law must match experimental rate law |
| Not "proven" | A valid mechanism is only **not disproven** — never proven |

$$\\text{Valid mechanism} \\iff \\text{Steps sum correctly} \\; \\textbf{and} \\; \\text{Rate law matches experiment}$$
      `
    },
    {
      id: 'rm7-ap-problem-1',
      type: 'multiple-choice' as const,
      content: `
**AP Problem 1: Mechanism Analysis** 🎯

The decomposition of hydrogen peroxide is catalyzed by iodide ion:

$2\\text{H}_2\\text{O}_2(aq) \\rightarrow 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g)$

Mechanism:
- Step 1: $\\text{H}_2\\text{O}_2 + \\text{I}^- \\rightarrow \\text{IO}^- + \\text{H}_2\\text{O}$ (slow)
- Step 2: $\\text{IO}^- + \\text{H}_2\\text{O}_2 \\rightarrow \\text{I}^- + \\text{H}_2\\text{O} + \\text{O}_2$ (fast)
      `,
      exercise: {
        questions: [
          {
            question: 'The rate law predicted by this mechanism is:',
            options: [
              'rate = k[$H_{2}O_{2}$]$ {}^{2}$',
              'rate = k[$H_{2}O_{2}$][$I^{-}$]',
              'rate = k[$H_{2}O_{2}$][$IO^{-}$]',
              'rate = k[$IO^{-}$][$I^{-}$]'
            ],
            correctAnswer: 1,
            explanation: 'Step 1 is the RDS: rate = $k_{1}$[$H_{2}O_{2}$][$I^{-}$]. No intermediates in this expression. $I^{-}$ appears because it is a catalyst that participates in the slow step.'
          },
          {
            question: 'Identify all intermediates and catalysts:',
            options: [
              'Intermediate: $I^{-}$; Catalyst: $IO^{-}$',
              'Intermediate: $IO^{-}$; Catalyst: $I^{-}$',
              'Intermediate: $H_{2}O_{2}$; Catalyst: $I^{-}$',
              'Intermediate: $IO^{-}$; Catalyst: $H_{2}O$'
            ],
            correctAnswer: 1,
            explanation: '$IO^{-}$ is produced in Step 1 and consumed in Step 2 → intermediate. $I^{-}$ is consumed in Step 1 and regenerated in Step 2 → catalyst.'
          },
          {
            question: 'If [$I^{-}$] is doubled while [$H_{2}O_{2}$] is held constant, the rate will:',
            options: [
              'Stay the same',
              'Double',
              'Quadruple',
              'Be cut in half'
            ],
            correctAnswer: 1,
            explanation: 'Rate = k[$H_{2}O_{2}$][$I^{-}$]. The rate is first order in [$I^{-}$], so doubling [$I^{-}$] doubles the rate.'
          }
        ]
      }
    },
    {
      id: 'rm7-ap-problem-2',
      type: 'input-boxes' as const,
      content: `
**AP Problem 2: Full Mechanism Derivation** 🧮

**Reaction:** $2\\text{NO} + 2\\text{H}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O}$

**Mechanism:**
- Step 1: $2\\text{NO} \\rightleftharpoons \\text{N}_2\\text{O}_2$ (fast, $K_{eq}$)
- Step 2: $\\text{N}_2\\text{O}_2 + \\text{H}_2 \\rightarrow \\text{N}_2\\text{O} + \\text{H}_2\\text{O}$ (slow)
- Step 3: $\\text{N}_2\\text{O} + \\text{H}_2 \\rightarrow \\text{N}_2 + \\text{H}_2\\text{O}$ (fast)

**1)** How many intermediates? (number)

**2)** The rate law from the slow step contains an intermediate. After elimination, the rate law is Rate = $k_{\\text{obs}}$[NO]$ {}^{n}$[$H_{2}$]$ {}^{m}$. What is n? (number)

**3)** What is m? (number)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['2', '2', '1'],
        hint1: '$N_{2}O_{2}$ (produced Step 1, consumed Step 2) and $N_{2}O$ (produced Step 2, consumed Step 3) = 2 intermediates.',
        hint2: 'Step 2: rate = $k_{2}$[$N_{2}O_{2}$][$H_{2}$]. [$N_{2}O_{2}$] = Keq[NO]$ {}^{2}$. Rate = $k_{2}Keq$[NO]$ {}^{2}$[$H_{2}$]. n = 2.',
        hint3: '[$H_{2}$] appears once in the slow step. m = 1.',
        explanation: '1) $N_{2}O_{2}$ and $N_{2}O$ are both intermediates (2 total). 2) Rate = $k_{2}$[$N_{2}O_{2}$][$H_{2}$] → [$N_{2}O_{2}$] = Keq[NO]$ {}^{2}$ → Rate = $k_{\\text{obs}}$[NO]$ {}^{2}$[$H_{2}$]. n = 2. 3) m = 1. Overall third order.'
      }
    },
    {
      id: 'rm7-ap-problem-3',
      type: 'multiple-choice' as const,
      content: `
**AP Problem 3: Energy Diagram Interpretation** 🎯

An energy diagram for a two-step mechanism shows:
- First peak is higher than the second peak
- A valley between the peaks (intermediate)
- Products are lower than reactants
      `,
      exercise: {
        questions: [
          {
            question: 'Which step is the rate-determining step?',
            options: [
              'Step 1 (first peak is higher)',
              'Step 2 (the last step limits the rate)',
              'Both steps equally',
              'Cannot determine from the diagram'
            ],
            correctAnswer: 0,
            explanation: 'The RDS is the step with the highest activation energy barrier, not necessarily the last step. The first peak is higher, so Step 1 has the larger Ea and is the RDS.'
          },
          {
            question: 'The overall reaction is:',
            options: [
              'Endothermic',
              'Exothermic',
              'Thermoneutral (ΔH = 0)',
              'Cannot determine'
            ],
            correctAnswer: 1,
            explanation: 'Products are lower in energy than reactants → ΔH < 0 → exothermic.'
          },
          {
            question: 'Adding a catalyst would:',
            options: [
              'Lower both peaks',
              'Raise the energy of the valley',
              'Lower only the first peak',
              'Move the products to lower energy'
            ],
            correctAnswer: 0,
            explanation: 'A catalyst provides a new pathway with lower activation barriers, so both peaks (transition states) would be lower. The reactant and product energies do not change, so ΔH stays the same.'
          }
        ]
      }
    },
    {
      id: 'rm7-dropdown-synthesis',
      type: 'dropdown-select' as const,
      content: `
**Comprehensive Review** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'A species that is consumed in Step 1 and regenerated in Step 3 is a(n)',
            options: ['intermediate', 'catalyst', 'product', 'reactant']
          },
          {
            label: 'The order of a reaction can be fractional when the mechanism involves',
            options: ['a slow termolecular step', 'a pre-equilibrium with dissociation', 'only one elementary step', 'a catalyst in the slow step']
          },
          {
            label: 'If experimental rate law is rate = k[A] but a proposed mechanism predicts rate = k[A]$ {}^{2}$, the mechanism is',
            options: ['valid', 'invalid', 'uncertain', 'proven correct']
          },
          {
            label: 'For a 4-step mechanism, the energy diagram has',
            options: ['4 peaks and 4 valleys', '4 peaks and 3 valleys', '3 peaks and 4 valleys', '4 peaks and 0 valleys']
          }
        ],
        correctAnswers: ['catalyst', 'a pre-equilibrium with dissociation', 'invalid', '4 peaks and 3 valleys'],
        hint1: 'Consumed then regenerated = catalyst. Produced then consumed = intermediate.',
        hint2: 'e.g., $X_{2}$ ⇌ 2X gives [X] ∝ [$X_{2}$]^(1/2).',
        hint3: 'If predicted ≠ experimental, the mechanism is invalid.',
        explanation: 'Consumed and regenerated = catalyst. Fractional orders from dissociation equilibria. Rate law mismatch = invalid mechanism. n steps = n peaks, (n−1) valleys.'
      }
    },
    {
      id: 'rm7-challenge',
      type: 'input-boxes' as const,
      content: `
**Challenge Problem** 🧮

**Reaction:** $\\text{A} + 2\\text{B} + \\text{C} \\rightarrow \\text{D} + \\text{E}$

**Experimental rate law:** Rate = $k[\\text{A}][\\text{B}]^2$

A student proposes:
- Step 1: $\\text{A} + \\text{B} \\rightarrow \\text{F}$ (slow)
- Step 2: $\\text{F} + \\text{B} \\rightarrow \\text{G}$ (fast)
- Step 3: $\\text{G} + \\text{C} \\rightarrow \\text{D} + \\text{E}$ (fast)

**1)** Does the mechanism sum to the overall reaction? (yes or no)

**2)** The rate law from Step 1 is rate = k[A][B]. Does this match the experimental rate law rate = k[A][B]$ {}^{2}$? (yes or no)

**3)** Is this proposed mechanism valid? (yes or no)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['yes', 'no', 'no'],
        hint1: 'A + B + F + B + G + C → F + G + D + E. Cancel F and G: A + 2B + C → D + E. Matches overall ✓.',
        hint2: 'Step 1: rate = k[A][B]. Experimental: rate = k[A][B]$ {}^{2}$. These are different (first order vs second order in B).',
        hint3: 'Criterion 1 (sum) ✓ but Criterion 2 (rate law) ✗. Mechanism is invalid.',
        explanation: '1) Steps sum correctly ✓. 2) Predicted rate = k[A][B] but experimental = k[A][B]$ {}^{2}$ → mismatch ✗. 3) Since Criterion 2 fails, the mechanism is invalid. A valid mechanism would need [B] to appear twice in the rate expression.'
      }
    },
    {
      id: 'rm7-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Reaction Mechanisms** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'Which statement best describes the relationship between mechanisms and rate laws?',
            options: [
              'A matching rate law proves the mechanism is correct',
              'A valid mechanism must predict the experimental rate law',
              'The rate law and the mechanism are independent',
              'The rate law is set by the fastest elementary step'
            ],
            correctAnswer: 1,
            explanation: 'A valid mechanism must predict a rate law that matches experiment (Criterion 2). However, a matching rate law does not prove the mechanism — it only shows consistency. The rate law comes from the slowest step, not the fastest.'
          },
          {
            question: 'On the AP exam, you are given a mechanism and asked to derive the rate law. Your first step should be:',
            options: [
              'Add all the steps to get the overall equation',
              'Identify the rate-determining step',
              'Cancel the intermediates from each step',
              'Write the equilibrium expression for step 1'
            ],
            correctAnswer: 1,
            explanation: 'The first and most important step is to identify the RDS (slow step), because the overall rate law comes from the RDS. Then check for intermediates and eliminate them if needed.'
          }
        ]
      }
    }
  ]
}
