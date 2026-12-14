'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Send } from 'lucide-react'
import QuickAssign from '@/components/teacher/QuickAssign'

/**
 * "Assign this" on a topic page (Plan G2). Renders nothing unless the viewer
 * is a teacher (or admin), so the statically rendered topic page stays the
 * same for everyone else. Opens the class picker, then the assignment dialog
 * pre-filled with this topic as a lesson.
 */
export default function AssignThisTopic({
  topicSlug,
  topicTitle,
  className = '',
}: {
  topicSlug: string
  topicTitle: string
  className?: string
}) {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const role = session?.user?.role
  if (role !== 'TEACHER' && role !== 'ADMIN') return null
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold text-accent-dark shadow hover:bg-white dark:bg-gray-800 dark:text-accent-muted dark:hover:bg-gray-700 ${className}`}
      >
        <Send className="h-4 w-4" aria-hidden /> Assign this
      </button>
      {open && (
        <QuickAssign
          open={open}
          onClose={() => setOpen(false)}
          preset={{ type: 'INTERACTIVE_LESSON', topicSlugs: [topicSlug], title: topicTitle }}
        />
      )}
    </>
  )
}
