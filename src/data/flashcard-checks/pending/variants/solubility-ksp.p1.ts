// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `solubility-ksp`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you calculate molar solubility from $K_{\text{sp}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Barium sulfate, the solid in X-ray contrast drinks, has $K_{sp}$ ≈ 1.0 × 10⁻¹⁰. What is its molar solubility in pure water?`,
        options: [r`1.0 × 10⁻⁵ M`, r`1.0 × 10⁻¹⁰ M`, r`5.0 × 10⁻⁶ M`, r`5.0 × 10⁻¹¹ M`],
        correctAnswer: 0,
        explanation: r`BaSO₄ ⇌ Ba²⁺ + SO₄²⁻ is 1 : 1, so $K_{sp}$ = s², and s = √(1.0 × 10⁻¹⁰) = 1.0 × 10⁻⁵ M. "1.0 × 10⁻¹⁰ M" sets s equal to $K_{sp}$, "5.0 × 10⁻⁶ M" uses 4s² as if the anion count were 2, and "5.0 × 10⁻¹¹ M" just halves $K_{sp}$.`,
      },
      {
        question: r`A metal hydroxide M(OH)₃ removed from wastewater has $K_{sp}$ = 2.7 × 10⁻¹⁵. What is its molar solubility in pure water?`,
        options: [r`3.0 × 10⁻⁴ M`, r`3.0 × 10⁻⁸ M`, r`1.0 × 10⁻¹⁶ M`, r`1.0 × 10⁻⁴ M`],
        correctAnswer: 3,
        explanation: r`M(OH)₃ ⇌ M³⁺ + 3OH⁻ gives $K_{sp}$ = s(3s)³ = 27s⁴, so s⁴ = 2.7 × 10⁻¹⁵/27 = 1.0 × 10⁻¹⁶ and s = 1.0 × 10⁻⁴ M. "3.0 × 10⁻⁴ M" is [OH⁻] = 3s, "3.0 × 10⁻⁸ M" writes $K_{sp}$ as s × 3s with no cube, and "1.0 × 10⁻¹⁶ M" stops at s⁴ without taking the fourth root.`,
      },
      {
        question: r`A salt MX (molar mass 200 g/mol) has $K_{sp}$ = 4.0 × 10⁻⁸. How many grams of it dissolve per liter of pure water?`,
        options: [r`2.0 × 10⁻² g/L`, r`4.0 × 10⁻² g/L`, r`2.0 × 10⁻⁴ g/L`, r`1.0 × 10⁻⁶ g/L`],
        correctAnswer: 1,
        explanation: r`For a 1 : 1 salt s = √(4.0 × 10⁻⁸) = 2.0 × 10⁻⁴ mol/L, and (2.0 × 10⁻⁴ mol/L)(200 g/mol) = 4.0 × 10⁻² g/L. "2.0 × 10⁻² g/L" uses 4s² and gets s = 1.0 × 10⁻⁴, "2.0 × 10⁻⁴ g/L" never converts moles to grams, and "1.0 × 10⁻⁶ g/L" divides by the molar mass instead of multiplying.`,
      },
      {
        question: r`Two salts both have the formula MX₂. The $K_{sp}$ of the first is 8 times the $K_{sp}$ of the second. How does the molar solubility of the first compare with that of the second?`,
        options: [r`8 times larger`, r`512 times larger`, r`2 times larger`, r`about 2.8 times larger`],
        correctAnswer: 2,
        explanation: r`For MX₂, $K_{sp}$ = 4s³, so s is proportional to the cube root of $K_{sp}$, and ∛8 = 2. "8 times" assumes s is proportional to $K_{sp}$, "512 times" cubes the ratio instead of taking its cube root, and "about 2.8 times" takes a square root as if the salts were 1 : 1.`,
      },
      {
        question: r`A salt M₂X has $K_{sp}$ = 3.2 × 10⁻¹¹. What is [M⁺] in its saturated solution in pure water?`,
        options: [r`4.0 × 10⁻⁴ M`, r`2.0 × 10⁻⁴ M`, r`1.0 × 10⁻⁴ M`, r`8.0 × 10⁻⁴ M`],
        correctAnswer: 0,
        explanation: r`M₂X ⇌ 2M⁺ + X²⁻ gives $K_{sp}$ = (2s)²s = 4s³, so s³ = 8.0 × 10⁻¹², s = 2.0 × 10⁻⁴ M and [M⁺] = 2s = 4.0 × 10⁻⁴ M. "2.0 × 10⁻⁴ M" is s itself, "1.0 × 10⁻⁴ M" halves s instead of doubling it, and "8.0 × 10⁻⁴ M" multiplies s by 4, confusing the factor in 4s³ with the ion ratio.`,
      },
      {
        question: r`A metal hydroxide M(OH)₂ has $K_{sp}$ = 5.0 × 10⁻¹⁶. What is the pH of its saturated solution in pure water at 25 °C? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [r`pH 5.00`, r`pH 8.70`, r`pH 7.00`, r`pH 9.00`],
        correctAnswer: 3,
        explanation: r`4s³ = 5.0 × 10⁻¹⁶ gives s³ = 1.25 × 10⁻¹⁶ = 125 × 10⁻¹⁸, so s = 5.0 × 10⁻⁶ M and [OH⁻] = 2s = 1.0 × 10⁻⁵ M; pOH = 5.00 and pH = 9.00. "pH 5.00" stops at the pOH, "pH 8.70" uses s instead of 2s for [OH⁻], and "pH 7.00" assumes a barely soluble solid leaves the water neutral.`,
      },
    ],
  },
  [r`What is $K_{\text{sp}}$ and how do you write the expression for $\text{M}_a\text{X}_b(s)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hydroxide M(OH)₂ is shaken with a solution that already contains some M(NO₃)₂. At saturation, [M²⁺] = 0.020 M and [OH⁻] = 0.010 M. What is $K_{sp}$ for M(OH)₂?`,
        options: [r`2.0 × 10⁻⁴`, r`4.0 × 10⁻⁴`, r`2.0 × 10⁻⁶`, r`8.0 × 10⁻⁶`],
        correctAnswer: 2,
        explanation: r`$K_{sp}$ = [M²⁺][OH⁻]² uses the measured concentrations as they are: (0.020)(0.010)² = 2.0 × 10⁻⁶. "2.0 × 10⁻⁴" forgets to square [OH⁻], "4.0 × 10⁻⁴" multiplies by the coefficient 2 instead of squaring, and "8.0 × 10⁻⁶" doubles the measured [OH⁻] before squaring it, which only applies when writing [OH⁻] as 2s.`,
      },
      {
        question: r`A saturated solution of a salt MX₃ contains [M³⁺] = 1.0 × 10⁻³ M and [X⁻] = 3.0 × 10⁻³ M. What is $K_{sp}$ for MX₃?`,
        options: [r`3.0 × 10⁻⁶`, r`2.7 × 10⁻¹¹`, r`9.0 × 10⁻⁶`, r`7.3 × 10⁻¹⁰`],
        correctAnswer: 1,
        explanation: r`MX₃(s) ⇌ M³⁺ + 3X⁻, so $K_{sp}$ = [M³⁺][X⁻]³ = (1.0 × 10⁻³)(3.0 × 10⁻³)³ = (1.0 × 10⁻³)(2.7 × 10⁻⁸) = 2.7 × 10⁻¹¹. "3.0 × 10⁻⁶" leaves off the exponent, "9.0 × 10⁻⁶" multiplies by the coefficient 3 instead of cubing, and "7.3 × 10⁻¹⁰" triples the measured [X⁻] again before cubing it.`,
      },
      {
        question: r`A saturated solution of a salt MX₂, made with extra M²⁺ from another salt, contains 5.0 mM M²⁺ and 2.0 mM X⁻. What is $K_{sp}$ for MX₂?`,
        options: [r`2.0 × 10¹`, r`1.0 × 10⁻⁵`, r`4.0 × 10⁻⁸`, r`2.0 × 10⁻⁸`],
        correctAnswer: 3,
        explanation: r`Convert to mol/L first: [M²⁺] = 5.0 × 10⁻³ M and [X⁻] = 2.0 × 10⁻³ M, so $K_{sp}$ = (5.0 × 10⁻³)(2.0 × 10⁻³)² = 2.0 × 10⁻⁸. "2.0 × 10¹" plugs in the millimolar numbers unconverted, "1.0 × 10⁻⁵" forgets to square [X⁻], and "4.0 × 10⁻⁸" also multiplies by the coefficient 2.`,
      },
      {
        question: r`A salt MX₂ has $K_{sp}$ = 1.0 × 10⁻¹⁰. In a solution saturated with MX₂ that has [X⁻] = 1.0 × 10⁻³ M, what is [M²⁺]?`,
        options: [r`1.0 × 10⁻⁴ M`, r`1.0 × 10⁻⁷ M`, r`1.0 × 10⁻¹⁶ M`, r`2.5 × 10⁻⁵ M`],
        correctAnswer: 0,
        explanation: r`$K_{sp}$ = [M²⁺][X⁻]², so [M²⁺] = (1.0 × 10⁻¹⁰)/(1.0 × 10⁻³)² = (1.0 × 10⁻¹⁰)/(1.0 × 10⁻⁶) = 1.0 × 10⁻⁴ M. "1.0 × 10⁻⁷ M" forgets to square [X⁻], "1.0 × 10⁻¹⁶ M" multiplies instead of dividing, and "2.5 × 10⁻⁵ M" doubles the given [X⁻] before squaring.`,
      },
      {
        question: r`Solid MX₂ is in equilibrium with its solution. NaX is added until [X⁻] at the new equilibrium is three times what it was. How does [M²⁺] compare with its earlier value?`,
        options: [r`1/3 of its earlier value`, r`9 times its earlier value`, r`1/9 of its earlier value`, r`1/6 of its earlier value`],
        correctAnswer: 2,
        explanation: r`$K_{sp}$ = [M²⁺][X⁻]² stays fixed, so [M²⁺] = $K_{sp}$/[X⁻]²; tripling [X⁻] divides [M²⁺] by 3² = 9. "1/3" leaves out the square, "9 times" gets the direction backwards, and "1/6" multiplies by the coefficient 2 instead of squaring.`,
      },
      {
        question: r`A saturated solution of a salt M₂X₃ contains [M³⁺] = 2.0 × 10⁻³ M and [X²⁻] = 3.0 × 10⁻³ M. What is $K_{sp}$ for M₂X₃, to two significant figures?`,
        options: [r`7.2 × 10⁻¹⁴`, r`1.1 × 10⁻¹³`, r`6.0 × 10⁻⁶`, r`3.6 × 10⁻⁵`],
        correctAnswer: 1,
        explanation: r`M₂X₃(s) ⇌ 2M³⁺ + 3X²⁻, so $K_{sp}$ = [M³⁺]²[X²⁻]³ = (4.0 × 10⁻⁶)(2.7 × 10⁻⁸) = 1.08 × 10⁻¹³ ≈ 1.1 × 10⁻¹³. "7.2 × 10⁻¹⁴" swaps the exponents, (2.0 × 10⁻³)³(3.0 × 10⁻³)², "6.0 × 10⁻⁶" leaves out the exponents, and "3.6 × 10⁻⁵" multiplies each concentration by its coefficient.`,
      },
    ],
  },
  [r`What is molar solubility and how does it relate to $K_{\text{sp}}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Silver bromide, used in old photographic film, has a molar solubility of 7.0 × 10⁻⁷ M in pure water. What is its $K_{sp}$?`,
        options: [r`1.4 × 10⁻⁶`, r`4.9 × 10⁻¹³`, r`3.4 × 10⁻¹⁹`, r`2.0 × 10⁻¹²`],
        correctAnswer: 1,
        explanation: r`AgBr is 1 : 1, so [Ag⁺] = [Br⁻] = s and $K_{sp}$ = s² = (7.0 × 10⁻⁷)² = 4.9 × 10⁻¹³. "1.4 × 10⁻⁶" adds the two ion concentrations (2s), "3.4 × 10⁻¹⁹" cubes s, and "2.0 × 10⁻¹²" uses 4s² as if one ion were doubled.`,
      },
      {
        question: r`Three salts have these $K_{sp}$ values: XY, 1.0 × 10⁻¹²; XY₂, 4.0 × 10⁻¹⁵; X₃Y, 2.7 × 10⁻¹⁵. Rank them from greatest to least molar solubility in pure water.`,
        options: [r`X₃Y > XY₂ > XY`, r`XY > XY₂ > X₃Y`, r`XY₂ > X₃Y > XY`, r`XY > X₃Y > XY₂`],
        correctAnswer: 0,
        explanation: r`XY: s² = 1.0 × 10⁻¹², s = 1.0 × 10⁻⁶ M. XY₂: 4s³ = 4.0 × 10⁻¹⁵, s = 1.0 × 10⁻⁵ M. X₃Y: 27s⁴ = 2.7 × 10⁻¹⁵, s = 1.0 × 10⁻⁴ M. So X₃Y is the most soluble and XY the least, the reverse of the $K_{sp}$ order; "XY > XY₂ > X₃Y" ranks by $K_{sp}$ directly, and the other two orders mix up the stoichiometry factors.`,
      },
      {
        question: r`One liter of a saturated solution of a salt MX (molar mass 150 g/mol) in pure water contains 1.5 mg of dissolved MX. What is $K_{sp}$ for MX?`,
        options: [r`1.0 × 10⁻⁵`, r`1.0 × 10⁻⁴`, r`1.0 × 10⁻¹⁰`, r`4.0 × 10⁻¹⁰`],
        correctAnswer: 2,
        explanation: r`1.5 mg = 1.5 × 10⁻³ g, and (1.5 × 10⁻³ g)/(150 g/mol) = 1.0 × 10⁻⁵ mol in 1 L, so s = 1.0 × 10⁻⁵ M and $K_{sp}$ = s² = 1.0 × 10⁻¹⁰. "1.0 × 10⁻⁵" stops at the molar solubility, "1.0 × 10⁻⁴" treats milligrams as grams, and "4.0 × 10⁻¹⁰" uses 4s² for a 1 : 1 salt.`,
      },
      {
        question: r`Raising the temperature doubles the molar solubility of a salt MX₂. By what factor does its $K_{sp}$ change?`,
        options: [r`2 times larger`, r`4 times larger`, r`16 times larger`, r`8 times larger`],
        correctAnswer: 3,
        explanation: r`For MX₂, $K_{sp}$ = 4s³, so doubling s multiplies $K_{sp}$ by 2³ = 8. "2 times" assumes $K_{sp}$ is proportional to s, "4 times" uses s² as for a 1 : 1 salt, and "16 times" raises 2 to the fourth power, as for a salt like M₃X whose $K_{sp}$ is 27s⁴.`,
      },
      {
        question: r`Excess M₃X is stirred into pure water, and analysis finds that 2.0 × 10⁻⁴ mol of it dissolved per liter. Calculate $K_{sp}$ for M₃X.`,
        options: [r`1.6 × 10⁻¹⁵`, r`4.3 × 10⁻¹⁴`, r`4.8 × 10⁻¹⁵`, r`1.2 × 10⁻⁷`],
        correctAnswer: 1,
        explanation: r`M₃X ⇌ 3M⁺ + X³⁻ gives [M⁺] = 3s and [X³⁻] = s, so $K_{sp}$ = (3s)³s = 27s⁴ = 27 × 1.6 × 10⁻¹⁵ = 4.32 × 10⁻¹⁴ ≈ 4.3 × 10⁻¹⁴. "1.6 × 10⁻¹⁵" is s⁴ without the 27, "4.8 × 10⁻¹⁵" uses 3s⁴ (tripling instead of cubing the 3), and "1.2 × 10⁻⁷" writes the product as 3s × s.`,
      },
      {
        question: r`Analysis of a saturated MX₂ solution prepared in pure water finds [X⁻] = 2.0 × 10⁻³ M. What are the molar solubility s and the $K_{sp}$ of MX₂?`,
        options: [
          r`s = 1.0 × 10⁻³ M; $K_{sp}$ = 4.0 × 10⁻⁹`,
          r`s = 2.0 × 10⁻³ M; $K_{sp}$ = 3.2 × 10⁻⁸`,
          r`s = 1.0 × 10⁻³ M; $K_{sp}$ = 1.0 × 10⁻⁹`,
          r`s = 2.0 × 10⁻³ M; $K_{sp}$ = 8.0 × 10⁻⁹`,
        ],
        correctAnswer: 0,
        explanation: r`Each dissolved MX₂ gives two X⁻, so s = [X⁻]/2 = 1.0 × 10⁻³ M, and $K_{sp}$ = 4s³ = 4.0 × 10⁻⁹. The options with s = 2.0 × 10⁻³ M take [X⁻] itself as the molar solubility (one then uses 4s³, the other s³), and "1.0 × 10⁻⁹" gets s right but drops the factor 4.`,
      },
    ],
  },
  [r`What is $Q_{\text{sp}}$ and how do you use it to predict precipitation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`100.0 mL of 2.0 × 10⁻⁴ M R(NO₃)₂ is mixed with 100.0 mL of 2.0 × 10⁻⁴ M Na₂Y. The salt RY has $K_{sp}$ = 2.0 × 10⁻⁸. Does RY precipitate?`,
        options: [
          r`Yes: Q = 4.0 × 10⁻⁸, above $K_{sp}$`,
          r`Yes: Q = 2.0 × 10⁻⁴, above $K_{sp}$`,
          r`Yes: Q = 1.0 × 10⁻⁸, below $K_{sp}$`,
          r`No: Q = 1.0 × 10⁻⁸, below $K_{sp}$`,
        ],
        correctAnswer: 3,
        explanation: r`Mixing equal volumes halves each concentration, so [R²⁺] = [Y²⁻] = 1.0 × 10⁻⁴ M and Q = 1.0 × 10⁻⁸, below 2.0 × 10⁻⁸: no precipitate. "Q = 4.0 × 10⁻⁸" forgets the dilution on mixing, "Q = 2.0 × 10⁻⁴" adds the concentrations instead of multiplying, and "Yes" with Q below $K_{sp}$ reverses the rule.`,
      },
      {
        question: r`A solution contains 1.0 × 10⁻³ M Ba²⁺. Taking $K_{sp}$ of BaSO₄ as 1.0 × 10⁻¹⁰, what [SO₄²⁻] must be exceeded for BaSO₄ to start precipitating?`,
        options: [r`1.0 × 10⁻¹³ M`, r`1.0 × 10⁷ M`, r`1.0 × 10⁻⁷ M`, r`1.0 × 10⁻⁵ M`],
        correctAnswer: 2,
        explanation: r`Precipitation begins once Q = [Ba²⁺][SO₄²⁻] reaches $K_{sp}$, so [SO₄²⁻] = (1.0 × 10⁻¹⁰)/(1.0 × 10⁻³) = 1.0 × 10⁻⁷ M. "1.0 × 10⁻¹³ M" multiplies instead of dividing, "1.0 × 10⁷ M" divides upside down, and "1.0 × 10⁻⁵ M" is the solubility in pure water, which ignores the Ba²⁺ already present.`,
      },
      {
        question: r`Fluoridated water contains [Ca²⁺] = 2.0 × 10⁻⁴ M and [F⁻] = 1.0 × 10⁻⁴ M. $K_{sp}$ of CaF₂ is 3.9 × 10⁻¹¹. Does CaF₂ precipitate?`,
        options: [
          r`No: Q = 2.0 × 10⁻¹², below $K_{sp}$`,
          r`Yes: Q = 2.0 × 10⁻⁸, above $K_{sp}$`,
          r`Yes: Q = 3.0 × 10⁻⁴, above $K_{sp}$`,
          r`No: Q = 4.0 × 10⁻¹², below $K_{sp}$`,
        ],
        correctAnswer: 0,
        explanation: r`Q = [Ca²⁺][F⁻]² = (2.0 × 10⁻⁴)(1.0 × 10⁻⁴)² = 2.0 × 10⁻¹², below 3.9 × 10⁻¹¹, so no solid forms. "Q = 2.0 × 10⁻⁸" forgets to square [F⁻], "Q = 3.0 × 10⁻⁴" adds the concentrations, and "Q = 4.0 × 10⁻¹²" multiplies by the coefficient 2 even though the given [F⁻] already counts every fluoride ion.`,
      },
      {
        question: r`A solution exactly saturated with AgCl (Q = $K_{sp}$) has no solid present. It is diluted with water to twice its volume. What is Q now?`,
        options: [r`Q = $K_{sp}$; still saturated`, r`Q = ¼ $K_{sp}$; unsaturated`, r`Q = ½ $K_{sp}$; unsaturated`, r`Q = 4 $K_{sp}$; solid forms`],
        correctAnswer: 1,
        explanation: r`Doubling the volume halves both [Ag⁺] and [Cl⁻], so Q = (½)(½)$K_{sp}$ = ¼ $K_{sp}$, and with Q below $K_{sp}$ the solution is unsaturated. "½ $K_{sp}$" halves only one ion, "still saturated" forgets that dilution lowers Q, and "4 $K_{sp}$" multiplies instead of dividing.`,
      },
      {
        question: r`Hard water from a well contains 2.0 mM Ca²⁺ and 0.50 mM SO₄²⁻. $K_{sp}$ of CaSO₄ is 4.9 × 10⁻⁵. Does CaSO₄ precipitate?`,
        options: [
          r`Yes: Q = 1.0, far above $K_{sp}$`,
          r`Yes: Q = 2.5 × 10⁻³, above $K_{sp}$`,
          r`No: Q = 1.0 × 10⁻¹², below $K_{sp}$`,
          r`No: Q = 1.0 × 10⁻⁶, below $K_{sp}$`,
        ],
        correctAnswer: 3,
        explanation: r`Convert first: [Ca²⁺] = 2.0 × 10⁻³ M and [SO₄²⁻] = 5.0 × 10⁻⁴ M, so Q = 1.0 × 10⁻⁶, below 4.9 × 10⁻⁵: no solid forms. "Q = 1.0" multiplies the millimolar numbers unconverted, "Q = 2.5 × 10⁻³" adds the concentrations, and "Q = 1.0 × 10⁻¹²" reads millimolar as micromolar.`,
      },
      {
        question: r`A solution with [M²⁺] = 1.0 × 10⁻² M is adjusted to pH 9.00 at 25 °C. $K_{sp}$ of M(OH)₂ is 1.0 × 10⁻¹³. Does M(OH)₂ precipitate? ($K_w$ = 1.0 × 10⁻¹⁴)`,
        options: [
          r`No: Q = 1.0 × 10⁻²⁰, below $K_{sp}$`,
          r`Yes: Q = 1.0 × 10⁻⁷, above $K_{sp}$`,
          r`Yes: Q = 1.0 × 10⁻¹², above $K_{sp}$`,
          r`No: Q = 1.0 × 10⁻¹², below $K_{sp}$`,
        ],
        correctAnswer: 2,
        explanation: r`At pH 9.00, pOH = 5.00 and [OH⁻] = 1.0 × 10⁻⁵ M, so Q = (1.0 × 10⁻²)(1.0 × 10⁻⁵)² = 1.0 × 10⁻¹², ten times $K_{sp}$: a precipitate forms. "Q = 1.0 × 10⁻²⁰" uses [H⁺] = 1.0 × 10⁻⁹ M in place of [OH⁻], "Q = 1.0 × 10⁻⁷" forgets to square [OH⁻], and "No" with Q = 1.0 × 10⁻¹² misjudges which number is larger.`,
      },
    ],
  },
}
