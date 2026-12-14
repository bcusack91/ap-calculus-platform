import type { Metadata } from 'next'
import TeacherThreadView from '@/components/battles/TeacherThreadView'

export const metadata: Metadata = { title: 'Conversation | Study Mondo', robots: { index: false, follow: false } }

/** One teacher-to-teacher thread. The API returns it only to its two teachers. */
export default async function Page({ params }: { params: Promise<{ threadId: string }> }) {
  const { threadId } = await params
  return (
    <main className="min-h-screen bg-gray-50 px-3 pb-12 pt-6 dark:bg-gray-950 sm:px-4">
      <TeacherThreadView threadId={threadId} />
    </main>
  )
}
