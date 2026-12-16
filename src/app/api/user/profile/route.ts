import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { apiMutationLimiter } from '@/lib/rate-limit-v2'
import { checkName, isInappropriate } from '@/lib/name-moderation'
import { nameChangeRequired, studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'

/**
 * The signed-in user's own profile basics (own-account view: the full name is
 * shown only to its owner here).
 *
 * GET   -> { firstName, lastName, email, alias, aliasStatus, publicName,
 *            nameChange: { required, reason? }, hasPassword, hideFromRankings,
 *            emailOptIn, isUnder13 }
 * PATCH { firstName?, lastName?, hideFromRankings?, emailOptIn? }
 *   - firstName must pass the name filter (others see it when there is no alias);
 *   - lastName is private (only the student's own teacher sees it): shape,
 *     length and unambiguous abuse only;
 *   - emailOptIn mirrors EmailSubscriber.unsubscribed, the opt-out every
 *     reminder/digest cron already honours.
 */

const LAST_NAME_MAX = 40
const LAST_NAME_RE = /^[\p{L}\p{M} .'’-]*$/u

function splitName(name: string | null | undefined): { firstName: string; lastName: string } {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return { firstName: '', lastName: '' }
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') }
}

async function emailOptInFor(email: string | null | undefined): Promise<boolean> {
  if (!email) return false
  const sub = await prisma.emailSubscriber.findUnique({ where: { email }, select: { unsubscribed: true } })
  return !sub?.unsubscribed
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { ...PUBLIC_NAME_SELECT, email: true, password: true, hideFromRankings: true },
  })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { firstName, lastName } = splitName(user.name)
  const year = new Date().getFullYear()
  return NextResponse.json({
    firstName,
    lastName,
    email: user.email,
    alias: user.alias,
    aliasStatus: user.aliasStatus,
    publicName: studentPublicName(user),
    nameChange: nameChangeRequired(user),
    hasPassword: !!user.password,
    hideFromRankings: user.hideFromRankings,
    emailOptIn: await emailOptInFor(user.email),
    isUnder13: user.birthYear != null && year - user.birthYear < 13,
  })
}

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { success } = await apiMutationLimiter.check(`profile:${session.user.id}`)
  if (!success) return NextResponse.json({ error: 'Too many changes. Please wait a minute.' }, { status: 429 })

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true },
  })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const data: { name?: string; nameFlagged?: boolean; hideFromRankings?: boolean } = {}

  if (body.firstName !== undefined || body.lastName !== undefined) {
    const current = splitName(user.name)
    const first =
      body.firstName !== undefined ? String(body.firstName ?? '').trim().replace(/\s+/g, ' ') : current.firstName
    const last =
      body.lastName !== undefined ? String(body.lastName ?? '').trim().replace(/\s+/g, ' ') : current.lastName
    if (!first) return NextResponse.json({ error: 'Please enter a first name.' }, { status: 400 })
    if (/\s/.test(first)) {
      return NextResponse.json(
        { error: 'Please enter one first name. Others see only this name.' },
        { status: 400 },
      )
    }
    const check = checkName(first, { kind: 'firstName' })
    if (!check.ok) return NextResponse.json({ error: check.reason, field: 'firstName' }, { status: 400 })
    if (last.length > LAST_NAME_MAX || !LAST_NAME_RE.test(last)) {
      return NextResponse.json(
        { error: 'Last names can use letters, spaces, apostrophes and "-" only.', field: 'lastName' },
        { status: 400 },
      )
    }
    if (last && isInappropriate(last, 'lastName')) {
      return NextResponse.json({ error: 'Please enter your real last name.', field: 'lastName' }, { status: 400 })
    }
    data.name = last ? `${first} ${last}` : first
    // A clean new first name clears a name flag (aliases are flagged separately).
    data.nameFlagged = false
  }

  if (body.hideFromRankings !== undefined) {
    if (typeof body.hideFromRankings !== 'boolean') {
      return NextResponse.json({ error: 'Invalid hideFromRankings' }, { status: 400 })
    }
    data.hideFromRankings = body.hideFromRankings
  }

  if (Object.keys(data).length > 0) {
    await prisma.user.update({ where: { id: session.user.id }, data })
  }

  if (body.emailOptIn !== undefined) {
    if (typeof body.emailOptIn !== 'boolean') {
      return NextResponse.json({ error: 'Invalid emailOptIn' }, { status: 400 })
    }
    if (user.email) {
      if (body.emailOptIn) {
        // Opting back in only clears an existing opt-out; it never creates a
        // marketing-list row.
        await prisma.emailSubscriber.updateMany({
          where: { email: user.email },
          data: { unsubscribed: false },
        })
      } else {
        await prisma.emailSubscriber.upsert({
          where: { email: user.email },
          update: { unsubscribed: true },
          create: { email: user.email, source: 'profile', unsubscribed: true },
        })
      }
    }
  }

  return GET()
}
