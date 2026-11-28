/**
 * AP Physics 2 Unit 10 (electric force, field and potential) as video lessons,
 * built from the SAME clips as the MCAT Electrostatics Parts 1–3 lessons (no
 * second copy of any file: each AP video names the MCAT lesson and video it
 * reuses).
 *
 *   electric-charge-coulombs-law  Part 1, videos 1–8: charge, charging, Coulomb's law, superposition
 *   electric-fields-potential     Parts 2 + 3, videos 1–16: field, null points, field lines,
 *                                 parallel plates, potential energy, potential, equipotentials,
 *                                 energy conservation
 *
 * All 24 videos are used; only their MCAT-only SECTIONS are left out (each clip
 * file's MCAT_ONLY list in ~/StudyMondo-Video/_manim/clips): the membrane and
 * myelin sections, the dipole-torque section and the gel-electrophoresis example.
 * A question goes with its section. The one recap question on MCAT-only content
 * (Part 2 video 8, the gel) is replaced by an AP one so every recap keeps three.
 */
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'
import type { LessonSpec, SectionSpec, VideoSpec } from './lesson-spec'
import { LESSON as ES1 } from './electrostatics1-lesson'
import { LESSON as ES2 } from './electrostatics2-lesson'
import { LESSON as ES3 } from './electrostatics3-lesson'
import { PICKS } from '../../src/data/video-lesson-flashcards/ap2-es'

const SOURCES: Record<string, LessonSpec> = { 'mcat-es1': ES1, 'mcat-es2': ES2, 'mcat-es3': ES3 }

/** MCAT-only sections, by source lesson and video (from the clips' MCAT_ONLY lists). */
export const MCAT_ONLY: Record<string, Record<number, string[]>> = {
  'mcat-es1': { 3: ['07-membranes'] },
  'mcat-es2': { 5: ['07-dipole-torque'], 8: ['04-ex2-problem', '04b-ex2-pause', '05-ex2-solution-a', '05-ex2-solution-b', '05-ex2-solution-c', '05-ex2-solution-d'] },
  'mcat-es3': { 5: ['07-membrane'], 8: ['06-membrane-ions'] },
}

export const AP_LESSONS: { key: string; topicSlug: string; title: string }[] = [
  { key: 'ap2-es1', topicSlug: 'electric-charge-coulombs-law', title: 'Electric Charge and Coulomb’s Law' },
  { key: 'ap2-es2', topicSlug: 'electric-fields-potential', title: 'Electric Fields and Electric Potential' },
]

/** Replaces the gel-electrophoresis recap question of MCAT Part 2 video 8. */
const PLATES_RECAP: CheckpointQuestion = {
  question: 'A proton and an electron are each released from rest between the same two charged parallel plates. Compared with the proton, what does the electron experience?',
  options: [
    'Same size of force, same direction, and about 1800 times the acceleration',
    'Same size of force, opposite direction, and about 1800 times the acceleration',
    'Same size of force, opposite direction, and about 1/1800 of the acceleration',
    'A force 1800 times larger, opposite direction, and the same acceleration',
  ],
  correctAnswer: 1,
  explanation: 'Both have a charge of size e in the same uniform field, so F = eE is the same size, but the electron is negative and is pushed the opposite way, toward the positive plate. Its mass is about 1/1836 of the proton’s, so a = F/m is about 1800 times larger. "The same direction" forgets the sign of the charge; "1/1800 of the acceleration" divides by the mass the wrong way; and the force does not depend on mass at all.',
}

function adapt(key: string, video: number, sections: SectionSpec[]): SectionSpec[] {
  const drop = new Set(MCAT_ONLY[key]?.[video] ?? [])
  const kept = sections.filter((s) => !drop.has(s.id))
  if (key === 'mcat-es2' && video === 8) {
    return kept.map((s) => {
      if (s.id !== '06-recap') return s
      const qs = s.questions ?? []
      const gel = qs.findIndex((q) => /\bgel\b|DNA/.test(q.question))
      if (gel < 0) throw new Error('mcat-es2 video 8 recap: gel question not found')
      return { ...s, questions: qs.map((q, i) => (i === gel ? PLATES_RECAP : q)) }
    })
  }
  return kept
}

function videoFor(pick: readonly [string, number], n: number): VideoSpec {
  const [key, video] = pick
  const src = SOURCES[key].videos.find((v) => v.video === video)
  if (!src) throw new Error(`${key} has no video ${video}`)
  return { video: n, source: { key, video }, sections: adapt(key, video, src.sections) }
}

export const LESSONS: LessonSpec[] = AP_LESSONS.map((l) => ({
  key: l.key,
  topicSlug: l.topicSlug,
  courseSlug: 'ap-physics-2',
  title: l.title,
  instructor: { ...ES1.instructor, courses: ['ap-physics-2'] },
  videos: PICKS[l.key].map((p, i) => videoFor(p, i + 1)),
}))
