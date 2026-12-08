/**
 * Topics that have printable note sheets (src/lib/note-sheets.ts), with the
 * video-lesson key whose review flashcards fill the equation sheet.
 *
 * Rollout is by this list (owner, 2026-11-13: MCAT Circuits first). A topic
 * needs a slide deck for the live-class notes and a section-based video lesson
 * for the video notes; add it here once both read well on paper.
 */
export const NOTE_SHEET_TOPICS: Record<string, { lessonKey: string }> = {
  'mcat-physics-electricity-dc-circuits-mcat': { lessonKey: 'mcat-circ1' },
  'mcat-physics-electricity-kirchhoff-power-mcat': { lessonKey: 'mcat-circ2' },
  'mcat-physics-electricity-emf-capacitors-mcat': { lessonKey: 'mcat-circ3' },
  'mcat-physics-electricity-rc-circuits-mcat': { lessonKey: 'mcat-circ4' },
  'mcat-physics-mechanics-fluids-mcat': { lessonKey: 'mcat-fl1' },
  'mcat-physics-mechanics-buoyancy-mcat': { lessonKey: 'mcat-fl2' },
  'mcat-physics-mechanics-fluid-dynamics-mcat': { lessonKey: 'mcat-fl3' },
  'mcat-physics-mechanics-viscosity-mcat': { lessonKey: 'mcat-fl4' },
  'mcat-physics-electricity-electrostatics-mcat': { lessonKey: 'mcat-es1' },
  'mcat-physics-electricity-electric-fields-mcat': { lessonKey: 'mcat-es2' },
  'mcat-physics-electricity-electric-potential-mcat': { lessonKey: 'mcat-es3' },
  // AP Physics 2 circuits: the video lessons reuse the MCAT circuits videos (ap2-circ*), so the video
  // notes cover capacitance, capacitor networks and RC circuits module by module.
  'current-resistance-ohms-law': { lessonKey: 'ap2-circ1' },
  'series-parallel-circuits': { lessonKey: 'ap2-circ2' },
  'kirchhoffs-laws': { lessonKey: 'ap2-circ3' },
  // AP Physics 2 Unit 10: the MCAT electrostatics videos without their MCAT-only sections (ap2-es*).
  'electric-charge-coulombs-law': { lessonKey: 'ap2-es1' },
  'electric-fields-potential': { lessonKey: 'ap2-es2' },
  // AP Physics 1 Unit 8: the MCAT fluids videos (Parts 1–3) without their MCAT-only sections (ap1-fl*).
  'fluids-density-and-pressure': { lessonKey: 'ap1-fl1' },
  'fluids-buoyancy': { lessonKey: 'ap1-fl2' },
  'fluids-continuity': { lessonKey: 'ap1-fl3' },
  'fluids-bernoulli': { lessonKey: 'ap1-fl4' },
}

export const hasNoteSheets = (topicSlug: string): boolean => Object.prototype.hasOwnProperty.call(NOTE_SHEET_TOPICS, topicSlug)
