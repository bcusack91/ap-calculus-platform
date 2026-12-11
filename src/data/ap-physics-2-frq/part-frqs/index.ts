import type { PartFrq } from './types'
import { CIRCUITS_PART_FRQS } from './circuits'
import { ELECTROSTATICS_PART_FRQS } from './electrostatics'

export type { PartFrq, PartFrqPart, PartFrqRubricPoint } from './types'
export { partFrqPoints } from './types'

/** Every end-of-lesson free-response question, in course order. */
export const PART_FRQS: PartFrq[] = [...ELECTROSTATICS_PART_FRQS, ...CIRCUITS_PART_FRQS]
