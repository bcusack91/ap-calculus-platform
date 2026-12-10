/**
 * Authored standalone ("discrete") questions for the MCAT diagnostic.
 *
 * These replace the topic exit-quiz banks the diagnostic used to borrow for
 * its standalone questions: those were one-line recall items, not exam-level.
 * Every item here is an application question in the style of a real discrete
 * and names the ONE lesson to study on a miss (`topic`, a live MCAT topic
 * slug), which drives the recommendations and the "On topics you've studied"
 * split (scripts/mcat-diagnostic-tags/build.ts copies the labels into the tag file).
 *
 * Authoring: scripts/mcat-diagnostic-discretes/BRIEF.md; check with
 * `npx tsx scripts/mcat-diagnostic-discretes/check.ts`. Every item was
 * blind-solved with the key hidden before it shipped.
 */
import generalChemistry from './general-chemistry.json'
import organicChemistry from './organic-chemistry.json'
import physicsMechanics from './physics-mechanics.json'
import physicsEm from './physics-em.json'
import biochemistry from './biochemistry.json'
import cellMolecularBiology from './cell-molecular-biology.json'
import organSystems from './organ-systems.json'
import psychology from './psychology.json'
import sociology from './sociology.json'

export interface MCATDiagnosticDiscrete {
  id: string
  /** Diagnostic domain id (see DIAGNOSTIC_DOMAINS). */
  domain: string
  /** The lesson to study on a miss: a live MCAT topic slug. */
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

type Raw = Omit<MCATDiagnosticDiscrete, 'domain' | 'difficulty'> & { difficulty: string }

const FILES: [domain: string, items: Raw[]][] = [
  ['gen-chem', generalChemistry],
  ['org-chem', organicChemistry],
  ['physics', physicsMechanics],
  ['physics', physicsEm],
  ['biochem-cp', biochemistry],
  ['cell-mol-bio', cellMolecularBiology],
  ['organ-systems', organSystems],
  ['psych-soc', psychology],
  ['psych-soc', sociology],
]

export const MCAT_DIAGNOSTIC_DISCRETES: MCATDiagnosticDiscrete[] = FILES.flatMap(([domain, items]) =>
  items.map((q) => ({ ...q, domain, difficulty: q.difficulty as MCATDiagnosticDiscrete['difficulty'] })),
)
