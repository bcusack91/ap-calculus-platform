import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-trigonometry-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two angles of elevation to the top of a tower are measured from points $d$ apart on the same side of it. How do you set up the height?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hiker sights the top of a cliff at an angle of elevation whose tangent is $\frac{1}{4}$. After walking $80$ m straight toward the cliff, the tangent of the angle of elevation is $\frac{1}{2}$. What is the height of the cliff, in meters?`,
        options: [r`$20$`, r`$160$`, r`$40$`, r`$320$`],
        correctAnswer: 2,
        explanation: r`The ground distances are $4h$ and $2h$, and they differ by the walk: $4h - 2h = 80$, so $h = 40$. $20$ is $80 \times \frac{1}{4}$, using the walk as the whole base of one triangle. $160$ is the far ground distance, and $320$ comes from subtracting the tangents instead of the distances.`,
      },
      {
        question: r`The top of a water tower is sighted from two points on the same side of it, in line with its base and $60$ m apart. The tangents of the two angles of elevation are $0.5$ and $2$. How far, in meters, is the nearer point from the base of the tower?`,
        options: [r`$30$`, r`$20$`, r`$40$`, r`$80$`],
        correctAnswer: 1,
        explanation: r`Let $x$ be the near distance. Then $h = 2x$ and $h = 0.5(x + 60)$, so $2x = 0.5x + 30$ and $x = 20$. $40$ is the height of the tower and $80$ is the distance from the farther point. $30$ is $60 \times 0.5$, which uses the gap between the points as a full ground distance.`,
      },
      {
        question: r`A surveyor measures the angle of elevation to the top of a statue and finds its tangent is $\frac{3}{4}$. The surveyor walks $90$ ft directly toward the statue and now finds a tangent of $3$. How tall is the statue, in feet?`,
        options: [r`$40$`, r`$67.5$`, r`$270$`, r`$90$`],
        correctAnswer: 3,
        explanation: r`The two ground distances are $\frac{4}{3}h$ and $\frac{1}{3}h$, and their difference is the walk: $\frac{4}{3}h - \frac{1}{3}h = h = 90$. $67.5$ is $90 \times \frac{3}{4}$ and $270$ is $90 \times 3$, both of which treat the walk as a whole ground distance. $40$ divides $90$ by the difference of the tangents, $2.25$.`,
      },
      {
        question: r`From a boat, the top of a lighthouse is seen at an angle of elevation of $30^{\circ}$. After the boat moves $100$ m straight toward the lighthouse, the angle is $60^{\circ}$. What is the height of the top of the lighthouse above the water, in meters?`,
        options: [r`$100\sqrt{3}$`, r`$50$`, r`$\frac{100\sqrt{3}}{3}$`, r`$50\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`The far distance is $h\sqrt{3}$ and the near distance is $\frac{h}{\sqrt{3}}$, so $h\sqrt{3} - \frac{h}{\sqrt{3}} = \frac{2h}{\sqrt{3}} = 100$ and $h = 50\sqrt{3}$. $50$ is the boat's final distance from the lighthouse, not the height. $100\sqrt{3}$ and $\frac{100\sqrt{3}}{3}$ multiply the $100$ m by $\tan 60^{\circ}$ or $\tan 30^{\circ}$, treating it as a whole ground distance.`,
      },
      {
        question: r`A radio mast is $36$ m tall. From point $P$ on level ground the tangent of the angle of elevation to its top is $\frac{3}{4}$, and from point $Q$, farther away on the same side and in line with the base, the tangent is $\frac{1}{3}$. How far apart are $P$ and $Q$, in meters?`,
        options: [r`$60$`, r`$48$`, r`$108$`, r`$156$`],
        correctAnswer: 0,
        explanation: r`Each ground distance is the height divided by the tangent: $36 \div \frac{3}{4} = 48$ and $36 \div \frac{1}{3} = 108$. The points are on the same side, so the distances subtract: $108 - 48 = 60$. $48$ and $108$ are the two distances on their own, and $156$ adds them, which fits points on opposite sides.`,
      },
      {
        question: r`From a point on a level field, the angle of elevation to the top of a tree has a tangent of $0.2$. From a point $12$ m closer to the tree, the tangent is $0.25$. What is the height of the tree, in meters?`,
        options: [r`$2.4$`, r`$12$`, r`$3$`, r`$240$`],
        correctAnswer: 1,
        explanation: r`The ground distances are $\frac{h}{0.2} = 5h$ and $\frac{h}{0.25} = 4h$, so $5h - 4h = 12$ and $h = 12$. $2.4$ and $3$ multiply the $12$ m by one tangent, treating the walk as the whole distance to the tree. $240$ divides $12$ by the difference of the tangents, $0.05$, instead of using the difference of the distances.`,
      },
    ],
  },
  [r`Two observers on opposite sides of a balloon, in line with the point below it, sight it at two angles. Do their ground distances add or subtract?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The top of a pylon is $20$ m above level ground. Two stakes are on opposite sides of the pylon, in line with its base. From the stakes, the tangents of the angles of elevation to the top are $0.5$ and $0.4$. How far apart are the stakes, in meters?`,
        options: [r`$10$`, r`$18$`, r`$90$`, r`$50$`],
        correctAnswer: 2,
        explanation: r`The ground distances are $\frac{20}{0.5} = 40$ and $\frac{20}{0.4} = 50$. The stakes are on opposite sides, so the distances add to $90$. $10$ subtracts them, which is right only for stakes on the same side. $50$ is one distance alone, and $18$ multiplies the height by the tangents instead of dividing.`,
      },
      {
        question: r`Two students stand $140$ ft apart with a flagpole between them, in line with its base. From where they stand, the tangents of the angles of elevation to the top of the pole are $\frac{1}{3}$ and $\frac{1}{4}$. How tall is the pole, in feet?`,
        options: [r`$35$`, r`$20$`, r`$140$`, r`$240$`],
        correctAnswer: 1,
        explanation: r`The ground distances are $3h$ and $4h$, and with the pole between the students they add: $7h = 140$, so $h = 20$. $140$ comes from subtracting, $4h - 3h = 140$. $35$ is $140 \times \frac{1}{4}$, and $240$ divides $140$ by the sum of the tangents instead of the sum of the distances.`,
      },
      {
        question: r`A bird sits on top of a pole of height $h$. Two cameras are on level ground on opposite sides of the pole, in line with its base. One camera is $2h$ from the base and the other is $5h$ from it, and the cameras are $42$ m apart. What is $h$, in meters?`,
        options: [r`$8.4$`, r`$14$`, r`$6$`, r`$21$`],
        correctAnswer: 2,
        explanation: r`On opposite sides, the two ground distances together make the gap between the cameras: $2h + 5h = 42$, so $h = 6$. $14$ comes from $5h - 2h = 42$, the same-side set-up. $21$ and $8.4$ each use only one of the distances, $2h = 42$ or $5h = 42$.`,
      },
      {
        question: r`A drone hovers above a straight level road. Two people on the road, on opposite sides of the point below the drone and $80$ m apart, see it at angles of elevation of $30^{\circ}$ and $60^{\circ}$. What is the drone's height, in meters?`,
        options: [r`$20\sqrt{3}$`, r`$40\sqrt{3}$`, r`$80\sqrt{3}$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`The ground distances are $h\sqrt{3}$ and $\frac{h}{\sqrt{3}}$, which add to $\frac{4h}{\sqrt{3}} = 80$, so $h = 20\sqrt{3}$. Subtracting them gives $\frac{2h}{\sqrt{3}} = 80$ and the planted $40\sqrt{3}$. $20$ is the nearer person's ground distance, and $80\sqrt{3}$ multiplies the whole gap by $\tan 60^{\circ}$.`,
      },
      {
        question: r`A kite flies above a point between two friends, who stand $120$ m apart on level ground in line with that point. The tangents of their angles of elevation to the kite are $2$ and $1$. How far, in meters, is the friend with the steeper sighting from the point directly below the kite?`,
        options: [r`$60$`, r`$40$`, r`$80$`, r`$240$`],
        correctAnswer: 1,
        explanation: r`The distances are $\frac{h}{2}$ and $h$, and they add to $120$, so $h = 80$ and the friend with tangent $2$ is $\frac{80}{2} = 40$ m away. $80$ is the height (and the other friend's distance). $240$ is the height found by subtracting the distances, and $60$ just halves the gap.`,
      },
      {
        question: r`A lamp is mounted $15$ m above a level plaza. Two benches are on opposite sides of the lamp post, in line with its base. From one bench the angle of elevation to the lamp is $45^{\circ}$, and from the other its tangent is $0.25$. How far apart are the benches, in meters?`,
        options: [r`$18.75$`, r`$75$`, r`$45$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`The ground distances are $\frac{15}{1} = 15$ and $\frac{15}{0.25} = 60$, and on opposite sides they add to $75$. $45$ subtracts them, which fits benches on the same side. $60$ is one distance alone, and $18.75$ multiplies the height by the tangents instead of dividing.`,
      },
    ],
  },
  [r`From a roof, you know the angle of depression to a shorter building's base and to its roof. How do you find the shorter building's height?`]: {
    kind: 'calc',
    more: [
      {
        question: r`From the top of a $90$ m tower, the angle of depression to the base of a nearby building has a tangent of $3$, and the angle of depression to that building's roof has a tangent of $0.5$. What is the height of the building, in meters?`,
        options: [r`$75$`, r`$15$`, r`$30$`, r`$45$`],
        correctAnswer: 0,
        explanation: r`The gap is $\frac{90}{3} = 30$ m, and the line of sight to the roof drops $30 \times 0.5 = 15$ m. The building's height is $90 - 15 = 75$ m. $15$ is the drop below the observer and $30$ is the gap. $45$ is $90 \times 0.5$, which uses the tower's height as the horizontal distance.`,
      },
      {
        question: r`A crane operator sits $48$ m above level ground. The angle of depression to the foot of a storage tank has a tangent of $0.8$, and the angle of depression to the top of the tank has a tangent of $0.2$. How tall is the tank, in meters?`,
        options: [r`$36$`, r`$12$`, r`$38.4$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`The horizontal gap is $\frac{48}{0.8} = 60$ m, and the sighting to the top drops $60 \times 0.2 = 12$ m, so the tank is $48 - 12 = 36$ m tall. $12$ is the drop and $60$ is the gap. $38.4$ comes from a drop of $48 \times 0.2$, using the operator's height where the gap belongs.`,
      },
      {
        question: r`From a roof $50$ m above the ground, the angle of depression to the base of a second building has a tangent of $2$. The second building is $40$ m tall. What is the tangent of the angle of depression from the first roof to the roof of the second building?`,
        options: [r`$0.2$`, r`$1.6$`, r`$2.5$`, r`$0.4$`],
        correctAnswer: 3,
        explanation: r`The gap is $\frac{50}{2} = 25$ m and the second roof is $50 - 40 = 10$ m below the observer, so the tangent is $\frac{10}{25} = 0.4$. $1.6$ uses the building's full height, $\frac{40}{25}$, instead of the drop. $2.5$ inverts the ratio, and $0.2$ divides the drop by the observer's height instead of the gap.`,
      },
      {
        question: r`Two buildings stand $20$ m apart on level ground. From the roof of the taller one, the angle of depression to the roof of the shorter one has a tangent of $0.6$. The shorter building is $23$ m tall. How tall is the taller building, in meters?`,
        options: [r`$35$`, r`$11$`, r`$12$`, r`$43$`],
        correctAnswer: 0,
        explanation: r`The line of sight drops $20 \times 0.6 = 12$ m across the gap, so the taller roof is $12$ m above the shorter one: $23 + 12 = 35$ m. $12$ is only the drop between the roofs. $11$ subtracts the drop from the shorter building, and $43$ adds the gap instead of the drop.`,
      },
      {
        question: r`A lookout stands on a platform $30$ m above flat ground. The angle of depression to the base of a silo is $60^{\circ}$, and the angle of depression to the top of the silo is $30^{\circ}$. What is the height of the silo, in meters?`,
        options: [r`$10$`, r`$10\sqrt{3}$`, r`$30 - 10\sqrt{3}$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`The gap is $\frac{30}{\tan 60^{\circ}} = 10\sqrt{3}$ m, and the sighting to the top drops $10\sqrt{3} \times \tan 30^{\circ} = 10$ m. The silo is $30 - 10 = 20$ m tall. $10$ is the drop and $10\sqrt{3}$ is the gap. $30 - 10\sqrt{3}$ subtracts the gap from the platform height instead of the drop.`,
      },
      {
        question: r`From a balcony $24$ m above a courtyard, the angle of depression to the foot of a lamp post has a tangent of $1.2$, and the angle of depression to the top of the lamp post has a tangent of $0.9$. How tall is the lamp post, in meters?`,
        options: [r`$7.2$`, r`$18$`, r`$20$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The gap is $\frac{24}{1.2} = 20$ m, and the sighting to the top drops $20 \times 0.9 = 18$ m, so the post is $24 - 18 = 6$ m tall. $18$ is the drop below the balcony and $20$ is the gap. $7.2$ multiplies the balcony height by the difference of the tangents, which skips finding the gap.`,
      },
    ],
  },
  [r`A stem gives $\sin A = \frac{9}{41}$ and a hypotenuse of $82$, then asks for area or perimeter.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Triangle $JKL$ has a square corner at $L$, $\cos K = \frac{12}{13}$, and its shorter leg measures $20$. What is the sum of all three side lengths?`,
        options: [r`$30$`, r`$68$`, r`$120$`, r`$480$`],
        correctAnswer: 2,
        explanation: r`The sides are $5k$, $12k$ and $13k$. The shorter leg is $5k = 20$, so $k = 4$ and the sides are $20$, $48$ and $52$, with perimeter $120$. $30$ is the perimeter of the unscaled triangle. $68$ adds only the legs, and $480$ is the area.`,
      },
      {
        question: r`Triangle $STU$ has a square corner at $T$, $\sin S = \frac{15}{17}$, and the side opposite the square corner is $34$. How long is the leg next to angle $S$?`,
        options: [r`$8$`, r`$15$`, r`$30$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`The ratio names an $8$-$15$-$17$ triangle with the $15$ opposite $S$, and $17k = 34$ gives $k = 2$. The leg next to $S$ is $8k = 16$. $30$ is the leg opposite $S$. $8$ and $15$ are the unscaled ratio numbers, not lengths.`,
      },
      {
        question: r`A straight zip line makes an angle $x$ with level ground, and $\sin x = 0.8$. Between its two ends the horizontal distance is $15$ m. How many meters lower is the bottom end than the top end?`,
        options: [r`$12$`, r`$18.75$`, r`$25$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`$\sin x = \frac{4}{5}$, so the drop is $4k$, the line is $5k$ and the horizontal distance is $3k = 15$. Then $k = 5$ and the drop is $20$ m. $12$ is $15 \times 0.8$, which treats the horizontal distance as the hypotenuse. $25$ is the length of the line, and $18.75$ is $15 \div 0.8$.`,
      },
      {
        question: r`Triangle $ABC$ has a $90^{\circ}$ angle at $C$ and $\tan A = \frac{24}{7}$. Its longer leg measures $72$. What is the sum of all three side lengths?`,
        options: [r`$56$`, r`$168$`, r`$93$`, r`$756$`],
        correctAnswer: 1,
        explanation: r`The sides are $7k$, $24k$ and $25k$, and the longer leg is $24k = 72$, so $k = 3$. The sides are $21$, $72$ and $75$, and the perimeter is $168$. $56$ is the unscaled $7 + 24 + 25$. $93$ adds only the legs, and $756$ is the area.`,
      },
      {
        question: r`The three sides of a right triangle add up to $140$, and one acute angle $A$ has $\cos A = \frac{20}{29}$. How long is the hypotenuse?`,
        options: [r`$29$`, r`$40$`, r`$42$`, r`$58$`],
        correctAnswer: 3,
        explanation: r`The sides are $20k$, $21k$ and $29k$, so the perimeter is $70k = 140$ and $k = 2$. The hypotenuse is $29k = 58$. $29$ is the unscaled ratio number. $40$ and $42$ are the two legs of the scaled triangle.`,
      },
      {
        question: r`A right triangle encloses an area of $120$ square units, and for its acute angle $A$, $\sin A = \frac{5}{13}$. How long is its hypotenuse?`,
        options: [r`$13$`, r`$24$`, r`$26$`, r`$52$`],
        correctAnswer: 2,
        explanation: r`The legs are $5k$ and $12k$, so the area is $\frac{1}{2}(5k)(12k) = 30k^{2} = 120$, which gives $k = 2$ and a hypotenuse of $13k = 26$. $52$ uses $k = 4$, forgetting that area scales by $k^{2}$. $13$ is the unscaled ratio number and $24$ is the longer leg.`,
      },
    ],
  },
  [r`Which Pythagorean triples should be instant recognition at this tier?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A right triangle has a hypotenuse of length $75$ and one leg of length $21$. What is the length of the other leg?`,
        options: [r`$54$`, r`$72$`, r`$70$`, r`$96$`],
        correctAnswer: 1,
        explanation: r`$21 = 3(7)$ and $75 = 3(25)$, so the triangle is a $7$-$24$-$25$ scaled by $3$ and the other leg is $3(24) = 72$. $54$ subtracts the leg from the hypotenuse and $96$ adds them. $70$ does not fit, because $21^{2} + 70^{2}$ is not $75^{2}$.`,
      },
      {
        question: r`A rectangle has a diagonal of length $58$ and one side of length $40$. What is the perimeter of the rectangle?`,
        options: [r`$164$`, r`$42$`, r`$82$`, r`$196$`],
        correctAnswer: 0,
        explanation: r`The side, the other side and the diagonal form a $20$-$21$-$29$ triangle scaled by $2$, so the other side is $42$ and the perimeter is $2(40 + 42) = 164$. $42$ is the missing side, one step early. $82$ adds two sides instead of four, and $196$ uses the diagonal as a side.`,
      },
      {
        question: r`A shelf bracket is a right triangle. Its slanted edge is $39$ cm long and its horizontal edge is $36$ cm long. What is the area of the bracket, in square centimeters?`,
        options: [r`$540$`, r`$270$`, r`$90$`, r`$702$`],
        correctAnswer: 1,
        explanation: r`$36 = 3(12)$ and $39 = 3(13)$, so the bracket is a $5$-$12$-$13$ triangle scaled by $3$ and its vertical edge is $15$ cm. The area is $\frac{1}{2}(36)(15) = 270$. $540$ leaves out the half and $90$ is the perimeter. $702$ uses the slanted edge as a leg, $\frac{1}{2}(36)(39)$.`,
      },
      {
        question: r`Which of the following sets of three lengths are the sides of a right triangle?`,
        options: [r`$10$, $24$, $26$`, r`$9$, $40$, $42$`, r`$14$, $48$, $52$`, r`$16$, $30$, $36$`],
        correctAnswer: 0,
        explanation: r`$10$, $24$, $26$ is the $5$-$12$-$13$ triple doubled, so it is a right triangle. The others each miss a triple by a little: $9$-$40$ needs $41$, $14$-$48$ needs $50$ (a doubled $7$-$24$-$25$), and $16$-$30$ needs $34$ (a doubled $8$-$15$-$17$).`,
      },
      {
        question: r`A plank $6.5$ m long leans against a vertical wall with its foot $2.5$ m from the wall on level ground. How high up the wall does the plank reach, in meters?`,
        options: [r`$4$`, r`$5.5$`, r`$7$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$2.5$ and $6.5$ are half of $5$ and $13$, so the triangle is a $5$-$12$-$13$ scaled by $\frac{1}{2}$ and the height is $6$ m. $4$ subtracts the foot distance from the length. $5.5$ and $7$ do not satisfy $2.5^{2} + h^{2} = 6.5^{2}$.`,
      },
      {
        question: r`A ship sails $100$ km due north and then $105$ km due east. How far is it from its starting point, in kilometers?`,
        options: [r`$125$`, r`$145$`, r`$155$`, r`$205$`],
        correctAnswer: 1,
        explanation: r`$100 = 5(20)$ and $105 = 5(21)$, so the two legs belong to a $20$-$21$-$29$ triangle scaled by $5$, and the distance is $5(29) = 145$ km. $205$ adds the two legs, which is the distance sailed. $125$ and $155$ do not satisfy $100^{2} + 105^{2} = c^{2}$.`,
      },
    ],
  },
  [r`The base of a ladder is pulled farther from the wall. How do you find how far the top slides down?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pole $6.5$ m long leans against a vertical wall with its foot $1.6$ m from the wall, so its top is $6.3$ m up the wall. The foot is moved $0.9$ m farther from the wall. How far does the top move down the wall, in meters?`,
        options: [r`$0.3$`, r`$0.9$`, r`$5.4$`, r`$6.0$`],
        correctAnswer: 0,
        explanation: r`The new foot distance is $2.5$ m, and $\sqrt{6.5^{2} - 2.5^{2}} = 6.0$ m (a $5$-$12$-$13$ triangle halved), so the top moves down $6.3 - 6.0 = 0.3$ m. $0.9$ assumes the top moves as far as the foot. $6.0$ is the new height, and $5.4$ subtracts $0.9$ from the old height.`,
      },
      {
        question: r`A $50$-inch board leans against a vertical wall with its lower end $14$ inches from the wall on a level floor. The lower end is slid $16$ inches farther from the wall. By how many inches does the upper end move down the wall?`,
        options: [r`$16$`, r`$32$`, r`$8$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`The upper end starts at $\sqrt{50^{2} - 14^{2}} = 48$ inches. With the lower end at $30$ inches, it is at $\sqrt{50^{2} - 30^{2}} = 40$ inches, so it moves down $8$ inches. $16$ assumes both ends move the same distance. $40$ is the new height, and $32$ subtracts $16$ from the old height.`,
      },
      {
        question: r`A $65$-inch rod leans against a vertical wall with its lower end $60$ inches from the wall on level ground. The lower end is pushed $8$ inches closer to the wall. How many inches does the upper end rise?`,
        options: [r`$8$`, r`$14$`, r`$33$`, r`$39$`],
        correctAnswer: 1,
        explanation: r`The upper end starts at $\sqrt{65^{2} - 60^{2}} = 25$ inches. With the lower end at $52$ inches, it is at $\sqrt{65^{2} - 52^{2}} = 39$ inches, a rise of $14$ inches. $8$ assumes the top rises as far as the bottom moves. $39$ is the new height, and $33$ adds $8$ to the old height.`,
      },
      {
        question: r`A $25$-foot ladder rests against a house, and the sine of the angle it makes with the flat ground is $0.8$. A painter drags its foot $9$ feet farther from the house while the top stays on the siding. By how many feet does the top drop?`,
        options: [r`$7$`, r`$9$`, r`$13$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`The top starts at $25(0.8) = 20$ feet, so the base starts at $15$ feet. After the pull the base is at $24$ feet and the top is at $\sqrt{25^{2} - 24^{2}} = 7$ feet, a slide of $13$ feet. $7$ is the new height, not the change. $9$ assumes the top drops as far as the base moves, and $11$ subtracts $9$ from the old height.`,
      },
      {
        question: r`A $10$-foot ladder is propped against a fence post, its foot $6$ feet from the post on flat turf. The foot is nudged $1$ foot farther away while the top stays against the post. How far does the top drop, in feet?`,
        options: [r`$\sqrt{51} - 7$`, r`$\sqrt{51}$`, r`$1$`, r`$8 - \sqrt{51}$`],
        correctAnswer: 3,
        explanation: r`The top starts at $\sqrt{10^{2} - 6^{2}} = 8$ feet. With the base at $7$ feet, the top is at $\sqrt{10^{2} - 7^{2}} = \sqrt{51}$ feet, so it slides $8 - \sqrt{51}$ feet. $\sqrt{51}$ is the new height, and $1$ assumes the top drops as far as the base moves. $\sqrt{51} - 7$ compares the new height with the new base distance.`,
      },
      {
        question: r`A $50$-cm rod leans against a vertical wall on a level table. Its upper end slides down the wall from a height of $48$ cm to a height of $30$ cm. How many centimeters does its lower end move away from the wall?`,
        options: [r`$14$`, r`$18$`, r`$26$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`At a height of $48$ cm the lower end is $\sqrt{50^{2} - 48^{2}} = 14$ cm from the wall, and at $30$ cm it is $\sqrt{50^{2} - 30^{2}} = 40$ cm from the wall, so it moves $26$ cm. $18$ assumes the lower end moves as far as the upper end drops. $14$ and $40$ are the two positions, not the change.`,
      },
    ],
  },
  [r`A stem reads $\sin(\text{expression}_1) = \cos(\text{expression}_2)$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Suppose $\cos(3y - 10^{\circ}) = \sin(y + 20^{\circ})$, where both of these angles are acute. Solve for $y$.`,
        options: [r`$15$`, r`$40$`, r`$20$`, r`$50$`],
        correctAnswer: 2,
        explanation: r`The two angles are complementary, so $(3y - 10) + (y + 20) = 90$, which gives $4y = 80$ and $y = 20$. $15$ comes from setting the expressions equal. $50$ and $40$ are the measures of the two angles themselves, not the value of $y$.`,
      },
      {
        question: r`Both $a + 40^{\circ}$ and $2a - 10^{\circ}$ are acute, and the sine of the first equals the cosine of the second. Evaluate $\cos(2a - 10^{\circ})$.`,
        options: [r`$\frac{\sqrt{3}}{2}$`, r`$\frac{1}{2}$`, r`$\frac{\sqrt{2}}{2}$`, r`$\frac{\sqrt{3}}{3}$`],
        correctAnswer: 0,
        explanation: r`The angles add to $90$: $3a + 30 = 90$, so $a = 20$ and $2a - 10 = 30$. Then $\cos 30^{\circ} = \frac{\sqrt{3}}{2}$. $\frac{1}{2}$ is the cosine of the other angle, $60^{\circ}$. $\frac{\sqrt{2}}{2}$ comes from setting the angles equal to $45^{\circ}$ each, and $\frac{\sqrt{3}}{3}$ is $\tan 30^{\circ}$.`,
      },
      {
        question: r`If $\sin 28^{\circ} = \cos k^{\circ}$ and $0 < k < 90$, what is the value of $k$?`,
        options: [r`$28$`, r`$118$`, r`$62$`, r`$152$`],
        correctAnswer: 2,
        explanation: r`The sine of an angle equals the cosine of its complement, so $k = 90 - 28 = 62$. $28$ sets the two angles equal, which works only at $45^{\circ}$. $152$ makes the angles add to $180$, and $118$ adds $90$ instead of subtracting from it; neither is acute.`,
      },
      {
        question: r`If $\sin\left(\frac{\pi}{5}\right) = \cos x$ and $0 < x < \frac{\pi}{2}$, what is the value of $x$, in radians?`,
        options: [r`$\frac{\pi}{5}$`, r`$\frac{4\pi}{5}$`, r`$\frac{3\pi}{10}$`, r`$\frac{7\pi}{10}$`],
        correctAnswer: 2,
        explanation: r`In radians, complementary angles add to $\frac{\pi}{2}$, so $x = \frac{\pi}{2} - \frac{\pi}{5} = \frac{3\pi}{10}$. $\frac{\pi}{5}$ sets the angles equal. $\frac{4\pi}{5}$ makes them add to $\pi$, and $\frac{7\pi}{10}$ adds $\frac{\pi}{2}$ instead of subtracting from it.`,
      },
      {
        question: r`Acute angles $x^{\circ}$ and $y^{\circ}$ satisfy $\cos x^{\circ} = \sin y^{\circ}$, and $x$ is four times $y$. Solve for $x$.`,
        options: [r`$18$`, r`$36$`, r`$144$`, r`$72$`],
        correctAnswer: 3,
        explanation: r`The angles are complementary, so $x + y = 90$. With $x = 4y$, $5y = 90$, so $y = 18$ and $x = 72$. $18$ is $y$, the other angle. $144$ and $36$ come from making the angles add to $180$.`,
      },
      {
        question: r`Two acute angles, $(2w + 12)^{\circ}$ and $(w + 3)^{\circ}$, satisfy $\sin(2w + 12^{\circ}) = \cos(w + 3^{\circ})$. Solve for $w$.`,
        options: [r`$25$`, r`$28$`, r`$55$`, r`$62$`],
        correctAnswer: 0,
        explanation: r`The angles must add to $90$: $(2w + 12) + (w + 3) = 90$, so $3w = 75$ and $w = 25$. $55$ comes from making the angles add to $180$. $62$ and $28$ are the measures of the two angles at the correct $w$, not $w$ itself.`,
      },
    ],
  },
  [r`In a right triangle with acute angles $D$ and $F$, how are the trig ratios of $F$ related to those of $D$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A roof truss forms triangle $ABC$ with a square corner at $C$. If $\cos A = 0.35$, what is $\sin B$?`,
        options: [r`$0.65$`, r`$0.35$`, r`$0.94$`, r`$2.86$`],
        correctAnswer: 1,
        explanation: r`$A$ and $B$ are complementary, so $\sin B = \cos A = 0.35$: both are the side adjacent to $A$ over the hypotenuse. $0.65$ subtracts from $1$, which is not how the ratios are related. $0.94$ is about $\sin A$, and $2.86$ is the reciprocal of $0.35$.`,
      },
      {
        question: r`Triangle $DEF$ has a square corner at $E$, and $\tan D = 2.5$. Compute $\tan F$.`,
        options: [r`$0.6$`, r`$0.4$`, r`$1.5$`, r`$2.5$`],
        correctAnswer: 1,
        explanation: r`The tangents of the two acute angles of a right triangle are reciprocals, so $\tan F = \frac{1}{2.5} = 0.4$. $2.5$ repeats $\tan D$. $1.5$ subtracts $1$ and $0.6$ subtracts the correct value from $1$; neither is a relationship between these ratios.`,
      },
      {
        question: r`Triangle $DEF$ has a square corner at $E$ and $\cos D = \frac{24}{25}$. Compute $\sin F + \cos F$.`,
        options: [r`$\frac{48}{25}$`, r`$\frac{17}{25}$`, r`$\frac{14}{25}$`, r`$\frac{31}{25}$`],
        correctAnswer: 3,
        explanation: r`$\sin F = \cos D = \frac{24}{25}$. In the $7$-$24$-$25$ triangle, $\sin D = \frac{7}{25}$, and $\cos F = \sin D = \frac{7}{25}$, so the sum is $\frac{31}{25}$. $\frac{48}{25}$ uses $\frac{24}{25}$ for both. $\frac{17}{25}$ subtracts, and $\frac{14}{25}$ uses $\frac{7}{25}$ for both.`,
      },
      {
        question: r`Triangle $ABC$ has a square corner at $C$, and $\tan A = m$ for some positive number $m$. Which expression equals $\tan A \cdot \tan B$?`,
        options: [r`$1$`, r`$m^{2}$`, r`$2m$`, r`$\frac{1}{m^{2}}$`],
        correctAnswer: 0,
        explanation: r`$A$ and $B$ are the acute angles, so $\tan B = \frac{1}{\tan A} = \frac{1}{m}$ and the product is $m \cdot \frac{1}{m} = 1$. $m^{2}$ takes $\tan B$ to be equal to $\tan A$. $\frac{1}{m^{2}}$ inverts both tangents, and $2m$ adds instead of multiplying.`,
      },
      {
        question: r`Triangle $DEF$ has a square corner at $E$, and $\cos F = 0.6$. Compute $\tan D$.`,
        options: [r`$\frac{3}{5}$`, r`$\frac{4}{5}$`, r`$\frac{3}{4}$`, r`$\frac{4}{3}$`],
        correctAnswer: 2,
        explanation: r`$\sin D = \cos F = \frac{3}{5}$, so the side opposite $D$ is $3$, the hypotenuse is $5$ and the side adjacent to $D$ is $4$. Then $\tan D = \frac{3}{4}$. $\frac{4}{3}$ is $\tan F$. $\frac{3}{5}$ is $\sin D$ and $\frac{4}{5}$ is $\cos D$.`,
      },
      {
        question: r`Triangle $DEF$ has a square corner at $E$, and $\sin D = \frac{20}{29}$. Compute the product $\cos F \cdot \tan F$.`,
        options: [r`$\frac{21}{29}$`, r`$\frac{20}{29}$`, r`$\frac{20}{21}$`, r`$\frac{400}{609}$`],
        correctAnswer: 0,
        explanation: r`The sides are $20$-$21$-$29$ with the $20$ opposite $D$. $\cos F = \sin D = \frac{20}{29}$ and $\tan F = \frac{1}{\tan D} = \frac{21}{20}$, so the product is $\frac{21}{29}$. $\frac{400}{609}$ multiplies by $\tan D = \frac{20}{21}$ instead of its reciprocal. $\frac{20}{29}$ stops at $\cos F$, and $\frac{20}{21}$ is $\tan D$.`,
      },
    ],
  },
  [r`A line parallel to one side of a triangle cuts it, with $AD:DB = 3:4$. What is the area ratio, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In triangle $ABC$, $D$ is on $\overline{AB}$ and $E$ is on $\overline{AC}$, with $\overline{DE}$ parallel to $\overline{BC}$ and $AD:DB = 2:1$. Triangle $ADE$ has area $16$. What is the area of quadrilateral $DBCE$?`,
        options: [r`$4$`, r`$8$`, r`$20$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`$AD:AB = 2:3$, so triangle $ADE$ has $\frac{4}{9}$ of the whole area and triangle $ABC$ has area $36$. The quadrilateral is $36 - 16 = 20$. $36$ is the whole triangle. $4$ squares the part-to-part ratio $2:1$, and $8$ uses it unsquared.`,
      },
      {
        question: r`In triangle $PQR$, $S$ is on $\overline{PQ}$ and $T$ is on $\overline{PR}$, with $\overline{ST}$ parallel to $\overline{QR}$ and $PS:SQ = 3:1$. Quadrilateral $SQRT$ has area $35$. What is the area of triangle $PST$?`,
        options: [r`$80$`, r`$105$`, r`$45$`, r`$315$`],
        correctAnswer: 2,
        explanation: r`$PS:PQ = 3:4$, so triangle $PST$ has $\frac{9}{16}$ of the whole area and the quadrilateral has $\frac{7}{16}$. From $\frac{7}{16}$ of the whole being $35$, the whole is $80$ and triangle $PST$ is $45$. $80$ is the whole triangle. $315$ squares $3:1$ and $105$ uses it unsquared.`,
      },
      {
        question: r`In triangle $ABC$, a segment parallel to $\overline{BC}$ joins $D$ on $\overline{AB}$ to $E$ on $\overline{AC}$, and $AD:DB = 1:3$. What fraction of the area of triangle $ABC$ lies in quadrilateral $DBCE$?`,
        options: [r`$\frac{15}{16}$`, r`$\frac{1}{16}$`, r`$\frac{3}{4}$`, r`$\frac{8}{9}$`],
        correctAnswer: 0,
        explanation: r`$AD:AB = 1:4$, so triangle $ADE$ has $\frac{1}{16}$ of the area and the quadrilateral has the other $\frac{15}{16}$. $\frac{1}{16}$ is the small triangle, not the quadrilateral. $\frac{8}{9}$ squares the part-to-part ratio $1:3$, and $\frac{3}{4}$ uses lengths instead of areas.`,
      },
      {
        question: r`In triangle $ABC$, $D$ is on $\overline{AB}$ and $E$ is on $\overline{AC}$, with $\overline{DE}$ parallel to $\overline{BC}$. If $AD:DB = 5:3$ and $DE = 15$, what is the length of $\overline{BC}$?`,
        options: [r`$9$`, r`$25$`, r`$40$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`The similar triangles are $ADE$ and $ABC$, so the ratio that matters is $AD:AB = 5:8$. Then $\frac{15}{BC} = \frac{5}{8}$ and $BC = 24$. $25$ and $9$ use the part-to-part ratio $5:3$ in one direction or the other. $40$ uses $3:8$.`,
      },
      {
        question: r`In triangle $ABC$, $D$ is on $\overline{AB}$ and $E$ is on $\overline{AC}$, with $\overline{DE}$ parallel to $\overline{BC}$. Triangle $ADE$ has area $4$ and triangle $ABC$ has area $25$. What is the ratio $AD:DB$?`,
        options: [r`$2:5$`, r`$2:3$`, r`$4:21$`, r`$4:25$`],
        correctAnswer: 1,
        explanation: r`The area ratio $\frac{4}{25}$ is the square of the length ratio, so $AD:AB = 2:5$ and the rest of the side is $3$ parts: $AD:DB = 2:3$. $2:5$ is the part-to-whole ratio, one step early. $4:25$ and $4:21$ are area ratios, not length ratios.`,
      },
      {
        question: r`A triangular field has area $200$ square meters. A straight fence parallel to one side meets each of the other two sides $8$ m from the opposite corner and $2$ m from that side's end. What is the area, in square meters, of the strip between the fence and the parallel side?`,
        options: [r`$12.5$`, r`$40$`, r`$128$`, r`$72$`],
        correctAnswer: 3,
        explanation: r`The fence cuts off a triangle whose sides are $\frac{8}{10}$ of the field's, so its area is $\frac{16}{25}(200) = 128$ and the strip is $200 - 128 = 72$. $128$ is the cut-off triangle. $40$ takes the strip as $\frac{2}{10}$ of the area, and $12.5$ squares the part-to-part ratio $2:8$.`,
      },
    ],
  },
  [r`Two similar figures, and the item gives the DIFFERENCE of their areas rather than either area.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two similar rectangles have corresponding sides of length $8$ and $12$. The larger rectangle has $50$ square units more area than the smaller. What is the area of the larger rectangle, in square units?`,
        options: [r`$40$`, r`$90$`, r`$100$`, r`$112.5$`],
        correctAnswer: 1,
        explanation: r`The linear factor is $1.5$, so the areas are $A$ and $2.25A$, and $1.25A = 50$ gives $A = 40$. The larger rectangle is $40 + 50 = 90$. $40$ is the smaller rectangle. $100$ divides by $k - 1 = 0.5$, and $112.5$ multiplies the difference by $2.25$.`,
      },
      {
        question: r`Two similar pentagons have corresponding sides of length $3$ and $15$. The area of the larger exceeds the area of the smaller by $96$ square units. What is the area of the smaller pentagon, in square units?`,
        options: [r`$3.84$`, r`$4$`, r`$24$`, r`$100$`],
        correctAnswer: 1,
        explanation: r`The linear factor is $5$, so the difference is $(25 - 1)A = 24A = 96$ and $A = 4$. $24$ divides by $k - 1 = 4$. $3.84$ divides the difference by $k^{2} = 25$, and $100$ is the larger pentagon.`,
      },
      {
        question: r`A poster is an enlargement of a photograph, with every length tripled. The poster's area is $240$ square inches greater than the photograph's. What is the area of the poster, in square inches?`,
        options: [r`$270$`, r`$30$`, r`$120$`, r`$360$`],
        correctAnswer: 0,
        explanation: r`Tripling lengths multiplies area by $9$, so $9A - A = 8A = 240$ and the photograph is $A = 30$. The poster is $270$. $30$ is the photograph, not the poster. $120$ and $360$ come from $3A - A = 240$, which uses the linear factor for area.`,
      },
      {
        question: r`Two triangles are similar. The smaller has area $20$ square units, and the larger has $60$ square units more area. A side of the smaller triangle has length $7$. What is the length of the corresponding side of the larger triangle?`,
        options: [r`$14$`, r`$21$`, r`$28$`, r`$7\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`The larger area is $80$, so $k^{2} = \frac{80}{20} = 4$ and $k = 2$. The corresponding side is $7 \times 2 = 14$. $7\sqrt{3}$ takes $k^{2}$ from the difference alone, $\frac{60}{20} = 3$, and $21$ uses that $3$ as $k$. $28$ uses the area ratio $4$ as the linear factor.`,
      },
      {
        question: r`Two similar triangles have corresponding sides of length $9$ and $12$. The larger triangle's area is bigger by $28$ square units. What is the area of the smaller triangle, in square units?`,
        options: [r`$15.75$`, r`$64$`, r`$84$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`The linear factor is $\frac{4}{3}$, so the difference is $\left(\frac{16}{9} - 1\right)A = \frac{7}{9}A = 28$ and $A = 36$. $84$ uses $k - 1 = \frac{1}{3}$. $15.75$ divides the difference by $k^{2}$, and $64$ is the larger triangle.`,
      },
      {
        question: r`Two similar hexagons have perimeters of $30$ and $60$. The difference between their areas is $45$ square units. What is the area of the smaller hexagon, in square units?`,
        options: [r`$11.25$`, r`$45$`, r`$15$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`Perimeters are lengths, so the linear factor is $2$ and the areas are $A$ and $4A$. Then $3A = 45$ and $A = 15$. $45$ uses $k - 1 = 1$. $11.25$ divides the difference by $4$, and $60$ is the larger hexagon.`,
      },
    ],
  },
}
