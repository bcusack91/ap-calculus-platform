import type { AnsweredRecord, ProgressSteps } from '@/lib/video-lesson-core'
import type { WatchRange } from '@/lib/video-watch'

/**
 * One free module without an account (owner, 2026-12-04): a signed-out
 * visitor may work through Module 1 of ONE video lesson, the first they open.
 * Module 2, or any other lesson, asks for a free account.
 *
 * Nothing about a guest is stored on the server:
 *   - which lesson is their free one: a cookie the page reads (GUEST_LESSON_COOKIE);
 *   - their watch time and answers: localStorage in that browser.
 * When they create an account the lesson page sends that progress to
 * /api/video-lessons/<id>/guest-import, which re-grades the answers itself
 * and saves it, so Module 2 opens straight away.
 *
 * Client-safe: no keys here. A guest's answers are graded by
 * /api/video-lessons/<id>/guest-answer, for the free module's sections only.
 */
export const GUEST_LESSON_COOKIE = 'sm_guest_video'
const STORAGE_PREFIX = 'sm-guest-video:'

/** What the guest typed or chose, kept so the server can re-grade it on import. */
export type GuestRawAnswer = { chosenIndex?: number; values?: string[] }
export type GuestAnsweredRecord = AnsweredRecord & { first: GuestRawAnswer; last: GuestRawAnswer }
export type GuestClip = { ranges?: WatchRange[]; cardsDone?: string; answered?: Record<string, GuestAnsweredRecord> }
export type GuestLessonProgress = Record<string, GuestClip>

export const guestStorageKey = (lessonId: string) => `${STORAGE_PREFIX}${lessonId}`

export function readGuestLesson(lessonId: string): GuestLessonProgress {
  try {
    const raw = window.localStorage.getItem(guestStorageKey(lessonId))
    const parsed = raw ? (JSON.parse(raw) as unknown) : null
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as GuestLessonProgress) : {}
  } catch {
    return {}
  }
}

export function hasGuestLesson(lessonId: string): boolean {
  try {
    return window.localStorage.getItem(guestStorageKey(lessonId)) !== null
  } catch {
    return false
  }
}

function write(lessonId: string, next: GuestLessonProgress) {
  try {
    window.localStorage.setItem(guestStorageKey(lessonId), JSON.stringify(next))
  } catch {
    // Storage full or blocked: the guest keeps playing; progress lasts for this page only.
  }
}

export function clearGuestLesson(lessonId: string) {
  try {
    window.localStorage.removeItem(guestStorageKey(lessonId))
  } catch {
    // nothing to clear
  }
}

/** Save the guest's watch time (and finished flashcard runs) for the clips given. */
export function saveGuestWatch(lessonId: string, ranges: Record<string, WatchRange[]>, cardsDone: ReadonlySet<string>) {
  const next = readGuestLesson(lessonId)
  for (const [clipId, r] of Object.entries(ranges)) {
    if (r.length > 0) next[clipId] = { ...next[clipId], ranges: r }
  }
  for (const clipId of cardsDone) {
    if (!next[clipId]?.cardsDone) next[clipId] = { ...next[clipId], cardsDone: new Date().toISOString() }
  }
  write(lessonId, next)
}

/** Save one graded answer. The first try's parts and raw answer are kept when the question is answered again. */
export function saveGuestAnswer(
  lessonId: string,
  clipId: string,
  questionIndex: number,
  graded: { correct: boolean; parts?: boolean[] },
  raw: GuestRawAnswer,
): GuestAnsweredRecord {
  const next = readGuestLesson(lessonId)
  const before = next[clipId]?.answered?.[String(questionIndex)]
  const record: GuestAnsweredRecord = {
    correct: before ? before.correct || graded.correct : graded.correct,
    at: new Date().toISOString(),
    attempts: (before?.attempts ?? 0) + 1,
    ...(graded.parts ? { parts: graded.parts } : {}),
    ...(before ? { firstParts: before.firstParts ?? before.parts } : {}),
    first: before?.first ?? raw,
    last: raw,
  }
  if (!record.firstParts) delete record.firstParts
  next[clipId] = { ...next[clipId], answered: { ...next[clipId]?.answered, [String(questionIndex)]: record } }
  write(lessonId, next)
  return record
}

/** The stored progress in the player's shape. */
export function guestProgressSteps(stored: GuestLessonProgress): ProgressSteps {
  return stored as ProgressSteps
}

/** Remember the guest's free lesson (first one opened wins; a year). */
export function rememberGuestLesson(lessonId: string) {
  if (document.cookie.split('; ').some((c) => c.startsWith(`${GUEST_LESSON_COOKIE}=`))) return
  document.cookie = `${GUEST_LESSON_COOKIE}=${encodeURIComponent(lessonId)}; path=/; max-age=31536000; samesite=lax`
}

export function forgetGuestLesson() {
  document.cookie = `${GUEST_LESSON_COOKIE}=; path=/; max-age=0; samesite=lax`
}
