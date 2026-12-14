import { describe, expect, it } from 'vitest'
import { dismissKey, localDay, pruneDismissed, visibleAlerts, type DashboardAlert } from './dashboard-alerts'
import { examDaysLabel, examNextStep, examPredictedScore, type ExamRowPlan, type ExamRowReadiness } from './dashboard-exams'
import { legacyDashboardTabHref } from './dashboard-tabs'
import { activeTab, hideTabBar, MOBILE_TABS } from './mobile-tab-bar'
import { courseList, courseListBySection, courseMeta, courseNames, sectionOrder } from '@/data/course-metadata'

describe('dashboard alert strip', () => {
  const day = '2026-12-14'
  const alerts: DashboardAlert[] = [
    { kind: 'verify-email', id: 'account', text: 'Verify' },
    { kind: 'announcement', id: 'c1', text: 'New post' },
    { kind: 'live', id: 's1', text: 'Live' },
    { kind: 'card-check', id: 'today', text: 'Card check' },
  ]

  it('orders by urgency: live, card check, announcements, verify email', () => {
    expect(visibleAlerts(alerts, new Set(), day).map((a) => a.kind)).toEqual(['live', 'card-check', 'announcement', 'verify-email'])
  })

  it('daily nudges come back the next day; others stay dismissed', () => {
    const dismissed = new Set([dismissKey(alerts[0], '2026-12-13'), dismissKey(alerts[1], '2026-12-13')])
    const kinds = visibleAlerts(alerts, dismissed, day).map((a) => a.kind)
    expect(kinds).toContain('verify-email')
    expect(kinds).not.toContain('announcement')
  })

  it('prunes old daily keys only', () => {
    expect(pruneDismissed(['card-check:today:2026-12-13', 'card-check:today:2026-12-14', 'live:s1'], day))
      .toEqual(['card-check:today:2026-12-14', 'live:s1'])
  })

  it('formats the local day', () => {
    expect(localDay(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('your exams rows', () => {
  const plan: ExamRowPlan = {
    label: 'AP Chemistry',
    diagnosticRoute: '/ap-chem-diagnostic',
    summary: { total: 6, completed: 2, pending: 4 },
    unitTest: { available: false, passed: false, path: '/ap-chem-unit-test' },
  }
  const readiness: ExamRowReadiness = {
    ready: false, level: 3, levels: 10, label: 'AP Chemistry',
    fullLengthHref: '/ap-chem-practice-exam', fullLengthLabel: 'practice exam',
    cyclesRequired: 2, cyclesComplete: 0,
    currentCycle: { topicsCleared: 2, topicsTotal: 6, unitTestRequired: true, unitTestPassed: false },
  }

  it('counts cleared topics while a cycle is in progress', () => {
    expect(examNextStep(plan, readiness).text).toBe('2 of 6 plan topics cleared')
    expect(examNextStep(plan, null).text).toBe('2 of 6 plan topics cleared')
  })

  it('points at the unit test once every topic is cleared', () => {
    const step = examNextStep(
      { ...plan, unitTest: { available: true, passed: false, path: '/ut' } },
      { ...readiness, currentCycle: { topicsCleared: 6, topicsTotal: 6, unitTestRequired: true, unitTestPassed: false } },
    )
    expect(step).toMatchObject({ href: '/ut', cta: 'Unit test' })
  })

  it('offers the full-length when ready', () => {
    expect(examNextStep(plan, { ...readiness, ready: true }).href).toBe('/ap-chem-practice-exam')
  })

  it('asks for the next diagnostic between cycles', () => {
    expect(examNextStep(plan, { ...readiness, currentCycle: null, cyclesComplete: 1 }).cta).toBe('Retake')
  })

  it('prefers the AP band, then the estimate, then the goal score', () => {
    expect(examPredictedScore({ ...plan, scoreRange: { low: 3, high: 4 }, estimatedScore: 3 }, 1400)).toBe('3–4')
    expect(examPredictedScore({ ...plan, estimatedScore: 4 }, null)).toBe('4')
    expect(examPredictedScore(plan, 1400)).toBe('1400')
    expect(examPredictedScore(plan, null)).toBeNull()
  })

  it('labels days to the exam', () => {
    expect(examDaysLabel(1)).toBe('1 day to the exam')
    expect(examDaysLabel(0)).toBeNull()
    expect(examDaysLabel(null)).toBeNull()
  })

  it('student-facing copy has no em dashes', () => {
    const texts = [examNextStep(plan, readiness), examNextStep(plan, { ...readiness, ready: true }), examNextStep(plan, { ...readiness, currentCycle: null })]
    for (const t of texts) expect(t.text).not.toMatch(/—/)
  })
})

describe('legacy dashboard tabs', () => {
  it('redirects old tabs to their new pages', () => {
    expect(legacyDashboardTabHref('progress')).toBe('/progress')
    expect(legacyDashboardTabHref('practice')).toBe('/tools')
    expect(legacyDashboardTabHref('extras')).toBe('/tools')
    expect(legacyDashboardTabHref('overview')).toBeNull()
    expect(legacyDashboardTabHref(null)).toBeNull()
  })
})

describe('the one course list', () => {
  it('names every course in courseMeta', () => {
    for (const slug of Object.keys(courseMeta)) expect(courseNames[slug], slug).toBeTruthy()
  })

  it('lists every course once, plus the PSAT track, in section order', () => {
    const list = courseList()
    const slugs = list.map((c) => c.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs).toEqual(expect.arrayContaining([...Object.keys(courseMeta), 'psat']))
    const ranks = list.map((c) => sectionOrder.indexOf(c.section))
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b))
  })

  it('orders test prep SAT, PSAT, ACT, MCAT, ASVAB and can leave tracks out', () => {
    const tp = courseListBySection().find((g) => g.section === 'Test Prep')!
    expect(tp.courses.map((c) => c.slug)).toEqual(['sat-prep', 'psat', 'act-prep', 'mcat-prep', 'asvab'])
    expect(courseList({ includeTracks: false }).some((c) => c.slug === 'psat')).toBe(false)
  })
})

describe('mobile tab bar', () => {
  it('has the five student tabs in order', () => {
    expect(MOBILE_TABS.map((t) => t.label)).toEqual(['Today', 'Learn', 'Practice', 'Compete', 'Me'])
  })
  it('lights the right tab', () => {
    expect(activeTab('/dashboard')).toBe('today')
    expect(activeTab('/topics/limits')).toBe('learn')
    expect(activeTab('/flashcards')).toBe('practice')
    expect(activeTab('/squads/abc')).toBe('compete')
    expect(activeTab('/progress')).toBe('me')
    expect(activeTab('/about')).toBeNull()
    expect(activeTab('/dashboards')).toBeNull()
  })
  it('hides on focused screens only', () => {
    for (const p of ['/mcat-diagnostic', '/sat-full-length/1', '/topics/limits/interactive', '/topics/x/video', '/live/abc', '/competitive/match/1', '/flashcards/review', '/onboarding', '/teacher'])
      expect(hideTabBar(p), p).toBe(true)
    for (const p of ['/dashboard', '/topics', '/competitive', '/competitive/sat', '/flashcards', '/progress'])
      expect(hideTabBar(p), p).toBe(false)
  })
})
