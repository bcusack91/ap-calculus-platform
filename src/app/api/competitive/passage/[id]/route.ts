import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { publicCompetitivePassage } from '@/lib/mcat-passage-match'

/**
 * GET /api/competitive/passage/[id]
 * The reading side of a passage-mode match: title, text and data table. Never
 * the questions' keys or explanations (those stay with the match routes).
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Sign in to play.' }, { status: 401 })
  const { id } = await params
  const passage = publicCompetitivePassage(id)
  if (!passage) return NextResponse.json({ error: 'Passage not found.' }, { status: 404 })
  return NextResponse.json({ passage }, { headers: { 'Cache-Control': 'private, max-age=3600' } })
}
