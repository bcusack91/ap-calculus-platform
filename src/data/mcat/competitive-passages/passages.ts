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
    "id": "comp-ps-01",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Restudy and Retrieval Practice",
    "passageText": "Researchers compared two ways of reviewing newly learned material. In Phase 1, 240 undergraduates studied 40 pairs, each made up of a common noun (the cue) and a pronounceable nonword (the target), for 5 seconds per pair. All sessions were run individually at a computer, and participants were told not to rehearse the pairs outside the laboratory. In Phase 2, participants were randomly assigned to one of two review conditions. The Restudy group viewed each intact pair three more times. The Retrieval group saw each cue alone three times and tried to type its target. No feedback was given, so these participants never saw a target again after Phase 1. During Phase 2, the Retrieval group typed the correct target on an average of 70% of attempts.\n\nAt the end of Phase 2, every participant predicted the percentage of targets that he or she would be able to recall one week later. The mean prediction was 70% in the Restudy group and 50% in the Retrieval group.\n\nThe final test presented each cue and asked for its original target. Each participant took the final test only once, either 5 minutes or 7 days after the end of Phase 2. Immediately before the final test, half of the participants in each cell spent 3 minutes studying a second list in which the 40 original cues were paired with new nonword targets. The other half spent the same 3 minutes solving arithmetic problems.\n\nTable 1 shows the mean percentage of original targets recalled on the final test. When Restudy participants who had studied the second list made errors, the most common error was typing the target that had been paired with that cue in the second list, and blank responses were rare.\n\nThe researchers proposed that reading an intact pair makes the material feel well learned without strengthening the route from cue to target, whereas attempting to produce the target strengthens that route even when no feedback follows. They also noted that the review method that produced the best performance shortly after learning was not the method that produced the best performance after a delay, and that learners' own forecasts did not track this difference.",
    "figure": "**Table 1.** Mean percentage of original targets recalled on the final test\n\n| Review condition | 5 minutes, arithmetic | 5 minutes, second list | 7 days, arithmetic | 7 days, second list |\n|---|---|---|---|---|\n| Restudy | 80 | 60 | 40 | 20 |\n| Retrieval | 70 | 65 | 60 | 55 |",
    "questions": [
      {
        "question": "Among participants who solved arithmetic problems instead of studying the second list, which statement describes the results in Table 1?",
        "options": [
          "Restudy produced higher recall than retrieval practice at both of the delays.",
          "Restudy produced higher recall at 5 minutes but lower recall at 7 days.",
          "Retrieval practice produced higher recall than restudy at both of the delays.",
          "The two review methods produced equal forgetting between the two delays."
        ],
        "correctAnswer": 1,
        "explanation": "In the arithmetic columns, Restudy leads at 5 minutes (80% versus 70%) and trails at 7 days (40% versus 60%). The claim of equal forgetting fails because Restudy lost 40 points across the delay and Retrieval lost only 10.",
        "skill": "memory: retrieval practice and forgetting"
      },
      {
        "question": "Which comparison of Table 1 values isolates the amount of retroactive interference in the Restudy group at the 7-day delay?",
        "options": [
          "80% versus 40%",
          "60% versus 20%",
          "20% versus 55%",
          "40% versus 20%"
        ],
        "correctAnswer": 3,
        "explanation": "Retroactive interference is the loss of older material caused by newer learning, so it is isolated by holding review condition and delay constant and varying only the second list: 40% with arithmetic versus 20% with the second list. The 80% versus 40% comparison holds the arithmetic task constant and varies the delay, so it measures forgetting over time, not interference.",
        "skill": "memory: interference"
      },
      {
        "question": "Compared with actual 7-day recall in the arithmetic condition, the predictions made at the end of Phase 2 show that:",
        "options": [
          "the Restudy group overestimated and the Retrieval group underestimated its recall.",
          "both groups overestimated recall, and the Restudy group did so by the larger margin.",
          "both groups underestimated recall, and the Retrieval group did so by the larger margin.",
          "the Restudy group underestimated and the Retrieval group overestimated its recall."
        ],
        "correctAnswer": 0,
        "explanation": "The Restudy group predicted 70% and recalled 40%, an overestimate of 30 points, while the Retrieval group predicted 50% and recalled 60%, an underestimate of 10 points. The option that has both groups overestimating fails because the Retrieval group's actual recall exceeded its prediction.",
        "skill": "cognition: metacognition and judgments of learning"
      },
      {
        "question": "A critic claims that the Retrieval group's advantage at 7 days simply reflects greater exposure to the targets. Which detail of the method most directly undermines this claim?",
        "options": [
          "Each participant took the final test at only one of the two delays.",
          "Participants were assigned to the two review conditions at random.",
          "No feedback was given after the retrieval attempts in Phase 2.",
          "Each pair was presented for 5 seconds during the Phase 1 study."
        ],
        "correctAnswer": 2,
        "explanation": "Because no feedback was given, Retrieval participants saw each target once (Phase 1 only), while Restudy participants saw each target four times, so the group with less exposure recalled more at 7 days. Random assignment rules out preexisting group differences but says nothing about how often the targets were seen.",
        "skill": "research design: ruling out alternative explanations"
      },
      {
        "question": "Why did the researchers test each participant at only one delay instead of at both 5 minutes and 7 days?",
        "options": [
          "A second test would lengthen the retention interval for the Retrieval group only.",
          "A 5-minute test would itself be retrieval practice and could alter 7-day recall.",
          "A within-subjects comparison would reduce the statistical power of the study.",
          "A repeated test would prevent random assignment to the two review conditions."
        ],
        "correctAnswer": 1,
        "explanation": "The study's own manipulation shows that attempting recall changes later memory, so an early final test would give Restudy participants retrieval practice and contaminate the 7-day comparison. The power argument fails because within-subjects comparisons generally increase power, not reduce it.",
        "skill": "research design: testing effects and carryover"
      },
      {
        "question": "The most common error made by Restudy participants who had studied the second list indicates that:",
        "options": [
          "the original targets were never encoded during the Phase 1 study period.",
          "the original targets had faded through the passage of time alone.",
          "participants could not recognize the cues presented on the final test.",
          "newer targets tied to the same cues competed with the original targets."
        ],
        "correctAnswer": 3,
        "explanation": "Participants typed the second-list target for the cue, which shows that the cue was recognized and that the newer association was retrieved in place of the older one. Simple decay over time would produce blank responses, which the passage says were rare, and it would not explain the drop from 80% to 60% after only 5 minutes.",
        "skill": "memory: interference versus decay"
      }
    ]
  },
  {
    "id": "comp-ps-02",
    "section": "psych-soc",
    "discipline": "social psychology",
    "title": "Agreement With an Incorrect Majority",
    "passageText": "Researchers examined why people adopt a group's incorrect judgment. Each participant was seated with five other people, who were introduced as fellow volunteers but were actually confederates. The group viewed a series of dot images for 2 seconds each. After each image, the group members indicated how many dots it contained by choosing among three answer options, and the participant always answered last. On 12 critical trials, the confederates chose an option that had been designated in advance as the wrong answer.\n\nTwo variables were manipulated between participants, who were assigned to conditions at random. None reported suspecting during the session that the other group members were working with the researchers. First, the images were either clear (10 to 15 large dots that could be counted easily) or ambiguous (about 200 small dots, with answer options that differed by 10%). Second, the response format varied. In the public unanimous condition, all five confederates gave the designated wrong answer aloud, and the participant then answered aloud. In the private unanimous condition, the confederates answered aloud, but the participant wrote each answer on a slip that was sealed in an envelope and that, the participant was told, no group member would ever see. In the public dissenter condition, four confederates gave the designated wrong answer and one confederate chose the third option, which was also incorrect. In the alone condition, participants judged the same images with no one else present.\n\nTable 1 shows the percentage of critical trials on which participants chose the designated wrong answer.\n\nOn critical trials with ambiguous images, the designated wrong answer was always the highest of the three options. One week later, the participants who had judged ambiguous images returned and judged a new set of ambiguous images alone, with no mention of the earlier session. Participants from the two unanimous conditions chose the highest option on 45% of these trials, compared with 12% for participants from the alone condition.\n\nIn interviews after the second session, most participants from the clear-image public condition said that they had known the group was wrong. Most participants from the ambiguous-image conditions said that they had assumed five people were more likely to be right than one.",
    "figure": "**Table 1.** Percentage of critical trials on which participants chose the designated wrong answer\n\n| Condition | Clear images | Ambiguous images |\n|---|---|---|\n| Public, unanimous | 30 | 60 |\n| Private, unanimous | 5 | 50 |\n| Public, dissenter | 10 | 40 |\n| Alone | 2 | 10 |",
    "questions": [
      {
        "question": "For clear images, the difference between the public unanimous and private unanimous conditions suggests that agreement in the public condition was driven mainly by:",
        "options": [
          "informational influence, because participants doubted their own count.",
          "obedience, because the experimenter directed how participants responded.",
          "normative influence, because participants sought to avoid standing out.",
          "social loafing, because responsibility for accuracy was spread widely."
        ],
        "correctAnswer": 2,
        "explanation": "With clear images, agreement fell from 30% to 5% once the group could no longer see the participant's answer, which is the signature of normative influence (going along to avoid disapproval). Informational influence would persist in private, as it did for ambiguous images (50%), because a person who truly doubts the count still relies on the group when unobserved.",
        "skill": "social psychology: normative versus informational influence"
      },
      {
        "question": "The responses given one week later by participants from the ambiguous-image unanimous conditions are best classified as:",
        "options": [
          "internalization, since the group's judgment persisted with no group present.",
          "compliance, since the public response departed from the privately held belief.",
          "identification, since the participants wished to resemble the confederates.",
          "deindividuation, since the participants lost self-awareness within the group."
        ],
        "correctAnswer": 0,
        "explanation": "A week later and alone, these participants chose the highest option on 45% of trials versus 12% for the alone group, so the group's judgment had been adopted as their own. Compliance fails because it disappears when the group is absent, as the private condition with clear images shows.",
        "skill": "social psychology: types of conformity"
      },
      {
        "question": "Having the dissenter choose the third option, which was also incorrect, allowed the researchers to rule out which explanation for the lower agreement in the dissenter condition?",
        "options": [
          "Participants agreed less often because their answers were kept private.",
          "Participants agreed less often because the images were easier to count.",
          "Participants agreed less often because the group had fewer members.",
          "Participants agreed less often because someone supplied the right answer."
        ],
        "correctAnswer": 3,
        "explanation": "If the dissenter had given the correct answer, lower agreement could reflect new information about what was right. Because the dissenter was also wrong, the drop (30% to 10% for clear images) must come from the break in unanimity itself. Privacy is not at issue because participants in the dissenter condition still answered aloud.",
        "skill": "research design: control conditions"
      },
      {
        "question": "Which statement is supported by Table 1?",
        "options": [
          "A dissenter lowered agreement to the alone level for ambiguous images.",
          "Private responding lowered agreement more for clear images than for ambiguous ones.",
          "Ambiguity raised agreement only when the participants responded aloud.",
          "Private responding lowered agreement more than a dissenter did for both image types."
        ],
        "correctAnswer": 1,
        "explanation": "Moving from public to private responding cut agreement by 25 points for clear images (30% to 5%) but by only 10 points for ambiguous images (60% to 50%). The claim that privacy beat a dissenter for both image types fails for ambiguous images, where the dissenter condition (40%) was lower than the private condition (50%).",
        "skill": "data interpretation: interaction of variables"
      },
      {
        "question": "What is the main purpose of the alone condition for the ambiguous images?",
        "options": [
          "To show how often the designated wrong answer is chosen with no group influence",
          "To show that ambiguous images lead to more agreement than clear images do",
          "To show that participants in the group conditions accepted the cover story",
          "To show how often participants choose correctly when they respond in private"
        ],
        "correctAnswer": 0,
        "explanation": "With ambiguous images, a participant can pick the designated wrong answer by honest error, and the alone condition shows that this happens on 10% of trials. Only against that baseline can the 50% and 60% in the unanimous conditions be attributed to the group. The alone condition does not measure private responding in a group, which is what the private unanimous condition does.",
        "skill": "research design: baseline and control groups"
      },
      {
        "question": "Observers who later watched recordings of the public unanimous sessions with clear images described the participants who agreed as weak-willed and did not mention the five confederates. The observers' explanation illustrates:",
        "options": [
          "the self-fulfilling prophecy.",
          "the mere exposure effect.",
          "the fundamental attribution error.",
          "the foot-in-the-door compliance technique."
        ],
        "correctAnswer": 2,
        "explanation": "The observers explained the behavior by a trait (weak will) and overlooked a strong situational cause, a unanimous majority of five, which Table 1 shows raised agreement from 2% to 30%. A self-fulfilling prophecy would require the observers' expectation to have caused the behavior, but they watched recordings after the fact.",
        "skill": "social psychology: attribution"
      }
    ]
  },
  {
    "id": "comp-ps-03",
    "section": "psych-soc",
    "discipline": "sociology",
    "title": "Income Position and Chronic Illness",
    "passageText": "Sociologists followed 6,000 adults aged 35 to 50 in one metropolitan area for 10 years. At baseline, participants were sorted into three equal groups (tertiles) by household income, and a clinical examination recorded whether each participant had a chronic cardiometabolic condition, defined as hypertension or type 2 diabetes. Participants who were free of both conditions at baseline were examined again 10 years later. The three tertiles were similar in age and in the proportion of participants who were women.\n\nTwo hypotheses about the link between class position and health were considered. The social causation hypothesis holds that the circumstances attached to lower positions, such as chronic financial strain, hazardous work and under-resourced neighborhoods, produce illness. The social selection hypothesis holds that illness comes first: people who become ill lose earnings and drift downward, so that the ill accumulate in lower positions.\n\nTable 1 reports baseline prevalence and 10-year incidence, which is the percentage of participants free of both conditions at baseline who had developed one by year 10. Because unequal access to medical care is a commonly proposed explanation for class differences in health, the last column restricts the incidence calculation to initially healthy participants who reported at baseline that they had a regular source of primary care. The same clinical examination protocol was used at baseline and at year 10 for every participant, regardless of income or insurance status.\n\nTo examine selection directly, the researchers tracked income mobility among participants who began in the middle tertile. By year 10, 15% of those who had a chronic condition at baseline had fallen into the low tertile, compared with 12% of those who did not have a condition at baseline.\n\nFinally, the researchers looked within the low tertile. Among initially healthy low-tertile participants, 10-year incidence was 18% for those who at baseline belonged to at least one local organization (such as a congregation, union or neighborhood association) and reported having neighbors they could ask for help, and 28% for those who reported neither. The researchers cautioned that organizational membership was measured only at baseline and that participants had not been assigned to their neighborhoods or their memberships.",
    "figure": "**Table 1.** Chronic cardiometabolic conditions by baseline income tertile\n\n| Income tertile | Baseline prevalence (%) | 10-year incidence, all initially healthy (%) | 10-year incidence, initially healthy with a regular source of care (%) |\n|---|---|---|---|\n| Low | 30 | 24 | 22 |\n| Middle | 20 | 16 | 15 |\n| High | 10 | 8 | 8 |",
    "questions": [
      {
        "question": "The baseline prevalence figures in Table 1 are best described as showing:",
        "options": [
          "a threshold effect, in which only the lowest income group has elevated illness.",
          "a ceiling effect, in which illness cannot rise above the level of the low group.",
          "a reversal, in which the middle income group has the least illness of the three.",
          "a gradient, in which illness falls with each step up the income scale."
        ],
        "correctAnswer": 3,
        "explanation": "Prevalence falls from 30% to 20% to 10% across the tertiles, so each step up in income carries lower illness. A threshold effect fails because the middle tertile (20%) is also well above the high tertile (10%), so the excess is not confined to the poorest group.",
        "skill": "sociology: social gradient in health"
      },
      {
        "question": "Why does the 10-year incidence column provide stronger support for social causation than the baseline prevalence column does?",
        "options": [
          "Incidence is computed from a larger number of participants than prevalence is.",
          "Incidence counts illness that arose after income position was already recorded.",
          "Incidence is unaffected by the income differences among the three tertiles.",
          "Incidence was established by self-report instead of by clinical examination."
        ],
        "correctAnswer": 1,
        "explanation": "Baseline prevalence is cross-sectional, so it cannot show whether low income preceded illness or illness preceded low income. Incidence is computed only for people who were healthy when income was measured, so income position came first. The sample-size option is backward: incidence uses the smaller group that was condition-free at baseline.",
        "skill": "research design: temporal order and causation"
      },
      {
        "question": "The income mobility findings for the middle tertile suggest that social selection:",
        "options": [
          "explains most of the gap, since ill participants fell more often than healthy ones.",
          "operates in reverse, since ill participants tended to rise into the high tertile.",
          "plays a small part, since healthy participants fell almost as often as ill ones.",
          "cannot be assessed, since household income was recorded only at baseline."
        ],
        "correctAnswer": 2,
        "explanation": "Downward moves were only slightly more common with a baseline condition (15%) than without one (12%), so illness-driven drift is real but small. It cannot account for most of a pattern in which low-tertile prevalence is three times high-tertile prevalence, and the incidence data show the gap arising among people who started out healthy.",
        "skill": "sociology: social selection versus social causation"
      },
      {
        "question": "Comparing the last two columns of Table 1 indicates that differences in having a regular source of care:",
        "options": [
          "explain little of the income gradient in new cases.",
          "explain nearly all of the income gradient in new cases.",
          "reverse the direction of the income gradient in new cases.",
          "raise the rate of new cases within every income tertile."
        ],
        "correctAnswer": 0,
        "explanation": "Among participants who all had a regular source of care, incidence still ran 22%, 15% and 8%, almost the same as the 24%, 16% and 8% for everyone. If access explained the gradient, holding access constant would have flattened it. The last option fails because incidence in the restricted column is equal or slightly lower, not higher.",
        "skill": "sociology: health care access and health disparities"
      },
      {
        "question": "The lower incidence among low-tertile participants who belonged to local organizations and had neighbors to call on is most consistent with a protective effect of:",
        "options": [
          "cultural capital, the knowledge and credentials that institutions reward.",
          "meritocracy, the allocation of rewards according to individual effort.",
          "social capital, the resources available through networks of relationships.",
          "social reproduction, the passing of class position across generations."
        ],
        "correctAnswer": 2,
        "explanation": "Memberships and neighbors who can be asked for help are network ties, and the benefits that flow through such ties are social capital (18% versus 28% incidence). Cultural capital refers to knowledge, tastes and credentials, none of which the researchers measured in this comparison.",
        "skill": "sociology: social and cultural capital"
      },
      {
        "question": "Which alternative explanation for the organizational membership finding is left open by the study's design?",
        "options": [
          "People who were healthier at baseline in ways the exam missed were more likely to join.",
          "People who developed a condition during follow-up later gave up their memberships.",
          "People in the high tertile belonged to more organizations than people in the low tertile.",
          "People who had a condition at baseline were more likely to report having weak ties."
        ],
        "correctAnswer": 0,
        "explanation": "Memberships were not assigned, so people with more energy or better health that fell short of a diagnosis may have been the ones who joined, which would make membership a marker of good health instead of its cause. Dropping memberships after becoming ill cannot explain the result because membership was measured only at baseline, and the comparison includes only low-tertile participants who were condition-free at baseline.",
        "skill": "research design: selection and confounding"
      }
    ]
  },
  {
    "id": "comp-ps-04",
    "section": "psych-soc",
    "discipline": "psychology",
    "title": "Instructions About Arousal Before a Stressful Speech",
    "passageText": "Researchers tested whether instructions about how to think about bodily arousal change the response to an acute social stressor. Ninety undergraduates were randomly assigned to three groups of 30. All participants were told that they would have 3 minutes to prepare and would then deliver a 5-minute speech about their personal weaknesses to two evaluators, who had been trained to remain expressionless. The evaluators did not know which instruction a participant had received.\n\nBefore preparing, the reappraisal group read a passage stating that a pounding heart and fast breathing are signs that the body is delivering oxygen for peak performance, and these participants were asked to interpret any arousal they noticed in that way. The suppression group was asked to keep the face and voice from showing any feeling during the speech. The control group read a neutral passage of equal length.\n\nThree measures were taken. Heart rate was recorded continuously, and the increase from resting baseline to the first minute of the speech was calculated. Immediately after the speech, participants rated the anxiety they had felt while speaking on a scale from 1 to 10, entering the rating at a computer with the evaluators out of the room. Saliva was collected before the instructions and again 20 minutes after the speech began, and the increase in cortisol concentration was calculated. The researchers chose this interval because salivary cortisol peaks roughly 20 minutes after a stressor begins. Because cortisol is highest shortly after waking and declines through the day, every session was run between 2 p.m. and 5 p.m. Participants were asked not to eat, drink caffeine or exercise during the 2 hours before the session, since each of these can alter cortisol independently of stress. Baseline heart rate and baseline cortisol did not differ among the three groups.\n\nTable 1 shows the group means.\n\nThe researchers concluded that the label a person attaches to arousal, and not the amount of arousal, determined the emotion that the reappraisal group reported. They further concluded that this label influenced the slower hormonal arm of the stress response as well as the reported emotion. They also noted that concealing an emotion is not the same as reducing it.",
    "figure": "**Table 1.** Mean responses to the speech task by group\n\n| Group | Heart rate increase (beats/min) | Anxiety rating (1 to 10) | Cortisol increase (nmol/L) |\n|---|---|---|---|\n| Control | 20 | 7 | 8 |\n| Reappraisal | 20 | 4 | 4 |\n| Suppression | 26 | 7 | 8 |",
    "questions": [
      {
        "question": "The researchers' conclusion about the reappraisal group's heart rate and anxiety ratings applies which theory of emotion?",
        "options": [
          "Schachter-Singer, in which emotion depends on arousal plus a cognitive label",
          "James-Lange, in which each emotion follows from a distinct bodily pattern",
          "Cannon-Bard, in which arousal and emotion arise separately and at once",
          "Yerkes-Dodson, in which performance peaks at a moderate level of arousal"
        ],
        "correctAnswer": 0,
        "explanation": "The reappraisal and control groups had the same heart rate increase (20 beats/min) but different anxiety (4 versus 7), and the researchers attribute the difference to the label attached to the arousal, which is the two-factor account. Cannon-Bard gives no role to the interpretation of arousal, and Yerkes-Dodson concerns performance, which was not what differed here.",
        "skill": "emotion: theories of emotion"
      },
      {
        "question": "A second laboratory repeated the control condition but collected the second saliva sample 2 minutes after the speech began. Heart rate rose by 20 beats/min, yet cortisol had barely changed. The best explanation is that:",
        "options": [
          "the evaluators in the second laboratory were less threatening to participants.",
          "cortisol is released by sympathetic nerves acting on the adrenal medulla.",
          "the hormonal cascade that releases cortisol is slower than sympathetic firing.",
          "salivary cortisol declines through the afternoon in nearly all participants."
        ],
        "correctAnswer": 2,
        "explanation": "The passage states that salivary cortisol peaks about 20 minutes after a stressor begins, because the hypothalamic-pituitary-adrenal cascade works through successive hormone signals, while sympathetic effects on the heart appear within seconds. Weaker evaluators cannot be the reason, since heart rate rose by the same 20 beats/min as in the original control group.",
        "skill": "stress: sympathetic and endocrine responses"
      },
      {
        "question": "Suppose the control group had been run at 8 a.m. and the reappraisal group at 4 p.m. The main problem for interpreting the cortisol results would be that:",
        "options": [
          "random assignment would no longer be possible within either group.",
          "time of day would be confounded with the instruction received.",
          "cortisol could no longer be measured from samples of saliva.",
          "the heart rate measure would lose its resting baseline value."
        ],
        "correctAnswer": 1,
        "explanation": "The passage notes that cortisol is highest soon after waking and declines through the day, which is why all sessions ran between 2 p.m. and 5 p.m. If the groups were run at different times, a cortisol difference could reflect the daily rhythm instead of the instruction, so the two could not be separated.",
        "skill": "research design: confounding variables"
      },
      {
        "question": "Compared with the control group, the suppression group's results indicate that hiding the outward signs of emotion:",
        "options": [
          "lowered felt anxiety and also lowered sympathetic activation.",
          "lowered felt anxiety but raised the secretion of salivary cortisol.",
          "left both felt anxiety and sympathetic activation unchanged.",
          "left felt anxiety unchanged but raised sympathetic activation."
        ],
        "correctAnswer": 3,
        "explanation": "The suppression group reported the same anxiety as controls (7) and the same cortisol increase (8 nmol/L) but a larger heart rate increase (26 versus 20 beats/min). The option citing raised cortisol fails because the cortisol increase was identical in the two groups.",
        "skill": "emotion: emotion regulation and physiological arousal"
      },
      {
        "question": "Which additional finding would most weaken the claim that relabeling arousal was responsible for the reappraisal group's smaller cortisol rise?",
        "options": [
          "Baseline cortisol was the same in the reappraisal and control groups.",
          "Reappraisal participants later described their arousal just as controls did.",
          "Cortisol had returned to baseline in all three groups after 60 minutes of rest.",
          "Evaluators rated the reappraisal group's speeches as more persuasive."
        ],
        "correctAnswer": 1,
        "explanation": "The claim is that a changed interpretation of arousal produced the smaller rise (4 versus 8 nmol/L). If reappraisal participants interpreted their arousal no differently from controls, the proposed mechanism did not operate, and something else about the instruction must explain the result. Equal baseline cortisol strengthens the claim, since it rules out a preexisting difference.",
        "skill": "research design: manipulation checks"
      }
    ]
  },
  {
    "id": "comp-ps-05",
    "section": "psych-soc",
    "discipline": "research methods",
    "title": "Two Studies of Social Media Use and Loneliness",
    "passageText": "Two research teams studied whether social media use affects loneliness in college students.\n\nTeam A surveyed 2,000 students at four universities. Daily social media use was defined as each student's own estimate of hours per day over the past month, and loneliness was measured with a 20-item questionnaire on which higher scores indicate greater loneliness. Reported use and loneliness were positively correlated (r = 0.30), and the correlation was similar at all four universities. Team A concluded that social media use makes students lonelier. In a subsample of 200 students who agreed to share the screen-time logs kept by their phones, students with high loneliness scores reported about 1 hour per day more than their logs showed, while students with low loneliness scores reported amounts close to their logs.\n\nTeam B recruited 200 students who each used social media for at least 2 hours per day. One hundred were randomly assigned to limit their use to 30 minutes per day for 3 weeks, and 100 were assigned to continue as usual. Use was defined by phone screen-time logs, and loneliness was measured with the same 20-item questionnaire at the start and at the end of the 3 weeks. Participants knew which group they were in. The two groups had similar loneliness scores at the start. Thirty participants in the limit group and five in the continue group withdrew before the end, and only those who finished were analyzed. Among those who finished, logged use averaged 75 minutes per day in the limit group and 150 minutes per day in the continue group. The change in loneliness did not differ between the groups, and Team B concluded that social media use has no effect on loneliness.\n\nA reviewer who compared the two reports noted that the teams had defined use in different ways, that neither team had recorded what students actually did on the platforms, and that each conclusion went beyond what its design could show. The reviewer added that the two sets of findings were not necessarily in conflict.",
    "questions": [
      {
        "question": "Which alternative explanation is left open by Team A's design but addressed by Team B's design?",
        "options": [
          "Students may have responded to knowing which group they were in.",
          "Students who withdrew may have differed from those who remained.",
          "Students may have exceeded the limit they were assigned to follow.",
          "Students who were already lonely may have sought out social media."
        ],
        "correctAnswer": 3,
        "explanation": "Team A measured use and loneliness at one time, so loneliness could have led to heavier use instead of the reverse. Team B assigned the level of use at random, so prior loneliness could not determine who used more. The other three options are weaknesses of Team B's experiment and do not apply to Team A's survey.",
        "skill": "research design: correlation, causation and directionality"
      },
      {
        "question": "The pattern of withdrawals in Team B's study most directly threatens:",
        "options": [
          "internal validity, because the analyzed groups may no longer be equivalent.",
          "external validity, because the sample included only college students.",
          "reliability, because loneliness was measured at two different times.",
          "construct validity, because use was taken from phone screen-time logs."
        ],
        "correctAnswer": 0,
        "explanation": "Thirty of 100 withdrew from the limit group but only 5 of 100 from the continue group, and only finishers were analyzed. Random assignment made the groups equivalent at the start, but unequal dropout can leave finishers who differ systematically, for example if those who felt worse under the limit quit. The all-student sample does limit generalization, but that is not a consequence of the withdrawals.",
        "skill": "research design: attrition and internal validity"
      },
      {
        "question": "The subsample finding about screen-time logs suggests that Team A's correlation was:",
        "options": [
          "weakened by random error in the reported hours.",
          "weakened by a restricted range of loneliness scores.",
          "inflated by reporting error that grew with loneliness.",
          "inflated by the large number of students surveyed."
        ],
        "correctAnswer": 2,
        "explanation": "Lonelier students overstated their use by about 1 hour per day while less lonely students reported accurately, so the error in the use measure was tied to the outcome. That pushes reported hours up exactly where loneliness is high and makes the correlation larger than one based on actual use. Random error would be unrelated to loneliness and would weaken a correlation, not create one.",
        "skill": "research design: operational definitions and measurement bias"
      },
      {
        "question": "Given the logged use among those who finished, which statement is the most that Team B's result could support?",
        "options": [
          "Cutting use to 30 minutes per day for 3 weeks does not change loneliness.",
          "Cutting use about in half for 3 weeks did not detectably change loneliness.",
          "Cutting use for any period of time has no effect on loneliness in students.",
          "Cutting use raises loneliness as often as it lowers loneliness in students."
        ],
        "correctAnswer": 1,
        "explanation": "The limit group averaged 75 minutes per day, not 30, against 150 minutes in the continue group, so the contrast actually tested was roughly a halving of use over 3 weeks. The 30-minute statement describes the assigned treatment, which most finishers did not follow, and the result says nothing about longer periods.",
        "skill": "research design: treatment fidelity and limits of inference"
      },
      {
        "question": "Which new finding would best reconcile the two teams' results?",
        "options": [
          "A repeat of Team A's survey at four other universities yields a similar correlation.",
          "Team B's finishers report that they enjoyed taking part in the study.",
          "Team B's continue group is found to include more first-year students.",
          "Team A's correlation disappears after controlling for social anxiety."
        ],
        "correctAnswer": 3,
        "explanation": "If social anxiety drives both heavier use and greater loneliness, Team A would observe a correlation of 0.30 even though changing use, as Team B did, would leave loneliness unchanged. A replication of the survey only confirms that the correlation exists and does nothing to explain why the experiment found no effect.",
        "skill": "research design: third variables"
      }
    ]
  }
]
