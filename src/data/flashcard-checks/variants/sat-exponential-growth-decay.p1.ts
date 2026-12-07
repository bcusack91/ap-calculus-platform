import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-exponential-growth-decay`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["What are the growth factor and the decay factor for a percent change each period?"]: {
    kind: "calc",
    more: [
      {
        question: "A town of $500$ people grows by $20\\%$ each year. What is the population after $2$ years?",
        options: ["$700$", "$600$", "$320$", "$720$"],
        correctAnswer: 3,
        explanation: "The growth factor is $1.20$, applied twice: $500(1.2)^{2} = 500(1.44) = 720$. $700$ adds $20\\%$ of the original twice, $600$ is the population after one year, and $320$ uses the decay factor $0.80$.",
      },
      {
        question: "A lake holds $1{,}200$ fish, and the number falls by $8\\%$ each month. Which expression gives the number of fish after $t$ months?",
        options: ["$1{,}200(0.08)^{t}$", "$1{,}200(0.92)^{t}$", "$1{,}200(1.08)^{t}$", "$1{,}200(0.80)^{t}$"],
        correctAnswer: 1,
        explanation: "A decay of $8\\%$ leaves $92\\%$ each month, so the factor is $1 - 0.08 = 0.92$. A base of $0.08$ keeps only $8\\%$ each month, $1.08$ is growth of $8\\%$, and $0.80$ is a loss of $20\\%$.",
      },
      {
        question: "The value of an account, in dollars, after $t$ years is $V = 3{,}000(1.035)^{t}$. By what percent does the value grow each year?",
        options: ["$35\\%$", "$0.035\\%$", "$103.5\\%$", "$3.5\\%$"],
        correctAnswer: 3,
        explanation: "The base is $1 + r = 1.035$, so $r = 0.035$, which is $3.5\\%$. $35\\%$ misplaces the decimal, $0.035\\%$ forgets to convert the decimal to a percent, and $103.5\\%$ reads the whole factor as the rate.",
      },
      {
        question: "The number of bees in a hive after $t$ weeks is modeled by $P = 900(0.6)^{t}$. By what percent does the number of bees decrease each week?",
        options: ["$60\\%$", "$6\\%$", "$0.4\\%$", "$40\\%$"],
        correctAnswer: 3,
        explanation: "The base is $1 - r = 0.6$, so $r = 0.4$: a $40\\%$ decrease each week. $60\\%$ is the part that remains, not the part lost; $6\\%$ misreads the decimal; and $0.4\\%$ forgets to convert the decimal to a percent.",
      },
      {
        question: "A machine is bought for $2{,}000$ dollars and loses $10\\%$ of its value each year. What is its value, in dollars, after $2$ years?",
        options: ["$1{,}600$", "$1{,}620$", "$1{,}800$", "$2{,}420$"],
        correctAnswer: 1,
        explanation: "The decay factor is $0.90$, applied twice: $2{,}000(0.9)^{2} = 2{,}000(0.81) = 1{,}620$. $1{,}600$ subtracts $10\\%$ of the original twice, $1{,}800$ is the value after one year, and $2{,}420$ uses the growth factor $1.10$.",
      },
      {
        question: "A dish starts with $80$ bacteria, and the count grows by $50\\%$ each hour. How many bacteria are in the dish after $3$ hours?",
        options: ["$200$", "$10$", "$270$", "$180$"],
        correctAnswer: 2,
        explanation: "The growth factor is $1.5$: $80 \\to 120 \\to 180 \\to 270$, or $80(1.5)^{3} = 270$. $200$ adds $40$ three times, $10$ uses a factor of $0.5$, and $180$ is the count after only two hours.",
      },
    ],
  },
  ["A quantity doubles every $k$ hours, or has a half-life of $k$ years. How do you find the amount after time $t$?"]: {
    kind: "calc",
    more: [
      {
        question: "A population of $120$ rabbits doubles every $5$ years. If the pattern continues, how many rabbits are there after $15$ years?",
        options: ["$960$", "$360$", "$720$", "$480$"],
        correctAnswer: 0,
        explanation: "Count the periods: $15 \\div 5 = 3$ doublings, so the population is $120 \\cdot 2^{3} = 120 \\cdot 8 = 960$. $360$ multiplies by $3$ instead of doubling three times, $720$ multiplies by $2 \\cdot 3$, and $480$ uses only two doublings.",
      },
      {
        question: "A radioactive sample has a half-life of $8$ days. A lab starts with $640$ grams. How many grams remain after $32$ days?",
        options: ["$160$", "$80$", "$40$", "$20$"],
        correctAnswer: 2,
        explanation: "There are $32 \\div 8 = 4$ half-lives, so $640\\left(\\frac{1}{2}\\right)^{4} = 640 \\div 16 = 40$ grams remain. $160$ divides by $4$ instead of halving four times, $80$ uses three half-lives, and $20$ uses five.",
      },
      {
        question: "A culture of $300$ yeast cells doubles every $20$ minutes. After how many minutes does the culture first contain $9{,}600$ cells?",
        options: ["$100$", "$640$", "$80$", "$120$"],
        correctAnswer: 0,
        explanation: "The culture must grow by a factor of $9{,}600 \\div 300 = 32 = 2^{5}$, which takes $5$ doublings, or $5 \\cdot 20 = 100$ minutes. $640$ treats $32$ as the number of doublings, $80$ uses $4$ doublings and $120$ uses $6$.",
      },
      {
        question: "A medicine has a half-life of $5$ hours in the body. Fifteen hours after a dose, $25$ milligrams remain. How many milligrams were in the dose?",
        options: ["$75$", "$200$", "$150$", "$100$"],
        correctAnswer: 1,
        explanation: "Fifteen hours is $15 \\div 5 = 3$ half-lives, so the dose was halved three times: $A_0 \\div 8 = 25$ gives $A_0 = 200$. $75$ multiplies by $3$, $150$ multiplies by $2 \\cdot 3$, and $100$ undoes only two half-lives.",
      },
      {
        question: "A substance has a half-life of $4$ years. What fraction of an original sample of the substance remains after $20$ years?",
        options: ["$\\frac{1}{5}$", "$\\frac{1}{10}$", "$\\frac{1}{16}$", "$\\frac{1}{32}$"],
        correctAnswer: 3,
        explanation: "There are $20 \\div 4 = 5$ half-lives, so the fraction left is $\\left(\\frac{1}{2}\\right)^{5} = \\frac{1}{32}$. $\\frac{1}{5}$ divides by the number of periods, $\\frac{1}{10}$ divides by $2 \\cdot 5$, and $\\frac{1}{16}$ counts only four half-lives.",
      },
      {
        question: "The number of users of an app doubles every $k$ months. It grows from $2{,}000$ users to $16{,}000$ users in $27$ months. What is the value of $k$?",
        options: ["$3$", "$9$", "$8$", "$81$"],
        correctAnswer: 1,
        explanation: "The growth factor is $16{,}000 \\div 2{,}000 = 8 = 2^{3}$, so $27$ months holds $3$ doubling periods and $k = 27 \\div 3 = 9$. $3$ is the number of doublings, $8$ is the growth factor, and $81$ multiplies $27$ by $3$ instead of dividing.",
      },
    ],
  },
}
