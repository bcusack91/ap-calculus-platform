// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `weak-acids-bases-ka-kb`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are polyprotic acids and how do $K_a$ values compare?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sulfurous acid, H₂SO₃, has $K_{a1}$ = 1.4 × 10⁻² but $K_{a2}$ = 6.3 × 10⁻⁸. Why is the second ionization so much weaker than the first?`,
        options: [
          r`HSO₃⁻ has no ionizable hydrogen left to give up`,
          r`The second H⁺ is held more weakly than the first one`,
          r`Pulling H⁺ away from the negative HSO₃⁻ ion is harder`,
          r`Water cannot accept a proton from a negative ion`,
        ],
        correctAnswer: 2,
        explanation: r`After the first proton leaves, the second must be removed from a negatively charged ion, and that negative charge holds H⁺ back, so the second step is far less favorable. HSO₃⁻ still has an ionizable hydrogen (that is why $K_{a2}$ exists), a more weakly held second proton would make $K_{a2}$ larger rather than smaller, and water does accept protons from HSO₃⁻, only to a smaller extent.`,
      },
      {
        question: r`An unknown triprotic acid H₃A is studied in the lab. Which set of values could be its $K_{a1}$, $K_{a2}$ and $K_{a3}$, in that order?`,
        options: [
          r`7.5 × 10⁻³, 6.2 × 10⁻⁸, 4.8 × 10⁻¹³`,
          r`4.8 × 10⁻¹³, 6.2 × 10⁻⁸, 7.5 × 10⁻³`,
          r`6.2 × 10⁻⁸, 6.2 × 10⁻⁸, 6.2 × 10⁻⁸`,
          r`7.5 × 10⁻³, 4.8 × 10⁻¹³, 6.2 × 10⁻⁸`,
        ],
        correctAnswer: 0,
        explanation: r`Each successive proton comes off a more negative ion, so $K_{a1}$ ≫ $K_{a2}$ ≫ $K_{a3}$, and only the steadily decreasing set fits. The reversed set makes each step easier than the last, the three equal values ignore the growing charge, and the set whose third value exceeds its second breaks the decreasing pattern.`,
      },
    ],
  },
  [r`What is $K_a$ and what does its magnitude tell you?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A weak acid HA used as a food preservative is dissolved in water. At equilibrium, [HA] = 0.20 M and [H⁺] = [A⁻] = 2.0 × 10⁻³ M. What is $K_a$?`,
        options: [r`1.0 × 10⁻²`, r`2.0 × 10⁻⁵`, r`4.0 × 10⁻⁶`, r`5.0 × 10⁴`],
        correctAnswer: 1,
        explanation: r`$K_a$ = [H⁺][A⁻]/[HA] = (2.0 × 10⁻³)²/0.20 = (4.0 × 10⁻⁶)/0.20 = 2.0 × 10⁻⁵. "1.0 × 10⁻²" divides just one ion concentration by [HA], "4.0 × 10⁻⁶" forgets to divide by [HA], and "5.0 × 10⁴" puts [HA] on top, inverting the expression.`,
      },
      {
        question: r`A textile worker prepares a dye bath that is 0.010 M in a weak organic acid ($K_a$ = 1.0 × 10⁻⁶). What pH should the bath read?`,
        options: [r`2.00`, r`8.00`, r`6.00`, r`4.00`],
        correctAnswer: 3,
        explanation: r`x² ≈ $K_a$ × C = (1.0 × 10⁻⁶)(0.010) = 1.0 × 10⁻⁸, so [H⁺] = 1.0 × 10⁻⁴ M and pH = 4.00. "2.00" treats the weak acid as fully ionized, "8.00" forgets the square root and uses [H⁺] = 1.0 × 10⁻⁸ M, and "6.00" is the $pK_a$, not the pH.`,
      },
      {
        question: r`What initial concentration of a weak acid with $K_a$ = 4.0 × 10⁻⁶ gives a solution of pH 3.00? (Assume the acid is only slightly ionized.)`,
        options: [r`2.5 × 10⁻¹ M`, r`2.5 × 10² M`, r`4.0 × 10⁻³ M`, r`1.0 × 10⁻³ M`],
        correctAnswer: 0,
        explanation: r`pH 3.00 means [H⁺] = [A⁻] = 1.0 × 10⁻³ M, and $K_a$ ≈ x²/C gives C = (1.0 × 10⁻³)²/(4.0 × 10⁻⁶) = 0.25 M. "2.5 × 10² M" divides x by $K_a$ without squaring, "4.0 × 10⁻³ M" divides $K_a$ by x, and "1.0 × 10⁻³ M" assumes the acid ionizes completely.`,
      },
      {
        question: r`In a 0.10 M solution of the weak acid HA, a conductivity measurement shows that just 1.0% of the HA molecules have ionized. Calculate $K_a$.`,
        options: [r`1.0 × 10⁻³`, r`1.0 × 10⁻²`, r`1.0 × 10⁻⁵`, r`1.0 × 10⁻⁴`],
        correctAnswer: 2,
        explanation: r`1.0% of 0.10 M is 1.0 × 10⁻³ M, so [H⁺] = [A⁻] = 1.0 × 10⁻³ M and $K_a$ ≈ (1.0 × 10⁻³)²/0.10 = 1.0 × 10⁻⁵. "1.0 × 10⁻³" reports [H⁺] as $K_a$, "1.0 × 10⁻²" reports the fraction ionized, and "1.0 × 10⁻⁴" squares the fraction ionized and leaves out the concentration.`,
      },
      {
        question: r`Two cleaning products each contain a weak acid at 0.10 M. Product P's acid has $K_a$ = 1.0 × 10⁻⁴ and product Q's acid has $K_a$ = 1.0 × 10⁻⁸. By what factor is [H⁺] in product P larger than in product Q?`,
        options: [r`10,000 times`, r`100 times`, r`2 times`, r`4 times`],
        correctAnswer: 1,
        explanation: r`For a weak acid [H⁺] ≈ √($K_a$ × concentration); at equal concentrations, [H⁺] scales with √$K_a$, and √(10⁻⁴/10⁻⁸) = √(10⁴) = 100. "10,000 times" compares the $K_a$ values without the square root, "2 times" divides the exponents, and "4 times" subtracts them.`,
      },
      {
        question: r`A lab technician measures [H⁺] = 2.0 × 10⁻⁴ M in a 20 mM solution of an unknown weak acid HA once equilibrium is reached. Calculate $K_a$ for the unknown acid.`,
        options: [r`2.0 × 10⁻⁹`, r`1.0 × 10⁻²`, r`4.0 × 10⁻⁸`, r`2.0 × 10⁻⁶`],
        correctAnswer: 3,
        explanation: r`Convert first: 20 mM = 0.020 M. Then $K_a$ ≈ (2.0 × 10⁻⁴)²/0.020 = (4.0 × 10⁻⁸)/0.020 = 2.0 × 10⁻⁶. "2.0 × 10⁻⁹" divides by 20 without converting millimolar, "1.0 × 10⁻²" forgets to square [H⁺], and "4.0 × 10⁻⁸" never divides by [HA].`,
      },
    ],
  },
  [r`What is $K_b$ and how do you calculate pH of a weak base?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fertilizer solution is 0.040 M in a weak base with $K_b$ = 2.5 × 10⁻⁵. What is [OH⁻] at equilibrium?`,
        options: [r`1.0 × 10⁻⁶ M`, r`4.0 × 10⁻² M`, r`1.0 × 10⁻³ M`, r`1.0 × 10⁻¹¹ M`],
        correctAnswer: 2,
        explanation: r`x² ≈ $K_b$ × C = (2.5 × 10⁻⁵)(0.040) = 1.0 × 10⁻⁶, so [OH⁻] = x = 1.0 × 10⁻³ M. "1.0 × 10⁻⁶ M" forgets the square root, "4.0 × 10⁻² M" treats the weak base as fully reacted, and "1.0 × 10⁻¹¹ M" is [H⁺], not [OH⁻].`,
      },
      {
        question: r`A 0.25 M solution of a weak base has $K_b$ = 4.0 × 10⁻⁶. What is its pH at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`11.00`, r`3.00`, r`8.00`, r`6.00`],
        correctAnswer: 0,
        explanation: r`x² ≈ (4.0 × 10⁻⁶)(0.25) = 1.0 × 10⁻⁶, so [OH⁻] = 1.0 × 10⁻³ M, pOH = 3.00 and pH = 14.00 − 3.00 = 11.00. "3.00" reports the pOH as the pH, "8.00" skips the square root ([OH⁻] = 1.0 × 10⁻⁶ M, then pH = 14 − 6), and "6.00" skips the square root and also stops at the pOH.`,
      },
      {
        question: r`A 0.10 M solution of a weak base has pH 10.00 at 25 °C. What is $K_b$ for the base? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`1.0 × 10⁻¹⁹`, r`1.0 × 10⁻³`, r`1.0 × 10⁻⁸`, r`1.0 × 10⁻⁷`],
        correctAnswer: 3,
        explanation: r`pOH = 14.00 − 10.00 = 4.00, so [OH⁻] = [BH⁺] = 1.0 × 10⁻⁴ M and $K_b$ ≈ (1.0 × 10⁻⁴)²/0.10 = 1.0 × 10⁻⁷. "1.0 × 10⁻¹⁹" uses [H⁺] = 1.0 × 10⁻¹⁰ M in place of [OH⁻], "1.0 × 10⁻³" forgets to square, and "1.0 × 10⁻⁸" forgets to divide by [B].`,
      },
      {
        question: r`What concentration of a weak base with $K_b$ = 1.0 × 10⁻⁵ gives a solution of pH 11.00 at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`1.0 × 10⁻³ M`, r`1.0 × 10⁻¹ M`, r`1.0 × 10² M`, r`1.0 × 10⁻¹⁷ M`],
        correctAnswer: 1,
        explanation: r`pOH = 3.00, so [OH⁻] = 1.0 × 10⁻³ M, and C ≈ [OH⁻]²/$K_b$ = (1.0 × 10⁻⁶)/(1.0 × 10⁻⁵) = 0.10 M. "1.0 × 10⁻³ M" assumes the base reacts completely, "1.0 × 10² M" divides [OH⁻] by $K_b$ without squaring, and "1.0 × 10⁻¹⁷ M" uses [H⁺] = 1.0 × 10⁻¹¹ M instead of [OH⁻].`,
      },
      {
        question: r`A 1.0 M solution of a weak base ($K_b$ = 1.0 × 10⁻⁶) is diluted with water to 0.010 M. How does [OH⁻] change?`,
        options: [r`It falls to 1/100 of its value`, r`It rises to 10 times its value`, r`It falls to 1/10 of its value`, r`It stays at the same value`],
        correctAnswer: 2,
        explanation: r`[OH⁻] ≈ √($K_b$ × concentration): at 1.0 M it is √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ M, and at 0.010 M it is √(1.0 × 10⁻⁸) = 1.0 × 10⁻⁴ M, one tenth as much. "1/100" assumes [OH⁻] is proportional to C, as for a strong base, "rises" gets the direction wrong, and "stays the same" assumes $K_b$ alone fixes [OH⁻].`,
      },
      {
        question: r`A 10 mM solution of a weak base has $K_b$ = 1.0 × 10⁻⁸. What is its pH at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`9.00`, r`5.00`, r`12.00`, r`4.00`],
        correctAnswer: 0,
        explanation: r`10 mM = 0.010 M, so x² ≈ (1.0 × 10⁻⁸)(0.010) = 1.0 × 10⁻¹⁰ and [OH⁻] = 1.0 × 10⁻⁵ M; pOH = 5.00 and pH = 9.00. "5.00" stops at the pOH, "12.00" treats the base as strong with [OH⁻] = 0.010 M, and "4.00" skips the square root, taking [OH⁻] = 1.0 × 10⁻¹⁰ M.`,
      },
    ],
  },
  [r`What is the relationship between $K_a$ and $K_b$ for conjugate pairs?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A nitrogen base B found in a dye has $K_b$ = 4.0 × 10⁻¹⁰. Protonating it gives the cation BH⁺. Calculate $K_a$ for BH⁺. ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`4.0 × 10⁻²⁴`, r`4.0 × 10⁴`, r`2.5 × 10⁹`, r`2.5 × 10⁻⁵`],
        correctAnswer: 3,
        explanation: r`$K_a$ = $K_w$/$K_b$ = (1.0 × 10⁻¹⁴)/(4.0 × 10⁻¹⁰) = 2.5 × 10⁻⁵. "4.0 × 10⁻²⁴" multiplies $K_b$ by $K_w$, "4.0 × 10⁴" divides $K_b$ by $K_w$ (upside down), and "2.5 × 10⁹" takes 1/$K_b$ and leaves out $K_w$.`,
      },
      {
        question: r`Acid HA has $K_a$ = 1.0 × 10⁻³ and acid HB has $K_a$ = 1.0 × 10⁻⁹. Which conjugate base is the stronger base, and what is its $K_b$? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`A⁻, with $K_b$ = 1.0 × 10⁻¹¹`, r`B⁻, with $K_b$ = 1.0 × 10⁻⁵`, r`B⁻, with $K_b$ = 1.0 × 10⁻⁹`, r`A⁻, with $K_b$ = 1.0 × 10⁻³`],
        correctAnswer: 1,
        explanation: r`$K_b$ = $K_w$/$K_a$: for A⁻, 10⁻¹⁴/10⁻³ = 1.0 × 10⁻¹¹; for B⁻, 10⁻¹⁴/10⁻⁹ = 1.0 × 10⁻⁵. The weaker acid HB has the stronger conjugate base B⁻. Choosing A⁻ assumes a strong acid has a strong conjugate base, and "1.0 × 10⁻⁹" and "1.0 × 10⁻³" copy $K_a$ as if it were $K_b$.`,
      },
      {
        question: r`The ammonium ion, NH₄⁺, has $pK_a$ = 9.25 at 25 °C. What is $pK_b$ of its conjugate base, NH₃?`,
        options: [r`4.75`, r`9.25`, r`23.25`, r`2.25`],
        correctAnswer: 0,
        explanation: r`Taking −log of $K_a$ × $K_b$ = $K_w$ gives $pK_a$ + $pK_b$ = 14.00 at 25 °C, so $pK_b$ = 14.00 − 9.25 = 4.75. "9.25" assumes the pair shares one value, "23.25" adds instead of subtracting, and "2.25" subtracts 7 instead of using 14.00.`,
      },
      {
        question: r`Acid HA has $K_a$ = 2.5 × 10⁻⁷. What is the pH of a 0.25 M solution of its sodium salt, NaA, at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`4.00`, r`7.00`, r`10.00`, r`6.00`],
        correctAnswer: 2,
        explanation: r`A⁻ is a weak base with $K_b$ = $K_w$/$K_a$ = (1.0 × 10⁻¹⁴)/(2.5 × 10⁻⁷) = 4.0 × 10⁻⁸. Then [OH⁻]² ≈ (4.0 × 10⁻⁸)(0.25) = 1.0 × 10⁻⁸, so [OH⁻] = 1.0 × 10⁻⁴ M, pOH = 4.00 and pH = 10.00. "4.00" stops at the pOH, "7.00" assumes every sodium salt is neutral, and "6.00" skips the square root.`,
      },
      {
        question: r`Acid HX has a $K_a$ that is 1000 times larger than the $K_a$ of acid HZ. How does $K_b$ of X⁻ compare with $K_b$ of Z⁻?`,
        options: [r`1000 times larger`, r`the same as for Z⁻`, r`about 32 times smaller`, r`1000 times smaller`],
        correctAnswer: 3,
        explanation: r`$K_b$ = $K_w$/$K_a$, so $K_b$ is inversely proportional to $K_a$: a $K_a$ 1000 times larger gives a $K_b$ 1000 times smaller. "1000 times larger" misses the inverse relationship, "the same" ignores it entirely, and "about 32 times smaller" wrongly takes a square root.`,
      },
      {
        question: r`In a hot-water heating loop at 60 °C, $K_w$ = 1.0 × 10⁻¹³. A dissolved acid HA has $K_a$ = 2.0 × 10⁻⁵ at that temperature. Calculate $K_b$ for A⁻ in the loop.`,
        options: [r`5.0 × 10⁻¹⁰`, r`5.0 × 10⁻⁹`, r`2.0 × 10⁻¹⁸`, r`2.0 × 10⁸`],
        correctAnswer: 1,
        explanation: r`$K_a$ × $K_b$ = $K_w$ holds at any temperature, using that temperature's $K_w$: $K_b$ = (1.0 × 10⁻¹³)/(2.0 × 10⁻⁵) = 5.0 × 10⁻⁹. "5.0 × 10⁻¹⁰" uses the 25 °C value of $K_w$, "2.0 × 10⁻¹⁸" multiplies instead of dividing, and "2.0 × 10⁸" divides $K_a$ by $K_w$.`,
      },
    ],
  },
}
