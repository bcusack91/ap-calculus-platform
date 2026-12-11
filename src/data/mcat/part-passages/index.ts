import type { PartPassage } from './types'
import { CIRCUITS_PART_PASSAGES } from './circuits'
import { ELECTROSTATICS_PART_PASSAGES } from './electrostatics'
import { FLUIDS_PART_PASSAGES } from './fluids'
import { MAGNETISM_PART_PASSAGES } from './magnetism'

export type { PartPassage, PartPassageBlock, PartPassageFigure, PartPassageQuestion } from './types'

/** Every end-of-part practice passage, in course order. */
export const PART_PASSAGES: PartPassage[] = [
  ...CIRCUITS_PART_PASSAGES,
  ...ELECTROSTATICS_PART_PASSAGES,
  ...FLUIDS_PART_PASSAGES,
  ...MAGNETISM_PART_PASSAGES,
]
