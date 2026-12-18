import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { CRAM_PLAN_TASKS, CRAM_PASS_PERCENT, cramDayTasks } from '@/data/cram-plan-tasks'
import { unitTestUnitNames } from '@/lib/cram-unit-names'
import { courseUnitTestsMap } from '@/data/course-feature-config'
import { TOPIC_SLUGS as CALC_AB_TOPICS } from '@/data/ap-calcab-daily-question'

describe('cram plan tasks', () => {
  it('uses the site pass mark', () => {
    expect(CRAM_PASS_PERCENT).toBe(80)
  })

  it('links only unit tests and plan files that exist', () => {
    for (const [course, plans] of Object.entries(CRAM_PLAN_TASKS)) {
      expect(courseUnitTestsMap[course]?.href, course).toBeTruthy()
      const names = unitTestUnitNames(course)
      for (const [plan, days] of Object.entries(plans)) {
        const file = path.join(process.cwd(), 'content/cram-plans', course, `${plan}.mdx`)
        const mdx = fs.readFileSync(file, 'utf8')
        const seen = new Set<string>()
        for (const [day, spec] of Object.entries(days)) {
          // The plan file must place this day's block.
          expect(mdx, `${course}/${plan} day ${day}`).toContain(`<CramTasks day="${day}" />`)
          expect(spec.unitTests.length).toBeGreaterThan(0)
          for (const unitId of spec.unitTests) {
            expect(names[unitId], `${course} unit ${unitId}`).toBeTruthy()
            // No unit is asked for on two different days.
            expect(seen.has(unitId), unitId).toBe(false)
            seen.add(unitId)
          }
        }
        // And every block the file places has tasks.
        for (const m of mdx.matchAll(/<CramTasks day="([^"]+)" \/>/g)) {
          expect(cramDayTasks(course, plan, m[1]), `${course}/${plan} day ${m[1]}`).not.toBeNull()
        }
      }
    }
  })

  it('links AP Calculus AB lessons that are real topics', () => {
    for (const day of Object.values(CRAM_PLAN_TASKS['ap-calculus-ab']['3-day'])) {
      for (const l of day.lessons) expect(CALC_AB_TOPICS, l.slug).toContain(l.slug)
    }
  })

  it('returns nothing for a plan with no tasks', () => {
    expect(cramDayTasks('ap-us-history', '3-day', '1')).toBeNull()
    expect(cramDayTasks('ap-calculus-ab', '7-day', '1')).toBeNull()
  })
})
