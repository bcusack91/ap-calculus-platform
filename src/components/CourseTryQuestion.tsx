import CourseTryQuestionClient from '@/components/CourseTryQuestionClient'
import { courseLanding } from '@/lib/course-landing'
import { courseDailyQuestionMap, courseDiagnosticMap } from '@/data/course-feature-config'

/**
 * Today's question on a course landing page (see CourseTryQuestionClient).
 * Renders nothing for a course with no daily question.
 */
export default function CourseTryQuestion({ course }: { course: string }) {
  const c = courseLanding(course)
  if (!c) return null
  const daily = courseDailyQuestionMap[c.toolKey]
  if (!daily) return null
  const diagnostic = courseDiagnosticMap[c.toolKey]
  return (
    <CourseTryQuestionClient
      apiPath={`/api${daily.href}`}
      courseName={c.name}
      nextHref={diagnostic?.href ?? `/courses/${c.dbSlug}`}
      nextLabel={diagnostic ? 'Find out what else you know' : 'Start the first lesson'}
      dailyHref={daily.href}
    />
  )
}
