import { coffeeCupFig } from './chem-figures'

export const chemEnthalpyCalorimetryPart3Data = {
  topicSlug: 'enthalpy-calorimetry',
  sections: [
    {
      id: 'eh3-intro',
      type: 'text' as const,
      content: `# ☕ Calorimetry — Measuring Heat

**Part 3 of 7 — q = mcΔT and the Coffee-Cup Calorimeter**

---

### Topics in This Part

| Section |
|---------|
| 📌 The Heat Equation |
| Specific Heat Capacity |
| 📌 The Coffee-Cup Calorimeter |
| How It Works |
| Key Assumptions |

> 🔑 **Key Concept:** Mastering this material will strengthen your foundation for both the AP Chemistry exam and more advanced chemistry topics.

---

### What You'll Master in Part 3
- Understanding the core concepts covered in Part 3
- Applying these ideas to solve practice problems
- Building toward AP exam readiness for this topic`
    },
    {
      id: 'eh3-heat-equation',
      type: 'text' as const,
      content: `
## 📌 The Heat Equation

$$\\boxed{q = mc\\Delta T}$$

| Symbol | Meaning | Common Units |
|--------|---------|-------------|
| $q$ | Heat absorbed or released | J or kJ |
| $m$ | Mass of substance | g |
| $c$ | Specific heat capacity | J/(g·°C) |
| $\\Delta T$ | Change in temperature ($T_f - T_i$) | °C or K |


---

### Specific Heat Capacity

The specific heat capacity is the amount of heat required to raise the temperature of **1 gram** of a substance by **1°C**.

| Substance | $c$ [J/(g·°C)] |
|-----------|----------------|
| Water (liquid) | 4.184 |
| Ice | 2.09 |
| Steam | 2.01 |
| Aluminum | 0.897 |
| Iron | 0.449 |
| Copper | 0.385 |

Water has an unusually **high** specific heat, meaning it can absorb a lot of heat with only a small temperature change. This is why water is used as a coolant and why coastal climates are moderate.
      `
    },
    {
      id: 'eh3-coffee-cup',
      figure: coffeeCupFig,
      type: 'text' as const,
      content: `
## 📌 The Coffee-Cup Calorimeter

A simple calorimeter made from a **Styrofoam cup** with a lid and thermometer.


---

### How It Works

1. Measure the initial temperature of the solution
2. Mix the reactants in the cup
3. Record the maximum (or minimum) temperature reached
4. Calculate $q$ for the solution using $q = mc\\Delta T$


---

### Key Assumptions

- The calorimeter is perfectly **insulated** (no heat escapes)
- The solution has the same density and specific heat as **pure water** ($c = 4.184$ J/(g·°C), $d = 1.00$ g/mL)
- All heat from the reaction goes into the solution


---

### Important Sign Convention

$$\\boxed{q_{\\text{rxn}} = -q_{\\text{solution}}}$$

If the solution **warms up** ($q_{\\text{solution}} > 0$), the reaction is **exothermic** ($q_{\\text{rxn}} < 0$).

> ⚠️ **Common AP Mistake:** Don’t forget the negative sign! $q_{\\text{rxn}}$ and $q_{\\text{solution}}$ always have opposite signs.


---

### Constant Pressure

A coffee-cup calorimeter operates at **constant pressure** (open to the atmosphere), so:

$$q_p = \\Delta H$$
      `
    },
    {
      id: 'eh3-example-walkthrough',
      type: 'text' as const,
      content: `
## 🧪 Worked Example — Coffee-Cup Calorimetry

> **Problem:** When 50.0 mL of 1.00 M HCl is mixed with 50.0 mL of 1.00 M NaOH in a coffee-cup calorimeter, the temperature rises from 22.0°C to 28.9°C. Calculate $\\Delta H$ per mole of water formed.

### Given

| Quantity | Value |
|----------|-------|
| Volume of HCl | 50.0 mL of 1.00 M |
| Volume of NaOH | 50.0 mL of 1.00 M |
| $T_i$ | 22.0°C |
| $T_f$ | 28.9°C |
| $c_{\\text{water}}$ | 4.184 J/(g·°C) |
| $d_{\\text{solution}}$ | 1.00 g/mL |

---

### Step-by-Step Solution

| Step | Action | Calculation | Result |
|------|--------|-------------|--------|
| 1 | Mass of solution | $100.0 \\text{ mL} \\times 1.00 \\text{ g/mL}$ | 100.0 g |
| 2 | Temperature change | $28.9 - 22.0$ | $\\Delta T = 6.9°\\text{C}$ |
| 3 | Heat absorbed by solution | $(100.0)(4.184)(6.9)$ | $q_{\\text{sol}} = 2887 \\text{ J} = 2.89 \\text{ kJ}$ |
| 4 | Heat of reaction | $-q_{\\text{solution}}$ | $q_{\\text{rxn}} = -2.89 \\text{ kJ}$ |
| 5 | Moles of water formed | $0.0500 \\text{ L} \\times 1.00 \\text{ M}$ | 0.0500 mol |
| 6 | $\\Delta H$ per mole | $-2.89 / 0.0500$ | $\\Delta H = -57.8 \\text{ kJ/mol}$ |

> 🔑 **Result:** $\\Delta H = -57.8$ kJ/mol. The accepted value is $-55.8$ kJ/mol — our measurement is close! The negative sign confirms the reaction is **exothermic**.
      `
    },
    {
      id: 'eh3-concept-quiz',
      type: 'multiple-choice' as const,
      content: `
**Calorimetry Concept Quiz** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In a coffee-cup calorimeter, the temperature increases. This means the reaction is:',
            options: [
              'Endothermic',
              'Exothermic',
              'At equilibrium',
              'Cannot be determined'
            ],
            correctAnswer: 1,
            explanation: 'If the temperature increases, the solution absorbed heat. Since $q_{\\text{rxn}} = -q_{\\text{solution}}$, the reaction released heat (exothermic).'
          },
          {
            question: 'Why is water commonly used in calorimeters?',
            options: [
              'It is transparent, so reactions can be watched',
              'It has a high specific heat capacity',
              'It speeds up most reactions dissolved in it',
              'It conducts heat to the surroundings quickly'
            ],
            correctAnswer: 1,
            explanation: 'Water\'s high, precisely known specific heat (4.184 J/g·°C) lets it absorb a lot of heat with only a modest temperature change, and because c is known so well, $q = mc\\Delta T$ can be calculated accurately. A good calorimeter should lose as little heat to the surroundings as possible.'
          },
          {
            question: 'A coffee-cup calorimeter measures enthalpy because it operates at:',
            options: [
              'Constant volume',
              'Constant temperature',
              'Constant pressure',
              'Constant entropy'
            ],
            correctAnswer: 2,
            explanation: 'A coffee-cup calorimeter is open to the atmosphere, so it operates at constant pressure. At constant pressure, $q_p = \\Delta H$.'
          }
        ]
      }
    },
    {
      id: 'eh3-calculation-drill',
      type: 'input-boxes' as const,
      content: `
**Calorimetry Calculations** 🧮

**1)** How much heat is needed to raise the temperature of 200.0 g of water from 20.0°C to 45.0°C? (answer in kJ, to 3 significant figures; $c_{\\text{water}} = 4.184$ J/(g·°C))

**2)** A 50.0 g piece of metal at 95.0°C is placed in 150.0 g of water at 20.0°C. The final temperature is 23.0°C. What is the specific heat of the metal? (in J/(g·°C), to 3 significant figures)

**3)** When 100.0 mL of 0.500 M HCl and 100.0 mL of 0.500 M NaOH are mixed, the temperature rises by 3.4°C. What is $q_{\\text{rxn}}$ in kJ? (to 3 significant figures, include sign)
      `,
      exercise: {
        questions: [{ question: '(1)', answer: '20.9', acceptableAnswers: ['20.9', '20.92'] }, { question: '(2)', answer: '0.523', acceptableAnswers: ['0.523', '0.52'] }, { question: '(3)', answer: '-2.85', acceptableAnswers: ['-2.85', '-2.845'] }],
        hint1: '$q = mc\\Delta T = (200.0)(4.184)(25.0)$. Convert J to kJ.',
        hint2: 'Heat lost by metal = heat gained by water. $m_{\\text{metal}} c_{\\text{metal}} \\Delta T_{\\text{metal}} = m_{\\text{water}} c_{\\text{water}} \\Delta T_{\\text{water}}$',
        hint3: '$q_{\\text{solution}} = mc\\Delta T = (200.0)(4.184)(3.4)$. Then $q_{\\text{rxn}} = -q_{\\text{solution}}$.',
        explanation: '1) $q = (200.0)(4.184)(25.0) = 20920$ J $= 20.9$ kJ. 2) Heat lost by metal = heat gained by water, with $\\Delta T_{\\text{metal}} = 95.0 - 23.0 = 72.0$ and $\\Delta T_{\\text{water}} = 23.0 - 20.0 = 3.0$: $(50.0)(c)(72.0) = (150.0)(4.184)(3.0)$, so $c = 1882.8/3600 = 0.523$ J/(g·°C). 3) $q_{\\text{sol}} = (200.0)(4.184)(3.4) = 2845$ J $= 2.85$ kJ. $q_{\\text{rxn}} = -2.85$ kJ.'
      }
    },
    {
      id: 'eh3-dropdown-practice',
      type: 'dropdown-select' as const,
      content: `
