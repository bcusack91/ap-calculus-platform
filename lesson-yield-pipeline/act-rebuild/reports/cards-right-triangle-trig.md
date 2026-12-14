# Cards: act-right-triangle-trig-act

16 cards in `prisma/card-seeds/cards-act-right-triangle-trig.json`, loaded locally (created 16).

## Card fronts (lesson order)
1. [calc] SOH-CAH-TOA: what side ratios give sin, cos and tan, and how are the three sides named?
2. [concept] Right triangle ABC (5-12-13): why is cos B 12/13 and not 5/13? (mark the angle first)
3. [calc] sin θ = 7/25: how do you find tan θ, and what if the hypotenuse is really 50?
4. [calc] Finding a side: when do you multiply and when do you divide? (30-ft wire at 50°, leg 9 opposite 28°)
5. [concept] What two quick checks catch a wrong trig answer on the calculator? (degree mode, size)
6. [calc] Isosceles triangle, sides 8, base angles 35°: where is the hidden right triangle, and how long is the base?
7. [calc] 13-foot ramp rises 4 feet: finding the angle, and what sin⁻¹ means
8. [calc] Why sin x° = cos(90 − x)°; solving sin(2x)° = cos(x + 30)°
9. [calc] Angle of elevation 40° from 60 ft, eyes 5 ft up: tower height
10. [calc] Angle of depression 15° from a 90-ft lighthouse: where the angle goes, distance to the boat
11. [calc] Antenna on a roof, elevations 35° and 42° from 100 ft: subtract lengths, never angles
12. [calc] Law of sines: what it says, when to use it (A = 40°, B = 60°, a = 10)
13. [calc] A = 50°, B = 100°, c = 12: which angle pairs with the 12, and what is a? (third angle first, two-letter side names)
14. [calc] Law of cosines for the third side (7, 10, 50°) and its three slips
15. [calc] Law of cosines for an angle (sides 5, 6, 7)
16. [calc] Area = ½ab sin C (6, 9, 40°), plus wrong-angle-given and parallelogram cases

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-right-triangle-trig-act.ts`), key positions 4/4/4/4.
- Further questions: 88 (`src/data/flashcard-checks/variants/act-right-triangle-trig-act.p1.ts`): 14 calc cards × 6, 2 concept cards × 2. Key positions 20/20/24/24.
- Total: 104.

## Validators (final lines)
- `validate.ts act-right-triangle-trig-act`: `16 checks for 16 cards | key positions 4/4/4/4` then `OK` (2 warns: the patio area question shares words with the sail/gable area items; it is a different setting with an obtuse angle).
- `validate-variants.ts act-right-triangle-trig-act.p1`: `88 further questions for 16 of 16 cards (calc 14, concept 2) | key positions 20/20/24/24` then `OK` (17 warns, all word overlap from shared vocabulary such as "level ground", "angle of elevation", "edges"; each question has a different setting, numbers or target).

## Notes and doubts
- Every decimal answer was computed in Python, and so was every distractor. Every non-right triangle was checked for consistency (no over-determined data). One lawn item was rewritten after the check showed its first version was an impossible triangle.
- Card 5 (calculator checks) has a thin base for questions. Its degree-mode item says the calculator reads $-0.988$ for sin 30, which is the true radian value.
- Card 8: the first check (sin 35° − cos 55° = 0) stands in for the card's equation example. The equation form, sin(3x) = cos(x + 10), is one of the variants. Its wording was changed so it is not a near copy of the exit item sin(4x) = cos(x + 15).
- Card 11, spotlight variant: the "subtract the angles" distractor (60 tan 25°) happens to equal the starting height. The explanation says so.
- Card 12, ratio variant (AC/BC = sin 135°/sin 30° ≈ 1.41): the "2.00" distractor (sin 135° treated as 1) is the weakest of its four options.
