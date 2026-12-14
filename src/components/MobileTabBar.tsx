'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Layers, Sun, Swords, UserRound } from 'lucide-react'
import { MOBILE_TABS, activeTab, hideTabBar, type TabId } from '@/lib/mobile-tab-bar'

const ICONS: Record<TabId, typeof Sun> = {
  today: Sun,
  learn: BookOpen,
  practice: Layers,
  compete: Swords,
  me: UserRound,
}

/**
 * Phone-only bottom tab bar for signed-in students (Plan F). Hidden on md+
 * and on focused screens (tests, lessons, live matches). While shown it adds
 * `has-tab-bar` to <body> so page content clears it (globals.css).
 */
export function MobileTabBar() {
  const pathname = usePathname() ?? '/'
  const hidden = hideTabBar(pathname)
  const current = activeTab(pathname)

  useEffect(() => {
    if (hidden) return
    document.body.classList.add('has-tab-bar')
    return () => document.body.classList.remove('has-tab-bar')
  }, [hidden])

  if (hidden) return null

  return (
    <nav
      aria-label="Student tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)] dark:border-gray-800 dark:bg-gray-950/95 md:hidden"
    >
      <ul className="grid grid-cols-5">
        {MOBILE_TABS.map((t) => {
          const Icon = ICONS[t.id]
          const on = current === t.id
          return (
            <li key={t.id}>
              <Link
                href={t.href}
                aria-current={on ? 'page' : undefined}
                className={`flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ring ${
                  on ? 'text-accent-hover dark:text-accent-muted' : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden strokeWidth={on ? 2.4 : 2} />
                {t.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
