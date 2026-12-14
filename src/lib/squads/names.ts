/**
 * Peer-visible names inside squads.
 *
 * Squad members are other students, so every name goes through
 * studentPublicName (approved alias, else first name only; under-13 shows
 * "Student"). Never send a full name, email or photo to a squadmate.
 * The forced-rename gate is requirePlayableName (src/lib/name-gate-server.ts),
 * called by the create and join routes.
 */
import { PUBLIC_NAME_SELECT, studentPublicName, type PublicNameFields } from '@/lib/display-name'

export const SQUAD_NAME_SELECT = PUBLIC_NAME_SELECT

export function squadMemberName(u: PublicNameFields | null | undefined): string {
  return studentPublicName(u, 'Student')
}
