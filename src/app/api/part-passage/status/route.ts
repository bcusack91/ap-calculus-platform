import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { hasPartPassage, partPassageHref } from '@/lib/part-passage'
import { loadPartPassage } from '@/lib/part-passage-server'

/**
 * GET /api/part-passage/status?topicSlug=…
 * Whether this topic has an end-of-part practice passage for the student, and
 * if one is waiting. Carries the title only, never the questions or the key.
 */
export async function GET(request: NextRequest) {
  const topicSlug = request.nextUrl.searchParams.get('topicSlug') ?? ''
  if (!topicSlug || !hasPartPassage(topicSlug)) return NextResponse.json({ state: 'none' })
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ state: 'none' })
  const { choice } = await loadPartPassage(session.user.id, topicSlug)
  if (choice.state === 'none') return NextResponse.json({ state: 'none' })
  return NextResponse.json({
    state: choice.state,
    title: choice.passage.title,
    questions: choice.passage.questions.length,
    repeat: choice.state === 'ready' ? choice.repeat : false,
    href: partPassageHref(topicSlug),
  })
}
