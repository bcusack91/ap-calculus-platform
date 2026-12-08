import type { ShotList, ShotListClip } from '../types'
import { PICKS } from '@/data/video-lesson-flashcards/ap2-es'
import { shotList as e1 } from '../mcat-prep/electrostatics-part1-charge-coulomb'
import { shotList as e2 } from '../mcat-prep/electrostatics-part2-electric-fields'
import { shotList as e3 } from '../mcat-prep/electrostatics-part3-electric-potential'

/**
 * Shot lists for the two AP Physics 2 electrostatics topics. Their video
 * lessons reuse the MCAT Electrostatics Parts 1–3 videos (PICKS), so each AP
 * clip IS the MCAT clip it reuses. The student player reads the clip titles
 * from here to name each video and module.
 */
const SOURCE: Record<string, ShotList> = { 'mcat-es1': e1, 'mcat-es2': e2, 'mcat-es3': e3 }

const clipsFor = (key: string): ShotListClip[] =>
  PICKS[key].map(([src, video]) => {
    const clip = SOURCE[src].clips[video - 1]
    if (!clip) throw new Error(`${src} has no clip ${video}`)
    return clip
  })

const make = (key: string, topicSlug: string, title: string, overview: string): ShotList => ({ courseSlug: 'ap-physics-2', topicSlug, title, overview, clips: clipsFor(key) })

export const chargeCoulomb = make(
  'ap2-es1',
  'electric-charge-coulombs-law',
  'Electric Charge and Coulomb’s Law',
  'Eight animated clips in four pairs (a concept clip, then its worked examples): electric charge, conductors and charging, Coulomb’s law, and superposition of forces.',
)
export const fieldsPotential = make(
  'ap2-es2',
  'electric-fields-potential',
  'Electric Fields and Electric Potential',
  'Sixteen animated clips in eight pairs: the electric field, superposition and null points, field lines and conductors, charges in a uniform field, electric potential energy, electric potential, equipotentials, and energy conservation for charges.',
)
