import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getPublicAppUrl } from '@/lib/public-url'
import { PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { buildPayload, shareDisplayName, shareText } from '@/lib/share/core'
import { makeShareToken } from '@/lib/share/token'
import { courseForCategory } from '@/lib/class-plan-config'
import { getDiagnosticLabel, parseCategoryAndForm } from '@/lib/diagnostic-challenge-utils'

/**
 * POST /api/share/result
 *   { kind: 'match'|'diagnostic'|'exit-quiz'|'rank-up', subject, score, other,
 *     outcome?, extra?, courseSlug?, path? }
 * → { url, text }
 *
 * Mints a signed share link whose preview card names the SHARER only, by
 * public name (alias, else first name) and never under 13 (src/lib/share/core.ts).
 * The name always comes from the session, never from the request.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })

  const session = await auth()
  let name: string | null = null
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { ...PUBLIC_NAME_SELECT, isDemo: true },
    })
    name = shareDisplayName(user)
  }

  // Diagnostics send their category ('ap-bio-diagnostic-3'); the label,
  // colours and "take it too" link are resolved here.
  if (body.kind === 'diagnostic' && typeof body.category === 'string') {
    // 'ap-bio-diagnostic-3' (v1 form) or 'ap-bio-diagnostic-v2' (v2 bank) → 'ap-bio-diagnostic'
    const base = (parseCategoryAndForm(body.category)?.baseCategory ?? body.category).replace(/-v\d+$/, '')
    const course = courseForCategory(base)
    body.subject = body.subject || course?.label || getDiagnosticLabel(base.replace(/-diagnostic$/, ''))
    if (course?.courseSlug && !body.courseSlug) body.courseSlug = course.courseSlug
    if (!body.path && /^[a-z0-9-]+$/.test(base)) body.path = `/${base}`
  }

  const payload = buildPayload(body, name)
  if (!payload) return NextResponse.json({ error: 'Invalid share payload' }, { status: 400 })
  const token = makeShareToken(payload)
  if (!token) return NextResponse.json({ error: 'Sharing is not configured' }, { status: 503 })

  const origin = process.env.NODE_ENV === 'production' ? getPublicAppUrl() : new URL(request.url).origin
  return NextResponse.json({ url: `${origin}/share/${token}`, text: shareText(payload) })
}
