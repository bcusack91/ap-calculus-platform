import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does the exponent in $2^{5}$ tell you to do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Each time you fold a sheet of paper in half, the number of layers doubles. After $6$ folds there are $2^{6}$ layers. How many layers is that?`,
        options: [r`$12$`, r`$36$`, r`$32$`, r`$64$`],
        correctAnswer: 3,
        explanation: r`Multiply six $2$'s: $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 64$. The answer $12$ multiplies $2 \cdot 6$, and $36$ swaps the numbers and finds $6^{2}$. The answer $32$ stops after five $2$'s.`,
      },
      {
        question: r`Which power is a shorter way to write $5 \cdot 5 \cdot 5 \cdot 5$?`,
        options: [r`$4^{5}$`, r`$5^{4}$`, r`$5^{5}$`, r`$20^{4}$`],
        correctAnswer: 1,
        explanation: r`The number being multiplied is $5$, and it appears four times, so it is $5^{4}$. Writing $4^{5}$ swaps the base and the exponent. Writing $5^{5}$ would need five $5$'s, and $20^{4}$ uses the total $5 + 5 + 5 + 5$ as the base.`,
      },
      {
        question: r`A store has $10$ boxes. Each box holds $10$ bags, and each bag holds $10$ beads, so there are $10^{3}$ beads. How many beads is that?`,
        options: [r`$30$`, r`$100$`, r`$1{,}000$`, r`$10{,}000$`],
        correctAnswer: 2,
        explanation: r`Multiply three $10$'s: $10 \cdot 10 \cdot 10 = 1{,}000$. The answer $30$ multiplies $10 \cdot 3$. The answer $100$ uses only two $10$'s, and $10{,}000$ uses four of them.`,
      },
      {
        question: r`How many $3$'s must be multiplied together to make $27$? In other words, if $3^{n} = 27$, what is $n$?`,
        options: [r`$3$`, r`$9$`, r`$4$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`Count the factors: $3 \cdot 3 = 9$ and $9 \cdot 3 = 27$, so three $3$'s are needed. The answer $9$ divides $27$ by $3$. The answer $4$ would give $81$, and $24$ subtracts $3$ from $27$.`,
      },
      {
        question: r`The number $b$ is used as a factor three times, and the product is $125$. So $b^{3} = 125$. What is $b$?`,
        options: [r`$5$`, r`$25$`, r`$15$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`Try small numbers: $5 \cdot 5 \cdot 5 = 125$, so $b = 5$. The answer $25$ is only $5 \cdot 5$, not the base. The answer $15$ is $5 \cdot 3$, and $10$ would give $1{,}000$.`,
      },
      {
        question: r`You know that $2^{5} = 32$. Keep multiplying by $2$ to reach $2^{7}$. What is its value?`,
        options: [r`$64$`, r`$36$`, r`$14$`, r`$128$`],
        correctAnswer: 3,
        explanation: r`Two more $2$'s are needed: $32 \cdot 2 = 64$ and $64 \cdot 2 = 128$. The answer $64$ stops one step early, at $2^{6}$. The answer $36$ adds $2 + 2$ to $32$ instead of multiplying, and $14$ multiplies $2 \cdot 7$.`,
      },
    ],
  },
  [r`When you MULTIPLY two powers with the same base, what do you do with the exponents?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is $x^{5} \cdot x$ written as one power? Remember that $x$ is the same as $x^{1}$.`,
        options: [r`$x^{5}$`, r`$x^{6}$`, r`$2x^{5}$`, r`$2x^{6}$`],
        correctAnswer: 1,
        explanation: r`Add the exponents: $5 + 1 = 6$, so the product is $x^{6}$. The answer $x^{5}$ treats the plain $x$ as if it had an exponent of $0$. The answers with a $2$ in front count the $x$'s as if they were being added.`,
      },
      {
        question: r`Which single power is equal to $2^{3} \cdot 2^{4}$?`,
        options: [r`$2^{12}$`, r`$4^{7}$`, r`$2^{7}$`, r`$4^{12}$`],
        correctAnswer: 2,
        explanation: r`There are three $2$'s and then four more $2$'s, so seven $2$'s are multiplied: $2^{7}$. The answer $2^{12}$ multiplies the exponents. The answers with a base of $4$ multiply the bases too, but the base does not change.`,
      },
      {
        question: r`A number is missing from the exponent: $x^{4} \cdot x^{n} = x^{10}$. What is $n$?`,
        options: [r`$14$`, r`$6$`, r`$40$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The exponents add, so $4 + n = 10$ and $n = 6$. The answer $14$ adds $4$ and $10$, and $40$ multiplies them. The answer $5$ takes half of $10$, but $4 + 5$ is only $9$.`,
      },
      {
        question: r`Multiply $3x^{2} \cdot 5x^{3}$. Multiply the numbers in front, then deal with the powers. What is the result?`,
        options: [r`$15x^{5}$`, r`$15x^{6}$`, r`$8x^{5}$`, r`$8x^{6}$`],
        correctAnswer: 0,
        explanation: r`The numbers give $3 \cdot 5 = 15$, and the powers give $x^{2 + 3} = x^{5}$, so the result is $15x^{5}$. An exponent of $6$ comes from multiplying $2 \cdot 3$. The $8$ comes from adding $3 + 5$ instead of multiplying.`,
      },
      {
        question: r`A factory puts $10^{2}$ pens in each box and fills $10^{3}$ boxes. How many pens is that in all?`,
        options: [r`$10^{6}$`, r`$20^{5}$`, r`$100^{5}$`, r`$10^{5}$`],
        correctAnswer: 3,
        explanation: r`The total is $10^{2} \cdot 10^{3} = 10^{2 + 3} = 10^{5}$, which is $100 \cdot 1{,}000 = 100{,}000$ pens. The answer $10^{6}$ multiplies the exponents. The answers $20^{5}$ and $100^{5}$ change the base, which should stay $10$.`,
      },
      {
        question: r`Combine three powers with the same base: $x^{2} \cdot x^{3} \cdot x^{4}$. What is the result?`,
        options: [r`$x^{24}$`, r`$3x^{9}$`, r`$x^{9}$`, r`$x^{10}$`],
        correctAnswer: 2,
        explanation: r`Add all three exponents: $2 + 3 + 4 = 9$, so the result is $x^{9}$. The answer $x^{24}$ multiplies $2 \cdot 3 \cdot 4$, and $x^{10}$ finds $2 \cdot 3 + 4$. The answer $3x^{9}$ counts the three $x$'s as a number in front.`,
      },
    ],
  },
  [r`When you DIVIDE two powers with the same base, what do you do with the exponents?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is $\frac{x^{7}}{x}$ as one power? The $x$ on the bottom has an exponent of $1$.`,
        options: [r`$x^{6}$`, r`$x^{7}$`, r`$x^{8}$`, r`$7x$`],
        correctAnswer: 0,
        explanation: r`Subtract the exponents: $7 - 1 = 6$, so the result is $x^{6}$. The answer $x^{7}$ treats the bottom $x$ as if it had no effect. The answer $x^{8}$ adds the exponents, and $7x$ turns the exponent into a number in front.`,
      },
      {
        question: r`What is the value of $\frac{2^{9}}{2^{6}}$? Find the new exponent first.`,
        options: [r`$6$`, r`$1$`, r`$4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Subtract the exponents to get $2^{9 - 6} = 2^{3}$, and $2 \cdot 2 \cdot 2 = 8$. The answer $6$ multiplies $2 \cdot 3$. The answer $1$ cancels the $2$'s in the bases to get $1^{3}$, and $4$ uses only two $2$'s.`,
      },
      {
        question: r`The exponent on the bottom is missing: $\frac{x^{12}}{x^{n}} = x^{3}$. What is $n$?`,
        options: [r`$9$`, r`$4$`, r`$15$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`The exponents subtract, so $12 - n = 3$ and $n = 9$. The answer $4$ divides $12$ by $3$. The answer $15$ adds $12 + 3$, and $36$ multiplies $12 \cdot 3$.`,
      },
      {
        question: r`Divide the numbers and then the powers in $\frac{12x^{6}}{4x^{2}}$. What is the result?`,
        options: [r`$3x^{3}$`, r`$3x^{4}$`, r`$8x^{4}$`, r`$3x^{8}$`],
        correctAnswer: 1,
        explanation: r`The numbers give $12 \div 4 = 3$, and the powers give $x^{6 - 2} = x^{4}$, so the result is $3x^{4}$. The answer $3x^{3}$ divides the exponents. The answer $8x^{4}$ subtracts $12 - 4$, and $3x^{8}$ adds the exponents.`,
      },
      {
        question: r`A computer has $10^{6}$ photos split evenly into $10^{2}$ folders. How many photos are in each folder?`,
        options: [r`$10^{3}$`, r`$10^{8}$`, r`$10^{4}$`, r`$10^{12}$`],
        correctAnswer: 2,
        explanation: r`Divide: $\frac{10^{6}}{10^{2}} = 10^{6 - 2} = 10^{4}$, which is $10{,}000$ photos. The answer $10^{3}$ divides $6$ by $2$. The answers $10^{8}$ and $10^{12}$ add or multiply the exponents, which would be more photos than there were at the start.`,
      },
      {
        question: r`One jar holds $2^{10}$ grains of rice and another holds $2^{5}$ grains. How many times as many grains are in the first jar?`,
        options: [r`$2$`, r`$32$`, r`$5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Divide: $\frac{2^{10}}{2^{5}} = 2^{5} = 32$, so the first jar holds $32$ times as many. The answer $2$ divides the exponents, $10 \div 5$. The answer $5$ is the new exponent, not the value of the power, and $10$ multiplies $2 \cdot 5$.`,
      },
    ],
  },
  [r`When a power is raised to another power, like $(x^{3})^{2}$, what do you do with the exponents?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is $(x^{5})^{2}$ after you simplify it to one power?`,
        options: [r`$x^{7}$`, r`$x^{10}$`, r`$x^{25}$`, r`$2x^{5}$`],
        correctAnswer: 1,
        explanation: r`A power raised to a power means multiply: $5 \cdot 2 = 10$, so the result is $x^{10}$. The answer $x^{7}$ adds the exponents. The answer $x^{25}$ squares the $5$, and $2x^{5}$ doubles the expression instead of squaring it.`,
      },
      {
        question: r`What number does $(2^{2})^{3}$ equal? Combine the exponents first.`,
        options: [r`$64$`, r`$32$`, r`$12$`, r`$256$`],
        correctAnswer: 0,
        explanation: r`Multiply the exponents to get $2^{6} = 64$. You can check with $4^{3} = 4 \cdot 4 \cdot 4 = 64$. The answer $32$ adds the exponents to get $2^{5}$, $12$ multiplies $2 \cdot 2 \cdot 3$, and $256$ uses $2^{8}$, which comes from $2^{3} = 8$ as the exponent.`,
      },
      {
        question: r`The inside exponent is missing: $(x^{n})^{4} = x^{20}$. What is $n$?`,
        options: [r`$16$`, r`$24$`, r`$80$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The exponents multiply, so $n \cdot 4 = 20$ and $n = 5$. The answer $16$ comes from subtracting $20 - 4$, as if the exponents were added. The answer $24$ adds $20 + 4$, and $80$ multiplies $20 \cdot 4$.`,
      },
      {
        question: r`A cube-shaped box has sides of $x^{2}$ inches, so its volume is $(x^{2})^{3}$ cubic inches. Which power is the same as the volume?`,
        options: [r`$x^{6}$`, r`$x^{5}$`, r`$x^{8}$`, r`$3x^{2}$`],
        correctAnswer: 0,
        explanation: r`Multiply the exponents: $2 \cdot 3 = 6$, so the volume is $x^{6}$. The answer $x^{5}$ adds $2 + 3$, and $x^{8}$ finds $2^{3}$. The answer $3x^{2}$ adds three sides together instead of multiplying them.`,
      },
      {
        question: r`One thousand is $10^{3}$. One million is one thousand squared, or $(10^{3})^{2}$. Which power of $10$ is one million?`,
        options: [r`$10^{5}$`, r`$10^{9}$`, r`$10^{6}$`, r`$20^{3}$`],
        correctAnswer: 2,
        explanation: r`Multiply the exponents: $3 \cdot 2 = 6$, so one million is $10^{6}$. The answer $10^{5}$ adds $3 + 2$, and that is only one hundred thousand. The answer $10^{9}$ squares the $3$, and $20^{3}$ doubles the base.`,
      },
      {
        question: r`Which expression is equal to $x^{18}$?`,
        options: [r`$(x^{16})^{2}$`, r`$(x^{9})^{9}$`, r`$(x^{3})^{15}$`, r`$(x^{9})^{2}$`],
        correctAnswer: 3,
        explanation: r`The exponents multiply, and $9 \cdot 2 = 18$, so $(x^{9})^{2} = x^{18}$. In the other choices the exponents add to $18$ instead: $16 + 2$, $9 + 9$ and $3 + 15$. Multiplying them gives $x^{32}$, $x^{81}$ and $x^{45}$.`,
      },
    ],
  },
  [r`What is any number raised to the zero power?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The exponent belongs only to the $7$. What is the value of $4 \cdot 7^{0}$?`,
        options: [r`$0$`, r`$28$`, r`$1$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Since $7^{0} = 1$, the value is $4 \cdot 1 = 4$. The answer $0$ treats $7^{0}$ as $0$. The answer $28$ treats $7^{0}$ as $7$, and $1$ uses the zero power on the $4$ as well.`,
      },
      {
        question: r`Add these two powers of six: $6^{1} + 6^{0}$. What is the total?`,
        options: [r`$6$`, r`$12$`, r`$7$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`Here $6^{1} = 6$ and $6^{0} = 1$, so the total is $7$. The answer $6$ treats $6^{0}$ as $0$, and $12$ treats it as $6$. The answer $36$ multiplies $6 \cdot 6$.`,
      },
      {
        question: r`Place value uses powers of ten. What is $10^{2} + 10^{1} + 10^{0}$?`,
        options: [r`$110$`, r`$120$`, r`$111$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The powers are $100$, $10$ and $1$, so the sum is $111$. The answer $110$ treats $10^{0}$ as $0$, and $120$ treats it as $10$. The answer $30$ multiplies each base by its exponent, $20 + 10 + 0$.`,
      },
      {
        question: r`Subtracting exponents shows that $\frac{x^{4}}{x^{4}} = x^{0}$. If $x$ is not zero, what number does this equal?`,
        options: [r`$1$`, r`$0$`, r`$4$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Anything that is not zero divided by itself is $1$, which is why $x^{0} = 1$. The answer $0$ confuses the exponent with the value. The answer $4$ copies the exponent, and $8$ adds the two exponents.`,
      },
      {
        question: r`A town app has $50 \cdot 2^{h}$ users after $h$ hours. How many users does it have at the start, when $h = 0$?`,
        options: [r`$0$`, r`$50$`, r`$100$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`At the start, $2^{0} = 1$, so there are $50 \cdot 1 = 50$ users. The answer $0$ treats $2^{0}$ as $0$. The answer $100$ treats $2^{0}$ as $2$, and $1$ finds $2^{0}$ but forgets to multiply by $50$.`,
      },
      {
        question: r`A power of three comes out to exactly one: $3^{n} = 1$. What is $n$?`,
        options: [r`$0$`, r`$1$`, r`$-1$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`The zero power always gives $1$, so $3^{0} = 1$ and $n = 0$. Using $n = 1$ gives $3$. Using $n = -1$ gives $\frac{1}{3}$ and $n = -3$ gives $\frac{1}{27}$, which are both smaller than $1$.`,
      },
    ],
  },
  [r`What does a negative exponent mean, as in $3^{-2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pizza is shared so that each person gets $4^{-1}$ of it. How much of the pizza does each person get?`,
        options: [r`$\frac{3}{4}$ of it`, r`$\frac{1}{5}$ of it`, r`$\frac{1}{4}$ of it`, r`$\frac{1}{3}$ of it`],
        correctAnswer: 2,
        explanation: r`The power $4^{-1}$ means $\frac{1}{4^{1}} = \frac{1}{4}$, so each person gets one fourth. The answer $\frac{3}{4}$ takes $\frac{1}{4}$ away from the whole. The answers $\frac{1}{5}$ and $\frac{1}{3}$ add or subtract $1$ from the $4$.`,
      },
      {
        question: r`A grain of sand is about $10^{-3}$ meters wide. Which decimal is that?`,
        options: [r`$0.003$`, r`$0.001$`, r`$0.01$`, r`$-1{,}000$`],
        correctAnswer: 1,
        explanation: r`The power $10^{-3}$ is $\frac{1}{10^{3}} = \frac{1}{1{,}000} = 0.001$. The answer $0.003$ puts the exponent in the decimal, and $0.01$ is $10^{-2}$. A width cannot be $-1{,}000$, and a negative exponent does not make a number negative.`,
      },
      {
        question: r`Which power is equal to the fraction $\frac{1}{49}$?`,
        options: [r`$-7^{2}$`, r`$2^{-7}$`, r`$49^{0}$`, r`$7^{-2}$`],
        correctAnswer: 3,
        explanation: r`Since $49 = 7^{2}$, one over $49$ is $7^{-2}$. The choice $-7^{2}$ equals $-49$, not a fraction. The choice $2^{-7}$ swaps the numbers and equals $\frac{1}{128}$, and $49^{0}$ equals $1$.`,
      },
      {
        question: r`Rewrite $x^{-4}$ so that it has no negative exponent. Which choice is correct?`,
        options: [r`$-\frac{1}{x^{4}}$`, r`$\frac{1}{4x}$`, r`$-x^{4}$`, r`$\frac{1}{x^{4}}$`],
        correctAnswer: 3,
        explanation: r`A negative exponent means one over that power, so $x^{-4} = \frac{1}{x^{4}}$. The choices with a minus sign in front wrongly turn the exponent's sign into the sign of the answer. The choice $\frac{1}{4x}$ turns the exponent into a number multiplied by $x$.`,
      },
      {
        question: r`What number is $n$ if $3^{n} = \frac{1}{27}$?`,
        options: [r`$3$`, r`$-9$`, r`$-3$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`Since $3^{3} = 27$, one over $27$ is $3^{-3}$, so $n = -3$. Using $n = 3$ gives $27$, not the fraction. The answers $9$ and $-9$ come from dividing $27$ by $3$ instead of counting how many $3$'s are multiplied.`,
      },
      {
        question: r`A recipe uses $6$ cups of flour. Ana makes a small batch with $6 \cdot 3^{-1}$ cups. How many cups does she use?`,
        options: [r`$18$ cups`, r`$2$ cups`, r`$3$ cups`, r`$9$ cups`],
        correctAnswer: 1,
        explanation: r`Because $3^{-1} = \frac{1}{3}$, she uses $6 \cdot \frac{1}{3} = 2$ cups. The answer $18$ ignores the negative sign and multiplies $6 \cdot 3$. The answer $3$ subtracts $6 - 3$, and $9$ adds $6 + 3$.`,
      },
    ],
  },
  [r`What does the exponent $\frac{1}{2}$ mean, as in $x^{1/2}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The bottom of the fraction in $8^{1/3}$ is $3$, so it means a cube root. What is its value?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`The cube root asks which number used three times gives $8$, and $2 \cdot 2 \cdot 2 = 8$. The answer $3$ just copies the bottom of the fraction. The answer $4$ takes half of $8$, and $24$ multiplies $8 \cdot 3$.`,
      },
      {
        question: r`A square room has an area of $81$ square feet. Each side is $81^{1/2}$ feet long. How long is that?`,
        options: [r`$40.5$ feet`, r`$9$ feet`, r`$27$ feet`, r`$18$ feet`],
        correctAnswer: 1,
        explanation: r`The exponent $\frac{1}{2}$ means square root, and $9 \cdot 9 = 81$, so each side is $9$ feet. The answer $40.5$ takes half of $81$. The answer $27$ divides $81$ by $3$, and $18$ doubles the correct side.`,
      },
      {
        question: r`A number is raised to the $\frac{1}{2}$ power and the result is $6$. So $n^{1/2} = 6$. What is $n$?`,
        options: [r`$3$`, r`$12$`, r`$18$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`The square root of $n$ is $6$, so $n = 6 \cdot 6 = 36$. The answer $3$ takes half of $6$. The answer $12$ doubles $6$, as if the exponent meant half of $n$, and $18$ multiplies $6 \cdot 3$.`,
      },
      {
        question: r`Which choice says the same thing as $\sqrt{7}$, but uses an exponent?`,
        options: [r`$7^{-2}$`, r`$2^{1/7}$`, r`$7^{1/7}$`, r`$7^{1/2}$`],
        correctAnswer: 3,
        explanation: r`A square root is the same as the exponent $\frac{1}{2}$, so $\sqrt{7} = 7^{1/2}$. The choice $7^{-2}$ means $\frac{1}{49}$. The choice $2^{1/7}$ swaps the two numbers, and $7^{1/7}$ is the seventh root, not the square root.`,
      },
      {
        question: r`Find each root first, then add. What is $16^{1/2} + 9^{1/2}$?`,
        options: [r`$7$`, r`$5$`, r`$12.5$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`The square roots are $4$ and $3$, and $4 + 3 = 7$. The answer $5$ adds $16 + 9$ first and then takes the root. The answer $12.5$ takes half of each number, $8 + 4.5$, and $25$ adds without taking any roots.`,
      },
      {
        question: r`A cube-shaped box has a volume of $1{,}000$ cubic inches. Each side is $1{,}000^{1/3}$ inches long. How long is that?`,
        options: [r`$100$ inches`, r`$333$ inches`, r`$10$ inches`, r`$500$ inches`],
        correctAnswer: 2,
        explanation: r`The exponent $\frac{1}{3}$ means cube root, and $10 \cdot 10 \cdot 10 = 1{,}000$, so each side is $10$ inches. The answer $100$ only divides by $10$ once. The answer $333$ is about one third of $1{,}000$, and $500$ is half of it.`,
      },
    ],
  },
  [r`What does a square root ask you to find?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which number, multiplied by itself, gives $121$? Use it to find $\sqrt{121}$.`,
        options: [r`$12$`, r`$11$`, r`$21$`, r`$61$`],
        correctAnswer: 1,
        explanation: r`Since $11 \cdot 11 = 121$, the square root is $11$. The answer $12$ is close, but $12 \cdot 12 = 144$. The answer $21$ copies the last two digits, and $61$ is about half of $121$.`,
      },
      {
        question: r`The square root of a mystery number is $12$, so $\sqrt{n} = 12$. What is $n$?`,
        options: [r`$24$`, r`$144$`, r`$6$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`Undo the square root by multiplying the answer by itself: $n = 12 \cdot 12 = 144$. The answer $24$ doubles $12$ instead of squaring it. The answer $6$ takes half of $12$, and $14$ adds $2$.`,
      },
      {
        question: r`Add the numbers under the symbol first. What is $\sqrt{9 + 16}$?`,
        options: [r`$7$`, r`$25$`, r`$5$`, r`$12.5$`],
        correctAnswer: 2,
        explanation: r`Under the symbol, $9 + 16 = 25$, and $5 \cdot 5 = 25$, so the answer is $5$. The answer $7$ takes each root first and adds $3 + 4$, which is not allowed. The answer $25$ never takes the root, and $12.5$ takes half of $25$.`,
      },
      {
        question: r`Find each square root, then subtract. What is $\sqrt{100} - \sqrt{36}$?`,
        options: [r`$8$`, r`$64$`, r`$32$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The roots are $10$ and $6$, and $10 - 6 = 4$. The answer $8$ subtracts first and then takes $\sqrt{64}$. The answer $64$ subtracts without taking any roots, and $32$ uses half of each number, $50 - 18$.`,
      },
      {
        question: r`You know that $5 \cdot 5 = 25$ and $6 \cdot 6 = 36$. Which square root is between $5$ and $6$?`,
        options: [r`$\sqrt{20}$`, r`$\sqrt{40}$`, r`$\sqrt{30}$`, r`$\sqrt{11}$`],
        correctAnswer: 2,
        explanation: r`The number under the symbol must be between $25$ and $36$, and $30$ is. The number $20$ is less than $25$, so its root is less than $5$, and $40$ is more than $36$, so its root is more than $6$. The number $11$ adds $5 + 6$, and $\sqrt{11}$ is between $3$ and $4$.`,
      },
      {
        question: r`A square floor is covered by $400$ equal square tiles. How many tiles are along one side?`,
        options: [r`$20$ tiles`, r`$200$ tiles`, r`$100$ tiles`, r`$40$ tiles`],
        correctAnswer: 0,
        explanation: r`The number of tiles on one side, times itself, must give $400$. Since $20 \cdot 20 = 400$, the answer is $\sqrt{400} = 20$. The answer $200$ takes half of $400$, and $100$ divides it by the $4$ sides. The answer $40$ is too big, because $40 \cdot 40 = 1{,}600$.`,
      },
    ],
  },
}
