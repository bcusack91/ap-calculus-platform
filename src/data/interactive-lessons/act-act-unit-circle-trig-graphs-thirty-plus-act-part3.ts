export const lessonData = {
  topicSlug: 'act-unit-circle-trig-graphs-thirty-plus-act',
  sections: [
    {
      id: 'uctt3-build',
      type: 'text' as const,
      content: `# Unit Circle, Trig Graphs & Identities: 30+

**Part 3 of 3 — Building and Reading Sinusoidal Models**

Reminder: amplitude $= \\frac{\\max - \\min}{2}$, midline $= \\frac{\\max + \\min}{2}$, and $B = \\frac{2\\pi}{\\text{period}}$.

### Choosing the form from the start

With $A > 0$, the state at $t = 0$ picks the function:

| At t = 0 | Model |
|---|---|
| at the maximum | $A\\cos(Bt) + D$ |
| at the minimum | $-A\\cos(Bt) + D$ |
| on the midline, rising | $A\\sin(Bt) + D$ |
| on the midline, falling | $-A\\sin(Bt) + D$ |

If the first maximum comes at $t = c$ instead of 0, slide it: $A\\cos(B(t - c)) + D$. A maximum at $t = 3$ means $t - 3$, not $t + 3$.

**Worked example.** A Ferris wheel 40 meters across has its lowest point 3 meters above the ground and turns once every 12 minutes. A rider boards at the bottom at $t = 0$. Which function gives the height in meters?

- The radius, 20, is the amplitude. The center is $3 + 20 = 23$ meters up: the midline.
- $B = \\frac{2\\pi}{12} = \\frac{\\pi}{6}$.
- Boarding at the minimum calls for a negative cosine: $h(t) = -20\\cos\\left(\\frac{\\pi}{6}t\\right) + 23$. Check: $h(0) = -20 + 23 = 3$.

**Traps.** Using the boarding height, 3, as the midline. Writing B as $2\\pi \\cdot 12$. Using $+\\cos$, which starts the rider at the top. Reading a maximum-to-minimum gap as a full period, when it is half of one.`,
    },
    {
      id: 'uctt3-q1',
      type: 'quiz' as const,
      question: `The tip of a windmill blade moves between 12 meters and 32 meters above the ground, making one revolution every 5 seconds. At t = 0 the tip is level with the hub and moving upward. Which function gives the height of the tip, in meters, after t seconds?`,
      options: [
        `$10\\sin\\left(\\frac{2\\pi}{5}t\\right) + 12$`,
        `$-10\\sin\\left(\\frac{2\\pi}{5}t\\right) + 22$`,
        `$10\\cos\\left(\\frac{2\\pi}{5}t\\right) + 22$`,
        `$10\\sin\\left(\\frac{2\\pi}{5}t\\right) + 22$`,
      ],
      correctAnswer: 3,
      explanation: `The amplitude is $\\frac{32 - 12}{2} = 10$, the midline is $\\frac{32 + 12}{2} = 22$, and $B = \\frac{2\\pi}{5}$. Starting on the midline and rising matches a positive sine. The negative sine starts on the midline falling, the cosine starts at the top, 32 meters, and the + 12 version uses the lowest height as the midline.`,
    },
    {
      id: 'uctt3-q2',
      type: 'quiz' as const,
      question: `The water depth at a harbor reaches a high of 14 feet at 3:00 a.m. and its next low of 6 feet at 9:00 a.m. Which cosine function models the depth, in feet, t hours after midnight?`,
      options: [
        `$4\\cos\\left(\\frac{\\pi}{6}(t - 3)\\right) + 10$`,
        `$4\\cos\\left(\\frac{\\pi}{6}(t + 3)\\right) + 10$`,
        `$4\\cos\\left(\\frac{\\pi}{3}(t - 3)\\right) + 10$`,
        `$8\\cos\\left(\\frac{\\pi}{6}(t - 3)\\right) + 10$`,
      ],
      correctAnswer: 0,
      explanation: `The amplitude is $\\frac{14 - 6}{2} = 4$ and the midline is 10. High to low is half a period, so the period is 12 hours and $B = \\frac{2\\pi}{12} = \\frac{\\pi}{6}$; the maximum sits at $t = 3$, so the input is $t - 3$. $t + 3$ reads the shift backward and puts the high at 9:00 p.m. the day before, $\\frac{\\pi}{3}$ treats the 6-hour gap as a full period, and 8 uses the whole drop as the amplitude.`,
    },
    {
      id: 'uctt3-read',
      type: 'text' as const,
      content: `### Values between the landmarks

A sinusoid does not change at a steady rate. It moves slowly near a peak and fastest at the midline. To get a value at an in-between time, put the time into the model and use exact unit-circle values. Never draw a straight line between landmarks.

**Worked example.** A buoy's height above the harbor floor is $h(t) = -3\\cos\\left(\\frac{\\pi}{6}t\\right) + 10$ feet, t in seconds. For how many seconds of each 12-second cycle is it above 11.5 feet?

- Set $h = 11.5$: $-3\\cos\\left(\\frac{\\pi}{6}t\\right) = 1.5$, so $\\cos\\left(\\frac{\\pi}{6}t\\right) = -\\frac{1}{2}$.
- Cosine is $-\\frac{1}{2}$ at $\\frac{2\\pi}{3}$ and $\\frac{4\\pi}{3}$, so $t = 4$ and $t = 8$.
- Above 11.5 feet from 4 to 8 seconds: **4 seconds**.

**Trap.** A straight-line guess (7 feet at 0 seconds, 13 at 6 seconds, 1 foot per second) puts 11.5 at 4.5 seconds and gives only 3 seconds.

### Counting peaks and solutions

$y = A\\sin(Bx)$ or $A\\cos(Bx)$ fits B full waves in an interval of length $2\\pi$, so count waves first. Each wave has one maximum, one minimum, and two crossings of any level strictly between them.

**Worked example.** How many solutions does $2\\sin(3x) = 1$ have for $0 \\le x < 2\\pi$? Three waves, and $\\sin(3x) = \\frac{1}{2}$ is crossed twice per wave: **6**.

**Trap.** Endpoints. A cosine starts at a maximum, so on a closed interval such as $0 \\le x \\le 2\\pi$, $y = \\cos(2x)$ has maxima at 0, π and 2π: three, not two.`,
    },
    {
      id: 'uctt3-q3',
      type: 'quiz' as const,
      question: `The temperature in a server room follows a cosine model. It reaches a high of 80°F at 2:00 p.m. and falls to its next low of 56°F at 2:00 a.m. According to the model, what is the temperature at 6:00 p.m.?`,
      options: [`62°F`, `68°F`, `72°F`, `74°F`],
      correctAnswer: 3,
      explanation: `The amplitude is 12, the midline is 68, and high to low is half of a 24-hour period, so $B = \\frac{\\pi}{12}$ and $T = 12\\cos\\left(\\frac{\\pi}{12}t\\right) + 68$ with t in hours after 2:00 p.m. At t = 4, $T = 12\\cos\\frac{\\pi}{3} + 68 = 6 + 68 = 74$°F. 72°F assumes a steady drop of 2 degrees per hour, 68°F is the average, and 62°F uses a 12-hour period, as if high to low were a full cycle.`,
    },
    {
      id: 'uctt3-q4',
      type: 'quiz' as const,
      question: `How many times does the graph of $y = 5\\cos(4x) + 1$ reach its maximum value on the interval $0 \\le x \\le \\pi$?`,
      options: [`2`, `3`, `4`, `5`],
      correctAnswer: 1,
      explanation: `The period is $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$, and a cosine is at its maximum at the start of each wave, so the maxima are at 0, $\\frac{\\pi}{2}$ and π: 3 times, since both endpoints are included. 2 counts the two full waves and misses the maximum at the right endpoint. 4 takes B as the number of waves, but the interval is only π long, so it holds 2 waves, and 5 is the amplitude.`,
    },
  ],
}