**Calorimetry Concepts** 🔽
      `,
      exercise: {
        dropdowns: [
          {
            label: 'In the equation q = mcΔT, the "c" stands for',
            options: ['concentration', 'specific heat capacity', 'heat capacity', 'calorimeter constant']
          },
          {
            label: 'If a reaction causes the calorimeter temperature to DECREASE, the reaction is',
            options: ['exothermic', 'endothermic', 'thermoneutral', 'reversible']
          },
          {
            label: 'The relationship between $q_{\\text{rxn}}$ and $q_{\\text{solution}}$ is',
            options: ['they are equal', '$q_{\\text{rxn}}$ = -$q_{\\text{solution}}$', '$q_{\\text{rxn}}$ = 2q_solution', 'they are unrelated']
          },
          {
            label: 'The main assumption in coffee-cup calorimetry is that',
            options: ['no heat escapes the cup', 'the reaction is fast', 'the cup absorbs most of the heat', 'temperature is constant']
          }
        ],
        correctAnswers: ['specific heat capacity', 'endothermic', '$q_{\\text{rxn}}$ = -$q_{\\text{solution}}$', 'no heat escapes the cup'],
        hint1: 'c is the specific heat capacity — energy per gram per degree.',
        hint2: 'If temperature decreases, the solution lost heat to the reaction (the reaction absorbed heat).',
        hint3: 'Heat gained by one = heat lost by the other.',
        explanation: 'c = specific heat capacity [J/(g·°C)]. Temperature decrease means endothermic (system absorbs heat from solution). $q_{\\text{rxn}}$ = −$q_{\\text{solution}}$ by conservation of energy. The key assumption is perfect insulation — no heat escapes.'
      }
    },
    {
      id: 'eh3-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Calorimetry** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A 25.0 g sample of a metal (c = 0.450 J/g·°C) at 100.0°C is placed in 100.0 g of water at 22.0°C. Assuming no heat loss, the final temperature will be:',
            options: [
              '24.0°C',
              '37.6°C',
              '45.5°C',
              '61.0°C'
            ],
            correctAnswer: 0,
            explanation: 'Heat lost by metal = heat gained by water: $(25.0)(0.450)(100.0 - T_f) = (100.0)(4.184)(T_f - 22.0)$. $11.25(100.0 - T_f) = 418.4(T_f - 22.0)$. $1125 - 11.25T_f = 418.4T_f - 9204.8$. $10329.8 = 429.65T_f$. $T_f = 24.0°\\text{C}$. Ignoring the specific heats (a mass-weighted average) gives 37.6°C, swapping the two masses gives 45.5°C, and simply averaging the two temperatures gives 61.0°C. Water\'s large heat capacity keeps the final temperature close to 22.0°C.'
          },
          {
            question: 'Why does a coffee-cup calorimeter give ΔH directly?',
            options: [
              'It operates at constant volume, so $q_v$ = ΔH',
              'It measures the work done on the air',
              'It operates at constant pressure, so $q_p$ = ΔH',
              'It measures the entropy change of the water'
            ],
            correctAnswer: 2,
            explanation: 'The coffee-cup calorimeter is open to the atmosphere (constant pressure). At constant pressure, the heat measured equals the enthalpy change: $q_p = \\Delta H$.'
          }
        ]
      }
    }
  ]
}
