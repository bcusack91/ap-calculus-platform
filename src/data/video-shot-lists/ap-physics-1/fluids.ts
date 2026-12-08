import type { ShotList, ShotListClip } from '../types'
import { PICKS } from '@/data/video-lesson-flashcards/ap1-fl'
import { shotList as f1 } from '../mcat-prep/fluids-part1-density-pressure'
import { shotList as f2 } from '../mcat-prep/fluids-part2-buoyancy-surface-tension'
import { shotList as f3 } from '../mcat-prep/fluids-part3-continuity-bernoulli'

/**
 * Shot lists for the four AP Physics 1 fluids topics. Their video lessons
 * reuse the MCAT Fluids Parts 1–3 videos (PICKS), so each AP clip IS the MCAT
 * clip it reuses. The student player reads the clip titles from here to name
 * each video and module; the two Part 1 density videos lose their
 * specific-gravity sections in the AP lesson, so their titles say so.
 */
const SOURCE: Record<string, ShotList> = { 'mcat-fl1': f1, 'mcat-fl2': f2, 'mcat-fl3': f3 }

const AP_TITLES: Record<string, Record<number, string>> = {
  'mcat-fl1': { 1: 'Density', 2: 'Density: Worked Examples' },
}

const clipsFor = (key: string): ShotListClip[] =>
  PICKS[key].map(([src, video]) => {
    const clip = SOURCE[src].clips[video - 1]
    if (!clip) throw new Error(`${src} has no clip ${video}`)
    const title = AP_TITLES[src]?.[video]
    return title ? { ...clip, title } : clip
  })

const make = (key: string, topicSlug: string, title: string, overview: string): ShotList => ({ courseSlug: 'ap-physics-1', topicSlug, title, overview, clips: clipsFor(key) })

export const densityPressure = make(
  'ap1-fl1',
  'fluids-density-and-pressure',
  'Density and Pressure in Fluids',
  'Eight animated clips in four pairs (a concept clip, then its worked examples): density, pressure and depth, gauge and absolute pressure, and Pascal’s principle.',
)
export const buoyancy = make(
  'ap1-fl2',
  'fluids-buoyancy',
  'Buoyancy and Archimedes’ Principle',
  'Six animated clips in three pairs: Archimedes’ principle, floating, and sinking with apparent weight.',
)
export const continuity = make(
  'ap1-fl3',
  'fluids-continuity',
  'Continuity Equation and Flow Rate',
  'Two animated clips: flow rate and the continuity equation, then its worked examples.',
)
export const bernoulli = make(
  'ap1-fl4',
  'fluids-bernoulli',
  'Bernoulli’s Equation',
  'Six animated clips in three pairs: Bernoulli’s equation, Torricelli’s theorem, and Venturi and pitot tubes.',
)
