import type { Metadata } from 'next'
import NameChangeGate from '@/components/NameChangeGate'

export const metadata: Metadata = {
  title: 'Squads | Study Mondo',
  description: 'Study with a small squad of friends: a shared weekly goal, a group streak and cheers.',
  robots: { index: false, follow: false },
}

export default function SquadsLayout({ children }: { children: React.ReactNode }) {
  // Squad names are peer-visible: a student with a flagged or inappropriate
  // public name picks a new one first (create/join also return NAME_CHANGE_REQUIRED).
  return (
    <>
      <NameChangeGate />
      {children}
    </>
  )
}
