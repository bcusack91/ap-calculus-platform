import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/rate-limit-v2'
import { checkAlias, containsOwnLastName, normalizeAliasKey, tidyAlias } from '@/lib/name-moderation'
import { nameChangeRequired, studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

/**
 * Set or clear the signed-in user's alias (the name other students see).
 *
 * POST   { alias }  -> checkAlias (child-appropriate, one word, no contact
 *                      details or staff impersonation), must not contain the
 *                      student's own last name, unique (case-insensitive via
 *                      aliasKey). Passing aliases are auto-approved.
 * DELETE            -> remove the alias; others see the first name again.
 *
 * Rate-limited per user so the filter can't be probed word by word.
 */
const aliasLimiter = rateLimit({ maxRequests: 10, windowMs: 10 * 60 * 1000, prefix: 'alias' })

async function statusFor(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: PUBLIC_NAME_SELECT })
  return {
    alias: user?.alias ?? null,
    aliasStatus: user?.aliasStatus ?? 'NONE',
    publicName: studentPublicName(user),
    nameChange: nameChangeRequired(user),
  }
}

export async function POST(req: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { success } = await aliasLimiter.check(userId)
  if (!success) {
    return NextResponse.json({ error: 'Too many tries. Please wait a few minutes.' }, { status: 429 })
  }

  const body = (await req.json().catch(() => null)) as { alias?: unknown } | null
  const alias = tidyAlias(typeof body?.alias === 'string' ? body.alias : '')
  const check = checkAlias(alias)
  if (!check.ok) return NextResponse.json({ error: check.reason }, { status: 400 })

  const me = await prisma.user.findUnique({ where: { id: userId }, select: { name: true } })
  if (containsOwnLastName(alias, me?.name)) {
    return NextResponse.json(
      { error: "Your alias can't include your last name. Others should never see it." },
      { status: 400 },
    )
  }

  const aliasKey = normalizeAliasKey(alias)
  const taken = await prisma.user.findFirst({
    where: { aliasKey, NOT: { id: userId } },
    select: { id: true },
  })
  if (taken) return NextResponse.json({ error: 'That alias is taken. Try another.' }, { status: 409 })

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { alias, aliasKey, aliasStatus: 'APPROVED' },
    })
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      return NextResponse.json({ error: 'That alias is taken. Try another.' }, { status: 409 })
    }
    throw err
  }
  return NextResponse.json(await statusFor(userId))
}

export async function DELETE() {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await prisma.user.update({
    where: { id: userId },
    data: { alias: null, aliasKey: null, aliasStatus: 'NONE' },
  })
  return NextResponse.json(await statusFor(userId))
}
