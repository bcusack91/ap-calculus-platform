import { describe, expect, it } from 'vitest'
import { AP_LESSONS, LESSONS, MCAT_ONLY } from '../../scripts/video-lessons/ap-physics1-fluids'
import { LESSON as FL1 } from '../../scripts/video-lessons/fluids1-lesson'
import { LESSON as FL2 } from '../../scripts/video-lessons/fluids2-lesson'
import { LESSON as FL3 } from '../../scripts/video-lessons/fluids3-lesson'
import { reviewCardsFor } from '@/data/video-lesson-flashcards'
import { NOT_AP, PICKS } from '@/data/video-lesson-flashcards/ap1-fl'
import { PICKS as AP2_ES_PICKS } from '@/data/video-lesson-flashcards/ap2-es'
import { getShotList } from '@/data/video-shot-lists'
import { isRecapSection } from '@/lib/video-lesson-core'

/** MCAT-only content an AP Physics 1 student should never meet in these lessons. */
const MCAT_TERMS = /specific gravity|blood pressure|clinical|surface tension|hydrometer|urine|Poiseuille|\bMCAT\b/i
const SOURCES = { 'mcat-fl1': FL1, 'mcat-fl2': FL2, 'mcat-fl3': FL3 } as const

describe('AP Physics 1 fluids video lessons', () => {
  it('are four AP Physics 1 lessons, one per fluids topic, reusing MCAT clips in pick order', () => {
    expect(LESSONS.map((l) => l.topicSlug)).toEqual(['fluids-density-and-pressure', 'fluids-buoyancy', 'fluids-continuity', 'fluids-bernoulli'])
    for (const l of LESSONS) {
      expect(l.courseSlug).toBe('ap-physics-1')
      expect(l.instructor.courses).toEqual(['ap-physics-1'])
      expect(l.videos.map((v) => [v.source?.key, v.source?.video])).toEqual(PICKS[l.key])
      expect(l.videos.map((v) => v.video)).toEqual(l.videos.map((_, i) => i + 1))
    }
    expect(AP_LESSONS.map((l) => l.key)).toEqual(LESSONS.map((l) => l.key))
  })

  it('drop exactly the MCAT-only sections and keep every other section in order', () => {
    for (const l of LESSONS) {
      for (const v of l.videos) {
        const { key, video } = v.source!
        const src = SOURCES[key as keyof typeof SOURCES].videos.find((x) => x.video === video)!
        const drop = MCAT_ONLY[key]?.[video] ?? []
        expect(v.sections.map((s) => s.id)).toEqual(src.sections.map((s) => s.id).filter((id) => !drop.includes(id)))
      }
    }
  })

  it('never show MCAT-only content in a section title, question, or review card', () => {
    for (const l of LESSONS) {
      for (const v of l.videos) {
        for (const s of v.sections) {
          expect(s.title, `${l.key} ${v.video} ${s.id}`).not.toMatch(MCAT_TERMS)
          for (const q of s.questions ?? []) expect(JSON.stringify(q), `${l.key} ${v.video} ${s.id}`).not.toMatch(MCAT_TERMS)
        }
        for (const c of reviewCardsFor(l.key, v.video) ?? []) {
          expect(c.front).not.toMatch(NOT_AP)
          expect(`${c.front} ${c.back}`, c.front).not.toMatch(MCAT_TERMS)
        }
      }
    }
  })

  it('keep three questions on the regular sections of every concept video', () => {
    for (const l of LESSONS) {
      for (const v of l.videos.filter((x) => x.video % 2 === 1)) {
        const regular = v.sections.filter((s) => !isRecapSection(s.id)).reduce((n, s) => n + (s.questions?.length ?? 0), 0)
        expect(regular, `${l.key} video ${v.video}`).toBeGreaterThanOrEqual(3)
      }
    }
  })
})

describe('reused-video shot lists', () => {
  it('name every AP Physics 1 fluids video, without specific gravity', async () => {
    for (const l of LESSONS) {
      const list = await getShotList(l.topicSlug)
      expect(list?.courseSlug).toBe('ap-physics-1')
      expect(list?.clips.length).toBe(l.videos.length)
      for (const c of list!.clips) expect(c.title).not.toMatch(MCAT_TERMS)
    }
  })

  it('name every AP Physics 2 electrostatics video', async () => {
    for (const [key, topicSlug] of [['ap2-es1', 'electric-charge-coulombs-law'], ['ap2-es2', 'electric-fields-potential']] as const) {
      const list = await getShotList(topicSlug)
      expect(list?.courseSlug).toBe('ap-physics-2')
      expect(list?.clips.length).toBe(AP2_ES_PICKS[key].length)
    }
  })
})
