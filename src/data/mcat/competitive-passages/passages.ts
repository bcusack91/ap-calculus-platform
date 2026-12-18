/**
 * Passages written ONLY for competitive passage mode (Dec 2026).
 *
 * Generated from the authoring batches by
 * ~/.claude/projects/<project>/mcat-comp-hard/assemble-passages.mjs. Every key
 * was confirmed by a blind solve. These must never be reused by the
 * diagnostic, the full-length forms or the lesson passages, and passage mode
 * must never draw from those banks: a student who has played a match would
 * have seen test material early.
 */
import type { MCATPassage } from '../types'

export const COMPETITIVE_PASSAGES: MCATPassage[] = [
  {
    "id": "comp-cp-01",
    "section": "chem-phys",
    "discipline": "biochemistry / general chemistry",
    "title": "pH Dependence of an Esterase and Its Active-Site Mutant",
    "passageText": "Many hydrolytic enzymes rely on a histidine side chain that must be deprotonated before it can act as a general base. Researchers examined this requirement in EstQ, a bacterial esterase whose active site contains His-152 and, about 3 Å away, the carboxylate side chain of Asp-88. EstQ hydrolyzes the ester substrate S to an alcohol and a carboxylic acid with a pKa near 4, so each turnover releases one H⁺ into the solution at every pH tested.\n\nThe researchers proposed that the reaction rate is set by the fraction of enzyme molecules in which His-152 is deprotonated. To test this idea, they measured initial rates for wild-type EstQ and for a mutant, D88N, in which Asp-88 is replaced by asparagine, whose side chain is an uncharged amide. Every assay contained the same enzyme concentration and S at 20 times its Km. Separate measurements showed that the Km for S was the same for the two enzymes and did not change between pH 5.0 and pH 9.0. Rates were taken from the first 30 seconds of each assay, during which less than 2% of S was consumed and the pH changed by less than 0.01 unit.\n\nBecause no single buffer is effective over this range, three were used, each at a total concentration of 20 mM: buffer X (pKa 5.5) at pH 5.0 and 6.0, buffer Y (pKa 7.5) at pH 7.0 and 8.0, and buffer Z (pKa 9.0) at pH 9.0. As a control, wild-type rates were also measured at pH 6.5 in buffer X alone and in buffer Y alone, and the two rates agreed within 2%. The results are shown in Table 1.\n\nThe researchers noted that for a single ionizable group the deprotonated fraction equals $\\dfrac{1}{1 + 10^{\\,\\text{p}K_a - \\text{pH}}}$, so the rate should reach half of its maximum when the pH equals the pKa of the group. They concluded that each enzyme behaves as if one ionizable group controls catalysis, but that this group does not have the same pKa in the two enzymes. In a follow-up measurement, the circular dichroism spectra of the two proteins were indistinguishable, which suggested that the mutation had not altered the overall fold.",
    "figure": "**Table 1.** Initial rates of ester hydrolysis (µM/min) at 25 °C\n\n| pH | Wild type | D88N |\n|---|---|---|\n| 5.0 | 1 | 2 |\n| 6.0 | 9 | 10 |\n| 7.0 | 50 | 18 |\n| 8.0 | 91 | 20 |\n| 9.0 | 99 | 20 |",
    "questions": [
      {
        "question": "Based on Table 1, the pKa of the group that controls catalysis in wild-type EstQ is closest to:",
        "options": [
          "5.0",
          "6.0",
          "7.0",
          "9.0"
        ],
        "correctAnswer": 2,
        "explanation": "The passage states that the rate is half of its maximum when pH equals the pKa. The wild-type rate levels off near 100 µM/min and is 50 µM/min at pH 7.0. The value 6.0 is the pKa in D88N, whose rate of 10 at pH 6.0 is half of its own maximum of 20.",
        "skill": "enzyme kinetics: pH dependence"
      },
      {
        "question": "Which role for Asp-88 in the wild-type enzyme is best supported by the data?",
        "options": [
          "Its negative charge stabilizes protonated His-152, raising the histidine pKa",
          "Its negative charge stabilizes neutral His-152, lowering the histidine pKa",
          "It is the general base, and His-152 only positions the substrate",
          "It binds the substrate, so removing it weakens substrate affinity"
        ],
        "correctAnswer": 0,
        "explanation": "Removing the negative charge shifts the half-maximal pH from 7.0 to 6.0, so the charge had been favoring the positively charged, protonated histidine and holding its pKa higher. The substrate-binding choice fails because the passage reports the same Km for both enzymes, and D88N keeps a pH-dependent activity, so Asp-88 cannot be the base itself.",
        "skill": "amino acid acid-base chemistry"
      },
      {
        "question": "If the wild-type assay were repeated at pH 4.0 in a suitable buffer, and the enzyme remained folded, the initial rate would be closest to:",
        "options": [
          "0.01 µM/min",
          "0.1 µM/min",
          "0.5 µM/min",
          "1 µM/min"
        ],
        "correctAnswer": 1,
        "explanation": "With a pKa of 7.0, the deprotonated fraction at pH 4.0 is $\\dfrac{1}{1 + 10^{3}}$, about one thousandth, and one thousandth of the maximum of about 100 µM/min is 0.1 µM/min. Well below the pKa each drop of one pH unit cuts the rate tenfold, as the fall from 9 to 1 between pH 6.0 and 5.0 shows, so the rate does not stay at 1.",
        "skill": "Henderson-Hasselbalch reasoning"
      },
      {
        "question": "The control performed at pH 6.5 was designed to rule out which possibility?",
        "options": [
          "That the enzyme unfolds irreversibly in buffer X below pH 6.0",
          "That S hydrolyzes without enzyme in the pH 9.0 assay",
          "That the Km for S differs between wild type and D88N",
          "That the rate jump from pH 6.0 to 7.0 is caused by the buffer switch"
        ],
        "correctAnswer": 3,
        "explanation": "Buffer X was used at pH 6.0 and buffer Y at pH 7.0, so the largest change in the wild-type rate coincides with a change of buffer. Equal rates in X and Y at the same pH show that the identity of the buffer does not affect the enzyme. The control used only wild type at one pH, so it says nothing about Km in the mutant or about hydrolysis without enzyme.",
        "skill": "experimental design: controls"
      },
      {
        "question": "Suppose 2.0 mM of S were completely hydrolyzed in the pH 9.0 assay. The final pH would be closest to:",
        "options": [
          "9.0",
          "8.8",
          "8.0",
          "7.0"
        ],
        "correctAnswer": 1,
        "explanation": "At pH 9.0, buffer Z (pKa 9.0, 20 mM total) is 10 mM acid form and 10 mM base form. Each turnover releases one H⁺, so 2.0 mM of H⁺ converts the mixture to 12 mM acid and 8 mM base, and $\\text{pH} = 9.0 + \\log\\dfrac{8}{12} \\approx 8.8$. The pH does not stay at exactly 9.0 because the H⁺ released is a tenth of the total buffer, and it falls far less than a full unit because the buffer is not exhausted.",
        "skill": "buffers"
      },
      {
        "question": "A process must run at pH 5.0. Which enzyme gives the higher rate under the assay conditions, and why?",
        "options": [
          "Wild type, because its maximum rate is five times higher",
          "Wild type, because its histidine has the higher pKa",
          "Neither, because both enzymes are fully protonated at pH 5.0",
          "D88N, because more of its histidine is deprotonated at pH 5.0"
        ],
        "correctAnswer": 3,
        "explanation": "Table 1 shows 2 µM/min for D88N and 1 µM/min for wild type at pH 5.0. With a pKa of 6.0, about one eleventh of the D88N histidine is deprotonated at pH 5.0, compared with about one hundredth for wild type, which more than offsets the fivefold lower maximum rate. The higher wild-type maximum matters only at pH 7.0 and above.",
        "skill": "data interpretation: enzyme activity"
      }
    ]
  },
  {
    "id": "comp-cp-02",
    "section": "chem-phys",
    "discipline": "physics",
    "title": "A Bench Model of Flow Through Narrowed Vessels",
    "passageText": "Narrowing of an artery raises the pressure difference needed to push blood through it. To study how vessel geometry affects this pressure difference, students built a bench model in which a blood-mimicking fluid (density 1000 kg/m³, viscosity 4.2 mPa·s) flowed through rigid, horizontal glass tubes. Pressure sensors at the two ends of each tube reported the pressure drop, ΔP, along the tube.\n\nIn Experiment 1, a piston pump delivered the fluid at a fixed volume flow rate of 1.2 mL/s regardless of which tube was attached. Four tubes, labeled A through D, were tested one at a time (Table 1). A thin stream of dye injected at the inlet remained a straight thread in every tube, which the students took as evidence that the flow was laminar. They also calculated the Reynolds number, $Re = \\dfrac{\\rho v D}{\\eta}$, where $\\rho$ is the fluid density, $v$ is the average fluid speed, $D$ is the tube diameter and $\\eta$ is the viscosity. Flow in a straight tube usually remains laminar when $Re$ is below about 2000, and the largest value the students obtained was about 200.\n\nIn Experiment 2, the pump was replaced by an elevated reservoir with an overflow drain, which held the pressure difference across whichever tube was attached at a constant 80 Pa. The flow rate was then found by collecting the outflow in a graduated cylinder for 60 s. With tube B attached, the flow rate was 1.2 mL/s, matching Experiment 1.\n\nThe students summarized each tube by its resistance to flow, $R = \\dfrac{\\Delta P}{Q}$, where $Q$ is the volume flow rate, and found that $R$ for a given tube was the same in both experiments. They pointed out that tube resistances combine like resistors in an electric circuit: tubes joined end to end carry the same flow, while tubes joined side by side share the flow and have the same pressure drop.\n\nOne student proposed a different account of Table 1. In this view, the pressure drops arise because the fluid moves faster in a narrow tube, as described by Bernoulli's equation, and not from viscous friction between the fluid and the tube wall.",
    "figure": "**Table 1.** Pressure drop along each tube in Experiment 1 (flow rate 1.2 mL/s)\n\n| Tube | Inner radius (mm) | Length (cm) | ΔP (Pa) |\n|---|---|---|---|\n| A | 4.0 | 10 | 5 |\n| B | 2.0 | 10 | 80 |\n| C | 1.0 | 10 | 1280 |\n| D | 2.0 | 20 | 160 |",
    "questions": [
      {
        "question": "According to Table 1, at a fixed flow rate and tube length, ΔP is proportional to which power of the inner radius r?",
        "options": [
          "$r^{-1}$",
          "$r^{-2}$",
          "$r^{-4}$",
          "$r^{-8}$"
        ],
        "correctAnswer": 2,
        "explanation": "Tubes A, B and C have the same length, and each halving of the radius multiplies ΔP by 16 (5 to 80 to 1280 Pa). A factor of 16 for a factor of 2 in radius means $\\Delta P \\propto r^{-4}$. The choice $r^{-2}$ would describe how the average speed changes, not the pressure drop.",
        "skill": "fluids: viscous flow"
      },
      {
        "question": "In Experiment 1, the average fluid speed in tube C was how many times the average speed in tube A?",
        "options": [
          "4",
          "16",
          "64",
          "256"
        ],
        "correctAnswer": 1,
        "explanation": "The pump fixes the volume flow rate, so speed is inversely proportional to cross-sectional area. Tube C has one quarter the radius of tube A and therefore one sixteenth the area, giving 16 times the speed. The factor 256 is the ratio of the pressure drops, not of the speeds.",
        "skill": "fluids: continuity"
      },
      {
        "question": "If tube C replaced tube B in Experiment 2, the measured flow rate would be closest to:",
        "options": [
          "0.0047 mL/s",
          "0.075 mL/s",
          "0.30 mL/s",
          "1.2 mL/s"
        ],
        "correctAnswer": 1,
        "explanation": "In Experiment 2 the reservoir fixes the pressure difference at 80 Pa, not the flow rate. Table 1 shows that tube C has 16 times the resistance of tube B (1280 Pa compared with 80 Pa at the same flow), so the flow falls to one sixteenth of 1.2 mL/s, or 0.075 mL/s. The flow would stay at 1.2 mL/s only with the pump of Experiment 1.",
        "skill": "fluids: resistance to flow"
      },
      {
        "question": "Tubes B and D are attached side by side to the pump of Experiment 1, so that the 1.2 mL/s divides between them. The pressure drop across the pair is closest to:",
        "options": [
          "240 Pa",
          "120 Pa",
          "53 Pa",
          "40 Pa"
        ],
        "correctAnswer": 2,
        "explanation": "Side by side, the tubes share one pressure drop and their flows add. Tube B carries 1.2 mL/s at 80 Pa and tube D carries 1.2 mL/s at 160 Pa, so at a common pressure drop $P$ the total flow is $1.2\\left(\\dfrac{P}{80} + \\dfrac{P}{160}\\right) = 1.2$, which gives $P \\approx 53\\ \\text{Pa}$. The value 240 Pa would apply if the tubes were joined end to end.",
        "skill": "fluids: resistances in parallel"
      },
      {
        "question": "Which comparison in Table 1 is hardest to reconcile with the student's proposal based on Bernoulli's equation?",
        "options": [
          "Tubes B and D: the speed is equal, but ΔP doubles with length",
          "Tubes A and B: the radius is halved, and ΔP rises 16-fold",
          "Tubes B and C: the radius is halved, and ΔP rises 16-fold",
          "Tubes A and C: the radius is quartered, and ΔP rises 256-fold"
        ],
        "correctAnswer": 0,
        "explanation": "Tubes B and D have the same radius and carry the same flow, so the fluid speed is identical in the two, yet the longer tube has twice the pressure drop. A drop that grows with length at constant speed points to friction along the wall, which Bernoulli's equation ignores. The comparisons between tubes of different radius also involve a change in speed, so they do not separate the two accounts as cleanly.",
        "skill": "fluids: Bernoulli versus viscous losses"
      },
      {
        "question": "In Experiment 1, in which tube was the Reynolds number greatest?",
        "options": [
          "Tube A, because it has the largest diameter",
          "Tube D, because it is the longest of the tubes",
          "It was equal in tubes A, B and C, because Q was fixed",
          "Tube C, because v rises faster than D falls"
        ],
        "correctAnswer": 3,
        "explanation": "At a fixed flow rate, $v$ is proportional to $r^{-2}$ while $D$ is proportional to $r$, so $Re = \\dfrac{\\rho v D}{\\eta}$ is proportional to $r^{-1}$ and is largest in the narrowest tube, C. Length does not appear in the expression, so tube D matches tube B. A larger diameter alone does not raise $Re$ here because the speed falls by more than the diameter grows.",
        "skill": "fluids: laminar and turbulent flow"
      }
    ]
  },
  {
    "id": "comp-cp-03",
    "section": "chem-phys",
    "discipline": "general chemistry",
    "title": "Concentration and Temperature Effects on a Zinc-Copper Cell",
    "passageText": "Students studied how ion concentration and temperature affect the voltage of a galvanic cell. Each cell consisted of a zinc strip in aqueous Zn(NO₃)₂ and a copper strip in aqueous Cu(NO₃)₂, with the two beakers joined by a salt bridge containing KNO₃. The cell reaction is Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). The cell voltage, E, was read with a high-resistance voltmeter so that almost no current flowed during a measurement.\n\nIn the first series, [Zn²⁺] was held at 1.0 M while [Cu²⁺] was lowered by serial tenfold dilution (Table 1). Before each trial the metal strips were polished and rinsed, and fresh solutions were used. All of these readings were taken at 25 °C, and each was stable for at least one minute.\n\nIn the second series, both ions were kept at 1.0 M and the whole cell was placed in a water bath. E fell linearly from 1.101 V at 15 °C to 1.099 V at 35 °C. The instructor explained that the slope of this line is related to the standard entropy change of the cell reaction by $\\Delta S^\\circ = nF\\,\\dfrac{\\Delta E^\\circ}{\\Delta T}$, where $n$ is the number of moles of electrons transferred per mole of reaction and $F \\approx 1.0 \\times 10^{5}\\ \\text{C/mol}$.\n\nFinally, one group returned to the cell from trial 1 at 25 °C and added concentrated aqueous ammonia to the copper beaker only. The pale blue solution turned deep blue, no solid formed, and E dropped to 0.71 V. The group attributed the change to the conversion of nearly all of the Cu²⁺ into the complex ion Cu(NH₃)₄²⁺, and assumed that the copper electrode responds only to free, uncomplexed Cu²⁺ in the same way as in Table 1.\n\nA second group suggested instead that the ammonia had simply raised the electrical resistance of the solution. The instructor replied that a voltmeter drawing almost no current would be insensitive to such a change, and asked both groups to explain why the voltage in Table 1 changes by the same amount with every dilution step even though the amount of Cu²⁺ removed at each step is very different.",
    "figure": "**Table 1.** Cell voltage at 25 °C with [Zn²⁺] = 1.0 M\n\n| Trial | [Cu²⁺] (M) | E (V) |\n|---|---|---|\n| 1 | 1.0 | 1.10 |\n| 2 | 0.10 | 1.07 |\n| 3 | 0.010 | 1.04 |\n| 4 | 0.0010 | 1.01 |",
    "questions": [
      {
        "question": "A copper solution of unknown concentration replaced the Cu(NO₃)₂ solution in trial 1 and gave E = 1.055 V at 25 °C. The [Cu²⁺] of the unknown is closest to:",
        "options": [
          "0.3 M",
          "0.055 M",
          "0.03 M",
          "0.005 M"
        ],
        "correctAnswer": 2,
        "explanation": "Table 1 shows that E falls by 0.03 V for each tenfold dilution, so E depends on the logarithm of [Cu²⁺]. A reading of 1.055 V lies halfway between trials 2 and 3, which corresponds to $10^{-1.5}\\ \\text{M}$, about 0.03 M. The value 0.055 M comes from treating the relation as linear in concentration.",
        "skill": "electrochemistry: Nernst equation"
      },
      {
        "question": "Under the first group's assumptions, the concentration of free Cu²⁺ in the copper beaker after ammonia was added is closest to:",
        "options": [
          "$10^{-4}\\ \\text{M}$",
          "$10^{-7}\\ \\text{M}$",
          "$10^{-10}\\ \\text{M}$",
          "$10^{-13}\\ \\text{M}$"
        ],
        "correctAnswer": 3,
        "explanation": "E fell from 1.10 V to 0.71 V, a drop of 0.39 V. At 0.03 V per tenfold decrease in [Cu²⁺], that is 13 tenfold steps below 1.0 M, or $10^{-13}\\ \\text{M}$. The answer $10^{-7}\\ \\text{M}$ would follow from about 0.06 V per step, which is not the spacing in Table 1.",
        "skill": "electrochemistry: complex ions"
      },
      {
        "question": "If a cell were prepared at 25 °C with [Cu²⁺] = 1.0 M and [Zn²⁺] = 0.010 M, the voltage would be closest to:",
        "options": [
          "1.04 V",
          "1.10 V",
          "1.16 V",
          "1.22 V"
        ],
        "correctAnswer": 2,
        "explanation": "Zn²⁺ is a product of the cell reaction, so diluting it lowers the reaction quotient and raises E, the opposite of diluting the reactant Cu²⁺. Two tenfold dilutions change E by 2 × 0.03 V, giving 1.10 + 0.06 = 1.16 V. The value 1.04 V is the result of diluting Cu²⁺, not Zn²⁺, by the same factor.",
        "skill": "electrochemistry: reaction quotient"
      },
      {
        "question": "Based on the second series of measurements, ΔS° for the cell reaction is closest to:",
        "options": [
          "$-20\\ \\text{J/(mol·K)}$",
          "$-2\\ \\text{J/(mol·K)}$",
          "$+2\\ \\text{J/(mol·K)}$",
          "$+20\\ \\text{J/(mol·K)}$"
        ],
        "correctAnswer": 0,
        "explanation": "E falls by 0.002 V over 20 K, a slope of $-1.0 \\times 10^{-4}\\ \\text{V/K}$. Two moles of electrons are transferred when Zn reduces Cu²⁺, so $\\Delta S^\\circ = (2)(1.0 \\times 10^{5})(-1.0 \\times 10^{-4}) = -20\\ \\text{J/(mol·K)}$. The positive value ignores that the voltage decreases on warming.",
        "skill": "thermodynamics: entropy from cell data"
      },
      {
        "question": "The cell voltage reaches zero when the reaction quotient equals the equilibrium constant K. Extending the trend in Table 1, K for the cell reaction at 25 °C is closest to:",
        "options": [
          "$10^{18}$",
          "$10^{37}$",
          "$10^{74}$",
          "$10^{110}$"
        ],
        "correctAnswer": 1,
        "explanation": "In Table 1 each tenfold increase in the quotient [Zn²⁺]/[Cu²⁺] lowers E by 0.03 V. Starting from 1.10 V at a quotient of 1, the voltage reaches zero after $\\dfrac{1.10}{0.03} \\approx 37$ tenfold steps, so K is about $10^{37}$. The value $10^{18}$ would follow from 0.06 V per step, which contradicts the table.",
        "skill": "electrochemistry: equilibrium constant"
      },
      {
        "question": "When the trial 1 cell is connected to a load and delivers current, which movement of ions through the salt bridge keeps both solutions electrically neutral?",
        "options": [
          "NO₃⁻ toward the zinc beaker and K⁺ toward the copper beaker",
          "K⁺ toward the zinc beaker and NO₃⁻ toward the copper beaker",
          "K⁺ and NO₃⁻ together toward the zinc beaker",
          "K⁺ and NO₃⁻ together toward the copper beaker"
        ],
        "correctAnswer": 0,
        "explanation": "Zinc is oxidized, so Zn²⁺ builds up in the zinc beaker and anions must enter to balance it, while Cu²⁺ is removed from the copper beaker and cations must enter to replace its charge. The reversed pattern would add positive charge where cations are already being produced.",
        "skill": "electrochemistry: galvanic cells"
      }
    ]
  },
  {
    "id": "comp-cp-04",
    "section": "chem-phys",
    "discipline": "physics",
    "title": "Testing a Doppler Ultrasound Probe",
    "passageText": "Doppler ultrasound estimates the speed of blood from the change in frequency of sound scattered by moving red blood cells. To characterize a new handheld probe, engineers pumped a blood-mimicking fluid containing small scattering particles through a straight tube embedded in a block of gel. The particles were about 10 µm across, similar in size to red blood cells and far smaller than the wavelength of the sound. Sound travels at 1500 m/s in both the gel and the fluid.\n\nThe probe contains a single piezoelectric crystal that emits short pulses of ultrasound at frequency f and, between pulses, detects the echoes returning from the particles. The device reports the Doppler shift, Δf, defined as the detected frequency minus the emitted frequency. The angle θ between the sound beam and the axis of the tube could be adjusted, and the pump set the average speed v of the fluid. In every trial the pump was oriented so that, for angles below 90°, the fluid moved toward the probe. Each value in Table 1 is the average of ten readings, which agreed with one another to within 2%.\n\nThe engineers also measured how strongly the gel attenuates sound. The intensity level of the beam fell by 0.5 dB for each centimeter traveled per megahertz of frequency, so a 5.0 MHz beam lost 2.5 dB per centimeter. They noted that an echo crosses the overlying gel twice, once on the way to the tube and once on the way back, and that a loss of 10 dB corresponds to a tenfold drop in intensity.\n\nDepth was found from timing: the device records the delay between emitting a pulse and detecting its echo. The center of the tube lay 3.0 cm below the surface of the gel in all of the trials in Table 1.\n\nA clinician who hoped to examine deeper vessels suggested lowering the operating frequency to 2.5 MHz. One engineer agreed, pointing to the attenuation measurements. Another objected that the Doppler shifts would then be smaller and harder to measure precisely, and argued that the choice of frequency should depend on the depth of the vessel being examined.",
    "figure": "**Table 1.** Doppler shifts measured with the probe\n\n| Trial | f (MHz) | θ | v (m/s) | Δf (Hz) |\n|---|---|---|---|---|\n| 1 | 5.0 | 0° | 0.30 | 2000 |\n| 2 | 5.0 | 60° | 0.30 | 1000 |\n| 3 | 5.0 | 60° | 0.60 | 2000 |\n| 4 | 2.5 | 60° | 0.30 | 500 |\n| 5 | 5.0 | 90° | 0.30 | 0 |",
    "questions": [
      {
        "question": "With f = 5.0 MHz and θ = 60°, the probe reports Δf = 1500 Hz for a tube carrying fluid at an unknown speed. The average speed of the fluid is closest to:",
        "options": [
          "0.23 m/s",
          "0.30 m/s",
          "0.38 m/s",
          "0.45 m/s"
        ],
        "correctAnswer": 3,
        "explanation": "Trials 2 and 3 show that at 5.0 MHz and 60° the shift is proportional to speed: 1000 Hz at 0.30 m/s and 2000 Hz at 0.60 m/s. A shift of 1500 Hz is 1.5 times the trial 2 value, so the speed is 1.5 × 0.30 = 0.45 m/s. The value 0.23 m/s would result from comparing with trial 1, which was taken at a different angle.",
        "skill": "waves: Doppler effect"
      },
      {
        "question": "A user holds the probe so that the beam is perpendicular to an artery and obtains Δf = 0. Based on Table 1, the most justified conclusion is that:",
        "options": [
          "the reading gives no information about the blood speed",
          "the blood in the artery is not moving at that moment",
          "the artery lies too deep for an echo to be detected",
          "the emitted frequency is too low to produce a shift"
        ],
        "correctAnswer": 0,
        "explanation": "In trial 5 the fluid moved at 0.30 m/s, yet the shift at 90° was zero, because the particles had no component of velocity along the beam. A zero reading at 90° is therefore expected whether or not the blood is moving. Concluding that the blood is at rest is contradicted directly by trial 5.",
        "skill": "waves: Doppler effect and geometry"
      },
      {
        "question": "Considering attenuation in the gel alone, changing f from 5.0 MHz to 2.5 MHz would increase the echo intensity from a tube 4.0 cm deep by a factor closest to:",
        "options": [
          "2",
          "3",
          "10",
          "100"
        ],
        "correctAnswer": 2,
        "explanation": "The echo travels 8.0 cm in the gel, down and back. At 5.0 MHz the loss is 2.5 dB/cm × 8.0 cm = 20 dB, and at 2.5 MHz it is 1.25 dB/cm × 8.0 cm = 10 dB, a difference of 10 dB, which the passage equates to a factor of 10. Counting only the 4.0 cm trip down gives a 5 dB difference, a factor of about 3.",
        "skill": "sound: intensity level and attenuation"
      },
      {
        "question": "In the trials of Table 1, the delay between emitting a pulse and detecting its echo from the center of the tube was closest to:",
        "options": [
          "20 µs",
          "40 µs",
          "20 ms",
          "40 ms"
        ],
        "correctAnswer": 1,
        "explanation": "The tube center is 3.0 cm deep, so the pulse travels 6.0 cm in total. The delay is $\\dfrac{0.060\\ \\text{m}}{1500\\ \\text{m/s}} = 4.0 \\times 10^{-5}\\ \\text{s}$, or 40 µs. The value 20 µs counts only the one-way trip.",
        "skill": "sound: pulse-echo timing"
      },
      {
        "question": "A stationary detector placed in this fluid would record a shift of about 1000 Hz from a 5.0 MHz source approaching it at 0.30 m/s. Which statement best explains the 2000 Hz shift in trial 1?",
        "options": [
          "Each particle shifts the sound on receiving it and again on re-emitting it",
          "Each pulse crosses the gel twice, which doubles its total travel time",
          "Each particle moves at twice the average speed that the pump sets",
          "Each echo has twice the wavelength of the pulse that produced it"
        ],
        "correctAnswer": 0,
        "explanation": "A particle moving toward the probe first acts as a moving observer and receives a raised frequency, then acts as a moving source and sends back sound that is raised again by about the same amount, so the two shifts add to roughly 2000 Hz. Travel time through the gel affects when the echo arrives, not its frequency.",
        "skill": "waves: Doppler effect with reflection"
      },
      {
        "question": "If the pump were reversed in trial 2 so that the fluid moved away from the probe at the same speed, the detected frequency would be closest to:",
        "options": [
          "4,998,000 Hz",
          "4,999,000 Hz",
          "5,000,000 Hz",
          "5,001,000 Hz"
        ],
        "correctAnswer": 1,
        "explanation": "Trial 2 gives a shift of 1000 Hz toward higher frequency for fluid approaching the probe. Reversing the flow reverses the sign of the shift but not its size, and Δf is defined as detected minus emitted frequency, so the detected frequency is 5,000,000 − 1000 = 4,999,000 Hz. The value 5,001,000 Hz is the detected frequency in the original trial.",
        "skill": "waves: Doppler effect direction"
      }
    ]
  },
  {
    "id": "comp-cp-05",
    "section": "chem-phys",
    "discipline": "organic chemistry",
    "title": "Selective Reduction of a Keto Ester",
    "passageText": "A student investigated the selectivity of two hydride reducing agents toward compound 1, methyl 4-acetylbenzoate. Compound 1 is a benzene ring bearing two groups on opposite (para) carbons: a methyl ketone, –C(=O)CH₃, and a methyl ester, –C(=O)OCH₃. Before starting, the student predicted that NaBH₄ would reduce both carbonyl groups, since each is attached directly to the ring. The student also recalled that both reagents deliver a hydride ion, H⁻, to a carbonyl carbon, and that LiAlH₄ is the more reactive of the two.\n\nIn Reaction 1, compound 1 was stirred with NaBH₄ in methanol at 0 °C for 30 minutes. The mixture was then neutralized with cold, dilute aqueous NH₄Cl and extracted with ethyl acetate, and evaporation of the organic layer gave product 2. In Reaction 2, compound 1 was added to excess LiAlH₄ in dry tetrahydrofuran. Careful addition of water, followed by extraction with ethyl acetate, gave product 3.\n\nEach compound was analyzed by thin-layer chromatography (TLC) on silica gel with 30% ethyl acetate in hexanes as the mobile phase, by infrared (IR) spectroscopy and by ¹H NMR spectroscopy (Table 1). In addition to the signals listed, each compound showed aromatic signals totaling 4H, and products 2 and 3 showed broad O–H signals that disappeared when D₂O was added. The TLC plates were viewed under ultraviolet light, where every compound appeared as a dark spot because of its aromatic ring, and each isolated product gave a single spot. A solution of product 2 in ethanol did not rotate plane-polarized light.\n\nA second student repeated Reaction 1 but, during the workup, added 2 M aqueous NaOH in place of NH₄Cl and warmed the mixture at 60 °C for one hour before extracting with ethyl acetate. Evaporation of the organic layer left no residue. When the aqueous layer was acidified to pH 2 with HCl, a white solid, product 4, precipitated. Its IR spectrum showed a very broad absorption from 3400 to 2500 cm⁻¹ and a strong band at 1690 cm⁻¹. Its ¹H NMR spectrum retained the doublet at 1.5 ppm and the quartet at 4.9 ppm but lacked the singlet at 3.9 ppm.",
    "figure": "**Table 1.** TLC, IR and ¹H NMR data for compounds 1 to 3\n\n| Compound | Rf | IR bands (cm⁻¹) | ¹H NMR signals, excluding aromatic and O–H (ppm) |\n|---|---|---|---|\n| 1 | 0.60 | 1720, 1685 | 3.9 (singlet, 3H); 2.6 (singlet, 3H) |\n| 2 | 0.35 | 3400 (broad), 1720 | 4.9 (quartet, 1H); 3.9 (singlet, 3H); 1.5 (doublet, 3H) |\n| 3 | 0.10 | 3350 (broad) | 4.9 (quartet, 1H); 4.7 (singlet, 2H); 1.5 (doublet, 3H) |",
    "questions": [
      {
        "question": "Which observation is the strongest evidence that the ester group of compound 1 is still present in product 2?",
        "options": [
          "The broad IR band at 3400 cm⁻¹ in product 2",
          "The NMR quartet at 4.9 ppm in product 2",
          "The decrease in Rf from 0.60 to 0.35",
          "The retained NMR singlet at 3.9 ppm (3H)"
        ],
        "correctAnswer": 3,
        "explanation": "The 3H singlet at 3.9 ppm is the O–CH₃ group of the methyl ester, and it appears unchanged in product 2 but is missing from product 3. The broad IR band, the quartet and the lower Rf all show that an alcohol has formed, which is evidence about the ketone and says nothing about whether the ester survived.",
        "skill": "spectroscopy: ¹H NMR"
      },
      {
        "question": "The methyl signal that appears as a singlet at 2.6 ppm in compound 1 appears as a doublet at 1.5 ppm in product 2 because this methyl group is now:",
        "options": [
          "next to a carbon bearing two hydrogens and closer to the ring",
          "attached to an oxygen and coupled to the hydroxyl hydrogen",
          "next to a carbon bearing one hydrogen and no longer beside a carbonyl",
          "next to a carbonyl carbon and coupled to the aromatic hydrogens"
        ],
        "correctAnswer": 2,
        "explanation": "Reducing the ketone turns C=O into CH(OH), so the neighboring methyl is split into a doublet by that one hydrogen, which itself appears as the 1H quartet at 4.9 ppm. Losing the adjacent carbonyl also moves the methyl upfield from 2.6 to 1.5 ppm. A methyl attached to oxygen would appear near 3.9 ppm, like the ester methyl.",
        "skill": "spectroscopy: splitting and chemical shift"
      },
      {
        "question": "If the TLC analysis were repeated with 10% ethyl acetate in hexanes as the mobile phase, which result is expected?",
        "options": [
          "All three Rf values decrease, and their order is unchanged",
          "All three Rf values increase, and their order is unchanged",
          "All three Rf values decrease, and their order is reversed",
          "All three Rf values stay the same, since the silica is unchanged"
        ],
        "correctAnswer": 0,
        "explanation": "A mobile phase with less ethyl acetate is less polar and competes less well with silica for the compounds, so every spot travels a shorter distance. The order still follows polarity, with compound 1 (no O–H) highest and the diol 3 lowest, as in Table 1. A more polar solvent, not a less polar one, would raise the Rf values.",
        "skill": "separations: chromatography"
      },
      {
        "question": "Which explanation best accounts for the empty organic layer in the second student's workup?",
        "options": [
          "Hydroxide deprotonated the alcohol of 2, giving a water-soluble alkoxide",
          "Hydroxide reversed the reduction, and compound 1 evaporated on warming",
          "Hydroxide reduced the ester of 2, giving a water-soluble diol",
          "Hydroxide hydrolyzed the ester of 2, giving a water-soluble carboxylate"
        ],
        "correctAnswer": 3,
        "explanation": "Product 4 has lost the O–CH₃ singlet, shows the very broad O–H and 1690 cm⁻¹ bands of a carboxylic acid, and precipitated only when the aqueous layer was acidified. Warm NaOH therefore hydrolyzed the ester to a carboxylate salt that stayed in the water. An alcohol is far too weak an acid to be held in 2 M NaOH as an alkoxide, and that account would not explain the missing 3.9 ppm signal.",
        "skill": "carboxylic acid derivatives: ester hydrolysis and extraction"
      },
      {
        "question": "In Reaction 2, what became of the O–CH₃ group of compound 1?",
        "options": [
          "It remains in product 3 as an ether and gives the signal at 4.7 ppm",
          "It was reduced to the CH₂ group that gives the signal at 4.7 ppm",
          "It was released as methanol and left behind in the aqueous layer",
          "It was converted to the CH₃ group that gives the signal at 1.5 ppm"
        ],
        "correctAnswer": 2,
        "explanation": "Product 3 has no 3H singlet at 3.9 ppm and no carbonyl band, so the ester was reduced to a primary alcohol and its alkoxy portion was expelled as methoxide, which becomes methanol on adding water. The 2H singlet at 4.7 ppm is the new ring-bound CH₂OH carbon, which came from the ester carbonyl carbon. A surviving methyl ether would integrate for 3H, not 2H.",
        "skill": "carbonyl chemistry: hydride reduction"
      },
      {
        "question": "Which statement best explains why the solution of product 2 did not rotate plane-polarized light?",
        "options": [
          "Product 2 has no stereocenter, because the former ketone carbon stays planar",
          "Hydride added to either face of the planar ketone, giving a racemic mixture",
          "Product 2 is a meso compound that contains an internal mirror plane",
          "The ester group cancels the rotation produced by the alcohol stereocenter"
        ],
        "correctAnswer": 1,
        "explanation": "The carbon that gives the 1H quartet in product 2 carries four different groups (H, OH, CH₃ and the ring), so it is a stereocenter. NaBH₄ is achiral and attacks the two faces of the planar ketone equally, producing equal amounts of two enantiomers whose rotations cancel. A meso compound requires at least two stereocenters, and product 2 has only one.",
        "skill": "stereochemistry"
      }
    ]
  },
  {
    "id": "comp-cp-06",
    "section": "chem-phys",
    "discipline": "physics",
    "title": "Charging an Artificial Lipid Bilayer",
    "passageText": "A cell membrane separates two conducting salt solutions with a thin insulating layer of lipid, so it stores charge in much the same way as a parallel-plate capacitor. To study this property without the complications of a living cell, a student formed artificial lipid bilayers across a circular aperture in a thin plastic partition that divided a chamber into two compartments. Both compartments held the same salt solution, and each contained a silver chloride electrode connected to a voltage source and a sensitive current amplifier. The aperture could be exchanged for one of a different area.\n\nThe student modeled the bilayer as a capacitor of capacitance $C$ in parallel with a very large leak resistance $R_m$. A resistor $R_s = 10\\ \\text{M}\\Omega$ was wired in series with the chamber, and the resistance of the electrodes and solutions was negligible by comparison. At time zero a constant 50 mV was applied across the whole series combination. The current began at its largest value and then decayed exponentially, with time constant $\\tau = R_s C$, toward a small steady value $I_{ss}$. Because $R_m$ was at least 100 times $R_s$ in every trial, essentially all of the 50 mV appeared across the bilayer once the current was steady.\n\nBilayers were formed from one of two phospholipids. Lipid A has two 16-carbon chains, and lipid B has two chains that are longer. The capacitance of a parallel-plate capacitor is $C = \\dfrac{\\kappa \\varepsilon_0 A}{d}$, where $A$ is the plate area, $d$ is the thickness of the insulating layer, and $\\kappa$ is its dielectric constant. The student assumed that $\\kappa$ was the same for both lipids, since the interior of each bilayer consists of hydrocarbon chains, and that each bilayer covered the whole aperture.\n\nIn Trial 4, a bilayer of lipid A was formed and a small amount of peptide P was then added to one compartment. Before any bilayer was formed, the student had also applied the 50 mV step across the open aperture, and the current reached its steady value in less than 0.1 ms. Each time constant in Table 1 is the mean of five steps, and repeated values agreed within 3%.",
    "figure": "**Table 1.** Response to a 50 mV step with a 10 MΩ series resistor\n\n| Trial | Lipid | Aperture area (mm²) | Time constant (ms) | Steady current (pA) |\n|---|---|---|---|---|\n| 1 | A | 0.10 | 8.0 | 0.50 |\n| 2 | A | 0.20 | 16 | 1.0 |\n| 3 | B | 0.20 | 12 | 0.50 |\n| 4 | A, with peptide P | 0.20 | 16 | 50 |",
    "questions": [
      {
        "question": "The capacitance of the bilayer in Trial 1 is closest to:",
        "options": [
          "0.08 nF",
          "0.8 nF",
          "8 nF",
          "80 nF"
        ],
        "correctAnswer": 1,
        "explanation": "The passage gives $\\tau = R_s C$, so $C = \\dfrac{8.0 \\times 10^{-3}\\ \\text{s}}{1.0 \\times 10^{7}\\ \\Omega} = 8 \\times 10^{-10}\\ \\text{F}$, or 0.8 nF. The value 80 nF comes from multiplying the time constant in milliseconds by the resistance in megohms instead of dividing in SI units.",
        "skill": "RC circuits: time constant"
      },
      {
        "question": "Under the student's assumptions, the ratio of the thickness of the lipid B bilayer to the thickness of the lipid A bilayer is closest to:",
        "options": [
          "0.56",
          "0.75",
          "1.33",
          "1.78"
        ],
        "correctAnswer": 2,
        "explanation": "Trials 2 and 3 use the same aperture area and the same series resistor, so capacitance is proportional to the time constant and $C_B/C_A = 12/16 = 0.75$. Since $C$ is inversely proportional to $d$ at fixed area and $\\kappa$, the thickness ratio is the inverse, about 1.33. The value 0.75 is the capacitance ratio, not the thickness ratio.",
        "skill": "capacitance: parallel-plate geometry"
      },
      {
        "question": "Comparing Trial 4 with Trial 2, which conclusion about peptide P is best supported?",
        "options": [
          "It thins the bilayer, because the steady current is 50 times larger",
          "It enlarges the bilayer area, because the steady current is 50 times larger",
          "It lowers the dielectric constant, because the time constant is unchanged",
          "It adds conducting paths but leaves the bilayer geometry unchanged"
        ],
        "correctAnswer": 3,
        "explanation": "The time constant is 16 ms in both trials, so the capacitance, and with it the area, thickness and dielectric constant, is unchanged. Only the steady current rises, from 1.0 pA to 50 pA, which means the leak resistance fell 50-fold. Thinning the bilayer is tempting but would have raised the capacitance and lengthened the time constant.",
        "skill": "capacitors and resistors in a membrane model"
      },
      {
        "question": "If the step in Trial 2 were 100 mV instead of 50 mV, how would the time constant and the energy stored in the bilayer at steady state compare with their values at 50 mV?",
        "options": [
          "The time constant is unchanged and the energy is four times as large",
          "The time constant is unchanged and the energy is twice as large",
          "The time constant doubles and the energy is twice as large",
          "The time constant doubles and the energy is four times as large"
        ],
        "correctAnswer": 0,
        "explanation": "The time constant $R_s C$ depends only on the resistor and the capacitance, not on the applied voltage. The passage says essentially all of the applied voltage ends up across the bilayer, and stored energy is $\\dfrac{1}{2}CV^2$, so doubling the voltage quadruples the energy. Doubling is what happens to the stored charge, not the energy.",
        "skill": "capacitor energy"
      },
      {
        "question": "Applying the step across the open aperture, before a bilayer was formed, was most useful for ruling out which possibility?",
        "options": [
          "That peptide P carries current only when a bilayer is present",
          "That the leak resistance of a bilayer depends on its area",
          "That lipid B forms a thicker bilayer than lipid A does",
          "That the decay times in Table 1 reflect the apparatus alone"
        ],
        "correctAnswer": 3,
        "explanation": "With no bilayer the current settled in under 0.1 ms, far shorter than the 8 to 16 ms decays in Table 1. The slow decays therefore arise from charging the bilayer and not from the electrodes, solutions or recording equipment. The open-aperture test involves no lipid or peptide, so it cannot address the other possibilities.",
        "skill": "experimental controls"
      },
      {
        "question": "If Trial 1 were repeated with a 20 MΩ series resistor in place of the 10 MΩ resistor, the time constant and steady current would be closest to:",
        "options": [
          "4.0 ms and 0.50 pA",
          "16 ms and 0.50 pA",
          "16 ms and 0.25 pA",
          "8.0 ms and 0.25 pA"
        ],
        "correctAnswer": 1,
        "explanation": "The time constant $R_s C$ doubles to 16 ms when $R_s$ doubles. The steady current is set by the total resistance, which is dominated by a leak resistance of $\\dfrac{50\\ \\text{mV}}{0.50\\ \\text{pA}} = 100\\ \\text{G}\\Omega$; adding another 10 MΩ changes it by about 0.01%, so the current stays near 0.50 pA. Halving the current would be correct only if the series resistor limited the steady current.",
        "skill": "RC circuits: series resistance"
      }
    ]
  },
  {
    "id": "comp-cp-07",
    "section": "chem-phys",
    "discipline": "general chemistry",
    "title": "Two Osmometers and an Unexplained Serum Reading",
    "passageText": "Clinical laboratories report the osmolality of serum, the total moles of dissolved particles per kilogram of water, as a check on a patient's fluid and electrolyte status. Most instruments obtain it from the freezing-point depression, $\\Delta T_f = K_f\\, i\\, m$, where $m$ is the molality of the solute, $i$ is the number of independent particles produced per formula unit, and $K_f = 1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$ for water. The instrument cools the sample, records its freezing point, and displays the product $i\\,m$ in milliosmoles per kilogram (mOsm/kg), so that a reading of 1000 mOsm/kg corresponds to a freezing point of −1.86 °C.\n\nA technician checked a freezing-point osmometer with four solutions, each prepared with 0.100 mol of solute per kilogram of water. All four solutions were clear, with no undissolved solid, and each was measured three times with readings that agreed within 1 mOsm/kg. The readings are shown in Table 1.\n\nThe technician then analyzed serum from a patient who had arrived confused and breathing rapidly. The hospital estimates serum osmolality from three routinely measured solutes as 2[Na⁺] + [glucose] + [urea], with each concentration in mmol/kg. For this patient the estimate was 290 mOsm/kg, but the freezing-point reading was 340 mOsm/kg, and a repeat measurement on a fresh portion of the sample gave the same value.\n\nThe same serum was run on a second instrument, a vapor-pressure osmometer. This device seals the sample in a small chamber and determines how far the dissolved particles have lowered the vapor pressure of water above it. Its calibration assumes that the solutes themselves do not evaporate. A solute that is about as volatile as water adds its own vapor to the chamber and goes largely undetected. The vapor-pressure reading for the patient's serum was 291 mOsm/kg. On each of the four solutions in Table 1, the two instruments had agreed within 2 mOsm/kg.\n\nThe technician proposed two explanations for the gap between the estimate and the freezing-point reading. Under Hypothesis 1, the serum contained an unmeasured nonvolatile solute, such as a sugar alcohol given intravenously. Under Hypothesis 2, it contained an unmeasured volatile solute, such as a small alcohol that the patient had swallowed.",
    "figure": "**Table 1.** Freezing-point osmometer readings for solutions containing 0.100 mol of solute per kg of water\n\n| Solute | Reading (mOsm/kg) |\n|---|---|\n| Glucose | 100 |\n| NaCl | 186 |\n| MgSO₄ | 130 |\n| CaCl₂ | 260 |",
    "questions": [
      {
        "question": "Based on Table 1, the value of $i$ for CaCl₂ at this concentration is closest to:",
        "options": [
          "1.3",
          "2.0",
          "2.6",
          "3.0"
        ],
        "correctAnswer": 2,
        "explanation": "The instrument displays $i\\,m$, and $m$ is 100 mmol/kg, so $i = 260/100 = 2.6$. The value 3.0 is the ideal number of ions per formula unit, which the measured reading falls short of.",
        "skill": "colligative properties: van't Hoff factor"
      },
      {
        "question": "Which statement best accounts for the MgSO₄ reading being lower than the NaCl reading?",
        "options": [
          "MgSO₄ has the larger molar mass, so 0.100 mol of it supplies fewer particles",
          "Mg²⁺ and SO₄²⁻ attract each other more strongly, so more of them stay paired",
          "MgSO₄ is less soluble, so part of the 0.100 mol never entered the solution",
          "Mg²⁺ and SO₄²⁻ are heavier ions, so each one lowers the freezing point less"
        ],
        "correctAnswer": 1,
        "explanation": "Both salts give two ions per formula unit, yet MgSO₄ reads 130 against 186 for NaCl, so fewer independent particles are present. Doubly charged ions attract each other about four times as strongly as singly charged ions and spend more time as pairs that count as one particle. Incomplete dissolving is ruled out by the statement that every solution was clear, and a colligative property does not depend on the mass of the particles.",
        "skill": "solutions: ion pairing"
      },
      {
        "question": "A solution contains 0.100 mol of glucose and 0.100 mol of NaCl in the same kilogram of water. If each solute behaves as it does in Table 1, the freezing-point reading would be closest to:",
        "options": [
          "186 mOsm/kg",
          "200 mOsm/kg",
          "286 mOsm/kg",
          "300 mOsm/kg"
        ],
        "correctAnswer": 2,
        "explanation": "Particle contributions add, so the reading is 100 + 186 = 286 mOsm/kg. The value 300 assumes NaCl contributes exactly two particles per formula unit, which Table 1 shows it does not at this concentration.",
        "skill": "colligative properties: additivity"
      },
      {
        "question": "Which hypothesis do the results for the patient's serum support, and why?",
        "options": [
          "Hypothesis 1, because the freezing-point reading is above the estimate",
          "Hypothesis 1, because the two instruments agree on the Table 1 solutions",
          "Hypothesis 2, because the freezing-point reading is above the estimate",
          "Hypothesis 2, because the vapor-pressure reading matches the estimate"
        ],
        "correctAnswer": 3,
        "explanation": "A nonvolatile extra solute would raise both readings to about 340, but the vapor-pressure instrument read 291, essentially the estimate of 290. The passage says a volatile solute goes largely undetected by that instrument while still lowering the freezing point, which is the pattern seen. The freezing-point reading being above the estimate shows only that some unmeasured solute is present and fits either hypothesis.",
        "skill": "hypothesis testing with colligative data"
      },
      {
        "question": "Suppose the unmeasured solute is a single nonelectrolyte with a molar mass of 46 g/mol. The mass of this solute per kilogram of serum water is closest to:",
        "options": [
          "0.23 g",
          "2.3 g",
          "4.6 g",
          "16 g"
        ],
        "correctAnswer": 1,
        "explanation": "The unmeasured solute accounts for 340 − 290 = 50 mOsm/kg, and a nonelectrolyte has $i = 1$, so its molality is 0.050 mol/kg. Then $0.050\\ \\text{mol} \\times 46\\ \\text{g/mol} = 2.3\\ \\text{g}$. The value 16 g comes from using the whole 340 mOsm/kg reading rather than the 50 mOsm/kg gap.",
        "skill": "molality and molar mass"
      },
      {
        "question": "Assuming each solute keeps the value of $i$ implied by Table 1, which solution has the lowest freezing point?",
        "options": [
          "0.20 mol/kg glucose",
          "0.10 mol/kg NaCl",
          "0.15 mol/kg MgSO₄",
          "0.07 mol/kg CaCl₂"
        ],
        "correctAnswer": 0,
        "explanation": "The lowest freezing point belongs to the largest $i\\,m$: glucose gives $1.0 \\times 200 = 200$, NaCl gives 186, MgSO₄ gives $1.3 \\times 150 = 195$, and CaCl₂ gives $2.6 \\times 70 = 182$ mOsm/kg. Glucose wins despite producing the fewest particles per formula unit. Choosing CaCl₂ because it has the largest $i$ ignores its low molality.",
        "skill": "colligative properties: freezing-point depression"
      }
    ]
  },
  {
    "id": "comp-cp-08",
    "section": "chem-phys",
    "discipline": "biochemistry",
    "title": "Characterizing Four Proteins by Charge and Size",
    "passageText": "A research group purified four proteins, W, X, Y and Z, from a bacterial extract and characterized them with three separation methods in order to learn the charge, size and subunit makeup of each. The isoelectric point (pI) of each protein had been determined beforehand.\n\nExperiment 1. A mixture of the four proteins was loaded at pH 6.0, in a buffer of low salt concentration, onto a column of resin beads carrying covalently attached sulfonate (–SO₃⁻) groups. After unbound material had washed through, the NaCl concentration of the buffer was raised steadily from 0 to 500 mM while the pH was held at 6.0, and the NaCl concentration at which each protein left the column was recorded.\n\nExperiment 2. Each protein was passed separately, in its native state, through a gel-filtration column packed with porous beads. Proteins too large to enter the pores travel around the beads and leave the column early, and smaller proteins leave later. Four globular standards of 120, 60, 30 and 15 kDa left this column at 9, 12, 15 and 18 mL, respectively.\n\nExperiment 3. Each protein was heated in the detergent sodium dodecyl sulfate (SDS) and run on a polyacrylamide gel. SDS unfolds proteins and disrupts noncovalent contacts between polypeptide chains, but it leaves covalent bonds intact. One set of samples was prepared without a reducing agent. A second set was prepared with β-mercaptoethanol, which reduces disulfide bonds. Band masses were read from marker proteins run on the same gel, and each protein gave a single band under each condition.\n\nA separate sample of the mixture that had been kept at pH 6.0 in the loading buffer for 24 hours gave the same results in Experiments 2 and 3 as freshly prepared protein. Results of the three experiments are shown in Table 1.\n\nThe group planned to follow these measurements with isoelectric focusing, in which proteins migrate in an electric field through a gel containing a stable pH gradient and stop where they carry no net charge. In the apparatus available, the gradient ran from pH 3 at the anode (the positive electrode) to pH 10 at the cathode.",
    "figure": "**Table 1.** Results of Experiments 1 to 3\n\n| Protein | pI | NaCl at elution, Experiment 1 (mM) | Elution volume, Experiment 2 (mL) | SDS gel band, no reducing agent (kDa) | SDS gel band, with reducing agent (kDa) |\n|---|---|---|---|---|---|\n| W | 4.5 | did not bind | 12 | 60 | 60 |\n| X | 7.0 | 150 | 12 | 30 | 30 |\n| Y | 9.5 | 400 | 15 | 30 | 15 |\n| Z | 8.0 | 250 | 18 | 15 | 15 |",
    "questions": [
      {
        "question": "Which protein carried a net negative charge under the loading conditions of Experiment 1?",
        "options": [
          "W",
          "X",
          "Y",
          "Z"
        ],
        "correctAnswer": 0,
        "explanation": "A protein is net negative when the pH is above its pI, and only W, with a pI of 4.5, has a pI below the loading pH of 6.0. This is why W alone failed to bind the negatively charged sulfonate resin. X, Y and Z have pI values above 6.0 and were net positive.",
        "skill": "isoelectric point and net charge"
      },
      {
        "question": "The results for protein X are most consistent with which native structure?",
        "options": [
          "A single 30 kDa polypeptide chain",
          "Two 30 kDa chains held together noncovalently",
          "Two 30 kDa chains joined by a disulfide bond",
          "Four 15 kDa chains held together noncovalently"
        ],
        "correctAnswer": 1,
        "explanation": "Native X leaves the gel-filtration column at 12 mL, the volume of the 60 kDa standard, yet SDS alone breaks it into 30 kDa chains. Because SDS disrupts only noncovalent contacts, the two chains are not covalently linked. A disulfide-linked dimer would have stayed at 60 kDa until the reducing agent was added, which is not what the gel shows.",
        "skill": "protein quaternary structure"
      },
      {
        "question": "If Experiment 1 were repeated with loading and elution carried out at pH 7.5, which proteins would be expected to bind to the resin?",
        "options": [
          "W and X only",
          "X, Y and Z",
          "Y and Z only",
          "Y only"
        ],
        "correctAnswer": 2,
        "explanation": "The sulfonate resin binds proteins that are net positive, which requires a pI above the buffer pH. At pH 7.5 that is true for Y (9.5) and Z (8.0) but no longer for X, whose pI of 7.0 is now below the pH. Including X repeats the pH 6.0 result without accounting for the change in its charge.",
        "skill": "ion-exchange chromatography"
      },
      {
        "question": "In the planned isoelectric focusing experiment, the mixture is applied to the gel at the position where the pH is 8.0. Which proteins will initially migrate toward the anode?",
        "options": [
          "Y only",
          "Y and Z only",
          "W only",
          "W and X only"
        ],
        "correctAnswer": 3,
        "explanation": "At pH 8.0, W (pI 4.5) and X (pI 7.0) are above their pI values and net negative, so they move toward the positive electrode, the anode, which is also the low-pH end where their pI values lie. Z is at its pI and does not move, and Y is net positive and moves toward the cathode. Choosing W alone overlooks that X is also above its pI.",
        "skill": "isoelectric focusing"
      },
      {
        "question": "A variant of one of the four proteins, in which a single cysteine is replaced by serine, leaves the gel-filtration column at 18 mL instead of at its original volume. The variant is most likely derived from:",
        "options": [
          "W",
          "X",
          "Y",
          "Z"
        ],
        "correctAnswer": 2,
        "explanation": "Y is the only protein whose SDS band changes when a reducing agent is added, from 30 to 15 kDa, so its two 15 kDa chains are joined by a disulfide bond. Removing a cysteine that forms this bond would leave separate 15 kDa chains, which elute at 18 mL like the 15 kDa standard. Z already elutes at 18 mL, and the 30 kDa chains of X could not elute later than 15 mL.",
        "skill": "disulfide bonds and gel filtration"
      },
      {
        "question": "Which explanation is most consistent with protein Y requiring a higher NaCl concentration than protein Z to leave the column in Experiment 1?",
        "options": [
          "At pH 6.0, Y carries more net positive charge and binds the resin more tightly",
          "At pH 6.0, Y carries more net negative charge and binds the resin more tightly",
          "Y has the larger native mass, so it enters fewer of the pores in the resin",
          "Y contains a disulfide bond, which links it covalently to the sulfonate groups"
        ],
        "correctAnswer": 0,
        "explanation": "The pI of Y (9.5) lies farther above the column pH of 6.0 than the pI of Z (8.0), so Y is expected to carry more net positive charge and to need more competing Na⁺ to displace it from the sulfonate groups. Mass does not explain the order, since X is the largest bound protein and elutes first, at 150 mM.",
        "skill": "ion-exchange chromatography: salt elution"
      }
    ]
  },
  {
    "id": "comp-cp-09",
    "section": "chem-phys",
    "discipline": "physics",
    "title": "A Bench Model of Refractive Errors",
    "passageText": "Students built a bench model of the human eye to study how refractive errors arise and how they are corrected. The model consisted of an adjustable converging lens, which stood in for the combined cornea and lens of the eye, and a flat screen, which stood in for the retina. The lens was a transparent flexible shell filled with fluid. Pumping fluid in made its surfaces more strongly curved and raised its power, and pumping fluid out did the reverse. Its power could be set anywhere from 10.0 D to 14.0 D, but no lower and no higher. Power in diopters (D) is the reciprocal of the focal length in meters, and the lens obeys the thin-lens equation $\\dfrac{1}{f} = \\dfrac{1}{d_o} + \\dfrac{1}{d_i}$, where $d_o$ and $d_i$ are the object and image distances. When a second thin lens is placed in contact with the first, the power of the pair is the sum of the two powers.\n\nThree versions of the model differed only in the distance from the lens to the screen. In model E this distance was 10.0 cm. In model M the screen was farther from the lens, and in model H it was closer. For each model, the students placed an illuminated object at a chosen distance and adjusted the lens until the image on the screen was as sharp as possible, then recorded the lens power (Table 1). The \"very distant\" object was a lamp on the far side of a large hall, whose light reached the lens as essentially parallel rays.\n\nTwo further observations were made. First, an adjustable circular opening was mounted just in front of the lens. With model M viewing the very distant lamp, the image was blurred at every lens setting, but it became noticeably sharper, and dimmer, when the opening was narrowed. Second, all of the measurements in Table 1 were made with a yellow filter over the lamp. The fluid in the lens has a slightly higher index of refraction for blue light than for yellow light, and a slightly lower index for red light. The corrective lenses available to the students were thin glass lenses with powers between −5.0 D and +5.0 D.",
    "figure": "**Table 1.** Lens power that gave the sharpest image on the screen\n\n| Model | Lens-to-screen distance (cm) | Object distance | Lens power (D) |\n|---|---|---|---|\n| E | 10.0 | very distant | 10.0 |\n| E | 10.0 | 25 cm | 14.0 |\n| M | 12.5 | very distant | no sharp image |\n| M | 12.5 | 50 cm | 10.0 |\n| H | 8.0 | very distant | 12.5 |\n| H | 8.0 | 100 cm | 13.5 |",
    "questions": [
      {
        "question": "A thin corrective lens is placed in contact with the lens of model H so that the very distant lamp is in sharp focus with the adjustable lens set to 10.0 D. The power of the corrective lens is:",
        "options": [
          "−2.5 D",
          "−2.0 D",
          "+2.0 D",
          "+2.5 D"
        ],
        "correctAnswer": 3,
        "explanation": "Table 1 shows that model H needs a total of 12.5 D to focus the distant lamp on its screen. Powers of lenses in contact add, so the corrective lens must supply 12.5 − 10.0 = +2.5 D. A negative lens would move the image even farther behind a screen that is already too close.",
        "skill": "lenses in contact: corrective lenses"
      },
      {
        "question": "With no corrective lens, the nearest object that model M can bring into sharp focus is at a distance closest to:",
        "options": [
          "17 cm",
          "20 cm",
          "25 cm",
          "50 cm"
        ],
        "correctAnswer": 0,
        "explanation": "With the screen at 12.5 cm, the image term $\\dfrac{1}{d_i}$ is 8.0 D, as the 50 cm row confirms (2.0 + 8.0 = 10.0 D). At the maximum setting of 14.0 D, $\\dfrac{1}{d_o} = 14.0 - 8.0 = 6.0\\ \\text{D}$, so $d_o$ is about 0.17 m. The value 25 cm is the nearest distance for model E, and 50 cm is the farthest, not the nearest, distance that M can focus.",
        "skill": "thin-lens equation: near point"
      },
      {
        "question": "Model M is fitted with a corrective lens in contact with its lens so that the very distant lamp is in sharp focus with the adjustable lens set to 10.0 D. Compared with the sharp image of the same lamp on the screen of model E, the image on the screen of model M is:",
        "options": [
          "0.64 times as tall",
          "0.80 times as tall",
          "1.25 times as tall",
          "1.56 times as tall"
        ],
        "correctAnswer": 2,
        "explanation": "A ray through the center of a thin lens is undeviated, so for an object of fixed angular size the image height is proportional to the lens-to-screen distance. The ratio is 12.5 cm to 10.0 cm, or 1.25. The value 0.80 inverts the ratio, and 1.56 would be the ratio of image areas.",
        "skill": "image formation: magnification"
      },
      {
        "question": "Narrowing the opening sharpened the image in model M because the smaller opening:",
        "options": [
          "raised the power of the lens, moving the focal point back to the screen",
          "narrowed the cone of rays, so they covered a smaller spot on the screen",
          "removed blue and red light, which focus at other distances than yellow",
          "increased diffraction at its edge, bending the rays toward the screen"
        ],
        "correctAnswer": 1,
        "explanation": "The lens still focuses the lamp's light 10 cm or less behind it, in front of the screen at 12.5 cm, so each point of the lamp spreads into a blur spot on the screen. A smaller opening admits a narrower cone of rays, which makes that spot smaller and, with less light admitted, dimmer. The opening does not change the lens power, and the filter had already limited the light to yellow.",
        "skill": "geometrical optics: aperture and blur"
      },
      {
        "question": "Model E is set so that the very distant lamp, seen through the yellow filter, is in sharp focus. The yellow filter is then replaced by a blue filter without any change to the lens setting, and the image becomes slightly blurred. Which change would restore a sharp image?",
        "options": [
          "Adding a weak converging lens in contact with the lens",
          "Moving the screen slightly farther from the lens",
          "Pumping a small amount of fluid into the lens",
          "Adding a weak diverging lens in contact with the lens"
        ],
        "correctAnswer": 3,
        "explanation": "The fluid has a higher index for blue light, so the lens bends blue light more and focuses it in front of the screen, as in model M. A weak diverging lens lowers the total power and moves the image back to the screen. The lens is already at its 10.0 D minimum for this object, and pumping fluid in, adding a converging lens, or moving the screen away would each make the mismatch worse.",
        "skill": "dispersion and chromatic focus"
      },
      {
        "question": "For the second row of Table 1 (model E, object at 25 cm), the image on the screen is:",
        "options": [
          "real, upright, and 0.40 times the height of the object",
          "real, inverted, and 0.40 times the height of the object",
          "real, inverted, and 2.5 times the height of the object",
          "virtual, upright, and 2.5 times the height of the object"
        ],
        "correctAnswer": 1,
        "explanation": "An image that forms on a screen is real, and a real image made by a single converging lens is inverted. The magnification is $-\\dfrac{d_i}{d_o} = -\\dfrac{10}{25} = -0.40$. The value 2.5 inverts the ratio of image distance to object distance.",
        "skill": "thin lenses: image properties"
      }
    ]
  },
  {
    "id": "comp-cp-10",
    "section": "chem-phys",
    "discipline": "general chemistry",
    "title": "Iodide and the Decomposition of Hydrogen Peroxide",
    "passageText": "Hydrogen peroxide decomposes slowly in water according to 2H₂O₂(aq) → 2H₂O(l) + O₂(g). The reaction is much faster when potassium iodide is dissolved in the solution. A student studied the iodide-assisted reaction in two ways, first measuring how fast it proceeds under different conditions and then measuring how much heat it releases.\n\nExperiment 1 (initial rates). Solutions of H₂O₂ and KI were mixed in a sealed flask held in a water bath, and the O₂ released was collected in a gas syringe. From the volume collected over the first minute, during which less than 2% of the H₂O₂ had reacted, the student calculated the initial rate of O₂ formation, expressed as moles of O₂ produced per liter of solution per second. Trial 5 contained no KI. The concentrations listed in Table 1 are those in the flask immediately after mixing. At the end of Trial 3 the reaction was allowed to run to completion, and a titration showed that the iodide concentration was still 0.030 M.\n\nExperiment 2 (calorimetry). In an insulated cup, 50.0 mL of 1.00 M H₂O₂ was mixed with 50.0 mL of 0.40 M KI, with both solutions initially at 22.0 °C. The temperature rose smoothly and reached a maximum of 34.0 °C after about 25 minutes, by which time bubbling had stopped. A second run with fresh solutions gave the same temperature rise. The student took the mass of the mixture to be 100 g and its specific heat to be 4.0 J/(g·°C), and assumed that the cup itself absorbed no heat and that none escaped to the surroundings.\n\nThe student noted one limitation in relating the two experiments. The rates in Experiment 1 were measured at fixed temperatures, whereas in Experiment 2 the mixture warmed as it reacted, so no rate constant was extracted from the calorimetry trace. The student also noted that the solution in every trial of Experiment 1 remained colorless, whereas dissolved I₂ would have turned it yellow-brown. In a check of the gas syringe, a flask of pure water held in the 35 °C bath for 10 minutes delivered no measurable volume of gas.",
    "figure": "**Table 1.** Initial rates of O₂ formation in Experiment 1\n\n| Trial | [H₂O₂] (M) | [I⁻] (M) | Temperature (°C) | Initial rate (10⁻⁶ M/s) |\n|---|---|---|---|---|\n| 1 | 0.10 | 0.010 | 25 | 5.0 |\n| 2 | 0.20 | 0.010 | 25 | 10 |\n| 3 | 0.20 | 0.030 | 25 | 30 |\n| 4 | 0.10 | 0.010 | 35 | 10 |\n| 5 | 0.10 | 0 | 25 | less than 0.05 |",
    "questions": [
      {
        "question": "Based on Table 1, the initial rate of O₂ formation at 25 °C in a mixture containing 0.30 M H₂O₂ and 0.020 M I⁻ would be closest to:",
        "options": [
          "10 × 10⁻⁶ M/s",
          "15 × 10⁻⁶ M/s",
          "30 × 10⁻⁶ M/s",
          "60 × 10⁻⁶ M/s"
        ],
        "correctAnswer": 2,
        "explanation": "Trials 1 and 2 show the rate doubling when [H₂O₂] doubles, and Trials 2 and 3 show it tripling when [I⁻] triples, so the reaction is first order in each. Relative to Trial 1, [H₂O₂] is three times and [I⁻] is two times as large, giving 5.0 × 3 × 2 = 30 × 10⁻⁶ M/s. The value 60 treats the reaction as second order in iodide.",
        "skill": "kinetics: rate laws from initial rates"
      },
      {
        "question": "In Trial 2, the initial rate at which H₂O₂ was consumed was:",
        "options": [
          "2.5 × 10⁻⁶ M/s",
          "5.0 × 10⁻⁶ M/s",
          "10 × 10⁻⁶ M/s",
          "20 × 10⁻⁶ M/s"
        ],
        "correctAnswer": 3,
        "explanation": "Table 1 reports the rate of O₂ formation, which is 10 × 10⁻⁶ M/s in Trial 2. The balanced equation consumes two H₂O₂ for each O₂ formed, so H₂O₂ disappears twice as fast, at 20 × 10⁻⁶ M/s. Leaving the value at 10 ignores the stoichiometric ratio.",
        "skill": "kinetics: rate and stoichiometry"
      },
      {
        "question": "Using the student's assumptions, the enthalpy change per mole of H₂O₂ decomposed in Experiment 2 is closest to:",
        "options": [
          "−192 kJ",
          "−96 kJ",
          "−48 kJ",
          "−4.8 kJ"
        ],
        "correctAnswer": 1,
        "explanation": "The heat released is $100\\ \\text{g} \\times 4.0\\ \\text{J/(g}\\cdot{}^\\circ\\text{C)} \\times 12.0\\ ^\\circ\\text{C} = 4800\\ \\text{J}$. Only the 50.0 mL of 1.00 M solution contained H₂O₂, which is 0.0500 mol, so the change is −4.8 kJ ÷ 0.0500 mol = −96 kJ/mol. The value −48 kJ comes from applying 1.00 M to the full 100 mL.",
        "skill": "calorimetry"
      },
      {
        "question": "Experiment 2 is repeated with 50.0 mL of 0.80 M KI in place of the 0.40 M KI. Under the student's assumptions, how do the maximum temperature and the time needed to reach it compare with the original run?",
        "options": [
          "The same maximum temperature is reached in less time",
          "A higher maximum temperature is reached in less time",
          "A higher maximum temperature is reached in the same time",
          "The same maximum temperature is reached in the same time"
        ],
        "correctAnswer": 0,
        "explanation": "The titration after Trial 3 shows that iodide is not consumed, so it acts as a catalyst and does not change the heat released by 0.0500 mol of H₂O₂; with the same mass and specific heat, the temperature rise is the same. Table 1 shows the rate rising in proportion to [I⁻], so the reaction finishes sooner. A higher maximum temperature would require more H₂O₂, not more catalyst.",
        "skill": "catalysis: kinetics versus thermodynamics"
      },
      {
        "question": "Which proposed mechanism is consistent with all of the observations in Experiment 1?",
        "options": [
          "H₂O₂ + I⁻ ⇌ H₂O + IO⁻ (fast), then H₂O₂ + IO⁻ → H₂O + O₂ + I⁻ (slow)",
          "H₂O₂ → H₂O + O (slow), then H₂O₂ + O → H₂O + O₂ (fast)",
          "H₂O₂ + I⁻ → H₂O + IO⁻ (slow), then IO⁻ + I⁻ + H₂O → I₂ + 2OH⁻ (fast)",
          "H₂O₂ + I⁻ → H₂O + IO⁻ (slow), then H₂O₂ + IO⁻ → H₂O + O₂ + I⁻ (fast)"
        ],
        "correctAnswer": 3,
        "explanation": "The rate is first order in H₂O₂ and first order in I⁻, which matches a slow first step involving one of each, and iodide must be regenerated because its concentration was unchanged after Trial 3 and no I₂ color appeared. A fast equilibrium followed by a slow step that uses a second H₂O₂ would make the rate second order in H₂O₂. The mechanism ending in I₂ has the right rate law but consumes iodide and releases no O₂.",
        "skill": "kinetics: reaction mechanisms"
      },
      {
        "question": "Trial 5 was included in order to show that:",
        "options": [
          "the reaction without iodide adds almost nothing to the other measured rates",
          "the reaction is exactly first order in iodide at a temperature of 25 °C",
          "the iodide is fully regenerated by the time the reaction is complete",
          "the rate roughly doubles when the temperature is raised by 10 °C"
        ],
        "correctAnswer": 0,
        "explanation": "With no iodide the rate was below 0.05 × 10⁻⁶ M/s, less than 1% of the 5.0 × 10⁻⁶ M/s measured in Trial 1 at the same [H₂O₂] and temperature. The rates in Trials 1 to 4 can therefore be assigned to the iodide pathway alone. The order in iodide comes from comparing Trials 2 and 3, and regeneration of iodide comes from the titration.",
        "skill": "experimental controls"
      }
    ]
  },
  {
    "id": "comp-cars-01",
    "section": "cars",
    "discipline": "ethics",
    "title": "Forgiveness and Its Conditions",
    "passageText": "It has become common to describe forgiveness as something the injured person does for herself. On this account, resentment is a weight, and to forgive is simply to set it down. The wrongdoer need not apologize, need not even know; the transaction is complete inside the one who forgives. I think this picture, for all its kindness, mistakes one good thing for another, and that the mistake has a cost.\n\nConsider what resentment is before deciding that it should be dropped. To resent an injury is not merely to feel pain. It is to hold that the pain was undeserved, that someone was answerable for it, and that one was owed better. Resentment is thus a kind of testimony. A person who felt nothing on being betrayed would not strike us as serene; we would suspect that she did not think much of herself, or of the standard that had been broken. The therapeutic account treats this testimony as a symptom.\n\nForgiveness, as I understand it, is the withdrawal of that testimony for a reason. The offender has acknowledged the wrong, has taken the standard's side against his own act, and so the protest has nothing left to insist on. Forgiveness is then a reply to something. It restores a relation between two people because both now describe the past in the same way. Without acknowledgment, nothing has been replied to. The injured person may cease to be angry, but she has not forgiven anyone, any more than she has accepted an apology no one offered.\n\nDefenders of unconditional forgiveness will answer that this makes the victim a hostage. If the offender is dead, or shameless, must she carry her anger forever? No. Here the distinction I am pressing does real work. There is a second good, which I will call release: deciding that an injury will no longer organize one's days. Release requires nothing of the offender and is often wise. But it is a fact about the victim's attention, not about the relation, and it leaves the moral ledger exactly as it stood. One can be released from a wrong while judging, calmly, that it remains unanswered.\n\nWhy insist on the difference, if both end the anger? Because the name matters to what we ask of people. When release is called forgiveness, the injured are told that the generous course is to act as though a debt has been settled, and those who decline are thought hard. Pressure of this kind falls, predictably, on whoever has less power to refuse it. And the offender, hearing that he is forgiven, is handed a conclusion he did nothing to earn; the one incentive to face what he did is spent for him in advance.\n\nI do not claim that the conditional view is comfortable. It allows that some wrongs will never be forgiven because the only person who could make forgiveness possible will not. It may also be that acknowledgment comes in degrees, and that a clumsy or partial apology is enough to begin with. But a concept that can be satisfied by one party alone is not a richer form of forgiveness. It is a different thing, wearing a borrowed name.",
    "questions": [
      {
        "question": "Which of the following best states the central claim of the passage?",
        "options": [
          "Forgiveness answers an offender's acknowledgment and is not the same as ceasing to be angry.",
          "Resentment ought to be kept alive until the offender has been made to suffer in proportion to the wrong.",
          "Unconditional forgiveness does more psychological harm to victims than continued resentment would do.",
          "Setting an injury aside is seldom wise unless the person responsible for it has first offered an apology."
        ],
        "correctAnswer": 0,
        "explanation": "The third paragraph defines forgiveness as a reply to acknowledgment, and the fourth separates it from release, which only ends the anger. The claim that setting an injury aside is seldom wise reverses the author, who says release 'requires nothing of the offender and is often wise.'",
        "skill": "foundations"
      },
      {
        "question": "As used in the second paragraph, 'testimony' most nearly refers to:",
        "options": [
          "a formal accusation that the injured person makes before other people.",
          "an accurate record of the events that led up to the injury.",
          "a standing declaration that one was wronged and was owed better.",
          "a sign of emotional damage that calls for some form of treatment."
        ],
        "correctAnswer": 2,
        "explanation": "The author says to resent is 'to hold that the pain was undeserved, that someone was answerable for it, and that one was owed better,' and then calls this a kind of testimony. Reading it as a sign of damage needing treatment adopts the therapeutic account, which the author faults for treating the testimony 'as a symptom.'",
        "skill": "foundations"
      },
      {
        "question": "The author mentions a person 'who felt nothing on being betrayed' primarily in order to:",
        "options": [
          "offer an example of the state that the passage later names release.",
          "suggest that feeling no resentment may reflect a lack, not a virtue.",
          "show that serenity is impossible for anyone who has been seriously wronged.",
          "grant that resentment is as burdensome as the therapeutic account maintains."
        ],
        "correctAnswer": 1,
        "explanation": "The author says such a person 'would not strike us as serene; we would suspect that she did not think much of herself, or of the standard,' so feeling nothing signals a deficiency. It is not an example of release, because release is a decision about attention made while still judging that the wrong 'remains unanswered.'",
        "skill": "within"
      },
      {
        "question": "The claim that the offender's 'one incentive to face what he did is spent for him in advance' depends on the assumption that:",
        "options": [
          "most offenders would apologize sincerely if they were allowed enough time.",
          "victims who forgive without an apology usually come to regret having done so.",
          "an apology has no worth unless it arrives before the victim's anger has faded.",
          "offenders acknowledge wrongs partly in the hope of being forgiven."
        ],
        "correctAnswer": 3,
        "explanation": "Forgiveness can be an incentive that is 'spent' only if the prospect of receiving it is something that motivates offenders to face what they did. The author never says most offenders would apologize in time; the final paragraph allows that some never will.",
        "skill": "within"
      },
      {
        "question": "A woman was defrauded by a business partner who died without admitting it. She resolves to stop dwelling on the fraud while still maintaining that he wronged her. The author would most likely describe her resolution as:",
        "options": [
          "forgiveness in an incomplete form, since acknowledgment comes in degrees.",
          "a failure of self-respect, since she has withdrawn her protest without a reason.",
          "release, a sensible step that leaves the wrong itself still unanswered.",
          "proof that the conditional view holds victims hostage to their offenders."
        ],
        "correctAnswer": 2,
        "explanation": "The fourth paragraph defines release as 'deciding that an injury will no longer organize one's days' and says one can be released 'while judging, calmly, that it remains unanswered.' It is not partial forgiveness: the remark about degrees concerns partial apologies, and here the offender acknowledged nothing.",
        "skill": "beyond"
      },
      {
        "question": "Which of the following findings, if true, would most weaken the argument of the fifth paragraph?",
        "options": [
          "People who stop dwelling on old injuries report sleeping better and feeling healthier.",
          "Offenders forgiven before apologizing are then more likely to admit the wrong.",
          "People urged to forgive say that they feel judged by others when they decline to do so.",
          "Most apologies that are ever offered are offered within a short time of the offense."
        ],
        "correctAnswer": 1,
        "explanation": "The fifth paragraph argues that announcing forgiveness in advance removes the offender's incentive to face the wrong; a finding that it makes acknowledgment more likely contradicts that directly. The health benefits of no longer dwelling on an injury are consistent with the author, who grants that release is often wise.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-02",
    "section": "cars",
    "discipline": "architecture criticism",
    "title": "The Visible Repair",
    "passageText": "When an old building is restored, the stated aim is usually to return it to its original condition. Soot is lifted from the stone, later additions are removed, and missing ornament is recarved so skillfully that a visitor cannot tell the new work from the old. The result is praised as faithful. I want to suggest that it is faithful to the wrong thing, and that the best repair is one a visitor can see.\n\nThe restorer's case rests on an attractive idea: that a building is the realization of a design, and that time only subtracts from it. On this view the worn step and the patched wall are damage, like scratches on a lens, and the restorer's duty is to the architect's intention. But a building is not a drawing. Unlike a painting, it is completed by use. The hollow in the step was made by the people for whom the step was built; the blocked window records a decision someone had a reason for. To erase these is not to recover the building but to replace it with an image of its first morning, a moment that no living person witnessed and that the building itself occupied only briefly.\n\nThere is also a problem of knowledge. The original state is seldom documented in full, so restoration to it involves conjecture, and conjecture carved in matching stone is indistinguishable from evidence. A later scholar who wishes to know what the builders actually did must first work out what the restorers guessed. Seamless restoration thus destroys the very record it claims to honor. It is worth noticing that the more skillful the restorer, the worse this difficulty becomes.\n\nNone of this is an argument for neglect. Some critics, charmed by decay, speak as if any intervention were a betrayal, and would rather watch a roof fall in than see it mended. That position mistakes a building for a ruin. A building's life consists in being used, and a structure that no one can safely enter has stopped accumulating the history its admirers prize. Roofs must be kept sound and walls kept standing. The question is not whether to repair but how the repair should present itself.\n\nMy answer is that it should present itself as a repair. New stone should be left a slightly different color or finish; a replaced beam should carry its date; a lost carving should be filled with a plain block of the same outline rather than an invented copy. Such work does what all the earlier patches did: it adds one more legible layer, this one from our own time. It also treats the visitor as someone capable of reading a building rather than merely admiring it.\n\nI grant that visible repair has an aesthetic price. A facade with pale new blocks among dark ones is less unified than the same facade made uniform, and those who value a building chiefly as a composition will find the loss real. There may be rare cases, where a building's whole significance lies in a single unified effect, in which that loss is too great. But in general unity purchased by concealment is the unity of a stage set. I would rather have the interrupted wall, which at least tells the truth about its age.",
    "questions": [
      {
        "question": "The main point of the passage is that:",
        "options": [
          "old buildings are best honored by being left alone to decay at their own pace.",
          "restoration goes wrong mainly because few restorers have the skill it demands.",
          "the visual unity of a building matters much less than most visitors suppose.",
          "old buildings should be repaired, but in ways that remain plainly visible."
        ],
        "correctAnswer": 3,
        "explanation": "The author says 'the best repair is one a visitor can see' and that 'the question is not whether to repair but how the repair should present itself.' Leaving buildings to decay is the view of the critics 'charmed by decay,' which the fourth paragraph rejects.",
        "skill": "foundations"
      },
      {
        "question": "In the final paragraph, the phrase 'the unity of a stage set' implies a unity that is:",
        "options": [
          "persuasive to the eye but produced by hiding what is really there.",
          "theatrical in spirit and so fitting only for grand public buildings.",
          "short-lived, because matched stone must be replaced again and again.",
          "meant to impress an audience rather than to serve a building's users."
        ],
        "correctAnswer": 0,
        "explanation": "The phrase describes 'unity purchased by concealment' and is set against a wall that 'tells the truth about its age,' so the point is a convincing surface that hides the facts. The contrast between an audience and users sounds like the earlier point about use, but this sentence concerns honesty, not function.",
        "skill": "foundations"
      },
      {
        "question": "The observation that 'the more skillful the restorer, the worse this difficulty becomes' serves chiefly to:",
        "options": [
          "concede that restorers with real skill are now difficult to find.",
          "imply that restorers set out to mislead the scholars who follow them.",
          "show that the objection is to seamlessness itself, not to poor work.",
          "support the claim that original states are seldom fully documented."
        ],
        "correctAnswer": 2,
        "explanation": "If better execution makes guesses harder to tell from evidence, the fault lies in aiming at invisibility itself, not in doing it badly. Nothing in the third paragraph attributes an intent to mislead; the harm follows from matching stone whatever the restorer's motives.",
        "skill": "within"
      },
      {
        "question": "The author's discussion of critics 'charmed by decay' functions mainly to:",
        "options": [
          "acknowledge the thinkers from whom the author's own view is derived.",
          "separate the author's position from a more extreme one it might resemble.",
          "show that those who oppose restoration are for the most part unreasonable.",
          "give a further example of the way in which use completes a building."
        ],
        "correctAnswer": 1,
        "explanation": "The fourth paragraph opens 'None of this is an argument for neglect' and says the critics' position 'mistakes a building for a ruin,' marking off the author's view from blanket opposition to intervention. It cannot show that opponents of restoration are mostly unreasonable, since the author is one of them.",
        "skill": "within"
      },
      {
        "question": "A medieval stone bridge still in daily use has lost one of its arches. Which response would the author most likely endorse?",
        "options": [
          "Rebuilding the arch for traffic in visibly different stone cut with the year.",
          "Rebuilding the arch in artificially aged stone so that the bridge again looks whole.",
          "Leaving the gap as it is and bracing the surviving arches as a monument to time.",
          "Stripping away later parapets so that the bridge appears as it did when first built."
        ],
        "correctAnswer": 0,
        "explanation": "The author requires both that structures stay in use ('a building's life consists in being used') and that new stone be 'a slightly different color or finish' and dated. Leaving the gap treats the bridge as a ruin, the error the fourth paragraph attributes to critics charmed by decay.",
        "skill": "beyond"
      },
      {
        "question": "Which of the following, if true, would most strengthen the argument of the third paragraph?",
        "options": [
          "Visitors asked to compare facades tend to prefer uniform ones to patched ones.",
          "Archives for most major old buildings hold a complete set of original drawings.",
          "Stone that restorers match to old work weathers faster than the old stone does.",
          "Scholars dating a church relied on carvings that a restorer had invented."
        ],
        "correctAnswer": 3,
        "explanation": "The third paragraph claims that 'conjecture carved in matching stone is indistinguishable from evidence' and misleads later scholars; a case of scholars taking a restorer's invention for original work is a direct instance. Faster weathering of matched stone would, if anything, make new work easier to tell apart, which cuts against the claim.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-03",
    "section": "cars",
    "discipline": "historiography",
    "title": "What Did Not Happen",
    "passageText": "Historians are fond of saying that their subject is what happened, and that speculation about what might have happened belongs to novelists. The question of how events would have gone had a king lived or a letter arrived is dismissed as a parlor game: amusing, unfalsifiable, and beneath a discipline that answers to documents. I think this dismissal is confused, because the historians who voice it practice the thing they condemn on nearly every page.\n\nTake any causal sentence in a work of history: the harvest failure caused the revolt. This cannot mean only that the failure came first and the revolt second, since a great many things came first. It means that the failure made a difference, which is to say that without it the revolt would not have occurred, or not then, or not in that form. The claim about what happened contains a claim about what did not. A historian who truly refused all counterfactuals could offer chronicle, one thing after another, but could not say why anything occurred. Nor could she call any event important, since importance is a measure of how much would have been otherwise without it.\n\nThe honest objection, then, is not to counterfactual reasoning but to doing it badly, and here the skeptics have a point that deserves more than a nod. Much speculative history is self-indulgent. It alters one event and then narrates confident centuries of consequences, as though the altered world would hold still while the author steered. Every further step compounds uncertainty, and by the third generation the story is fiction with footnotes. Worse, the alterations chosen tend to flatter the author's sympathies, so that the lost cause is always the one that would have turned out well.\n\nWhat follows from these abuses is a set of constraints, not a prohibition. First, the change imagined should be small and plausible in its moment: an illness, a delay, a vote that was known to be close. Contemporaries are useful guides here; an outcome that the participants themselves feared or expected was a live possibility in a way that later inventions are not. Second, the inference should be short. We can sometimes say with reason what the next few months would have looked like; we cannot say what the next century would have. Third, the purpose should be to test a causal claim about the actual past, not to build an alternative one.\n\nHeld to these limits, the counterfactual becomes a tool for discovering how much weight an explanation can bear. Suppose we are told that a war was the inevitable result of deep economic rivalry. Ask whether a different outcome of one close cabinet decision would plausibly have averted it. If so, inevitable was the wrong word, and the rivalry was at most a condition, not a sufficient cause. The exercise has taught us something about what did happen.\n\nMaking such reasoning explicit has a further merit. A counterfactual left implicit cannot be examined. The historian who writes that a reform failed because of its leader's vanity has asserted that a humbler leader would have succeeded, but has not had to defend it. I do not say the explicit version will always be persuasive, and some causal questions may simply exceed what the evidence can settle. But a judgment exposed to criticism is preferable to the same judgment concealed inside a verb.",
    "questions": [
      {
        "question": "Which of the following best expresses the author's thesis?",
        "options": [
          "Historians ought to give more of their attention to alternative pasts than to the actual one.",
          "Counterfactual reasoning is built into historical explanation and needs discipline, not a ban.",
          "Speculation about what might have happened is fiction and has no place in serious history.",
          "Because few events are inevitable, appeals to deep causes explain very little about the past."
        ],
        "correctAnswer": 1,
        "explanation": "The second paragraph argues that every causal claim 'contains a claim about what did not' happen, and the fourth and sixth call for constraints and explicitness, 'not a prohibition.' Giving more attention to alternative pasts conflicts with the third constraint, that the purpose is to test claims about the actual past, 'not to build an alternative one.'",
        "skill": "foundations"
      },
      {
        "question": "By calling long-range speculative history 'fiction with footnotes,' the author conveys that such work:",
        "options": [
          "gives readers more enjoyment than conventional history is able to provide.",
          "depends on documents that have been altered to suit the story being told.",
          "sets out on purpose to mislead its readers about where its claims come from.",
          "keeps the outward form of scholarship after its basis in evidence has gone."
        ],
        "correctAnswer": 3,
        "explanation": "The phrase follows the remark that 'every further step compounds uncertainty,' so by the third generation the apparatus of scholarship remains while the support has run out. The author calls such work 'self-indulgent,' not dishonest, so deliberate deception goes beyond the text.",
        "skill": "foundations"
      },
      {
        "question": "The author refers to 'chronicle' in the second paragraph primarily to:",
        "options": [
          "indicate what history would shrink to if counterfactuals were given up.",
          "recommend a more modest kind of historical writing to the skeptics.",
          "describe the kind of history that the skeptics do in fact produce.",
          "demonstrate that even the order in which events occurred is uncertain."
        ],
        "correctAnswer": 0,
        "explanation": "The author says a historian who 'truly refused all counterfactuals could offer chronicle, one thing after another, but could not say why anything occurred,' which presents chronicle as the price of consistency. It is not what skeptics actually write, since the first paragraph says they use counterfactuals 'on nearly every page.'",
        "skill": "within"
      },
      {
        "question": "In treating the fears and expectations of contemporaries as 'useful guides,' the author assumes that:",
        "options": [
          "participants in events understood their causes better than later historians can.",
          "an outcome that nobody at the time expected could not in fact have occurred.",
          "what participants took to be possible is fair evidence of what was possible.",
          "records of what people expected are more reliable than records of what took place."
        ],
        "correctAnswer": 2,
        "explanation": "The fourth paragraph says an outcome participants 'feared or expected was a live possibility,' which holds only if their sense of what could happen tracks what could have happened. The claim that unexpected outcomes were impossible is too strong; the author says only that expected ones were live 'in a way that later inventions are not.'",
        "skill": "within"
      },
      {
        "question": "Which of the following projects would the author be most likely to approve?",
        "options": [
          "A book following two centuries of world politics after an imagined victory by a defeated empire",
          "An essay showing that a crushed rebellion would have built a just society had it prevailed",
          "A study that lists the events of a decade in strict order and declines to link any of them",
          "An article asking if a close treaty vote that spring would have failed had one envoy fallen ill"
        ],
        "correctAnswer": 3,
        "explanation": "The article meets the fourth paragraph's constraints: a small, plausible change ('an illness... a vote that was known to be close') and a short inference of months. The two-century narrative violates the requirement that 'the inference should be short.'",
        "skill": "beyond"
      },
      {
        "question": "Which of the following, if true, would most weaken the argument of the second paragraph?",
        "options": [
          "One event can be the cause of another that would have occurred anyway by a different route.",
          "Most readers of history prefer a continuous narrative to explicit argument about causes.",
          "Speculative histories usually favor the political causes that their authors happen to admire.",
          "Many of the causal claims historians make rest on documents that are known to be incomplete."
        ],
        "correctAnswer": 0,
        "explanation": "The second paragraph equates 'caused' with 'without it the revolt would not have occurred'; if something can be a cause even though the effect would have happened anyway, causal claims need not contain that counterfactual. That speculative histories flatter their authors is a point the author already concedes in the third paragraph, so it does no damage.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-04",
    "section": "cars",
    "discipline": "political theory",
    "title": "Chosen by Lot",
    "passageText": "We tend to treat election and democracy as one idea. Yet an election is a particular device with a particular bias: it fills offices with people who wanted them badly and were good at getting them. Those two traits, ambition and skill at campaigning, have no evident connection to judging well once in office, and the first may tell against it. I want to defend an old alternative for a limited range of tasks, the selection of citizens by lot, and to argue that the usual objections to it are weaker than they look.\n\nThe case begins with what a lottery cannot do. It cannot be bought, flattered or organized. No one drawn at random owes the seat to donors, a party or a faction of voters, and no one drawn at random can keep it by pleasing them, since the term ends and the next panel is drawn afresh. A body chosen this way will also resemble the population in ways elected bodies rarely do, in occupation and income as well as opinion. It is this independence, more than resemblance, that I take to be the chief advantage. Resemblance is pleasing, but a body that mirrored the public and still depended on patrons would gain us little.\n\nThe first objection is competence. Ordinary people, it is said, lack the knowledge to govern. But this compares the random citizen with an imagined expert rather than with the actual legislator, who is usually a generalist voting on matters outside any training he has. What legislators possess is time, staff and testimony. Give a panel of citizens the same, and the gap is one of experience, not capacity. I concede that experience is not nothing. Bargaining, drafting and managing a bureaucracy are crafts that improve with years, and a panel that dissolves after months will never acquire them.\n\nThat concession sets the limits of my proposal. Lot is suited to tasks of judgment that can be completed in one sitting: reviewing a proposed law, drawing electoral boundaries, deciding whether officials have abused their office. These are precisely the tasks where elected officials are worst placed, because they are interested parties. Lot is poorly suited to executive office and to the continuous work of legislation. I am proposing a jury alongside the assembly, not instead of it.\n\nThe second objection runs deeper. Elections, it is said, are how the governed consent, and a citizen ruled by a panel she had no part in choosing has been given no voice. I think this overstates what a ballot confers. A single vote among millions almost never alters the result, and a voter on the losing side is governed by people she expressly rejected. What she has is an equal chance to influence the outcome. A lottery also offers an equal chance, in this case of serving, and it is by no means obvious that the first kind of equality is a form of consent while the second is not.\n\nSomething would be lost, and I should say what. An election is an occasion on which a whole public argues at once, and a draw is silent. A panel's verdict, however careful, will arrive without the months of common attention that make a result feel like ours. This is a reason to keep elections at the center of political life. It is not a reason to let those who win them be the sole judges of their own conduct.",
    "questions": [
      {
        "question": "The central argument of the passage is that:",
        "options": [
          "lotteries should replace elections, since elections reward ambition over judgment.",
          "citizen panels are valuable chiefly because they mirror the makeup of the public.",
          "panels drawn by lot should work beside elected bodies on certain tasks of judgment.",
          "elections fail to supply consent, and so elected governments lack real legitimacy."
        ],
        "correctAnswer": 2,
        "explanation": "The author defends lot 'for a limited range of tasks' and says 'I am proposing a jury alongside the assembly, not instead of it.' Replacing elections contradicts this and the final paragraph's wish 'to keep elections at the center of political life.'",
        "skill": "foundations"
      },
      {
        "question": "In the fourth paragraph, elected officials are called 'interested parties' because they:",
        "options": [
          "pay closer attention to such matters than ordinary citizens are able to.",
          "stand to gain or lose personally from how such matters turn out.",
          "are chosen by a process that few citizens can follow in detail.",
          "have spent more years studying such matters than any citizen panel."
        ],
        "correctAnswer": 1,
        "explanation": "The tasks listed (reviewing laws, drawing electoral boundaries, judging officials' abuse of office) are ones whose outcomes affect the officials themselves, and the last line objects to winners being 'the sole judges of their own conduct.' Dependence on donors is the subject of the second paragraph, but here the interest is the officials' own.",
        "skill": "foundations"
      },
      {
        "question": "The author distinguishes independence from resemblance in the second paragraph in order to:",
        "options": [
          "concede that bodies drawn at random often fail to represent the public.",
          "argue that elected bodies could be reformed so as to resemble the public.",
          "show that a body cannot be both independent and representative at once.",
          "identify freedom from patrons as the real basis of the case for lot."
        ],
        "correctAnswer": 3,
        "explanation": "The author says 'It is this independence, more than resemblance, that I take to be the chief advantage' and that a body that mirrored the public but 'still depended on patrons would gain us little.' The two are not presented as incompatible, since a body drawn by lot is said to have both.",
        "skill": "within"
      },
      {
        "question": "The author's reply to the competence objection relies most heavily on the assumption that:",
        "options": [
          "legislators' grasp of most issues comes from the resources of office, not special ability.",
          "experts would in practice decide worse than either citizens or legislators would.",
          "most citizens already follow the details of legislative debates with some care.",
          "long experience in office tends to make legislators less worthy of public trust."
        ],
        "correctAnswer": 0,
        "explanation": "The reply claims that legislators are generalists whose advantage is 'time, staff and testimony,' so that giving citizens the same leaves only a gap of experience; this works only if legislators' competence comes from those resources. The author does not assume citizens already follow debates, which is why the panel must be given support.",
        "skill": "within"
      },
      {
        "question": "Which of the following arrangements would the author be most likely to support?",
        "options": [
          "A head of government drawn by lot from all adult citizens for a term of four years",
          "A panel drawn by lot that sits six weeks to rule on a pay raise legislators voted themselves",
          "A chamber drawn by lot that takes over from the legislature and writes each year's budget",
          "A panel drawn by lot from retired legislators that bargains over the terms of trade treaties"
        ],
        "correctAnswer": 1,
        "explanation": "The fourth paragraph limits lot to 'tasks of judgment that can be completed in one sitting' where officials are 'interested parties,' which fits a short review of legislators' own pay. A chamber that replaces the legislature takes on 'the continuous work of legislation,' for which the author says lot is poorly suited.",
        "skill": "beyond"
      },
      {
        "question": "Which of the following findings would most weaken the author's reply to the competence objection?",
        "options": [
          "Citizen panels that decided without briefings or testimony made frequent errors of fact.",
          "Legislators with many years of service draft clearer bills than new legislators do.",
          "Citizen panels given time, staff and testimony misread bills more often than legislators.",
          "Voters say they feel more attached to elected bodies than they do to citizen panels."
        ],
        "correctAnswer": 2,
        "explanation": "The author claims that with 'time, staff and testimony' the remaining gap is 'one of experience, not capacity'; panels that fail to understand bills despite full support would show the gap is larger than that. Errors by panels with no briefings do not touch the claim, which is conditional on giving panels the same resources.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-05",
    "section": "cars",
    "discipline": "cultural studies",
    "title": "Knowing the Ending",
    "passageText": "A curious etiquette now surrounds stories. To mention how a novel or film ends, even years after its release, is treated as a small theft, and reviewers preface ordinary discussion with warnings. The assumption behind the custom is that a story's value is stored in what the audience does not yet know, so that telling the ending drains it. I think this assumption is false to most of the works we care about, and that the etiquette built on it is quietly making us worse readers.\n\nThe plainest evidence is rereading. People return to favorite novels many times, and they report that the later readings are richer, not emptier. If the pleasure lay chiefly in not knowing, a second reading would be like a solved crossword. What the returning reader finds instead is everything suspense had hidden: the early scene that now looks ominous, the remark whose irony could not be heard the first time. Ignorance of the ending had been competing with attention. Older audiences seem to have understood this. Much traditional drama announced its outcome at the start or retold stories every spectator knew, and no one supposed the play was thereby ruined. The interest lay in how the known end would be reached and what it would be made to mean.\n\nIt will be said that I am ignoring surprise, and that surprise is a real pleasure. It is, and I do not wish to argue it away. There are works, certain mysteries and thrillers above all, designed around a single reversal, and to reveal it is to remove the experience the maker intended. Someone who blurts out the solution of such a book has done a small harm. I would add only that this is a narrow category, and that even within it the work we admire tends to be the one that survives a second visit. A twist that is the whole of a story's worth is a trick that can be played once.\n\nMy complaint is against extending the rule for that narrow category to all narrative. The extension has two costs. The first falls on criticism. A reviewer forbidden to discuss the last third of a book cannot say what the book finally does, and so is reduced to describing premises and reporting moods; judgment requires the whole shape. The second cost falls on audiences themselves. To be trained to guard against information is to be trained to treat stories as delivery mechanisms for it. Viewers so trained watch for what happens next and are restless when little does; the slow scene, the digression, the passage that exists for its own texture, come to feel like delays.\n\nOne might reply that nothing is lost by caution: let those who want the ending ask for it. But a convention is not neutral. It teaches a theory of what stories are, and this one teaches that plot is the substance and everything else is packaging. The works that most reward us reverse that order.\n\nI am not recommending rudeness. A friend who asks not to be told should not be told, and the first encounter with a great reversal is worth protecting. I recommend only that we stop treating knowledge of an ending as damage in itself. The reader who knows where a story is going is not deprived. She is in the position of someone hearing a familiar piece of music, free at last to listen to it.",
    "questions": [
      {
        "question": "Which of the following best captures the main idea of the passage?",
        "options": [
          "The general taboo on revealing endings misjudges where a story's value lies and has real costs.",
          "Surprise is not a true pleasure, and works that are built around it are of a lower order.",
          "Reviewers should disclose endings because most readers would privately prefer to know them.",
          "Traditional drama surpassed modern fiction because its audiences knew how each story ended."
        ],
        "correctAnswer": 0,
        "explanation": "The first paragraph calls the assumption behind the custom 'false to most of the works we care about,' and the fourth names 'two costs' of extending the rule. The author does not deny surprise: 'surprise is a real pleasure... and I do not wish to argue it away.'",
        "skill": "foundations"
      },
      {
        "question": "The statement that 'ignorance of the ending had been competing with attention' most nearly means that:",
        "options": [
          "readers who do not know an ending tend to rush through a book with little care.",
          "readers who know an ending must make more effort to remain interested in a book.",
          "suspense and close attention are in the end one activity under two different names.",
          "not knowing the outcome draws a reader's focus from other features of the text."
        ],
        "correctAnswer": 3,
        "explanation": "The sentence explains why the rereader finds 'everything suspense had hidden,' such as an ominous early scene or an unheard irony: concern with the outcome had crowded those out. It does not say first-time readers are careless, only that their attention is occupied by one thing at the expense of others.",
        "skill": "foundations"
      },
      {
        "question": "The reference to traditional drama in the second paragraph functions to:",
        "options": [
          "suggest that modern audiences are less sophisticated than earlier ones were.",
          "offer evidence that audiences can value stories whose ends they know.",
          "illustrate the narrow class of works that depend upon a single reversal.",
          "explain how the present etiquette about endings first came into being."
        ],
        "correctAnswer": 1,
        "explanation": "The drama 'announced its outcome at the start or retold stories every spectator knew, and no one supposed the play was thereby ruined,' which supports the rereading argument that value does not depend on not knowing. Such plays are the opposite of works built on a single reversal, which appear in the third paragraph.",
        "skill": "within"
      },
      {
        "question": "The concession about mysteries and thrillers in the third paragraph serves primarily to:",
        "options": [
          "admit that the argument from rereading fails to apply to most works of fiction.",
          "suggest that such works should not be counted as serious narrative at all.",
          "confine the author's objection to the rule's use beyond works of that kind.",
          "show that surprise and rereading produce what is finally the same pleasure."
        ],
        "correctAnswer": 2,
        "explanation": "Having granted that revealing a single-reversal work does 'a small harm,' the author begins the next paragraph: 'My complaint is against extending the rule for that narrow category to all narrative.' The concession covers 'a narrow category,' so it does not admit that the rereading argument fails for most fiction.",
        "skill": "within"
      },
      {
        "question": "Which of the following findings would most strengthen the author's argument about the second cost of the convention?",
        "options": [
          "Most readers say that they would rather not learn the ending of a book in advance.",
          "Mystery novels sell more copies each year than any other kind of novel does.",
          "Reviews that reveal endings draw more complaints than reviews that withhold them.",
          "Viewers who habitually avoid plot details enjoy slow scenes less than others do."
        ],
        "correctAnswer": 3,
        "explanation": "The second cost is that audiences trained to guard against information 'are restless when little' happens and find slow scenes to be 'delays'; a link between avoiding plot details and disliking uneventful scenes supports exactly that. Readers' stated wish not to learn endings shows only that the convention is popular, which the author already grants.",
        "skill": "beyond"
      },
      {
        "question": "Before assigning a long novel of family life that turns on no mystery, a teacher tells the class how it ends. Based on the passage, the author would most likely consider this:",
        "options": [
          "reasonable, since knowing the end can free readers to see how the novel works.",
          "harmful, since a first encounter with any ending is something worth protecting.",
          "acceptable only where every student has first asked to be told the ending.",
          "pointless, since a novel of this kind has little to offer apart from its plot."
        ],
        "correctAnswer": 0,
        "explanation": "The novel is outside the 'narrow category' built on a reversal, and the author holds that a reader who knows the ending is 'free at last to listen.' The author protects only 'the first encounter with a great reversal,' not every ending, and requires silence when someone asks not to be told, not permission before telling.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-06",
    "section": "cars",
    "discipline": "philosophy of science",
    "title": "The Simpler Hypothesis",
    "passageText": "Asked why they favor one of two hypotheses that fit the evidence equally well, scientists often reply that it is the simpler, and they give the reply as though it closed the matter. Two accounts of why it should close the matter are on offer. I think both are wrong, though not equally.\n\nThe first holds that simplicity is a mark of truth because the world is, at bottom, simple. This is a claim about the world and should be treated as one. Nothing in the idea of a physical process requires that it have few parts. The believer points to the celebrated cases in which a spare equation displaced a cluttered one, but the list is drawn up by the winners. Before electronic computation, the tide tables that sailors trusted were built by summing dozens of periodic terms fitted harbor by harbor, and they outperformed every elegant derivation from the motions of the moon and sun alone. No one concluded that the sea had refuted a principle of nature. They concluded that coastlines are complicated.\n\nThe second account, the deflationary one, says that the preference is convenience or taste: simple hypotheses are easier to calculate with and pleasanter to contemplate, and that is all. The deflationist is right about what cannot be had. There is no assurance, available before inquiry begins, that the simpler of two hypotheses is the likelier. But from the absence of a general warrant it does not follow that there is never a local one.\n\nIn some fields a long record shows that hypotheses with fewer adjustable quantities have survived later testing more often than their rivals. There the record is evidence, and a researcher who leans toward the sparer hypothesis reasons as anyone does who expects a punctual train to be on time. In other fields the record runs the other way, or does not exist. The tides belong among these, and what they teach is not that simplicity is worthless but that its credit must be earned one domain at a time.\n\nThere is a further consideration, independent of any record. A hypothesis with few adjustable quantities forbids more. It says in advance what must not be observed, and so it can be caught out quickly, whereas a hypothesis with many can bend to accommodate nearly any result. This is a reason to test the simple hypothesis first, since we learn more, and sooner, whether it stands or falls. It is not a reason to think it true. To say that a hypothesis deserves the next experiment is one thing; to say that it deserves our confidence is another; and the habit of calling both 'preferring' it has hidden the difference from the people who do the preferring.\n\nThe difference shows at the moment of giving a preference up. A researcher who knows which kind she is exercising knows what would oblige her to abandon it: in the one case a run of failures among hypotheses of that sort, and in the other nothing more dramatic than a rival that can be tested more cheaply.",
    "questions": [
      {
        "question": "Which statement best expresses the author's central claim?",
        "options": [
          "Simplicity is an unreliable guide, as the success of the complicated tide tables shows.",
          "Simplicity is a convenience, since nothing guarantees that simple hypotheses are true.",
          "Simplicity supports belief only given a favorable record, but can still direct testing.",
          "Simplicity makes a hypothesis more probable, because simple hypotheses fail quickly."
        ],
        "correctAnswer": 2,
        "explanation": "The author allows a 'local' warrant for belief where 'the record is evidence' and adds a reason 'independent of any record' to test the simple hypothesis first, which 'is not a reason to think it true.' The convenience answer is the deflationary view, which the author accepts only as far as the lack of a general guarantee. The tide answer overstates: the tides teach 'not that simplicity is worthless.'",
        "skill": "foundations"
      },
      {
        "question": "As used in the third paragraph, a 'local' warrant is best understood as a justification that:",
        "options": [
          "holds within a given field because of that field's history.",
          "rests on an individual researcher's experience of success.",
          "applies to choosing experiments but not to forming beliefs.",
          "can be established before any inquiry in a field begins."
        ],
        "correctAnswer": 0,
        "explanation": "The next paragraph cashes out the phrase: 'In some fields a long record shows' that sparer hypotheses survive, and 'there the record is evidence,' earned 'one domain at a time.' The option about choosing experiments describes the separate consideration of the fifth paragraph, which the author says is 'independent of any record' and so is not what 'local' refers to.",
        "skill": "foundations"
      },
      {
        "question": "The author describes the tide tables in the second paragraph chiefly in order to suggest that:",
        "options": [
          "simplicity gives researchers no real guidance in choosing a hypothesis.",
          "hypotheses with many adjustable terms can accommodate any result.",
          "elegant derivations are valued for convenience and not for accuracy.",
          "whether simple accounts succeed depends on the subject being studied."
        ],
        "correctAnswer": 3,
        "explanation": "The example ends with 'They concluded that coastlines are complicated,' and the fourth paragraph draws the lesson that simplicity's credit 'must be earned one domain at a time.' The option about adjustable terms repeats a sentence from the fifth paragraph accurately, but that sentence concerns testability, not what the tides show. The author expressly denies that the tides make simplicity 'worthless.'",
        "skill": "within"
      },
      {
        "question": "In the second paragraph the author faults the believer's list of celebrated cases. The appeal to a field's record in the fourth paragraph escapes the same objection only if that record:",
        "options": [
          "counts the simple hypotheses that failed along with those that survived.",
          "covers more fields of inquiry than the believer's celebrated cases did.",
          "was gathered over more years than the believer's celebrated cases.",
          "includes only hypotheses that were tested before any complex rival."
        ],
        "correctAnswer": 0,
        "explanation": "The objection to the believer's list is that it 'is drawn up by the winners,' that is, it leaves out the cases where the simple account lost. A record can show that sparer hypotheses 'survived later testing more often than their rivals' only if losers are counted too. Disinterested compilers are tempting, but the flaw named is which cases are included, not who listed them, and breadth across fields is beside the point for an author who wants credit earned 'one domain at a time.'",
        "skill": "within"
      },
      {
        "question": "A new field has no history of tested hypotheses. Two hypotheses fit its first data equally well, one with two adjustable quantities and one with nine. Which response best fits the author's position?",
        "options": [
          "Hold no preference between them until the field has built up a record.",
          "Test the first one sooner, without counting it the more probable.",
          "Count the first as more probable, since it rules out more outcomes.",
          "Lean toward the second, since new fields resemble the case of the tides."
        ],
        "correctAnswer": 1,
        "explanation": "With no record there is no local warrant for belief, but the reason to 'test the simple hypothesis first' is 'independent of any record,' and it 'is not a reason to think it true.' Holding no preference at all is right about confidence and wrong about scope, because it ignores the preference of pursuit. Counting the first as more probable runs together the two things the author separates.",
        "skill": "beyond"
      },
      {
        "question": "Which finding, if true, would most weaken the reasoning of the fifth paragraph?",
        "options": [
          "In one well-studied field, simple hypotheses have usually failed their later tests.",
          "Researchers seldom distinguish testing a hypothesis first from believing it.",
          "When simple hypotheses fail a test, the failure is usually explained away.",
          "Most simple hypotheses that are tested first turn out in the end to be false."
        ],
        "correctAnswer": 2,
        "explanation": "The fifth paragraph rests on the claim that a simple hypothesis 'can be caught out quickly,' so that we learn 'whether it stands or falls.' If failures are routinely explained away, simple hypotheses bend as complex ones do and the reason to test them first disappears. That they often prove false does not touch the argument, which values learning either way, and a field with a bad record is something the author already grants.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-07",
    "section": "cars",
    "discipline": "dance criticism",
    "title": "Two Revivals",
    "passageText": "Last season I watched two companies revive dances whose makers are no longer alive to supervise them. The first worked from a notated score, in which a trained notator had set down every count and angle during the original rehearsals. The second had no score and relied on a woman who danced the piece forty years ago and has taught it ever since. The first production was praised as authentic and the second as merely affectionate. I thought the praise had the matter nearly backward, though not entirely.\n\nThe case for the score is that it is fixed. Memory flatters its owner; paper does not. Those who make the case go further and say that the score simply is the dance, as a printed text is a poem, and that performers are its readers. But a dance score records where the limbs are and when. It does not record how weight is given to the floor, whether an arm arrives or is flung, or what the dancer appears to want. The scored revival was correct in the way a sentence read out syllable by syllable from a phrase book is correct. Every position was reached, and nothing happened between them.\n\nThe remembered revival had what the other lacked. Its dancers had been shown, by touch and example, where the effort lay in each phrase, and the piece moved as a single thought. I would gladly stop there, but the coach's own history forbids it. Set beside a silent film fragment of the first cast, her staging shows that a turn once taken off balance, with the dancer visibly rescuing herself, is now taken squarely over the supporting leg. No one decided on the change. Each generation found it a little easier to do the step a little more securely, and each taught what it did. Drift of this kind runs in one direction, toward what bodies find secure, and it cannot be seen from inside the line of teaching, where every version has always felt like the original.\n\nSo the score has a use, though not the one its champions claim for it. It is a witness from outside the lineage. Where it disagrees with what the coach remembers, the disagreement should open an inquiry and not close one, for scores have accidents of their own. A notator writes down what was danced in the weeks she attended, and I know of one score that faithfully preserves a lowered leg which the original dancer adopted only while nursing an injured hip. A staging built on that page would be loyal to a bad month.\n\nI do not conclude that the two sources are equals to be averaged. A dance can be learned from a person and corrected from a page; I doubt that it can be learned from a page and corrected by anything. What a score lacks is not a detail that a diligent stager could add at the end but the thing to which the details belong. That is why I would sooner see a drifted dance than an embalmed one, and why I nonetheless want every coach made to face the score, however she resents it.",
    "questions": [
      {
        "question": "Which statement best captures the author's position on reviving a dance?",
        "options": [
          "Score and memory are each unreliable, so a revival should weigh them equally.",
          "A revival should be learned from dancers, with the score used to test them.",
          "A revival should trust dancers' memory, since scores omit how steps are done.",
          "A score is the dance itself, though performers may read it badly or well."
        ],
        "correctAnswer": 1,
        "explanation": "The last paragraph says a dance 'can be learned from a person and corrected from a page' and that every coach should be 'made to face the score.' Trusting memory alone is right about the author's preference and wrong about its scope, since it drops the check that the drifted turn shows to be necessary. Equal weighting is rejected outright: the sources are not 'equals to be averaged.'",
        "skill": "foundations"
      },
      {
        "question": "As used in the final paragraph, an 'embalmed' dance is one that:",
        "options": [
          "has been altered so gradually that no one marked the change.",
          "preserves an accident of the weeks in which it was notated.",
          "keeps its positions exact while losing what joins them.",
          "is left unperformed out of deference to its dead maker."
        ],
        "correctAnswer": 2,
        "explanation": "'Embalmed' is set against 'drifted,' so it names the scored revival, in which 'every position was reached, and nothing happened between them.' Gradual, unnoticed change describes the drifted dance, the other term of the contrast. The notated accident is a real fault of scores in the passage, but it is not what the author means by a staging preserved without life.",
        "skill": "foundations"
      },
      {
        "question": "The author mentions the score that preserves a lowered leg in order to show that:",
        "options": [
          "a score's conflict with memory does not prove that memory has drifted.",
          "a score cannot record the quality with which a movement is performed.",
          "notators, like coaches, drift toward what dancers' bodies find secure.",
          "a stager who relies on a score will reproduce positions without life."
        ],
        "correctAnswer": 0,
        "explanation": "The example supports the sentence before it: a disagreement 'should open an inquiry and not close one, for scores have accidents of their own.' That scores omit quality is the author's view, but it is argued in the second paragraph and is not what the injured hip illustrates. The lowered leg was not drift, since it was a single dancer's temporary accommodation that the notator recorded accurately.",
        "skill": "within"
      },
      {
        "question": "In the author's argument, the silent film fragment plays a role most like that of:",
        "options": [
          "the phrase book, which yields speech that is correct but lifeless.",
          "the coach's touch, which shows dancers where the effort lies.",
          "the injured hip, which introduced an accident into the record.",
          "the score, which can expose changes invisible to those who teach."
        ],
        "correctAnswer": 3,
        "explanation": "The film is what reveals that the turn has changed, a change that 'cannot be seen from inside the line of teaching.' That is the use the author then assigns to the score, 'a witness from outside the lineage.' The injured hip is tempting because it also concerns the record, but it is a source of error in a record, whereas the film is a means of detecting error.",
        "skill": "within"
      },
      {
        "question": "In another revival, the score calls for a plain walking exit, while the coach teaches a difficult backward fall that she remembers the first cast performing. The author would most likely:",
        "options": [
          "side with the score, since memory flatters the one who remembers.",
          "side with the coach, since a dance is properly learned from a person.",
          "investigate, noting that drift toward security cannot explain hers.",
          "investigate, expecting to find that her version arose from gradual drift."
        ],
        "correctAnswer": 2,
        "explanation": "A disagreement 'should open an inquiry,' so neither source wins automatically. But drift 'runs in one direction, toward what bodies find secure,' and here the remembered version is the harder and riskier one, so drift is a poor explanation of it. Siding with the coach applies the author's general preference where the author asks for a question to be asked first.",
        "skill": "beyond"
      },
      {
        "question": "Which finding would most weaken the author's doubt that a dance can be 'learned from a page and corrected by anything'?",
        "options": [
          "Scores are found to contain more accidental features than had been supposed.",
          "Coached stagings are found to drift faster than the author's example suggests.",
          "Critics are found to prefer scored revivals to remembered ones on the whole.",
          "The first cast cannot tell casts taught from the score from other casts."
        ],
        "correctAnswer": 3,
        "explanation": "The doubt is that what a score lacks cannot be 'added at the end.' If casts taught from a score and coached afterward are indistinguishable, to those who danced the original, from casts taught by a coach, then the missing thing can be supplied afterward. Faster drift weakens trust in coaches but says nothing about whether a page-first staging can be corrected, and critics' preferences are the very praise the author disputes.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-08",
    "section": "cars",
    "discipline": "sociology of everyday life",
    "title": "Standing in Line",
    "passageText": "Anyone who has waited for a bus in a crowded city has taken part in an institution with no written rule, no officer, and remarkably few violations. The queue is usually explained in one of two ways. Economists tend to see a crude substitute for price: goods are scarce, something must ration them, and where money is not allowed to, time does, at the cost of hours that benefit no one. A warmer tradition sees a small democracy, in which the banker and the janitor stand in order of arrival and rank is left at the curb.\n\nI spent a season watching lines at a ticket window, a clinic, and a bakery that sells out by nine, and neither account predicts what the people in them tolerate and what they resent. At the bakery, five friends who had stood together drew no notice. One who had stood alone and was joined at the door by four others drew open anger. The order in which the party had arrived was the same in both cases, and so was the delay to everyone behind. What differed was that four people were about to be served who had not stood. The line, it seems, treats waiting as a payment, and what it polices is whether each person who collects has paid.\n\nThe economists are right that the payment is burned: the baker gains nothing from his customers' hour. But a cost that no one receives is a cost that no one profits by raising, and one that can be checked at a glance by everyone behind. Money would ration the bread more efficiently. It would also hand it to the people who already win wherever money decides. I suspect that queues persist in those corners of life where people would like, for once, a different result.\n\nThis is less than the warmer tradition claims. The queue counts each person's hour as equal to any other's, which is not the same as treating persons equally, because hours are not equally easy to spare. At the clinic the line that formed at seven was heavy with the retired and with workers coming off the night shift. Those who would have lost a morning's wages were not in it, and the line took no account of them, having no means of seeing anyone who is not standing there. An arrangement can be scrupulous among its participants and silent about who could afford to take part. No one at the clinic remarked on this, and I doubt that anyone standing there had reason to.\n\nOne observation I cannot fit comfortably. At the ticket window, a few people each week were plainly being paid to stand for someone else, and handed over their places when the window opened. The regulars disliked them and said so to one another. Yet no one challenged them, as the four at the bakery were challenged. Someone had stood the whole time, in full view. I am not sure what the regulars would have said the offense was, and I am not sure that my account can say it either.",
    "questions": [
      {
        "question": "Which statement best summarizes the author's view of the queue?",
        "options": [
          "It wastes time but is fairer than price, since it treats rich and poor alike.",
          "It follows no single principle, as the puzzle of the paid standers shows.",
          "It is a crude form of rationing that survives where prices are forbidden.",
          "It exacts a payment in waiting, and is fair only among those able to make it."
        ],
        "correctAnswer": 3,
        "explanation": "The second paragraph says the line 'treats waiting as a payment,' and the fourth limits its fairness: it is 'scrupulous among its participants and silent about who could afford to take part.' The first option is right that the author prefers the queue's result to money's in some settings but wrong about scope, because the author denies that counting hours equally is 'treating persons equally.' The paid standers trouble the account without leading the author to abandon it.",
        "skill": "foundations"
      },
      {
        "question": "In saying that the payment is 'burned' (third paragraph), the author means that the time spent waiting:",
        "options": [
          "is more unpleasant than paying the same cost in money.",
          "is given up by those in line and gained by no one else.",
          "is a heavier loss for wage earners than for the retired.",
          "is spent on goods that may sell out before one is served."
        ],
        "correctAnswer": 1,
        "explanation": "The phrase is glossed at once: 'the baker gains nothing from his customers' hour,' and the cost is one 'that no one receives.' The heavier loss to wage earners is a point the author does make, but in the next paragraph and about a different limitation of the queue.",
        "skill": "foundations"
      },
      {
        "question": "The author's suggestion that queues persist where people 'would like, for once, a different result' depends on the assumption that:",
        "options": [
          "people with the most money are not also those with the most time to spare.",
          "people who stand in lines know that their waiting benefits no one else.",
          "sellers would raise their prices if lines were to be done away with.",
          "people resent the wealthy more than they resent those who cut in."
        ],
        "correctAnswer": 0,
        "explanation": "Rationing by waiting yields 'a different result' from money only if the people who can pay in hours are not the same people who 'already win wherever money decides.' If the rich also had the most spare time, the queue would hand the bread to the same winners. Whether sellers would raise prices is not needed, because the author already grants that money 'would ration the bread more efficiently.'",
        "skill": "within"
      },
      {
        "question": "The paid standers of the final paragraph create the most direct difficulty for the author's claim that:",
        "options": [
          "the seller gains nothing from the hours his customers wait.",
          "the line checks whether each person who collects has paid.",
          "the line counts one person's hour as equal to another's.",
          "the line cannot see those who are unable to stand in it."
        ],
        "correctAnswer": 1,
        "explanation": "The author claimed that what the line polices is 'whether each person who collects has paid,' yet the standers' clients collect without having stood, and 'no one challenged them, as the four at the bakery were challenged.' The seller still gains nothing from the wait, so that claim is untouched. The contrast the author draws is with the bakery episode, which is the evidence for the policing claim.",
        "skill": "within"
      },
      {
        "question": "A clinic replaces its morning line with numbered tickets: patients collect a number at seven, leave for work or home, and return when called. Given the author's account, the change would most likely:",
        "options": [
          "admit some who could not spare the wait, while shrinking the payment the line exacted.",
          "leave the line's character intact, since patients are still served in order of arrival.",
          "confirm the economists' view, since time would now ration care without any waste.",
          "provoke the anger shown at the bakery, since no one would be seen to have stood."
        ],
        "correctAnswer": 0,
        "explanation": "The clinic line excluded 'those who would have lost a morning's wages,' and tickets remove that cost, but for the author the line's substance is that it 'treats waiting as a payment,' which tickets abolish. Keeping the order of arrival does not preserve the line's character, since the bakery episode showed that order is not what the line polices. The bakery anger was aimed at people served without paying what others had paid, and here no one pays.",
        "skill": "beyond"
      },
      {
        "question": "Which finding would most strengthen the author's interpretation of the bakery episode?",
        "options": [
          "People object more to a latecomer when the line behind them is a long one.",
          "Children form lines in order of arrival without being told to do so.",
          "People mind a slow customer ahead less than a latecomer who delays them less.",
          "People waiting in clinic lines are less wealthy than the clinic's other patients."
        ],
        "correctAnswer": 2,
        "explanation": "The author reads the anger as aimed at people 'served who had not stood,' not at delay. If a slow customer who has waited causes more delay and less objection than a latecomer, delay is not what is being policed. Objections that grow with the length of the line would instead support a delay account, and children's lines would support the arrival account the author sets aside.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-09",
    "section": "cars",
    "discipline": "economic history",
    "title": "Cartel or Warranty",
    "passageText": "For a long time the craft guilds of European towns had a settled reputation among economic historians: they were cartels. They limited who might practice a trade, fixed how many could enter it, and kept prices above what open competition would have allowed. A later school replied that this judged the guilds by a market that did not yet exist. A buyer could not tell by looking how much lead was in a pewter plate or whether a dye would survive washing; the guild's inspection and its mark told him. On this view the guild was less a conspiracy than a warranty.\n\nIt is tempting to split the difference and say that the guilds were both. That is true and useless as stated, because the same rule can be described either way. A required masterpiece keeps out the incompetent and also the competitor. What is needed is some way of telling when a rule was doing which work, and I think a rough one is available: ask who bore the rule's cost.\n\nA rule that protected buyers should have been one that masters enforced on themselves, at their own expense. In many towns they did. Wardens entered members' own shops, and substandard goods were destroyed and their makers fined. The masters paid the wardens and bore the losses. No cartel needs to burn its members' stock. Conversely, a rule whose weight fell wholly on outsiders deserves the older suspicion, and the clearest case is the common exemption of masters' sons from fees or even from the masterpiece itself. Whatever the masterpiece certified, it was not something inherited. Here the later school, which has much to say about inspections, tends to fall quiet.\n\nThe test must be used with care, however, since a cost is not always where it first appears. Apprenticeships often ran years beyond the time needed to learn the craft, and the older school read the surplus years as cheap labor extracted from the young. But an apprentice commonly arrived unable to pay for his teaching and, for his first years, spoiled more material than he earned. The later years were how he paid, there being no other security a boy could offer. The older school was not foolish to be suspicious, for masters surely did well out of those years. But length alone convicts no one. What would tell is a term that grew while the craft grew no harder to learn.\n\nNor does the test classify everything. Some rules laid costs on members and on outsiders at once, and for these it returns no verdict; I would rather it said nothing than said too much. Still, a method that settles some cases is better than two confident stories, each of which settles all of them in advance. What I resist is the inference that each school draws from its best examples to the institution as a whole. A guild was not one policy with one purpose but an accumulation of rules adopted at different times under different pressures, and there is no reason why the accumulation should have a character that every rule in it shares.",
    "questions": [
      {
        "question": "Which statement best expresses the main point of the passage?",
        "options": [
          "Guild rules should be judged singly, and who bore a rule's cost is a partial guide.",
          "Guilds were both cartels and warranties, so the historians' dispute is an empty one.",
          "Guilds mainly protected buyers, since masters enforced costly rules on themselves.",
          "Guild rules resist classification, since any rule can be described in either way."
        ],
        "correctAnswer": 0,
        "explanation": "The author proposes to 'ask who bore the rule's cost,' admits the test 'returns no verdict' for some rules, and resists judging 'the institution as a whole.' The 'both' answer is called 'true and useless as stated,' and the author goes on to settle particular cases, so the dispute is not treated as empty. That any rule can be described either way is the problem the test is meant to solve, not the conclusion.",
        "skill": "foundations"
      },
      {
        "question": "By remarking that the later school 'tends to fall quiet,' the author implies that this school:",
        "options": [
          "denies that masters' sons were in fact exempted from the rules.",
          "has conceded that the guilds were cartels in most respects.",
          "regards such exemptions as too rare to affect its conclusions.",
          "lacks an account of the exemption in terms of buyers' interests."
        ],
        "correctAnswer": 3,
        "explanation": "The school 'has much to say about inspections,' which fit its warranty view, and is silent on a rule the author says cannot be about quality, since what the masterpiece certified 'was not something inherited.' Silence is not a concession that guilds were cartels 'in most respects,' which goes well beyond one rule. Nothing suggests the school denies the exemptions or calls them rare; the author calls them 'common.'",
        "skill": "foundations"
      },
      {
        "question": "The discussion of apprenticeship in the fourth paragraph serves mainly to:",
        "options": [
          "show that the older school was wrong to regard the guilds as cartels.",
          "show that finding who bore a cost requires looking past appearances.",
          "offer a further case of a rule whose burden fell on outsiders alone.",
          "show that the cost test fails and that another must take its place."
        ],
        "correctAnswer": 1,
        "explanation": "The paragraph opens by saying the test 'must be used with care, however, since a cost is not always where it first appears,' and the surplus years, which look like a cost to the apprentice, turn out to be payment for teaching. The author corrects the older school on this one rule only and has just agreed with it about masters' sons. The limits of the test are the subject of the next paragraph, and even there it is kept.",
        "skill": "within"
      },
      {
        "question": "The author's judgment of the exemption for masters' sons assumes that:",
        "options": [
          "masters' sons were on the whole less skilled than other candidates.",
          "the masterpiece was an accurate measure of a candidate's skill.",
          "growing up in a master's shop did not itself ensure the tested skill.",
          "fees charged to outsiders exceeded the cost of examining them."
        ],
        "correctAnswer": 2,
        "explanation": "The author reasons that 'whatever the masterpiece certified, it was not something inherited.' That holds only if being a master's son did not reliably supply the competence in question; if a childhood in the shop guaranteed it, the exemption could be defended as harmless to buyers. The argument does not need sons to be worse than other candidates, and 'whatever the masterpiece certified' deliberately avoids assuming the test was accurate.",
        "skill": "within"
      },
      {
        "question": "Many guilds forbade a master to keep more than two apprentices at a time, which cost masters labor they could have used and kept many would-be entrants out of the trade. Applying the author's test, this rule is best described as:",
        "options": [
          "a protection for buyers, since masters gave up labor they could have used.",
          "a protection for members, since it held down the number of future rivals.",
          "a case the test leaves undecided, since masters and entrants both bore costs.",
          "a case like long apprenticeships, in which the cost was repaid over the term."
        ],
        "correctAnswer": 2,
        "explanation": "The limit cost masters labor and also closed places to boys who wanted to enter, so it 'laid costs on members and on outsiders at once,' and for such rules the test 'returns no verdict.' Each of the first two options reads only one of the two costs. The author says he would rather the test 'said nothing than said too much.'",
        "skill": "beyond"
      },
      {
        "question": "Which finding would most weaken the author's account of the surplus years of apprenticeship?",
        "options": [
          "Apprentices whose families paid in advance for teaching served equal terms.",
          "Apprentices in their first years produced little that their masters could sell.",
          "Apprentices in their final years did work equal to that of a paid journeyman.",
          "Apprentices who were masters' sons often served no formal term at all."
        ],
        "correctAnswer": 0,
        "explanation": "The author holds that 'the later years were how he paid' for teaching he could not otherwise afford. If boys whose teaching was already paid for served just as long, the surplus years were not repayment. Skilled work in the final years is what the account expects, since that work is the payment, and unproductive early years are one of its premises.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-cars-10",
    "section": "cars",
    "discipline": "study of language",
    "title": "The Next Word",
    "passageText": "The names of things people would rather not mention have short lives. The room with the toilet has been, within a few generations of English, a privy, a water closet, a lavatory, a bathroom, and a restroom, each adopted as cleaner than the last and each in turn acquiring the odor it was meant to escape. The same succession overtakes words for poverty, for old age, and for conditions of body and mind, and there the stakes are higher, because the people so named have often asked for the change.\n\nTwo conclusions are commonly drawn. The skeptic observes that the new word soon means what the old one meant and is soon spoken in the same tone, and concludes that renaming is wasted motion: what offends is the attitude, the attitude survives, and it simply moves into the new premises. The reformer replies that words shape what their users think, so that a kinder word, used long enough, makes for kinder thought.\n\nOn the mechanism the skeptic has the better of it. If new words reformed attitudes, the succession would stop; a term that had done its work would need no successor. That replacement recurs, and recurs even for the toilet, on whose behalf no one has ever campaigned, suggests that a word takes its color from what speakers feel about the thing, and not the reverse. I grant, too, that reformers have sometimes promised more than a vocabulary can deliver.\n\nBut the skeptic's conclusion does not follow from his mechanism, for he has taken it that the only good a new word could do is to change what people think. Consider the years in which the old term and the new are both in circulation. In that interval a speaker has to choose, and the choice is observed. To take up the term a group has asked for is to do something at their request, at some small cost in habit and awkwardness, and those who hear it understand it so. The courtesy lies in the taking up, not in the syllables. That is why it does not matter to this good that the syllables will sour, any more than it matters to a handshake that one hand is much like another.\n\nThis defense has an awkward consequence that its friends seldom notice. If the worth of the new term lies in its being chosen, it has that worth only while it is a choice. Once the new word is simply the word, learned by children as the name of the thing, using it expresses nothing. Meanwhile the old word, now available only to someone who reaches for it on purpose, wounds more than it did when everyone used it without thinking. The interval of courtesy ends by manufacturing an insult. I do not think this cancels the gain, but it is a cost the reformer's account cannot even describe, since on that account the old word was always the injury.\n\nWhether the gain outweighs the cost seems to me to vary from case to case, and to depend chiefly on whether the request came from those who bear the name.",
    "questions": [
      {
        "question": "Which statement best expresses the author's overall position?",
        "options": [
          "Renaming is wasted motion, because the old attitude soon occupies the new word.",
          "Renaming does not reform attitudes, yet adopting a requested term has real worth.",
          "Renaming improves attitudes slowly, provided the kinder word is used long enough.",
          "Renaming does more harm than good, because it turns the old word into an insult."
        ],
        "correctAnswer": 1,
        "explanation": "The author sides with the skeptic 'on the mechanism' but says his 'conclusion does not follow,' because taking up a requested term is a courtesy in itself. The first option is the skeptic's full view, which accepts the mechanism and the conclusion together. The last is too strong: of the cost the author says, 'I do not think this cancels the gain.'",
        "skill": "foundations"
      },
      {
        "question": "In saying that on the reformer's account 'the old word was always the injury,' the author means that the reformer:",
        "options": [
          "places the harm in the word itself, and so cannot say that replacing it worsened it.",
          "believes that the old word was used innocently until a new one had been proposed.",
          "agrees with the skeptic that it is an attitude, and not a word, that does the wounding.",
          "expects the injury to come to an end as soon as the old word has been abandoned."
        ],
        "correctAnswer": 0,
        "explanation": "The clause explains why the cost is one the reformer 'cannot even describe': the cost is that the old word 'wounds more than it did,' and an account on which the word was harmful from the start has no room for its becoming more harmful through replacement. Innocent earlier use is the author's own observation, not the reformer's. Locating the wound in the attitude is the skeptic's position.",
        "skill": "foundations"
      },
      {
        "question": "The author returns to the example of the toilet in the third paragraph in order to show that:",
        "options": [
          "the stakes of renaming are often too slight to justify the effort it takes.",
          "reformers have promised more than a change of vocabulary could deliver.",
          "speakers must choose between two terms while both remain in circulation.",
          "the cycle runs on feeling about the thing, even where no reform is sought."
        ],
        "correctAnswer": 3,
        "explanation": "The toilet is a case 'on whose behalf no one has ever campaigned,' yet its names are replaced all the same, which 'suggests that a word takes its color from what speakers feel about the thing.' The remark about reformers' promises follows in the same paragraph, but it is a separate concession and not what the example establishes. The first paragraph contrasts the toilet's low stakes with higher ones, but it never says renaming is not worth the effort.",
        "skill": "within"
      },
      {
        "question": "How does the fifth paragraph bear on the defense of renaming offered in the fourth?",
        "options": [
          "It withdraws the defense by showing that renaming creates insults.",
          "It adds a second benefit that does not depend on the first one.",
          "It derives a limit and a cost from the premise the defense relied on.",
          "It restates the skeptic's point that attitudes survive a new word."
        ],
        "correctAnswer": 2,
        "explanation": "The fifth paragraph starts from the defense's own premise, 'if the worth of the new term lies in its being chosen,' and concludes that the worth lasts 'only while it is a choice' and that the old word becomes more wounding. The defense is not withdrawn, since the cost does not 'cancel the gain.' The skeptic's point about attitudes was granted earlier and is not what this paragraph adds.",
        "skill": "within"
      },
      {
        "question": "During the years when two terms are both current, an employee uses the requested one solely because his employer penalizes the other, and his listeners know this. On the author's account, his usage:",
        "options": [
          "carries the full courtesy, since the requested term is in fact being used.",
          "carries little of the courtesy, since hearers cannot take it as chosen.",
          "will soften his attitude over time, since he hears himself use the term.",
          "will keep the older term from hardening into a deliberate insult."
        ],
        "correctAnswer": 1,
        "explanation": "The courtesy 'lies in the taking up, not in the syllables': it requires that the speaker choose and that 'those who hear it understand it so.' A term used under penalty, and known to be, is the syllables without the taking up, even though the group's request and the interval are both present. That use will soften his attitude is the reformer's claim, which the author rejects in the third paragraph.",
        "skill": "beyond"
      },
      {
        "question": "Which finding would most weaken the author's concession to the skeptic in the third paragraph?",
        "options": [
          "New terms sour fastest for the conditions that carry the heaviest stigma.",
          "Speakers who adopt a new term say they do so mainly out of politeness.",
          "Replaced terms are rated more offensive now than when they were current.",
          "Of towns alike in attitude, those adopting a new term first later grew kinder."
        ],
        "correctAnswer": 3,
        "explanation": "The concession is that a word 'takes its color from what speakers feel about the thing, and not the reverse.' Towns that began with the same attitudes and grew warmer after adopting a term would be evidence for the reverse direction, from word to attitude. Faster souring under heavier stigma supports the skeptic's mechanism, and the rising offensiveness of replaced terms supports the author's own fifth paragraph.",
        "skill": "beyond"
      }
    ]
  },
  {
    "id": "comp-bb-01",
    "section": "bio-biochem",
    "discipline": "biochemistry",
    "title": "Regulation of Liver Pyruvate Kinase in Fed and Fasted Rats",
    "passageText": "Liver pyruvate kinase (PKL) catalyzes the final step of glycolysis, the transfer of a phosphoryl group from phosphoenolpyruvate (PEP) to ADP to form pyruvate and ATP. Because the liver must switch between consuming glucose after a meal and producing it during a fast, flux through this step is tightly controlled. During fasting, glucagon raises hepatic cAMP and activates protein kinase A (PKA), and PKL has been proposed as a PKA substrate. The amino acid alanine, which reaches the liver in large amounts from muscle during a fast, has also been proposed to act on PKL directly. Other small molecules are already known to bind the enzyme: fructose 1,6-bisphosphate activates it and ATP inhibits it, and either can remain loosely associated with PKL when it is extracted from tissue.\n\nTo test these ideas, researchers purified PKL from the livers of rats that had been fed freely (fed enzyme) or deprived of food for 12 hours (fasted enzyme). Each preparation was passed through a gel filtration column that removed all molecules smaller than 5 kDa, and an immunoblot confirmed that the two preparations contained equal amounts of PKL protein per milligram. Initial rates of pyruvate formation were then measured at saturating ADP and varying PEP concentrations. In a third condition, the fasted enzyme was incubated with a purified protein phosphatase before the assay; the phosphatase by itself produced no pyruvate. In a fourth condition, 2 mM alanine was added to the assay of the fed enzyme.\n\nResults are shown in Table 1. At a very high PEP concentration (50 mM), all four conditions gave the same rate, 90 µmol·min⁻¹·mg⁻¹, which was taken as $V_{max}$. Under these assay conditions each curve was well described by the Michaelis-Menten equation. In a separate analysis, mass spectrometry detected one phosphoserine residue per subunit in the fasted enzyme and none in the fed enzyme or in the fasted enzyme after phosphatase treatment.\n\nThe researchers noted that the PEP concentration in hepatocytes is normally near 0.2 mM, well below saturation, and that during fasting the liver synthesizes PEP from oxaloacetate through PEP carboxykinase as part of gluconeogenesis. Alanine is itself a gluconeogenic substrate, since transamination in the liver converts it to pyruvate.",
    "figure": "**Table 1.** Initial rate of pyruvate formation (µmol·min⁻¹·mg⁻¹) at each PEP concentration\n\n| PEP (mM) | Fed enzyme | Fasted enzyme | Fasted enzyme + phosphatase | Fed enzyme + 2 mM alanine |\n|---|---|---|---|---|\n| 0.2 | 30 | 10 | 30 | 18 |\n| 0.4 | 45 | 18 | 45 | 30 |\n| 0.8 | 60 | 30 | 60 | 45 |\n| 1.6 | 72 | 45 | 72 | 60 |\n| 3.2 | 80 | 60 | 80 | 72 |",
    "questions": [
      {
        "question": "Based on Table 1 and the reported $V_{max}$, how does the apparent $K_m$ for PEP of the fasted enzyme compare with that of the fed enzyme?",
        "options": [
          "It is one-fourth as large.",
          "It is one-half as large.",
          "It is twice as large.",
          "It is four times as large."
        ],
        "correctAnswer": 3,
        "explanation": "With $V_{max}$ = 90, half-maximal rate is 45, which the fed enzyme reaches at 0.4 mM PEP and the fasted enzyme reaches at 1.6 mM, a fourfold increase. Twice as large describes the alanine column (45 at 0.8 mM), not the fasted enzyme.",
        "skill": "enzyme kinetics"
      },
      {
        "question": "The phosphatase condition most directly supports which conclusion about the fasted enzyme?",
        "options": [
          "Its lower activity results from a reversible covalent modification.",
          "Its lower activity results from reduced synthesis of PKL protein.",
          "Its lower activity results from partial proteolysis of each subunit.",
          "Its lower activity results from alanine that remains bound to it."
        ],
        "correctAnswer": 0,
        "explanation": "Phosphatase treatment restored every rate in the fasted column to the fed values, so the change is covalent and reversible, consistent with the phosphoserine found only in the fasted enzyme. Reduced synthesis fails because the immunoblot showed equal PKL protein and a phosphatase could not replace missing enzyme.",
        "skill": "covalent regulation of enzymes"
      },
      {
        "question": "The gel filtration step allowed the researchers to rule out which explanation for the difference between the fed and fasted enzymes?",
        "options": [
          "A difference in the amount of PKL protein per milligram",
          "A difference in small effectors carried over from the liver",
          "A difference in the phosphorylation state of PKL subunits",
          "A difference in the ADP concentration used in each assay"
        ],
        "correctAnswer": 1,
        "explanation": "The column removed everything under 5 kDa, so metabolites such as alanine or ATP that came along with the enzyme cannot account for the different rates. The amount of PKL protein was addressed by the immunoblot, not by gel filtration, and a covalently attached phosphate stays with the protein on the column.",
        "skill": "experimental design"
      },
      {
        "question": "Rats are given a glucagon receptor antagonist throughout a 12-hour fast, and PKL is then purified and assayed as in the passage. If the proposed pathway is correct, the rate at 0.8 mM PEP would most likely be closest to:",
        "options": [
          "30 µmol·min⁻¹·mg⁻¹.",
          "45 µmol·min⁻¹·mg⁻¹.",
          "60 µmol·min⁻¹·mg⁻¹.",
          "90 µmol·min⁻¹·mg⁻¹."
        ],
        "correctAnswer": 2,
        "explanation": "Blocking the glucagon receptor prevents the rise in cAMP and PKA activity, so PKL should stay unphosphorylated and behave like the fed enzyme, which gives 60 at 0.8 mM PEP. The value 30 is what the phosphorylated fasted enzyme gives, and 45 would require alanine in the assay, but gel filtration removes it.",
        "skill": "hormonal regulation of metabolism"
      },
      {
        "question": "Which observation shows that alanine does not act on PKL as a pure noncompetitive inhibitor?",
        "options": [
          "The rate at 50 mM PEP was the same with and without alanine.",
          "The rate at 0.2 mM PEP was lower with alanine than without it.",
          "The rate with alanine was above the fasted rate at each PEP level.",
          "The rate with alanine rose as the PEP concentration was raised."
        ],
        "correctAnswer": 0,
        "explanation": "A pure noncompetitive inhibitor lowers $V_{max}$, but the passage states that all four conditions reached 90 at 50 mM PEP, so alanine raises the apparent $K_m$ (from 0.4 to 0.8 mM) without changing $V_{max}$. A lower rate at 0.2 mM PEP would be seen with either kind of inhibitor and does not distinguish them.",
        "skill": "enzyme inhibition"
      },
      {
        "question": "Which statement best explains the physiological benefit of reducing PKL activity during a fast?",
        "options": [
          "It allows the liver to store more of its pyruvate as glycogen.",
          "It keeps PEP made for gluconeogenesis from returning to pyruvate.",
          "It raises the ATP yield of glycolysis in hepatocytes during a fast.",
          "It speeds the conversion of oxaloacetate to PEP in the cytosol."
        ],
        "correctAnswer": 1,
        "explanation": "During fasting the liver makes PEP from oxaloacetate for glucose synthesis, and active pyruvate kinase would convert that PEP straight back to pyruvate in a futile cycle. Lower PKL activity does not speed PEP carboxykinase; it only prevents the PEP it produces from being wasted.",
        "skill": "regulation of glycolysis and gluconeogenesis"
      }
    ]
  },
  {
    "id": "comp-bb-02",
    "section": "bio-biochem",
    "discipline": "molecular biology",
    "title": "Control of a Growth Regulator by a MicroRNA",
    "passageText": "MicroRNAs (miRNAs) are short noncoding RNAs that pair with partially complementary sites, usually in the 3′ untranslated region (3′ UTR) of a target mRNA. Pairing depends most heavily on the seed, nucleotides 2 to 8 of the miRNA. A bound miRNA can lower the output of its target in two general ways: by promoting deadenylation and decay of the mRNA, or by blocking its translation while leaving the mRNA intact.\n\nResearchers studying a cultured mouse myoblast line found that the mRNA for a growth regulator they named MYLO1 contains a single predicted seed match for a muscle-enriched miRNA, miR-T1. To learn whether and how miR-T1 controls MYLO1, they produced two derivative lines by genome editing. In the first (miR-KO), both copies of the miR-T1 gene were deleted. In the second (seed-mutant), three nucleotides of the seed match in the Mylo1 3′ UTR were changed on both alleles, leaving the miR-T1 gene and the MYLO1 coding sequence untouched.\n\nFor each line, Mylo1 mRNA was measured by quantitative RT-PCR and MYLO1 protein by immunoblot. Both were normalized to actin and expressed relative to the parental (wild-type) line. The fraction of Mylo1 mRNA associated with polysomes, meaning mRNA molecules carrying several ribosomes at once, was determined by sucrose gradient centrifugation. An mRNA on which translation initiation is blocked is found mostly in the lighter fractions, bound to one ribosome or none. In addition, miR-KO cells were transfected either with a synthetic miR-T1 duplex (mimic) or with a scrambled duplex of the same length and base composition. Actin mRNA and protein did not differ among the lines or treatments, and a dilution series confirmed that the immunoblot signals were in the linear range. Results appear in Table 1.\n\nIn a separate experiment, cycloheximide was added to block all new protein synthesis, and the disappearance of existing MYLO1 was followed over time. The half-life of MYLO1 was 6 hours in the wild-type, miR-KO and seed-mutant lines alike. The rate of Mylo1 transcription, measured in isolated nuclei, was also the same in all three lines. Sequencing showed that neither edited line carried unintended changes elsewhere in the Mylo1 gene.",
    "figure": "**Table 1.** Mylo1 expression in each cell line (mRNA and protein relative to wild type)\n\n| Cell line and treatment | mRNA | Protein | mRNA in polysomes (%) |\n|---|---|---|---|\n| Wild type | 1.0 | 1.0 | 20 |\n| miR-KO | 1.0 | 4.0 | 80 |\n| miR-KO + miR-T1 mimic | 1.0 | 1.0 | 20 |\n| miR-KO + scrambled duplex | 1.0 | 4.0 | 80 |\n| Seed-mutant | 1.0 | 4.0 | 80 |",
    "questions": [
      {
        "question": "The data in Table 1 best support the conclusion that miR-T1 lowers MYLO1 levels mainly by:",
        "options": [
          "reducing ribosome loading on Mylo1 mRNA without changing its amount.",
          "promoting deadenylation and then rapid decay of the Mylo1 mRNA.",
          "slowing the synthesis of Mylo1 transcripts in the myoblast nucleus.",
          "directing newly made MYLO1 protein to the proteasome for removal."
        ],
        "correctAnswer": 0,
        "explanation": "Mylo1 mRNA is 1.0 in every row, while the share of that mRNA in polysomes rises from 20% to 80% and protein rises fourfold whenever miR-T1 cannot act. Decay of the mRNA is the tempting alternative named in the passage, but it would lower the mRNA value in wild-type cells relative to miR-KO cells, which is not observed.",
        "skill": "post-transcriptional control of gene expression"
      },
      {
        "question": "The scrambled duplex was included to rule out the possibility that:",
        "options": [
          "the half-life of MYLO1 protein differs between the edited lines.",
          "the deletion in miR-KO cells also removed part of the Mylo1 gene.",
          "actin levels differ between wild-type cells and miR-KO cells.",
          "introducing any short RNA duplex lowers MYLO1 nonspecifically."
        ],
        "correctAnswer": 3,
        "explanation": "The scrambled duplex has the same length and base composition as the mimic but left protein at 4.0 and polysome association at 80%, so the rescue by the mimic depends on its sequence and not on transfection itself. Protein half-life was addressed by the cycloheximide experiment, not by this control.",
        "skill": "experimental controls"
      },
      {
        "question": "Without the cycloheximide experiment, the fourfold rise in MYLO1 protein in miR-KO cells could also have been explained by:",
        "options": [
          "a higher rate of Mylo1 transcription in miR-KO cells.",
          "a slower rate of MYLO1 degradation in miR-KO cells.",
          "a greater stability of Mylo1 mRNA in miR-KO cells.",
          "a larger amount of actin protein in miR-KO cells."
        ],
        "correctAnswer": 1,
        "explanation": "Steady-state protein depends on both synthesis and degradation, and the cycloheximide chase showed the same 6-hour half-life in all lines, which removes slower degradation as an explanation. Greater mRNA stability is already excluded by Table 1, because the mRNA level is 1.0 in both lines.",
        "skill": "protein turnover"
      },
      {
        "question": "A modified mimic carrying three nucleotide changes that restore pairing with the altered site is transfected separately into seed-mutant cells and into miR-KO cells. Relative to wild type, MYLO1 protein is expected to be about:",
        "options": [
          "1.0 in seed-mutant cells and 1.0 in miR-KO cells.",
          "4.0 in seed-mutant cells and 1.0 in miR-KO cells.",
          "1.0 in seed-mutant cells and 4.0 in miR-KO cells.",
          "4.0 in seed-mutant cells and 4.0 in miR-KO cells."
        ],
        "correctAnswer": 2,
        "explanation": "The modified mimic can pair with the mutated site, so repression returns in seed-mutant cells (1.0), but it no longer matches the unaltered site in miR-KO cells, which also lack normal miR-T1, so protein stays at 4.0. The reversed pattern would be expected for the original mimic, not the modified one.",
        "skill": "nucleic acid base pairing"
      },
      {
        "question": "A cell line is made with one wild-type Mylo1 allele and one seed-mutant allele. If the two alleles are transcribed equally and regulated independently, MYLO1 protein relative to wild type should be closest to:",
        "options": [
          "1.0.",
          "2.5.",
          "3.0.",
          "4.0."
        ],
        "correctAnswer": 1,
        "explanation": "Each allele supplies half of the mRNA: the wild-type half yields 0.5 × 1.0 and the seed-mutant half yields 0.5 × 4.0, for a total of 2.5. The value 4.0 would require both alleles to escape miR-T1, as in the seed-mutant line of Table 1.",
        "skill": "gene dosage and expression"
      }
    ]
  },
  {
    "id": "comp-bb-04",
    "section": "bio-biochem",
    "discipline": "cell biology",
    "title": "Energizing Glucose Uptake in an Epithelial Cell Line",
    "passageText": "Epithelial cells of the small intestine and the renal proximal tubule absorb glucose across their apical membrane against a concentration gradient. In these cells the basolateral Na⁺/K⁺-ATPase moves three Na⁺ out and two K⁺ in for each ATP hydrolyzed, which keeps intracellular Na⁺ far below the extracellular level. To study how this uphill movement is energized, researchers grew a kidney-derived epithelial cell line as a sealed monolayer on permeable supports and measured uptake of a radiolabeled glucose analog, AMG, added to the apical medium at 0.1 mM. AMG is recognized by the apical glucose carrier, but it is not phosphorylated by hexokinase, is not otherwise metabolized, and does not leave the cell through basolateral glucose transporters. After 30 minutes the cells were washed in ice-cold buffer and lysed, and the result was expressed as an accumulation ratio: the intracellular AMG concentration divided by its concentration in the apical medium. The monolayers had a high electrical resistance, indicating that tight junctions kept AMG from passing between the cells.\n\nUnder control conditions the apical medium contained 140 mM Na⁺, the membrane potential was −60 mV (inside negative), and intracellular Na⁺ was 10 mM. Four manipulations were tested. First, apical NaCl was replaced with choline chloride; choline is a monovalent cation that the carrier does not transport. Second, ouabain, an inhibitor of the Na⁺/K⁺-ATPase, was added to the basolateral medium either 2 minutes or 60 minutes before AMG; inhibition of the pump was shown to be complete within 1 minute. Third, phlorizin, which occupies the outward-facing glucose site of the carrier, was added to the apical medium. Fourth, the membrane potential was held at 0 mV with the K⁺ ionophore valinomycin and equal K⁺ concentrations on the two sides of the membrane, while apical Na⁺ was kept at 140 mM.\n\nIntracellular Na⁺ was measured in parallel wells with a fluorescent indicator. Cellular ATP content, measured with a luciferase assay, stayed within 10% of the control value in every condition, including 60 minutes of ouabain, because the cells continued to make ATP by glycolysis and oxidative phosphorylation. Each condition was tested in six wells, and individual values differed from the mean by less than 10%. Results are summarized in Table 1.",
    "figure": "**Table 1.** AMG accumulation after 30 minutes\n\n| Condition | Intracellular Na⁺ (mM) | Membrane potential (mV) | AMG accumulation ratio |\n|---|---|---|---|\n| Control | 10 | −60 | 30 |\n| Choline replaces apical Na⁺ | 5 | −60 | 0.5 |\n| Ouabain, 2 min | 12 | −58 | 28 |\n| Ouabain, 60 min | 120 | −10 | 1.5 |\n| Phlorizin | 10 | −60 | 0.1 |\n| Potential held at 0 mV | 10 | 0 | 10 |",
    "questions": [
      {
        "question": "AMG accumulation was nearly normal 2 minutes after ouabain, although the pump was already fully inhibited. The best explanation is that the carrier:",
        "options": [
          "hydrolyzes ATP itself, and cellular ATP was still plentiful.",
          "is driven by a Na⁺ gradient that had not yet run down.",
          "is reached by ouabain only after an hour of incubation.",
          "is bypassed by AMG diffusing through the lipid bilayer."
        ],
        "correctAnswer": 1,
        "explanation": "At 2 minutes intracellular Na⁺ was still 12 mM and accumulation was 28, whereas at 60 minutes Na⁺ had risen to 120 mM and accumulation fell to 1.5. Direct use of ATP by the carrier is tempting but fails because ATP stayed within 10% of control at 60 minutes, when accumulation was lost.",
        "skill": "membrane transport: secondary active transport"
      },
      {
        "question": "Why was it important for this experiment that AMG is not phosphorylated inside the cell?",
        "options": [
          "So that AMG would not compete with glucose for the apical carrier",
          "So that the cells could not use AMG to regenerate ATP for the pump",
          "So that a ratio above 1 reflects uphill transport, not trapping",
          "So that AMG could not bind the carrier site occupied by phlorizin"
        ],
        "correctAnswer": 2,
        "explanation": "If AMG were converted to a phosphorylated product, label could pile up in the cell even with purely downhill entry, and a ratio of 30 would not prove transport against a gradient. Fuel for ATP synthesis is not the concern, since ATP was measured and stayed near control in every condition.",
        "skill": "experimental design: membrane transport"
      },
      {
        "question": "Compared with control, the result obtained when the membrane potential was held at 0 mV most strongly suggests that each transport cycle of the carrier:",
        "options": [
          "moves no net charge across the apical membrane.",
          "moves net negative charge into the cell.",
          "exchanges one intracellular K⁺ for one Na⁺.",
          "moves net positive charge into the cell."
        ],
        "correctAnswer": 3,
        "explanation": "With the Na⁺ concentrations unchanged (140 mM outside, 10 mM inside), removing the inside-negative potential cut accumulation from 30 to 10, so the potential itself contributes driving force, as expected if Na⁺ entry with uncharged AMG carries positive charge inward. An electroneutral cycle would be insensitive to the potential.",
        "skill": "membrane potential and electrochemical gradients"
      },
      {
        "question": "The Na⁺/K⁺-ATPase and the apical AMG carrier are best classified, respectively, as a:",
        "options": [
          "primary active transporter and a secondary active symporter.",
          "primary active transporter and a facilitated diffusion uniporter.",
          "secondary active antiporter and a primary active transporter.",
          "secondary active antiporter and a secondary active symporter."
        ],
        "correctAnswer": 0,
        "explanation": "The pump uses ATP directly, while the carrier moves AMG uphill (ratio 30) using Na⁺ moving in the same direction down its gradient, which is secondary active symport. A facilitated diffusion uniporter could not raise the ratio above 1.",
        "skill": "membrane transport: classification"
      },
      {
        "question": "The phlorizin result is most useful for establishing that:",
        "options": [
          "the carrier needs extracellular Na⁺ in order to bind AMG.",
          "the Na⁺ gradient is maintained by the basolateral pump.",
          "nearly all AMG entry in control cells is through the carrier.",
          "the carrier runs in reverse once the Na⁺ gradient is lost."
        ],
        "correctAnswer": 2,
        "explanation": "With the glucose site blocked and the Na⁺ gradient and potential unchanged, the ratio was only 0.1, so very little AMG enters by any other route such as leakage across the membrane. The dependence on extracellular Na⁺ is shown by the choline condition, not by phlorizin.",
        "skill": "data interpretation: membrane transport"
      }
    ]
  },
  {
    "id": "comp-bb-05",
    "section": "bio-biochem",
    "discipline": "microbiology",
    "title": "Spread of Ampicillin Resistance Between Two Bacterial Strains",
    "passageText": "A hospital laboratory isolated two strains of Escherichia coli from the same patient. Strain D grew in the presence of ampicillin (Amp) but was killed by streptomycin (Str). Strain R was killed by ampicillin but grew in streptomycin because of a point mutation in a chromosomal gene for a ribosomal protein; the mutation alters the streptomycin binding site without slowing growth. Strain D could synthesize leucine (Leu⁺), whereas strain R could not (Leu⁻) and grew only when leucine was supplied. Gel electrophoresis of DNA from strain D, but not from strain R, showed a circular extrachromosomal DNA of about 60 kb. Ampicillin resistance in strain D was due to a β-lactamase, an enzyme that hydrolyzes the antibiotic.\n\nTo find out whether ampicillin resistance could pass between the strains, researchers grew each strain in antibiotic-free broth containing leucine. Cultures were then incubated for 1 hour at 37 °C, alone or in combination, under the conditions listed in Table 1, with each strain present at $10^8$ cells per mL. Afterward, 1 mL of each culture was spread on agar containing leucine, ampicillin and streptomycin, and colonies were counted the next day. Plates without antibiotics confirmed that both strains remained fully viable after every condition except heat killing.\n\nIn the filter condition, the strains were placed in two chambers separated by a membrane with 0.2 µm pores, which retains bacteria but lets medium, dissolved macromolecules and bacteriophage particles pass. The medium was pumped back and forth during the hour, and the contents of the strain R chamber were plated. Where DNase I was used, it was present at a concentration shown to destroy added free plasmid DNA within 1 minute. Heat-killed cells of strain D were intact under the microscope and still contained the 60 kb DNA.\n\nTwenty colonies from the mixed-culture plate were studied further. All 20 failed to grow on agar lacking leucine, and all 20 contained the 60 kb circular DNA. When each was mixed with a third strain that was sensitive to ampicillin and resistant to tetracycline, colonies resistant to both ampicillin and tetracycline arose at a frequency similar to that seen in the original mixture.",
    "figure": "**Table 1.** Colonies on agar containing leucine, ampicillin and streptomycin\n\n| Condition during the 1-hour incubation | Colonies per mL plated |\n|---|---|\n| Strain D alone | 0 |\n| Strain R alone | 0 |\n| Strains D and R mixed | 2000 |\n| Strains D and R mixed, DNase I present | 2000 |\n| Strains D and R separated by 0.2 µm filter | 0 |\n| Heat-killed strain D mixed with live strain R | 0 |",
    "questions": [
      {
        "question": "The results in Table 1 best support which mechanism for the spread of ampicillin resistance?",
        "options": [
          "Conjugation, since transfer needed cell contact and resisted DNase",
          "Transformation, since strain D released DNA into the shared medium",
          "Transduction, since a phage could carry the gene between strains",
          "Mutation, since strain R met ampicillin on the selective agar"
        ],
        "correctAnswer": 0,
        "explanation": "Transfer required live donor cells in direct contact with recipients (no colonies across the filter or with heat-killed D) and was unaffected by DNase I, which is the signature of conjugation. Transduction is tempting, but phage particles pass through 0.2 µm pores, so the filter condition would still have produced colonies.",
        "skill": "bacterial genetics: gene transfer"
      },
      {
        "question": "The strain R alone condition shows that the colonies from the mixed culture are unlikely to be:",
        "options": [
          "strain D cells that mutated to become resistant to streptomycin.",
          "strain D cells that survived by taking up the leucine supplied.",
          "strain R cells that regained the ability to synthesize leucine.",
          "strain R cells that mutated to become resistant to ampicillin."
        ],
        "correctAnswer": 3,
        "explanation": "If spontaneous mutation to ampicillin resistance in strain R were frequent enough to matter, some of the $10^8$ strain R cells plated alone would have formed colonies, yet none did. Mutation of strain D to streptomycin resistance is excluded by the strain D alone condition instead.",
        "skill": "experimental controls"
      },
      {
        "question": "Approximately what fraction of the strain R cells in the mixed culture acquired ampicillin resistance during the 1-hour incubation?",
        "options": [
          "$2 \\times 10^{-8}$",
          "$2 \\times 10^{-5}$",
          "$5 \\times 10^{-4}$",
          "$2 \\times 10^{-3}$"
        ],
        "correctAnswer": 1,
        "explanation": "The plated 1 mL held $10^8$ strain R cells and gave 2000 colonies, so the fraction is $\\dfrac{2 \\times 10^{3}}{10^{8}} = 2 \\times 10^{-5}$. The value $2 \\times 10^{-3}$ results from dividing by $10^6$ instead of the stated cell density.",
        "skill": "data interpretation: bacterial genetics"
      },
      {
        "question": "The finding that all 20 colonies examined were Leu⁻ best supports which conclusion?",
        "options": [
          "The colonies are strain D cells that acquired a Str-resistance mutation.",
          "The Amp-resistance gene lies beside the leucine genes of strain D.",
          "The colonies are strain R cells that received no donor leucine genes.",
          "The 60 kb DNA carries a gene that shuts off leucine synthesis."
        ],
        "correctAnswer": 2,
        "explanation": "Strain D is Leu⁺ and strain R is Leu⁻, so Leu⁻ colonies that now carry the 60 kb DNA are strain R cells that gained the plasmid without donor chromosomal genes. The idea that the plasmid shuts off leucine synthesis fails because strain D carries the same DNA and is Leu⁺.",
        "skill": "bacterial genetics: plasmids"
      },
      {
        "question": "If the cultures had been spread on agar containing leucine and ampicillin but no streptomycin, the main problem would have been that:",
        "options": [
          "strain R cells that received no DNA would grow on the plates.",
          "strain R cells with the 60 kb DNA would quickly lose it.",
          "strain D cells would no longer be able to make leucine.",
          "strain D cells would grow and hide the rare altered R cells."
        ],
        "correctAnswer": 3,
        "explanation": "Streptomycin is what removes strain D, which is ampicillin resistant and present at $10^8$ cells per mL, far more than the 2000 strain R cells that gained resistance. Unaltered strain R cells are still killed by ampicillin, so they would not be the source of the problem.",
        "skill": "selective media and experimental design"
      }
    ]
  },
  {
    "id": "comp-bb-03",
    "section": "bio-biochem",
    "discipline": "physiology",
    "title": "Three Diuretic Compounds in Water-Deprived Rats",
    "passageText": "Mammals conserve water by producing urine that is more concentrated than plasma. Transport of NaCl out of the thick ascending limb of the loop of Henle, a segment that is impermeable to water, builds a hyperosmotic interstitium in the renal medulla. Antidiuretic hormone (ADH) binds V2 receptors on collecting duct cells and causes aquaporin channels to be inserted into the luminal membrane, so that water leaves the duct until the tubular fluid approaches the osmolality of the surrounding interstitium. The fluid that enters the collecting duct from the distal tubule is hypotonic to plasma, about 100 mOsm/kg, whether or not ADH is present.\n\nResearchers compared three diuretic compounds in rats that had been deprived of water for 24 hours, a condition in which plasma ADH is high. Plasma osmolality in these rats averaged 300 mOsm/kg. Compound X competes with ADH for the V2 receptor. Compound Z is a small sugar alcohol that is freely filtered at the glomerulus and is neither reabsorbed nor secreted. The target of compound Y was unknown. Four groups of six male rats of similar body weight were used. Each rat received a continuous intravenous infusion of one compound, or of vehicle alone, delivered in the same small volume of isotonic saline. After 1 hour of infusion, urine was collected for 1 hour through a bladder catheter, during which the rats still had no access to water. The kidneys were then removed, and the osmolality of the interstitial fluid at the tip of the papilla, the deepest part of the medulla, was measured.\n\nResults are shown in Table 1. Total solute excretion was calculated as urine flow multiplied by urine osmolality. In the rats given compound Z, chemical analysis showed that Z itself was excreted at 600 µosmol/h; Z was not detected in the urine of any other group. Glomerular filtration rate did not differ significantly among the four groups.\n\nIn a separate experiment, the researchers perfused isolated thick ascending limbs and isolated collecting ducts taken from untreated rats. Compound Z, added to the luminal fluid at the concentration it reached in vivo, changed neither Na⁺ transport nor water permeability in either segment.",
    "figure": "**Table 1.** Urine and papillary measurements during the 1-hour collection (group means)\n\n| Infusion | Urine flow (mL/h) | Urine osmolality (mOsm/kg) | Total solute excretion (µosmol/h) | Na⁺ excretion (µmol/h) | Papillary interstitial osmolality (mOsm/kg) |\n|---|---|---|---|---|---|\n| Vehicle | 0.4 | 2000 | 800 | 60 | 2100 |\n| Compound X | 6.0 | 150 | 900 | 65 | 1400 |\n| Compound Y | 5.0 | 320 | 1600 | 360 | 340 |\n| Compound Z | 3.0 | 500 | 1500 | 90 | 560 |",
    "questions": [
      {
        "question": "In the rats given compound Z, the excretion of solutes other than Z was closest to:",
        "options": [
          "600 µosmol/h.",
          "900 µosmol/h.",
          "1100 µosmol/h.",
          "1500 µosmol/h."
        ],
        "correctAnswer": 1,
        "explanation": "Total solute excretion with compound Z was 3.0 mL/h × 500 mOsm/kg = 1500 µosmol/h, and the passage states that Z itself accounted for 600 µosmol/h, leaving 900 µosmol/h, close to the vehicle value of 800. The value 1500 µosmol/h is the total and ignores the contribution of Z.",
        "skill": "renal solute excretion"
      },
      {
        "question": "Which result best indicates that compound X made the collecting duct less permeable to water, rather than simply eliminating the medullary gradient?",
        "options": [
          "Urine osmolality was far below papillary interstitial osmolality.",
          "Urine flow was greater than in any of the other three groups.",
          "Total solute excretion was close to the value in vehicle rats.",
          "Papillary interstitial osmolality was lower than in vehicle rats."
        ],
        "correctAnswer": 0,
        "explanation": "With compound X the papilla was still at 1400 mOsm/kg, yet the urine was only 150 mOsm/kg, so the tubular fluid did not equilibrate with the interstitium, which is what a loss of water permeability predicts. A high urine flow alone does not separate the two explanations, since compound Y also gave a high flow by removing the gradient (urine 320, papilla 340).",
        "skill": "ADH and the collecting duct"
      },
      {
        "question": "The data in Table 1 are most consistent with compound Y acting at which site?",
        "options": [
          "The glomerulus, where it raises the rate of filtration",
          "The collecting duct, where it blocks the water channels",
          "The collecting duct, where it blocks the Na⁺ channels",
          "The thick ascending limb, where it blocks NaCl transport"
        ],
        "correctAnswer": 3,
        "explanation": "Compound Y collapsed the papillary osmolality from 2100 to 340 mOsm/kg and raised Na⁺ excretion sixfold, and the passage identifies NaCl transport in the thick ascending limb as the process that builds the medullary gradient. Blocking water channels in the collecting duct would give dilute urine with the gradient largely preserved, the pattern seen with compound X, not urine that matches a nearly isotonic papilla.",
        "skill": "loop of Henle and countercurrent multiplication"
      },
      {
        "question": "The experiment is repeated in rats of a strain that cannot synthesize ADH. Which compound would be expected to have the smallest effect on urine flow in these rats, and why?",
        "options": [
          "Compound Y, because the filtered Na⁺ is already fully excreted",
          "Compound Z, because it is not reabsorbed along the nephron",
          "Compound X, because the V2 receptors are already unstimulated",
          "Compound Y, because Na⁺ excretion cannot rise without ADH"
        ],
        "correctAnswer": 2,
        "explanation": "Compound X works only by competing with ADH at the V2 receptor, so with no ADH to displace it has nothing to block. Compounds Y and Z act independently of ADH, on NaCl transport and as an unreabsorbed solute, so they would still increase flow.",
        "skill": "hormonal control of water balance"
      },
      {
        "question": "Compared with the rats given compound Y, the rats given compound X would be expected to show which changes over the collection hour?",
        "options": [
          "A larger rise in plasma osmolality and a smaller loss of body solute",
          "A larger rise in plasma osmolality and a larger loss of body solute",
          "A smaller rise in plasma osmolality and a smaller loss of body solute",
          "A smaller rise in plasma osmolality and a larger loss of body solute"
        ],
        "correctAnswer": 0,
        "explanation": "Rats given X lost 6.0 mL/h of urine at 150 mOsm/kg, half the plasma value of 300, so they lost water in excess of solute and their plasma became more concentrated, while losing only 900 µosmol/h. Rats given Y lost urine at 320 mOsm/kg, nearly isotonic to plasma, which changes plasma osmolality little but removes 1600 µosmol/h of solute.",
        "skill": "body fluid osmolality"
      },
      {
        "question": "Na⁺ excretion rose by half in the rats given compound Z, although Z did not alter Na⁺ transport in isolated tubule segments. The most likely explanation is that compound Z:",
        "options": [
          "lowers the filtered load of Na⁺ by reducing glomerular filtration.",
          "competes with Na⁺ for the transporter in the thick ascending limb.",
          "holds water in the tubule, diluting Na⁺ and slowing its reabsorption.",
          "blocks the V2 receptor, which also controls Na⁺ channel insertion."
        ],
        "correctAnswer": 2,
        "explanation": "Z is filtered but not reabsorbed, so it retains water in the lumen; the larger, faster-moving volume lowers the luminal Na⁺ concentration and reduces net Na⁺ reabsorption, and the papillary gradient is washed down to 560 mOsm/kg. Direct competition for a transporter is ruled out by the isolated-segment experiment, in which Z changed neither Na⁺ transport nor water permeability.",
        "skill": "osmotic diuresis"
      }
    ]
  },
  {
    "id": "comp-bb-06",
    "section": "bio-biochem",
    "discipline": "physiology",
    "title": "Three Snail Toxins at the Neuromuscular Junction",
    "passageText": "At the neuromuscular junction, an action potential in the motor nerve terminal opens voltage-gated Ca²⁺ channels, and the Ca²⁺ that enters triggers the fusion of synaptic vesicles with the terminal membrane. Each vesicle releases one packet, or quantum, of acetylcholine (ACh). ACh opens ligand-gated cation channels in the muscle end plate and is rapidly hydrolyzed by acetylcholinesterase in the synaptic cleft. The depolarization produced by a nerve impulse is the end-plate potential (EPP). Even without stimulation, single vesicles fuse at random and produce miniature end-plate potentials (mEPPs), each of which is the postsynaptic response to one quantum.\n\nResearchers studied three toxins (A, B and C) purified from the venom of a marine snail, using an isolated frog nerve-muscle preparation. A microelectrode placed in a muscle fiber near the end plate recorded the membrane potential. To keep contraction from dislodging the electrode, all recordings in Table 1 were made in the presence of a blocker specific to the voltage-gated Na⁺ channels of muscle; this blocker has no effect on the Na⁺ channels of nerve. Under these conditions the resting potential of the fibers was −90 mV with or without toxin. For each condition, the researchers recorded the EPP evoked by a single nerve stimulus, the mean mEPP, the time for the EPP to decay to half its peak, and the depolarization produced when a fixed small dose of ACh was applied directly to the end plate from a micropipette. Quantal content, the number of vesicles released per nerve impulse, was estimated as EPP amplitude divided by mEPP amplitude. The bath contained 2 mM Ca²⁺.\n\nWhen bath Ca²⁺ was raised from 2 mM to 6 mM, the EPP in the presence of toxin A rose to 30 mV, while the EPP in the presence of toxin B remained at 8 mV. Raising Ca²⁺ did not change mEPP amplitude in any condition.\n\nIn fibers that were not exposed to the Na⁺ channel blocker, an action potential and a twitch occurred whenever the end plate was depolarized from rest to −70 mV or beyond, whether by an EPP or by current injected through a second electrode.",
    "figure": "**Table 1.** End-plate recordings in 2 mM Ca²⁺ (mean values)\n\n| Condition | EPP amplitude (mV) | mEPP amplitude (mV) | EPP half-decay time (ms) | Response to applied ACh (mV) |\n|---|---|---|---|---|\n| No toxin | 40 | 0.50 | 2 | 20 |\n| Toxin A | 8 | 0.50 | 2 | 20 |\n| Toxin B | 8 | 0.10 | 2 | 4 |\n| Toxin C | 60 | 0.75 | 8 | 30 |",
    "questions": [
      {
        "question": "Based on Table 1, the quantal content in the presence of toxin A was closest to:",
        "options": [
          "8 vesicles.",
          "16 vesicles.",
          "40 vesicles.",
          "80 vesicles."
        ],
        "correctAnswer": 1,
        "explanation": "Quantal content is EPP amplitude divided by mEPP amplitude, which for toxin A is 8 mV ÷ 0.50 mV = 16. The value 80 is the quantal content without toxin (40 ÷ 0.50) and also with toxin B (8 ÷ 0.10).",
        "skill": "synaptic transmission"
      },
      {
        "question": "Which mechanism best accounts for the effects of toxin B?",
        "options": [
          "It lowers the amount of ACh packaged in each vesicle.",
          "It blocks Ca²⁺ channels in the motor nerve terminal.",
          "It blocks ACh receptors in the muscle end plate.",
          "It blocks K⁺ channels in the motor nerve terminal."
        ],
        "correctAnswer": 2,
        "explanation": "Toxin B cut the mEPP to one-fifth while quantal content stayed at 80, so each quantum has a smaller postsynaptic effect, and it also cut the response to ACh applied from a pipette from 20 to 4 mV. Less ACh per vesicle would shrink the mEPP too, but it could not reduce the response to a fixed dose of applied ACh.",
        "skill": "neuromuscular junction pharmacology"
      },
      {
        "question": "The effect of raising the bath Ca²⁺ concentration is most consistent with toxin A acting by:",
        "options": [
          "reducing Ca²⁺ entry into the nerve terminal.",
          "reducing the ACh content of each vesicle.",
          "blocking conduction of the nerve impulse.",
          "blocking ACh receptors at the end plate."
        ],
        "correctAnswer": 0,
        "explanation": "Toxin A lowered quantal content from 80 to 16 without changing the mEPP or the response to applied ACh, and tripling external Ca²⁺ restored most of the EPP (to 30 mV), as expected if more Ca²⁺ enters through the channels that remain open. Receptor block fails because the response to applied ACh stayed at 20 mV, and it is toxin B whose effect was not relieved by Ca²⁺.",
        "skill": "presynaptic calcium and vesicle release"
      },
      {
        "question": "The researchers proposed that toxin C inhibits acetylcholinesterase rather than increasing the current through each open receptor channel. Which additional result would best support this proposal?",
        "options": [
          "Toxin C does not alter how often mEPPs occur in an unstimulated muscle fiber.",
          "Toxin C does not alter the quantal content measured in a bath of 6 mM Ca²⁺.",
          "Toxin C does not alter the resting potential that is recorded at the end plate.",
          "Toxin C does not alter the response to an agonist the enzyme cannot hydrolyze."
        ],
        "correctAnswer": 3,
        "explanation": "If toxin C acts only by protecting ACh from hydrolysis, an agonist that the enzyme cannot break down should give the same response with or without the toxin, whereas a larger current per channel would enlarge that response as well. An unchanged mEPP frequency or quantal content is expected under both proposals, because both place the action after release.",
        "skill": "acetylcholinesterase and experimental design"
      },
      {
        "question": "In fibers not exposed to the Na⁺ channel blocker, which condition would abolish the twitch evoked by nerve stimulation while leaving the twitch evoked by injected current intact?",
        "options": [
          "Toxin A with 2 mM Ca²⁺ in the bath",
          "Toxin A with 6 mM Ca²⁺ in the bath",
          "Toxin C with 2 mM Ca²⁺ in the bath",
          "No toxin with 2 mM Ca²⁺ in the bath"
        ],
        "correctAnswer": 0,
        "explanation": "A twitch requires depolarization from −90 mV to −70 mV, that is, an EPP of at least 20 mV. With toxin A in 2 mM Ca²⁺ the EPP is only 8 mV, so nerve stimulation fails, but the muscle membrane itself is unaffected and injected current still triggers a twitch. In 6 mM Ca²⁺ the EPP with toxin A is 30 mV, which exceeds the 20 mV needed.",
        "skill": "action potential threshold in muscle"
      },
      {
        "question": "If the Na⁺ channel blocker used in the recordings had also blocked the Na⁺ channels of the nerve, recordings made without toxin would most likely have shown:",
        "options": [
          "EPPs of normal amplitude but no mEPPs.",
          "mEPPs of normal amplitude but no EPPs.",
          "neither EPPs nor mEPPs at the end plate.",
          "EPPs and mEPPs both reduced by one-half."
        ],
        "correctAnswer": 1,
        "explanation": "Without nerve Na⁺ channels no action potential reaches the terminal, so no EPP is evoked, but the passage states that mEPPs arise from random fusion of single vesicles without stimulation, and the end-plate receptors are untouched. Losing both signals would require a block of vesicle fusion or of the ACh receptors, not of the nerve impulse.",
        "skill": "action potential propagation"
      }
    ]
  },
  {
    "id": "comp-bb-07",
    "section": "bio-biochem",
    "discipline": "genetics",
    "title": "Inheritance of Three Traits in a Laboratory Fly",
    "passageText": "Researchers studied the inheritance of three traits in a laboratory species of fly in which females have two X chromosomes and males have one X and one Y. Body color is dark or pale, wings are long or short, and eyes are red or white. Each trait is controlled by a single gene with two alleles, and all parental stocks were true-breeding.\n\nIn Cross 1, dark, long-winged females were mated with pale, short-winged males. All F1 offspring of both sexes were dark with long wings. F1 flies were then testcrossed to flies from the pale, short-winged stock. In Cross 2, F1 females were mated with pale, short-winged males. In Cross 3, F1 males were mated with pale, short-winged females. Each testcross produced 1000 offspring (Table 1), and in both testcrosses every phenotypic class contained approximately equal numbers of males and females. The percentage of testcross offspring that are recombinant gives the distance between two genes in map units. No difference in survival to adulthood was found among the four phenotypic classes, and repeating each testcross with a second set of F1 parents gave the same proportions.\n\nEye color was examined separately. In Cross 4, white-eyed females were mated with red-eyed males: all of the daughters had red eyes and all of the sons had white eyes. In Cross 5, the reciprocal mating, red-eyed females were mated with white-eyed males, and all offspring of both sexes had red eyes. Body color and wing length gave the same F1 results whichever parent carried the dark and long alleles.\n\nFinally, the researchers sampled a large wild population of the same species. They assumed that mating in this population is random with respect to eye color, that the eye color gene is not under selection, and that allele frequencies are the same in the two sexes. Among 5000 wild males examined, 200 had white eyes; the eye colors of wild females were not recorded. Wild flies with white eyes were crossed to the laboratory white-eyed stock, and all of the offspring had white eyes, which indicated that the same gene was responsible in both.",
    "figure": "**Table 1.** Offspring of the two testcrosses (number of flies)\n\n| Offspring phenotype | Cross 2: F1 female × pale, short male | Cross 3: F1 male × pale, short female |\n|---|---|---|\n| Dark, long | 420 | 500 |\n| Pale, short | 420 | 500 |\n| Dark, short | 80 | 0 |\n| Pale, long | 80 | 0 |\n| Total | 1000 | 1000 |",
    "questions": [
      {
        "question": "Based on Cross 2, the distance between the body color gene and the wing length gene is:",
        "options": [
          "8 map units.",
          "16 map units.",
          "32 map units.",
          "42 map units."
        ],
        "correctAnswer": 1,
        "explanation": "The recombinant classes in Cross 2 are dark, short and pale, long, 80 + 80 = 160 of 1000 offspring, or 16%. The value 8 counts only one of the two recombinant classes.",
        "skill": "genetic linkage and mapping"
      },
      {
        "question": "Which explanation best accounts for the difference between the results of Cross 2 and Cross 3?",
        "options": [
          "Both genes lie on the X chromosome, so F1 males carry one copy of each.",
          "The two genes assort independently in females but are linked in males.",
          "The dark and long alleles are dominant in males but recessive in females.",
          "Crossing over between these genes does not occur in meiosis in males."
        ],
        "correctAnswer": 3,
        "explanation": "F1 males transmitted only the two parental allele combinations, 500 and 500 with no recombinants, while F1 females produced 16% recombinants, so the chromosomes of males passed through meiosis without exchange between these genes. X-linkage would also give two classes in Cross 3, but then every dark, long fly would be a daughter and every pale, short fly a son, and the passage states that each class had equal numbers of both sexes.",
        "skill": "meiosis and recombination"
      },
      {
        "question": "If F1 females and F1 males from Cross 1 are mated with each other, what percentage of the offspring is expected to be pale with short wings?",
        "options": [
          "6%",
          "18%",
          "21%",
          "25%"
        ],
        "correctAnswer": 2,
        "explanation": "A pale, short fly needs a gamete carrying both recessive alleles from each parent. Cross 2 shows that F1 females make such gametes 42% of the time, and Cross 3 shows that F1 males make them 50% of the time, so the expected fraction is 0.42 × 0.50 = 0.21. The value 18% wrongly uses 0.42 for both parents, and 6% assumes independent assortment.",
        "skill": "linkage and probability"
      },
      {
        "question": "F1 daughters from Cross 4 are mated with white-eyed males. What fraction of their offspring is expected to have white eyes?",
        "options": [
          "One-fourth",
          "One-half",
          "Three-fourths",
          "All of them"
        ],
        "correctAnswer": 1,
        "explanation": "Crosses 4 and 5 show that white is recessive and X-linked: white-eyed mothers gave white-eyed sons and red-eyed daughters, so those daughters are heterozygous. A heterozygous female mated with a white-eyed male passes the white allele to half of her sons and half of her daughters, and the daughters receive a second white allele from their father. One-fourth would apply only if the father were red-eyed.",
        "skill": "sex-linked inheritance"
      },
      {
        "question": "Under the researchers' assumptions, what percentage of females in the wild population is expected to have white eyes?",
        "options": [
          "0.16%",
          "2%",
          "4%",
          "20%"
        ],
        "correctAnswer": 0,
        "explanation": "Males have one X, so the fraction of white-eyed males, 200 of 5000 or 4%, equals the frequency of the white allele, q = 0.04. Females need two copies of this recessive allele, so the expected fraction is q² = 0.0016, or 0.16%. The value 4% would be right only if females, like males, expressed a single copy.",
        "skill": "Hardy-Weinberg equilibrium"
      },
      {
        "question": "A female fly received the dark and short alleles from her mother and the pale and long alleles from her father. If she is mated with a pale, short-winged male, what percentage of the offspring is expected to be dark with short wings?",
        "options": [
          "8%",
          "16%",
          "21%",
          "42%"
        ],
        "correctAnswer": 3,
        "explanation": "In this female the dark and short alleles lie on the same chromosome, so dark, short and pale, long are now the parental classes. With 16% recombination, parental types total 84%, or 42% each. The value 8% is the expected frequency of each class in Cross 2, where dark, short was a recombinant class.",
        "skill": "linkage phase"
      }
    ]
  },
  {
    "id": "comp-bb-08",
    "section": "bio-biochem",
    "discipline": "immunology",
    "title": "Antibody Responses to a Capsular Polysaccharide Vaccine",
    "passageText": "Many bacterial pathogens are surrounded by a polysaccharide capsule that hinders phagocytosis unless the capsule is coated with antibody. Researchers tested vaccines against one such bacterium in mice. The immunogens were purified capsular polysaccharide (PS), a carrier protein (CP) unrelated to the bacterium, and a conjugate in which PS was covalently bonded to CP.\n\nGroups of 10 mice were injected on day 0 and again, with the same preparation, on day 28. Groups 1 to 4 were wild-type mice. Group 5 consisted of athymic mice, which are born without a thymus. Group 4 received PS and CP that were mixed in the same amounts present in the conjugate but were not bonded to each other. Every dose of PS, free or conjugated, contained 2 µg of polysaccharide, and no adjuvant was added to any injection.\n\nSerum was collected on day 14 and on day 42. Antibodies of the IgM and IgG classes that bound PS were measured as titers, a titer being the greatest dilution of serum that still gave a signal in the assay. The assay plates were coated with native PS that had never been exposed to the conjugation chemistry. On day 56, every mouse was injected with a dose of live encapsulated bacteria that is lethal to untreated mice, and survival was recorded for the next 10 days. Titers and survival are shown in Table 1.\n\nTwo further observations were made. First, serum from Group 4 mice on day 42 contained a high titer of IgG that bound CP, similar to the anti-CP titer found in Group 3. Second, in a transfer experiment, untreated wild-type mice received either serum or purified T cells taken from Group 3 donors on day 42 and were challenged with the live bacteria one day later. Of the mice that received serum, 9 of 10 survived. Of the mice that received T cells, none survived. When T cells from Group 3 mice were placed in culture with antigen-presenting cells, they divided in response to CP but not in response to PS.\n\nThe researchers also confirmed by culture that each PS preparation was free of live bacteria and that the challenge dose was the same for every group.",
    "figure": "**Table 1.** Serum titers of antibody to PS and survival after challenge\n\n| Group | Mice | Injection | IgM, day 14 | IgG, day 14 | IgM, day 42 | IgG, day 42 | Survivors |\n|---|---|---|---|---|---|---|---|\n| 1 | Wild-type | Saline | <10 | <10 | <10 | <10 | 0 of 10 |\n| 2 | Wild-type | PS | 80 | <10 | 80 | <10 | 4 of 10 |\n| 3 | Wild-type | PS bonded to CP (conjugate) | 80 | 160 | 80 | 2560 | 10 of 10 |\n| 4 | Wild-type | PS mixed with free CP | 80 | <10 | 80 | <10 | 4 of 10 |\n| 5 | Athymic | PS bonded to CP (conjugate) | 80 | <10 | 80 | <10 | 4 of 10 |",
    "questions": [
      {
        "question": "The different outcomes in Group 3 and Group 4 are best explained by which statement?",
        "options": [
          "Free CP is not immunogenic unless it is covalently bonded to PS.",
          "Free CP in the mixture keeps PS from binding to B cell receptors.",
          "B cells that bind PS must take up CP with it to obtain T cell help.",
          "T cells that recognize PS respond to it only in the conjugated form."
        ],
        "correctAnswer": 2,
        "explanation": "Group 4 received the same PS and CP but unlinked and made no anti-PS IgG, so help for PS-specific B cells requires that CP be attached to the PS they capture, letting those B cells present CP peptides to helper T cells. Free CP was clearly immunogenic, because Group 4 made as much anti-CP IgG as Group 3, and it did not block PS binding, because the IgM titer was still 80.",
        "skill": "B cell and T cell cooperation"
      },
      {
        "question": "A researcher suggests that the Group 5 mice made no IgG because their B cells are intrinsically unable to switch antibody class. Which experiment would best test this suggestion?",
        "options": [
          "Give athymic mice T cells from wild-type mice, then inject the conjugate.",
          "Give athymic mice a third injection of the same conjugate on day 56.",
          "Give wild-type mice B cells from athymic mice, then inject PS alone.",
          "Give athymic mice serum from Group 3 mice, then inject the conjugate."
        ],
        "correctAnswer": 0,
        "explanation": "If athymic B cells can switch class once help is available, supplying wild-type T cells should restore an IgG response to the conjugate; if the B cells are defective, it should not. Injecting PS alone is uninformative because Table 1 shows that PS alone yields no IgG even in wild-type mice (Group 2).",
        "skill": "experimental design in immunology"
      },
      {
        "question": "Which comparison isolates the contribution of thymus-derived cells to the response to the conjugate?",
        "options": [
          "Group 1 with Group 3",
          "Group 2 with Group 3",
          "Group 2 with Group 5",
          "Group 3 with Group 5"
        ],
        "correctAnswer": 3,
        "explanation": "Groups 3 and 5 received the identical conjugate and differ only in whether the mice have a thymus, and only Group 3 made IgG (160, then 2560). Groups 2 and 5 differ in both the injection and the mice, so that comparison cannot isolate the thymus.",
        "skill": "controls and variables"
      },
      {
        "question": "The transfer experiment most strongly supports the conclusion that protection in Group 3 depends on:",
        "options": [
          "cytotoxic T cells that kill the bacteria directly.",
          "antibodies that coat the capsule of the bacteria.",
          "helper T cells that activate the macrophages.",
          "memory B cells that persist within the spleen."
        ],
        "correctAnswer": 1,
        "explanation": "Cell-free serum from Group 3 donors protected 9 of 10 recipients, while their T cells protected none, so the protective agent is a soluble serum component, antibody, which the passage says is needed for phagocytosis of the encapsulated bacteria. Memory B cells cannot be the agent transferred, because serum contains no cells.",
        "skill": "humoral immunity"
      },
      {
        "question": "Coating the assay plates with native PS allowed the researchers to exclude the possibility that the IgG measured in Group 3:",
        "options": [
          "was made by B cells that had received no T cell help.",
          "was secreted by memory cells formed after day 0.",
          "was lower in affinity than the IgM in the same mice.",
          "bound only to CP or to structures made by conjugation."
        ],
        "correctAnswer": 3,
        "explanation": "Because the plates carried PS that had never been conjugated, any IgG detected must recognize the native capsule itself, not the carrier protein or a new structure created where PS and CP are joined. The plate coating says nothing about which cells secreted the antibody or about its affinity.",
        "skill": "antibody specificity"
      },
      {
        "question": "Which conclusion about protection is best supported by the survival data in Table 1?",
        "options": [
          "Survival requires IgG, since only Group 3 was fully protected.",
          "Survival requires T cells, since athymic mice did poorly.",
          "IgM against PS alone confers partial protection from challenge.",
          "Immunity to CP confers partial protection from challenge."
        ],
        "correctAnswer": 2,
        "explanation": "Groups 2, 4 and 5 had anti-PS IgM (titer 80) and no detectable IgG, and 4 of 10 survived in each, compared with 0 of 10 in the saline group. That same result shows survival does not strictly require IgG or T cells, and Group 4, which also had anti-CP IgG, did no better than Group 2, so immunity to CP added nothing.",
        "skill": "interpreting survival data"
      }
    ]
  },
  {
    "id": "comp-bb-09",
    "section": "bio-biochem",
    "discipline": "biochemistry",
    "title": "Respiratory Control in Isolated Liver Mitochondria",
    "passageText": "In mitochondria, electrons from NADH enter the electron transport chain at Complex I, and electrons from succinate enter at Complex II. Both routes pass electrons through Complexes III and IV to oxygen, and Complexes I, III and IV pump protons out of the matrix. Protons return through ATP synthase, driving the phosphorylation of ADP. ADP reaches the matrix, and ATP leaves it, through the adenine nucleotide translocase of the inner membrane.\n\nResearchers isolated intact mitochondria from rat liver and measured oxygen consumption with an oxygen electrode in a sealed, stirred chamber containing phosphate buffer. Two substrates were used: malate plus glutamate, which generate NADH in the matrix, and succinate. Rates were recorded with substrate alone and after various additions (Table 1). Oligomycin binds ATP synthase and blocks its proton channel. Compound U is a lipid-soluble weak acid that carries protons across the inner membrane. Compounds X and Y were inhibitors of unknown mechanism. Both substrates were supplied at 5 mM, a concentration that saturated their uptake and oxidation. The buffer initially held about 250 nmol of O₂ per mL, and no rate was recorded after the concentration fell below 50 nmol per mL, which is still far above the level at which oxygen supply limits Complex IV. None of the added compounds caused measurable oxygen consumption when substrate was omitted.\n\nIn a second experiment, a limited amount of ADP, 300 nmol, was added to mitochondria respiring on succinate. Oxygen consumption rose until the ADP had been converted to ATP and then returned to the rate seen with substrate alone. The extra oxygen consumed during this burst was 120 nmol of O₂. The researchers expressed the result as a P/O ratio, the number of ATP molecules formed per oxygen atom reduced.\n\nIn a third experiment, the researchers prepared submitochondrial particles. These are sealed vesicles of inner membrane that have been turned inside out, so that the catalytic portion of ATP synthase faces the surrounding medium and ADP in the medium can reach it directly. When the particles were supplied with NADH, ADP and phosphate, they consumed oxygen and synthesized ATP. Oligomycin abolished this ATP synthesis, but compound Y had no effect on it.",
    "figure": "**Table 1.** Oxygen consumption by intact mitochondria (nmol O₂ per min per mg protein)\n\n| Additions to substrate | Malate + glutamate | Succinate |\n|---|---|---|\n| None | 10 | 15 |\n| ADP | 60 | 90 |\n| ADP + oligomycin | 10 | 15 |\n| ADP + oligomycin + U | 80 | 120 |\n| ADP + X | 2 | 90 |\n| ADP + Y | 10 | 15 |\n| ADP + Y + U | 80 | 120 |",
    "questions": [
      {
        "question": "Based on the data from the second experiment, what P/O ratio did the researchers obtain for succinate?",
        "options": [
          "1.25",
          "1.5",
          "2.5",
          "3.0"
        ],
        "correctAnswer": 0,
        "explanation": "The 120 nmol of O₂ consumed contains 240 nmol of oxygen atoms, and 300 nmol of ADP was phosphorylated, so the ratio is 300 ÷ 240 = 1.25. The value 2.5 comes from dividing by nmol of O₂ instead of oxygen atoms, which the definition in the passage rules out.",
        "skill": "oxidative phosphorylation stoichiometry"
      },
      {
        "question": "The data in Table 1 indicate that compound X most likely inhibits:",
        "options": [
          "Complex I.",
          "Complex II.",
          "Complex III.",
          "Complex IV."
        ],
        "correctAnswer": 0,
        "explanation": "Compound X nearly abolished respiration on malate plus glutamate (60 to 2) but left respiration on succinate unchanged at 90. Only Complex I is used by NADH-derived electrons and bypassed by succinate; an inhibitor of Complex III or IV would have blocked both substrates.",
        "skill": "electron transport chain"
      },
      {
        "question": "The rates measured after compound U was added to oligomycin-treated mitochondria indicate that oligomycin slows oxygen consumption by:",
        "options": [
          "binding to Complex IV and directly blocking the reduction of oxygen.",
          "keeping the added ADP from crossing the inner membrane to the matrix.",
          "letting the proton gradient build until it opposes further pumping.",
          "depleting the matrix of the reduced carriers made from substrate."
        ],
        "correctAnswer": 2,
        "explanation": "Oligomycin blocks proton return through ATP synthase, and respiration fell to the substrate-alone rate; giving protons another route back with compound U raised respiration to 80 and 120 with oligomycin still present. That recovery shows the chain itself was intact and was being held back by the gradient, which a direct block of Complex IV would not allow.",
        "skill": "chemiosmotic coupling"
      },
      {
        "question": "Taken together with Table 1, the results of the third experiment suggest that compound Y inhibits:",
        "options": [
          "the proton channel of ATP synthase.",
          "the adenine nucleotide translocase.",
          "the pumping of protons by Complex III.",
          "the uptake of succinate by the matrix."
        ],
        "correctAnswer": 1,
        "explanation": "In intact mitochondria compound Y mimicked oligomycin (10 and 15, relieved by U), so it blocks ADP-driven proton return, yet in inside-out particles, where ADP reaches ATP synthase without crossing the membrane, Y did not affect ATP synthesis while oligomycin did. Y must therefore block delivery of ADP to the matrix, not the synthase itself. A block of the chain or of substrate uptake is excluded because U restored full respiration with Y present.",
        "skill": "mitochondrial transport"
      },
      {
        "question": "Mitochondria respiring on succinate are given ADP, compound X, oligomycin and compound U together. The rate of oxygen consumption, in the units of Table 1, would most likely be closest to:",
        "options": [
          "2",
          "15",
          "90",
          "120"
        ],
        "correctAnswer": 3,
        "explanation": "Compound X does not affect succinate oxidation (90 with or without it), and Table 1 shows that U overrides the oligomycin block, giving 120 with succinate. The value 15 would apply if U were absent, and 2 applies only to the NADH-linked substrates.",
        "skill": "inhibitors and uncouplers"
      },
      {
        "question": "With either substrate, the rate with compound U exceeded the rate with ADP alone. This difference indicates that, in mitochondria supplied with ADP, oxygen consumption is limited by:",
        "options": [
          "the capacity of the electron transport chain itself.",
          "the rate at which protons return during ATP synthesis.",
          "the supply of electrons from the oxidizable substrate.",
          "the amount of oxygen dissolved in the chamber buffer."
        ],
        "correctAnswer": 1,
        "explanation": "With U, protons bypass the ATP-synthesizing machinery and the chain runs faster (80 versus 60, 120 versus 90) on the same substrate and oxygen supply, so the chain had spare capacity when ADP was present. The limit in the ADP condition must therefore be proton return through ATP synthesis, not the chain, the substrate or the oxygen.",
        "skill": "respiratory control"
      }
    ]
  },
  {
    "id": "comp-bb-10",
    "section": "bio-biochem",
    "discipline": "physiology",
    "title": "Gonadotropin Control in Male Rats",
    "passageText": "In male mammals, gonadotropin-releasing hormone (GnRH) from the hypothalamus stimulates the anterior pituitary to secrete luteinizing hormone (LH) and follicle-stimulating hormone (FSH). LH stimulates Leydig cells to produce testosterone, and FSH acts on Sertoli cells, which support developing sperm. Because Leydig cells lie beside the seminiferous tubules, the testosterone concentration inside the testis is normally about 50 times that in serum, and sperm production requires this high local concentration. In intact animals GnRH is released in brief pulses roughly once an hour, and between pulses its concentration in the blood reaching the pituitary falls nearly to zero.\n\nTwo hypotheses have been proposed for how the testes influence FSH secretion. Under the first, testosterone is the only testicular signal that acts on the hypothalamus and pituitary, and it controls LH and FSH to the same degree. Under the second, the testes also release another product that acts specifically on FSH secretion.\n\nResearchers assigned adult male rats to five groups of eight. Group 1 underwent a sham operation. Groups 2 and 3 were castrated, and Group 3 also received a subcutaneous implant that released testosterone at a constant rate. Group 4 rats were left intact and received a continuous infusion of a synthetic GnRH receptor agonist that is not degraded in plasma. Group 5 rats were left intact and received an implant that released three times as much testosterone as the implant used in Group 3. After 10 weeks, serum hormones were measured in all groups, and sperm in the epididymis were counted in the groups that retained their testes (Table 1).\n\nTwo additional measurements were made. In Group 4, serum LH on day 2 of the infusion was 6.0 ng/mL. In Group 5, the testosterone concentration in testis tissue at 10 weeks was 5% of the Group 1 value. Neither the implants nor the agonist affected body weight or food intake. The Group 3 implant had been chosen in a pilot study because it reproduced the serum testosterone concentration of intact rats, and all blood samples were drawn at the same time of day to avoid daily variation in hormone levels.",
    "figure": "**Table 1.** Serum hormones and sperm counts after 10 weeks (group means)\n\n| Group | Treatment | LH (ng/mL) | FSH (ng/mL) | Serum testosterone (ng/mL) | Sperm count (% of Group 1) |\n|---|---|---|---|---|---|\n| 1 | Sham operation | 1.0 | 5 | 4.0 | 100 |\n| 2 | Castration | 8.0 | 20 | <0.1 | not measured |\n| 3 | Castration + testosterone implant | 1.0 | 12 | 4.0 | not measured |\n| 4 | Continuous GnRH agonist | 0.2 | 1 | 0.4 | 15 |\n| 5 | High-dose testosterone implant | 0.1 | 2 | 12.0 | 20 |",
    "questions": [
      {
        "question": "The comparison of Group 2 with Group 1 indicates that the testes normally:",
        "options": [
          "stimulate the secretion of both LH and FSH.",
          "stimulate LH secretion but restrain FSH secretion.",
          "have no influence on the secretion of LH or FSH.",
          "restrain the secretion of both LH and FSH."
        ],
        "correctAnswer": 3,
        "explanation": "Removing the testes raised LH from 1.0 to 8.0 ng/mL and FSH from 5 to 20 ng/mL, so a product of the testes normally holds both hormones down. Stimulation would have produced a fall, not a rise, after castration.",
        "skill": "negative feedback"
      },
      {
        "question": "Which result most directly supports the second hypothesis?",
        "options": [
          "LH in Group 3 was equal to LH in Group 1.",
          "FSH in Group 3 remained above FSH in Group 1.",
          "FSH in Group 2 was four times FSH in Group 1.",
          "FSH in Group 5 was lower than FSH in Group 1."
        ],
        "correctAnswer": 1,
        "explanation": "In Group 3 the implant restored serum testosterone to 4.0 ng/mL and returned LH fully to 1.0 ng/mL, yet FSH fell only from 20 to 12 and stayed well above the sham value of 5, so something other than testosterone from the testes is needed to restrain FSH fully. The fourfold rise in FSH after castration is predicted by both hypotheses and cannot separate them.",
        "skill": "hypothesis testing in endocrinology"
      },
      {
        "question": "The researchers concluded that the low serum testosterone in Group 4 resulted from reduced pituitary LH output and not from a direct action of the agonist on Leydig cells. Which additional result would best support this conclusion?",
        "options": [
          "Injecting LH into Group 4 rats restores serum testosterone.",
          "The agonist binds its receptor more tightly than GnRH does.",
          "Serum LH in Group 4 exceeded the Group 1 value on day 2.",
          "The agonist is cleared within 2 days after infusion stops."
        ],
        "correctAnswer": 0,
        "explanation": "If Leydig cells in agonist-treated rats make testosterone normally once LH is supplied, the cells are not impaired and the deficit lies in LH secretion (0.2 ng/mL at 10 weeks). The high LH on day 2 shows that the agonist first stimulated the pituitary but says nothing about whether Leydig cells were later damaged.",
        "skill": "hypothalamic-pituitary-gonadal axis"
      },
      {
        "question": "Which statement best explains why sperm counts fell in Group 5 even though serum testosterone was three times normal?",
        "options": [
          "High serum testosterone directly destroys the Sertoli cells.",
          "Implanted testosterone cannot bind receptors in the testis.",
          "Suppressed LH ended the Leydig cell output the testis needs.",
          "Suppressed FSH kept Leydig cells from making testosterone."
        ],
        "correctAnswer": 2,
        "explanation": "The implant drove LH down to 0.1 ng/mL, and without LH the Leydig cells stopped supplying the local testosterone that normally reaches 50 times the serum level; testis testosterone fell to 5% of normal, too low for sperm production even with serum at 12.0 ng/mL. FSH does not act on Leydig cells; the passage states that it acts on Sertoli cells.",
        "skill": "spermatogenesis and testosterone"
      },
      {
        "question": "If castrated rats were given the continuous agonist infusion for 10 weeks, their serum LH at 10 weeks would most likely be:",
        "options": [
          "higher than in Group 2, because the agonist adds to the animal's own GnRH.",
          "the same as in Group 2, because no testosterone is present for feedback.",
          "lower than in Group 2, because the pituitary stops responding to GnRH.",
          "lower than in Group 2, because the agonist acts on the testosterone receptor."
        ],
        "correctAnswer": 2,
        "explanation": "In Group 4, LH was high on day 2 (6.0 ng/mL) but fell to 0.2 ng/mL by week 4 even though serum testosterone, and therefore feedback, was very low, so constant stimulation in place of hourly pulses makes the pituitary unresponsive whatever the feedback. The absence of testosterone therefore would not keep LH at the castrate level of 8.0 ng/mL.",
        "skill": "receptor desensitization"
      }
    ]
  },
  {
    "id": "comp-ps-01",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Restudy and Retrieval Practice",
    "passageText": "Researchers compared two ways of reviewing newly learned material. In Phase 1, 240 undergraduates studied 40 pairs, each made up of a common noun (the cue) and a pronounceable nonword (the target), for 5 seconds per pair. All sessions were run individually at a computer, and participants were told not to rehearse the pairs outside the laboratory. In Phase 2, participants were randomly assigned to one of two review conditions. The Restudy group viewed each intact pair three more times. The Retrieval group saw each cue alone three times and tried to type its target. No feedback was given, so these participants never saw a target again after Phase 1. Retrieval participants typed the correct target on 70% of attempts and produced the target at least once for 75% of the pairs.\n\nAt the end of Phase 2, every participant predicted the percentage of targets that he or she would be able to recall one week later. The mean prediction was 70% in the Restudy group and 50% in the Retrieval group.\n\nThe final test presented each cue and asked for its original target, again without feedback. Each participant took the final test only once, either 5 minutes or 7 days after the end of Phase 2. Immediately before the final test, half of the participants in each cell spent 3 minutes studying a second list in which the 40 original cues were paired with new nonword targets. The other half spent the same 3 minutes solving arithmetic problems.\n\nTable 1 shows the mean percentage of original targets recalled on the final test. When Restudy participants who had studied the second list made errors, the most common error was typing the target that had been paired with that cue in the second list, and blank responses were rare.\n\nThe researchers also examined the Retrieval group pair by pair. In the cell tested after 7 days with arithmetic, recall was 80% for pairs that the participant had produced at least once in Phase 2 and 0% for pairs that the participant had never produced. No participant withdrew before the final test.\n\nIn a follow-up, 60 more students from the same pool reviewed as the Retrieval group had, except that after the third cue-only trial for a pair, its correct target was shown once. Tested once after 7 days with arithmetic, they recalled 75% of the original targets: 80% of the pairs produced at least once in Phase 2 (75% of pairs) and 60% of the pairs never produced.",
    "figure": "**Table 1.** Mean percentage of original targets recalled on the final test\n\n| Review condition | 5 minutes, arithmetic | 5 minutes, second list | 7 days, arithmetic | 7 days, second list |\n|---|---|---|---|---|\n| Restudy | 80 | 60 | 40 | 20 |\n| Retrieval | 70 | 65 | 60 | 55 |",
    "questions": [
      {
        "question": "Of the original targets that Retrieval participants failed to recall after 7 days with arithmetic, what fraction belonged to pairs that had never been produced in Phase 2?",
        "options": [
          "Five-eighths",
          "Three-eighths",
          "One-quarter",
          "Three-quarters"
        ],
        "correctAnswer": 0,
        "explanation": "Never-produced pairs were 25% of all pairs and none was recalled, so they account for 25 points of failure. Produced pairs were 75% of all pairs and 20% of them were lost, which is 15 points. Failures total 40 points (recall was 60%), and 25 of 40 is five-eighths. One-quarter is the share of pairs never produced, not their share of the failures.",
        "skill": "data interpretation: conditional proportions"
      },
      {
        "question": "In the follow-up, pairs never produced in Phase 2 were recalled at 60%, above the 40% that the Restudy group recalled across all pairs in the matching cell. As evidence that a failed attempt followed by the target is better than rereading, this comparison is:",
        "options": [
          "biased in favor of the claim, because never-produced pairs were seen more often than Restudy pairs.",
          "biased in favor of the claim, because never-produced pairs were the easier pairs for each learner.",
          "uninformative about the claim, because Restudy participants were also tested only once at 7 days.",
          "biased against the claim, because never-produced pairs were the harder pairs for each learner."
        ],
        "correctAnswer": 3,
        "explanation": "Never-produced pairs are the quarter of pairs that each participant failed on all three cue-only trials, so they are that learner's hardest pairs, while the Restudy figure covers easy and hard pairs alike. Difficulty alone should have pushed their recall below 40%, so finding 60% makes the claim stronger. They were also seen less often (once in Phase 1 and once as feedback, against four viewings for Restudy pairs), so the exposure option has the facts reversed.",
        "skill": "research design: direction of a selection bias"
      },
      {
        "question": "Which statement about the forecasts made at the end of Phase 2 is supported by the passage?",
        "options": [
          "Each group's forecast fell within 10 points of its own 7-day recall in the arithmetic condition.",
          "The group with the higher forecast showed the lower 7-day recall in both task conditions.",
          "Both groups forecast higher recall than they went on to show at 7 days with arithmetic.",
          "The Retrieval group's forecast matched the rate at which it typed correct targets in Phase 2."
        ],
        "correctAnswer": 1,
        "explanation": "Restudy participants forecast 70% and Retrieval participants 50%, yet at 7 days Restudy recall was lower with arithmetic (40% versus 60%) and with the second list (20% versus 55%). The claim that both groups overestimated fails because the Retrieval group forecast 50% and recalled 60% with arithmetic.",
        "skill": "cognition: metacognition and judgments of learning"
      },
      {
        "question": "A student argues that retrieval practice doubles long-term retention, citing the 80% recall of produced pairs in the Retrieval group against the 40% recall of the Restudy group at 7 days with arithmetic. The main flaw in this comparison is that:",
        "options": [
          "the Restudy group saw each target four times, while the Retrieval group saw each target only once.",
          "each participant was tested at only one delay, so no participant contributed to both of the figures.",
          "the produced pairs were singled out by recall success, while the 40% figure covers every studied pair.",
          "the Retrieval group received no feedback, so its participants could not tell which pairs were correct."
        ],
        "correctAnswer": 2,
        "explanation": "Pairs produced in Phase 2 are the 75% that each participant already found easiest to recall, so comparing them with all 40 Restudy pairs mixes the effect of retrieval with the selection of easy pairs. The fair comparison is all pairs against all pairs (60% versus 40%). The unequal number of exposures is true but works against the Retrieval group, so it cannot explain away its advantage.",
        "skill": "research design: selection effects within conditions"
      },
      {
        "question": "Suppose every participant had taken the final test at 5 minutes and then again at 7 days, with arithmetic before each test. Based on the passage, how would the 7-day results most likely differ from those in Table 1?",
        "options": [
          "Retrieval recall would fall, because typing the same targets twice creates interference between tests.",
          "Restudy recall would fall, because a test without feedback weakens pairs that were only reread.",
          "Neither group would change, because a final test without feedback provides no new exposure to targets.",
          "Restudy recall would rise, because the 5-minute test would act as a largely successful retrieval attempt."
        ],
        "correctAnswer": 3,
        "explanation": "The Retrieval condition shows that attempting recall without feedback preserves memory over a week (60% versus 40%). A 5-minute test would give Restudy participants such an attempt, and they would succeed on about 80% of pairs, so their 7-day recall should rise above 40%. The claim that nothing changes fails because the Retrieval group benefited without ever seeing the targets again.",
        "skill": "research design: testing effects and carryover"
      },
      {
        "question": "The second list lowered recall by 20 points in the Restudy group but by only 5 points in the Retrieval group. A critic suggests that Retrieval participants simply paid less attention to the second list. Which additional result would best answer this critic?",
        "options": [
          "The two groups recalled the second-list targets equally well when tested on that list.",
          "The two groups solved a similar number of arithmetic problems in the 3-minute period.",
          "The two groups recalled the original targets equally well at the very end of Phase 1.",
          "The two groups made blank responses on the final test at a similar and very low rate."
        ],
        "correctAnswer": 0,
        "explanation": "The critic claims the Retrieval group learned less of the second list, so the direct check is a test of second-list learning. Equal learning of the second list would mean that the smaller loss (5 points versus 20) reflects resistance to interference. Equal recall at the end of Phase 1 shows only that the groups started alike, which random assignment already makes likely.",
        "skill": "research design: ruling out alternative explanations"
      }
    ]
  },
  {
    "id": "comp-ps-02",
    "section": "psych-soc",
    "discipline": "social psychology",
    "title": "Agreement With an Incorrect Majority",
    "passageText": "Researchers examined why people adopt a group's incorrect judgment. Each participant was seated with five other people, who were introduced as fellow volunteers but were actually confederates. Participants were told that the volunteers came from different campuses and would not meet again. The group viewed a series of dot images for 2 seconds each. After each image, the group members indicated how many dots it contained by choosing among three answer options, and the participant always answered last. On 12 critical trials, the confederates chose an option that had been designated in advance as the wrong answer.\n\nTwo variables were manipulated between participants, who were assigned to conditions at random. None reported suspecting during the session that the other group members were working with the researchers. First, the images were either clear (10 to 15 large dots that could be counted easily) or ambiguous (about 200 small dots, with answer options that differed by 10%). Second, the response format varied. In the public unanimous condition, all five confederates gave the designated wrong answer aloud, and the participant then answered aloud. In the private unanimous condition, the confederates answered aloud, but the participant wrote each answer on a slip that was sealed in an envelope and that, the participant was told, no group member would ever see. In the public dissenter condition, four confederates gave the designated wrong answer and one confederate chose the third option, which was also incorrect. In the alone condition, participants judged the same images with no one else present.\n\nTable 1 shows the percentage of critical trials on which participants chose the designated wrong answer.\n\nThe researchers considered two accounts of the dissenter's effect. On the first, a dissenter spares the participant from being the only person to disagree openly. On the second, a divided group seems a less trustworthy guide to the correct answer.\n\nOn critical trials with ambiguous images, the designated wrong answer was always the highest of the three options. One week later, the participants who had judged ambiguous images returned and judged a new set of ambiguous images alone, with no mention of the earlier session. All participants returned. Participants from the two unanimous conditions chose the highest option on 45% of these trials, compared with 12% for participants from the alone condition.\n\nOn ambiguous critical trials, the researchers also recorded how often participants chose the third option, the one that the dissenter chose in the public dissenter condition. Participants chose it on 5% of these trials in the public unanimous condition, 25% in the public dissenter condition and 10% in the alone condition.",
    "figure": "**Table 1.** Percentage of critical trials on which participants chose the designated wrong answer\n\n| Condition | Clear images | Ambiguous images |\n|---|---|---|\n| Public, unanimous | 30 | 60 |\n| Private, unanimous | 5 | 50 |\n| Public, dissenter | 10 | 40 |\n| Alone | 2 | 10 |",
    "questions": [
      {
        "question": "Which conclusion about the unanimous group's effect on judgments of ambiguous images is best supported by Table 1?",
        "options": [
          "It was mainly informational, because 40 of the 50 points above the alone level remained in private.",
          "It was mainly normative, because private responding lowered agreement by 10 percentage points.",
          "It was mainly normative, because agreement was highest when the answers were given aloud (60%).",
          "It was mainly informational, because participants alone chose the designated answer on 10% of trials."
        ],
        "correctAnswer": 0,
        "explanation": "For ambiguous images the group raised agreement from 10% (alone) to 60% in public, a 50-point effect, and 40 of those points (50% minus 10%) survived when no group member could see the answer. Influence that persists without an audience is informational. The 10-point drop in private is the normative part, and it is the smaller share.",
        "skill": "social psychology: normative versus informational influence"
      },
      {
        "question": "Which added condition, run with ambiguous images, would best separate the two accounts of the dissenter's effect?",
        "options": [
          "Public responding, with four confederates agreeing and one choosing the correct option",
          "Private responding, with four confederates agreeing and one choosing the third option",
          "Public responding, with three confederates who all choose the designated wrong option",
          "Private responding, with no confederates present while the participant judges images"
        ],
        "correctAnswer": 1,
        "explanation": "When the participant answers in private, no one can see a disagreement, so the first account predicts that a dissenter adds nothing and agreement stays near 50%. The second account predicts a drop below 50%, because a divided group is a weaker source of information even in private. A dissenter who gives the correct answer would add new information about the count and would lower agreement under either account.",
        "skill": "research design: separating competing explanations"
      },
      {
        "question": "Taken together, the private unanimous results and the one-week follow-up indicate that most agreement in the public unanimous condition is best classified as:",
        "options": [
          "internalization for clear images and compliance for ambiguous images.",
          "identification for clear images and compliance for ambiguous images.",
          "compliance for clear images and identification for ambiguous images.",
          "compliance for clear images and internalization for ambiguous images."
        ],
        "correctAnswer": 3,
        "explanation": "For clear images, agreement fell from 30% to 5% once answers were private, so most public agreement was outward only, which is compliance. For ambiguous images, agreement stayed at 50% in private and the bias toward the highest option was still present a week later with no group and no reminder (45% versus 12%), which is internalization. Identification fails because participants were told they would never meet these strangers again, so there was no valued relationship to maintain.",
        "skill": "social psychology: compliance, identification and internalization"
      },
      {
        "question": "Relative to the public unanimous condition, and taking the alone condition as the level expected with no group, the dissenter removed:",
        "options": [
          "20 points for each image type, a larger share of the group's effect for ambiguous images.",
          "20 points for each image type, an equal share of the group's effect for both types.",
          "20 points for each image type, a larger share of the group's effect for clear images.",
          "more points for clear images, and a larger share of the group's effect for clear images."
        ],
        "correctAnswer": 2,
        "explanation": "Agreement fell from 30% to 10% for clear images and from 60% to 40% for ambiguous images, 20 points each. The group's effect above the alone level was 28 points for clear images (30 minus 2) and 50 points for ambiguous images (60 minus 10), so the dissenter removed about five-sevenths of the effect for clear images and two-fifths for ambiguous images. Equal point drops are not equal shares when the starting effects differ.",
        "skill": "data interpretation: absolute versus relative change"
      },
      {
        "question": "Suppose the designated wrong answer on ambiguous critical trials had been spread evenly across the three options instead of always being the highest. Which question could the researchers no longer answer with their data?",
        "options": [
          "Whether the group's judgment carried over to new images that participants later judged alone",
          "Whether responding in private reduced agreement less for ambiguous images than for clear images",
          "Whether a unanimous group raised agreement above the level seen in participants who judged alone",
          "Whether a single dissenter reduced agreement while the participant still responded aloud"
        ],
        "correctAnswer": 0,
        "explanation": "The follow-up used new images and no group, so the only trace of the earlier group was a lasting tendency to choose the highest option (45% versus 12%). That tendency exists only because the group had pushed consistently in one direction. The other three comparisons use the Table 1 percentages, which can be computed whichever option is designated on each trial.",
        "skill": "research design: purpose of a design feature"
      },
      {
        "question": "A researcher predicts that making images ambiguous increases a group's influence only by increasing the pressure a person feels when answering in front of others. Which pair of Table 1 values most directly contradicts this prediction?",
        "options": [
          "Public dissenter: 10% for clear images and 40% for ambiguous images",
          "Private unanimous: 5% for clear images and 50% for ambiguous images",
          "Public unanimous: 30% for clear images and 60% for ambiguous images",
          "Ambiguous images: 60% for public unanimous and 40% for public dissenter"
        ],
        "correctAnswer": 1,
        "explanation": "In the private unanimous condition no group member could see the answer, yet ambiguity raised agreement by 45 points (5% to 50%), so ambiguity increased the group's influence without any public pressure. The public unanimous values (30% and 60%) fit the prediction, since those answers were given aloud.",
        "skill": "social psychology: conformity and task ambiguity"
      }
    ]
  },
  {
    "id": "comp-ps-03",
    "section": "psych-soc",
    "discipline": "sociology",
    "title": "Income Position and Chronic Illness",
    "passageText": "Sociologists followed 6,000 adults aged 35 to 50 in one metropolitan area for 10 years. At baseline, participants were sorted into three equal groups (tertiles) by household income, and a clinical examination recorded whether each participant had a chronic cardiometabolic condition, defined as hypertension or type 2 diabetes. Participants who were free of both conditions at baseline were examined again 10 years later. The three tertiles were similar in age and in the proportion of participants who were women.\n\nTwo hypotheses about the link between class position and health were considered. The social causation hypothesis holds that the circumstances attached to lower positions, such as chronic financial strain, hazardous work and under-resourced neighborhoods, produce illness. The social selection hypothesis holds that illness comes first: people who become ill lose earnings and drift downward, so that the ill accumulate in lower positions.\n\nTable 1 reports baseline prevalence and 10-year incidence, which is the percentage of participants free of both conditions at baseline who had developed one by year 10. Because unequal access to medical care is a commonly proposed explanation for class differences in health, the last column restricts the incidence calculation to initially healthy participants who reported at baseline that they had a regular source of primary care. The same clinical examination protocol was used at baseline and at year 10 for every participant, regardless of income or insurance status.\n\nTo examine selection directly, the researchers used household income, which was recorded again for every participant at year 10, to track mobility among the 2,000 participants who began in the middle tertile. By year 10, 15% of those who had a chronic condition at baseline had fallen into the low tertile, compared with 12% of those who did not have a condition at baseline.\n\nFinally, the researchers looked within the low tertile. Among initially healthy low-tertile participants, 10-year incidence was 18% for those who at baseline belonged to at least one local organization (such as a congregation, union or neighborhood association) and reported having neighbors they could ask for help, and 28% for those who reported neither. Membership was recorded only at baseline, and participants had not been assigned to their neighborhoods or their memberships.",
    "figure": "**Table 1.** Chronic cardiometabolic conditions by baseline income tertile\n\n| Income tertile | Baseline prevalence (%) | 10-year incidence, all initially healthy (%) | 10-year incidence, initially healthy with a regular source of care (%) |\n|---|---|---|---|\n| Low | 30 | 24 | 22 |\n| Middle | 20 | 16 | 15 |\n| High | 10 | 8 | 8 |",
    "questions": [
      {
        "question": "Baseline prevalence was 30% in the low tertile and 10% in the high tertile, and participants with a condition at baseline were left out of the incidence columns. If people differ in how susceptible they are to these conditions, the incidence comparison between the low and high tertiles most likely:",
        "options": [
          "overstates the effect of low position, because the low tertile supplied fewer initially healthy adults.",
          "overstates the effect of low position, because its already ill adults were later counted as new cases.",
          "is unaffected by the exclusions, because the same examination protocol was used in every tertile.",
          "understates the effect of low position, because more of its most susceptible adults were already excluded."
        ],
        "correctAnswer": 3,
        "explanation": "The people removed at baseline are those who had already become ill, who are on average the most susceptible, and three times as large a share was removed from the low tertile (30% versus 10%). The low tertile's remaining at-risk group is therefore more resistant on average than the high tertile's, which works against finding a gap, so the true effect of position is probably larger than 24% versus 8% suggests. The smaller number of healthy adults does not bias a percentage.",
        "skill": "research design: selection into the at-risk group"
      },
      {
        "question": "Membership was recorded only at baseline. Suppose that during the 10 years some members left their organizations and some nonmembers joined, for reasons unrelated to health. If belonging truly protects health, the reported gap of 18% versus 28% is most likely:",
        "options": [
          "smaller than the true effect, because each group came to include people of the other kind.",
          "equal to the true effect, because incidence was measured by examination and not by self-report.",
          "the reverse of the true effect, because the members at year 10 differ from those at baseline.",
          "larger than the true effect, because people who joined late are counted as lifelong members."
        ],
        "correctAnswer": 0,
        "explanation": "If changes in membership were unrelated to health, the baseline 'member' group came to contain some unprotected people and the 'nonmember' group some protected people. Mixing the groups pulls their incidence rates toward each other, so the observed 10-point gap understates the gap between people who truly belonged throughout and people who never did. Late joiners are counted as nonmembers, not as members, so the first option has the labels wrong.",
        "skill": "research design: misclassification of exposure"
      },
      {
        "question": "Of the participants who moved from the middle tertile to the low tertile by year 10, approximately what percentage had a chronic condition at baseline?",
        "options": [
          "About 15%",
          "About 24%",
          "About 44%",
          "About 56%"
        ],
        "correctAnswer": 1,
        "explanation": "The middle tertile held 2,000 people, of whom 20% (400) had a condition at baseline and 1,600 did not. Those who fell numbered 15% of 400, or 60, and 12% of 1,600, or 192, so 60 of 252 who fell (about 24%) had been ill. The 56% figure comes from comparing 15 with 12 directly and ignores that the healthy group was four times as large.",
        "skill": "data interpretation: base rates and social mobility"
      },
      {
        "question": "The researchers interpret the lower incidence among organization members as a protective effect of social capital. A critic counters that people in better health are simply more likely to join organizations. Which additional result would most favor the researchers over the critic?",
        "options": [
          "The same gap in incidence appears between members and nonmembers in the high income tertile.",
          "Members who developed a condition were more likely to have left their organizations by year 10.",
          "The gap persists among members and nonmembers matched on baseline blood pressure and glucose.",
          "Members named more neighbors whom they could ask for help than nonmembers were able to name."
        ],
        "correctAnswer": 2,
        "explanation": "The critic's account requires members to have been healthier at the start in ways short of a diagnosis. If the gap (18% versus 28%) remains among people with the same baseline blood pressure and glucose, that head start cannot explain it. Finding the same gap in the high tertile does not help, because healthier people could be the ones who join there too.",
        "skill": "research design: selection and confounding"
      },
      {
        "question": "In a further analysis, initially healthy middle-tertile participants who had fallen into the low tertile by year 10 showed higher 10-year incidence than those who remained in the middle tertile. This result cannot by itself favor social causation over social selection because:",
        "options": [
          "the same examination protocol was used for every participant at both baseline and year 10.",
          "income and health were recorded only at baseline and year 10, so which change came first is unknown.",
          "the income tertiles were defined at baseline among adults who lived in one metropolitan area.",
          "the middle tertile had a lower baseline prevalence of chronic conditions than the low tertile."
        ],
        "correctAnswer": 1,
        "explanation": "With only two measurement points, a participant who both fell in income and became ill could have lost income first (causation) or become ill first and then lost earnings (selection). The uniform examination protocol is a strength of the study, since it rules out differences in detection, and it says nothing about the order of events.",
        "skill": "research design: temporal order and reverse causation"
      },
      {
        "question": "Which finding is most difficult to explain by the social selection hypothesis alone?",
        "options": [
          "Baseline prevalence was three times as high in the low tertile as in the high tertile.",
          "Participants with a baseline condition left the middle tertile for the low tertile more often.",
          "Baseline prevalence in the middle tertile lay midway between those of the other tertiles.",
          "Incidence among those healthy at baseline was three times as high in the low tertile."
        ],
        "correctAnswer": 3,
        "explanation": "Selection says illness comes first and low position follows. Participants in the incidence columns were healthy when their income tertile was recorded, yet new illness was three times as common in the low tertile as in the high tertile (24% versus 8%), so position preceded illness. Baseline prevalence is a snapshot in which the ill could already have drifted downward, so selection can explain it.",
        "skill": "sociology: social selection versus social causation"
      }
    ]
  },
  {
    "id": "comp-ps-04",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Instructions About Arousal Before a Stressful Speech",
    "passageText": "Researchers tested whether instructions about how to think about bodily arousal change the response to an acute social stressor. Ninety undergraduates were randomly assigned to three groups of 30. All participants were told that they would have 3 minutes to prepare and would then deliver a 5-minute speech about their personal weaknesses to two evaluators, who had been trained to remain expressionless. The evaluators did not know which instruction a participant had received.\n\nBefore preparing, the reappraisal group read a passage stating that a pounding heart and fast breathing are signs that the body is delivering oxygen for peak performance, and these participants were asked to interpret any arousal they noticed in that way. The suppression group was asked to keep the face and voice from showing any feeling during the speech. The control group read a neutral passage of equal length.\n\nThree measures were taken. Heart rate was recorded continuously, and the increase from resting baseline to the first minute of the speech was calculated. Immediately after the speech, participants rated the anxiety they had felt while speaking on a scale from 1 to 10, entering the rating at a computer with the evaluators out of the room. Saliva was collected before the instructions and again 20 minutes after the speech began, when salivary cortisol is near its peak, and the increase in cortisol concentration was calculated. Because cortisol declines through the day, every session was run between 2 p.m. and 5 p.m. Baseline heart rate and baseline cortisol did not differ among the three groups.\n\nTable 1 shows the group means.\n\nAfter the final saliva sample, participants indicated whether they agreed with the statement that a racing heart had helped them during the speech. Twenty of the 30 reappraisal participants agreed, compared with 6 of the 30 control participants and 6 of the 30 suppression participants. Among the 20 reappraisal participants who agreed, the mean cortisol increase was 2 nmol/L.\n\nThe researchers proposed that the reappraisal instruction worked by changing the meaning that participants gave to their arousal. A second account holds that any reassuring message read before a stressor would have the same effect, whether or not it mentions the body.\n\nA median split on a trait anxiety questionnaire completed one week before the session placed 15 high scorers and 15 low scorers in each group. In the control group, the mean cortisol increase was 10 nmol/L for high scorers and 6 nmol/L for low scorers. In the reappraisal group, it was 4 nmol/L for high scorers and 4 nmol/L for low scorers.",
    "figure": "**Table 1.** Mean responses to the speech task by group\n\n| Group | Heart rate increase (beats/min) | Anxiety rating (1 to 10) | Cortisol increase (nmol/L) |\n|---|---|---|---|\n| Control | 20 | 7 | 8 |\n| Reappraisal | 20 | 4 | 4 |\n| Suppression | 26 | 7 | 8 |",
    "questions": [
      {
        "question": "Suppose only 15 of the 30 reappraisal participants had agreed with the statement, and the mean cortisol increase of those who agreed and of those who did not agree each stayed as it was. The reappraisal group's mean cortisol increase would have been:",
        "options": [
          "3 nmol/L",
          "4 nmol/L",
          "5 nmol/L",
          "6 nmol/L"
        ],
        "correctAnswer": 2,
        "explanation": "The group total is 30 times 4, or 120, and the 20 who agreed contribute 20 times 2, or 40, so the 10 who did not agree averaged 80 divided by 10, or 8 nmol/L. With 15 in each subset the mean would be the average of 2 and 8, which is 5 nmol/L. The value 3 comes from averaging 2 with the group mean of 4 instead of with the mean of those who did not agree.",
        "skill": "data interpretation: subgroup means and reweighting"
      },
      {
        "question": "No group in the study read a reassuring passage that left out the body. Even so, which result is harder for the second account to accommodate than for the researchers' account?",
        "options": [
          "Within the reappraisal group, the cortisol reduction was concentrated among those who agreed.",
          "Across the reappraisal group as a whole, the mean anxiety rating was 3 points below the control group's rating.",
          "Across the reappraisal group as a whole, the mean heart rate increase equaled the control group's increase.",
          "Within the control group, 6 participants agreed with the statement without having read about arousal."
        ],
        "correctAnswer": 0,
        "explanation": "All 30 reappraisal participants read the same reassuring message, so an account based on reassurance alone gives no reason for the benefit to follow whether a participant came to see a racing heart as helpful. The researchers' account, in which the changed meaning of arousal does the work, expects exactly that. The lower group anxiety rating and the equal heart rate rise are predicted equally well by both accounts.",
        "skill": "research design: evaluating competing explanations"
      },
      {
        "question": "Suppose that, within the reappraisal group, all participants who agreed with the statement showed the same cortisol increase as one another, and all who did not agree showed the same cortisol increase as one another. How many of the 15 high scorers in the reappraisal group agreed with the statement?",
        "options": [
          "5",
          "8",
          "10",
          "12"
        ],
        "correctAnswer": 2,
        "explanation": "The 20 who agreed averaged 2 nmol/L, so the other 10 account for 120 minus 40, or 80, which is 8 nmol/L each. The 15 high scorers averaged 4 nmol/L, a total of 60, so with $a$ of them agreeing, $2a + 8(15 - a) = 60$ and $a = 10$. The value 5 is only the smallest number that the counts alone would allow, and it would give the high scorers a mean of 6 nmol/L, not 4.",
        "skill": "data interpretation: combining two subgroup breakdowns"
      },
      {
        "question": "Compared with the control group, the suppression group's results indicate that hiding the outward signs of emotion:",
        "options": [
          "changed neither felt anxiety nor either of the two physiological measures.",
          "raised both sympathetic activation and the hormonal stress response.",
          "lowered felt anxiety at the cost of a larger sympathetic response.",
          "raised sympathetic activation but not the hormonal stress response."
        ],
        "correctAnswer": 3,
        "explanation": "The suppression group had a larger heart rate increase than controls (26 versus 20 beats/min), which reflects greater sympathetic activation, while its cortisol increase (8 nmol/L) and anxiety rating (7) matched the control values. The option claiming that both systems responded more fails on the identical cortisol figures.",
        "skill": "emotion: emotion regulation and physiological arousal"
      },
      {
        "question": "The mean cortisol increase among the 10 reappraisal participants who did not agree with the statement was:",
        "options": [
          "4 nmol/L",
          "6 nmol/L",
          "8 nmol/L",
          "10 nmol/L"
        ],
        "correctAnswer": 2,
        "explanation": "The group mean of 4 nmol/L across 30 participants gives a total of 120. The 20 who agreed contribute 20 times 2, or 40, leaving 80 for the other 10, a mean of 8 nmol/L. That equals the control mean, so the instruction lowered cortisol only among participants who took up the new interpretation.",
        "skill": "data interpretation: subgroup means"
      },
      {
        "question": "Within the reappraisal group, participants who agreed with the statement showed a smaller cortisol rise than those who did not. Why can this comparison not show, by itself, that adopting the new interpretation reduced the cortisol response?",
        "options": [
          "Those who agreed were a majority of the group, so their mean dominates the overall group mean.",
          "Agreement was not assigned, so those who reacted less may have been the ones who later agreed.",
          "Agreement was rare in the control group, so the instruction did change how arousal was viewed.",
          "Evaluators were unaware of the instruction, so they could not treat the two subsets differently."
        ],
        "correctAnswer": 1,
        "explanation": "Random assignment applied to the three instruction groups, not to who agreed, and agreement was recorded after the speech. Participants who happened to respond mildly could have concluded afterward that their arousal had helped, which would reverse the causal direction. The blinding of evaluators is a strength of the study and does nothing to create this problem.",
        "skill": "research design: self-selection and reverse causation"
      }
    ]
  },
  {
    "id": "comp-ps-05",
    "section": "psych-soc",
    "discipline": "research methods",
    "title": "Two Studies of Social Media Use and Loneliness",
    "passageText": "Two research teams studied whether social media use affects loneliness in college students.\n\nTeam A surveyed 2,000 students at four universities. The survey was completed online, and responses were anonymous. Daily social media use was defined as each student's own estimate of hours per day over the past month, and loneliness was measured with a 20-item questionnaire on which scores range from 20 to 80 and higher scores indicate greater loneliness. Reported use and loneliness were positively correlated (r = 0.30), and the correlation was similar at all four universities. Team A concluded that social media use makes students lonelier. In a subsample of 200 students who agreed to share the screen-time logs kept by their phones, students with high loneliness scores reported about 1 hour per day more than their logs showed, while students with low loneliness scores reported amounts close to their logs.\n\nTeam B recruited 200 students who each used social media for at least 2 hours per day. One hundred were randomly assigned to limit their use to 30 minutes per day for 3 weeks, and 100 were assigned to continue as usual. Use was defined by phone screen-time logs, and loneliness was measured with the same 20-item questionnaire at the start and at the end of the 3 weeks. Participants knew which group they were in, and the two groups were similar in age and in year of study. Some participants withdrew before the end, and only those who finished were included in the analysis of change. Table 1 summarizes the two groups. Because the change in loneliness among those who finished did not differ between the groups, Team B concluded that social media use has no effect on loneliness.\n\nA reviewer who compared the two reports noted that the teams had defined use in different ways and that neither team had recorded what students actually did on the platforms. The reviewer proposed two explanations of Team A's correlation that would be consistent with Team B's result: lonely students may turn to social media more often, or some other characteristic of students may raise both their use and their loneliness.",
    "figure": "**Table 1.** Team B: participants, loneliness scores and logged use by group\n\n| Measure | Limit group | Continue group |\n|---|---|---|\n| Students assigned | 100 | 100 |\n| Students who finished | 70 | 95 |\n| Mean starting loneliness, all assigned | 44 | 44 |\n| Mean starting loneliness, those who finished | 41 | 44 |\n| Mean final loneliness, those who finished | 39 | 42 |\n| Mean logged use, those who finished (min/day) | 75 | 150 |",
    "questions": [
      {
        "question": "The correlation between reported use and loneliness was similar at each of the four universities. This detail makes which explanation of Team A's overall correlation less likely?",
        "options": [
          "A trait such as shyness leads individual students both to use social media more and to feel lonelier.",
          "Students who feel lonely respond by spending more of each day on social media platforms.",
          "Students who feel lonely overestimate the hours that they spend on social media each day.",
          "Some campuses have both heavier use and lonelier students, which links the two when data are pooled."
        ],
        "correctAnswer": 3,
        "explanation": "A correlation in pooled data can arise purely from differences between campuses, even if use and loneliness are unrelated among students on any one campus. Finding a similar correlation inside each university rules that out. An individual trait such as shyness would operate within every campus, so it would produce a correlation at each university and is not made less likely.",
        "skill": "research design: levels of a third variable"
      },
      {
        "question": "The mean starting loneliness score of the students who withdrew from the limit group exceeded that of the students who withdrew from the continue group by:",
        "options": [
          "0 points",
          "3 points",
          "7 points",
          "10 points"
        ],
        "correctAnswer": 2,
        "explanation": "In the limit group, the 100 assigned students total 4,400 points and the 70 finishers total 70 times 41, or 2,870, which leaves 1,530 for the 30 who withdrew, a mean of 51. In the continue group, all assigned and the finishers both averaged 44, so the 5 who withdrew also averaged 44. The difference is 7 points. The value 3 is the gap between the two sets of finishers, not between the students who left.",
        "skill": "data interpretation: subgroup means"
      },
      {
        "question": "If Team A recomputed its correlation in the subsample of 200 students using logged hours in place of reported hours, the correlation would most likely be:",
        "options": [
          "larger, because logs remove random error that weakens any correlation.",
          "smaller, because only the lonelier students had overstated their use.",
          "unchanged, because all of the students overstated use by a similar amount.",
          "negative, because the lonelier students had used social media the least."
        ],
        "correctAnswer": 1,
        "explanation": "Lonelier students reported about 1 hour per day more than their logs showed, while less lonely students reported accurately, so the reporting error pushed reported use up exactly where loneliness was high. Replacing reports with logs removes that built-in link and should lower the correlation. Random error does weaken correlations, but this error was tied to loneliness and was not random.",
        "skill": "research design: operational definitions and measurement bias"
      },
      {
        "question": "Given Table 1, which statement is the most that Team B's result could support?",
        "options": [
          "Cutting use by about half for 3 weeks made no difference to loneliness in heavy users who finished.",
          "Cutting use for any length of time makes no difference to loneliness in students who are heavy users.",
          "Cutting use by about half raises loneliness in as many heavy users as it lowers loneliness.",
          "Cutting use to 30 minutes per day for 3 weeks makes no difference to loneliness in college students."
        ],
        "correctAnswer": 0,
        "explanation": "Finishers in the limit group averaged 75 minutes per day, not 30, against 150 minutes in the continue group, and both groups' scores fell by the same 2 points. The contrast actually tested was a halving of use over 3 weeks among students who used at least 2 hours per day and stayed in the study. The 30-minute statement describes the assigned limit, which the logs show was not achieved on average.",
        "skill": "research design: treatment fidelity and limits of inference"
      },
      {
        "question": "Which new finding would best distinguish between the reviewer's two explanations of Team A's correlation?",
        "options": [
          "The correlation of 0.30 is found again when the survey is repeated at four other universities.",
          "Among students matched on personality and background, loneliness predicts a later rise in logged use.",
          "Team B's two groups still show the same change in loneliness when the limit lasts for 6 weeks.",
          "Lonelier students in a new subsample overstate their daily use by more than 1 hour per day."
        ],
        "correctAnswer": 1,
        "explanation": "If loneliness is followed by rising use even among students who are alike in other characteristics, the correlation reflects lonely students turning to social media and not a shared outside cause. A longer version of Team B's experiment tests whether use affects loneliness, which both of the reviewer's explanations already deny, so it cannot separate them.",
        "skill": "research design: reverse causation versus third variables"
      }
    ]
  },
  {
    "id": "comp-ps-06",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Detecting a Faint Tone Under Different Payoffs",
    "passageText": "Researchers studying auditory detection asked 40 young adults with normal hearing to listen through headphones to 200 one-second bursts of white noise in each block of trials. In half of the bursts, selected at random, a faint 1,000 Hz tone was embedded. The remaining bursts contained noise alone. After each burst, participants pressed one key to report \"tone\" and another to report \"no tone.\" The tone's intensity was never changed during the experiment.\n\nEach participant completed four blocks in the same order: Neutral, Lenient, Strict and then Dual-task. In the Neutral block, every correct response earned 5 cents and every error cost 5 cents. In the Lenient block, only \"tone\" reports changed earnings: a correctly reported tone earned 10 cents and a \"tone\" report on a noise-alone burst cost 5 cents. In the Strict block, only \"no tone\" reports changed earnings: a correct \"no tone\" report earned 10 cents and a \"no tone\" report on a tone burst cost 5 cents. In the Dual-task block the Neutral payoffs were restored, but participants also watched a stream of digits on a screen and pressed a foot pedal whenever two odd digits appeared in a row. Accuracy on the digit task was 96% in the Dual-task block and 97% when the digit task had been practiced alone before the experiment.\n\nThe researchers analyzed the data with signal detection theory, which separates two influences on a \"tone\" report. Sensitivity is the observer's ability to tell tone-plus-noise from noise alone. It is summarized by the index $d'$, which is computed from the hit rate and the false alarm rate together. The criterion is the amount of evidence an observer requires before reporting a tone. A change in the criterion alone moves the hit rate and the false alarm rate in the same direction and leaves $d'$ unchanged. Table 1 shows the young adults' mean results.\n\nA separate group of 40 adults aged 65 to 75, all of whom passed the same hearing screening as the young adults, completed only the Neutral block followed by the Dual-task block, at the same tone intensity. Their mean hit rate and false alarm rate were 69% and 7% in the Neutral block and 16% and 16% in the Dual-task block. Their digit task accuracy was 95% in the Dual-task block and 96% when practiced alone.\n\nIn a separate session one week later, 20 of the young adults completed one more 200-burst block at the same tone intensity, with the Neutral payoffs and no digit task. A tone was embedded in 150 of the bursts, selected at random, and participants were told this number beforehand. Their mean hit rate was 93% and their mean false alarm rate was 31%.",
    "figure": "**Table 1.** Mean response rates of the young adults in each block (100 tone bursts and 100 noise-alone bursts per block)\n\n| Block | Hit rate (%) | False alarm rate (%) | $d'$ |\n|---|---|---|---|\n| Neutral | 84 | 16 | 2.0 |\n| Lenient | 93 | 31 | 2.0 |\n| Strict | 69 | 7 | 2.0 |\n| Dual-task | 69 | 31 | 1.0 |",
    "questions": [
      {
        "question": "Suppose a young adult had pressed \"no tone\" on every burst of the Strict block. Compared with the average young adult's actual earnings in that block, this participant would have earned:",
        "options": [
          "275 cents less, since 69 added misses outweigh 7 added correct rejections.",
          "345 cents less, since 69 more tones would have been missed.",
          "the same amount, since a stricter criterion leaves $d'$ unchanged.",
          "70 cents more, since 7 more noise bursts would be rejected correctly."
        ],
        "correctAnswer": 0,
        "explanation": "In the Strict block only \"no tone\" reports change earnings. The average participant had 93 correct rejections and 31 misses, for $930 - 155 = 775$ cents. Always answering \"no tone\" gives 100 correct rejections and 100 misses, for $1000 - 500 = 500$ cents, which is 275 cents less. Counting only the 7 extra correct rejections (70 cents more) stops before the 69 extra misses are charged.",
        "skill": "signal detection: payoffs and criterion"
      },
      {
        "question": "Suppose the average young adult had responded in the Lenient block exactly as in the Neutral block (hit rate 84%, false alarm rate 16%). Compared with what was actually earned in the Lenient block, Lenient earnings would have been:",
        "options": [
          "90 cents lower, because 9 fewer tones would have been reported correctly.",
          "15 cents higher, because 6 more bursts would have been answered correctly.",
          "the same, because $d'$ was 2.0 under both ways of responding.",
          "15 cents lower, although 6 more bursts would have been answered correctly."
        ],
        "correctAnswer": 3,
        "explanation": "Actual Lenient earnings were 93 × 10 minus 31 × 5, or 775 cents; Neutral-style responding would have earned 84 × 10 minus 16 × 5, or 760 cents, which is 15 cents less. Yet Neutral-style responding gives 84 + 84 = 168 correct bursts against 93 + 69 = 162. The 90-cent figure counts the 9 lost hits and forgets the 15 false alarms avoided at 5 cents each.",
        "skill": "sensation: payoffs and the decision criterion"
      },
      {
        "question": "Suppose one participant could not hear the tone at all, so that whatever strategy this participant used, a \"tone\" report was equally likely on tone bursts and on noise-alone bursts. The largest earnings this participant could expect in the Lenient block are:",
        "options": [
          "0 cents",
          "250 cents",
          "500 cents",
          "1,000 cents"
        ],
        "correctAnswer": 2,
        "explanation": "With no sensitivity the hit rate equals the false alarm rate, so each added \"tone\" report is as likely to earn 10 cents as to cost 5 cents, and \"no tone\" reports earn nothing in this block. Reporting a tone on every burst is therefore best: 100 hits at 10 cents less 100 false alarms at 5 cents gives 500 cents. The figure of 1,000 cents leaves out the cost of the 100 false alarms.",
        "skill": "sensation and perception: signal detection and response bias"
      },
      {
        "question": "From the older group's Neutral hit rate of 69%, a researcher concludes that older adults are less able than young adults to distinguish the tone from noise. Which response is best supported?",
        "options": [
          "The conclusion fails, because both older rates match the young adults' Strict block, where $d'$ was 2.0.",
          "The conclusion holds, because a group that reports fewer tones must have weaker sensory evidence.",
          "The conclusion holds, because 69% equals the young adults' Dual-task hit rate, where $d'$ was 1.0.",
          "The conclusion fails, because the older group's lower false alarm rate shows a $d'$ that is well above 2.0."
        ],
        "correctAnswer": 0,
        "explanation": "The older group's Neutral rates (69% hits, 7% false alarms) are the same pair the young adults produced in the Strict block, where $d'$ was 2.0, so the lower hit rate reflects a stricter criterion with equal sensitivity. The Dual-task match is on the hit rate only: that block had a 31% false alarm rate, not 7%.",
        "skill": "sensation: applying signal detection theory to group differences"
      },
      {
        "question": "A critic argues that the young adults' $d'$ fell in the Dual-task block because of fatigue and not because of the digit task. If a fifth block with Neutral payoffs and no digit task were added, which hit rate and false alarm rate in that block would most favor the critic?",
        "options": [
          "69% and 7%",
          "69% and 31%",
          "84% and 16%",
          "93% and 31%"
        ],
        "correctAnswer": 1,
        "explanation": "Fatigue predicts that sensitivity stays low once the digit task is removed, and 69% with 31% is the pair that gave $d'$ = 1.0 in Table 1. The pair 69% and 7% is tempting because the hit rate is still low, but it is the Strict pattern with $d'$ = 2.0, a criterion shift with sensitivity restored. The pairs 84% with 16% and 93% with 31% also correspond to $d'$ = 2.0.",
        "skill": "research design: order effects"
      },
      {
        "question": "The young adults' digit task accuracy figures (96% and 97%) most directly support which account of their Dual-task block?",
        "options": [
          "Participants ignored the digits, so the lower $d'$ reflects sensory adaptation to the tone.",
          "Participants protected the digit task, so limited attentional capacity cost them tone sensitivity.",
          "Participants split attention at no cost, because the two tasks used different senses.",
          "Participants let both tasks slip equally, so the criterion for reporting a tone rose."
        ],
        "correctAnswer": 1,
        "explanation": "Digit accuracy was essentially unchanged (96% against 97% alone) while $d'$ for the tone fell from 2.0 to 1.0, so the cost of dividing attention fell on the tone task. Ignoring the digits would have produced poor digit accuracy, and a cost-free split would have left $d'$ at 2.0.",
        "skill": "attention: divided attention and limited capacity"
      }
    ]
  },
  {
    "id": "comp-ps-07",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Age, Birth Cohort and Views of Gender Roles",
    "passageText": "Whether adults grow more traditional in their views as they age is a long-standing question in the study of socialization. The aging hypothesis holds that growing older itself moves people toward traditional views. The cohort hypothesis holds that views are shaped mainly by the social climate in which a person comes of age and change little afterward, so that people born in different decades differ from one another at every age.\n\nTo compare these accounts, researchers used a panel study that surveyed the same adults in 2000 and again in 2020. Participants came from three birth cohorts: people born in 1940, in 1960 and in 1980. Each cohort was recruited in 2000 as a random sample of 1,200 adults drawn from national population registers, and the 2020 survey was sent to every original participant who could be located. The questionnaire was completed on paper, in private, at both waves. At each wave participants rated their agreement with the same 10 statements about the proper division of paid work and housework between women and men. Ratings were combined into a traditionalism score from 0 to 100, with higher scores indicating more traditional views. Table 1 reports mean scores for participants who completed both waves.\n\nNot everyone completed both waves. Retention was 90% in the 1980 cohort, 85% in the 1960 cohort and 50% in the 1940 cohort, in which most losses were due to death or serious illness. In the 1940 cohort, the participants who were later lost had a mean score of 70 in 2000.\n\nThe researchers also examined a life event within the youngest cohort. Of the 1980-cohort participants included in Table 1, 40% became parents between the two waves. Their mean score rose from 34 in 2000 to 38 in 2020. The mean score of the 60% who did not become parents fell from 34 to 28 over the same period. Retention in this cohort did not differ between those who became parents and those who did not.\n\nThe researchers noted that the two waves were separated by two decades in which women's participation in the paid labor force rose in the country where the study was conducted, and that public discussion of the division of housework became more common during those years.\n\nIn 2020 the researchers also gave the same questionnaire, under the same conditions, to a new random sample of adults born in 1960 who had never been surveyed before. The mean traditionalism score of this new sample was 46.",
    "figure": "**Table 1.** Mean traditionalism score (0 to 100) of participants who completed both waves\n\n| Birth cohort | Age in 2000 | Score in 2000 | Age in 2020 | Score in 2020 |\n|---|---|---|---|---|\n| 1940 | 60 | 62 | 80 | 60 |\n| 1960 | 40 | 48 | 60 | 46 |\n| 1980 | 20 | 34 | 40 | 32 |",
    "questions": [
      {
        "question": "Suppose the 1940-cohort members who were lost had instead remained in the study and had changed by the same amount as those retained. The gap between the 1940 and 1960 cohorts in 2020 would then have been:",
        "options": [
          "14 points",
          "18 points",
          "22 points",
          "24 points"
        ],
        "correctAnswer": 1,
        "explanation": "Those lost began at 70 and would have ended at 68. Retention was 50%, so the cohort's 2020 mean would be $(60 + 68)/2 = 64$, and $64 - 46 = 18$. The answer 22 uses only the lost members' 68, and 14 is the gap among completers that Table 1 already shows.",
        "skill": "research design: selective attrition"
      },
      {
        "question": "The loss of half of the 1940 cohort most threatens which use of Table 1?",
        "options": [
          "Treating the cohort's 2000 score as the mean of all members sampled that year",
          "Treating the cohort's 2020 score as the mean of those who completed both waves",
          "Treating the cohort's 2-point decline as change within the people measured",
          "Treating the cohort's two scores as responses to the same set of 10 statements"
        ],
        "correctAnswer": 0,
        "explanation": "Table 1 reports only people measured at both waves, so the 2-point decline is a change within the same individuals and is not produced by who dropped out. The members who were lost scored 70 in 2000, however, so the table's 62 understates the mean of everyone sampled that year, which was $(62 + 70)/2 = 66$.",
        "skill": "research design: attrition and generalization"
      },
      {
        "question": "Suppose the 1940 cohort's 2000 mean had been computed from everyone surveyed that year, and its 2020 mean from those still participating. The change within that cohort would then have appeared as a decline of:",
        "options": [
          "2 points, since losses caused by death are unrelated to a person's views.",
          "8 points, since those lost scored 8 points higher than those retained.",
          "6 points, since half of the 2000 sample began with a mean score of 70.",
          "10 points, since those lost began at 70 and those retained ended at 60."
        ],
        "correctAnswer": 2,
        "explanation": "Retention was 50%, so the full 2000 sample was half completers (mean 62) and half later-lost participants (mean 70), for a mean of 66. Against the 2020 mean of 60 that is an apparent decline of 6 points, of which 4 come from who remained and not from change in any person. The 10-point answer compares the lost group alone with the survivors.",
        "skill": "research design: selective attrition"
      },
      {
        "question": "The researchers attribute the divergence within the 1980 cohort to becoming a parent. Which alternative explanation of the divergence is NOT excluded by information in the passage?",
        "options": [
          "Views that were growing more traditional after 2000 led some participants to have children.",
          "Participants who went on to become parents already held more traditional views in the year 2000.",
          "Participants who did not become parents dropped out of the study at a higher rate.",
          "Public discussion between the waves moved the whole cohort toward traditional views."
        ],
        "correctAnswer": 0,
        "explanation": "With only two waves, the order of the change in views and the birth of a child between 2000 and 2020 is unknown, so reverse causation remains open. A difference in starting views is excluded because both groups scored 34 in 2000, differential dropout is excluded because retention did not differ, and a cohort-wide shift toward traditional views conflicts with the fall from 34 to 32.",
        "skill": "research design: reverse causation"
      },
      {
        "question": "Every cohort's mean fell by 2 points between the waves. The design of the study cannot determine whether this decline reflects:",
        "options": [
          "being born in an earlier decade or being born in a later decade of the same century.",
          "growing 20 years older or events between 2000 and 2020 that reached every cohort.",
          "a change in the participants or a change in the 10 statements they were rating.",
          "participants who completed both waves or participants who were lost after 2000."
        ],
        "correctAnswer": 1,
        "explanation": "Within a cohort followed from 2000 to 2020, 20 years of aging and 20 years of history (the rise in women's paid work and public discussion) always occur together, so they cannot be separated. Birth cohort is fixed within each row, the 10 statements were the same at both waves, and Table 1 includes only people who completed both waves.",
        "skill": "research design: age and period effects in longitudinal data"
      },
      {
        "question": "The researchers plan a third wave in 2040. Which mean score for the 1960 cohort at age 80 would most favor the aging hypothesis over the cohort hypothesis?",
        "options": [
          "30",
          "44",
          "46",
          "60"
        ],
        "correctAnswer": 3,
        "explanation": "The aging hypothesis says views depend on age, so the 1960 cohort at 80 should resemble the 1940 cohort at 80, which scored 60. The cohort hypothesis predicts little change from this cohort's own earlier scores of 48 and 46, so 44 or 46 would favor it instead.",
        "skill": "development: predictions of aging and cohort accounts"
      }
    ]
  },
  {
    "id": "comp-ps-08",
    "section": "psych-soc",
    "discipline": "sociology",
    "title": "A Housing Voucher Lottery and College Enrollment",
    "passageText": "Children raised in high-poverty neighborhoods complete less schooling on average than other children. Families are not distributed across neighborhoods at random, however, so it is hard to tell whether neighborhoods themselves matter. A city housing agency created an opportunity to study the question. More families applied for a new rental voucher than the agency could fund, so the agency held a lottery among 4,000 applicant families, all of whom lived in neighborhoods where more than 40% of households were below the poverty line. Families that won were offered a voucher that could be used only in a neighborhood with a poverty rate under 10%. Families that lost received no offer and kept their existing housing assistance. At the time of the lottery, the two groups of families did not differ in household income, parental education or the number and ages of their children.\n\nHalf of the families offered a voucher used it to move, and this proportion did not differ by the age of the children. Almost no control families moved to a low-poverty neighborhood during the study. Throughout the study period, the city assigned students to public schools by a citywide lottery that did not take home address into account, and students kept their school assignment if they moved within the city.\n\nResearchers later used state records to determine whether each child had enrolled in college by age 20. The records covered public and private colleges, and the proportion of children who could not be matched to a record was 4% in both groups. The researchers compared all children in families offered a voucher, whether or not the family moved, with all children in control families. Results were divided by the child's age at the time of the lottery (Table 1).\n\nTwo accounts of neighborhood effects were considered. The exposure account holds that the benefit of a low-poverty neighborhood grows with the number of childhood years spent there, through safer streets and through contact with adults and peers who expect to attend college. The disruption account holds that moving carries a cost, because it separates a child from established friends, mentors and community organizations, and that this cost is greater for children whose ties are more developed.",
    "figure": "**Table 1.** College enrollment by age 20 (%), by age at the lottery and lottery result\n\n| Age at lottery | Control | Offered voucher |\n|---|---|---|\n| 8 or younger | 25 | 40 |\n| 9 to 12 | 25 | 29 |\n| 13 to 17 | 25 | 22 |",
    "questions": [
      {
        "question": "Assume that children in offered families that did not move enrolled at the control rate. Among children whose families did move, the enrollment rate of those aged 8 or younger exceeded that of those aged 13 to 17 by how many percentage points?",
        "options": [
          "18",
          "30",
          "36",
          "44"
        ],
        "correctAnswer": 2,
        "explanation": "Half of each offered group moved, so the offered rate is the average of the movers' rate and 25%. For the youngest, 40 = (x + 25)/2 gives 55%; for the oldest, 22 = (y + 25)/2 gives 19%; the difference is 36 points. The answer 18 is the gap between the offered columns (40 minus 22), which mixes movers with families that stayed.",
        "skill": "data interpretation: effect of an offer versus effect of moving"
      },
      {
        "question": "Which feature of Table 1 could NOT be produced by the exposure account acting alone?",
        "options": [
          "Offered children aged 13 to 17 enrolled less often than control children that age.",
          "The offer's gain was larger for children 8 or younger than for children 9 to 12.",
          "Offered children aged 9 to 12 gained less than a third as much as the youngest did.",
          "Offered children aged 13 to 17 enrolled less often than offered children aged 9 to 12."
        ],
        "correctAnswer": 0,
        "explanation": "Exposure predicts a benefit that shrinks toward zero as fewer childhood years remain, which fits smaller gains at older ages (15, then 4 points) but can never put offered children below controls. The 22% against 25% among those aged 13 to 17 requires a cost of moving. The other three statements describe gains that simply decline with age.",
        "skill": "sociology: neighborhood effects and competing accounts"
      },
      {
        "question": "Suppose records showed that, among children aged 8 or younger, those in offered families that did not move enrolled at 20%, and suppose the offer changed nothing for families that did not move. Comparing the youngest movers with all of the youngest control children would then:",
        "options": [
          "understate moving's effect by 5 points, since movers enrolled at only 55%.",
          "overstate moving's effect by 5 points, since movers would have reached 30% anyway.",
          "give moving's effect exactly, since the lottery made the two groups alike.",
          "overstate moving's effect by 10 points, since stayers fell 5 points below control."
        ],
        "correctAnswer": 1,
        "explanation": "Half of offered families moved, so movers must have enrolled at 60% for the offered group to average 40% ($0.5 \\times 60 + 0.5 \\times 20 = 40$). The control group averages 25% and contains the same mix, so families of the kind that move would have enrolled at 30% without moving ($0.5 \\times 30 + 0.5 \\times 20 = 25$). Moving added 30 points, but movers minus all controls is $60 - 25 = 35$. The lottery equates offered with control families, not movers with control families.",
        "skill": "research design: selection bias"
      },
      {
        "question": "Which additional finding would most favor the disruption account over shorter exposure as the explanation for the result among children aged 13 to 17?",
        "options": [
          "Older movers who kept attending their former youth groups enrolled more often than older movers who did not.",
          "Younger movers who spent more years in the new neighborhood enrolled more often than those who spent fewer years there.",
          "Older movers who were 13 at the lottery enrolled more often than older movers who were 17 at the lottery.",
          "Older children in control families enrolled about as often as the youngest children in control families."
        ],
        "correctAnswer": 0,
        "explanation": "Only the disruption account ties the cost to severed ties, so better outcomes among movers who preserved those ties, with exposure held equal, point to disruption. The comparison of 13-year-olds with 17-year-olds does not separate the accounts: a 13-year-old has both more years of exposure ahead and less developed ties, so both accounts predict that result.",
        "skill": "sociology: social capital and residential mobility"
      },
      {
        "question": "Estimating the effect of moving from Table 1 requires assuming that the offer itself, apart from any move, did not change enrollment. Which finding would most undermine that assumption?",
        "options": [
          "Families that used the voucher had higher incomes than offered families that stayed.",
          "Half of the families that were offered a voucher decided not to use it to move.",
          "Almost no control families moved to a low-poverty neighborhood during the study.",
          "Offered families that stayed were given college counseling by the housing agency."
        ],
        "correctAnswer": 3,
        "explanation": "If offered families that stayed received college counseling, the offer could raise enrollment without any move, so the offered-versus-control difference could no longer be credited to moving alone. An income difference between movers and stayers concerns who chose to move; it does not show that the offer acted on children by another route, and the lottery comparison of all offered with all control families is unaffected by it.",
        "skill": "research design: assumptions behind a causal estimate"
      },
      {
        "question": "Assume children in offered families that did not move enrolled at the control rate. If the exposure benefit by itself would have raised enrollment among movers aged 13 to 17 by 4 percentage points, the disruption cost among those movers implied by Table 1 is:",
        "options": [
          "3 points",
          "6 points",
          "7 points",
          "10 points"
        ],
        "correctAnswer": 3,
        "explanation": "Offered children aged 13 to 17 enrolled 3 points below control, and only half moved, so movers were 6 points below the control rate. A net change of $-6$ with a benefit of $+4$ means a cost of 10 points. The answer 7 combines the benefit with the 3-point figure for all offered children, without first converting it to the effect on movers.",
        "skill": "data analysis: separating opposing effects"
      }
    ]
  },
  {
    "id": "comp-ps-09",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Payments, Coaching and Walking After a Program Ends",
    "passageText": "Programs that pay people to exercise often increase activity while payments last, but their effects after payments end are disputed. Operant conditioning predicts that when a reinforcer is withdrawn, the reinforced behavior undergoes extinction and returns toward its earlier level. Self-determination theory makes a different prediction: a reward that is experienced as controlling can displace a person's own reasons for an activity, so that once the reward ends the person may be less inclined to do the activity than before the reward was introduced.\n\nResearchers recruited 180 office employees who volunteered for a study of walking. Before assignment, each rated the statement \"I enjoy walking for its own sake\" from 1 (strongly disagree) to 7 (strongly agree). The 90 volunteers with the highest ratings were classed as high-enjoyment and the other 90 as low-enjoyment. Within each class, volunteers were assigned at random to three arms, so that every arm contained 30 high-enjoyment and 30 low-enjoyment participants. Participants were told that the study concerned daily activity patterns and were not told what the other arms received. The arms did not differ in age, sex or type of job at baseline.\n\nAll participants wore a wrist tracker that recorded steps during a baseline week, a 12-week program and a 12-week follow-up, and all were asked to wear it during waking hours. In the Incentive arm, the tracker displayed the step count, and participants received 2 dollars for every day on which they reached 8,000 steps. In the Autonomy arm, the tracker displayed the step count, and participants met weekly with a coach, chose their own step goals and discussed their personal reasons for being active. Each meeting lasted about 20 minutes. No money was offered in this arm. In the Control arm, the tracker's display was covered so that participants could not see their counts, and there were no payments or meetings. Payments and coaching stopped at the end of week 12. All participants kept their trackers, with the displays unchanged, through week 24.\n\nTable 1 reports the mean number of steps per day in each arm and enjoyment class during each period of the study.\n\nAt week 24, every participant rated the enjoyment statement again. Compared with baseline, the mean rating was 1.5 points lower among high-enjoyment Incentive participants, 0.5 points lower among high-enjoyment participants in each of the other two arms, and 0.5 points higher among low-enjoyment participants in every arm.",
    "figure": "**Table 1.** Mean daily steps by arm, baseline enjoyment class and period\n\n| Arm | Enjoyment class | Baseline week | Weeks 1 to 12 (program) | Weeks 13 to 24 (follow-up) |\n|---|---|---|---|---|\n| Incentive | High | 6,000 | 8,500 | 5,000 |\n| Incentive | Low | 4,000 | 7,500 | 4,500 |\n| Autonomy | High | 6,000 | 7,500 | 7,000 |\n| Autonomy | Low | 4,000 | 6,500 | 6,000 |\n| Control | High | 6,000 | 6,500 | 6,500 |\n| Control | Low | 4,000 | 4,500 | 4,500 |",
    "questions": [
      {
        "question": "Enjoyment class was assigned by ranking the 180 volunteers. Because of this, the passage cannot establish that low-enjoyment participants:",
        "options": [
          "gave ratings on the disagreeing side of the 7-point scale.",
          "were equally represented in each of the three study arms.",
          "were classified before the program could affect their ratings.",
          "gave ratings no higher than those of high-enjoyment participants."
        ],
        "correctAnswer": 0,
        "explanation": "The 90 volunteers with the highest ratings were called high-enjoyment and the rest low-enjoyment, so the classes are relative. People who volunteer for a walking study could all have rated the statement above the midpoint, and the lower half would still be labeled low. The other three statements follow directly from the ranking, the assignment of 30 per class to each arm, and the timing of the rating.",
        "skill": "research design: operational definitions"
      },
      {
        "question": "Suppose the follow-up means in Table 1 had continued unchanged after week 24. Counting from the start of week 1, at the end of which week would the high-enjoyment Incentive participants' total steps first fall to equal the total of the high-enjoyment Control participants?",
        "options": [
          "Week 16",
          "Week 20",
          "Week 24",
          "Week 28"
        ],
        "correctAnswer": 3,
        "explanation": "During the 12 program weeks the Incentive participants led by 2,000 steps per day (8,500 against 6,500), and afterward they trailed by 1,500 steps per day (5,000 against 6,500). A lead built over 12 weeks at 2,000 per day is used up after $\\dfrac{12 \\times 2{,}000}{1{,}500} = 16$ weeks of follow-up, which is the end of week 28. Week 16 mistakes the 16 follow-up weeks for a week of the study.",
        "skill": "data interpretation: cumulative effects over time"
      },
      {
        "question": "Suppose a fourth arm had a visible step display and received 2 dollars on every program day whatever the step count. Assume that a payment not tied to any behavior is not experienced as controlling. Taking both accounts in the first paragraph as stated, how would this arm's high-enjoyment participants be expected to compare with the high-enjoyment Incentive participants?",
        "options": [
          "A similar rise during the program and a smaller shortfall against Control at follow-up",
          "A smaller rise during the program and a smaller shortfall against Control at follow-up",
          "A smaller rise during the program and a similar shortfall against Control at follow-up",
          "A larger rise during the program and a larger shortfall against Control at follow-up"
        ],
        "correctAnswer": 1,
        "explanation": "Under the operant account, money that arrives whether or not a person walks is not contingent on walking and so does not reinforce it, which predicts a smaller program rise than the 2,500 steps seen with contingent payment. Under self-determination theory, displacement requires a reward experienced as controlling, so a payment that controls nothing should leave participants' own reasons intact and shrink the 1,500-step shortfall against Control. Expecting a similar rise treats the money, and not its dependence on walking, as the reinforcer.",
        "skill": "learning and motivation: contingency of reinforcement"
      },
      {
        "question": "In weeks 1 to 12 the Autonomy arm walked more than the Control arm in both enjoyment classes. Which added arm would best show how much of this difference was due to coaching?",
        "options": [
          "An arm with a visible step display and both coaching and payments",
          "An arm with a covered step display and both coaching and payments",
          "An arm with a visible step display and no coaching or payments",
          "An arm with no tracker that reports its own steps each week"
        ],
        "correctAnswer": 2,
        "explanation": "The Autonomy arm differed from the Control arm in two ways: coaching and a visible step display, since the Control display was covered. An arm with a visible display and no coaching would isolate the effect of seeing one's count, and the remainder could be credited to coaching. Arms that add payments introduce a third difference.",
        "skill": "research design: confounded treatment components"
      },
      {
        "question": "The researchers credit the Autonomy arm's follow-up results to participants' choosing their own goals. Which feature of the design most limits that conclusion?",
        "options": [
          "Both program arms could see their step counts throughout the study.",
          "Every arm contained equal numbers of high- and low-enjoyment participants.",
          "Follow-up lasted the same number of weeks in all three arms.",
          "Only the Autonomy arm had weekly personal contact with another person."
        ],
        "correctAnswer": 3,
        "explanation": "Goal choice was delivered inside weekly meetings with a coach, so the attention and social contact of those meetings is confounded with choosing goals. The visible display was shared with the Incentive arm, whose follow-up steps did not stay elevated, so the display cannot be what set the Autonomy arm apart.",
        "skill": "research design: attention and social contact as confounds"
      },
      {
        "question": "Which additional information would most weaken the conclusion that payments reduced high-enjoyment participants' motivation to walk?",
        "options": [
          "At week 12, high-enjoyment Incentive participants said that they walked mainly in order to earn the payment.",
          "During follow-up, high-enjoyment Incentive participants often left their trackers off while walking.",
          "During follow-up, high-enjoyment Control participants were unable to see their own step counts.",
          "At week 12, high-enjoyment Autonomy participants had chosen goals averaging 7,500 steps."
        ],
        "correctAnswer": 1,
        "explanation": "If these participants often walked without the tracker, the recorded 5,000 steps understates their walking, and the apparent fall below baseline could be a measurement artifact. A report of walking mainly for the payment would support the conclusion, since it is what a displaced personal reason looks like.",
        "skill": "research design: measurement artifacts"
      }
    ]
  },
  {
    "id": "comp-ps-10",
    "section": "psych-soc",
    "discipline": "sociology",
    "title": "Education and Completion of a Home Screening Kit",
    "passageText": "Adults with less formal education are less likely to complete recommended cancer screening, a pattern that contributes to the social gradient in health. Sociologists disagree about why. A material explanation attributes the gap to resources: fees, transportation and time away from work weigh more heavily on people with less education, who on average earn less. A cultural capital explanation attributes the gap to unequal familiarity with the knowledge and skills that health care institutions take for granted, such as interpreting written medical instructions and knowing what a test result will lead to. A third view, often called fatalism, holds that people in disadvantaged positions come to believe that their health is outside their control and therefore see little point in prevention.\n\nA regional health system tested these explanations among 12,000 members aged 50 to 60 who were overdue for colon cancer screening. Members were grouped by education, and within each education group they were assigned at random to one of four arms, so that each arm contained 1,000 members at each education level. In the Usual care arm, members received a letter advising them to schedule a clinic visit, which carried a 30 dollar fee, to pick up a home test kit. In the Mailed kit arm, the kit was sent to the member's home at no charge with a prepaid return envelope. In the Reminder call arm, members received the same free kit and a telephone call from a community health worker, who said only that the kit had been mailed and should be returned. In the Explanatory call arm, members received the same free kit and a call from the same team of workers, who gave the same reminder and also explained how to use the kit and what would happen after a positive or a negative result. Every kit, in every arm, contained the same printed instructions. The outcome was the percentage of members who returned a completed kit within 6 months (Table 1).\n\nAll members of the Mailed kit arm who did not return a kit were asked for their main reason, and all answered. Among those with no high school diploma, 60% said they were unsure how to use the kit or what the result would mean, 10% said that screening would not change what happened to them, and the rest gave other reasons, most often forgetting.\n\nAmong all of the health system's members aged 50 to 60 who were overdue for colon cancer screening, 10% had no high school diploma, 40% had a high school diploma and 50% had a college degree.",
    "figure": "**Table 1.** Members returning a completed kit within 6 months (%), by arm and education\n\n| Arm | No high school diploma | High school diploma | College degree |\n|---|---|---|---|\n| Usual care | 20 | 35 | 50 |\n| Mailed kit | 40 | 50 | 60 |\n| Reminder call | 48 | 55 | 62 |\n| Explanatory call | 58 | 60 | 62 |",
    "questions": [
      {
        "question": "Which set of results in the Mailed kit arm (no diploma, high school diploma, college degree) would have most strongly supported the material explanation as a complete account of the gap?",
        "options": [
          "20%, 35%, 50%",
          "30%, 45%, 60%",
          "40%, 50%, 60%",
          "50%, 50%, 50%"
        ],
        "correctAnswer": 3,
        "explanation": "If fees, travel and time off work were the whole story, a free kit delivered to the home would remove the barrier and the education groups would complete at the same rate, as in 50%, 50%, 50%. The actual 40%, 50%, 60% shows a gain at every level but leaves a 20-point gap that resources cannot explain.",
        "skill": "sociology: material explanations of health disparities"
      },
      {
        "question": "Suppose the reminder call raised completion among members with no diploma only by prompting those who would otherwise have given a reason other than uncertainty or fatalism. If the Mailed kit arm's reasons are representative, the reminder converted about what share of such members?",
        "options": [
          "About 13%",
          "About 27%",
          "About 44%",
          "About 80%"
        ],
        "correctAnswer": 2,
        "explanation": "Of the 600 non-returners with no diploma in the Mailed kit arm, 30% gave other reasons, which is 180 members per 1,000. The reminder raised completion from 40% to 48%, or 80 members per 1,000, and $80/180$ is about 44%. The answer 13% divides the 80 by all 600 non-returners instead of by the 180 the reminder could reach.",
        "skill": "data analysis: rates and subgroups"
      },
      {
        "question": "Suppose every member with no diploma in the Mailed kit arm who said that screening would not change what happened to them had returned the kit instead. The gap between the lowest and highest education groups in that arm would then have been:",
        "options": [
          "6 points",
          "10 points",
          "14 points",
          "18 points"
        ],
        "correctAnswer": 2,
        "explanation": "In that arm 60% of members with no diploma, or 600 of 1,000, did not return a kit, and 10% of those 600 gave the fatalistic reason, which is 60 members or 6 percentage points. Completion would have been 46% against 60% for college graduates, a gap of 14 points. Subtracting the 10% directly from the 20-point gap treats a share of nonreturners as a share of all members.",
        "skill": "sociology: fatalism and health behavior"
      },
      {
        "question": "A reviewer proposes that the explanation raised completion among members with no diploma by countering fatalism, not by supplying knowledge. Suppose that the reasons given in the Mailed kit arm are representative, that the explanation could counter fatalism only in members whose main reason would have been that screening would not change what happened to them, and that the reminder alone converts none of those members. At most how much of the 10-point gain over the Reminder call arm could the reviewer's account explain?",
        "options": [
          "1 point",
          "6 points",
          "8 points",
          "10 points"
        ],
        "correctAnswer": 1,
        "explanation": "In the Mailed kit arm 60% of members with no diploma did not return a kit, and 10% of those gave the fatalistic reason, which is 6% of all such members. Even if the explanation converted every one of them, completion would rise by 6 points, short of the 10-point gain from 48% to 58%. The figure of 10 points treats the 10% of non-returners as 10% of all members.",
        "skill": "data interpretation: bounding an explanation"
      },
      {
        "question": "Suppose the explanation raised completion among members with no diploma only by converting members whose main reason would otherwise have been uncertainty, and that the reminder alone converts none of these members. If the Mailed kit arm's reasons are representative, the explanation converted about what share of such members?",
        "options": [
          "About 10%",
          "About 17%",
          "About 28%",
          "About 36%"
        ],
        "correctAnswer": 2,
        "explanation": "Of 1,000 members with no diploma, 600 would not return a mailed kit, and 60% of those, or 360, would cite uncertainty. The explanation raised completion from 48% to 58%, which is 100 more members, and 100 of 360 is about 28%. The figure of 17% divides the 10-point gain by the 60% who cited uncertainty without first converting that 60% of non-returners into a share of all members.",
        "skill": "data interpretation: rates within a subgroup"
      },
      {
        "question": "From the Usual care arm to the Mailed kit arm, the difference in completion between college graduates and members with no diploma:",
        "options": [
          "narrowed in percentage points (30 to 20) and as a ratio (2.5 to 1.5).",
          "narrowed in percentage points (30 to 20) but widened as a ratio (1.5 to 2.5).",
          "held steady in percentage points (20) but narrowed as a ratio (2.5 to 1.5).",
          "narrowed in percentage points (30 to 10) and as a ratio (2.5 to 2.0)."
        ],
        "correctAnswer": 0,
        "explanation": "In Usual care the rates were 50% and 20%, a difference of 30 points and a ratio of 2.5; in the Mailed kit arm they were 60% and 40%, a difference of 20 points and a ratio of 1.5. Both measures narrowed because completion doubled among members with no diploma while rising by only one fifth among graduates.",
        "skill": "data interpretation: absolute and relative disparities"
      }
    ]
  }
]
