export const lessonData = {
  topicSlug: 'act-right-triangle-trig-thirty-plus-act',
  sections: [
    {
      id: 'rttt3-laws',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry: 30+

**Part 3 of 3 — The Laws Under Pressure**

Reminder: side $a$ faces angle $A$. The ACT prints both laws when it needs them.

### Law of sines: find the matched pair

The law of sines needs one **matched pair**: a side and the angle across from it. Hard items hide the pair in two ways.

- **The third angle.** The given side faces the angle that was not listed. Subtract from 180° first.
- **Two-letter names.** Side AB faces the vertex whose letter is missing from its name, angle C. Side PR faces Q.

**Worked example.** Points A and B are 300 meters apart on a shore, and a buoy is at C. Angle CAB measures 65° and angle CBA measures 75°. How far is the buoy from B?

1. Angle C $= 180^\\circ - 65^\\circ - 75^\\circ = 40^\\circ$, and it faces AB = 300. That is the matched pair.
2. BC is missing the letter A, so it faces the 65° angle.
3. $\\frac{BC}{\\sin 65^\\circ} = \\frac{300}{\\sin 40^\\circ}$, so $BC = \\frac{300\\sin 65^\\circ}{\\sin 40^\\circ} \\approx 423$ meters.

**Traps.** Pairing the 300 with 65° or 75°. Using $\\sin 75^\\circ$ on top, which finds AC. Sense check: the largest angle faces the longest side, so AB, facing 40°, is the shortest side here.

### Law of cosines: the largest angle

With three sides known, the largest angle faces the longest side. Put that side alone on the left of $c^2 = a^2 + b^2 - 2ab\\cos C$.

**Worked example.** A triangle has sides 7, 8 and 13. What is its largest angle?

$169 = 49 + 64 - 112\\cos C$, so $112\\cos C = -56$, $\\cos C = -0.5$, and $C = 120^\\circ$.

**Traps.** A negative cosine means an obtuse angle; dropping the sign gives 60°. Forgetting the 2 in $2ab$ gives $\\cos C = -1$, which no triangle can have. Quick test: if $c^2 > a^2 + b^2$, the angle across from $c$ is obtuse.`,
    },
    {
      id: 'rttt3-q1',
      type: 'quiz' as const,
      question: `Two fire towers, P and Q, are 8 miles apart. A ranger spots smoke at point R. In triangle PQR, angle RPQ measures 54° and angle PQR measures 71°. The law of sines states that $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$. To the nearest tenth of a mile, how far is the smoke from tower Q?`,
      options: [`9.2`, `8.1`, `7.9`, `6.8`],
      correctAnswer: 2,
      explanation: `Angle R = 180° − 54° − 71° = 55°, and it faces PQ = 8. QR faces the 54° angle at P, so QR = 8 sin 54° ÷ sin 55° ≈ 7.9. 9.2 uses sin 71° on top and is the distance from tower P. 6.8 pairs the 8 miles with the 71° angle, and 8.1 turns the proportion upside down.`,
    },
    {
      id: 'rttt3-q2',
      type: 'quiz' as const,
      question: `The law of cosines states that $c^2 = a^2 + b^2 - 2ab\\cos C$. A triangular plot of land has sides of 6, 9 and 13 meters. To the nearest degree, what is the measure of the plot's largest angle?`,
      options: [`164°`, `119°`, `61°`, `24°`],
      correctAnswer: 1,
      explanation: `The largest angle faces the 13-meter side: $169 = 36 + 81 - 108\\cos C$, so $\\cos C = -\\frac{52}{108} \\approx -0.481$ and $C \\approx 119^\\circ$. 61° drops the negative sign. 24° is the smallest angle, across from the 6-meter side, and 164° forgets the 2 in $2ab$.`,
    },
    {
      id: 'rttt3-area',
      type: 'text' as const,
      content: `### Area: make the angle fit

$\\text{Area} = \\frac{1}{2}ab\\sin C$ needs the angle **between** the two sides. Hard items give a different angle or run the formula backward.

- **Wrong angle given.** In an isosceles triangle whose base angles are given, the angle between the equal sides is 180° minus twice a base angle.
- **Parallelogram.** A diagonal makes two equal triangles, so the area is $ab\\sin C$, with either angle of the parallelogram, since $\\sin 130^\\circ = \\sin 50^\\circ$.
- **Backward.** Solve for $\\sin C$, then take $\\sin^{-1}$. The calculator returns the acute angle. If the problem says the angle is obtuse, the answer is 180° minus that.

**Worked example.** A triangle has two sides of length 14, and the angles across from those sides each measure 65°. What is its area?

1. The 65° angles are not between the equal sides. The angle that is: $180^\\circ - 2(65^\\circ) = 50^\\circ$.
2. Area $= \\frac{1}{2}(14)(14)\\sin 50^\\circ \\approx 75.1$.

**Trap.** Using 65° gives 88.8.

**Worked example 2.** Two sides of 9 and 12 meet at an obtuse angle, and the area is 27. Then $54\\sin C = 27$, so $\\sin C = 0.5$. The acute angle 30° is ruled out, so $C = 150^\\circ$.

**Traps.** Stopping at 30°, or using $\\cos^{-1}(0.5) = 60^\\circ$. Forgetting the $\\frac{1}{2}$ here gives $\\sin C = 0.25$ and a wrong angle that still looks reasonable.`,
    },
    {
      id: 'rttt3-q3',
      type: 'quiz' as const,
      question: `A triangular piece of glass has two edges of 10 inches and 15 inches that meet at an obtuse angle. The area of the piece is 45 square inches. Using Area = $\\frac{1}{2}ab\\sin C$, to the nearest degree, what is the measure of the angle between those two edges?`,
      options: [`37°`, `53°`, `127°`, `143°`],
      correctAnswer: 3,
      explanation: `$45 = \\frac{1}{2}(10)(15)\\sin C = 75\\sin C$, so $\\sin C = 0.6$. The acute angle with that sine is about 37°, so the obtuse angle is 180° − 37° = 143°. 37° ignores the word obtuse. 53° takes $\\cos^{-1}(0.6)$ instead of $\\sin^{-1}$, and 127° makes the same slip before subtracting from 180°.`,
    },
    {
      id: 'rttt3-q4',
      type: 'quiz' as const,
      question: `The two sloping edges of a triangular gable are each 15 feet long, and each makes a 32° angle with the horizontal base of the gable. Using Area = $\\frac{1}{2}ab\\sin C$, to the nearest square foot, what is the area of the gable?`,
      options: [`101`, `95`, `60`, `51`],
      correctAnswer: 0,
      explanation: `The formula needs the angle between the two 15-foot edges, which is 180° − 2(32°) = 116°. Area = $\\frac{1}{2}(15)(15)\\sin 116^\\circ \\approx 101$ square feet. 60 uses the 32° base angle, which is not between the two edges, and 95 uses 58°, half of the top angle. 51 is the area of only one of the two right triangles the height makes.`,
    },
  ],
}
