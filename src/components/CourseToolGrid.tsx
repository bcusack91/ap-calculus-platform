import Link from 'next/link'
import { BookOpen, PenLine, ClipboardCheck, TrendingUp, ChevronRight, type LucideIcon } from 'lucide-react'
import { courseNavGroups, toolKind, type CourseNavGroupId, type ToolKind } from '@/lib/course-nav'

/**
 * A course's tools as four groups (Learn / Practice / Test / Track), the
 * MCAT pattern (src/lib/mcat-nav.ts) applied to every course hub.
 *
 * This replaced an equal-weight row of 8 tool buttons, which gave a new
 * student no idea where to start (site review Plan F). The links still come
 * from course-feature-config.ts through src/lib/course-nav.ts, so registering
 * a tool there is the only step needed for it to appear on the hub.
 *
 * Renders nothing when a course has no groups, so it is safe to add
 * unconditionally. The name and props are unchanged so every hub page keeps
 * working without edits.
 */
export interface CourseToolGridProps {
  /** Course slug: the DB slug ('sat-prep') or the feature-config key ('sat'). */
  courseSlug: string
  /** Heading text. Defaults to "Find your way around". */
  heading?: string
  /** Facts shown beside a tool ("35 questions · 45 min"), from toolDetails(). */
  details?: Partial<Record<ToolKind, string>>
  className?: string
}

const GROUP_ICON: Record<CourseNavGroupId, LucideIcon> = {
  learn: BookOpen,
  practice: PenLine,
  test: ClipboardCheck,
  track: TrendingUp,
}

/** One tint per group, so the four read as different kinds of work at a glance. */
const GROUP_TINT: Record<CourseNavGroupId, string> = {
  learn: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  practice: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  test: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  track: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
}

export default function CourseToolGrid({
  courseSlug,
  heading = 'Find your way around',
  details,
  className = '',
}: CourseToolGridProps) {
  const groups = courseNavGroups(courseSlug)
  if (groups.length === 0) return null

  const cols =
    groups.length >= 4 ? 'lg:grid-cols-4' : groups.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'

  return (
    <section className={`container pb-12 ${className}`} aria-labelledby="course-nav-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="course-nav-heading" className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
          {heading}
        </h2>
        <div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
          {groups.map((group) => {
            const Icon = GROUP_ICON[group.id]
            return (
              <nav
                key={group.id}
                id={`course-nav-${group.id}`}
                aria-labelledby={`course-nav-${group.id}-title`}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${GROUP_TINT[group.id]}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 id={`course-nav-${group.id}-title`} className="text-base font-bold text-gray-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>
                <p className="mb-3 text-xs text-gray-600 dark:text-gray-400">{group.purpose}</p>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const kind = toolKind(item.title)
                    const detail = kind ? details?.[kind] : undefined
                    return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-start justify-between gap-2 rounded-lg px-2 py-1.5 -mx-2 transition-colors hover:bg-accent-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:bg-accent-light/20"
                      >
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-accent-hover dark:text-gray-100 dark:group-hover:text-accent-muted">
                            {item.title}
                          </span>
                          <span className="block text-xs text-gray-600 dark:text-gray-400">{item.when}</span>
                          {detail && (
                            <span className="mt-0.5 block text-xs font-medium text-gray-800 dark:text-gray-200">{detail}</span>
                          )}
                        </span>
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-gray-500 group-hover:text-accent dark:text-gray-400" aria-hidden />
                      </Link>
                      {item.chips && item.chips.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1.5 pl-0">
                          {item.chips.map((chip) => (
                            <Link
                              key={chip.href}
                              href={chip.href}
                              className="rounded-full border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700 hover:border-accent-muted hover:text-accent-hover dark:border-gray-600 dark:text-gray-300 dark:hover:text-accent-muted"
                            >
                              {chip.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                    )
                  })}
                </ul>
              </nav>
            )
          })}
        </div>
      </div>
    </section>
  )
}
