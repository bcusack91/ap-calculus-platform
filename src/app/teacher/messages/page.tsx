import type { Metadata } from 'next'
import TeacherInbox from '@/components/battles/TeacherInbox'

export const metadata: Metadata = { title: 'Teacher messages | Study Mondo', robots: { index: false, follow: false } }

/** W12 class battles between teachers. Middleware limits /teacher to TEACHER and ADMIN; the APIs re-check. */
export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 pb-12 pt-6 dark:bg-gray-950 sm:px-4">
      <TeacherInbox />
    </main>
  )
}
