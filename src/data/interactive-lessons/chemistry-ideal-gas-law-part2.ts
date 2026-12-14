import { boyleFig, charlesFig } from './chem-figures'

export const chemIdealGasLawPart2Data = {
  topicSlug: 'ideal-gas-law',
  sections: [
    {
      id: 'gl2-intro',
      type: 'text' as const,
      content: `# 📏 Boyle's, Charles's, and Avogadro's Laws

**Part 2 of 7 — The Foundational Gas Laws**

---

### Topics in This Part

| Section |
|---------|
| 📏 Boyle's Law (Pressure–Volume) |
| Example |
| Conceptual Picture |
| 📏 Charles's Law (Volume–Temperature) |
| Example |

> 🔑 **Key Concept:** Mastering this material will strengthen your foundation for both the AP Chemistry exam and more advanced chemistry topics.

---

### What You'll Master in Part 2
- Understanding the core concepts covered in Part 2
- Applying these ideas to solve practice problems
- Building toward AP exam readiness for this topic`
    },
    {
      id: 'gl2-boyles',
      figure: boyleFig,
      type: 'text' as const,
      content: `
## 📏 Boyle's Law (Pressure–Volume)

**At constant temperature and amount of gas:**

$$\\boxed{P_1V_1 = P_2V_2}$$

Pressure and volume are **inversely proportional**. When you compress a gas (decrease volume), the pressure increases — and vice versa.


---

### Example

> **Problem:** A gas occupies 4.00 L at 1.00 atm. What is the volume if the pressure increases to 2.00 atm?

> **Solution:**

$$V_2 = \\frac{P_1V_1}{P_2} = \\frac{(1.00)(4.00)}{2.00} = 2.00 \\text{ L}$$


---

### Conceptual Picture

When volume decreases, molecules hit the walls more often → more collisions per second → higher pressure.
      `
    },
    {
      id: 'gl2-charles',
      figure: charlesFig,
      type: 'text' as const,
      content: `
## 📏 Charles's Law (Volume–Temperature)

**At constant pressure and amount of gas:**

$$\\boxed{\\frac{V_1}{T_1} = \\frac{V_2}{T_2}}$$

Volume and temperature are **directly proportional** (temperature in Kelvin!). Heat a gas and it expands; cool it and it contracts.


---

### Example

> **Problem:** A balloon has a volume of 2.50 L at 20°C. What volume will it have at 80°C? (Pressure constant)

> **Solution:**

$$T_1 = 20 + 273.15 = 293.15 \\text{ K}, \\quad T_2 = 80 + 273.15 = 353.15 \\text{ K}$$

$$V_2 = V_1 \\times \\frac{T_2}{T_1} = 2.50 \\times \\frac{353.15}{293.15} = 3.01 \\text{ L}$$


---

### Why Kelvin?

> ⚠️ **Warning:** If you use Celsius, 0°C would imply zero volume — which is nonsensical. Kelvin starts at absolute zero, where molecular motion stops.
      `
    },
    {
      id: 'gl2-avogadros',
      type: 'text' as const,
      content: `
## 📏 Avogadro's Law (Volume–Amount)

**At constant temperature and pressure:**

$$\\boxed{\\frac{V_1}{n_1} = \\frac{V_2}{n_2}}$$

Volume and amount of gas (in moles) are **directly proportional**. More molecules → more volume (at the same $T$ and $P$).


---

### Example

> **Problem:** 3.00 mol of gas occupies 6.00 L. What volume will 5.00 mol occupy under the same conditions?

> **Solution:**

$$V_2 = V_1 \\times \\frac{n_2}{n_1} = 6.00 \\times \\frac{5.00}{3.00} = 10.0 \\text{ L}$$


---

### At STP

> 💡 **Tip:** At standard temperature and pressure (STP: 0°C, 1 atm), **1 mole of any ideal gas** occupies **22.4 L**. This is the **molar volume** at STP — a useful shortcut!
      `
    },
    {
      id: 'gl2-law-quiz',
      type: 'multiple-choice' as const,
      content: `
**Gas Law Identification Quiz** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A sealed syringe of gas is compressed from 50 mL to 25 mL at constant temperature. The pressure will:',
            options: [
              'Double',
              'Halve',
              'Stay the same',
              'Quadruple'
            ],
            correctAnswer: 0,
            explanation: `Boyle's Law: $P_1V_1 = P_2V_2$. Volume is halved, so pressure doubles. $P_2 = P_1 \\times (50/25) = 2P_1$.`
          },
          {
            question: 'Which gas law explains why a hot air balloon rises?',
            options: [
              `Boyle's Law`,
              `Charles's Law`,
              `Avogadro's Law`,
              `Dalton's Law`
            ],
            correctAnswer: 1,
            explanation: `Charles's Law: heating the air inside the balloon increases its volume, making it less dense than the surrounding cooler air, so the balloon rises.`
          },
          {
            question: 'A container at constant T and P holds 2.0 mol of $O_{2}$ in 44.8 L. If you add another 1.0 mol of $O_{2}$, the volume becomes:',
            options: [
              '22.4 L',
              '44.8 L',
              '67.2 L',
              '29.9 L'
            ],
            correctAnswer: 2,
            explanation: `Avogadro's Law: $V_2 = V_1 \\times n_2/n_1 = 44.8 \\times (3.0/2.0) = 67.2$ L. Using only the added 1.0 mol gives 22.4 L, and inverting the ratio gives $44.8 \\times (2.0/3.0) = 29.9$ L.`
          }
        ]
      }
    },
    {
      id: 'gl2-calculations',
      type: 'input-boxes' as const,
      content: `
**Gas Law Calculations** 🧮

**1)** A gas at 3.00 atm occupies 12.0 L. What is the volume at 1.50 atm? (constant T and n, in L)

**2)** A gas occupies 500 mL at 27°C. What volume will it occupy at 127°C at constant pressure? (in mL, round to nearest whole number)

**3)** 4.00 mol of gas occupies 10.0 L at a given T and P. How many moles would occupy 25.0 L? (in mol, to 3 significant figures)
      `,
      exercise: {
        inputs: [
          {
            label: 'Volume at 1.50 atm (L)',
            correctAnswer: '24.0',
            explanation: `Boyle's Law: $V_2 = P_1V_1/P_2 = (3.00)(12.0)/1.50 = 24.0$ L.`
          },
          {
            label: 'Volume at 127°C (mL)',
            correctAnswer: '667',
            explanation: `Charles's Law: $T_1 = 300$ K, $T_2 = 400$ K. $V_2 = 500 \\times (400/300) = 666.7 \\approx 667$ mL.`
          },
          {
            label: 'Moles at 25.0 L (mol)',
            correctAnswer: '10.00',
            explanation: `Avogadro's Law: $n_2 = n_1 \\times V_2/V_1 = 4.00 \\times (25.0/10.0) = 10.00$ mol.`
          }
        ]
      }
    },
    {
      id: 'gl2-dropdown-concepts',
      type: 'dropdown-select' as const,
      content: `
**Match the Relationship** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            id: 'gl2-dd1',
            label: 'Pressure and Volume (constant T, n) are ___',
            options: ['directly proportional', 'inversely proportional', 'unrelated'],
            correctIndex: 1,
            explanation: `Boyle's Law: At constant T and n, P and V are inversely proportional ($PV = \\text{constant}$).`
          },
          {
            id: 'gl2-dd2',
            label: 'Volume and Temperature (constant P, n) are ___',
            options: ['directly proportional', 'inversely proportional', 'unrelated'],
            correctIndex: 0,
            explanation: `Charles's Law: At constant P and n, V and T are directly proportional ($V/T = \\text{constant}$).`
          },
          {
            id: 'gl2-dd3',
            label: 'Volume and Amount (constant T, P) are ___',
            options: ['directly proportional', 'inversely proportional', 'unrelated'],
            correctIndex: 0,
            explanation: `Avogadro's Law: At constant T and P, V and n are directly proportional ($V/n = \\text{constant}$).`
          }
        ]
      }
    },
    {
      id: 'gl2-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Gas Laws** ✅
      `,
      exercise: {
        questions: [
          {
            question: `A student uses Charles's Law with Celsius instead of Kelvin. Their result will be:`,
            options: [
              'Correct, because the degree units cancel in the V/T ratio',
              'Slightly off, because a Celsius degree is the same size as a kelvin',
              'Wrong, since V ∝ T only on the Kelvin scale',
              'Correct whenever both temperatures are above 0°C'
            ],
            correctAnswer: 2,
            explanation: `Charles's Law requires Kelvin. Using Celsius gives the wrong ratio. For example, 0°C would imply zero volume, which is nonsensical. A Celsius degree is the same size as a kelvin, but the ratio $T_2/T_1$ changes completely when the zero point moves, so the direct proportionality only works on an absolute (Kelvin) scale.`
          },
          {
            question: 'At STP (0°C, 1 atm), how many liters does 2.00 mol of an ideal gas occupy?',
            options: [
              '11.2 L',
              '22.4 L',
              '49.0 L',
              '44.8 L'
            ],
            correctAnswer: 3,
            explanation: 'At STP, 1 mol of an ideal gas occupies 22.4 L. So 2.00 mol occupies $2.00 \\times 22.4 = 44.8$ L. Using 24.5 L/mol (the molar volume at 25°C) gives 49.0 L; 11.2 L divides by 2 instead of multiplying.'
          },
          {
            question: 'A gas at 2.0 atm occupies 10.0 L. If the pressure is increased to 5.0 atm at constant temperature, what is the new volume?',
            options: [
              '4.0 L',
              '25.0 L',
              '2.0 L',
              '20.0 L'
            ],
            correctAnswer: 0,
            explanation: `Boyle's Law: $P_1V_1 = P_2V_2$. $V_2 = (2.0)(10.0)/5.0 = 4.0$ L. Volume decreases as pressure increases.`
          },
          {
            question: 'A balloon has a volume of 1.50 L at 300 K. What is the volume at 600 K (constant pressure)?',
            options: [
              '0.75 L',
              '1.50 L',
              '3.00 L',
              '6.00 L'
            ],
            correctAnswer: 2,
            explanation: `Charles's Law: $V_1/T_1 = V_2/T_2$. $V_2 = 1.50 \\times (600/300) = 3.00$ L. Doubling the temperature doubles the volume.`
          },
          {
            question: 'Which gas law describes the relationship between volume and amount of gas at constant T and P?',
            options: [
              `Boyle's Law`,
              `Charles's Law`,
              `Gay-Lussac's Law`,
              `Avogadro's Law`
            ],
            correctAnswer: 3,
            explanation: `Avogadro's Law states that $V \\propto n$ at constant T and P. More moles of gas means more volume.`
          },
          {
            question: 'If you triple the volume of a gas at constant temperature, the pressure will:',
            options: [
              'Triple',
              'Decrease to one-third',
              'Stay the same',
              'Drop to one-ninth'
            ],
            correctAnswer: 1,
            explanation: `Boyle's Law: P and V are inversely proportional. Tripling V means $P_2 = P_1/3$. Pressure falls by the same factor of 3, not by $3^2 = 9$.`
          },
          {
            question: 'A sealed syringe of gas is cooled from 400 K to 200 K at constant pressure. What happens to the volume?',
            options: [
              'It doubles',
              'It halves',
              'It stays the same',
              'It quadruples'
            ],
            correctAnswer: 1,
            explanation: `Charles's Law: $V \\propto T$. Halving the temperature halves the volume at constant pressure.`
          },
          {
            question: 'If 5.0 mol of gas occupies 11.2 L, what volume will 10.0 mol occupy under the same conditions?',
            options: [
              '5.6 L',
              '11.2 L',
              '22.4 L',
              '224 L'
            ],
            correctAnswer: 2,
            explanation: `Avogadro's Law: $V_2 = V_1 \\times n_2/n_1 = 11.2 \\times (10.0/5.0) = 22.4$ L. Inverting the ratio gives 5.6 L, and multiplying 10.0 mol by 22.4 L/mol assumes STP, which the problem never states, giving 224 L.`
          },
          {
            question: 'A gas occupies 8.0 L at 760 mmHg. What is the volume at 380 mmHg (constant T)?',
            options: [
              '4.0 L',
              '8.0 L',
              '16.0 L',
              '6080 L'
            ],
            correctAnswer: 2,
            explanation: `Boyle's Law: $V_2 = P_1V_1/P_2 = (760)(8.0)/380 = 16.0$ L. Halving the pressure doubles the volume. Inverting the pressure ratio gives 4.0 L, and stopping at $P_1V_1 = 6080$ forgets to divide by $P_2$.`
          },
          {
            question: 'Which of the following correctly pairs a gas law with its mathematical relationship?',
            options: [
              `Boyle's Law: $V/T = \\text{constant}$`,
              `Charles's Law: $PV = \\text{constant}$`,
              `Avogadro's Law: $V/n = \\text{constant}$`,
              `Gay-Lussac's Law: $PT = \\text{constant}$`
            ],
            correctAnswer: 2,
            explanation: `Avogadro's Law: $V/n = \\text{constant}$ at constant T and P. Boyle's Law is PV = constant, Charles's Law is V/T = constant, and Gay-Lussac's Law is a direct proportion between pressure and temperature ($P/T = \\text{constant}$), not an inverse one.`
          }
        ]
      }
    }
  ]
}
