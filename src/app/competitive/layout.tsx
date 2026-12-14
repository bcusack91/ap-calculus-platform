import type { Metadata } from 'next'
import { toolMetadata } from '@/lib/tool-metadata'
import NameChangeGate from '@/components/NameChangeGate'

export const metadata: Metadata = toolMetadata({
  title: "Competitive Mode | Study Mondo",
  description: "Challenge yourself in competitive quizzes across math and science topics.",
  path: "/competitive",
})

export default function CompetitiveLayout({ children }: { children: React.ReactNode }) {
  // W3: blocks play until a student with a flagged or inappropriate public
  // name chooses a new one (the APIs enforce it too: NAME_CHANGE_REQUIRED).
  return (
    <>
      <NameChangeGate />
      {children}
    </>
  )
}
