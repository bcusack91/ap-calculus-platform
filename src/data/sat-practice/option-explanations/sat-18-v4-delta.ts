import type { SatOptionExplanationMap } from './types'

/** Per-option explanations for SAT full-length items (see ./index.ts). Generated from the authoring pipeline; edit there. */
const ENTRIES: SatOptionExplanationMap = {
  "q:f7834e8039d6eed7": {
    "options": [
      "She has forgotten the details of orchard work during her decade away and must rely on her father.",
      "She is relieved that the meeting is proceeding without the speech she had rehearsed on the drive.",
      "She resents her father for steering the talk away from the subject she came to raise.",
      "She intends to remain at the orchard permanently now that she has returned."
    ],
    "explanations": [
      "Nothing suggests she has forgotten orchard work. She answers her father 'about frost dates and rootstock' fluently, which shows she still knows the details rather than relying on him.",
      "Correct. Her rehearsed sentences 'folded themselves away somewhere behind the ordinary talk,' and the text adds that 'she was not sorry,' so she is relieved the meeting is going on without the speech.",
      "This is the tempting misread. The closing words 'she was not sorry' rule out resentment, and nothing marks her father's orchard talk as a deliberate effort to avoid her subject.",
      "The scene covers only her arrival at the gate and the walk to the house. A decision to stay permanently is never mentioned, so this imports a future plan the text does not support."
    ]
  },
  "q:6ce0fd298e15a462": {
    "options": [
      "11.9",
      "20.8",
      "24.0",
      "25.8"
    ],
    "explanations": [
      "This comes from inverting the tangent ratio: using $DC = 12\\tan 30^{\\circ}\\approx 6.9$ instead of $\\dfrac{12}{\\tan 30^{\\circ}}$, then adding $BD=5$. Tangent is opposite over adjacent, so $DC$ must be $12$ divided by $\\tan 30^{\\circ}$.",
      "This is $DC$ alone, about $20.8$, the intermediate value. The question asks for $BC$, which also includes $BD=5$, so the base is $5+20.8$.",
      "This is the hypotenuse $AC=\\dfrac{12}{\\sin 30^{\\circ}}=24$, not a length along line $BC$. The problem needs the horizontal leg $DC$ plus $BD$.",
      "Correct. In right triangle $ADC$, $\\tan 30^{\\circ}=\\dfrac{12}{DC}$, so $DC=\\dfrac{12}{\\tan 30^{\\circ}}\\approx 20.8$. Then $BC=BD+DC=5+20.8\\approx 25.8$."
    ]
  },
  "q:54a966251e2e63ea": {
    "options": [
      "$12\\%$",
      "$22\\%$",
      "$44\\%$",
      "$20\\%$"
    ],
    "explanations": [
      "The daily factor is $\\sqrt{1.44}=1.2$, which is a $20$ percent increase. Reading the factor $1.2$ as $12$ percent is a decimal slip; a $12$ percent daily rate would give a two-day factor of only $1.12^2\\approx 1.25$.",
      "This halves the two-day $44$ percent increase, treating growth as linear. Exponential growth compounds: two days at $22$ percent would give $1.22^2\\approx 1.49$, not $1.44$.",
      "This is the TWO-DAY increase, $\\frac{3.6}{2.5}=1.44$, read straight from the table. The question asks for the change per DAY, so the two-day factor still has to be split into two daily factors.",
      "Correct. Each two-day step multiplies the mass by $1.44$. The daily factor $b$ satisfies $b^2=1.44$, so $b=1.2$, a $20$ percent increase each day."
    ]
  },
  "q:5532cd72d0f8141c": {
    "options": [
      "0.171",
      "0.021",
      "0.163",
      "0.414"
    ],
    "explanations": [
      "This is $\\left(\\frac{12}{29}\\right)^2$, which treats the first student as put back. The second student is chosen from the remaining students, so only $11$ juniors among $28$ are left.",
      "This is $\\frac{12}{80}\\cdot\\frac{11}{79}$, dividing by all 80 students instead of Team C alone. Both selections are made from Team C, so the denominators must be $29$ and then $28$.",
      "Correct. Team C has $29$ students, $12$ of them juniors. The probability is $\\frac{12}{29}\\cdot\\frac{11}{28}=\\frac{132}{812}\\approx 0.163$, since one junior is removed before the second pick.",
      "This is $\\frac{12}{29}$, the probability that the first pick alone is a junior. The question requires both students to be juniors, so this must still be multiplied by $\\frac{11}{28}$."
    ]
  },
  "q:1ddecd4981b30f95": {
    "options": [
      "$\\frac{4}{7}$",
      "$\\frac{3}{7}$",
      "$\\frac{4}{5}$",
      "$\\frac{5}{8}$"
    ],
    "explanations": [
      "Correct. There are $4$ red marbles out of $4+3=7$ marbles in all, so the probability of drawing red is $\\frac{4}{7}$.",
      "This is the probability of drawing a BLUE marble, $3$ out of $7$. The question asks about red, which has $4$ favorable outcomes.",
      "The denominator must be the total number of marbles, $7$. A denominator of $5$ matches no count in the bag, so $\\frac{4}{5}$ overstates the chance of red.",
      "There are $7$ marbles, not $8$, and $5$ is not the number of red marbles. This fraction does not come from counting favorable outcomes over total outcomes."
    ]
  },
  "q:79399a9a247668ce": {
    "options": [
      "1.8 centimeters",
      "-1.8 centimeters",
      "30.6 centimeters",
      "22.8 centimeters"
    ],
    "explanations": [
      "Correct. The line has slope $\\frac{39.6-21.6}{10-4}=3$, so $y=3w+9.6$ and the prediction at $w=7$ is $30.6$. The residual is actual minus predicted: $32.4-30.6=1.8$ centimeters.",
      "This reverses the subtraction, computing predicted minus actual. A residual is actual minus predicted, and this plant sits ABOVE the line, so its residual is positive.",
      "This is the predicted height, $3(7)+9.6=30.6$ centimeters, the intermediate value. The residual is the gap between that prediction and the actual $32.4$.",
      "This subtracts only the intercept, $32.4-9.6$, skipping the slope term $3(7)=21$. The full prediction $30.6$ must be subtracted from the actual height."
    ]
  },
  "q:0f61acf13d0b497c": {
    "options": [
      "To illustrate the challenges the discovery created for established scientific understanding.",
      "To suggest that Röntgen's failure to explain his findings slowed the use of X-rays.",
      "To argue that Röntgen's discovery had little immediate impact on the scientists of his day.",
      "To describe X-rays as more valuable for medical diagnosis than for research in physics."
    ],
    "explanations": [
      "Correct. The text stresses that Röntgen 'could not explain the mechanism,' that existing models 'provided no framework,' and that researchers had to 'revise the theoretical foundations,' all challenges to established understanding.",
      "The text never says X-ray use was slowed. It describes researchers scrambling to replicate the work, which suggests energetic activity rather than delay, so this claim is unsupported.",
      "This contradicts the text. Researchers 'across Europe scrambled' to replicate the experiments and revise theory, showing a large immediate impact on scientists.",
      "The text never compares medical and physics uses. The only mention of the body is that X-rays penetrate 'flesh but not bone,' offered as a puzzle for theory, not a claim about value."
    ]
  },
  "q:8c5a7fa310f5c264": {
    "options": [
      "$0.40$",
      "$50$",
      "$120$",
      "$720$"
    ],
    "explanations": [
      "This is the least cost PER MILE, $c(50)=0.40$ dollars. The question asks about a $300$-mile trip, so this must still be multiplied by $300$.",
      "This is the most economical speed, $s=\\frac{0.08}{2(0.0008)}=50$ miles per hour, an early intermediate. It is a speed, not a dollar cost.",
      "Correct. The cost per mile is least at the vertex $s=50$, where $c(50)=2-4+2.4=0.40$ dollars per mile. For $300$ miles the cost is $300\\times 0.40=120$ dollars.",
      "This is $300\\times 2.4$, using the constant term $2.4$ as the cost per mile. That is the cost at speed $0$, not the minimum, which occurs at the vertex."
    ]
  },
  "q:4bdd6c19e00d0cdc": {
    "options": [
      "The mean stays the same and the standard deviation increases",
      "The mean stays the same and the standard deviation decreases",
      "The mean increases and the standard deviation stays the same",
      "The mean and the standard deviation both stay exactly the same"
    ],
    "explanations": [
      "The mean part is right, but a value equal to the mean adds a point at distance $0$ from the mean. That lowers the typical distance from the mean, so the standard deviation decreases rather than increases.",
      "Correct. A new value equal to the mean leaves the mean at $62$. It adds a data point at distance $0$ from the mean, so the typical spread around the mean, the standard deviation, gets smaller.",
      "Adding a score exactly equal to the mean cannot move the mean: the new sum is $16\\times 62$ over $16$ values. The standard deviation also changes, so both halves are wrong.",
      "The mean stays the same, but the standard deviation does not. The same total squared distance from the mean is now spread over more values, so the standard deviation shrinks."
    ]
  },
  "q:145e93bc940639aa": {
    "options": [
      "12",
      "24",
      "48",
      "96"
    ],
    "explanations": [
      "This halves the $24$ square meter area, treating the parallelogram as a triangle, and also skips converting to tiles. The shape has base $6$ and height $4$, a full parallelogram.",
      "This is the floor area in square meters, $6\\times 4=24$, the intermediate value. The question asks for tiles, each covering only $0.25$ square meters.",
      "This divides $24$ by $0.5$, the tile's SIDE length, instead of its area. Each tile covers $0.5\\times 0.5=0.25$ square meters, so the count is twice this.",
      "Correct. The parallelogram has base $6$ and height $4$, so its area is $24$ square meters. Each tile covers $0.25$ square meters, so $24\\div 0.25=96$ tiles are needed."
    ]
  },
  "q:03d9175db53772de": {
    "options": [
      "149.9",
      "178.6",
      "233.2",
      "321.4"
    ],
    "explanations": [
      "Correct. With height $h$, $AD=\\dfrac{h}{\\tan 25^{\\circ}}$ and $BD=\\dfrac{h}{\\tan 40^{\\circ}}$, which sum to $500$. So $h(2.1445+1.1918)=500$ and $h\\approx 149.9$ m.",
      "This is $BD$, the ground distance from $B$ to the point under the drone, about $178.6$ m. It is an intermediate length, not the height.",
      "This is $500\\tan 25^{\\circ}$, which treats the whole $500$ m as the distance from $A$ to the point below the drone. In fact $D$ lies between $A$ and $B$, so $AD$ is only part of $500$.",
      "This is $AD$, the ground distance from $A$ to the point under the drone, about $321.4$ m. It is an intermediate length, not the height."
    ]
  },
  "q:3c0229e509259f44": {
    "options": [
      "2.0",
      "4.0",
      "16.8",
      "18.8"
    ],
    "explanations": [
      "Correct. The top starts at $20\\sin 70^{\\circ}\\approx 18.79$ ft with the base $6.84$ ft out. With the base at $10.84$ ft, the top is at $\\sqrt{400-10.84^2}\\approx 16.81$ ft, a slide of about $2.0$ ft.",
      "This assumes the top drops exactly as far as the base moves. The ladder's length is fixed, so the new height comes from the Pythagorean theorem, and the drop is only about $2.0$ ft.",
      "This is the new height of the top, about $16.81$ ft, an intermediate value. The question asks how far the top slides, the difference between the two heights.",
      "This is the original height of the top, $20\\sin 70^{\\circ}\\approx 18.8$ ft, an intermediate value. The slide is that height minus the new height."
    ]
  },
  "q:76157d6374212b3e": {
    "options": [
      "150",
      "193",
      "210",
      "126"
    ],
    "explanations": [
      "Correct. A cube has $6$ congruent square faces, each with area $5^2=25$, so the surface area is $6(25)=150$.",
      "This does not match $6s^2$ for $s=5$. Six faces of area $25$ give exactly $150$, so $193$ overcounts the total face area.",
      "This is too large for six faces of area $25$. The surface area is $6\\times 25=150$, so $210$ comes from a counting or arithmetic error.",
      "This is close to the cube's VOLUME, $5^3=125$, rather than its surface area. Surface area adds the six faces: $6\\times 25=150$."
    ]
  },
  "q:74eba26d23121877": {
    "options": [
      "2",
      "14",
      "6",
      "3"
    ],
    "explanations": [
      "This is the original $2$ cups, for only $5$ servings. Tripling the servings to $15$ requires tripling the flour.",
      "This is far too much. The flour rate is $\\frac{2}{5}$ cup per serving, and $15\\times\\frac{2}{5}=6$, not $14$.",
      "Correct. Setting $\\frac{2}{5}=\\frac{x}{15}$ gives $x=6$ cups. Equivalently, $15$ servings is $3$ times $5$, so the flour triples from $2$ to $6$ cups.",
      "This is the scale factor $\\frac{15}{5}=3$, not the amount of flour. The factor must be applied to the $2$ cups, giving $6$."
    ]
  },
  "q:58d9a0504b9b1c98": {
    "options": [
      "The dance is usually performed by the oldest bees in a colony",
      "Worker bees visit several hundred flowers on each foraging trip",
      "The angle of the dance represents direction relative to the sun",
      "Bees returning to the hive prefer to dance near the queen"
    ],
    "explanations": [
      "The passage never mentions which bees perform the dance. The age of the dancers says nothing about how complex the information in the dance is.",
      "The passage does not mention how many flowers bees visit. Even if true, foraging effort does not show that the dance itself is sophisticated.",
      "Correct. The passage states that the angle 'represents direction' relative to the sun's position. Encoding direction against a moving reference point is the kind of detail that shows the dance is sophisticated.",
      "The passage says nothing about where bees dance or about the queen. This detail is unsupported and has no bearing on the dance's complexity."
    ]
  },
  "q:4b9b532857761693": {
    "options": [
      "$8$",
      "$10$",
      "$16$",
      "$17$"
    ],
    "explanations": [
      "This comes from the root pair $(-4,-4)$, which gives $b=8$. That pair is a repeated root, and the stem requires two DISTINCT solutions, so it is ruled out.",
      "This comes from the valid pair $(-2,-8)$, whose sum is $-10$. It satisfies the conditions but is not the greatest possible value of $b$.",
      "This is the constant term $16$, which equals the PRODUCT of the roots, not their sum. No pair of negative integers with product $16$ sums to $-16$.",
      "Correct. The roots $r$ and $s$ satisfy $rs=16$ and $r+s=-b$. Distinct negative integer pairs are $(-1,-16)$ and $(-2,-8)$, giving $b=17$ and $b=10$, so the greatest is $17$."
    ]
  },
  "q:23402bdf1e113aa8": {
    "options": [
      "$(2,0)$",
      "$(5,0)$",
      "$(-1,0)$",
      "$(7.33,0)$"
    ],
    "explanations": [
      "This uses the midpoint's $x$-coordinate, $2$, as the crossing point. The bisector passes through $(2,4)$ with slope $-\\frac{4}{3}$, so it reaches $y=0$ three units to the right.",
      "Correct. The midpoint is $(2,4)$ and the segment's slope is $\\frac{3}{4}$, so the bisector has slope $-\\frac{4}{3}$. Setting $y=0$ in $y-4=-\\frac{4}{3}(x-2)$ gives $x=5$.",
      "This uses slope $+\\frac{4}{3}$, taking the reciprocal without changing the sign. A perpendicular slope must be the NEGATIVE reciprocal of $\\frac{3}{4}$.",
      "This uses slope $-\\frac{3}{4}$, changing the sign without taking the reciprocal. The perpendicular slope is $-\\frac{4}{3}$, the negative reciprocal."
    ]
  },
  "q:138868234f49631f": {
    "options": [
      "-2",
      "2",
      "3",
      "-3"
    ],
    "explanations": [
      "This has the right size but the wrong sign. With $x=-2$, $2^{2x}=2^{-4}=\\frac{1}{16}$, not $16$.",
      "Correct. Write $16$ as a power of $2$: $16=2^4$, so $2^{2x}=2^4$. Setting the exponents equal gives $2x=4$, so $x=2$, and checking, $2^{4}=16$.",
      "With $x=3$, $2^{2x}=2^6=64$, not $16$. Setting the exponents equal gives $2x=4$, so $x=2$.",
      "A negative exponent makes $2^{2x}$ a fraction less than $1$, so it can never equal $16$. Here $2^{-6}=\\frac{1}{64}$."
    ]
  },
  "q:7c782f6dbed0ecab": {
    "options": [
      "About 38 percent of all respondents were in the 35-54 group and disapproved.",
      "About 14 percent of respondents in the 35-54 group disapproved.",
      "About 34 percent of respondents who disapproved were in the 35-54 group, and about 34 percent of respondents in the 35-54 group disapproved.",
      "About 14 percent of all respondents were in the 35-54 group and disapproved, and about 38 percent of respondents in the 35-54 group disapproved."
    ],
    "explanations": [
      "This attaches the row-based figure $92/240\\approx 38$ percent to the phrase 'of all respondents.' Out of all $660$ respondents, the 35-54 disapprovers are $92/660\\approx 14$ percent.",
      "This attaches the grand-total figure $92/660\\approx 14$ percent to the 35-54 group. Within that group of $240$, the disapprovers are $92/240\\approx 38$ percent.",
      "This is half right. About $34$ percent of disapprovers were 35-54 ($92/272$), but the share of the 35-54 group that disapproved uses the row total: $92/240\\approx 38$ percent, not $34$.",
      "Correct. Out of all respondents, $92/660\\approx 14$ percent were 35-54 and disapproved. Within the 35-54 group, $92/240\\approx 38$ percent disapproved. Each figure uses the right denominator."
    ]
  },
  "q:a3cf4591d8efe803": {
    "options": [
      "$-20$",
      "$5$",
      "$10$",
      "$20$"
    ],
    "explanations": [
      "This is the product of ALL three zeros, $5\\cdot 2\\cdot(-2)=-20$. The question asks only about the positive zeros, so $-2$ must be left out.",
      "This is only the largest zero. The polynomial has two positive zeros, $5$ and $2$, and the question asks for their product.",
      "Correct. Grouping gives $x^2(x-5)-4(x-5)=(x-5)(x-2)(x+2)$, so the zeros are $5$, $2$ and $-2$. The positive zeros multiply to $5\\cdot 2=10$.",
      "This is the constant term $20$, which relates (up to sign) to the product of all three zeros. It is not the product of the positive zeros, which is $10$."
    ]
  },
  "q:4a756663d3b3b293": {
    "options": [
      "$2.8$",
      "$3.2$",
      "$10$",
      "$250$"
    ],
    "explanations": [
      "This removes the $\\$10$ fee correctly but then divides the $\\$70$ by $25$ miles per gallon, mixing dollars with fuel economy. The $\\$70$ must first be converted to miles at $\\$0.28$ per mile.",
      "This divides the whole $\\$80$ charge by $25$, ignoring both the fixed fee and the per-mile rate. Dollars cannot be divided by miles per gallon to get gallons.",
      "Correct. The table rises $\\$28$ per $100$ miles, so $C(m)=0.28m+10$. Solving $0.28m+10=80$ gives $m=250$ miles, and $250\\div 25=10$ gallons.",
      "This is the trip length in MILES, the intermediate value from $0.28m+10=80$. The question asks for gallons, so it must still be divided by $25$ miles per gallon."
    ]
  },
  "q:0ee537c821872b04": {
    "options": [
      "54.0",
      "89.4",
      "91.5",
      "178.7"
    ],
    "explanations": [
      "This is the area of triangle $ABC$ alone, $\\frac{1}{2}(9)(12)=54$. The quadrilateral also includes right triangle $ACD$, which adds about $35.4$.",
      "Correct. Diagonal $AC=\\sqrt{9^2+12^2}=15$. In right triangle $ACD$, $AD=\\sqrt{15^2-5^2}\\approx 14.14$. The areas $54$ and $\\frac{1}{2}(5)(14.14)\\approx 35.4$ total about $89.4$.",
      "This uses $AD=15$, confusing the unknown side with the shared diagonal $AC$. Since $AC$ is the hypotenuse of triangle $ACD$, $AD=\\sqrt{225-25}\\approx 14.14$.",
      "This forgets the factor $\\frac{1}{2}$ in both triangle areas, giving twice the correct total. Each right triangle's area is half the product of its legs."
    ]
  },
  "q:00dd6bbe2cf076b0": {
    "options": [
      "65",
      "57",
      "49",
      "83"
    ],
    "explanations": [
      "This is $31+34$, which counts the $8$ students taking both languages twice. They must be subtracted once.",
      "Correct. Adding $31+34$ counts the $8$ both-takers twice, so subtract them once: $31+34-8=57$ students take French or Spanish or both.",
      "This subtracts the $8$ both-takers twice, $65-16=49$. They were counted twice in the sum, so they need to be removed only once.",
      "This cannot be right because the union can be at most $31+34=65$. A total of $83$ is larger than the two class sizes combined."
    ]
  },
  "q:6f532bd27f22217c": {
    "options": [
      "$\\$293.25$",
      "$\\$351.90$",
      "$\\$376.53$",
      "$\\$460.00$"
    ],
    "explanations": [
      "This combines the two discounts into $25$ percent and applies it to $\\$391$, which takes the $15$ percent off a second time and skips the tax. Only the extra $10$ percent applies to $\\$391$.",
      "This is the member's price before tax, $391\\times 0.90=351.90$ dollars, the intermediate value. The $7$ percent sales tax still has to be added.",
      "Correct. The member pays $391\\times 0.90=351.90$ dollars before tax, and adding $7$ percent tax gives $351.90\\times 1.07\\approx 376.53$ dollars.",
      "This is the bicycle's original price, $391\\div 0.85=460$ dollars. The question starts from the discounted $\\$391$ and never asks for the original price."
    ]
  },
  "q:8b0e7a845f8107aa": {
    "options": [
      "25.0",
      "51.5",
      "57.1",
      "91.5"
    ],
    "explanations": [
      "This is $40\\tan 32^{\\circ}$, treating the $40$ m walk as the full distance from the first point to the base. The base is farther away, so two equations are needed.",
      "This is the distance from the second point to the base, $\\frac{h}{\\tan 48^{\\circ}}\\approx 51.5$ m, an intermediate value. It is a ground distance, not the height.",
      "Correct. The horizontal distances $\\frac{h}{\\tan 32^{\\circ}}$ and $\\frac{h}{\\tan 48^{\\circ}}$ differ by $40$, so $h(1.6003-0.9004)=40$ and $h\\approx 57.1$ m.",
      "This is the distance from the first point to the base, $\\frac{h}{\\tan 32^{\\circ}}\\approx 91.5$ m, an intermediate value. It is a ground distance, not the height."
    ]
  },
  "q:f6f1834b017a98dc": {
    "options": [
      "$-1.67$",
      "$5$",
      "$8.75$",
      "$11.67$"
    ],
    "explanations": [
      "This uses the radius's slope $\\frac{3}{4}$ for the tangent line. A tangent is perpendicular to the radius at the point of tangency, so its slope is $-\\frac{4}{3}$.",
      "This is the radius length, and also the $x$-coordinate of the point of tangency $(5,5)$. The tangent line slopes downward from there, so it reaches the $x$-axis farther right.",
      "Correct. The radius to $(5,5)$ has slope $\\frac{3}{4}$, so the tangent has slope $-\\frac{4}{3}$: $y-5=-\\frac{4}{3}(x-5)$. Setting $y=0$ gives $x-5=3.75$, so $x=8.75$.",
      "This is the tangent line's $y$-intercept, $5+\\frac{20}{3}\\approx 11.67$, found by setting $x=0$. The question asks where the line crosses the $x$-axis, where $y=0$."
    ]
  },
  "q:02b22c7a44c10fff": {
    "options": [
      "$6.5$",
      "$19.5$",
      "$260$",
      "$780$"
    ],
    "explanations": [
      "Correct. The daily amount is $12\\times 65=780$ mg, so each of $3$ doses is $260$ mg. At $40$ mg per milliliter, that is $260\\div 40=6.5$ milliliters.",
      "This is $780\\div 40$, the total daily volume. The daily amount is split into $3$ equal doses, so each dose is a third of this.",
      "This is a single dose in milligrams, $780\\div 3$. The question asks for milliliters, so it must still be divided by $40$ mg per milliliter.",
      "This is the whole day's drug amount in milligrams, $12\\times 65$. It is neither split into $3$ doses nor converted to milliliters."
    ]
  },
  "q:dfec033f268b9406": {
    "options": [
      "$\\sqrt{226}$",
      "$15$",
      "$225$",
      "$21$"
    ],
    "explanations": [
      "This comes from an arithmetic slip in the sum of squares. $9^2+12^2=81+144=225$, not $226$, so the hypotenuse is $\\sqrt{225}=15$.",
      "Correct. By the Pythagorean theorem, the hypotenuse is $c=\\sqrt{9^2+12^2}=\\sqrt{81+144}=\\sqrt{225}=15$, which is longer than either leg as it must be.",
      "This is $c^2=225$, the step before the square root. The hypotenuse is the square root of that sum, $15$.",
      "This adds the legs, $9+12$. The hypotenuse is found from the sum of the SQUARES of the legs, and it must be shorter than $21$."
    ]
  },
  "q:a5db50b92a321f6f": {
    "options": [
      "$3.2$",
      "$192$",
      "$200$",
      "$272$"
    ],
    "explanations": [
      "This is the travel time in HOURS, $272\\div 85=3.2$. The question asks for minutes, so it must be multiplied by $60$.",
      "Correct. The real distance is $\\frac{17}{2.5}\\times 40=272$ km, so the time is $272\\div 85=3.2$ hours, which is $3.2\\times 60=192$ minutes.",
      "This reads $3.2$ hours as $3$ hours $20$ minutes. The decimal $0.2$ of an hour is $0.2\\times 60=12$ minutes, so the trip is $192$ minutes.",
      "This is the distance in kilometers, $6.8\\times 40=272$, an intermediate value in the wrong units. It still has to be turned into a time."
    ]
  },
  "q:2ce20494217cc9b9": {
    "options": [
      "The expansion of railroads in the 1800s transformed the American understanding of time.",
      "Railroads in the 1800s were faster and more efficient than any other form of transportation.",
      "Local communities resisted the railroads' effort to impose standardized time zones on them.",
      "Time zones were first proposed by government scientists rather than by railroad companies."
    ],
    "explanations": [
      "Correct. The text traces how rail travel made the local-time 'patchwork unworkable' and led to standardized time zones in 1883, a change in how Americans kept and understood time.",
      "The text never compares railroads with other transportation. It focuses on how rail travel exposed the problem of local times, not on speed or efficiency.",
      "The text describes no resistance. It says the railroads adopted time zones and the government 'later codified' them, with no mention of communities objecting.",
      "This contradicts the text, which says 'the major railroad companies adopted' the time zones and the federal government only later made them law."
    ]
  },
  "q:92bb4ad59917577d": {
    "options": [
      "Reading remained limited to the wealthy even after printing spread",
      "Widespread literacy contributed to challenges against established authority",
      "Printed books made reading less popular among the European middle class",
      "The Reformation succeeded without much help from printed religious texts"
    ],
    "explanations": [
      "This contradicts the passage, which says the press 'made knowledge accessible to the middle class.' Reading spread beyond the wealthy.",
      "Correct. The press spread reading to the middle class and fueled the Reformation, a movement that challenged established church authority. That link supports the inference about literacy and power.",
      "The passage says the press made knowledge accessible to the middle class, which implies more reading, not less. This reverses the passage's direction.",
      "This contradicts the passage, which credits the press with 'fueling' the Reformation. The text implies printed texts helped it rather than playing little role."
    ]
  },
  "q:36a9843193788d58": {
    "options": [
      "It decreases, since the values cluster near the mean",
      "It stays the same, since the mean has not changed",
      "It increases, since the values are closer together",
      "It stays the same, since there are still exactly 5 values"
    ],
    "explanations": [
      "Correct. The new values all lie within $2$ of the mean $30$, while the originals were up to $20$ away. Less spread around the mean means a smaller standard deviation.",
      "An unchanged mean says nothing about spread. Standard deviation measures distance from the mean, and those distances shrank from up to $20$ to at most $2$.",
      "This has the direction backward. Values closer together means LESS spread, so the standard deviation decreases rather than increases.",
      "Keeping $5$ values does not keep the spread the same. The values moved much closer to the mean, so the standard deviation fell."
    ]
  },
  "q:8961f6bb7434a082": {
    "options": [
      "$659$",
      "$159$",
      "$600$",
      "$660$"
    ],
    "explanations": [
      "Correct. Setup plus the first $500$ flyers cost $40+175=215$ dollars, leaving $35$. At $0.22$ each, $\\frac{35}{0.22}\\approx 159.09$, so $159$ more flyers fit, for $500+159=659$ in all.",
      "This is the number of flyers beyond the first $500$, the intermediate value. The club also gets the first $500$, so the total is $659$.",
      "This charges every flyer at the first-tier rate, $\\frac{250-40}{0.35}=600$. Flyers after the $500$th cost only $0.22$ dollars, so the club can afford more.",
      "This rounds $159.09$ up to $160$ extra flyers. That order costs $250.20$ dollars, over the $250$ dollar budget, so the count must be rounded down."
    ]
  },
  "q:94b898e97957e9d2": {
    "options": [
      "They are equal, because staff and students account for tea preferences in proportion to their group sizes.",
      "The staff member is more likely to prefer tea; the probabilities are about 0.24 and 0.13.",
      "The student is more likely to prefer tea; the probabilities are about 0.28 and 0.24.",
      "The staff member is more likely to prefer tea, because 0.24 is greater than 84 out of 650."
    ],
    "explanations": [
      "This appeals to proportionality without checking it. The staff probability is $36/150=0.24$ and the student probability is $84/300=0.28$, which are not equal.",
      "The staff figure $36/150=0.24$ is right, but $0.13$ is $84/650$, using the grand total for a selection made only from students. The student probability is $84/300=0.28$.",
      "Correct. Each selection is made within one group, so each uses its row total: staff $36/150=0.24$ and students $84/300=0.28$. The student is more likely to prefer tea.",
      "This compares with $84/650$, using the grand total as the denominator for the student probability. A student is chosen from the $300$ students, so the right figure is $0.28$."
    ]
  },
  "q:363157abd02d0299": {
    "options": [
      "42.5",
      "46",
      "41.5",
      "39"
    ],
    "explanations": [
      "Correct. With $6$ values the median is the average of the 3rd and 4th values: $\\frac{39+46}{2}=42.5$.",
      "This is the 4th value alone. With an even number of values, the median is the average of the two middle values, $39$ and $46$.",
      "This lies between the middle values but is not their average; $\\frac{39+46}{2}=42.5$, so $41.5$ is an arithmetic slip. It is also not the mean, which is about $41.8$.",
      "This is the 3rd value alone. An even-sized list has two middle values, $39$ and $46$, and the median is their average."
    ]
  },
  "q:d40ec9c4bcb3ab9e": {
    "options": [
      "The Renaissance created the demand that led Gutenberg to build his press",
      "Gutenberg became wealthy by selling printed books to Europe's middle class",
      "Hand-copied books were more accurate than the printed books that replaced them",
      "The printing press democratized knowledge and drove major cultural transformations"
    ],
    "explanations": [
      "This reverses the cause and effect in the passage. The text says the press fueled the Renaissance, not that the Renaissance created demand for the press.",
      "The passage never mentions Gutenberg's wealth or book sales. It focuses on how the press spread knowledge, so this detail is unsupported.",
      "The passage never compares the accuracy of hand-copied and printed books. It only says hand copies were 'expensive and rare.'",
      "Correct. The passage says the press 'made knowledge accessible to the middle class' and fueled the Renaissance, Reformation and Scientific Revolution, so it democratized knowledge and drove cultural change."
    ]
  },
  "q:8ef2a55c6305f4ec": {
    "options": [
      "Positive linear — as x increases, y also increases",
      "No association — y does not change with x",
      "Nonlinear — y rises, then falls as x increases",
      "Negative linear — as x increases, y decreases"
    ],
    "explanations": [
      "Correct. Points rising from left to right in a roughly straight pattern show a positive linear association: as $x$ increases, $y$ increases at a fairly steady rate.",
      "The points rise from left to right, so $y$ clearly changes with $x$. No association would look like a shapeless cloud or a flat band.",
      "The points rise in a roughly straight pattern and never turn downward. A rise-then-fall shape would curve, which the description rules out.",
      "This flips the direction. A negative association falls from left to right, but these points rise."
    ]
  },
  "q:59911141511d7efc": {
    "options": [
      "The mean increases by 0.5 and the median is unchanged.",
      "The median increases by 0.5 and the mean is unchanged.",
      "The median increases by 1 and the mean is unchanged.",
      "Both the mean and the median increase by 0.5."
    ],
    "explanations": [
      "This swaps the two statistics. The original mean is $560/7=80$, so adding a score of $80$ leaves the mean fixed, while the median moves from $79$ to $79.5$.",
      "Correct. The original mean is $560/7=80$, so a new $80$ keeps the mean at $640/8=80$. The new median averages $79$ and $80$, giving $79.5$, up $0.5$ from $79$.",
      "This treats the new median as simply the new score $80$. With $8$ values the median is the average of the 4th and 5th values, $\\frac{79+80}{2}=79.5$, an increase of only $0.5$.",
      "The median does rise by $0.5$, but the mean cannot change: the new score equals the old mean of $80$, so the new mean is $640/8=80$."
    ]
  },
  "q:499fb836d6e3e07b": {
    "options": [
      "$9\\pi$",
      "$3\\pi$",
      "$8\\pi$",
      "$6\\pi$"
    ],
    "explanations": [
      "This is the AREA, $\\pi r^2=9\\pi$, not the circumference. Circumference uses $2\\pi r$.",
      "This is $\\pi r$, which drops the factor $2$ in $C=2\\pi r$. It is only half the circumference.",
      "This does not come from $C=2\\pi r$ with $r=3$. The circumference is $2\\pi(3)=6\\pi$, not $8\\pi$.",
      "Correct. The circumference of a circle is $C=2\\pi r$, so with radius $3$ it is $2\\pi(3)=6\\pi$, twice the radius times $\\pi$."
    ]
  },
  "q:1386266af5307e70": {
    "options": [
      "1",
      "4",
      "7",
      "2"
    ],
    "explanations": [
      "Correct. Of the $13$ cat owners, $12$ also own dogs, so only $13-12=1$ student owns only cats.",
      "This does not match the counts. Only-cats is cat owners minus those who own both, $13-12=1$, not $4$.",
      "This does not come from subtracting the overlap from the cat owners. $13-12=1$, so $7$ overcounts the students with only cats.",
      "This is off by one from $13-12=1$. Every cat owner who also owns a dog must be removed, leaving just $1$."
    ]
  },
  "q:25e8ed370c309c08": {
    "options": [
      "$x = 6$",
      "$x = 32$",
      "$x = 8$",
      "$x = 4$"
    ],
    "explanations": [
      "Correct. A parabola is symmetric about the vertical line halfway between its $x$-intercepts, so the axis is $x=\\frac{4+8}{2}=6$.",
      "This is the PRODUCT of the roots, $4\\times 8$. The axis of symmetry is the AVERAGE of the roots, $6$.",
      "This is one of the $x$-intercepts. The axis of symmetry lies midway between the two intercepts, not at either one.",
      "This is one of the $x$-intercepts. The axis of symmetry lies midway between $4$ and $8$, at $x=6$."
    ]
  },
  "q:66375f02220f8faf": {
    "options": [
      "$3$",
      "$13.50$",
      "$216$",
      "$2{,}916$"
    ],
    "explanations": [
      "This is the number of $\\$0.50$ price increases at the vertex of $R(n)=2880+24n-4n^2$. It still has to be converted to a price: $12+3(0.5)$.",
      "Correct. Revenue is $R(n)=(12+0.5n)(240-8n)=2880+24n-4n^2$, with vertex at $n=3$. The best price is $12+3(0.5)=13.50$ dollars.",
      "This is the monthly sales at the best price, $240-8(3)=216$ mugs. The question asks for the price, not the number sold.",
      "This is the maximum revenue, $13.50\\times 216=2916$ dollars. The question asks for the price that produces it, not the revenue itself."
    ]
  },
  "q:c6de9817da23a15d": {
    "options": [
      "29.1",
      "4.9",
      "34.1",
      "54.1"
    ],
    "explanations": [
      "This replaces the first quantity with the grand-total share $200/1000=20$ percent, giving $49.1-20=29.1$. The first quantity uses the High row total: $200/370\\approx 54.05$ percent.",
      "Correct. High school teachers answering Often: $200/370\\approx 54.05$ percent. Often answerers who teach high school: $200/407\\approx 49.14$ percent. The difference is about $4.9$ points.",
      "This replaces the second quantity with $200/1000=20$ percent, giving $54.1-20=34.1$. The second quantity restricts to Often answerers, so its denominator is $407$.",
      "This is the first percentage alone, $200/370\\approx 54.1$, the intermediate value. The question asks for its difference from the second percentage."
    ]
  },
  "q:3ba0009a9d7ff737": {
    "options": [
      "389.00",
      "414.20",
      "383.42",
      "448.40"
    ],
    "explanations": [
      "This adds $9$ dollars instead of $9$ percent. The tax is $380\\times 0.09=34.20$ dollars.",
      "Correct. The tax is $380\\times 0.09=34.20$ dollars, so the total is $380+34.20=414.20$ dollars.",
      "This adds only $3.42$ dollars, which is $0.9$ percent of $380$, a decimal-place slip. A $9$ percent tax is $34.20$ dollars.",
      "This adds $18$ percent, $380\\times 1.18$, counting the tax twice. The total with a single $9$ percent tax is $414.20$ dollars."
    ]
  },
  "q:00ffa9ee9b2bd609": {
    "options": [
      "The factory closure devastated the local economy",
      "Pawn shops earn more profit than diners in most small towns",
      "Main Street needs better restaurants to attract diners back",
      "The factory once supplied the food served at the diner"
    ],
    "explanations": [
      "Correct. Empty storefronts, a diner falling from $200$ lunches to $30$, and only pawn shops and payday lenders thriving all point to the factory closure devastating the local economy.",
      "The evidence covers one street after one closure and makes no claim about profits in 'most small towns.' This overgeneralizes far beyond the text.",
      "The text blames the decline on the factory closing, not on the quality of restaurants. Better restaurants are never suggested as a solution.",
      "Nothing in the text links the factory to the diner's food. The diner's drop in lunches suggests lost customers, not a lost supplier."
    ]
  }
}

export default ENTRIES
