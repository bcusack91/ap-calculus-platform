'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { FlaskConical } from 'lucide-react'

/** Where a teacher lands to build and open their demo class (src/app/teacher/page.tsx handles ?demo=1). */
export const DEMO_CLASS_PATH = '/teacher?demo=1'

/**
 * "Try the demo class" (Plan G5). Signed out: teacher sign-up, then straight
 * into the demo class. A teacher: straight into it. Signed in but not a
 * teacher yet: down to the activation step on this page first.
 */
export default function TryDemoCTA({ variant = 'light' }: { variant?: 'light' | 'solid' }) {
  const { data: session, status } = useSession()
  const role = session?.user?.role
  const isTeacher = role === 'TEACHER' || role === 'ADMIN'
  const href = !session
    ? `/auth/signup?role=teacher&callbackUrl=${encodeURIComponent(DEMO_CLASS_PATH)}`
    : isTeacher
      ? DEMO_CLASS_PATH
      : '#activate'
  const cls =
    variant === 'light'
      ? 'bg-white text-accent-dark hover:bg-white/90'
      : 'bg-accent text-accent-foreground hover:bg-accent-hover'
  return (
    <div className="inline-flex flex-col items-center gap-2">
      <Link
        href={href}
        aria-busy={status === 'loading'}
        className={`inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-bold shadow-lg transition-colors ${cls}`}
      >
        <FlaskConical className="h-5 w-5" aria-hidden /> Try the demo class
      </Link>
      {session && !isTeacher && (
        <p className={`text-sm ${variant === 'light' ? 'text-white/90' : 'text-muted-foreground'}`}>
          Turn on teacher features first (below), then open the demo class from your dashboard.
        </p>
      )}
    </div>
  )
}
