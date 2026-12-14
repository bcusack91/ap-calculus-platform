import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part 3 of the mcat-es3 video deck
 * (`mcat-es3`), keyed by the card's exact front text (the card's first
 * question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  // Video 5
  [r`What symbols stand for the potential difference and the plate separation in $E = \Delta V/d$, and what are their SI units?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A uniform field of 400 V/m fills the 0.50 m gap between two large plates. In E = ΔV/d, what is ΔV here, and what does it stand for?`,
        options: [
          r`ΔV = 800 V, the potential difference across the gap`,
          r`ΔV = 200 V, the potential difference across the gap`,
          r`ΔV = 200 V/m, the potential difference across the gap`,
          r`ΔV = 200 C, the difference in charge between the plates`,
        ],
        correctAnswer: 1,
        explanation: r`Rearranging E = ΔV/d gives ΔV = Ed = (400 V/m)(0.50 m) = 200 V, the potential difference between the plates, measured in volts. 800 V divides the field by the gap instead of multiplying. Writing 200 V/m gives ΔV the unit of a field, and ΔV is a difference in potential, not in charge.`,
      },
      {
        question: r`A student writes four statements about the symbols in E = ΔV/d for a pair of parallel plates. Which statement is incorrect?`,
        options: [
          r`d is the gap between the plates, in meters`,
          r`ΔV is the potential difference, in volts`,
          r`E can also be written in newtons per coulomb`,
          r`E is the field strength, in volt-meters (V·m)`,
        ],
        correctAnswer: 3,
        explanation: r`Dividing volts by meters gives E in volts per meter (V/m), not volt-meters, so the statement with V·m is the incorrect one. The gap d is in meters and ΔV, the potential difference, is in volts. Since 1 V/m = 1 N/C, writing E in newtons per coulomb is also correct.`,
      },
    ],
  },
  [r`What is an equipotential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A probe reads 30 V at point P in the space around some fixed charges. Which other points must also read 30 V?`,
        options: [
          r`Every point on the field line through P`,
          r`Every point the same distance from P`,
          r`Every point on the equipotential through P`,
          r`Every point where the field equals the field at P`,
        ],
        correctAnswer: 2,
        explanation: r`An equipotential is the set of points that share one potential, so every point on the equipotential through P reads 30 V, just as every point on a contour line has the same height. Along a field line the potential changes, falling in the direction of the field. Equal distance from P or an equal field strength does not mean an equal potential.`,
      },
      {
        question: r`Around a lone point charge, which shape is the full set of points that share one potential, in three dimensions?`,
        options: [
          r`A sphere centered on the charge`,
          r`A circle in one plane around the charge`,
          r`A straight line running out from the charge`,
          r`A cone with its tip at the charge`,
        ],
        correctAnswer: 0,
        explanation: r`An equipotential is a surface: around a point charge every point at the same distance r has the same V, so the set is a sphere centered on the charge. A circle is how that sphere looks when drawn on a flat diagram. A straight line running outward is a field line, along which V changes, and a cone holds points at many different distances.`,
      },
    ],
  },
  [r`How much work does it take to move a charge along an equipotential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A small charge is moved slowly from point A to point B along a 0.40 m path through a strong field, and the electric field does no work on it at all. What does this tell you about A and B?`,
        options: [
          r`A and B lie 0.40 m apart along a field line`,
          r`The field must be zero all along the path`,
          r`The charge carried must have been zero`,
          r`A and B are at the same potential`,
        ],
        correctAnswer: 3,
        explanation: r`The field's work is W = −qΔV, so with a nonzero charge, zero work means ΔV = 0: A and B are on the same equipotential, whatever the field strength. Points 0.40 m apart along a field line would differ in potential, so the field would do work. The field was stated to be strong, and the charge is not zero.`,
      },
      {
        question: r`On a potential map, a proton makes three trips. Trip 1 goes 0.30 m along the 80 V line. Trip 2 goes from the 80 V line to the 60 V line. Trip 3 goes from the 80 V line to the 60 V line and back to the 80 V line by another way. On which trips does the field do zero net work?`,
        options: [r`Trip 1 only`, r`Trips 1 and 3 only`, r`Trips 1 and 2 only`, r`All three trips`],
        correctAnswer: 1,
        explanation: r`The field's net work is −qΔV, so it is zero whenever the start and end potentials match: trip 1 stays on the 80 V line, and trip 3 ends on the line where it began. Trip 2 drops 20 V, so the field does positive work on the proton. Leaving out trip 3 misses that only the start and end matter, and including trip 2 ignores its change in potential.`,
      },
    ],
  },
  [r`At what angle do field lines cross equipotentials, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student claims that a field line can cross an equipotential at 30°. Which argument shows that this is impossible?`,
        options: [
          r`A field part along the line would do work, yet ΔV = 0 there`,
          r`Field lines and equipotentials must run parallel everywhere`,
          r`Field lines can never touch an equipotential at any angle`,
          r`The field must be zero wherever it meets an equipotential`,
        ],
        correctAnswer: 0,
        explanation: r`If a field line crossed at 30°, the field would have a part along the equipotential, and moving a charge along it would take work, but W = −qΔV = 0 there because ΔV = 0. So the field must cross at right angles. Running parallel is the common trap, field lines do cross equipotentials everywhere, and the field need not be zero where they meet.`,
      },
      {
        question: r`A uniform electric field points due east across a flat region. Which way do the equipotential lines on a map of the region run?`,
        options: [
          r`East–west, parallel to the field`,
          r`Northeast–southwest, at 45° to the field`,
          r`North–south, at right angles to the field`,
          r`Northwest–southeast, at 45° to the field`,
        ],
        correctAnswer: 2,
        explanation: r`Equipotentials cross field lines at right angles, so with the field pointing east they run north–south, with the potential falling from one line to the next toward the east. Lines running east–west would lie along the field, the common trap. Lines at 45° would leave a part of the field along them, so moving a charge along one would take work.`,
      },
    ],
  },
  [r`Which way does the electric field point relative to the potential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a region the electric field points due north. Point A is 1.0 m due south of point B. Which point is at the higher potential?`,
        options: [
          r`B, because E points from low V toward high V`,
          r`A, because E points from high V toward low V`,
          r`Neither, because a field line is an equipotential`,
          r`A, but only if a positive charge is placed there`,
        ],
        correctAnswer: 1,
        explanation: r`The field points from high potential toward low potential, so moving north along the field the potential falls, and A, to the south, is higher. Choosing B reverses the rule, the common trap. A field line is not an equipotential, since V changes along it, and the potential at a point does not depend on whether a test charge is placed there.`,
      },
      {
        question: r`Four probes each sit 1.0 cm from point P. The one to the northeast reads 90 V, the one to the southwest reads 10 V, and those to the northwest and southeast read 50 V each. Which way does the field at P point?`,
        options: [r`Toward the northeast`, r`Toward the northwest`, r`Toward the southeast`, r`Toward the southwest`],
        correctAnswer: 3,
        explanation: r`The northwest and southeast probes share 50 V, so the equipotential through P runs northwest–southeast, and the field crosses it at right angles. It points from high V to low V, from the 90 V reading toward the 10 V reading, so toward the southwest. Northeast points toward higher V, and northwest or southeast would run along the equipotential.`,
      },
    ],
  },
  [r`Write the link between the field strength and the change in potential.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Near the ground in fair weather the atmospheric electric field is about 150 V/m, roughly uniform and vertical. About how much does the potential differ between a person's feet and a point 1.8 m above them, at head height?`,
        options: [r`83 V`, r`0.012 V`, r`270 V`, r`152 V`],
        correctAnswer: 2,
        explanation: r`Rearranging |E| = |ΔV/Δr| gives |ΔV| = EΔr = (150 V/m)(1.8 m) = 270 V. 83 V divides the field by the height, and 0.012 V divides the height by the field. 152 V adds the two numbers instead of multiplying them.`,
      },
      {
        question: r`Inside an electrostatic air cleaner the field is a uniform 5000 V/m. Over what distance along the field does the potential fall by 60 V?`,
        options: [r`1.2 cm`, r`12 cm`, r`83 m`, r`3.0 × 10⁵ m`],
        correctAnswer: 0,
        explanation: r`Rearranging |E| = |ΔV/Δr| gives Δr = ΔV/E = 60 V ÷ 5000 V/m = 0.012 m = 1.2 cm. 12 cm slips a power of ten in the division. 83 m divides the field by the voltage, and 3.0 × 10⁵ m multiplies the two.`,
      },
      {
        question: r`A probe moved 2.0 mm along a field line in a gel finds that the potential drops by 0.50 V. What is the field strength in the gel?`,
        options: [r`0.25 V/m`, r`25 V/m`, r`1.0 × 10⁻³ V/m`, r`250 V/m`],
        correctAnswer: 3,
        explanation: r`Convert first: 2.0 mm = 0.0020 m, so |E| = 0.50 V ÷ 0.0020 m = 250 V/m. 0.25 V/m leaves the distance in millimeters, and 25 V/m converts 2.0 mm as if it were 2.0 cm. 1.0 × 10⁻³ V/m multiplies the voltage by the distance.`,
      },
      {
        question: r`Between two charged grids in a lab, the potential changes by 90 V over 0.30 m along the field. In a second region it changes by 180 V over 0.90 m. How does the field strength E₂ in the second region compare with E₁ in the first?`,
        options: [r`E₂ is 3/2 of E₁`, r`E₂ is 2/3 of E₁`, r`E₂ is twice E₁`, r`E₂ is 6 times E₁`],
        correctAnswer: 1,
        explanation: r`E₁ = 90 V ÷ 0.30 m = 300 V/m and E₂ = 180 V ÷ 0.90 m = 200 V/m, so E₂ is 2/3 of E₁. 3/2 flips the ratio. Twice comes from comparing the voltages alone, and 6 times multiplies by the distance ratio instead of dividing by it.`,
      },
      {
        question: r`Moving 0.25 m straight against the field in a region, the potential rises steadily from −30 V to +20 V. What is the field strength there?`,
        options: [r`200 V/m`, r`40 V/m`, r`120 V/m`, r`12.5 V/m`],
        correctAnswer: 0,
        explanation: r`The change is +20 V − (−30 V) = 50 V, so |E| = |ΔV/Δr| = 50 V ÷ 0.25 m = 200 V/m. 40 V/m uses 30 − 20 = 10 V, losing the sign of −30 V. 120 V/m divides a single reading by the distance, and 12.5 V/m multiplies the change by the distance.`,
      },
      {
        question: r`Near the surface of a charged dome, two points 1.0 cm apart along a field line differ in potential by 3.0 kV. Estimate the field strength there.`,
        options: [r`3.0 × 10³ V/m`, r`3.0 × 10² V/m`, r`3.0 × 10⁵ V/m`, r`3.0 × 10⁷ V/m`],
        correctAnswer: 2,
        explanation: r`Convert both: 3.0 kV = 3000 V and 1.0 cm = 0.010 m, so |E| = 3000 V ÷ 0.010 m = 3.0 × 10⁵ V/m. 3.0 × 10³ V/m leaves the distance in centimeters, and 3.0 × 10² V/m converts the distance but leaves the voltage in kilovolts. 3.0 × 10⁷ V/m treats 1.0 cm as 0.10 mm.`,
      },
    ],
  },
  [r`What does the spacing of equipotentials drawn at equal steps tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On an equipotential map drawn at equal 10 V steps, the electric field is known to be strongest in region R. What do the lines look like in region R?`,
        options: [
          r`Closer together than anywhere else on the map`,
          r`Farther apart than anywhere else on the map`,
          r`Labeled with the highest potentials on the map`,
          r`Running parallel to the field lines in that region`,
        ],
        correctAnswer: 0,
        explanation: r`With equal steps between lines, the field strength is the step divided by the spacing, so the strongest field is where the lines are closest together, like the steepest part of a hill on a contour map. Wide spacing means a weak field. The labels themselves say nothing about the field, and equipotentials always cross field lines at right angles.`,
      },
      {
        question: r`The voltage between two electrodes is doubled, and the map of the region is redrawn with the same 10 V step between lines. What happens to the spacing of the lines between the electrodes?`,
        options: [
          r`Twice as far apart, since the field is twice as strong`,
          r`Unchanged, since the step between lines is still 10 V`,
          r`Half as far apart, since the field is twice as strong`,
          r`Half as far apart, since the field is half as strong`,
        ],
        correctAnswer: 2,
        explanation: r`Doubling the voltage doubles the field everywhere between the electrodes, so each 10 V step is crossed in half the distance and the lines sit half as far apart. Wider spacing would mean a weaker field, not a stronger one. Keeping the same step does not keep the spacing, and the field gets stronger, not weaker.`,
      },
    ],
  },
  [r`Does a large potential at a point mean a large electric field there?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Every equipotential on a map is relabeled by adding 500 V, so the 20 V line becomes 520 V, and so on. What happens to the electric field at each point on the map?`,
        options: [
          r`It rises by 500 V/m at every point on the map`,
          r`It rises in proportion to each line's new label`,
          r`It drops, since each line's potential is higher`,
          r`It stays the same at every point on the map`,
        ],
        correctAnswer: 3,
        explanation: r`The field depends only on how fast V changes from place to place, and adding the same 500 V to every line leaves every difference, and every spacing, unchanged. So the field is the same everywhere. A higher potential is not a stronger field, so the field neither rises by 500 V/m nor in proportion to the labels, and it does not drop either.`,
      },
      {
        question: r`Throughout the inside of a sealed box, a probe gives the same reading of −300 V wherever it is placed. What is the electric field inside the box?`,
        options: [
          r`300 V/m, since the potential there is 300 V in size`,
          r`Zero, since V does not change anywhere inside it`,
          r`−300 V/m, since the potential there is negative`,
          r`Unknown, without the distance to where V = 0`,
        ],
        correctAnswer: 1,
        explanation: r`The field is set by the change in potential per meter, and V is the same everywhere inside, so E = 0 inside the box, however large or negative V is. Reading 300 V/m or −300 V/m off the value of V is the trap of linking a large potential to a large field. No distance to a zero point is needed, because only changes in V matter.`,
      },
    ],
  },
  [r`Why is 1 V/m the same as 1 N/C?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A charge of 2.0 μC feels an electric force of 6.0 × 10⁻³ N. A data table records field strengths in V/m. What value goes in the table?`,
        options: [
          r`30 V/m, since 1 N/C is 0.01 V/m`,
          r`3.0 × 10⁶ V/m, since 1 N/C is 1000 V/m`,
          r`3000 V/m, since 1 N/C is the same as 1 V/m`,
          r`3000 V·m, since a volt-meter equals 1 N/C`,
        ],
        correctAnswer: 2,
        explanation: r`E = F/q = 6.0 × 10⁻³ N ÷ 2.0 × 10⁻⁶ C = 3000 N/C, and since V/m = J/(C·m) = N/C, that is 3000 V/m with no change of number. The answers with 30 or 3.0 × 10⁶ invent a conversion factor between two names for the same unit. A volt-meter is not a unit of field.`,
      },
      {
        question: r`Working with volts, joules, newtons and coulombs, which of these unit equalities is FALSE?`,
        options: [r`1 V/m = 1 N·m/C`, r`1 V/m = 1 J/(C·m)`, r`1 V/m = 1 N/C`, r`1 V = 1 J/C`],
        correctAnswer: 0,
        explanation: r`A volt is a joule per coulomb, 1 V = 1 J/C, so 1 V/m = 1 J/(C·m), and with 1 J = 1 N·m that becomes 1 N/C. A newton-meter per coulomb, N·m/C, is a joule per coulomb, which is a volt, not a volt per meter, so that equality is false. The other three are true.`,
      },
    ],
  },
  [r`What is the electric field between two large parallel plates?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An ion-beam steering unit needs a field of 1.5 × 10⁴ V/m between two large parallel plates 0.020 m apart. What potential difference must be applied across them?`,
        options: [r`30 V`, r`7.5 × 10⁵ V`, r`1.3 × 10⁻⁶ V`, r`300 V`],
        correctAnswer: 3,
        explanation: r`Rearranging E = ΔV/d gives ΔV = Ed = (1.5 × 10⁴ V/m)(0.020 m) = 300 V. 30 V slips a power of ten in the product. 7.5 × 10⁵ V divides the field by the gap, and 1.3 × 10⁻⁶ V divides the gap by the field.`,
      },
      {
        question: r`A 600 V supply drives a pair of deflection electrodes, and the uniform field between them must be 2.0 × 10⁴ V/m. What gap should separate the electrodes?`,
        options: [r`0.30 m`, r`0.030 m`, r`33 m`, r`0.0030 m`],
        correctAnswer: 1,
        explanation: r`Rearranging E = ΔV/d gives d = ΔV/E = 600 V ÷ 2.0 × 10⁴ V/m = 0.030 m, or 3.0 cm. 0.30 m and 0.0030 m slip a power of ten. 33 m divides the field by the voltage instead.`,
      },
      {
        question: r`In a capacitor experiment, the gap between two large parallel plates is doubled while the voltage across them is tripled. By what factor does the field between the plates change?`,
        options: [r`It becomes 1.5 times as strong`, r`It becomes 6 times as strong`, r`It becomes 2/3 as strong`, r`It becomes 3 times as strong`],
        correctAnswer: 0,
        explanation: r`E = ΔV/d, so tripling ΔV and doubling d multiplies E by 3/2 = 1.5. 6 times multiplies by the gap factor instead of dividing by it, and 2/3 flips the ratio. 3 times ignores the larger gap.`,
      },
      {
        question: r`An electrostatic dust collector in a smokestack holds its collecting plates 0.25 m apart with 40 kV between them. Find the field in the gap.`,
        options: [r`1.6 × 10² V/m`, r`1.0 × 10⁴ V/m`, r`1.6 × 10⁵ V/m`, r`1.6 × 10⁸ V/m`],
        correctAnswer: 2,
        explanation: r`Convert first: 40 kV = 4.0 × 10⁴ V, so E = 4.0 × 10⁴ V ÷ 0.25 m = 1.6 × 10⁵ V/m. 1.6 × 10² V/m leaves the voltage in kilovolts, and 1.0 × 10⁴ V/m multiplies by the gap instead of dividing. 1.6 × 10⁸ V/m treats the gap as 0.25 mm.`,
      },
      {
        question: r`In a vacuum tube, two large parallel grids 0.10 m apart are held at +450 V and +150 V. What is the field between them?`,
        options: [r`4500 V/m`, r`3000 V/m`, r`6000 V/m`, r`1500 V/m`],
        correctAnswer: 1,
        explanation: r`The potential difference is 450 V − 150 V = 300 V, so E = 300 V ÷ 0.10 m = 3000 V/m. 4500 V/m and 1500 V/m each use one grid's potential instead of the difference. 6000 V/m adds the two potentials.`,
      },
      {
        question: r`A uniform field of 2500 N/C fills the 4.0 mm gap between two parallel metal sheets in a lab demonstration. What is the potential difference between the sheets?`,
        options: [r`1.0 × 10⁴ V`, r`6.3 × 10⁵ V`, r`1.0 V`, r`10 V`],
        correctAnswer: 3,
        explanation: r`Since 1 N/C = 1 V/m, ΔV = Ed = (2500 V/m)(0.0040 m) = 10 V. 1.0 × 10⁴ V leaves the gap in millimeters, and 1.0 V shifts the conversion one place too far. 6.3 × 10⁵ V divides the field by the gap instead of multiplying.`,
      },
    ],
  },
  [r`How does the potential change across the gap between two parallel plates?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two parallel plates are held at 0 V and +240 V. What does a probe read one quarter, one half and three quarters of the way across, measured from the 0 V plate?`,
        options: [r`15 V, 60 V and 135 V`, r`60 V, 120 V and 180 V`, r`120 V, 120 V and 120 V`, r`180 V, 120 V and 60 V`],
        correctAnswer: 1,
        explanation: r`Between parallel plates the potential changes steadily in a straight line, so equal fractions of the gap give equal fractions of the 240 V: 60 V, 120 V and 180 V. 15, 60 and 135 V would mean V grows with the square of the distance. 120 V everywhere ignores the change across the gap, and 180, 120 and 60 V measures from the +240 V plate.`,
      },
      {
        question: r`A probe is moved straight across the gap from a −50 V plate to a +50 V plate, and its readings are plotted against the distance moved. What does the graph look like?`,
        options: [
          r`A curve rising steeply near each plate, flat in the middle`,
          r`A flat line at 0 V, since the two plates cancel out`,
          r`A straight line falling from +50 V down to −50 V`,
          r`A straight line rising from −50 V up to +50 V`,
        ],
        correctAnswer: 3,
        explanation: r`The field between large plates is uniform, so V changes by the same amount for every millimeter crossed: the graph is a straight line from −50 V at the start to +50 V at the end. A curve that is steep near the plates would mean a non-uniform field. The midpoint is at 0 V but the rest is not, and a falling line has the plates the wrong way round.`,
      },
    ],
  },
  [r`How are equipotentials drawn at equal steps spaced around a point charge?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student sketches equipotentials around a lone point charge at equal 50 V steps and draws them as evenly spaced circles, like those between parallel plates. What is wrong with the sketch?`,
        options: [
          r`The circles should spread farther apart moving outward`,
          r`The circles should crowd closer together moving outward`,
          r`The equipotentials should be straight lines, not circles`,
          r`Nothing, since equal steps always give even spacing`,
        ],
        correctAnswer: 0,
        explanation: r`The field of a point charge weakens with distance, so each 50 V step takes a longer distance farther out, and the circles spread apart moving outward. Crowding outward would mean the field grows with distance. Circles are the right shape around a point charge, and even spacing is true only for a uniform field, as between parallel plates.`,
      },
      {
        question: r`Two maps are drawn at equal 20 V steps: one of the region between two large parallel plates, the other of the region around a point charge. On which map does the spacing between neighboring lines change from line to line?`,
        options: [
          r`The plates map, since the field weakens near the plates`,
          r`Both maps, since every field weakens with distance`,
          r`The point-charge map, since its field weakens outward`,
          r`Neither map, since every step on both maps is 20 V`,
        ],
        correctAnswer: 2,
        explanation: r`Equal steps are evenly spaced only where the field is uniform, as between large parallel plates. Around a point charge the field weakens outward, so the lines spread farther apart with each step. The field between the plates does not weaken near them, not every field weakens with distance, and equal steps do not guarantee equal spacing.`,
      },
    ],
  },
  [r`Why is a conductor in electrostatic equilibrium a single equipotential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Just after a metal rod is touched to a charged source, one end is briefly at +200 V and the other at +150 V. What happens next?`,
        options: [
          r`The ends stay at 200 V and 150 V, as metal holds charge in place`,
          r`Charge flows until the +200 V end falls all the way to 0 V`,
          r`The field inside the metal stays nonzero and steadily grows`,
          r`Charge flows in the metal until the rod sits at one potential`,
        ],
        correctAnswer: 3,
        explanation: r`A potential difference along the rod means a field inside the metal, and that field pushes the free charges until the field inside is zero. Then V cannot change from point to point, and the whole rod sits at one potential. Metal does not hold charge in place, the rod need not reach 0 V, and the field inside dies away rather than growing.`,
      },
      {
        question: r`A charged metal ball and an uncharged metal ball are joined by a long, thin wire and left to reach equilibrium. The first ball now reads +600 V. What does the second ball read?`,
        options: [
          r`0 V, since the second ball started with no charge`,
          r`+600 V, since the balls and wire form one conductor`,
          r`+300 V, since the charge is shared between the balls`,
          r`Less than +600 V, since the wire is long and thin`,
        ],
        correctAnswer: 1,
        explanation: r`The two balls and the wire make a single conductor, and a conductor in electrostatic equilibrium is one equipotential, so the second ball also reads +600 V. Charge flows onto it until that is true, so it does not stay at 0 V. Sharing the charge does not halve the potential, and the wire's length does not matter once no current flows.`,
      },
    ],
  },
  [r`How do you find the electric field across a cell membrane from its resting potential and thickness?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At rest, a cell has 75 mV across its membrane, and the field inside the membrane is 1.5 × 10⁷ V/m. Treating the membrane as a pair of charged plates, how thick is it?`,
        options: [r`5.0 nm`, r`0.50 nm`, r`50 nm`, r`5.0 μm`],
        correctAnswer: 0,
        explanation: r`Rearranging E = ΔV/d gives d = ΔV/E = 0.075 V ÷ 1.5 × 10⁷ V/m = 5.0 × 10⁻⁹ m = 5.0 nm. 0.50 nm and 50 nm slip a power of ten. 5.0 μm is a thousand times too thick, the result of mixing up nanometers and micrometers.`,
      },
      {
        question: r`At the peak of an action potential, a neuron's inside sits at +30 mV relative to the outside. The membrane is 6.0 nm thick. Treating it as a pair of plates, what is the field in the membrane?`,
        options: [
          r`5.0 × 10⁶ V/m, pointing into the cell`,
          r`5.0 × 10⁹ V/m, pointing out of the cell`,
          r`5.0 × 10⁶ V/m, pointing out of the cell`,
          r`5.0 × 10⁻³ V/m, pointing out of the cell`,
        ],
        correctAnswer: 2,
        explanation: r`E = ΔV/d = 0.030 V ÷ 6.0 × 10⁻⁹ m = 5.0 × 10⁶ V/m. At the peak the inside is the positive side, so the field points from the inside out, from high V to low V, the reverse of rest. 5.0 × 10⁹ V/m leaves the millivolts unconverted and 5.0 × 10⁻³ V/m leaves the nanometers, while pointing inward assumes the resting polarity.`,
      },
      {
        question: r`Where a membrane thins from 8.0 nm to 4.0 nm, the potential difference across it stays at 80 mV. By what factor does the field inside the membrane change?`,
        options: [r`It becomes half as strong`, r`It becomes twice as strong`, r`It becomes 4 times as strong`, r`It stays just as strong`],
        correctAnswer: 1,
        explanation: r`E = ΔV/d with ΔV fixed at 80 mV, so halving d from 8.0 nm to 4.0 nm doubles E, from 1.0 × 10⁷ to 2.0 × 10⁷ V/m. Half as strong flips the relationship, and 4 times treats E as depending on 1/d². The field cannot stay the same when the same voltage sits across a thinner layer.`,
      },
      {
        question: r`A synthetic bilayer stretched across a pinhole in a lab is 3.5 nm thick, with 70 mV across it. Find the field inside it.`,
        options: [r`20 V/m`, r`2.0 × 10¹⁰ V/m`, r`2.0 × 10⁻² V/m`, r`2.0 × 10⁷ V/m`],
        correctAnswer: 3,
        explanation: r`Convert both: 70 mV = 0.070 V and 3.5 nm = 3.5 × 10⁻⁹ m, so E = 0.070 ÷ 3.5 × 10⁻⁹ = 2.0 × 10⁷ V/m. 20 V/m converts neither, 2.0 × 10¹⁰ V/m leaves the voltage in millivolts, and 2.0 × 10⁻² V/m leaves the thickness in nanometers.`,
      },
      {
        question: r`The inner membrane of a mitochondrion is about 5.0 nm thick, and the field across it is about 3.2 × 10⁷ V/m. What potential difference does that field imply across the membrane?`,
        options: [r`160 mV`, r`16 mV`, r`1600 mV`, r`0.16 mV`],
        correctAnswer: 0,
        explanation: r`Rearranging E = ΔV/d gives ΔV = Ed = (3.2 × 10⁷ V/m)(5.0 × 10⁻⁹ m) = 0.16 V = 160 mV. 16 mV and 1600 mV slip a power of ten. 0.16 mV writes the 0.16 V result as millivolts without converting it.`,
      },
      {
        question: r`Plant cells hold large membrane potentials: in one, the inside is at −180 mV compared with the outside, across a membrane 7.5 nm thick. What field does that produce in the membrane?`,
        options: [
          r`2.4 × 10⁴ V/m, pointing into the cell`,
          r`2.4 × 10¹⁰ V/m, pointing into the cell`,
          r`2.4 × 10⁷ V/m, pointing out of the cell`,
          r`2.4 × 10⁷ V/m, pointing into the cell`,
        ],
        correctAnswer: 3,
        explanation: r`E = ΔV/d = 0.180 V ÷ 7.5 × 10⁻⁹ m = 2.4 × 10⁷ V/m, and with the outside positive the field points inward, from high V to low V. 2.4 × 10¹⁰ V/m leaves the millivolts unconverted, and 2.4 × 10⁴ V/m treats nanometers as micrometers. Pointing outward runs from low V to high V.`,
      },
    ],
  },
  // Video 6
  [r`What must you do with a plate gap given in centimeters or millimeters before using $E = \Delta V/d$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a classroom oil-drop apparatus, the two plates are 2.5 cm apart with 50 V across them. What is the field between them?`,
        options: [r`20 V/m`, r`200 V/m`, r`2000 V/m`, r`20,000 V/m`],
        correctAnswer: 2,
        explanation: r`Convert first: 2.5 cm = 0.025 m, so E = 50 V ÷ 0.025 m = 2000 V/m. 20 V/m leaves the gap in centimeters, making the field 100 times too small. 200 V/m uses 0.25 m, and 20,000 V/m treats 2.5 cm as if it were 2.5 mm.`,
      },
      {
        question: r`The two plates of a small air capacitor are 3.0 mm apart, and the field between them is 4.0 × 10⁴ V/m. What is the potential difference across the capacitor?`,
        options: [r`120 V`, r`1.2 × 10⁵ V`, r`1200 V`, r`12 V`],
        correctAnswer: 0,
        explanation: r`Convert first: 3.0 mm = 0.0030 m, so ΔV = Ed = (4.0 × 10⁴ V/m)(0.0030 m) = 120 V. 1.2 × 10⁵ V multiplies by 3.0 with the gap still in millimeters. 1200 V treats the gap as 3.0 cm, and 12 V shifts the conversion one place too far.`,
      },
      {
        question: r`A sensor needs a field of 1500 V/m from a 6.0 V cell placed across two parallel electrodes. What gap, in millimeters, gives that field?`,
        options: [r`0.40 mm`, r`4.0 mm`, r`40 mm`, r`0.0040 mm`],
        correctAnswer: 1,
        explanation: r`Rearranging E = ΔV/d gives d = ΔV/E = 6.0 V ÷ 1500 V/m = 0.0040 m, and 0.0040 m × 1000 mm/m = 4.0 mm. 0.0040 mm stops before converting meters to millimeters. 0.40 mm and 40 mm slip the conversion by a factor of ten.`,
      },
      {
        question: r`With 20 V across two parallel plates 5.0 mm apart, a student computes E = 20 ÷ 5.0 = 4.0 V/m. What is the correct field, and how far off is the student?`,
        options: [
          r`400 V/m; the student is 100 times too small`,
          r`40 V/m; the student is 10 times too small`,
          r`4.0 × 10⁶ V/m; the student is 10⁶ times too small`,
          r`4000 V/m; the student is 1000 times too small`,
        ],
        correctAnswer: 3,
        explanation: r`The gap must be in meters: 5.0 mm = 0.0050 m, so E = 20 V ÷ 0.0050 m = 4000 V/m. Leaving millimeters in divides by a number 1000 times too big, so the student's 4.0 V/m is 1000 times too small. A factor of 100 is the centimeter version of this mistake, and the other two slip the conversion.`,
      },
      {
        question: r`Two parallel electrodes in a vacuum chamber are 1.5 cm apart with 30 kV across them. What is the field between them?`,
        options: [r`2.0 × 10⁴ V/m`, r`2.0 × 10⁶ V/m`, r`2.0 × 10³ V/m`, r`2.0 × 10⁷ V/m`],
        correctAnswer: 1,
        explanation: r`Convert both: 30 kV = 3.0 × 10⁴ V and 1.5 cm = 0.015 m, so E = 3.0 × 10⁴ V ÷ 0.015 m = 2.0 × 10⁶ V/m. 2.0 × 10⁴ V/m leaves the gap in centimeters, and 2.0 × 10³ V/m leaves the voltage in kilovolts. 2.0 × 10⁷ V/m treats 1.5 cm as 1.5 mm.`,
      },
      {
        question: r`Student capacitor A has 18 V across plates 6.0 cm apart. Capacitor B has 0.60 V across plates 2.0 mm apart. How do the fields between their plates compare?`,
        options: [r`A's field is 10 times B's`, r`B's field is 10 times A's`, r`They are equal, 300 V/m each`, r`A's field is 30 times B's`],
        correctAnswer: 2,
        explanation: r`In meters, A's field is 18 V ÷ 0.060 m = 300 V/m and B's is 0.60 V ÷ 0.0020 m = 300 V/m, so they are equal. Dividing by 6.0 and 2.0 with the units left in gives 3 and 0.3, which makes A look 10 times stronger. 30 times compares the voltages alone.`,
      },
    ],
  },
  [r`How do you find the potential at a point between two parallel plates?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A uniform field fills the 8.0 cm gap between a −200 V plate and a +200 V plate. What is the potential 2.0 cm from the −200 V plate?`,
        options: [r`−100 V`, r`+100 V`, r`+300 V`, r`−300 V`],
        correctAnswer: 0,
        explanation: r`E = 400 V ÷ 0.080 m = 5000 V/m, and the −200 V plate is the low plate, so V = −200 V + (5000 V/m)(0.020 m) = −100 V. +100 V comes from measuring 6.0 cm from the wrong plate, or from forgetting to start at −200 V. +300 V starts from the high plate, and −300 V subtracts Ex instead of adding it.`,
      },
      {
        question: r`Between a +20 V plate and a +120 V plate set 5.0 cm apart, the field is uniform. Where between them does a probe read +80 V?`,
        options: [r`2.0 cm from the +20 V plate`, r`4.0 cm from the +20 V plate`, r`3.0 cm from the +120 V plate`, r`3.0 cm from the +20 V plate`],
        correctAnswer: 3,
        explanation: r`E = 100 V ÷ 0.050 m = 2000 V/m. Solving 80 V = 20 V + (2000 V/m)x gives x = 60 V ÷ 2000 V/m = 0.030 m, so 3.0 cm from the +20 V plate. 4.0 cm forgets to subtract the 20 V, and the other two mix up which plate x is measured from.`,
      },
      {
        question: r`One plate is at −30 V. A probe 1.5 cm from it, inside the uniform field between it and a higher-potential plate, reads +15 V. What is the field strength?`,
        options: [r`1000 V/m`, r`30 V/m`, r`3000 V/m`, r`2000 V/m`],
        correctAnswer: 2,
        explanation: r`From $V = V_{\text{low}} + Ex$, E = (V − $V_{\text{low}}$)/x = (15 V + 30 V) ÷ 0.015 m = 45 V ÷ 0.015 m = 3000 V/m. 1000 V/m ignores the −30 V starting value, and 2000 V/m uses only the 30 V. 30 V/m leaves the distance in centimeters.`,
      },
      {
        question: r`Between two parallel plates the field is a uniform 1500 V/m. A probe 2.0 cm from the lower-potential plate reads +70 V. What is the potential of that plate?`,
        options: [r`+100 V`, r`+40 V`, r`−30 V`, r`−2930 V`],
        correctAnswer: 1,
        explanation: r`Rearranging $V = V_{\text{low}} + Ex$ gives $V_{\text{low}}$ = V − Ex = 70 V − (1500 V/m)(0.020 m) = 70 V − 30 V = +40 V. +100 V adds Ex instead of subtracting it, and −2930 V leaves x in centimeters. −30 V is only −Ex, leaving out the probe's reading.`,
      },
      {
        question: r`In a parallel-plate ion chamber, a uniform field fills the 6.0 cm gap between a +100 V plate and a +400 V plate. As a probe moves from 1.0 cm to 2.0 cm away from the +100 V plate, how does its reading change?`,
        options: [r`From 150 V to 200 V`, r`From 150 V to 300 V`, r`From 50 V to 100 V`, r`From 350 V to 300 V`],
        correctAnswer: 0,
        explanation: r`E = 300 V ÷ 0.060 m = 5000 V/m, so V = 100 V + (5000 V/m)x gives 150 V at 1.0 cm and 200 V at 2.0 cm. Doubling the distance does not double the reading, because V starts from 100 V, not 0: that is the mistake behind 150 V to 300 V. 50 V to 100 V forgets the +100 V, and 350 V to 300 V measures from the wrong plate.`,
      },
      {
        question: r`A 4.0 mm gap separates a 0 V plate from a +16 V plate. What does a probe read 1.0 mm from the +16 V plate?`,
        options: [r`4.0 V`, r`20 V`, r`12,000 V`, r`12 V`],
        correctAnswer: 3,
        explanation: r`E = 16 V ÷ 0.0040 m = 4000 V/m. The point is 3.0 mm from the 0 V plate, so V = 0 + (4000 V/m)(0.0030 m) = 12 V. 4.0 V measures x from the wrong plate, 20 V adds Ex to the high plate, and 12,000 V leaves x in millimeters.`,
      },
    ],
  },
  [r`How do you find the work the electric field does on a charge that moves between two potentials?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In an ion source, a proton (charge +1.6 × 10⁻¹⁹ C) is accelerated from the +500 V electrode region to the +200 V region. Find the field's work on the proton.`,
        options: [r`−4.8 × 10⁻¹⁷ J`, r`+4.8 × 10⁻¹⁷ J`, r`+8.0 × 10⁻¹⁷ J`, r`+3.2 × 10⁻¹⁷ J`],
        correctAnswer: 1,
        explanation: r`ΔV = 200 V − 500 V = −300 V, so W = −qΔV = −(1.6 × 10⁻¹⁹)(−300) J = +4.8 × 10⁻¹⁷ J: a positive charge moving toward lower V goes the way the field pushes it. −4.8 × 10⁻¹⁷ J is ΔU, not the field's work. The other two use a single potential instead of the change.`,
      },
      {
        question: r`As a small charged bead slides from the +100 V spot to the −50 V spot, the field's work on it is +3.0 × 10⁻⁶ J. What is the bead's charge?`,
        options: [r`−20 nC`, r`+60 nC`, r`+20 nC`, r`+30 nC`],
        correctAnswer: 2,
        explanation: r`ΔV = −50 V − 100 V = −150 V, and W = −qΔV gives q = −W/ΔV = −(3.0 × 10⁻⁶ J) ÷ (−150 V) = +2.0 × 10⁻⁸ coulombs = +20 nC. −20 nC drops the minus sign in W = −qΔV. +60 nC and +30 nC divide by a single potential, 50 V or 100 V, instead of the change.`,
      },
      {
        question: r`A bead carrying −2.0 μC starts at a point where the potential is +150 V. As it moves, the field does −8.0 × 10⁻⁴ J of work on it. What is the potential at its final position?`,
        options: [r`+550 V`, r`−400 V`, r`−550 V`, r`−250 V`],
        correctAnswer: 3,
        explanation: r`W = −qΔV gives ΔV = −W/q, with −W = +8.0 × 10⁻⁴ J and q = −2.0 × 10⁻⁶ coulombs, so ΔV = −400 V and the final potential is 150 V − 400 V = −250 V. A negative charge moving toward lower V goes against the field's push, which matches the negative work. +550 V gets the sign of ΔV wrong, −400 V is the change rather than the final potential, and −550 V starts from −150 V.`,
      },
      {
        question: r`At rest, a neuron's inside is at −75 mV and its outside at 0 mV. A K⁺ ion (charge +1.6 × 10⁻¹⁹ C) passes out of the cell through a channel. How much work does the membrane's field do on the ion?`,
        options: [r`−1.2 × 10⁻²⁰ J`, r`+1.2 × 10⁻²⁰ J`, r`−1.2 × 10⁻¹⁷ J`, r`+1.2 × 10⁻¹⁷ J`],
        correctAnswer: 0,
        explanation: r`ΔV = $V_{\text{final}}$ − $V_{\text{initial}}$ = 0 − (−0.075 V) = +0.075 V, so W = −qΔV = −(1.6 × 10⁻¹⁹)(0.075) J = −1.2 × 10⁻²⁰ J: a positive ion moving to higher V goes against the inward field. +1.2 × 10⁻²⁰ J is ΔU, not the field's work. The answers with 10⁻¹⁷ leave the potential in millivolts.`,
      },
      {
        question: r`A proton crossing from A to B receives work +W from the field. An ion of charge −2e makes that same crossing. What is the field's work on the ion?`,
        options: [r`+2W`, r`−W/2`, r`−2W`, r`+W/2`],
        correctAnswer: 2,
        explanation: r`W = −qΔV, and the trip has the same ΔV, so the work scales with the charge: changing q from +e to −2e multiplies the work by −2, giving −2W. +2W keeps the proton's sign, and the answers with W/2 divide by the charge ratio instead of multiplying by it.`,
      },
      {
        question: r`In a classroom demonstration, a plastic bead carrying −50 μC is carried from the −200 V side of the setup to the +300 V side. Find the field's work on the bead.`,
        options: [r`−2.5 × 10⁻² J`, r`+2.5 × 10⁻² J`, r`+5.0 × 10⁻³ J`, r`+1.5 × 10⁻² J`],
        correctAnswer: 1,
        explanation: r`ΔV = 300 V − (−200 V) = +500 V and q = −5.0 × 10⁻⁵ coulombs, so W = −qΔV = +2.5 × 10⁻² J: a negative charge moving toward higher V goes the way the field pushes it. −2.5 × 10⁻² J is ΔU instead of −ΔU. +5.0 × 10⁻³ J uses 300 − 200 = 100 V, and +1.5 × 10⁻² J uses only the 300 V.`,
      },
    ],
  },
  [r`When does the electric field do POSITIVE work on a moving charge?`]: {
    kind: 'concept',
    more: [
      {
        question: r`As a particle moves from the 300 V equipotential to the 100 V equipotential, the electric field does positive work on it. What is the sign of its charge?`,
        options: [
          r`Positive, since it moved toward lower potential`,
          r`Negative, since it moved toward lower potential`,
          r`Either sign, since only the distance matters`,
          r`No sign works, since the work must be zero`,
        ],
        correctAnswer: 0,
        explanation: r`W = −qΔV with ΔV = 100 V − 300 V = −200 V, so W = +200q, which is positive only when q is positive: a positive charge is pushed toward lower V. A negative charge moving toward lower V goes against the push, so the field's work on it would be negative. The work depends on the charge and ΔV, not on the distance, and it is not zero because the potential changed.`,
      },
      {
        question: r`A proton moves from point A to point B, and the field does positive work on it. An electron then makes the reverse trip, from B to A. What is the sign of the field's work on the electron?`,
        options: [
          r`Negative, since the electron's charge is opposite`,
          r`Negative, since the trip is made in reverse`,
          r`Zero, since the two sign changes cancel out`,
          r`Positive, the same sign as for the proton`,
        ],
        correctAnswer: 3,
        explanation: r`Positive work on the proton means A is at higher potential than B, since a positive charge is pushed toward lower V. An electron is pushed toward higher V, so going from B up to A it moves the way the field pushes it, and the work is positive again. Flipping the charge and flipping the trip each change the sign, so together they leave it positive, not negative or zero.`,
      },
    ],
  },
  [r`A charge moves parallel to two charged plates. How much work does the field do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Horizontal plates 3.0 cm apart are at 0 V (bottom) and +600 V (top). A +1.0 μC charge is carried 4.0 cm sideways, parallel to the plates, and then 1.0 cm straight up. How much work does the field do on it in all?`,
        options: [r`−1.0 × 10⁻³ J`, r`+2.0 × 10⁻⁴ J`, r`−2.0 × 10⁻⁴ J`, r`−8.0 × 10⁻⁴ J`],
        correctAnswer: 2,
        explanation: r`The sideways leg stays on one equipotential, so it adds no work. The upward leg climbs (20,000 V/m)(0.010 m) = 200 V, so W = −qΔV = −(1.0 × 10⁻⁶)(200) J = −2.0 × 10⁻⁴ J, negative because a positive charge is moved toward higher V. −8.0 × 10⁻⁴ J counts only the sideways 4.0 cm and −1.0 × 10⁻³ J counts all 5.0 cm, as if the field did work along the plates. +2.0 × 10⁻⁴ J has the wrong sign.`,
      },
      {
        question: r`A student says the field does no work on a charge carried parallel to two charged plates because the field there is zero. Which statement gives the correct reason?`,
        options: [
          r`The field between the plates is zero away from them`,
          r`The force is at right angles to the motion, so ΔV = 0`,
          r`The agent's work cancels the field's work exactly`,
          r`The charge is too far from either plate to feel force`,
        ],
        correctAnswer: 1,
        explanation: r`Between large charged plates the field is uniform and not zero, but it points straight from one plate to the other. Motion parallel to the plates is at right angles to that force and stays on one equipotential plane, so ΔV = 0 and W = −qΔV = 0. The field does not fade away from the plates, and no other work is needed to cancel it.`,
      },
    ],
  },
  [r`How do you estimate the field strength from an equipotential map?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three neighboring equipotentials are labeled 200 V, 150 V and 100 V. Along a field line, 2.5 cm separates the first two. Roughly what field is there?`,
        options: [r`20 V/m`, r`8000 V/m`, r`6000 V/m`, r`2000 V/m`],
        correctAnswer: 3,
        explanation: r`The step is 200 V − 150 V = 50 V and the spacing is 0.025 m, so |E| ≈ 50 V ÷ 0.025 m = 2000 V/m. 20 V/m leaves the spacing in centimeters. 8000 V/m and 6000 V/m divide a line's label, 200 V or 150 V, by the spacing instead of the step between lines.`,
      },
      {
        question: r`With a 10 V step between contour lines of potential, what spacing between neighboring lines marks a region where the field is about 400 V/m?`,
        options: [r`2.5 cm`, r`0.25 cm`, r`25 cm`, r`40 m`],
        correctAnswer: 0,
        explanation: r`Rearranging |E| ≈ |ΔV|/Δr gives Δr = 10 V ÷ 400 V/m = 0.025 m = 2.5 cm. 0.25 cm and 25 cm slip the conversion from meters to centimeters. 40 m divides the field by the step instead.`,
      },
      {
        question: r`Near a charged electrode, neighboring equipotentials lie 4.0 mm apart along a field line, and the field there is about 1.5 × 10⁴ V/m. What is the voltage step between the lines?`,
        options: [r`600 V`, r`6.0 × 10⁴ V`, r`60 V`, r`6.0 V`],
        correctAnswer: 2,
        explanation: r`Rearranging |E| ≈ |ΔV|/Δr gives |ΔV| ≈ EΔr = (1.5 × 10⁴ V/m)(0.0040 m) = 60 V. 6.0 × 10⁴ V multiplies by 4.0 with the spacing left in millimeters, and 600 V treats it as 4.0 cm. 6.0 V shifts the conversion one place too far.`,
      },
      {
        question: r`Two contour plots of potential use different steps: plot A puts 20 V between lines that sit 2.0 cm apart, and plot B puts 50 V between lines that sit 2.5 cm apart. Which plot shows the stronger field, and by what factor?`,
        options: [r`A's, 1.25 times as strong as B's`, r`B's, twice as strong as A's`, r`B's, 2.5 times as strong as A's`, r`A's, twice as strong as B's`],
        correctAnswer: 1,
        explanation: r`A's field is about 20 V ÷ 0.020 m = 1000 V/m and B's is 50 V ÷ 0.025 m = 2000 V/m, so B's field is twice as strong. Comparing only the spacing, 2.5 cm against 2.0 cm, makes A look 1.25 times stronger, and comparing only the steps makes B look 2.5 times stronger. A twice as strong flips the answer.`,
      },
      {
        question: r`Near a sharp electrode tip, the 3.0 kV and 2.0 kV equipotentials are 2.0 mm apart along a field line. Estimate the field strength there.`,
        options: [r`5.0 × 10⁵ V/m`, r`5.0 × 10² V/m`, r`1.5 × 10⁶ V/m`, r`1.0 × 10⁶ V/m`],
        correctAnswer: 0,
        explanation: r`The step is 3.0 kV − 2.0 kV = 1000 V and the spacing is 0.0020 m, so |E| ≈ 1000 V ÷ 0.0020 m = 5.0 × 10⁵ V/m. 5.0 × 10² V/m leaves the spacing in millimeters. 1.5 × 10⁶ V/m and 1.0 × 10⁶ V/m divide a line's label, 3000 V or 2000 V, by the spacing instead of the step.`,
      },
      {
        question: r`On a potential map, a field line runs from the 90 V line to the 30 V line, crossing three equal gaps that add up to 6.0 cm. Estimate the field along that stretch.`,
        options: [r`330 V/m`, r`3000 V/m`, r`1000 V/m`, r`1500 V/m`],
        correctAnswer: 2,
        explanation: r`Across the whole stretch, |ΔV| = 90 V − 30 V = 60 V over 0.060 m, so |E| ≈ 1000 V/m; each 20 V gap over 2.0 cm gives the same result. 330 V/m divides one 20 V step by the whole 6.0 cm, and 3000 V/m divides all 60 V by one 2.0 cm gap. 1500 V/m uses the 90 V label instead of the change.`,
      },
    ],
  },
  [r`Does the work the field does on a charge depend on the route it takes?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A charge goes from A to B in a straight line, and the field's work on it is +5.0 μJ. It then comes back from B to A by a long, curving route. What is the field's work on it for the return leg?`,
        options: [
          r`+5.0 μJ, the same as on the way out`,
          r`−5.0 μJ, the negative of the way out`,
          r`More than 5.0 μJ, as the path is longer`,
          r`0 μJ, since the charge ends where it began`,
        ],
        correctAnswer: 1,
        explanation: r`The field's work depends only on the start and end potentials, W = −qΔV. The return leg has a ΔV equal and opposite to the trip out, so the work is −5.0 μJ, whatever the path. The longer curving route changes nothing, and 0 μJ is the total for the round trip, not the work on the return leg alone.`,
      },
      {
        question: r`A proton is carried around a closed loop that starts and ends on the 120 V line, passing through regions at 300 V and at 40 V along the way. What net work does the field do on it?`,
        options: [
          r`Positive, since it spent part of the loop at 40 V`,
          r`Negative, since it climbed to 300 V on the way`,
          r`Zero, since it starts and ends at 120 V`,
          r`It depends on how long each part of the loop is`,
        ],
        correctAnswer: 2,
        explanation: r`The net work is −qΔV with ΔV = 120 V − 120 V = 0, so it is zero for the whole loop. The work on the parts that fall in potential and on the parts that climb add up to exactly zero. The lengths of the parts do not matter, because the work depends only on the start and end potentials.`,
      },
    ],
  },
  [r`What are the common traps in parallel-plate and equipotential-map problems?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A proton (charge +1.6 × 10⁻¹⁹ C) goes from the 400 V line to the 100 V line. A student reports the field's work on it as −4.8 × 10⁻¹⁷ J. Which trap did the student fall into?`,
        options: [
          r`Leaving the gap in centimeters`,
          r`Measuring x from the wrong plate`,
          r`Reading crowded equipotentials as a weak field`,
          r`Giving the field's work the sign of ΔU`,
        ],
        correctAnswer: 3,
        explanation: r`ΔV = −300 V, so W = −qΔV = −(1.6 × 10⁻¹⁹)(−300) J = +4.8 × 10⁻¹⁷ J. The student's −4.8 × 10⁻¹⁷ J is ΔU, the change in potential energy, but the field's work is −ΔU. No gap, plate distance or line spacing enters this calculation, so the other traps cannot explain the error.`,
      },
      {
        question: r`Plates at 0 V and +100 V are 5.0 cm apart. A student says a point 1.0 cm from the +100 V plate is at 20 V. Which trap did the student fall into?`,
        options: [
          r`Measuring x from the wrong plate`,
          r`Leaving the gap in centimeters`,
          r`Giving the field's work the sign of ΔU`,
          r`Reading crowded equipotentials as a weak field`,
        ],
        correctAnswer: 0,
        explanation: r`E = 100 V ÷ 0.050 m = 2000 V/m, and the point is 4.0 cm from the 0 V plate, so V = (2000 V/m)(0.040 m) = 80 V. The student's 20 V uses the 1.0 cm as if it were measured from the 0 V plate. The units were handled correctly, and no work or map is involved.`,
      },
    ],
  },
}
