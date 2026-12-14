import { permanentRedirect } from 'next/navigation'

/** Study Groups were replaced by Squads (owner decision 2026-12-14). */
export default function StudyGroupsPage() {
  permanentRedirect('/squads')
}
