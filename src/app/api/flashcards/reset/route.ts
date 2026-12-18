import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { getActiveStudyContext } from '@/lib/study-context'
import {
  ALL_SUBJECTS,
  DECK_RESET_MODES,
  type DeckResetMode,
  deckResetSubjects,
  defaultResetSubject,
  isDeckResetConfirmed,
  resetFlashcardDeck,
} from '@/lib/flashcard-deck-reset'

/**
 * "Reset deck" on /flashcards/review (src/lib/flashcard-deck-reset.ts).
 *
 * GET  — the subjects the student holds cards in, and the one their current
 *        deck is about (null for Personal and class decks).
 * POST — { courseSlug: '' (every subject) | <course slug>, mode: 'empty' | 'fresh',
 *        confirm: 'reset' }. The typed word is checked here as well as in the
 *        page, so nothing resets without it.
 */

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id
  const [subjects, activeContext] = await Promise.all([deckResetSubjects(userId), getActiveStudyContext(userId)])
  return NextResponse.json({ subjects, defaultSubject: defaultResetSubject(activeContext, subjects) })
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id
  const body = (await req.json().catch(() => null)) as { courseSlug?: unknown; mode?: unknown; confirm?: unknown } | null

  if (!isDeckResetConfirmed(typeof body?.confirm === 'string' ? body.confirm : '')) {
    return NextResponse.json({ error: 'Type reset to confirm.' }, { status: 400 })
  }
  const mode = body?.mode
  if (typeof mode !== 'string' || !DECK_RESET_MODES.includes(mode as DeckResetMode)) {
    return NextResponse.json({ error: 'Choose how to reset your deck.' }, { status: 400 })
  }
  const courseSlug = body?.courseSlug
  if (typeof courseSlug !== 'string') {
    return NextResponse.json({ error: 'Choose a subject to reset.' }, { status: 400 })
  }
  if (courseSlug !== ALL_SUBJECTS) {
    const subjects = await deckResetSubjects(userId)
    if (!subjects.some((s) => s.courseSlug === courseSlug)) {
      return NextResponse.json({ error: 'You have no cards in that subject.' }, { status: 400 })
    }
  }

  try {
    const result = await resetFlashcardDeck(userId, courseSlug, mode as DeckResetMode)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[flashcards/reset] failed:', err)
    return NextResponse.json({ error: 'The reset did not go through. Nothing was changed. Please try again.' }, { status: 500 })
  }
}
