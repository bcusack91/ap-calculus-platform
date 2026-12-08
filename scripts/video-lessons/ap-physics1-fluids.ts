/**
 * AP Physics 1 Unit 8 (fluids) as video lessons, built from the SAME clips as
 * the MCAT Fluids Parts 1–3 lessons (no second copy of any file: each AP video
 * names the MCAT lesson and video it reuses). Fluids left AP Physics 2 in the
 * 2024-25 course framework, so these lessons belong to AP Physics 1.
 *
 *   fluids-density-and-pressure  Part 1, videos 1–8: density, pressure and depth,
 *                                gauge vs. absolute pressure, Pascal's principle
 *   fluids-buoyancy              Part 2, videos 1–6: Archimedes' principle, floating,
 *                                sinking and apparent weight
 *   fluids-continuity            Part 3, videos 1–2: flow rate and continuity
 *   fluids-bernoulli             Part 3, videos 3–8: Bernoulli's equation, Torricelli's
 *                                theorem, Venturi and pitot tubes
 *
 * Left out, as the clips were designed for (see each fluids*-lesson.ts header and
 * the shot lists' `mcatOnly`): the MCAT-only SECTIONS below, Part 2 videos 7–8
 * (surface tension) and all of Part 4 (viscosity, Poiseuille, blood flow). A
 * question goes with its section; without those sections every concept video
 * still has three questions on its regular sections and three on its recap.
 * The one kept recap question on MCAT-only content (Part 1 video 2, a
 * medication's specific gravity) is replaced by the same calculation with the
 * density given, so every recap keeps three. Checked by
 * tests/lib/ap-physics1-fluids-lessons.test.ts.
 */
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'
import type { LessonSpec, SectionSpec, VideoSpec } from './lesson-spec'
import { LESSON as FL1 } from './fluids1-lesson'
import { LESSON as FL2 } from './fluids2-lesson'
import { LESSON as FL3 } from './fluids3-lesson'
import { PICKS } from '../../src/data/video-lesson-flashcards/ap1-fl'

const SOURCES: Record<string, LessonSpec> = { 'mcat-fl1': FL1, 'mcat-fl2': FL2, 'mcat-fl3': FL3 }

/** MCAT-only sections, by source lesson and video. */
export const MCAT_ONLY: Record<string, Record<number, string[]>> = {
  'mcat-fl1': { 1: ['07-specific-gravity'], 2: ['04-ex2-problem', '05-ex2-solution'], 5: ['06-blood-pressure', '07-blood-height'] },
  'mcat-fl2': { 3: ['07-specific-gravity'], 5: ['07-specific-gravity'] },
  'mcat-fl3': { 1: ['07-clinical-units'], 3: ['07-blood-vessels'] },
}

export const AP_LESSONS: { key: string; topicSlug: string; title: string }[] = [
  { key: 'ap1-fl1', topicSlug: 'fluids-density-and-pressure', title: 'Density and Pressure in Fluids' },
  { key: 'ap1-fl2', topicSlug: 'fluids-buoyancy', title: 'Buoyancy and Archimedes’ Principle' },
  { key: 'ap1-fl3', topicSlug: 'fluids-continuity', title: 'Continuity Equation and Flow Rate' },
  { key: 'ap1-fl4', topicSlug: 'fluids-bernoulli', title: 'Bernoulli’s Equation' },
]

/** Replaces the specific-gravity recap question of MCAT Part 1 video 2. */
const DENSITY_RECAP: CheckpointQuestion = {
  question: 'A liquid has a density of 1.2 g/cm³. What is the mass of 250 mL of it?',
  options: ['208 g', '300 g', '250 g', '3000 g'],
  correctAnswer: 1,
  explanation: 'One milliliter is one cubic centimeter, so m = ρV = (1.2)(250) = 300 g. 208 g divides the volume by the density instead of multiplying; 250 g treats the liquid as water; and 3000 g reads 250 mL as 2.5 L when converting.',
}

function adapt(key: string, video: number, sections: SectionSpec[]): SectionSpec[] {
  const drop = MCAT_ONLY[key]?.[video] ?? []
  for (const id of drop) if (!sections.some((s) => s.id === id)) throw new Error(`${key} video ${video} has no section ${id}`)
  const kept = sections.filter((s) => !drop.includes(s.id))
  if (key !== 'mcat-fl1' || video !== 2) return kept
  return kept.map((s) => {
    if (s.id !== '06-recap') return s
    const qs = s.questions ?? []
    const sg = qs.findIndex((q) => /specific gravity/i.test(q.question))
    if (sg < 0) throw new Error('mcat-fl1 video 2 recap: specific-gravity question not found')
    return { ...s, questions: qs.map((q, i) => (i === sg ? DENSITY_RECAP : q)) }
  })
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
  courseSlug: 'ap-physics-1',
  title: l.title,
  instructor: { ...FL1.instructor, courses: ['ap-physics-1'] },
  videos: PICKS[l.key].map((p, i) => videoFor(p, i + 1)),
}))
