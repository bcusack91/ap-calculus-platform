import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-quadratics-word-problems`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["In the model $h(t) = -16t^{2} + v_0 t + h_0$, what do $h_0$ and $v_0$ represent?"]: {
    kind: "concept",
    more: [
      {
        question: "A model rocket is launched upward at $80$ feet per second from a platform $12$ feet above the ground. Which function gives its height in feet after $t$ seconds?",
        options: ["$h(t) = -16t^{2} + 12t + 80$", "$h(t) = -16t^{2} + 80t + 12$", "$h(t) = -80t^{2} + 16t + 12$", "$h(t) = -12t^{2} + 80t + 16$"],
        correctAnswer: 1,
        explanation: "The starting speed is $v_0$, the coefficient of $t$, and the starting height is $h_0$, the constant: $-16t^{2} + 80t + 12$. Swapping $12$ and $80$ swaps speed and height, and the other two move the gravity coefficient $-16$ out of the $t^{2}$ term.",
      },
      {
        question: "A ball's height in feet $t$ seconds after it is thrown is $h(t) = -16t^{2} + 56t + 3$. Which statement is correct?",
        options: ["Its greatest height above the ground is 56 feet", "It reaches the ground after exactly 3 seconds", "Its starting upward speed is 56 feet per second", "Its starting upward speed is 16 feet per second"],
        correctAnswer: 2,
        explanation: "The coefficient of $t$ is $v_0$, the starting upward speed, so the ball is thrown upward at 56 feet per second. None of the coefficients is the maximum height, the $3$ is the starting height in feet (not a time), and the $-16$ comes from gravity.",
      },
    ],
  },
  ["For a height model $h(t)$, how do you find the maximum height and the time the object lands?"]: {
    kind: "calc",
    more: [
      {
        question: "A tennis player hits a lob, and $t$ seconds later the ball is $h(t) = -16t^{2} + 64t + 6$ feet above the court. How many feet above the court is the ball at the top of its path?",
        options: ["$2$", "$6$", "$134$", "$70$"],
        correctAnswer: 3,
        explanation: "The vertex time is $t = -\\frac{64}{2(-16)} = 2$, and $h(2) = -64 + 128 + 6 = 70$. The value $2$ is the TIME of the peak, not the height; $6$ is the starting height; and $134$ leaves out the $-16t^{2}$ term.",
      },
      {
        question: "A flare's height in meters $t$ seconds after it is fired is $h(t) = -5t^{2} + 60t + 2$. How many seconds after firing does the flare reach its maximum height?",
        options: ["$6$", "$12$", "$182$", "$3$"],
        correctAnswer: 0,
        explanation: "$t = -\\frac{b}{2a} = -\\frac{60}{2(-5)} = 6$. The value $12$ divides by $a$ instead of $2a$, $182$ is the maximum height $h(6) = -180 + 360 + 2$ rather than the time, and $3$ halves twice.",
      },
      {
        question: "A pebble's height in meters $t$ seconds after it is tossed from a ledge is $h(t) = -5t^{2} + 15t + 20$. How many seconds after the toss does the pebble hit the ground?",
        options: ["$1$", "$1.5$", "$4$", "$20$"],
        correctAnswer: 2,
        explanation: "Set $h = 0$: $-5(t^{2} - 3t - 4) = -5(t - 4)(t + 1) = 0$, so $t = 4$ or $t = -1$; keep the positive solution, $4$. The value $1$ drops the sign of the negative solution, $1.5$ is the time of the peak, and $20$ is the starting height.",
      },
      {
        question: "A stone is thrown from a cliff, and its height above the sea in meters after $t$ seconds is $h(t) = -5t^{2} + 10t + 40$. What is the greatest height above the sea that the stone reaches, in meters?",
        options: ["$40$", "$1$", "$45$", "$55$"],
        correctAnswer: 2,
        explanation: "The vertex time is $t = -\\frac{10}{2(-5)} = 1$, and $h(1) = -5 + 10 + 40 = 45$. The value $40$ is the starting height, $1$ is the time of the peak, and $55$ adds the $5$ instead of subtracting it.",
      },
      {
        question: "An object's height in feet $t$ seconds after launch is $h(t) = -16t^{2} + 32t + 48$. How many seconds pass between the moment it reaches its maximum height and the moment it lands?",
        options: ["$2$", "$3$", "$1$", "$4$"],
        correctAnswer: 0,
        explanation: "The peak is at $t = -\\frac{32}{2(-16)} = 1$. Landing: $-16(t^{2} - 2t - 3) = -16(t - 3)(t + 1) = 0$, so $t = 3$. The time between is $3 - 1 = 2$ seconds. The value $3$ is the landing time, $1$ is the time of the peak, and $4$ adds the two times.",
      },
      {
        question: "A firework's height in meters $t$ seconds after launch is $h(t) = -5t^{2} + 50t + 55$. What is its maximum height, and when would it land if it did not burst?",
        options: ["$180$ meters; lands at $t = 10$", "$180$ meters; lands at $t = 11$", "$55$ meters; lands at $t = 11$", "$5$ meters; lands at $t = 11$"],
        correctAnswer: 1,
        explanation: "The vertex time is $t = 5$, and $h(5) = -125 + 250 + 55 = 180$. Landing: $-5(t^{2} - 10t - 11) = -5(t - 11)(t + 1) = 0$, so $t = 11$. Landing at $t = 10$ doubles the peak time, which works only for a launch from the ground; $55$ is the starting height; and $5$ is the time of the peak.",
      },
    ],
  },
  ["Each price increase loses some customers. How do you set up the revenue and find its maximum?"]: {
    kind: "calc",
    more: [
      {
        question: "A museum charges 12 dollars and has 300 visitors a day. Each 2 dollar increase in price loses 20 visitors a day. Which expression gives the daily revenue, in dollars, after $n$ increases?",
        options: ["$(12 + 2n)(300 - 20n)$", "$(12 + 2n)(300 + 20n)$", "$(12 + 20n)(300 - 2n)$", "$(12 - 2n)(300 + 20n)$"],
        correctAnswer: 0,
        explanation: "Revenue is price times quantity: the price rises by 2 dollars per increase, $12 + 2n$, and the visitors fall by 20 per increase, $300 - 20n$. Adding $20n$ would gain visitors, swapping the $2$ and $20$ attaches each step to the wrong factor, and $(12 - 2n)(300 + 20n)$ models price cuts.",
      },
      {
        question: "A bakery sells 80 pies a day at 6 dollars each. Each 1 dollar increase in price loses 4 sales a day. How many 1 dollar increases give the greatest daily revenue?",
        options: ["$13$", "$14$", "$7$", "$20$"],
        correctAnswer: 2,
        explanation: "Revenue is $(6 + n)(80 - 4n)$, which is zero at $n = -6$ and $n = 20$, so the vertex is at their average, $n = 7$. The value $13$ is the resulting price in dollars, $14$ adds the zeros without halving, and $20$ is the number of increases that loses every customer.",
      },
      {
        question: "A shop rents 50 kayaks a day at 30 dollars each. Each 5 dollar increase in price loses 5 rentals a day. What is the greatest possible daily revenue?",
        options: ["1,500 dollars", "1,600 dollars", "2,000 dollars", "1,200 dollars"],
        correctAnswer: 1,
        explanation: "Revenue is $(30 + 5n)(50 - 5n)$, zero at $n = -6$ and $n = 10$, so the vertex is at $n = 2$: a price of 40 dollars and 40 rentals, $40 \\times 40 = 1{,}600$. The amount 1,500 is the current revenue, 2,000 raises the price without losing rentals, and 1,200 loses rentals without raising the price.",
      },
      {
        question: "A theater sells 400 tickets a night at 16 dollars each. Each 1 dollar increase in price loses 20 ticket sales. How many tickets does it sell a night at the price that gives the greatest revenue?",
        options: ["$440$", "$360$", "$380$", "$18$"],
        correctAnswer: 1,
        explanation: "Revenue is $(16 + n)(400 - 20n)$, zero at $n = -16$ and $n = 20$, so the vertex is at $n = 2$. The quantity is $400 - 20(2) = 360$. The value $440$ adds the lost sales, $380$ applies only one increase, and $18$ is the price in dollars rather than the number of tickets.",
      },
      {
        question: "An app costs 9 dollars and gets 100 downloads a day. Each 1 dollar DECREASE in price gains 20 downloads a day. What price gives the greatest daily revenue?",
        options: ["7 dollars", "2 dollars", "11 dollars", "5 dollars"],
        correctAnswer: 0,
        explanation: "After $n$ decreases the revenue is $(9 - n)(100 + 20n)$, zero at $n = 9$ and $n = -5$, so the vertex is at $n = 2$ and the price is $9 - 2 = 7$ dollars. The answer 2 dollars reports $n$ instead of the price, 11 dollars moves the price the wrong way, and 5 dollars uses the size of the negative zero.",
      },
      {
        question: "A club sells 160 shirts a month at 8 dollars each. Each 2 dollar increase in price loses 10 sales a month. What price gives the greatest monthly revenue?",
        options: ["14 dollars", "6 dollars", "40 dollars", "20 dollars"],
        correctAnswer: 3,
        explanation: "Revenue is $(8 + 2n)(160 - 10n)$, zero at $n = -4$ and $n = 16$, so the vertex is at $n = 6$ and the price is $8 + 2(6) = 20$ dollars. The answer 14 dollars adds $n$ once instead of 2 dollars per increase, 6 dollars reports $n$ itself, and 40 dollars uses $n = 16$, where no shirts sell.",
      },
    ],
  },
  ["Two numbers have a fixed sum $S$. When is their product greatest? (Same question: a rectangle with a fixed perimeter and the greatest area.)"]: {
    kind: "calc",
    more: [
      {
        question: "A rectangle is bent from a wire $36$ centimeters long. What is the greatest possible area of the rectangle, in square centimeters?",
        options: ["$324$", "$72$", "$81$", "$80$"],
        correctAnswer: 2,
        explanation: "The two side lengths add to half the perimeter, $18$, and their product is greatest when they are equal: $9 \\times 9 = 81$. $324$ squares the whole $18$ instead of half of it, $72$ just doubles the perimeter, and $80$ is the $8$ by $10$ rectangle, which is close but not the square.",
      },
      {
        question: "The product of two numbers that add to $26$ is as great as it can be. What is one of the two numbers?",
        options: ["$13$", "$26$", "$12$", "$169$"],
        correctAnswer: 0,
        explanation: "The product $x(26 - x)$ has its vertex at $x = \\frac{26}{2} = 13$, so both numbers are $13$. $26$ is the sum, not half of it. $12$ pairs with $14$ for a product of $168$, which is less than $169$. $169$ is the greatest product itself, not one of the numbers.",
      },
      {
        question: "A loop of rope is pulled into a rectangle. The greatest area the rectangle can have is $64$ square meters. How long is the rope, in meters?",
        options: ["$8$", "$16$", "$64$", "$32$"],
        correctAnswer: 3,
        explanation: "The greatest area comes from the square, so each side is $\\sqrt{64} = 8$ meters and the rope is $4 \\times 8 = 32$ meters. $8$ is one side only, $16$ is the sum of two sides (half the perimeter), and $64$ repeats the area.",
      },
      {
        question: "A gardener has $60$ meters of edging to go around all four sides of a rectangular flower bed. What is the greatest area, in square meters, the bed can have?",
        options: ["$900$", "$225$", "$200$", "$3600$"],
        correctAnswer: 1,
        explanation: "The length and width add to $30$, and the area is greatest when they are equal: $15 \\times 15 = 225$. $900$ squares $30$ (the full sum instead of half), $3600$ squares the whole perimeter, and $200$ is the $10$ by $20$ bed, which is smaller than the square.",
      },
      {
        question: "For a number $x$, the expression $x(16 - x)$ multiplies two numbers that always add to $16$. What is the greatest value the expression can have?",
        options: ["$64$", "$8$", "$256$", "$60$"],
        correctAnswer: 0,
        explanation: "The two factors add to $16$, so the product is greatest when each is $8$: $8 \\times 8 = 64$. $8$ is the value of $x$ at the maximum, not the product. $256$ squares $16$ instead of half of it, and $60$ is $6 \\times 10$, an unequal split that gives less.",
      },
      {
        question: "Two positive numbers, which do not have to be whole numbers, add to $9$. What is the greatest possible value of their product?",
        options: ["$20$", "$40.5$", "$20.25$", "$81$"],
        correctAnswer: 2,
        explanation: "The product is greatest when the numbers are equal, $4.5$ each: $4.5^{2} = 20.25$. $20$ is $4 \\times 5$, the best whole-number pair, but whole numbers were not required. $81$ squares the sum itself, and $40.5$ halves $81$ instead of squaring half of $9$.",
      },
    ],
  },
  ["A border of uniform width $x$ surrounds an $L$ by $W$ rectangle. What are the outer dimensions?"]: {
    kind: "calc",
    more: [
      {
        question: "A $4$ inch by $6$ inch photo is mounted on a mat that shows $1$ inch of mat on every side of the photo. What are the dimensions of the mat, in inches?",
        options: ["$5$ by $7$", "$6$ by $8$", "$4$ by $8$", "$8$ by $12$"],
        correctAnswer: 1,
        explanation: "The mat adds $1$ inch at both ends of each dimension: $4 + 2 = 6$ and $6 + 2 = 8$. \"$5$ by $7$\" adds the width only once to each side, \"$4$ by $8$\" widens only one dimension, and \"$8$ by $12$\" doubles the photo instead of adding the border.",
      },
      {
        question: "A swimming pool is $10$ meters by $20$ meters. A deck $3$ meters wide runs all the way around it. What is the total area of the pool and deck together, in square meters?",
        options: ["$299$", "$200$", "$216$", "$416$"],
        correctAnswer: 3,
        explanation: "The outer rectangle is $(10 + 6)$ by $(20 + 6)$, so the area is $16 \\times 26 = 416$. $299$ is $13 \\times 23$, adding the deck width only once. $200$ is the pool alone, and $216$ is the deck alone ($416 - 200$).",
      },
      {
        question: "A $12$ foot by $8$ foot vegetable plot is surrounded by a gravel path of uniform width $x$ feet. Which expression gives the total area of the plot and the path, in square feet?",
        options: ["$(12 + 2x)(8 + 2x)$", "$(12 + x)(8 + x)$", "$(12 - 2x)(8 - 2x)$", "$96 + 4x^{2}$"],
        correctAnswer: 0,
        explanation: "The path adds $x$ at both ends of each dimension, so the outer rectangle is $(12 + 2x)$ by $(8 + 2x)$. $(12 + x)(8 + x)$ adds the width only once. $(12 - 2x)(8 - 2x)$ would be a strip cut from inside the plot, and $96 + 4x^{2}$ counts only the plot and the four corner squares.",
      },
      {
        question: "A $3$ inch by $5$ inch card is glued to the center of a backing sheet, leaving a border of uniform width on every side. The backing sheet has an area of $35$ square inches. How wide is the border, in inches?",
        options: ["$2$", "$5$", "$1$", "$0.5$"],
        correctAnswer: 2,
        explanation: "$(3 + 2x)(5 + 2x) = 35$ gives $4x^{2} + 16x - 20 = 0$, or $x^{2} + 4x - 5 = 0$, so $x = 1$ (the sheet is $5$ by $7$). $2$ comes from $(3 + x)(5 + x) = 35$, adding the border only once. $5$ is the rejected negative root with its sign dropped, and $0.5$ halves the correct width.",
      },
      {
        question: "A framed mirror measures $14$ inches by $20$ inches including its frame, which is $3$ inches wide on every side. What is the area of the glass inside the frame, in square inches?",
        options: ["$187$", "$280$", "$520$", "$112$"],
        correctAnswer: 3,
        explanation: "Working inward, the frame removes $3$ inches from both ends of each dimension: $(14 - 6)(20 - 6) = 8 \\times 14 = 112$. $187$ is $11 \\times 17$, removing the frame only once. $280$ is the whole framed area, and $520$ adds the frame outward instead of removing it.",
      },
      {
        question: "A square lawn $10$ meters on each side is surrounded by a walkway $1$ meter wide. What is the area of the walkway alone, in square meters?",
        options: ["$21$", "$44$", "$40$", "$144$"],
        correctAnswer: 1,
        explanation: "The outer square is $10 + 2 = 12$ meters on each side, so the walkway is $144 - 100 = 44$. $21$ uses an outer side of $11$, adding the width once. $40$ counts four $10$ by $1$ strips and misses the four corners, and $144$ is the total area, lawn included.",
      },
    ],
  },
  ["A rectangle is fenced on three sides with $F$ feet of fencing; a wall is the fourth side. How do you write its area?"]: {
    kind: "calc",
    more: [
      {
        question: "A dog run is built against the side of a house, using $50$ feet of fencing for the other three sides. Each of the two sides that meet the house is $10$ feet long. How long is the side opposite the house, in feet?",
        options: ["$30$", "$40$", "$15$", "$20$"],
        correctAnswer: 0,
        explanation: "The two sides that meet the house use $2 \\times 10 = 20$ feet, leaving $50 - 20 = 30$ feet for the side opposite the house. $40$ subtracts only one of the two sides. $15$ splits the remaining $30$ feet in two as if there were a fourth fenced side, and $20$ is the fencing used by the two short sides.",
      },
      {
        question: "A rectangular garden uses $36$ feet of fencing on three sides, with a stone wall as the fourth side. Each side that meets the wall is $w$ feet long. Which expression gives the garden's area, in square feet?",
        options: ["$w(36 - w)$", "$w(18 - w)$", "$w(36 - 2w)$", "$2w(36 - 2w)$"],
        correctAnswer: 2,
        explanation: "Two sides of length $w$ use $2w$ feet, so the side along the wall is $36 - 2w$ and the area is $w(36 - 2w)$. $w(36 - w)$ subtracts only one side. $w(18 - w)$ is the area when all four sides are fenced, and $2w(36 - 2w)$ counts the width twice.",
      },
      {
        question: "A rectangular storage yard is fenced on three sides with $24$ meters of fencing; a warehouse wall is the fourth side. The yard's area is $70$ square meters. What are the two possible lengths, in meters, of each side that meets the wall?",
        options: ["$10$ and $14$", "$5$ and $7$", "$2$ and $35$", "$-5$ and $-7$"],
        correctAnswer: 1,
        explanation: "$w(24 - 2w) = 70$ gives $2w^{2} - 24w + 70 = 0$, or $w^{2} - 12w + 35 = 0$, so $w = 5$ or $w = 7$. \"$10$ and $14$\" are the matching lengths along the wall, not the sides that meet it. \"$2$ and $35$\" just multiply to $70$ without using the fencing, and the negative pair has the signs of the factors, not of the solutions.",
      },
      {
        question: "A farmer has $28$ feet of fencing for three sides of a rectangular chicken yard; the barn is the fourth side. The area is $w(28 - 2w)$, where $w$ is each side that meets the barn. What is the greatest possible area, in square feet?",
        options: ["$196$", "$49$", "$112$", "$98$"],
        correctAnswer: 3,
        explanation: "The zeros of $w(28 - 2w)$ are $0$ and $14$, so the vertex is at $w = 7$ and the area is $7 \\times 14 = 98$. $196$ comes from the wrong model $w(28 - w)$, which subtracts only one side. $49$ multiplies $7$ by $7$ instead of by the $14$ foot side, and $112$ is $4 \\times 28$.",
      },
      {
        question: "A rectangular patio is fenced on three sides with $44$ feet of railing, and the house wall is the fourth side. The side parallel to the house is $20$ feet long. How long is each side that meets the house, in feet?",
        options: ["$24$", "$22$", "$12$", "$64$"],
        correctAnswer: 2,
        explanation: "The side along the house is $44 - 2w = 20$, so $2w = 24$ and $w = 12$. $24$ is the railing left for both sides together, not for each one. $22$ halves the whole $44$ feet, and $64$ adds the $20$ feet instead of subtracting it.",
      },
      {
        question: "A pen against a wall uses $30$ feet of fencing for its other three sides, so its area is $w(30 - 2w)$, where $w$ is each side that meets the wall. A pen with $w = 5$ has the same area as a pen with which other value of $w$?",
        options: ["$10$", "$20$", "$15$", "$25$"],
        correctAnswer: 0,
        explanation: "With $w = 5$ the area is $5 \\times 20 = 100$, and with $w = 10$ it is $10 \\times 10 = 100$. $20$ is the side along the wall when $w = 5$; as a value of $w$ it would need $40$ feet of fencing. $15$ gives an area of $0$, and $25$ comes from the wrong model $w(30 - w)$.",
      },
    ],
  },
  ["The vertex of a model lands between two whole numbers, but the input must be a whole number. What do you do?"]: {
    kind: "calc",
    more: [
      {
        question: "A food truck's hourly profit, in dollars, with $n$ workers is $P(n) = -3n^{2} + 16n + 10$, where $n$ must be a whole number. What is the greatest possible hourly profit, in dollars?",
        options: ["$30$", "$31\\frac{1}{3}$", "$10$", "$31$"],
        correctAnswer: 3,
        explanation: "The vertex is at $n = \\frac{16}{6} \\approx 2.67$, so compare $P(2) = 30$ with $P(3) = -27 + 48 + 10 = 31$; the greatest is $31$. $31\\frac{1}{3}$ is the value at the vertex itself, which needs a fractional worker. $30$ is the value on the other side of the vertex, and $10$ is the profit with no workers.",
      },
      {
        question: "A craft seller's revenue, in dollars, from setting up $n$ display tables is $R(n) = -5n^{2} + 32n$. Only whole tables can be set up. How many tables give the greatest revenue?",
        options: ["$3.2$", "$3$", "$4$", "$51$"],
        correctAnswer: 1,
        explanation: "The vertex is at $n = \\frac{32}{10} = 3.2$, so compare $R(3) = -45 + 96 = 51$ with $R(4) = -80 + 128 = 48$; three tables win. $3.2$ is not a whole number of tables. $4$ is the whole number on the other side, which gives less, and $51$ is the revenue, not the number of tables.",
      },
      {
        question: "The cost, in dollars, of shipping an order in $n$ boxes is $C(n) = 2n^{2} - 13n + 40$, where $n$ is a whole number. What is the least possible shipping cost, in dollars?",
        options: ["$18.875$", "$20$", "$19$", "$40$"],
        correctAnswer: 2,
        explanation: "The vertex is at $n = \\frac{13}{4} = 3.25$, so compare $C(3) = 18 - 39 + 40 = 19$ with $C(4) = 32 - 52 + 40 = 20$; the least is $19$. $18.875$ is the value at $n = 3.25$, which is not a whole number of boxes. $20$ is the value on the other side of the vertex, and $40$ is the constant term.",
      },
      {
        question: "A school play's nightly income, in hundreds of dollars, when tickets cost $n$ dollars is $I(n) = -4n^{2} + 30n$. The ticket price must be a whole number of dollars. What is the greatest possible nightly income, in hundreds of dollars?",
        options: ["$56$", "$56.25$", "$54$", "$50$"],
        correctAnswer: 0,
        explanation: "The vertex is at $n = \\frac{30}{8} = 3.75$, so compare $I(4) = -64 + 120 = 56$ with $I(3) = -36 + 90 = 54$; the greatest is $56$. $56.25$ is the value at $n = 3.75$, which is not an allowed price. $54$ is the value on the lower side of the vertex, and $50$ is $I(5)$.",
      },
      {
        question: "A profit model $P(n)$ is a parabola that opens downward with its vertex at $n = 6.4$, and $n$ counts whole machines. Which step finds the greatest possible profit?",
        options: ["Compare $P(5)$ and $P(6)$", "Compare $P(6)$ and $P(7)$", "Report the value $P(6.4)$", "Compare $P(7)$ and $P(8)$"],
        correctAnswer: 1,
        explanation: "The whole numbers on each side of $6.4$ are $6$ and $7$, so evaluate both and keep the larger value. $P(6.4)$ cannot happen, because $6.4$ machines do not exist. The pairs $5, 6$ and $7, 8$ each sit on one side of the vertex only, so neither pair brackets the maximum.",
      },
      {
        question: "A bakery's daily revenue, in dollars, from selling a cake at a markup of $n$ whole dollars is $R(n) = n(25 - 2n)$. What is the greatest possible daily revenue, in dollars?",
        options: ["$78.125$", "$77$", "$75$", "$78$"],
        correctAnswer: 3,
        explanation: "The zeros are $0$ and $12.5$, so the vertex is at $n = 6.25$. Compare $R(6) = 6 \\times 13 = 78$ with $R(7) = 7 \\times 11 = 77$; the greatest is $78$. $78.125$ is the value at $n = 6.25$, which is not a whole dollar markup. $77$ is the value on the other side of the vertex, and $75$ is $R(5)$.",
      },
    ],
  },
  ["What are the sum and the product of the solutions of $ax^{2} + bx + c = 0$?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the product of the two solutions of $4x^{2} - 3x - 20 = 0$?",
        options: ["$-5$", "$5$", "$-20$", "$\\frac{3}{4}$"],
        correctAnswer: 0,
        explanation: "The product is $\\frac{c}{a} = \\frac{-20}{4} = -5$. $5$ drops the negative sign of $c$. $-20$ forgets to divide by the leading coefficient, and $\\frac{3}{4}$ is the sum of the solutions, $-\\frac{b}{a}$, not the product.",
      },
      {
        question: "The two numbers that satisfy $5x^{2} - 15x + 2 = 0$ are added together. Which total results?",
        options: ["$-3$", "$3$", "$15$", "$\\frac{2}{5}$"],
        correctAnswer: 1,
        explanation: "The sum is $-\\frac{b}{a} = -\\frac{-15}{5} = 3$. $-3$ uses $\\frac{b}{a}$ and drops the negative sign in the formula. $15$ forgets to divide by the leading coefficient, and $\\frac{2}{5}$ is the product of the solutions, $\\frac{c}{a}$.",
      },
      {
        question: "One solution of $x^{2} - 9x + c = 0$ is $4$, where $c$ is a constant. What is the other solution?",
        options: ["$-13$", "$13$", "$5$", "$9$"],
        correctAnswer: 2,
        explanation: "The solutions add to $-\\frac{b}{a} = 9$, so the other one is $9 - 4 = 5$. $-13$ uses a sum of $-9$, dropping the negative sign in the formula. $13$ adds $4$ to $9$ instead of subtracting, and $9$ is the sum of both solutions, not the other solution.",
      },
      {
        question: "The two solutions of $2x^{2} + bx + 9 = 0$ add up to $6$. What is the value of the constant $b$?",
        options: ["$12$", "$-3$", "$-6$", "$-12$"],
        correctAnswer: 3,
        explanation: "The sum is $-\\frac{b}{2} = 6$, so $b = -12$. $12$ uses $\\frac{b}{a}$ without the negative sign. $-6$ forgets the leading coefficient $2$, and $-3$ divides by $2$ when it should multiply.",
      },
      {
        question: "The two solutions of $3x^{2} - 5x + c = 0$ multiply to $-2$. What is the value of the constant $c$?",
        options: ["$6$", "$-6$", "$-2$", "$-\\frac{2}{3}$"],
        correctAnswer: 1,
        explanation: "The product is $\\frac{c}{3} = -2$, so $c = -6$. $6$ drops the negative sign. $-2$ forgets the leading coefficient $3$, and $-\\frac{2}{3}$ divides by $3$ when it should multiply.",
      },
      {
        question: "A student multiplies together the two numbers that satisfy $x(x - 7) = -10$. Which result should the student get?",
        options: ["$0$", "$-10$", "$7$", "$10$"],
        correctAnswer: 3,
        explanation: "First write it in standard form: $x^{2} - 7x + 10 = 0$, so the product is $\\frac{c}{a} = 10$ (the solutions are $2$ and $5$). $0$ treats the equation as if it equalled zero, with solutions $0$ and $7$. $-10$ reads the constant without moving it across, and $7$ is the sum of the solutions.",
      },
    ],
  },
  ["How do you get $r^{2} + s^{2}$ or $\\frac{1}{r} + \\frac{1}{s}$ from a quadratic without finding its roots $r$ and $s$?"]: {
    kind: "calc",
    more: [
      {
        question: "The numbers $r$ and $s$ are the two roots of $x^{2} - 5x + 3 = 0$. A student adds their reciprocals, $\\frac{1}{r} + \\frac{1}{s}$, without finding either root. Which total results?",
        options: ["$\\frac{3}{5}$", "$-\\frac{5}{3}$", "$\\frac{5}{3}$", "$15$"],
        correctAnswer: 2,
        explanation: "The sum is $5$ and the product is $3$, so $\\frac{1}{r} + \\frac{1}{s} = \\frac{r + s}{rs} = \\frac{5}{3}$. $\\frac{3}{5}$ inverts the fraction. $-\\frac{5}{3}$ takes the sum as $-5$, dropping the sign change in $-\\frac{b}{a}$, and $15$ multiplies the sum by the product.",
      },
      {
        question: "A student squares each root of $x^{2} + 4x - 2 = 0$ and adds the two squares, $r^{2} + s^{2}$, using only the sum and product of the roots. Which total results?",
        options: ["$20$", "$12$", "$16$", "$18$"],
        correctAnswer: 0,
        explanation: "The sum is $-4$ and the product is $-2$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 16 - 2(-2) = 20$. $12$ subtracts $4$, missing that the product is negative. $16$ is $(r + s)^{2}$ alone, and $18$ removes the product once instead of twice.",
      },
      {
        question: "The solutions of $2x^{2} - 8x + 3 = 0$ are $r$ and $s$. Without solving, what is $r^{2} + s^{2}$?",
        options: ["$10$", "$13$", "$16$", "$19$"],
        correctAnswer: 1,
        explanation: "The sum is $\\frac{8}{2} = 4$ and the product is $\\frac{3}{2}$, so $r^{2} + s^{2} = 16 - 2\\left(\\frac{3}{2}\\right) = 13$. $10$ uses a product of $3$, forgetting to divide by the leading coefficient. $16$ is $(r + s)^{2}$ alone, and $19$ adds $2rs$ instead of subtracting it.",
      },
      {
        question: "The equation $3x^{2} + 6x - 2 = 0$ is satisfied by two numbers, $r$ and $s$. What do the reciprocals of those two numbers add up to, $\\frac{1}{r} + \\frac{1}{s}$?",
        options: ["$-3$", "$\\frac{1}{3}$", "$-\\frac{1}{3}$", "$3$"],
        correctAnswer: 3,
        explanation: "The sum is $-\\frac{6}{3} = -2$ and the product is $-\\frac{2}{3}$, so $\\frac{r + s}{rs} = \\frac{-2}{-\\frac{2}{3}} = 3$. $-3$ loses one of the two negative signs. $\\frac{1}{3}$ inverts the fraction, and $-\\frac{1}{3}$ makes both mistakes.",
      },
      {
        question: "Two square tiles have side lengths $r$ and $s$. The side lengths add to $7$ and multiply to $10$. What is the total area of the two tiles, $r^{2} + s^{2}$?",
        options: ["$29$", "$49$", "$39$", "$69$"],
        correctAnswer: 0,
        explanation: "$r^{2} + s^{2} = (r + s)^{2} - 2rs = 49 - 20 = 29$ (the sides are $2$ and $5$, and $4 + 25 = 29$). $49$ is $(r + s)^{2}$, which also contains the $2rs$ term. $39$ removes the product only once, and $69$ adds $2rs$ instead of subtracting it.",
      },
      {
        question: "The roots $r$ and $s$ of $x^{2} - 8x + c = 0$ satisfy $r^{2} + s^{2} = 34$. What is the value of the constant $c$?",
        options: ["$30$", "$17$", "$15$", "$-15$"],
        correctAnswer: 2,
        explanation: "The sum is $8$ and the product is $c$, so $64 - 2c = 34$, giving $2c = 30$ and $c = 15$ (the roots are $3$ and $5$). $30$ is $2c$, before halving. $17$ just halves $34$, and $-15$ flips the sign of the product.",
      },
    ],
  },
  ["You are told $x^{2} + 3x = 7$ and asked for $x^{2} + 3x + 5$. What is the fast move?"]: {
    kind: "calc",
    more: [
      {
        question: "If $x^{2} + 5x = 4$, what is the value of $x^{2} + 5x - 10$?",
        options: ["$14$", "$-6$", "$6$", "$-40$"],
        correctAnswer: 1,
        explanation: "Replace the block $x^{2} + 5x$ with $4$: $4 - 10 = -6$. $14$ adds the $10$ instead of subtracting it. $6$ subtracts in the wrong order, and $-40$ multiplies $4$ by $-10$ instead of combining them.",
      },
      {
        question: "If $x^{2} - 2x = 6$, what is the value of $4x^{2} - 8x$?",
        options: ["$10$", "$12$", "$48$", "$24$"],
        correctAnswer: 3,
        explanation: "$4x^{2} - 8x = 4(x^{2} - 2x) = 4(6) = 24$. $10$ adds $4$ to the block instead of multiplying. $12$ multiplies by $2$, the coefficient from the given expression, and $48$ multiplies by $8$, the other coefficient, instead of the common factor $4$.",
      },
      {
        question: "If $2x^{2} + 6x = 14$, what is the value of $x^{2} + 3x + 1$?",
        options: ["$15$", "$29$", "$8$", "$6$"],
        correctAnswer: 2,
        explanation: "The expression asked for contains half of the given block: $x^{2} + 3x = \\frac{14}{2} = 7$, so the value is $7 + 1 = 8$. $15$ uses $14$ without halving. $29$ doubles $14$ instead of halving it, and $6$ subtracts the $1$ instead of adding it.",
      },
      {
        question: "If $x^{2} - 3x - 5 = 0$, what is the value of $2x^{2} - 6x + 1$?",
        options: ["$11$", "$10$", "$1$", "$-9$"],
        correctAnswer: 0,
        explanation: "Rearranging gives $x^{2} - 3x = 5$, so $2x^{2} - 6x + 1 = 2(5) + 1 = 11$. $10$ leaves off the $+1$. $1$ treats the block $x^{2} - 3x$ as $0$, and $-9$ uses $x^{2} - 3x = -5$, a sign slip when moving the $5$ across.",
      },
      {
        question: "If $x^{2} + 4x = 3$, what is the value of $10 - 2x^{2} - 8x$?",
        options: ["$16$", "$7$", "$-6$", "$4$"],
        correctAnswer: 3,
        explanation: "$10 - 2x^{2} - 8x = 10 - 2(x^{2} + 4x) = 10 - 6 = 4$. $16$ adds the $6$ instead of subtracting it. $7$ subtracts the block once instead of twice, and $-6$ is $-2(3)$ with the $10$ left off.",
      },
      {
        question: "It is given that $3x^{2} + 3x + 2 = 20$. What is the value of $x^{2} + x$?",
        options: ["$18$", "$6$", "$54$", "$\\frac{22}{3}$"],
        correctAnswer: 1,
        explanation: "Subtract $2$ to get $3(x^{2} + x) = 18$, then divide by $3$: $x^{2} + x = 6$. $18$ is the value of $3x^{2} + 3x$, before dividing. $54$ multiplies by $3$ instead of dividing, and $\\frac{22}{3}$ adds the $2$ instead of subtracting it.",
      },
    ],
  },
  ["How do you write a quadratic from its two zeros and one other point?"]: {
    kind: "calc",
    more: [
      {
        question: "A quadratic $y = a(x - 2)(x - 6)$ has zeros $2$ and $6$, and its graph passes through $(4, -8)$. What is the value of $a$?",
        options: ["$2$", "$-2$", "$\\frac{1}{2}$", "$1$"],
        correctAnswer: 0,
        explanation: "Substitute the point: $-8 = a(4 - 2)(4 - 6) = a(2)(-2) = -4a$, so $a = 2$. $-2$ loses the negative sign of the factor $(4 - 6)$. $\\frac{1}{2}$ inverts the division, and $1$ assumes the leading coefficient without using the point.",
      },
      {
        question: "A parabola has $x$-intercepts $-3$ and $1$ and $y$-intercept $6$. Which equation defines it?",
        options: ["$y = 2(x + 3)(x - 1)$", "$y = -2(x - 3)(x + 1)$", "$y = -2(x + 3)(x - 1)$", "$y = 6(x + 3)(x - 1)$"],
        correctAnswer: 2,
        explanation: "Start from $y = a(x + 3)(x - 1)$ and substitute $(0, 6)$: $6 = a(3)(-1)$, so $a = -2$. The version with $a = 2$ gives a $y$-intercept of $-6$. The version with factors $(x - 3)(x + 1)$ has zeros $3$ and $-1$, the wrong signs, and using $a = 6$ puts the $y$-intercept in as the leading coefficient.",
      },
      {
        question: "A quadratic function has zeros $0$ and $4$, and its graph has its vertex at $(2, 12)$. What is the value of the function at $x = 1$?",
        options: ["$-3$", "$-9$", "$3$", "$9$"],
        correctAnswer: 3,
        explanation: "From $y = ax(x - 4)$ and the point $(2, 12)$: $12 = a(2)(-2)$, so $a = -3$. Then at $x = 1$, $y = -3(1)(-3) = 9$. $-3$ assumes $a = 1$. $-9$ uses $a = 3$, losing the sign, and $3$ uses $a = -1$.",
      },
      {
        question: "The graph of a quadratic function crosses the $x$-axis at $1$ and $5$ and passes through $(3, -2)$. What is its $y$-intercept?",
        options: ["$5$", "$\\frac{5}{2}$", "$-\\frac{5}{2}$", "$10$"],
        correctAnswer: 1,
        explanation: "From $y = a(x - 1)(x - 5)$ and $(3, -2)$: $-2 = a(2)(-2)$, so $a = \\frac{1}{2}$. At $x = 0$, $y = \\frac{1}{2}(-1)(-5) = \\frac{5}{2}$. $5$ assumes $a = 1$. $-\\frac{5}{2}$ uses $a = -\\frac{1}{2}$, a sign slip, and $10$ uses $a = 2$, inverting the division.",
      },
      {
        question: "An arch meets the ground at $x = 0$ and $x = 10$, in meters, and its curve is a parabola passing through the point $(2, 8)$. How high is the arch at its center, $x = 5$, in meters?",
        options: ["$25$", "$8$", "$12.5$", "$10$"],
        correctAnswer: 2,
        explanation: "From $y = ax(x - 10)$ and $(2, 8)$: $8 = a(2)(-8)$, so $a = -\\frac{1}{2}$. At $x = 5$, $y = -\\frac{1}{2}(5)(-5) = 12.5$. $25$ assumes a leading coefficient of $-1$. $8$ is the height at $x = 2$, not at the center, and $10$ is the width of the arch.",
      },
      {
        question: "A quadratic function has zeros $-2$ and $3$, and its graph passes through $(1, -18)$. Which equation defines it?",
        options: ["$y = 3(x + 2)(x - 3)$", "$y = (x + 2)(x - 3)$", "$y = 3(x - 2)(x + 3)$", "$y = -3(x + 2)(x - 3)$"],
        correctAnswer: 0,
        explanation: "From $y = a(x + 2)(x - 3)$ and $(1, -18)$: $-18 = a(3)(-2)$, so $a = 3$. With $a = 1$ the graph passes through $(1, -6)$ instead. The version with factors $(x - 2)(x + 3)$ has zeros $2$ and $-3$, the wrong signs, and $a = -3$ gives $(1, 18)$.",
      },
    ],
  },
}
