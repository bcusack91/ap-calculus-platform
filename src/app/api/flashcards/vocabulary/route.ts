import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { vocabProgressFor } from '@/lib/vocab-release'

/** GET: the signed-in student's vocabulary progress, one entry per word deck they study (src/lib/vocab-release.ts). */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({ decks: await vocabProgressFor(session.user.id) })
}
