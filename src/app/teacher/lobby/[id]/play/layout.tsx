import NameChangeGate from '@/components/NameChangeGate'

/** W3: students in a class race must have an appropriate display name first. */
export default function TeacherLobbyPlayLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NameChangeGate />
      {children}
    </>
  )
}
