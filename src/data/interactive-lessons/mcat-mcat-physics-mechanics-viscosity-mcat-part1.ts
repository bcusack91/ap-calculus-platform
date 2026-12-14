import type { LessonData } from './registry'

export const viscosityMcatPart1: LessonData = {
  topicSlug: 'mcat-physics-mechanics-viscosity-mcat',
  sections: [
    {
      id: 'fl4-intro',
      type: 'text' as const,
      content: `# Fluids Part 4: Viscosity & Blood Flow

**Part 1 of 1 — Viscosity, Poiseuille & Blood Flow**

**Where this fits.** This is the last of four fluids lessons. *Fluids Part 3: Continuity & Bernoulli* assumed a fluid with no internal friction. Real fluids, blood included, have friction, and that friction is why the heart has to keep pumping. This lesson adds viscosity, Poiseuille's law and blood flow as a circuit.`
    },
    {
      id: 'fl4-intro-2',
      type: 'text' as const,
      content: `### Viscosity: When Fluids Are Real

**Viscosity** $\\eta$ (Greek "eta") is a fluid's internal friction: its resistance to layers of fluid sliding past one another. Its SI unit is the pascal-second (Pa·s). Honey is far more viscous than water.

- Blood is about 3 to 4 times as viscous as water. Its viscosity rises with **hematocrit**, the fraction of blood volume occupied by red cells: polycythemia (too many red cells) thickens blood, and anemia (too few) thins it.
- A liquid's viscosity falls as it warms: warm syrup pours easily.
- **Viscosity costs energy.** Friction between layers turns mechanical energy into heat, so pressure falls steadily along even a uniform, horizontal tube. Bernoulli's equation cannot predict that drop, because it assumes no energy is lost. A pressure difference is needed just to keep a viscous fluid moving at constant speed.
- **Velocity profile.** In smooth flow through a tube, the fluid touching the wall is at rest and the fluid at the center moves fastest, giving a bullet-shaped (parabolic) profile. The "speed" in $Q = Av$ is the average across the tube.

| | Laminar | Turbulent |
|---|---|---|
| Pattern | smooth layers that do not mix | chaotic swirls (eddies) |
| Energy loss | lower; flow is proportional to the pressure difference | higher; much more pressure is needed for the same flow |
| Sound | silent | noisy |

- Turbulence becomes more likely with **higher speed**, **larger diameter**, **higher density** and **lower viscosity**. These four factors combine into one dimensionless number, the **Reynolds number** $Re = \\rho v D/\\eta$, where $D$ is the tube diameter: the larger $Re$, the more likely turbulence, and flow turns turbulent above a critical value. Once it does, neither Bernoulli's equation nor Poiseuille's law holds.
- **Using $Re$.** It has no units; use the DIAMETER, in meters, and the average speed. Blood (density about $1000\\;\\text{kg/m}^3$, viscosity about $4 \\times 10^{-3}$ Pa·s) moving at $0.3\\;\\text{m/s}$ through an aorta $0.02\\;\\text{m}$ across has $Re = (1000)(0.3)(0.02)/(4 \\times 10^{-3}) = 1500$.
- Blood flow is mostly laminar. Turbulence appears where blood moves fast: past a narrowed valve or vessel, in the aorta during heavy exercise, and in severe anemia (thin blood plus a high cardiac output). It is heard with a stethoscope as a **murmur** over the heart or a **bruit** (a whooshing sound) over an artery.
- A blood-pressure cuff uses this. When the cuff pressure lies between systolic and diastolic pressure, the squeezed artery snaps open briefly with each beat and the jet is turbulent, making tapping sounds. As the cuff deflates, the sounds begin when cuff pressure falls to systolic and disappear when it falls below diastolic, when flow becomes smooth again.`
    },
    {
      id: 'fl4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Practice: Viscosity & Poiseuille's Law** 🎯`,
      exercise: {
        questions: [
          {
            question: `Patients with severe anemia often have a soft heart murmur even though their valves are normal. Which pair of changes in the blood best explains the turbulence?`,
            options: [`Higher viscosity and sluggish flow`, `Higher viscosity and faster flow`, `Lower viscosity and sluggish flow`, `Lower viscosity and faster flow`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Anemia means a low hematocrit, so the blood is less viscous, and the heart raises cardiac output to make up for the reduced oxygen-carrying capacity, so blood moves faster. Low viscosity and high speed both push flow toward turbulence. Higher viscosity damps turbulence, and slower flow is less likely to become turbulent, so the other three pairings each contain a change that works against a murmur.`
          },
          {
            question: `Saline flows steadily through a long, horizontal IV tube of uniform diameter, and gauges show the pressure falling steadily along its length. What accounts for the drop?`,
            options: [`Viscous friction, described by Poiseuille's law`, `Rising flow speed, described by Bernoulli's equation`, `Falling flow rate, described by the continuity equation`, `Gravity, described by the hydrostatic term $\\rho g h$`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `In a uniform tube the speed is the same everywhere, so Bernoulli predicts no pressure change at all; the steady loss is energy turned to heat by viscous friction, which Poiseuille's law describes. The flow rate cannot fall along a leak-free tube (continuity keeps it constant), and a horizontal tube has no height change for $\\rho g h$ to act on.`
          }
        ]
      }
    },
    {
      id: 'fl4-intro-3',
      type: 'text' as const,
      content: `<!-- yield:low -->
- In a straight tube, flow usually turns turbulent above $Re \\approx 2000$. The cuff sounds are called Korotkoff sounds.
<!-- /yield -->

### Poiseuille's Law

For laminar flow of a viscous fluid through a long, rigid, cylindrical tube of radius $r$ and length $L$:

$$Q = \\frac{\\pi \\, \\Delta P \\, r^4}{8 \\eta L}$$

where $\\Delta P$ is the pressure difference between the tube's ends (the driving pressure). Written like Ohm's law, $Q = \\Delta P / R$, with the tube's **resistance**

$$R = \\frac{8\\eta L}{\\pi r^4}$$

| Change (all else fixed) | Resistance $R$ | Flow $Q$ at fixed $\\Delta P$ |
|---|---|---|
| radius doubled | ÷16 | ×16 |
| radius halved | ×16 | ÷16 |
| length doubled | ×2 | ÷2 |
| viscosity doubled | ×2 | ÷2 |
| $\\Delta P$ doubled | unchanged | ×2 |

- **The fourth power of the radius** is the tested fact. A radius cut of only about 16% halves the flow, because $0.84^4 \\approx 0.5$. A wider tube wins twice: more area, and more of the fluid far from the wall, where it moves fastest.
- If the flow must stay the same (the heart maintaining output), the driving pressure must rise in proportion to the resistance: half the radius needs 16 times the pressure.
- Do not confuse Poiseuille with continuity. Continuity relates speed and area when $Q$ is FIXED; Poiseuille tells you what $Q$ will BE for a given pressure difference and tube.
- **Ask what is held fixed.** Fixed pressure: flow goes as $r^4$, average speed as $r^2$. Fixed flow: pressure goes as $1/r^4$, speed as $1/r^2$.
- Assumptions: laminar, steady flow of a fluid with constant viscosity through a rigid tube. Vessels flex and blood is a suspension, but the $r^4$ conclusion holds well enough to be the MCAT's favorite.`
    },
    {
      id: 'fl4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Poiseuille's Law** 🎯`,
      exercise: {
        questions: [
          {
            question: `A clinician swaps a catheter for one of the same length with twice the internal radius, keeping the driving pressure the same. Assuming laminar flow, by what factor does the flow rate change?`,
            options: [`$2$`, `$4$`, `$16$`, `$8$`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Poiseuille: $Q \\propto r^4$, and $2^4 = 16$. A factor of 4 applies the $r^2$ of area (continuity thinking), 2 treats flow as proportional to radius, and 8 uses $r^3$. The fourth power is why a slightly wider catheter delivers fluid so much faster.`
          },
          {
            question: `A patient's polycythemia doubles the viscosity of their blood. For blood flow through a vessel of unchanged length and radius to stay the same, the pressure difference along the vessel must:`,
            options: [`Stay the same`, `Double`, `Rise 16-fold`, `Fall by half`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Resistance $R = 8\\eta L/(\\pi r^4)$ is proportional to viscosity, so doubling $\\eta$ doubles $R$, and $\\Delta P = QR$ must double to keep $Q$ constant. The 16-fold factor belongs to the radius, not the viscosity. "Stay the same" would let the flow halve, and "fall by half" has the effect of thicker blood backwards.`
          }
        ]
      }
    },
    {
      id: 'fl4-circulation',
      type: 'text' as const,
      content: `### The Circulation as a Fluids Problem

The MCAT rarely asks about pipes; it asks about blood vessels. The physiology is in Part 2 of the *Cardiovascular System* lesson; here is the physics behind it.

**Blood flow as a circuit.** Poiseuille's law is Ohm's law for fluids: $\\Delta P = QR$. The pressure difference plays the part of voltage, the flow rate the part of current, and the heart is the battery.

- **$Q = \\Delta P/R$ for the whole circuit.** For the systemic circulation, $Q$ is the cardiac output (CO, about 5 L/min at rest), $\\Delta P$ is the mean arterial pressure (MAP, the average pressure in the aorta, about 93 mmHg) minus the near-zero pressure in the right atrium, and $R$ is the total peripheral resistance (TPR) of all the systemic vessels. So $MAP \\approx CO \\times TPR$, and $TPR = MAP/CO$ comes out in mmHg·min/L.
- **Series and parallel.** Blood passes through vessel types in SERIES (artery, arteriole, capillary, venule, vein): their resistances add, and the same flow $Q$ passes through each level, so each level's pressure drop is $QR$ and the level with the most resistance takes the largest drop. The organs branch off the aorta in PARALLEL: $1/R_{\\text{total}} = 1/R_1 + 1/R_2 + \\dots$, so the total is lower than any single organ's resistance. Each bed sees the same pressure difference, so its flow is $\\Delta P/R$, and the flows add. Opening more beds lowers TPR; closing or removing one raises it.
- **Total cross-sectional area sets speed.** Continuity applies to the SUMMED area at each level (worked in *Fluids Part 3: Continuity & Bernoulli*). Each capillary is microscopic, but there are billions of them, so the capillaries have by far the largest total area and the slowest blood (giving time for exchange). The aorta has the smallest total area and the fastest blood, and blood speeds up again as veins merge.
- **Where pressure falls.** The largest pressure drop is across the **arterioles** (from about 90 to about 35 mmHg). Each capillary is narrower than an arteriole, but so many capillaries sit in parallel that their combined resistance is lower.
- **Why radius control is so powerful.** Arteriole walls contain smooth muscle, and because $R \\propto 1/r^4$, a small change in radius makes a large change in resistance. Constricting one organ's arterioles cuts that organ's flow and diverts blood to the other parallel beds.
- **Viscosity counts too.** A higher hematocrit raises $\\eta$, raising resistance and the heart's workload.
- **Gravity still applies.** Standing adds $\\rho g h$ to pressures below the heart, as in *Fluids Part 1: Density & Pressure*.
- **Air in the lungs.** Airflow obeys the same $Q = \\Delta P/R$ logic: the pressure difference between the alveoli and the atmosphere drives air through the airways, and airway radius dominates resistance through $r^4$. Narrowing of the airways in asthma therefore sharply cuts airflow. Passages supply the details; reason with $r^4$.`
    },
    {
      id: 'fl4-quiz2',
      type: 'multiple-choice' as const,
      content: `**Practice: The Circulation & Passage Reasoning** 🎯`,
      exercise: {
        questions: [
          {
            question: `Each capillary is narrower than an arteriole, yet the largest drop in blood pressure in the systemic circulation occurs across the arterioles. Which statement best explains this?`,
            options: [`Capillaries are so numerous in parallel that their combined resistance is lower`, `Each capillary is wider than an arteriole, so it offers less resistance`, `More blood passes through the arterioles each second than the capillaries`, `Blood crosses the capillaries fastest, so friction has little time to act`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Billions of capillaries in parallel give a combined resistance lower than that of the arterioles, which therefore take the largest share of the pressure drop. Capillaries are narrower than arterioles, not wider. The same flow passes through every series level each second, so the arterioles cannot carry more. And capillary blood is the SLOWEST in the circulation, not the fastest.`
          },
          {
            question: `A passage models blood moving slowly through a long, narrow tube with viscous losses. It asks what happens to the flow rate if the tube's length is doubled while the driving pressure stays the same. Which approach and result are correct?`,
            options: [`Bernoulli's equation; the flow rate is unchanged`, `Poiseuille's law; the flow rate is halved`, `Bernoulli's equation; the flow rate is halved`, `Poiseuille's law; the flow rate is unchanged`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Slow flow in a long tube with viscous losses is the viscous regime, so Poiseuille applies: $Q = \\pi \\Delta P r^4/(8\\eta L)$ is proportional to $1/L$, and doubling the length halves the flow. Bernoulli ignores viscosity and contains no length term, so it cannot predict any change, let alone a halving. Saying Poiseuille predicts no change misses the $L$ in its denominator.`,
          }
        ]
      }
    },
    {
      id: 'fl4-circulation-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- In the lungs, the medium-sized bronchi (not the tiniest airways) have the highest total resistance, for the same parallel-numbers reason. Blood's apparent viscosity also falls in very narrow vessels (the Fåhræus–Lindqvist effect).
<!-- /yield -->

### Grading a Stenosis: Which Law Applies?

A **stenosis** is an abnormal narrowing of a vessel or valve. Three laws answer three different questions about it.

| Question | Law | What the stenosis does |
|---|---|---|
| How fast is the blood? | continuity (flow fixed) | faster: $v \\propto 1/A$ |
| What is the pressure in the narrow part? | Bernoulli | lower: the kinetic term grows |
| How much flow gets through for a given driving pressure? | Poiseuille | less: $R \\propto 1/r^4$ |

- **Continuity** applies whenever the flow is known or assumed unchanged, as in a mild stenosis where the body maintains flow.
- **Bernoulli** fits a SHORT narrowing, where the speed changes quickly and friction in the brief segment is small. It explains the pressure dip in the jet. Downstream, the jet breaks into turbulence, which causes the bruit.
- **Poiseuille** fits a LONG narrowing, or any question about whether flow can be maintained at a fixed driving pressure. A severe or long stenosis raises resistance steeply, and flow falls. To put numbers on it, scale only the narrowed LENGTH by $1/r^4$, then add it in series with the rest of the vessel.
- **The reverse case: an aneurysm** (an abnormal widening of an artery). Continuity says blood slows in the wider segment; Bernoulli says slower blood means higher pressure on the wall there; that pressure stretches the wall further, a vicious cycle that lets an aneurysm keep growing.
- They do not contradict each other. Continuity assumes $Q$ stays fixed; Poiseuille tells you what it costs (a larger $\\Delta P$) to keep $Q$ fixed, or how far $Q$ falls if $\\Delta P$ cannot rise.

Clinicians measure the jet speed with Doppler ultrasound; the wave physics behind that is in the *Sound, Doppler & Ultrasound* lesson.`
    },
    {
      id: 'fl4-quiz2-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Grading a Stenosis: Which Law Applies?** 🎯`,
      exercise: {
        questions: [
          {
            question: `After a leg amputation, one parallel vascular bed no longer exists. If cardiac output is unchanged, how do total peripheral resistance (TPR) and mean arterial pressure (MAP) change?`,
            options: [`Both go down`, `TPR goes down, MAP goes up`, `TPR goes up, MAP goes down`, `Both go up`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Parallel resistances combine to a total LOWER than any one branch, so removing a branch raises the total: TPR rises. With $MAP \\approx CO \\times TPR$ and CO unchanged, MAP rises too. Saying TPR goes down treats the beds as if they were in series, where removing one would lower the total, and any pairing with opposite changes in TPR and MAP contradicts $MAP \\approx CO \\times TPR$ at fixed CO.`
          },
          {
            question: `Two vascular beds branch in parallel from the same artery and drain into the same vein, with a pressure difference of $80\\;\\text{mmHg}$ across them. Their resistances are 20 and 80 mmHg·min/L. What total flow passes through the pair?`,
            options: [`$0.8\\;\\text{L/min}$`, `$5\\;\\text{L/min}$`, `$4\\;\\text{L/min}$`, `$1\\;\\text{L/min}$`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Parallel beds share the same pressure difference, so each carries $Q = \\Delta P/R$: $80/20 = 4\\;\\text{L/min}$ and $80/80 = 1\\;\\text{L/min}$, and the flows add to $5\\;\\text{L/min}$. 0.8 L/min adds the resistances as if the beds were in series, and 4 L/min or 1 L/min counts only one bed.`
          }
        ]
      }
    },
    {
      id: 'fl4-circulation-3',
      type: 'text' as const,
      content: `### Passage Strategy: Pick the Regime First

| Regime | Clues in the passage | Tools |
|---|---|---|
| Static | nothing flowing; depth, floating, pistons, manometers | $P = P_0 + \\rho g h$, Pascal, Archimedes |
| Ideal flow | "ideal" or "non-viscous" fluid; short constrictions; speeds and pressures | $Q = Av$, continuity, Bernoulli, Torricelli |
| Viscous flow | long tubes or vessels; viscosity given; pressure falling along a uniform tube | Poiseuille, $Q = \\Delta P/R$, series and parallel |

Then ask three follow-up questions: a single tube or a branching network (use total area)? Is the flow fixed, or the driving pressure? Laminar, or turbulent (where neither equation applies)?`
    },
    {
      id: 'fl4-worked',
      type: 'text' as const,
      content: `### Worked Example — The Circulation as a Circuit

**Problem.** A resting patient has a cardiac output of $5\\;\\text{L/min}$ and a mean arterial pressure of $90\\;\\text{mmHg}$; take the right atrial pressure as zero. Resistances are in mmHg·min/L, and the arterioles supply 11 of the total.

- **(a)** What is the total peripheral resistance?
- **(b)** How much pressure is lost across the arterioles?
- **(c)** Two organs in parallel, with resistances of 30 and 60, each see the full $90\\;\\text{mmHg}$. What flow does each receive, and what is their combined resistance?
- **(d)** The first organ's resistance lies in its arterioles, which widen by about 19% in radius. What is its new flow?

**(a) Whole circuit.** $TPR = MAP/CO = 90/5 = 18$ mmHg·min/L.

**(b) Series drop.** The same $5\\;\\text{L/min}$ passes through every level, so the arterioles take $QR = (5)(11) = 55\\;\\text{mmHg}$ of the 90.

**(c) Parallel beds.** The same $\\Delta P$ acts on each: $90/30 = 3\\;\\text{L/min}$ and $90/60 = 1.5\\;\\text{L/min}$, together $4.5\\;\\text{L/min}$. Combined, $R = 90/4.5 = 20$, below either one ($1/30 + 1/60 = 1/20$).

**(d) Radius acts through the fourth power.** $1.19^4 \\approx 2$, so the resistance halves from 30 to 15 and the flow doubles to $90/15 = 6\\;\\text{L/min}$.`
    },
    {
      id: 'fl4-quiz2-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: The Circulation as a Circuit** 🎯`,
      exercise: {
        questions: [
          {
            question: `A model of the systemic circuit has three levels in series: arteries (resistance 2 mmHg·min/L), arterioles (12 mmHg·min/L) and all the remaining vessels (6 mmHg·min/L). With a cardiac output of $5\\;\\text{L/min}$, how much pressure is lost across the arterioles?`,
            options: [`$100\\;\\text{mmHg}$`, `$17\\;\\text{mmHg}$`, `$60\\;\\text{mmHg}$`, `$2.4\\;\\text{mmHg}$`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `In series the same flow passes through every level, so each level's pressure drop is $\\Delta P = QR$: $(5)(12) = 60\\;\\text{mmHg}$ across the arterioles. 100 mmHg is the drop across the whole circuit, $5 \\times 20$; 2.4 mmHg divides the resistance by the flow; 17 mmHg adds the two numbers.`
          },
          {
            question: `An aneurysm widens a segment of the abdominal aorta while the flow through it stays the same. Compared with the normal aorta just upstream, how do the blood's speed and its pressure on the wall change in the widened segment?`,
            options: [`Speed is higher and wall pressure is lower`, `Speed is lower and wall pressure is lower`, `Speed is higher and wall pressure is higher`, `Speed is lower and wall pressure is higher`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Continuity ($Q = Av$) with the flow fixed means the larger cross-section carries slower blood. Bernoulli then says the slower blood exerts higher pressure on the wall, which stretches the wall further, the vicious cycle that lets an aneurysm grow. Faster flow with lower pressure describes a stenosis, the opposite change in area.`
          }
        ]
      }
    },
    {
      id: 'fl4-worked-2',
      type: 'text' as const,
      content: `### Worked Example — Grading a Stenosis

**Problem.** A carotid ultrasound shows peak blood speed rising from $60\\;\\text{cm/s}$ upstream to $240\\;\\text{cm/s}$ inside a short stenosis. Take blood's density as $1000\\;\\text{kg/m}^3$ and $1\\;\\text{mmHg} \\approx 133\\;\\text{Pa}$.

- **(a)** By how much has the vessel's radius (and diameter) been reduced?
- **(b)** How much lower is the pressure in the jet, in mmHg?
- **(c)** If the narrowing were long rather than short, how would each centimeter of it compare in resistance with a normal centimeter of the vessel?
- **(d)** What happens to the blood just beyond the stenosis, and how is it detected?

**(a) Continuity, run backwards.** At roughly constant flow, a 4-fold rise in speed means the area has fallen to one-quarter ($A \\propto 1/v$). Since $A \\propto r^2$, the radius is HALVED: a 50% reduction in diameter.

**(b) Bernoulli for the pressure dip.** In SI units the speeds are $0.6$ and $2.4\\;\\text{m/s}$:

$$\\Delta P = \\tfrac{1}{2}\\rho(v_2^2 - v_1^2) = \\tfrac{1}{2}(1000)(5.76 - 0.36) = 500 \\times 5.4 = 2700\\;\\text{Pa}$$

That is $2700/133 \\approx 20\\;\\text{mmHg}$ lower in the jet.

**(c) Poiseuille's warning.** With the radius halved, from (a), and $R \\propto 1/r^4$, each centimeter would have $2^4 = 16$ times the resistance of a normal centimeter of the vessel. "Half the diameter" sounds mild; to a viscous fluid it is severe.

**(d) Downstream.** The fast jet becomes turbulent beyond the stenosis, and the turbulence is heard as a bruit.`
    },
    {
      id: 'fl4-summary',
      type: 'text' as const,
      content: `### Key Takeaways

- **Viscosity costs pressure.** Internal friction makes pressure fall along even a uniform tube, a drop Bernoulli cannot see.
- **Poiseuille's fourth power.** $Q = \\pi\\Delta P r^4/(8\\eta L)$ and $R = 8\\eta L/(\\pi r^4)$: double the radius, 16 times the flow.
- **Circulation as a circuit.** $\\Delta P = QR$, so $MAP \\approx CO \\times TPR$; parallel beds keep TPR low, and the arterioles take the largest drop.
- **Grading a stenosis.** Faster (continuity), lower jet pressure (Bernoulli), higher resistance (Poiseuille), then a turbulent bruit.

**Common traps**

- **Fast capillary blood.** Capillary blood is the SLOWEST in the circulation, because the capillaries' TOTAL area is the largest.
- **Squared versus fourth power.** Use $r^2$ for speed at fixed flow (continuity) and $r^4$ for flow at fixed pressure (Poiseuille).
- **Bernoulli in long vessels.** A long, viscous vessel loses pressure to friction, so Poiseuille applies there, not Bernoulli.
- **Parallel as series.** Parallel beds total less than any one bed, so removing a bed RAISES TPR rather than lowering it.

<!-- yield:low -->
**Low-yield extras**

- the critical Reynolds number (about 2000); the Korotkoff name; airway resistance peaking in the medium bronchi; the Fåhræus–Lindqvist effect.
<!-- /yield -->

**Next up:** the *Waves & Interference* lesson — periodic motion, the wave equation, and superposition and standing waves.`
    }
  ]
}
