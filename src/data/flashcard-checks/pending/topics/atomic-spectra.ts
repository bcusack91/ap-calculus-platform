// PENDING (Dec 2026 overhaul, W8b): written, validated and blind-solved, but NOT registered. This AP topic has no
// other card checks, so registering it would make the daily card check required for just these few cards. To go live:
// move this file to src/data/flashcard-checks/topics/ and run scripts/flashcard-checks/register.ts.
import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `atomic-spectra`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Balmer series: $n_f$ and EM region`]: {
    question: r`A hydrogen lamp shows a red line at 656 nm, the lowest-energy visible line it emits. Which electron transition produces this line?`,
    options: [r`n = 2 to n = 1`, r`n = 4 to n = 3`, r`n = 3 to n = 2`, r`n = 2 to n = 3`],
    correctAnswer: 2,
    explanation: r`Visible hydrogen lines belong to the Balmer series, which ends on n = 2, and its lowest-energy line comes from the smallest possible drop, n = 3 to n = 2. The drop from 2 to 1 ends on n = 1 (Lyman, ultraviolet), the drop from 4 to 3 ends on n = 3 (Paschen, infrared), and going from 2 up to 3 is an absorption, not an emission.`,
  },
  [r`Continuous vs. line spectrum: source?`]: {
    question: r`A glowing tungsten filament and a low-pressure neon sign are each viewed through a prism. What spectrum does each one produce?`,
    options: [r`Filament: continuous; neon tube: lines`, r`Filament: lines; neon tube: continuous`, r`Both produce a continuous spectrum`, r`Both produce a spectrum of lines`],
    correctAnswer: 0,
    explanation: r`A hot, dense solid such as a filament emits a continuous spectrum, while isolated atoms in a low-density gas such as the neon in a sign emit only certain wavelengths, a line spectrum. Swapping the two reverses the rule, and "both continuous" or "both lines" ignores that the source's density decides the kind of spectrum.`,
  },
  [r`Lyman series: $n_f$ and EM region`]: {
    question: r`A detector that responds only to visible light is pointed at a hydrogen discharge tube. Which of these emission transitions would it fail to detect?`,
    options: [r`n = 3 to n = 2`, r`n = 4 to n = 2`, r`n = 5 to n = 2`, r`n = 2 to n = 1`],
    correctAnswer: 3,
    explanation: r`The drop from n = 2 to n = 1 ends on n = 1, so it is a Lyman line (121.6 nm), which lies in the ultraviolet and is invisible to the detector. The drops from n = 3, 4 and 5 to n = 2 all end on n = 2, so they are Balmer lines in the visible region that the detector would record.`,
  },
  [r`Paschen series: $n_f$ and EM region`]: {
    question: r`In a hydrogen atom an electron falls from n = 7 to n = 3. Which describes the emitted photon?`,
    options: [r`Visible, in the Balmer series`, r`Infrared, in the Paschen series`, r`Ultraviolet, in the Lyman series`, r`Visible, in the Paschen series`],
    correctAnswer: 1,
    explanation: r`Every transition that ends on n = 3 belongs to the Paschen series, and all Paschen lines are infrared. Balmer lines end on n = 2 and Lyman lines on n = 1, so those labels do not fit, and "Visible, in the Paschen series" names the right series but the wrong region.`,
  },
}
