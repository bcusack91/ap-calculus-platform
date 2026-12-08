export const lessonData = {
  topicSlug: 'sat-circles-advanced',
  sections: [
    {
      id: 'circ-adv-p2-traps',
      type: 'text' as const,
      content: `# Circles: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Faster Routes**

Word problems about circles hide two things: an arc length dressed as motion, and a chain of steps with a wrong answer waiting at every link.

### Trap Family 1: Revolutions Are Arc Length

One revolution moves a point on the rim through one circumference, $2\\pi r$.

**A carousel horse is $4$ m from the center of a carousel that turns at a constant $2.5$ revolutions per minute. How far does the horse travel in $36$ seconds?**

| Step | Work |
|------|------|
| Time in minutes | $36$ s $= 0.6$ min |
| Revolutions | $2.5 \\times 0.6 = 1.5$ |
| Distance | $1.5 \\times 2\\pi(4) = 12\\pi \\approx 37.7$ m |

**Planted choices:** $1.5$ (revolutions, not meters), $62.8$ (a full minute) and $18.85$ (using $\\pi r$ for one revolution).

### Rotation Units

One revolution is $2\\pi$ radians, or $360$ degrees. Rates come per second or per minute, and hard items give the rate in one unit of time and the duration in the other, so convert the time before multiplying.

**A turntable turns through $\\frac{3\\pi}{2}$ radians each second. How many revolutions does it make in one minute?**

In $60$ seconds it turns through $90\\pi$ radians, and $90\\pi \\div 2\\pi = 45$ revolutions. The planted choices are $0.75$ (revolutions in one second) and $90$ (dividing by $\\pi$ instead of $2\\pi$).

### Rolling and Radians per Second

When the rate is in radians, use $s = r\\theta$ directly. Rolling without slipping means the distance moved along the ground equals the arc turned.

**A conveyor roller of radius $0.25$ m turns through $6$ radians each second. How far does the belt move in $20$ seconds?**

Each second the belt moves $0.25 \\times 6 = 1.5$ m, so in $20$ seconds it moves $30$ m.

**Planted choices:** $1.5$ (one second only), $60$ (the diameter used as $r$) and any answer that first converts the radians to degrees. $s = r\\theta$ takes radians only.

### Height on a Vertical Wheel

**A paint mark on the rim of a vertical flywheel of radius $4$ m starts at the lowest point. The wheel turns through $\\frac{2\\pi}{3}$ radians. How high is the mark above where it started?**

Measure from the center. The center is $r$ above the lowest point, and after a turn of $\\theta$ from the bottom the mark is $r\\cos\\theta$ **below** the center. So

$$\\text{height} = r - r\\cos\\theta = 4 - 4\\cos 120^{\\circ} = 4 + 2 = 6 \\text{ m}$$

**Planted choices:** $2$ (the height above the center only), $4$ (the radius) and $7.5$ (from $4 + 4\\sin 120^{\\circ}$, the wrong ratio).

### Height: Which Side of the Center

Past a quarter turn the cosine is negative, so subtracting it adds to the height and the mark is above the center. Before a quarter turn the mark is still below the center.

**The same flywheel turns through only $\\frac{\\pi}{3}$ radians from the lowest point. How high is the mark above its start?**

$4 - 4\\cos 60^{\\circ} = 4 - 2 = 2$ m. The planted choice is $6$, which adds the $2$ instead of subtracting it. Sketch the wheel and mark the position before you calculate: a turn of less than $90$ degrees cannot lift the mark above the center, so the answer must be less than $r$.`
    },
    {
      id: 'circ-adv-p2-q1',
      type: 'quiz' as const,
      question: `The tip of a ceiling fan blade is $0.6$ m from the center of the fan, which turns at a constant $90$ revolutions per minute. To the nearest tenth of a meter, how far does the tip of the blade travel in $10$ seconds?`,
      options: ['$15.0$', '$28.3$', '$339.3$', '$56.5$'],
      correctAnswer: 3,
      explanation: `In $10$ seconds the fan makes $90 \\times \\frac{10}{60} = 15$ revolutions, and each one moves the tip $2\\pi(0.6) = 1.2\\pi$ m, so the distance is $18\\pi \\approx 56.5$ m. $15.0$ is the number of revolutions, not a distance; $28.3$ uses $\\pi r$ for one revolution; $339.3$ is the distance in a full minute.`
    },
    {
      id: 'circ-adv-p2-q2',
      type: 'quiz' as const,
      question: `A bucket on the rim of a vertical water wheel of diameter $9$ m is at the lowest point of the wheel. The wheel then turns through $\\dfrac{3\\pi}{4}$ radians. To the nearest tenth of a meter, how high above its starting point is the bucket?`,
      options: ['$7.7$', '$1.3$', '$3.2$', '$15.4$'],
      correctAnswer: 0,
      explanation: `The radius is $4.5$ m, and the height above the lowest point is $r - r\\cos\\theta = 4.5 - 4.5\\cos 135^{\\circ} = 4.5 + 3.18 \\approx 7.7$ m. $3.2$ is the height above the center only. $1.3$ subtracts the $3.18$, treating the turn as $45$ degrees; $15.4$ uses the diameter $9$ as the radius.`
    },
    {
      id: 'circ-adv-p2-layers',
      type: 'text' as const,
      content: `### Trap Family 2: Stopping at the Wrong Layer

Applied items run **area, then volume, then cost or capacity**, and each layer's value is an answer choice. The last noun in the question tells you where to stop.

**A circular fountain of radius $7$ m is ringed by a walkway of uniform width $1$ m. The walkway is to be paved with stone $0.15$ m thick, and stone costs $90$ dollars per cubic meter. What does the stone cost?**

| Step | Work |
|------|------|
| Outer radius | $7 + 1 = 8$ m |
| Area of the ring | $\\pi(8^{2} - 7^{2}) = 15\\pi \\approx 47.12$ square meters |
| Volume | $47.12 \\times 0.15 \\approx 7.07$ cubic meters |
| Cost | $7.07 \\times 90 \\approx 636$ dollars |

**Planted choices:** $47$ (the area), $42$ (from $\\pi(1)^{2}$, treating the width as a radius) and $2714$ (paving the whole outer circle, fountain included). A ring's area is always outer circle minus inner circle.

### A Sector With a Depth and a Time

**Rain falls at $1.5$ cm per hour on a patio shaped like a sector of radius $10$ m with a central angle of $108$ degrees. How many liters fall on the patio in $20$ minutes? ($1$ cubic meter $= 1000$ liters.)**

| Step | Work |
|------|------|
| Sector area | $\\frac{108}{360}(100\\pi) = 30\\pi \\approx 94.25$ square meters |
| Depth in $20$ minutes | $\\frac{1}{3}(1.5) = 0.5$ cm $= 0.005$ m |
| Volume | $94.25 \\times 0.005 \\approx 0.471$ cubic meters |
| Liters | $471$ |

**Planted choices:** $1414$ (a full hour), $1571$ (the whole circle) and $94$ (the area). Convert centimeters to meters before multiplying, or the answer is off by a factor of $100$.

### Speed: Four Checks Before You Answer

- **Is it $r$ or $r^{2}$?** The right side of the completed square is $r^{2}$.
- **Center signs.** $(x + 3)^{2}$ means $h = -3$. For $x^{2} + y^{2} + Dx + Ey + F = 0$ the center is $\\left(-\\frac{D}{2}, -\\frac{E}{2}\\right)$.
- **Degrees or radians?** $r\\theta$ and $\\frac{1}{2}r^{2}\\theta$ take radians only.
- **Which quantity?** Half-chord or chord, arc or perimeter, area or volume or cost, the greater value or the lesser.`
    },
    {
      id: 'circ-adv-p2-q3',
      type: 'quiz' as const,
      question: `A circular pool of radius $6$ m is surrounded by a deck of uniform width $1.5$ m. The deck is a concrete slab $0.2$ m thick, and concrete costs $120$ dollars per cubic meter. To the nearest dollar, what does the concrete for the deck cost?`,
      options: ['$64$', '$170$', '$4241$', '$1527$'],
      correctAnswer: 3,
      explanation: `The outer radius is $7.5$ m, so the deck's area is $\\pi(7.5^{2} - 6^{2}) = 20.25\\pi \\approx 63.62$ square meters. The volume is $63.62 \\times 0.2 \\approx 12.72$ cubic meters, which costs $12.72 \\times 120 \\approx 1527$ dollars. $64$ is the deck's area, not a cost; $170$ uses $\\pi(1.5)^{2}$, treating the width as a radius; $4241$ pours concrete over the whole outer circle, pool included.`
    },
    {
      id: 'circ-adv-p2-q4',
      type: 'quiz' as const,
      question: `A snow machine covers a sector of a slope with radius $30$ m and a central angle of $48$ degrees, building up snow at a uniform depth of $4.5$ cm per hour over that sector. To the nearest tenth of a cubic meter, how much snow does it make in $20$ minutes?`,
      options: ['$5.7$', '$17.0$', '$42.4$', '$377.0$'],
      correctAnswer: 0,
      explanation: `The sector's area is $\\frac{48}{360}\\pi(30)^{2} = 120\\pi \\approx 377.0$ square meters. In $20$ minutes the depth is $\\frac{1}{3}(4.5) = 1.5$ cm $= 0.015$ m, so the volume is $377.0 \\times 0.015 \\approx 5.7$ cubic meters. $17.0$ uses a full hour of snow; $42.4$ covers the whole circle instead of the sector; $377.0$ is the area, not a volume.`
    }
  ]
}
