'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import AvatarDisplay from './AvatarDisplay'
import {
  BarChart3,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  CreditCard,
  GraduationCap,
  Info,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Mail,
  Search,
  Shield,
  Swords,
  Trophy,
  Users,
  Wrench,
} from 'lucide-react'
import type { AvatarData } from '@/types/avatar'
import type { Session } from 'next-auth'
import { courseListBySection } from '@/data/course-metadata'

interface NavMobileMenuProps {
  session: Session | null
  avatarData: AvatarData | null
  isTeacher: boolean
  isAdmin: boolean
  /** Signed-in student in an active class — shows "My Class" (→ /assignments). */
  isClassStudent?: boolean
  /** Show the "For Teachers" marketing link (signed out / non-class students). */
  showForTeachers?: boolean
  /** Premium checkout is live: only then is Pricing listed (Plan A13). */
  checkoutLive?: boolean
  onClose: () => void
}

const COURSE_SECTIONS = courseListBySection()

/** A small group heading inside the menu. */
function GroupLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">{children}</div>
}

/**
 * The phone menu, grouped: Study, Courses, Community, About, then one
 * account row (the avatar + name IS the profile link; no second "Profile").
 */
export function NavMobileMenu({ session, avatarData, isTeacher, isAdmin, isClassStudent = false, showForTeachers = !session, checkoutLive = false, onClose }: NavMobileMenuProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('Test Prep')
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const linkClass = (href: string) =>
    `flex items-center gap-2 px-3 py-2 text-base rounded-md hover:bg-accent-subtle dark:hover:bg-accent-light/30 ${
      isActive(href) ? 'font-semibold text-accent-hover dark:text-accent-muted' : 'font-medium text-gray-800 dark:text-gray-200'
    }`
  const icon = 'w-4 h-4 shrink-0 text-accent dark:text-accent-muted'

  // Lock body scroll while the menu panel is open (this component only mounts when open)
  useEffect(() => {
    document.body.classList.add('overflow-hidden')
    return () => document.body.classList.remove('overflow-hidden')
  }, [])

  return (
    <div className="md:hidden border-t max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain">
      <div className="px-4 pb-4 pt-2">
        {/* Signed-out: account actions first, not buried under 40 courses */}
        {!session && (
          <div className="grid grid-cols-2 gap-2 pb-3 mb-1 border-b border-gray-200 dark:border-gray-700">
            <Link
              href="/auth/signin"
              className="block px-3 py-2 text-base font-medium text-center rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={onClose}
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="block px-3 py-2 text-base font-medium text-center rounded-md bg-gradient-to-r from-accent to-accent-secondary text-white hover:from-accent-hover hover:to-accent-secondary-hover"
              onClick={onClose}
            >
              Sign Up
            </Link>
          </div>
        )}

        {/* Study */}
        <GroupLabel>Study</GroupLabel>
        {session && (
          <Link href="/dashboard" className={linkClass('/dashboard')} onClick={onClose}>
            <LayoutDashboard className={icon} aria-hidden /> Dashboard
          </Link>
        )}
        {session && isTeacher && (
          <Link href="/teacher" className={linkClass('/teacher')} onClick={onClose}>
            <GraduationCap className={icon} aria-hidden /> My Classes
          </Link>
        )}
        {session && !isTeacher && isClassStudent && (
          <Link href="/assignments" className={linkClass('/assignments')} onClick={onClose}>
            <ClipboardList className={icon} aria-hidden /> My Class
          </Link>
        )}
        <Link href="/flashcards" className={linkClass('/flashcards')} onClick={onClose}>
          <Layers className={icon} aria-hidden /> Flashcards
        </Link>
        <Link href="/competitive" className={linkClass('/competitive')} onClick={onClose}>
          <Swords className={icon} aria-hidden /> Compete
        </Link>
        {session && (
          <>
            <Link href="/progress" className={linkClass('/progress')} onClick={onClose}>
              <BarChart3 className={icon} aria-hidden /> Your progress
            </Link>
            <Link href="/tools" className={linkClass('/tools')} onClick={onClose}>
              <Wrench className={icon} aria-hidden /> Study tools
            </Link>
          </>
        )}
        <Link href="/search" className={linkClass('/search')} onClick={onClose}>
          <Search className={icon} aria-hidden /> Search
        </Link>

        {/* Courses, from the one shared course list */}
        <GroupLabel>Courses</GroupLabel>
        <Link href="/topics" className={linkClass('/topics')} onClick={onClose}>
          <LayoutGrid className={icon} aria-hidden /> All courses
        </Link>
        {COURSE_SECTIONS.map(({ section, courses }) => (
          <div key={section}>
            <button
              className="flex items-center justify-between w-full px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-accent-subtle dark:hover:bg-accent-light/30 rounded-md"
              onClick={() => setExpandedSection(expandedSection === section ? null : section)}
              aria-expanded={expandedSection === section}
            >
              {section}
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedSection === section ? 'rotate-180' : ''}`} aria-hidden />
            </button>
            {expandedSection === section && courses.map(course => (
              <Link
                key={course.slug}
                href={course.href}
                className="block pl-7 pr-3 py-2.5 text-sm text-gray-800 dark:text-gray-200 hover:bg-accent-subtle dark:hover:bg-accent-light/30 rounded-md"
                onClick={onClose}
              >
                <span aria-hidden>{course.icon}</span> {course.name}
              </Link>
            ))}
          </div>
        ))}

        {/* Community */}
        <GroupLabel>Community</GroupLabel>
        <Link href="/leaderboard" className={linkClass('/leaderboard')} onClick={onClose}>
          <Trophy className="w-4 h-4 shrink-0 text-amber-600" aria-hidden /> Leaderboard
        </Link>
        <Link href="/squads" className={linkClass('/squads')} onClick={onClose}>
          <Users className={icon} aria-hidden /> Squads
        </Link>

        {/* About */}
        <GroupLabel>About</GroupLabel>
        {showForTeachers && (
          <Link href="/for-teachers" className={linkClass('/for-teachers')} onClick={onClose}>
            <GraduationCap className={icon} aria-hidden /> For Teachers
          </Link>
        )}
        {checkoutLive && (
          <Link href="/pricing" className={linkClass('/pricing')} onClick={onClose}>
            <CreditCard className={icon} aria-hidden /> Pricing
          </Link>
        )}
        <Link href="/help" className={linkClass('/help')} onClick={onClose}>
          <CircleHelp className={icon} aria-hidden /> Help &amp; getting started
        </Link>
        <Link href="/about" className={linkClass('/about')} onClick={onClose}>
          <Info className={icon} aria-hidden /> About
        </Link>
        <Link href="/contact" className={linkClass('/contact')} onClick={onClose}>
          <Mail className={icon} aria-hidden /> Contact
        </Link>

        {/* Account (signed in): one profile row, admin, sign out */}
        {session && (
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700 mt-3 space-y-1">
            <Link href="/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-accent-subtle dark:hover:bg-accent-light/30 rounded-md" onClick={onClose}>
              <AvatarDisplay avatarData={avatarData} size={36} className="ring-2 ring-accent dark:ring-accent-muted rounded-full" />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-gray-900 dark:text-white">{session.user?.name || session.user?.email}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Profile and settings</div>
              </div>
            </Link>
            {isAdmin && (
              <Link href="/admin" className="flex items-center gap-2 px-3 py-2 text-base font-medium text-red-700 dark:text-red-400 hover:bg-accent-subtle dark:hover:bg-accent-light/30 rounded-md" onClick={onClose}>
                <Shield className="w-4 h-4" aria-hidden /> Admin Panel
              </Link>
            )}
            <button
              onClick={() => { onClose(); signOut() }}
              className="flex w-full items-center gap-2 text-left px-3 py-2 text-base font-medium text-gray-800 dark:text-gray-200 hover:bg-accent-subtle dark:hover:bg-accent-light/30 rounded-md"
            >
              <LogOut className="w-4 h-4" aria-hidden /> Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
