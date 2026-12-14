export const chemElectrolyticCellsFaradayPart6Data = {
  topicSlug: 'electrolytic-cells-faraday',
  sections: [
    {
      id: 'ef6-intro',
      type: 'text' as const,
      content: `# 🛠️ Problem-Solving Workshop — Electrolysis and Faraday

**Part 6 of 7 — Practice and Integration**

---

### Practice Makes Perfect

This workshop features multi-step problems that mirror the AP Chemistry exam format. Each problem requires you to combine concepts from previous parts and show your work clearly.

> 🔑 **Why this matters:** The AP Chemistry exam rewards students who can apply concepts to unfamiliar problems — structured practice is the best preparation.

---

### What You'll Master in Part 6
- Working through complete multi-step problems from start to finish
- Building problem-solving strategies you can apply on the AP exam
- Identifying which concepts to apply and in what order`
    },
    {
      id: 'ef6-strategy',
      type: 'text' as const,
      content: `
## 🛠️ Problem-Solving Checklist

### For Faraday\'s Law Problems

> ⚠️ **First Step Always:** Convert time to seconds before calculating!

1. ✅ Convert time to **seconds** ($1 \\text{ min} = 60 \\text{ s}$, $1 \\text{ hr} = 3600 \\text{ s}$)
2. ✅ Calculate charge: $q = It$
3. ✅ Find mol electrons: $\\text{mol } e^- = q/F$
4. ✅ Write the half-reaction to find $n$
5. ✅ Find mol substance: $\\text{mol} = \\text{mol } e^-/n$
6. ✅ Convert to mass or volume if needed


---

### For Product Prediction

| System | Cathode Product | Anode Product |
|--------|----------------|---------------|
| Molten salt | Metal | Nonmetal ($Cl_{2}$, $O_{2}$, $Br_{2}$) |
| Aqueous, active metal | $H_{2}$ | Depends on anion |
| Aqueous, less active metal | Metal deposits | Depends on anion |
| Aqueous, $Br^{-}$ or $I^{-}$ | — | $Br_{2}$ or $I_{2}$ (couple below +1.23 V) |
| Aqueous, $oxyanion/F^{-}$ | — | $O_{2}$ |

> 🔑 **Quick Rule:** Active metals (Na, K, Ca, Al) can’t be deposited from aqueous solution—you get $H_{2}$ instead. Use molten salts for these metals.

> 📝 Aqueous $Cl^{-}$ is the exception at the anode: its $E°$ is too close to water's for a simple comparison, so an AP question that uses it tells you which product forms.


---

### The One-Step Mass Formula

$$\\boxed{m = \\frac{ItM}{nF}}$$

This combines all steps into one equation.
      `
    },
    {
      id: 'ef6-mixed-problems',
      type: 'multiple-choice' as const,
      content: `
**Mixed Electrolysis Problems** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A current of 3.00 A flows through $CuSO_{4}$ solution for 2.00 hours. How many grams of Cu deposit? ($Cu^{2+}$ + $2e^{-}$ → Cu, M = 63.55 g/mol)',
            options: [
              '3.56 g',
              '7.11 g',
              '0.119 g',
              '14.2 g'
            ],
            correctAnswer: 1,
            explanation: '$q = 3.00 \\times 7200 = 21{,}600$ C. $m = ItM/(nF) = 21{,}600 \\times 63.55/(2 \\times 96{,}485) = 1{,}372{,}680/192{,}970 = 7.11$ g. Using 1.00 h (3600 s) gives 3.56 g, using $n = 1$ gives 14.2 g, and entering $t = 120$ (minutes treated as seconds) gives 0.119 g.'
          },
          {
            question: 'In the electrolysis of aqueous KBr, the products are:',
            options: [
              'Cathode: K metal, Anode: $Br_{2}$',
              'Cathode: $H_{2}$, Anode: $Br_{2}$',
              'Cathode: $H_{2}$, Anode: $O_{2}$',
              'Cathode: K metal, Anode: $O_{2}$'
            ],
            correctAnswer: 1,
            explanation: '$K^{+}$ is too reactive to deposit from water → $H_{2}$ at cathode. The $Br_{2}/Br^{-}$ couple (+1.07 V) is below water\'s +1.23 V, so $Br^{-}$ is oxidized → $Br_{2}$ at anode. Products: $H_{2}$ and $Br_{2}$.'
          },
          {
            question: 'How long (in minutes) must a 5.00 A current flow to deposit 10.0 g of Ag? ($Ag^{+}$ + $e^{-}$ → Ag, M = 107.87 g/mol)',
            options: [
              '14.9 min',
              '29.8 min',
              '59.6 min',
              '0.497 min'
            ],
            correctAnswer: 1,
            explanation: 'mol Ag = $10.0/107.87 = 0.09270$. mol $e^- = 0.09270$ (n = 1). $q = 0.09270 \\times 96{,}485 = 8{,}944$ C. $t = q/I = 8{,}944/5.00 = 1{,}789$ s $= 29.8$ min. Treating Ag as $n = 2$ gives 59.6 min, halving the charge gives 14.9 min, and dividing by 60 twice gives 0.497 min.'
          }
        ]
      }
    },
    {
      id: 'ef6-calculation-workshop',
      type: 'input-boxes' as const,
      content: `
**Calculation Workshop** 🧮

**1)** $I = 4.00$ A, $t = 50.0$ min. Total charge in coulombs?

**2)** Using the charge from (1), how many grams of Ni deposit from $Ni^{2+}$? ($n = 2$, $M_{\\text{Ni}} = 58.69$ g/mol) (to 3 significant figures)

**3)** In the electrolysis of molten $CaCl_{2}$, what forms at the cathode? (type "Ca" or "Cl2")
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['12000', '3.65', 'Ca'],
        hint1: '$q = 4.00 \\times (50.0 \\times 60)$',
        hint2: '$m = 12000 \\times 58.69/(2 \\times 96485)$',
        hint3: 'In molten salts, the cation is reduced at the cathode.',
        explanation: '1) $q = 4.00 \\times 3000 = 12{,}000$ C. 2) $m = 12{,}000 \\times 58.69/(2 \\times 96{,}485) = 704{,}280/192{,}970 = 3.65$ g. 3) $Ca^{2+}$ is reduced to Ca at the cathode (molten → no water competition).'
      }
    },
    {
      id: 'ef6-dropdown-practice',
      type: 'dropdown-select' as const,
      content: `
**Problem Solving Strategies** 🔽
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Before using q = It, time must be converted to',
            options: ['minutes', 'hours', 'seconds', 'days']
          },
          {
            label: 'To find the mass deposited, the one-step formula is',
            options: ['m = It/(nF)', 'm = ItM/(nF)', 'm = nFM/(It)', 'm = ItF/(nM)']
          },
          {
            label: 'Two cells in series receive the same',
            options: ['voltage', 'charge (q = It)', 'mass deposited', 'moles deposited']
          },
          {
            label: 'The electrolysis of aqueous $Na_{2}SO_{4}$ produces',
            options: ['Na and $SO_{2}$', '$H_{2}$ and $O_{2}$', 'Na and $O_{2}$', '$H_{2}$ and $SO_{2}$']
          }
        ],
        correctAnswers: ['seconds', 'm = ItM/(nF)', 'charge (q = It)', '$H_{2}$ and $O_{2}$'],
        hint1: 'I is in amperes (C/s), so t must be in seconds.',
        hint2: 'Include molar mass M to convert moles to grams.',
        hint3: 'In series, the same current flows for the same time.',
        explanation: 'Time in seconds. m = ItM/(nF). Series cells: same charge. $Na_{2}SO_{4}(aq)$: $Na^{+}$ too reactive → $H_{2}$; $SO_{4}^{2-}$ is an oxyanion → $O_{2}$.'
      }
    },
    {
      id: 'ef6-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Problem-Solving Workshop** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'Cells A ($Ag^{+}$, n=1) and B ($Cu^{2+}$, n=2) are in series. 5.39 g of Ag deposits in Cell A. How many grams of Cu deposit in Cell B? ($M_{\\text{Ag}}$ = 107.87, $M_{\\text{Cu}}$ = 63.55)',
            options: [
              '3.18 g',
              '1.59 g',
              '6.36 g',
              '5.39 g'
            ],
            correctAnswer: 1,
            explanation: 'mol Ag = $5.39/107.87 = 0.0500$ mol. mol $e^- = 0.0500$ (n=1). In Cell B (n=2): mol Cu = $0.0500/2 = 0.0250$. $m = 0.0250 \\times 63.55 = 1.59$ g.'
          },
          {
            question: 'To deposit the same mass of metal, which requires more charge: depositing Cu (n=2) or Al (n=3)?',
            options: [
              'Cu — because it has a higher molar mass',
              'Al — it has larger n and more atoms per gram',
              'They require the same charge',
              'Cannot tell without the current'
            ],
            correctAnswer: 1,
            explanation: 'Charge per gram is proportional to $n/M$. Cu: $2/63.55 = 0.031$ mol $e^-$ per gram. Al: $3/26.98 = 0.111$ mol $e^-$ per gram. Al needs about 3.5 times as much charge, both because each atom takes 3 electrons and because its lower molar mass means more atoms per gram. The current only changes how long it takes, not how much charge is needed.'
          }
        ]
      }
    }
  ]
}
