import type { Metadata } from 'next'
import { toolMetadata } from '@/lib/tool-metadata'

export const metadata: Metadata = toolMetadata({
  title: "MCAT Study Schedules | Study Mondo",
  description: "Choose a dated MCAT study schedule: a 3-month intensive, 6-month comprehensive, or 12-month mastery schedule, with daily tasks.",
  path: "/mcat-study-plans",
})

export default function MCATStudyPlansLayout({ children }: { children: React.ReactNode }) {
  return children
}
