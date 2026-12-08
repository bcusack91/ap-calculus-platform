export const lessonData = {
  topicSlug: 'sat-geometry-basics-advanced',
  sections: [
    {
      id: 'geob-adv-p1-intro',
      type: 'text' as const,
      content: `# Geometry Basics: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

At this level the topic is solid geometry inside a word problem. The volume formulas are on the reference sheet. The difficulty is the layer wrapped around them: a scale factor, a density, a rate, a purchase, a hidden face. Part 1 covers four archetypes, each followed by two questions.`
    },
    {
      id: 'geob-adv-p1-scaling',
      type: 'text' as const,
      content: `### Archetype 1: Scale Factors for Length, Area and Volume

Multiply every length of a solid by $k$ and every area is multiplied by $k^{2}$, every volume by $k^{3}$. When only some dimensions change, give each its own factor, raised to the power it has in the formula.

**Worked example.** A cylindrical candle is redesigned so that its radius is $40$ percent smaller and its height is doubled. What happens to its volume?

| Step | Work |
|------|------|
| Factors | radius $0.6$, height $2$ |
| Volume uses $r^{2}h$ | $(0.6)^{2}(2) = 0.72$ |
| Change | $0.72 - 1 = -0.28$, a $28$ percent decrease |

**Planted choices:** a $20$ percent increase ($0.6 \\times 2 = 1.2$, radius not squared), a $64$ percent decrease (height ignored), a $60$ percent increase (the stated percents added).

### Scaling Example 2: From an Area Ratio to a Volume Ratio

**A soap bubble, a sphere, grows until its surface area is $96$ percent greater. By what percent does its volume increase?**

| Step | Work |
|------|------|
| Area factor | $1.96$ |
| Length factor | $\\sqrt{1.96} = 1.4$ |
| Volume factor | $(1.4)^{3} = 2.744$ |
| Increase | $2.744 - 1 = 1.744$, or $174.4$ percent |

You never need the radius. Given two surface areas, divide them for the area factor. **Planted choices:** $274.4$ (the ratio reported as the increase), $96$ (the area change used for volume), $40$ (the length change).

### Scaling Example 3: Recover the Length First

**A cube has a surface area of $150$ square inches. Every edge is then made $20$ percent longer. By how many cubic inches does the volume increase?**

$6e^{2} = 150$ gives $e = 5$ and a volume of $125$. The new edge is $6$, the new volume $216$, and the increase $216 - 125 = 91$. **Planted choices:** $216$ (the new volume), $25$ (the volume raised by $20$ percent), $66$ (the increase in surface area).

### Scaling Example 4: Two Exponents in One Problem

**A solid chocolate figure uses $40$ grams of chocolate and $80$ square centimeters of foil wrap. A similar figure is made with every length $2.5$ times as great. How much chocolate and how much foil does it need?**

Chocolate fills a volume: $40 \\times (2.5)^{3} = 40 \\times 15.625 = 625$ grams. Foil covers a surface: $80 \\times (2.5)^{2} = 80 \\times 6.25 = 500$ square centimeters.

Coatings take $k^{2}$; material and weight take $k^{3}$. The wrong choices swap the exponents or use one for both.`
    },
    {
      id: 'geob-adv-p1-s1-q1',
      type: 'quiz' as const,
      question: 'A planter box is a rectangular prism with a square base. In a new design, each edge of the base is $20$ percent longer and the height is $25$ percent shorter. What is the effect on the volume of the box?',
      options: [
        'It decreases by 10 percent.',
        'It increases by 8 percent.',
        'It decreases by 5 percent.',
        'It increases by 44 percent.'
      ],
      correctAnswer: 1,
      explanation: 'The volume is (base edge)$^{2}$ times height, so the factor is $(1.2)^{2}(0.75) = 1.44 \\times 0.75 = 1.08$, an $8$ percent increase. A $10$ percent decrease comes from $1.2 \\times 0.75 = 0.9$, which uses the base edge once instead of twice. A $5$ percent decrease just adds the stated percents, and a $44$ percent increase ignores the change in height.'
    },
    {
      id: 'geob-adv-p1-s1-q2',
      type: 'quiz' as const,
      question: 'Two solid marble statues are similar in shape. Polishing the entire surface of the smaller statue costs $45$ dollars, and polishing the entire surface of the larger one, at the same price per square meter, costs $80$ dollars. The smaller statue has a mass of $54$ kilograms. What is the mass, in kilograms, of the larger statue?',
      options: [
        '$72$',
        '$96$',
        '$171$',
        '$128$'
      ],
      correctAnswer: 3,
      explanation: 'Polishing cost follows surface area, so the area factor is $\\frac{80}{45} = \\frac{16}{9}$ and the length factor is $\\frac{4}{3}$. Mass follows volume: $54 \\times \\left(\\frac{4}{3}\\right)^{3} = 54 \\times \\frac{64}{27} = 128$. $96$ applies the area factor $\\frac{16}{9}$ to the mass, $72$ applies the length factor $\\frac{4}{3}$, and $171$ squares the area factor instead of taking its square root first.'
    },
    {
      id: 'geob-adv-p1-similar',
      type: 'text' as const,
      content: `### Archetype 2: A Smaller Copy Inside the Solid

Cut a cone or pyramid parallel to its base, or partly fill a cone held point down, and the piece that contains the point is a smaller copy of the whole. Its length factor is the fraction of the height it occupies. Its volume factor is that fraction cubed.

**Worked example.** A cone-shaped hopper, point down, holds $500$ liters when full. Feed is poured in until it reaches three-fifths of the hopper's height. How many more liters fit?

| Step | Work |
|------|------|
| Length factor of the filled cone | $\\frac{3}{5}$ |
| Volume factor | $\\left(\\frac{3}{5}\\right)^{3} = \\frac{27}{125}$ |
| Feed in the hopper | $500 \\times \\frac{27}{125} = 108$ liters |
| Room left | $500 - 108 = 392$ liters |

**Planted choices:** $108$ (the feed, not the room), $300$ and $200$ (the fraction applied straight to the volume), $180$ and $320$ (the fraction squared).

### Similar-Solid Example 2: Measure From the Point

**A solid wax cone has a volume of $54$ cubic inches. It is cut parallel to its base, one-third of the way up from the base. What is the volume of the piece that contains the base?**

The copy is the top piece, and its height is $\\frac{2}{3}$ of the whole, not $\\frac{1}{3}$. Top piece: $54 \\times \\left(\\frac{2}{3}\\right)^{3} = 54 \\times \\frac{8}{27} = 16$. Base piece: $54 - 16 = 38$ cubic inches.

**Planted choices:** $16$ (the other piece), $52$ (factor $\\frac{1}{3}$, measured from the wrong end), $18$ (one-third of the height taken as one-third of the volume).

### Similar-Solid Example 3: A Depth Instead of a Fraction

**A tank is a cone with its point down. Its circular top has radius $6$ meters and the tank is $9$ meters deep. How much water is in it when the water is $3$ meters deep?**

The radius of the water's surface shrinks with the depth: $\\frac{r}{3} = \\frac{6}{9}$, so $r = 2$. Volume $= \\frac{1}{3}\\pi(2)^{2}(3) = 4\\pi$ cubic meters. Keeping the radius at $6$ gives $36\\pi$, nine times too much.

### Similar-Shape Example 4: A Trough Is a Prism

In a trough whose cross-section is a triangle with its vertex down, the water's width and depth shrink together but the length does not. The volume factor is $k^{2}$: filled to half its depth, the trough holds one-quarter of its capacity.`
    },
    {
      id: 'geob-adv-p1-s2-q1',
      type: 'quiz' as const,
      question: 'The upper chamber of a sand timer is a cone held with its point down. Sand fills the chamber to half of the chamber’s height, and that sand has a volume of $15$ cubic centimeters. How many more cubic centimeters of sand could the chamber hold?',
      options: [
        '$105$',
        '$15$',
        '$45$',
        '$120$'
      ],
      correctAnswer: 0,
      explanation: 'The sand is a cone similar to the chamber with length factor $\\frac{1}{2}$, so it is $\\frac{1}{8}$ of the capacity: the chamber holds $15 \\times 8 = 120$, leaving room for $120 - 15 = 105$. $120$ is the whole capacity, not the room left. $45$ uses the area factor $\\frac{1}{4}$ (capacity $60$), and $15$ treats half the height as half the volume (capacity $30$).'
    },
    {
      id: 'geob-adv-p1-s2-q2',
      type: 'quiz' as const,
      question: 'A mold for a concrete wedge is a prism $10$ feet long. Its cross-section is an isosceles triangle with its vertex pointing down, $4$ feet across at the top and $3$ feet deep. The mold is empty when concrete starts to be poured in at a constant $6$ cubic feet per minute. How many minutes does it take for the concrete to reach a depth of $1.5$ feet?',
      options: [
        '$1.25$',
        '$2.5$',
        '$5$',
        '$10$'
      ],
      correctAnswer: 1,
      explanation: 'At a depth of $1.5$ feet the surface is half as wide, $2$ feet, so the concrete has volume $\\frac{1}{2}(2)(1.5)(10) = 15$ cubic feet, and $15 \\div 6 = 2.5$ minutes. $5$ assumes half the depth is half of the full $60$ cubic feet. $1.25$ cubes the factor $\\frac{1}{2}$ as if the length shrank too, and $10$ is the time to fill the whole mold.'
    },
    {
      id: 'geob-adv-p1-composite',
      type: 'text' as const,
      content: `### Archetype 3: Built-Up and Cut-Away Solids, Then a Multiplier

Add or subtract the volumes with $\\pi$ kept as a symbol, then apply the last multiplier: a density, a price, a rate.

### Composite Example 1: Add the Pieces

**A solid glass award is a cylinder of radius $4$ cm and height $6$ cm with a cone of the same radius and slant height $5$ cm on top. The glass has a density of $2.6$ grams per cubic centimeter. To the nearest gram, what is its mass?**

| Step | Work |
|------|------|
| Cone height from the slant height | $\\sqrt{5^{2} - 4^{2}} = 3$ |
| Cylinder | $\\pi(4)^{2}(6) = 96\\pi$ |
| Cone | $\\frac{1}{3}\\pi(4)^{2}(3) = 16\\pi$ |
| Mass | $112\\pi \\times 2.6 \\approx 915$ grams |

**Planted choices:** $352$ (the volume, density never applied), $1002$ (slant height $5$ used as the cone's height), $1176$ (the $\\frac{1}{3}$ left off the cone).

### Composite Example 2: A Piece Removed

**A wooden cylinder of radius $5$ cm and height $8$ cm has a hemispherical hollow of diameter $6$ cm scooped out of its top. The wood has a density of $0.6$ grams per cubic centimeter. To the nearest gram, what is the mass of the wood that remains?**

Cylinder: $200\\pi$. Hemisphere of radius $3$: $\\frac{2}{3}\\pi(3)^{3} = 18\\pi$. Remaining: $182\\pi \\approx 571.8$ cubic centimeters, so the mass is $571.8 \\times 0.6 \\approx 343$ grams.

**Planted choices:** $572$ (the volume), $309$ (a whole sphere removed), $106$ (diameter $6$ used as the radius).

### Composite Example 3: A Solid Fitted Inside Another

The largest sphere that can be cut from a cube with $12$ cm edges has diameter $12$, so radius $6$ and volume $288\\pi \\approx 904.8$. The waste is $1728 - 904.8 = 823.2$ cubic centimeters.

### Composite Example 4: Inside Dimensions

**An open-top cooler is a box measuring $50$ cm by $40$ cm by $30$ cm on the outside. Its walls and base are $5$ cm thick. How many liters does it hold? ($1$ liter $= 1000$ cubic centimeters.)**

Each horizontal dimension loses the wall twice; the height loses only the base. Inside: $40 \\times 30 \\times 25 = 30{,}000$ cubic centimeters, or $30$ liters. In a cylinder the wall comes off the radius once.

**Planted choices:** $60$ (outside dimensions), $36$ (the base left in the height).

### Two Checks Before You Answer

- Which piece is asked for: what remains, or what was removed?
- Is there a last multiplier? The number before it is a choice.`
    },
    {
      id: 'geob-adv-p1-s3-q1',
      type: 'quiz' as const,
      question: 'A solid cube of maple with edges of $8$ cm is turned on a lathe into the largest possible right circular cylinder, and the shavings are discarded. The maple has a density of $0.75$ grams per cubic centimeter. To the nearest gram, what is the mass of the cylinder?',
      options: [
        '$82$',
        '$384$',
        '$402$',
        '$302$'
      ],
      correctAnswer: 3,
      explanation: 'The largest cylinder has diameter $8$ and height $8$, so its radius is $4$ and its volume is $\\pi(4)^{2}(8) = 128\\pi \\approx 402.1$ cubic centimeters, giving a mass of $402.1 \\times 0.75 \\approx 302$ grams. $402$ is the volume with the density never applied. $82$ is the mass of the discarded shavings, and $384$ is the mass of the whole cube before cutting.'
    },
    {
      id: 'geob-adv-p1-s3-q2',
      type: 'quiz' as const,
      question: 'A section of concrete pipe is $2$ meters long. Its outer diameter is $1.2$ meters and its wall is $0.1$ meter thick all the way around. The concrete has a density of $2400$ kilograms per cubic meter. To the nearest kilogram, what is the mass of the pipe section?',
      options: [
        '$1659$',
        '$867$',
        '$5429$',
        '$6635$'
      ],
      correctAnswer: 0,
      explanation: 'The outer radius is $0.6$ and the inner radius is $0.6 - 0.1 = 0.5$, so the concrete has volume $\\pi(0.6^{2} - 0.5^{2})(2) = 0.22\\pi \\approx 0.691$ cubic meters and mass $0.691 \\times 2400 \\approx 1659$ kilograms. $867$ takes the wall off the diameter only once, giving an inner radius of $0.55$. $5429$ is a solid cylinder with no opening, and $6635$ uses the diameters $1.2$ and $1.0$ as radii.'
    },
    {
      id: 'geob-adv-p1-conserve',
      type: 'text' as const,
      content: `### Archetype 4: What Stays the Same

When a solid is melted, recast, blended or poured, its shape changes. Mass is always conserved. Volume is conserved only if the density does not change.

**Worked example: recast, then a new measurement.** A solid metal cone of radius $6$ cm and height $8$ cm is melted and recast, with no loss, as a cylinder of radius $4$ cm. To the nearest square centimeter, what is the total surface area of the cylinder?

| Step | Work |
|------|------|
| Volume (conserved) | $\\frac{1}{3}\\pi(6)^{2}(8) = 96\\pi$ |
| Cylinder height | $\\pi(4)^{2}h = 96\\pi$, so $h = 6$ |
| Two ends plus the side | $2\\pi(4)^{2} + 2\\pi(4)(6) = 80\\pi \\approx 251$ |

**Planted choices:** $151$ (the side only, $48\\pi$), $201$ (one end, $64\\pi$), $302$ (the conserved number $96\\pi$ reported as an area). The volume carries over. The surface area does not.

### Conservation Example 2: A Blend

**A lab blends $270$ grams of a liquid with density $0.9$ grams per milliliter and $240$ grams of a liquid with density $1.2$ grams per milliliter. The volumes add with no loss. What is the density of the blend?**

Volumes: $270 \\div 0.9 = 300$ and $240 \\div 1.2 = 200$, a total of $500$ milliliters holding $510$ grams. Density $= 510 \\div 500 = 1.02$ grams per milliliter.

Averaging the two densities gives $1.05$, which is right only when the two volumes are equal. If the item goes on to ask for the mass of some other volume of the blend, multiply that volume by $1.02$ and convert grams to kilograms last.

### Conservation Example 3: The Density Changes

**A candle maker pours $540$ grams of liquid wax, density $0.75$ grams per cubic centimeter, into a mold with a $10$ cm by $6$ cm rectangular base. The wax hardens to a density of $0.9$ grams per cubic centimeter. How tall is the solid block?**

The mass is still $540$ grams. Solid volume $= 540 \\div 0.9 = 600$ cubic centimeters, so the height is $600 \\div 60 = 10$ cm.

**Planted choices:** $12$ (the liquid's volume, $540 \\div 0.75 = 720$, carried over as if volume were conserved), $9$ (the mass used as a volume).`
    },
    {
      id: 'geob-adv-p1-s4-q1',
      type: 'quiz' as const,
      question: 'A solid rectangular bar of silver measures $4$ cm by $8$ cm by $16$ cm. It is melted and recast, with no loss of metal, as a single solid cube. By how many square centimeters does the total surface area decrease?',
      options: [
        '$0$',
        '$384$',
        '$64$',
        '$448$'
      ],
      correctAnswer: 2,
      explanation: 'The volume $4 \\times 8 \\times 16 = 512$ is conserved, so the cube has edge $8$ and surface area $6(8)^{2} = 384$. The bar had surface area $2(32 + 64 + 128) = 448$, so the decrease is $448 - 384 = 64$. $384$ and $448$ are the two surface areas themselves, and $0$ assumes surface area is conserved along with volume.'
    },
    {
      id: 'geob-adv-p1-s4-q2',
      type: 'quiz' as const,
      question: 'A kitchen blends $360$ grams of an oil with density $0.9$ grams per milliliter and $720$ grams of a syrup with density $1.2$ grams per milliliter. The volumes add with no loss. What is the mass, in grams, of a $250$-milliliter bottle filled with the blend?',
      options: [
        '$250$',
        '$262.5$',
        '$270$',
        '$275$'
      ],
      correctAnswer: 2,
      explanation: 'The volumes are $360 \\div 0.9 = 400$ and $720 \\div 1.2 = 600$ milliliters, so $1000$ milliliters hold $1080$ grams and the density is $1.08$; then $250 \\times 1.08 = 270$. $262.5$ averages the two densities to get $1.05$, which is valid only for equal volumes. $275$ weights the densities by mass instead of by volume, and $250$ ignores density altogether.'
    }
  ]
};
