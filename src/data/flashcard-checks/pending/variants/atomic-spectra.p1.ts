// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/variants/ and run scripts/flashcard-checks/register.ts.
import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `atomic-spectra`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Balmer series: $n_f$ and EM region`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a hydrogen atom an electron drops from n = 5 to n = 2. Which describes the light that is emitted?`,
        options: [r`Visible, in the Balmer series`, r`Ultraviolet, in the Lyman series`, r`Infrared, in the Paschen series`, r`Visible, in the Lyman series`],
        correctAnswer: 0,
        explanation: r`Any drop that ends on n = 2 is a Balmer line, and the n = 5 to n = 2 line (434 nm) is visible violet light. Lyman lines end on n = 1 and are ultraviolet, Paschen lines end on n = 3 and are infrared, and "Visible, in the Lyman series" pairs the right region with the wrong series.`,
      },
      {
        question: r`The four visible hydrogen lines are at 656, 486, 434 and 410 nm. Which line comes from the electron that starts at the highest energy level?`,
        options: [r`656 nm`, r`486 nm`, r`434 nm`, r`410 nm`],
        correctAnswer: 3,
        explanation: r`All four lines end on n = 2, so the higher the starting level, the bigger the energy drop and the shorter the wavelength: 410 nm comes from n = 6. The 656 nm line is the smallest drop (n = 3), 486 nm starts at n = 4, and 434 nm starts at n = 5.`,
      },
    ],
  },
  [r`Continuous vs. line spectrum: source?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these sources would give a continuous spectrum when its light is passed through a prism?`,
        options: [r`Low-pressure sodium vapor in a street lamp`, r`Molten iron glowing in a steel furnace`, r`Hydrogen gas in an electric discharge tube`, r`Helium gas excited at low pressure`],
        correctAnswer: 1,
        explanation: r`Molten iron is a hot, dense liquid, and hot dense sources emit a continuous spectrum. Low-pressure sodium vapor, hydrogen in a discharge tube and low-pressure helium are all isolated atoms in a thin gas, so each gives a line spectrum with only certain wavelengths.`,
      },
      {
        question: r`A low-density sample of hydrogen gas gives a line spectrum. The gas is then compressed to a very high density and heated until it glows. How does its spectrum change?`,
        options: [r`The same lines appear, only brighter`, r`The lines all shift to longer wavelengths`, r`The lines broaden and merge into a continuum`, r`New lines appear but no continuous glow`],
        correctAnswer: 2,
        explanation: r`Line spectra come from isolated atoms; in a dense, hot gas the atoms interact strongly, so the lines broaden and blend into a continuous spectrum. Keeping the same sharp lines ignores the change in density, a shift to longer wavelengths is not what density does, and new sharp lines with no continuum still treats the atoms as isolated.`,
      },
    ],
  },
  [r`Lyman series: $n_f$ and EM region`]: {
    kind: 'concept',
    more: [
      {
        question: r`Why does every Lyman line in hydrogen have a shorter wavelength than every Balmer line?`,
        options: [r`Lyman electrons start from higher energy levels`, r`Lyman lines are absorbed while Balmer lines are emitted`, r`Drops to n = 1 release more energy than drops to n = 2`, r`Lyman photons travel faster than Balmer photons`],
        correctAnswer: 2,
        explanation: r`The gap between n = 1 and n = 2 is so large that even the smallest Lyman drop (2 to 1) releases more energy than the largest Balmer drop, so Lyman photons are ultraviolet and shorter in wavelength. Both series can start from the same upper levels, both appear in emission and absorption, and all photons travel at the same speed in a vacuum.`,
      },
      {
        question: r`Hydrogen gas at room temperature, with nearly every atom in n = 1, is lit by a broad range of radiation. In which region do its absorption lines appear?`,
        options: [r`Ultraviolet, matching the Lyman series`, r`Visible, matching the Balmer series`, r`Infrared, matching the Paschen series`, r`All three regions, about equally`],
        correctAnswer: 0,
        explanation: r`Atoms in n = 1 can only absorb photons that lift them from n = 1, and those transitions are the Lyman series in the ultraviolet. Balmer absorption needs atoms already in n = 2 and Paschen absorption needs atoms in n = 3, and almost none are there at room temperature, so the lines do not appear in all three regions.`,
      },
    ],
  },
  [r`Paschen series: $n_f$ and EM region`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these hydrogen emission transitions gives off the photon of lowest energy?`,
        options: [r`n = 3 to n = 2`, r`n = 2 to n = 1`, r`n = 4 to n = 2`, r`n = 4 to n = 3`],
        correctAnswer: 3,
        explanation: r`Hydrogen's levels crowd together as n increases, so the drop from 4 to 3, a Paschen line in the infrared, is the smallest energy gap here. The drops from 3 to 2 and from 4 to 2 are visible Balmer lines with more energy, and 2 to 1 is an ultraviolet Lyman line with the most energy.`,
      },
      {
        question: r`Rank the three hydrogen emission series by the wavelengths of their lines, from longest to shortest.`,
        options: [r`Lyman, Balmer, Paschen`, r`Paschen, Balmer, Lyman`, r`Balmer, Paschen, Lyman`, r`Paschen, Lyman, Balmer`],
        correctAnswer: 1,
        explanation: r`Paschen lines end on n = 3 and are infrared (longest), Balmer lines end on n = 2 and are visible, and Lyman lines end on n = 1 and are ultraviolet (shortest). "Lyman, Balmer, Paschen" is the order of energy, not wavelength, and the other two orders misplace the infrared Paschen or the visible Balmer series.`,
      },
    ],
  },
}
