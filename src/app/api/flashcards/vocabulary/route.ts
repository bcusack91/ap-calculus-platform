import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { VOCAB_STARTER_WORDS, VOCAB_WORDS_PER_TOPIC, vocabProgressFor } from '@/lib/sat-vocab-release'

/** GET: the signed-in student's SAT vocabulary progress (src/lib/sat-vocab-release.ts). */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const progress = await vocabProgressFor(session.user.id)
  return NextResponse.json({ ...progress, perTopic: VOCAB_WORDS_PER_TOPIC, starter: VOCAB_STARTER_WORDS })
}
