import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { hasPartPassage, partPassageHref } from '@/lib/part-passage'
import { loadPartPassage } from '@/lib/part-passage-server'
import { hasPartFrq, partFrqHref } from '@/lib/part-frq'
import { loadPartFrq } from '@/lib/part-frq-server'
import { partFrqPoints } from '@/data/ap-physics-2-frq/part-frqs'

/**
 * GET /api/part-passage/status?topicSlug=…
 * Whether this topic has an end-of-part practice passage (MCAT) or an
 * end-of-lesson free-response question (AP) for the student, and if one is
 * waiting. Carries the title only, never the questions or the key.
 */
export async function GET(request: NextRequest) {
  const topicSlug = request.nextUrl.searchParams.get('topicSlug') ?? ''
  const frq = !!topicSlug && hasPartFrq(topicSlug)
  if (!topicSlug || (!frq && !hasPartPassage(topicSlug))) return NextResponse.json({ state: 'none' })
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ state: 'none' })
  if (frq) {
    // AP lesson: a free-response question closes it.
    const { choice } = await loadPartFrq(session.user.id, topicSlug)
    if (choice.state === 'none') return NextResponse.json({ state: 'none' })
    return NextResponse.json({
      kind: 'frq',
      state: choice.state,
      title: choice.passage.title,
      points: partFrqPoints(choice.passage),
      minutes: choice.passage.minutes,
      repeat: choice.state === 'ready' ? choice.repeat : false,
      href: partFrqHref(topicSlug),
    })
  }
  const { choice } = await loadPartPassage(session.user.id, topicSlug)
  if (choice.state === 'none') return NextResponse.json({ state: 'none' })
  return NextResponse.json({
    kind: 'passage',
    state: choice.state,
    title: choice.passage.title,
    questions: choice.passage.questions.length,
    repeat: choice.state === 'ready' ? choice.repeat : false,
    href: partPassageHref(topicSlug),
  })
}
