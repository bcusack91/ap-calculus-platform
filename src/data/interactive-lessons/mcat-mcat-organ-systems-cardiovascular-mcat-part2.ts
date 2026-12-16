export const mcatCardioSubPart2Data = {
  topicSlug: 'mcat-organ-systems-cardiovascular-mcat',
  sections: [
    {
      id: 'cvs2-intro',
      type: 'text' as const,
      content: `# Cardiovascular System

**Part 2 of 4 — Pressure, Flow & Resistance (Hemodynamics)**

### The Ohm's-Law Analogy

Bulk blood flow is driven by a pressure gradient against a resistance:

$$Q = \\frac{\\Delta P}{R}$$

Applied to the whole systemic circulation:

$$CO = \\frac{MAP - P_{RA}}{TPR} \\approx \\frac{MAP}{TPR} \\quad\\Rightarrow\\quad MAP \\approx CO \\times TPR$$

since right atrial pressure is near zero. Every blood-pressure question reduces to this: pressure changes only if **cardiac output** or **total peripheral resistance** changes.

### Mean Arterial Pressure and Pulse Pressure

$$MAP \\approx P_{dias} + \\frac{1}{3}(P_{sys} - P_{dias}), \\qquad \\text{Pulse pressure} = P_{sys} - P_{dias}$$

- MAP is weighted toward diastolic because the heart spends about two-thirds of each cycle in diastole at rest.
- Pulse pressure rises with larger stroke volume or **stiffer arteries** (less elastic damping — why isolated systolic hypertension appears with age).
- Elastic arteries act as a **pressure reservoir**: they stretch during systole and recoil during diastole, keeping flow continuous.`
    },
    {
      id: 'cvs2-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The way large elastic arteries stretch during systole and recoil during diastole, keeping blood flowing between beats, is called the **Windkessel effect**.
<!-- /yield -->

### Poiseuille's Law — Radius Rules

$$R = \\frac{8 \\eta L}{\\pi r^4}$$

- Resistance scales with viscosity ($\\eta$) and length, but with the **fourth power of the inverse radius**: halving $r$ multiplies $R$ by 16.
- **Arterioles** are the "resistance vessels": their smooth muscle tone is the main site of TPR control and the largest pressure drop in the circuit.
- Viscosity rises with hematocrit — polycythemia raises resistance; severe anemia lowers it.

### Series vs. Parallel Vessels

| Arrangement | Total resistance | Consequence |
|-------------|------------------|-------------|
| Series | $R_{tot} = R_1 + R_2 + \\dots$ | Resistances add; pressure drops sequentially |
| Parallel | $\\frac{1}{R_{tot}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$ | Total resistance is LESS than any single branch |

Because systemic organs sit in parallel, **closing off a parallel bed (vasoconstriction of one organ) raises TPR**, while opening more beds (exercising muscle) lowers it.

### Continuity: Velocity vs. Total Cross-Sectional Area

$$v = \\frac{Q}{A_{total}}$$

- Flow rate $Q$ (volume/time) is the **same** through each series segment of the circulation — what leaves the aorta per minute passes through the capillaries per minute.
- Capillaries individually are tiny, but their **total** cross-sectional area is by far the largest, so velocity there is slowest (~0.03 cm/s vs ~30 cm/s in the aorta) — maximizing time for exchange.
- Veins are **capacitance vessels**: thin-walled and distensible, they hold ~60–70% of blood volume at rest; venoconstriction mobilizes this reservoir to boost venous return.

### Where Pressure Falls

Aorta (MAP ~93) → arterioles (**largest drop**, to ~35) → capillaries (~35 → 15) → veins (~15 → ~0 at the RA). Skeletal-muscle pumping and respiratory pressure swings help venous return against this tiny remaining gradient; venous valves prevent backflow.`
    },
    {
      id: 'cvs2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Hemodynamics** 🎯`,
      exercise: {
        questions: [
          {
            question: `A drug dilates arterioles throughout the body, doubling their average radius. Ignoring reflexes, resistance in those arterioles becomes approximately:`,
            options: [`One-half its original value`, `One-quarter its original value`, `One-eighth its original value`, `One-sixteenth its original value`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `Poiseuille: $R \\propto 1/r^4$. Doubling $r$ gives $R_{new} = R/2^4 = R/16$. The fourth-power dependence is why arteriolar smooth muscle exerts such powerful control over blood pressure — and why the MCAT loves this calculation.`
          },
          {
            question: `Blood moves most slowly through the capillaries because:`,
            options: [`Capillaries' tiny radius makes resistance highest there`, `Their combined cross-sectional area is the largest anywhere`, `Capillary walls absorb most of the pressure energy`, `Most blood volume is stored in the capillaries at rest`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `By continuity, $v = Q/A_{total}$. Though each capillary is narrow, billions in parallel give the greatest TOTAL cross-sectional area, so velocity is lowest — ideal for exchange. (Most blood volume at rest is in the VEINS, not capillaries, and the largest pressure drop occurs in the arterioles.)`
          }
        ]
      }
    },
    {
      id: 'cvs2-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Pressure, Flow & Resistance

**Problem 1.** During vigorous exercise, cardiac output rises from 5 to 20 L/min, yet MAP only rises from ~93 to ~110 mmHg.

- **(a)** If TPR stayed constant, what would quadrupling CO do to MAP?
- **(b)** Using $MAP = CO \\times TPR$, how far must TPR have fallen?
- **(c)** What lowers TPR in exercising muscle?
- **(d)** What is the net effect on flow and pressure?

**(a) Constant TPR.** MAP would nearly quadruple with CO, to well over 300 mmHg. It doesn't.

**(b) TPR falls.** Resting $TPR = 93/5 \\approx 19$; during exercise $TPR = 110/20 = 5.5$ (mmHg·min/L). TPR falls to roughly **a third to a quarter** of its resting value, so MAP rises only modestly while CO quadruples.

**(c) Local metabolites.** Exercising skeletal-muscle arterioles dilate massively (CO$_2$, H$^+$, adenosine, K$^+$), opening huge parallel beds.

**(d) Net effect.** Local metabolic vasodilation in active muscle overrides sympathetic vasoconstriction there: high flow at nearly constant pressure.`
    },
    {
      id: 'cvs2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: what you've read so far** 🎯`,
      exercise: {
        questions: [
          {
            question: `A patient's blood pressure is 130/70 mmHg. Their mean arterial pressure is closest to:`,
            options: [`100 mmHg`, `70 mmHg`, `90 mmHg`, `110 mmHg`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `$MAP \\approx 70 + \\frac{1}{3}(130-70) = 70 + 20 = 90$ mmHg. MAP is NOT the simple average (that would be 100) because diastole lasts roughly twice as long as systole at resting heart rates.`
          },
          {
            question: `During heavy exercise, a runner's cardiac output triples while mean arterial pressure rises only slightly. What must have happened to total peripheral resistance?`,
            options: [`It rose, as sympathetic tone constricted the vascular beds`, `It stayed constant, since mean pressure barely changed`, `It fell sharply, as arterioles in working muscle dilated`, `It rose modestly, to balance the greater venous return`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Because MAP is about cardiac output times TPR, tripling output with nearly unchanged MAP requires TPR to fall to roughly a third. Local metabolites dilate arterioles in active muscle, opening large parallel beds. A constant or rising TPR would have tripled MAP or more.`
          }
        ]
      }
    },
    {
      id: 'cvs2-worked-examples-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The override of sympathetic vasoconstriction by local metabolites in exercising muscle is called **functional sympatholysis**.
<!-- /yield -->

**Problem 2.** Two vascular beds each have resistance $R = 12$ units.

- **(a)** What is the total resistance if they are in parallel?
- **(b)** What is the total resistance if they are in series?
- **(c)** Which arrangement does the body use for its organs, and why does it help?

**(a) Parallel.** $\\frac{1}{R_{tot}} = \\frac{1}{12} + \\frac{1}{12} = \\frac{2}{12} \\Rightarrow R_{tot} = 6$ units.

**(b) Series.** $R_{tot} = 12 + 12 = 24$ units, four times the parallel value of 6 from (a).

**(c) Parallel organs.** Systemic organs branch in **parallel** off the aorta. Each organ receives fully oxygenated blood at full arterial pressure, flow to one organ can be adjusted without starving the others, and total resistance stays low.

**Problem 3.** A trauma patient loses 1 L of blood.

- **(a)** What happens to CO and MAP immediately?
- **(b)** How do the baroreceptors respond?
- **(c)** What reflex changes in HR, contractility and TPR follow?
- **(d)** What clinical signs appear before MAP collapses?

**(a) Immediate fall.** Blood loss → less venous return → less preload → smaller SV (Frank–Starling) → **CO and MAP fall**.

**(b) Baroreceptors.** The carotid sinus and aortic arch receptors fire less, so the brainstem raises sympathetic and withdraws parasympathetic output.

**(c) Reflex.** **HR up, contractility up, arteriolar constriction (TPR up), and venoconstriction** (mobilizing the venous reservoir) defend MAP.

**(d) Clinical signature.** Tachycardia, cool pale skin (skin and gut beds sacrificed) and a narrowed pulse pressure, all before MAP itself collapses.`
    },
    {
      id: 'cvs2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **The master equation.** $Q = \\Delta P / R$; for the whole circuit, $MAP \\approx CO \\times TPR$.
- **Radius rules resistance.** $R \\propto \\eta L / r^4$; arterioles are the resistance vessels and the largest pressure drop.
- **Parallel beds.** Organs in parallel keep total resistance low; opening beds lowers TPR, closing them raises it.
- **Slowest in capillaries.** $v = Q / A_{total}$: capillaries have the largest total area, so blood is slowest there.

**Common traps**

- **MAP as the plain average.** $MAP \\approx P_{dias} + \\frac{1}{3}(P_{sys} - P_{dias})$; 130/70 gives 90, not 100.
- **Halving radius doubles R.** Resistance scales with $1/r^4$: halving the radius multiplies it by 16.
- **Narrowest means slowest.** Capillaries are slow because their TOTAL area is largest, not because each one is narrow.
- **Capillaries hold the blood.** Veins are the capacitance vessels, holding ~60–70% of blood volume at rest.

<!-- yield:low -->
- Low-yield extras: the arterial pressure-reservoir effect is named the Windkessel effect; metabolic override of sympathetic constriction in exercising muscle is named functional sympatholysis
<!-- /yield -->`
    }
  ]
};
