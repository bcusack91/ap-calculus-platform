import type { SAQItem } from '@/components/FullLengthPracticeExam'

/**
 * AP Physics 2 practice exam, form 2: Section II, 4 free-response questions (95 min).
 * Q1 Mathematical Routines, RC circuit (10) · Q2 Translation Between Representations, standing waves (12)
 * Q3 Experimental Design and Analysis, constant-volume gas thermometer (10)
 * Q4 Qualitative/Quantitative Translation, electron de Broglie wavelength (8)
 * Per-question points follow the official 10/12/10/8 split (College Board AP Physics 2 2025 scoring statistics).
 * One RubricPoint = one point.
 */

export const FRQS: SAQItem[] = [
  /* ============== Q1: Mathematical Routines (10) ============== */
  {
    type: 'saq',
    topic: 'frq-mathematical-routines-rc-circuit',
    prompt:
      '**FRQ 1: Mathematical Routines (10 points)**\n\nAn ideal battery of emf $\\varepsilon = 9.0$ V, a resistor $R = 30\\,\\text{k}\\Omega$, an uncharged capacitor $C = 100\\,\\mu\\text{F}$ and an open switch are connected in a single series loop. At $t = 0$ the switch is closed.',
    parts: [
      {
        letter: 'a',
        question: '(a) Calculate the current in the resistor immediately after the switch is closed.',
        rubric: [
          { id: 'a1', label: '1 pt: Uncharged capacitor has no potential difference', description: 'States or uses that at $t = 0$ the capacitor has $\\Delta V_C = Q/C = 0$, so the full 9.0 V is across the resistor (loop rule).' },
          { id: 'a2', label: '1 pt: Initial current with units', description: '$I_0 = \\varepsilon/R = 9.0/(3.0 \\times 10^4) = 3.0 \\times 10^{-4}$ A (0.30 mA).' },
        ],
      },
      {
        letter: 'b',
        question: '(b) Calculate the charge on the capacitor and the energy stored in it a long time after the switch is closed.',
        rubric: [
          { id: 'b1', label: '1 pt: Final charge', description: 'With no current, $\\Delta V_R = 0$ and $\\Delta V_C = 9.0$ V, so $Q = C\\Delta V = (100 \\times 10^{-6})(9.0) = 9.0 \\times 10^{-4}$ C.' },
          { id: 'b2', label: '1 pt: Stored energy', description: '$U_C = \\tfrac{1}{2}C(\\Delta V)^2 = \\tfrac{1}{2}(100 \\times 10^{-6})(9.0)^2 = 4.05 \\times 10^{-3}$ J (accept $4.0$ to $4.1 \\times 10^{-3}$ J, or a value consistent with the charge in the first point).' },
        ],
      },
      {
        letter: 'c',
        question: '(c) Calculate the total energy supplied by the battery while the capacitor charges, and the total energy dissipated in the resistor.',
        rubric: [
          { id: 'c1', label: '1 pt: Energy from the battery', description: 'All the charge moves through the full emf: $E_{batt} = Q\\varepsilon = (9.0 \\times 10^{-4})(9.0) = 8.1 \\times 10^{-3}$ J.' },
          { id: 'c2', label: '1 pt: Energy dissipated in the resistor', description: 'Conservation of energy: $8.1 \\times 10^{-3} - 4.05 \\times 10^{-3} = 4.05 \\times 10^{-3}$ J, half of the battery\'s output (consistent answers from (b) earn the point).' },
        ],
      },
      {
        letter: 'd',
        question: '(d) Calculate the current in the circuit at the instant the charge on the capacitor is $6.0 \\times 10^{-4}$ C.',
        rubric: [
          { id: 'd1', label: '1 pt: Loop rule with the capacitor voltage', description: '$\\Delta V_C = Q/C = 6.0$ V, so $\\Delta V_R = 9.0 - 6.0 = 3.0$ V.' },
          { id: 'd2', label: '1 pt: Current with units', description: '$I = 3.0/(3.0 \\times 10^4) = 1.0 \\times 10^{-4}$ A.' },
        ],
      },
      {
        letter: 'e',
        question: '(e) The capacitor is discharged and the experiment is repeated with a second, identical, uncharged $100\\,\\mu\\text{F}$ capacitor added in series with the first. Calculate the new time constant of the circuit and the final charge on each capacitor.',
        rubric: [
          { id: 'e1', label: '1 pt: Equivalent capacitance and time constant', description: '$1/C_{eq} = 1/100 + 1/100$, so $C_{eq} = 50\\,\\mu\\text{F}$ and $\\tau = RC_{eq} = (3.0 \\times 10^4)(50 \\times 10^{-6}) = 1.5$ s (half the original 3.0 s).' },
          { id: 'e2', label: '1 pt: Final charge on each capacitor', description: '$Q = C_{eq}\\varepsilon = (50 \\times 10^{-6})(9.0) = 4.5 \\times 10^{-4}$ C, the same on each capacitor because they are in series (each has 4.5 V across it).' },
        ],
      },
    ],
    sampleResponse:
      '(a) The capacitor starts uncharged, so $\\Delta V_C = 0$ and the loop rule puts all 9.0 V across the resistor: $I_0 = 9.0/30\\,000 = 3.0 \\times 10^{-4}$ A.\n\n(b) After a long time the current is zero, so the resistor has no potential difference and the capacitor has 9.0 V. $Q = C\\Delta V = (100 \\times 10^{-6})(9.0) = 9.0 \\times 10^{-4}$ C, and $U = \\tfrac{1}{2}C(\\Delta V)^2 = 4.05 \\times 10^{-3}$ J.\n\n(c) Every coulomb that flows is pushed through the full 9.0 V by the battery, so the battery supplies $Q\\varepsilon = 8.1 \\times 10^{-3}$ J. The capacitor keeps $4.05 \\times 10^{-3}$ J, so the resistor dissipates the other $4.05 \\times 10^{-3}$ J.\n\n(d) $\\Delta V_C = Q/C = 6.0 \\times 10^{-4}/(100 \\times 10^{-6}) = 6.0$ V, leaving 3.0 V across the resistor: $I = 3.0/30\\,000 = 1.0 \\times 10^{-4}$ A.\n\n(e) Two equal capacitors in series give $C_{eq} = 50\\,\\mu\\text{F}$, so $\\tau = RC_{eq} = 1.5$ s. The final charge is $Q = C_{eq}\\varepsilon = 4.5 \\times 10^{-4}$ C on each capacitor, with 4.5 V across each.',
  },

  /* ============== Q2: Translation Between Representations (12) ============== */
  {
    type: 'saq',
    topic: 'frq-translation-standing-waves',
    prompt:
      '**FRQ 2: Translation Between Representations (12 points)**\n\nA string is stretched between two fixed supports. A movable bridge presses firmly on the string and holds it still at that point, so the length $L$ of the vibrating section, between the bridge and one support, can be changed. The tension in the string stays the same for every length, and transverse waves travel along the string at speed $v$.',
    parts: [
      {
        letter: 'a',
        question:
          '(a) The vibrating section of the string oscillates in its third harmonic. Sketch, or describe precisely, the shape of the string at an instant of maximum displacement. Mark each node with N and each antinode with A, and give the position of each antinode, measured from the bridge, as a fraction of $L$.',
        rubric: [
          { id: 'a1', label: '1 pt: Three loops', description: 'The pattern shows three half-wavelength loops filling the length $L$, with adjacent loops displaced to opposite sides of the equilibrium line.' },
          { id: 'a2', label: '1 pt: Nodes and antinodes', description: 'Four nodes (at $0$, $L/3$, $2L/3$ and $L$, including both fixed ends) and three antinodes at $L/6$, $L/2$ and $5L/6$, correctly labeled.' },
        ],
      },
      {
        letter: 'b',
        question: '(b) Derive an expression for the frequency $f_n$ of the $n$th harmonic of the vibrating section in terms of $n$, $L$, $v$ and physical constants, as appropriate.',
        rubric: [
          { id: 'b1', label: '1 pt: Wavelength from the boundary conditions', description: 'Nodes at both ends require a whole number of half-wavelengths: $L = n\\lambda_n/2$, so $\\lambda_n = 2L/n$.' },
          { id: 'b2', label: '1 pt: Frequency expression', description: 'Uses $v = f\\lambda$ to obtain $f_n = \\dfrac{nv}{2L}$.' },
        ],
      },
      {
        letter: 'c',
        question:
          '(c) A student moves the bridge to change $L$ and measures the fundamental frequency $f_1$ for each length.\n\n| $L$ (m) | 0.30 | 0.40 | 0.50 | 0.60 | 0.75 |\n|---|---|---|---|---|---|\n| $f_1$ (Hz) | 335 | 248 | 202 | 166 | 134 |\n\nIndicate quantities that could be graphed to give a straight line that can be used to determine $v$. Make a table of any values you calculate, plot the data on labeled axes with scales, and draw a best-fit line.',
        rubric: [
          { id: 'c1', label: '1 pt: Linearizing choice', description: 'Graphs $f_1$ against $1/L$ (or $1/f_1$ against $L$, or $L$ against $1/f_1$). Graphing $f_1$ against $L$ does not earn this point.' },
          { id: 'c2', label: '1 pt: Correct plotted values', description: 'Calculated values are correct, for example $1/L$ = 3.33, 2.50, 2.00, 1.67 and 1.33 $\\text{m}^{-1}$, and are plotted on axes labeled with quantities and units and with linear scales that use most of the grid.' },
          { id: 'c3', label: '1 pt: Best-fit line', description: 'A single straight line with points on both sides of it, passing close to the origin; it is not drawn point to point.' },
        ],
      },
      {
        letter: 'd',
        question: '(d) Using your graph, calculate the speed $v$ of waves on the string.',
        rubric: [
          { id: 'd1', label: '1 pt: Relates the slope to v', description: 'Uses the expression from (b) with $n = 1$: $f_1 = \\dfrac{v}{2}\\cdot\\dfrac{1}{L}$, so the slope of $f_1$ versus $1/L$ is $v/2$ (or the slope of $1/f_1$ versus $L$ is $2/v$). The slope must be found from two points on the best-fit line, not from a single data point.' },
          { id: 'd2', label: '1 pt: Speed with units', description: 'Slope about $100\\,\\text{m/s}$, so $v \\approx 200$ m/s (accept 190 to 210 m/s, or a value consistent with the student\'s line).' },
        ],
      },
      {
        letter: 'e',
        question:
          '(e) The student increases the tension in the string, which increases the wave speed to 250 m/s, and repeats the experiment.\n\n(i) Predict how a new best-fit line on your graph from (c) would compare with the original line. Justify your answer using your expression from (b).\n\n(ii) The bridge is set so that $L = 0.50$ m. Can the vibrating section, under the new tension, have a standing wave at 300 Hz? Justify your answer.',
        rubric: [
          { id: 'e1', label: '1 pt: New line', description: 'The new line is steeper (greater slope) and still passes through the origin. (For $1/f_1$ against $L$: a smaller slope, still through the origin.)' },
          { id: 'e2', label: '1 pt: Justification from the expression', description: 'From $f_1 = v/(2L)$, $f_1$ is still proportional to $1/L$ (no intercept), with slope $v/2$ that grows from about 100 to 125 m/s as $v$ increases.' },
          { id: 'e3', label: '1 pt: The 300 Hz check', description: 'No: with $v = 250$ m/s and $L = 0.50$ m, $f_n = n(250)/(1.00) = 250n$ Hz, so the allowed frequencies are 250 Hz, 500 Hz, 750 Hz, and so on; 300 Hz is not a whole-number multiple of 250 Hz.' },
        ],
      },
    ],
    sampleResponse:
      '(a) The string forms three loops. Nodes (N) are at $0$, $L/3$, $2L/3$ and $L$; antinodes (A) are at $L/6$, $L/2$ and $5L/6$. At the instant shown, the outer two loops bulge up and the middle loop bulges down.\n\n(b) The ends are nodes, so $n$ half-wavelengths fit in the length: $L = n\\lambda_n/2$, so $\\lambda_n = 2L/n$. With $v = f\\lambda$, $f_n = nv/(2L)$.\n\n(c) Graph $f_1$ against $1/L$. Values of $1/L$: 3.33, 2.50, 2.00, 1.67, 1.33 $\\text{m}^{-1}$, paired with 335, 248, 202, 166, 134 Hz. The points lie on a straight line through the origin.\n\n(d) Two points on the best-fit line, (1.00, 100) and (3.00, 300), give a slope of 100 m/s. Since $f_1 = (v/2)(1/L)$, the slope is $v/2$, so $v = 200$ m/s.\n\n(e)(i) The new line is steeper and still passes through the origin. With $f_1 = (v/2)(1/L)$, $f_1$ is still proportional to $1/L$, but the slope $v/2$ rises from 100 m/s to 125 m/s.\n\n(ii) No. For $L = 0.50$ m and $v = 250$ m/s, $f_n = 250n$ Hz: 250, 500, 750 Hz and so on. 300 Hz is not one of them.',
  },

  /* ============== Q3: Experimental Design and Analysis (10) ============== */
  {
    type: 'saq',
    topic: 'frq-experimental-design-gas-thermometer',
    prompt:
      '**FRQ 3: Experimental Design and Analysis (10 points)**\n\nA student wants to estimate the Celsius temperature of absolute zero and the amount of air inside a sealed, rigid metal sphere with an internal volume of $1.00 \\times 10^{-3}\\,\\text{m}^3$. A pressure gauge that reads the absolute pressure of the air is permanently attached to the sphere. The student also has a thermometer, a large beaker, a hot plate, ice and water. Treat the air as an ideal gas.',
    parts: [
      {
        letter: 'a',
        question: '(a) Describe a procedure the student could use to collect the data needed. Include enough detail that another student could repeat the experiment.',
        rubric: [
          { id: 'a1', label: '1 pt: Measures pressure and temperature at equilibrium', description: 'Submerges the sphere in a water bath, measures the bath temperature with the thermometer, and records the gauge pressure only after the reading stops changing, so the air is in thermal equilibrium with the water.' },
          { id: 'a2', label: '1 pt: Varies the temperature over a range', description: 'Repeats for at least five different bath temperatures spread over a wide range (for example ice water near 0 °C up to near boiling, using the hot plate), keeping the sphere sealed so the amount of air and its volume do not change.' },
        ],
      },
      {
        letter: 'b',
        question:
          '(b) The student collects the following data.\n\n| $T$ (°C) | 0 | 20 | 40 | 60 | 80 |\n|---|---|---|---|---|---|\n| $P$ (kPa) | 101.2 | 108.8 | 116.0 | 123.6 | 130.8 |\n\nPlot the data on a graph of pressure versus Celsius temperature, with labeled axes and scales, and draw a best-fit line.',
        rubric: [
          { id: 'b1', label: '1 pt: Plotted points', description: 'All five points are plotted correctly on axes labeled with quantities and units, using linear scales. A temperature axis that extends far enough to the left to show the extrapolation in (c) is good practice but not required.' },
          { id: 'b2', label: '1 pt: Best-fit line', description: 'A single straight line that follows the trend of the data, not drawn point to point.' },
        ],
      },
      {
        letter: 'c',
        question: '(c) Using your best-fit line, determine the Celsius temperature at which the pressure of the air would be zero. Show your work.',
        rubric: [
          { id: 'c1', label: '1 pt: Extrapolation method', description: 'Finds the slope from two points on the line (about 0.37 kPa/°C) and the intercept at 0 °C (about 101 kPa), and sets $P = 0$ in the line\'s equation, or extends the line to $P = 0$.' },
          { id: 'c2', label: '1 pt: Value', description: '$T = -101.2/0.370 \\approx -273$ °C (accept $-255$ °C to $-290$ °C, or a value consistent with the student\'s line).' },
        ],
      },
      {
        letter: 'd',
        question: '(d) Calculate the number of moles of air in the sphere.',
        rubric: [
          { id: 'd1', label: '1 pt: Ideal gas law with absolute temperature', description: 'Uses $PV = nRT$ with $T$ in kelvins (for example 101.2 kPa at 273 K), or uses the slope: $\\Delta P/\\Delta T = nR/V$.' },
          { id: 'd2', label: '1 pt: Number of moles', description: '$n = \\dfrac{(1.012 \\times 10^5)(1.00 \\times 10^{-3})}{(8.31)(273)} \\approx 0.045$ mol (accept 0.043 to 0.047 mol, or a value consistent with the student\'s slope or line).' },
        ],
      },
      {
        letter: 'e',
        question:
          '(e) Although it is rigid, the metal sphere actually expands very slightly as it is heated; its volume is $1.00 \\times 10^{-3}\\,\\text{m}^3$ at 0 °C. Explain how this affects the slope of the student\'s graph, and state whether the value found in (c) is therefore more negative than, less negative than, or equal to the value the student would find if the sphere did not expand.',
        rubric: [
          { id: 'e1', label: '1 pt: Effect on the slope', description: 'As the temperature rises, the volume of the air also increases, so the pressure rises less than it would at constant volume ($P = nRT/V$ with larger $V$); the measured slope is smaller.' },
          { id: 'e2', label: '1 pt: Direction of the error', description: 'With a smaller slope and nearly the same pressure near 0 °C, the line reaches $P = 0$ farther to the left: the value found is more negative than the value without expansion.' },
        ],
      },
    ],
    sampleResponse:
      '(a) Put ice and water in the beaker and submerge the sphere completely. Stir, wait until the gauge reading stops changing, then record the thermometer reading and the pressure. Heat the water on the hot plate in steps of about 20 °C up to about 80 °C, each time waiting for the readings to settle before recording. The sphere stays sealed, so the amount of air and its volume stay fixed.\n\n(b) The five points lie close to a straight line rising from about 101 kPa at 0 °C to about 131 kPa at 80 °C; the best-fit line passes through or very near all of them.\n\n(c) Using the points (0, 101.2) and (80, 130.8) on the line, the slope is $29.6/80 = 0.370$ kPa/°C. Setting $P = 101.2 + 0.370T = 0$ gives $T = -273$ °C.\n\n(d) At 0 °C = 273 K, $n = PV/(RT) = (1.012 \\times 10^5)(1.00 \\times 10^{-3})/(8.31 \\times 273) = 0.045$ mol. (The slope gives the same: $n = (370\\,\\text{Pa/K})(1.00 \\times 10^{-3})/8.31 = 0.045$ mol.)\n\n(e) When the sphere expands, the air\'s volume grows with temperature, so $P = nRT/V$ increases less than it would at fixed volume and the slope is smaller. A shallower line through nearly the same point at 0 °C reaches zero pressure farther to the left, so the student\'s estimate of absolute zero is lower (more negative) than it would be with a sphere that did not expand.',
  },

  /* ============== Q4: Qualitative/Quantitative Translation (8) ============== */
  {
    type: 'saq',
    topic: 'frq-qualitative-quantitative-de-broglie',
    prompt:
      '**FRQ 4: Qualitative/Quantitative Translation (8 points)**\n\nIn an electron diffraction tube, electrons of mass $m$ and charge magnitude $e$ start from rest and are accelerated through a potential difference $\\Delta V$. They then pass through a thin layer of crystal and form a pattern of bright rings on a screen. The rings appear because each electron has a de Broglie wavelength.',
    parts: [
      {
        letter: 'a',
        question:
          '(a) The potential difference $\\Delta V$ is increased. Without deriving or using equations (relationships stated in words are fine), explain how the de Broglie wavelength of the electrons changes.',
        rubric: [
          { id: 'a1', label: '1 pt: Direction', description: 'States that the de Broglie wavelength decreases.' },
          { id: 'a2', label: '1 pt: Reasoning chain', description: 'A larger potential difference does more work on each electron, giving it more kinetic energy and so a greater speed and momentum; the de Broglie wavelength is inversely related to momentum, so it is shorter.' },
        ],
      },
      {
        letter: 'b',
        question: '(b) Derive an expression for the de Broglie wavelength $\\lambda$ of the electrons in terms of $\\Delta V$, $m$, $e$ and physical constants, as appropriate.',
        rubric: [
          { id: 'b1', label: '1 pt: Energy conservation', description: 'The electric potential energy lost becomes kinetic energy: $e\\Delta V = \\tfrac{1}{2}mv^2$ (or $e\\Delta V = p^2/2m$).' },
          { id: 'b2', label: '1 pt: Momentum', description: '$p = mv = \\sqrt{2me\\Delta V}$.' },
          { id: 'b3', label: '1 pt: Wavelength expression', description: 'Uses $\\lambda = h/p$ to obtain $\\lambda = \\dfrac{h}{\\sqrt{2me\\Delta V}}$.' },
        ],
      },
      {
        letter: 'c',
        question:
          '(c) A student claims that doubling $\\Delta V$ will halve the de Broglie wavelength. Use your expression from (b) to evaluate the claim, and explain whether your expression is consistent with your reasoning in (a).',
        rubric: [
          { id: 'c1', label: '1 pt: Evaluates the claim', description: 'Since $\\lambda \\propto 1/\\sqrt{\\Delta V}$, doubling $\\Delta V$ multiplies $\\lambda$ by $1/\\sqrt{2} \\approx 0.71$, so the claim is incorrect.' },
          { id: 'c2', label: '1 pt: Consistency', description: 'The expression is consistent with (a): $\\Delta V$ is in the denominator, so increasing it decreases $\\lambda$.' },
        ],
      },
      {
        letter: 'd',
        question:
          '(d) Calculate the de Broglie wavelength of the electrons when $\\Delta V = 150$ V. Use $m = 9.11 \\times 10^{-31}$ kg, $e = 1.60 \\times 10^{-19}$ C and $h = 6.63 \\times 10^{-34}\\,\\text{J·s}$.',
        rubric: [
          { id: 'd1', label: '1 pt: Wavelength', description: '$\\lambda = \\dfrac{6.63 \\times 10^{-34}}{\\sqrt{2(9.11 \\times 10^{-31})(1.60 \\times 10^{-19})(150)}} = \\dfrac{6.63 \\times 10^{-34}}{6.61 \\times 10^{-24}} \\approx 1.0 \\times 10^{-10}$ m (0.10 nm).' },
        ],
      },
    ],
    sampleResponse:
      '(a) The wavelength decreases. A larger potential difference does more work on each electron, so the electrons leave the gun with more kinetic energy, which means a greater speed and a greater momentum. A particle\'s de Broglie wavelength gets shorter as its momentum gets larger.\n\n(b) Energy conservation: $e\\Delta V = \\tfrac{1}{2}mv^2$, so $v = \\sqrt{2e\\Delta V/m}$ and $p = mv = \\sqrt{2me\\Delta V}$. Then $\\lambda = h/p = h/\\sqrt{2me\\Delta V}$.\n\n(c) The claim is wrong. $\\lambda$ is proportional to $1/\\sqrt{\\Delta V}$, so doubling $\\Delta V$ divides $\\lambda$ by $\\sqrt{2}$, to about 71% of its original value, not 50%. This agrees with (a): $\\Delta V$ appears in the denominator, so a larger $\\Delta V$ gives a shorter wavelength.\n\n(d) $p = \\sqrt{2(9.11 \\times 10^{-31})(1.60 \\times 10^{-19})(150)} = 6.61 \\times 10^{-24}$ kg·m/s, so $\\lambda = 6.63 \\times 10^{-34}/6.61 \\times 10^{-24} \\approx 1.0 \\times 10^{-10}$ m, about the spacing of atoms in a crystal, which is why the crystal produces a diffraction pattern.',
  },
]
