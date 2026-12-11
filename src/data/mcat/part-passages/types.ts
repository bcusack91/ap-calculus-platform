/**
 * End-of-part practice passages (MCAT video lessons).
 *
 * Each PART of a video series (Circuits Part 1, Fluids Part 3, …) has four
 * modules. After the exit quiz a student gets ONE exam-style passage that
 * tests those four modules together. A part can hold two passages: slot 1 is
 * shown the first time through, slot 2 when the student is sent back and
 * clears the part again (src/lib/part-passage.ts decides which).
 *
 * A passage is a list of blocks in reading order: prose paragraphs, and
 * figures or tables placed where the text refers to them, the way an exam
 * passage is laid out.
 */
import type { MCATFigureSpec, MCATPassageQuestion } from '../types'

export interface PartPassageFigure {
  /** "Figure 1", "Table 1": the name the prose and the questions use. */
  label: string
  /** Caption shown after the label, e.g. "Apparatus used to measure the force between two charged spheres". */
  caption: string
  /** Exactly one of svg / chart / table. */
  /** Hand-drawn diagram (must pass isSafeSvg; theme rules in src/lib/lesson-figure.ts). */
  svg?: string
  /** Plain-words description of the svg for screen readers. Required with svg. */
  alt?: string
  /** A data graph drawn by MCATFigure. */
  chart?: MCATFigureSpec
  /** A markdown table (no caption line inside it). */
  table?: string
}

export type PartPassageBlock = { text: string } | { figure: PartPassageFigure }

export interface PartPassageQuestion extends MCATPassageQuestion {
  /**
   * 'passage': cannot be answered without the passage (its data, set-up or a
   * relation it introduces). 'pseudo-discrete': hangs off the passage topic
   * but is answerable from content knowledge alone.
   */
  kind: 'passage' | 'pseudo-discrete'
  /** The module (1-4) of the part whose content the question mainly tests. */
  module: 1 | 2 | 3 | 4
  optionExplanations: [string, string, string, string]
  /** AAMC scientific reasoning skill, 1-4. */
  sirs: 1 | 2 | 3 | 4
}

export interface PartPassage {
  /** Stable id, e.g. "pp-mcat-es1-a". Never reuse or rename: answers are logged against it. */
  id: string
  /** Video lesson key the passage closes: mcat-circ1..4, mcat-es1..3, mcat-fl1..4, mcat-mg1..3. */
  lessonKey: string
  /** 1 = first time through the part, 2 = on a repeat. */
  slot: 1 | 2
  title: string
  blocks: PartPassageBlock[]
  questions: PartPassageQuestion[]
}
