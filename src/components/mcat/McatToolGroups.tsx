import Link from 'next/link'
import { ArrowRight, BarChart3, BookOpen, ClipboardCheck, PencilLine } from 'lucide-react'
import { MCAT_NAV_GROUPS, type McatGroupId } from '@/lib/mcat-nav'

const ICONS: Record<McatGroupId, typeof BookOpen> = {
  learn: BookOpen,
  practice: PencilLine,
  test: ClipboardCheck,
  track: BarChart3,
}

/**
 * Everything in the MCAT part of the site, as four groups in the order a
 * student uses them (src/lib/mcat-nav.ts). Each row says when to use the
 * tool. Replaces the 14 equal tool cards and the second tool grid; the strip
 * under the navbar links to each group's anchor (#learn, #practice, …).
 */
export default function McatToolGroups() {
  return (
    <section className="container pb-12" aria-labelledby="mcat-tools-title">
      <div className="mx-auto max-w-5xl">
        <h2 id="mcat-tools-title" className="mb-1 text-2xl font-bold text-gray-900 dark:text-white">
          Everything for the MCAT
        </h2>
        <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">Four groups, in the order you will use them.</p>
        <div className="grid gap-6 lg:grid-cols-2">
          {MCAT_NAV_GROUPS.map((group, n) => {
            const Icon = ICONS[group.id]
            return (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`mcat-group-${group.id}`}
                className="scroll-mt-28 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 id={`mcat-group-${group.id}`} className="text-lg font-bold text-gray-900 dark:text-white">
                    <span className="text-gray-400 dark:text-gray-500">{n + 1}.</span> {group.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{group.purpose}</p>
                <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-700">
                  {group.items.map((item) => (
                    <li key={item.title} className="py-2.5">
                      {item.chips ? (
                        <>
                          <p className="font-semibold text-gray-900 dark:text-gray-100">{item.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{item.when}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.chips.map((c) => (
                              <Link
                                key={c.href}
                                href={c.href}
                                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 transition hover:border-emerald-400 hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300 dark:hover:border-emerald-600"
                              >
                                {c.label}
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="group flex items-start justify-between gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <span className="min-w-0">
                            <span className="block font-semibold text-gray-900 group-hover:text-emerald-700 dark:text-gray-100 dark:group-hover:text-emerald-400">
                              {item.title}
                            </span>
                            <span className="block text-sm text-gray-600 dark:text-gray-400">{item.when}</span>
                          </span>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" aria-hidden />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
