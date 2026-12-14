import { redirect } from 'next/navigation'

/**
 * The old "Class games" lobby list. Live games, scheduled games, ranked class
 * matches and game practice now share one area (Plan G3), so this route
 * forwards there. Individual games keep their /teacher/lobby/[id] pages.
 */
export default function TeacherLobbyRedirect() {
  redirect('/teacher/games')
}
