import type { Metadata } from 'next'
import ToolsPageClient from '@/components/dashboard/ToolsPageClient'

export const metadata: Metadata = {
  title: 'Study tools | StudyMondo',
  description: 'Your study schedules, weekly challenges, saved lessons, notes and focus timer.',
  robots: { index: false, follow: false },
}

export default function ToolsPage() {
  return <ToolsPageClient />
}
