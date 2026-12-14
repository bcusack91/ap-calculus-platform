import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { ensureGuestKeyHash } from '@/lib/guest-challenge/server'
import { GUEST_PLAYS_PER_IP_PER_HOUR, MAX_GUEST_PLAYS_PER_CHALLENGE } from '@/lib/guest-challenge/core'

const guestStartLimiter = rateLimit({ maxRequests: GUEST_PLAYS_PER_IP_PER_HOUR, windowMs: 60 * 60 * 1000, prefix: 'guest_challenge_start' })

/**
 * POST /api/guest-challenge/[id]/start   (no account)
 * Starts (or resumes) this browser's guest play of a challenge link and
 * returns the challenger's exact question set. One play per browser per
 * challenge; the clock starts on the server so a refresh cannot reset it.
 * Rate limited per IP. Nothing personal is stored (src/lib/guest-challenge).
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  if (session?.user?.id) {
    return NextResponse.json({ error: 'You are signed in: play from the challenge page.', code: 'SIGNED_IN' }, { status: 409 })
  }

  const c = await prisma.asyncChallenge.findUnique({
    where: { id },
    select: { id: true, status: true, expiresAt: true, recipientId: true, questions: true, timeLimit: true, questionCount: true },
  })
  if (!c) return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
  const expired = c.status === 'EXPIRED' || new Date() > c.expiresAt
  if (expired) return NextResponse.json({ error: 'This challenge has expired.' }, { status: 410 })
  if (c.status === 'CHALLENGER_PLAYING') {
    return NextResponse.json({ error: 'Your friend has not finished their round yet. Try again in a few minutes.' }, { status: 409 })
  }
  if (c.recipientId !== null && c.status !== 'COMPLETED') {
    return NextResponse.json({ error: 'This challenge was sent to one player. Sign in to see it.', code: 'RESERVED' }, { status: 403 })
  }

  const keyHash = await ensureGuestKeyHash()
  const existing = await prisma.guestChallengePlay.findUnique({
    where: { challengeId_guestKeyHash: { challengeId: id, guestKeyHash: keyHash } },
  })
  if (existing?.finishedAt) {
    return NextResponse.json({ error: 'You already played this challenge.', code: 'ALREADY_PLAYED' }, { status: 409 })
  }

  let startedAt: Date
  if (existing) {
    startedAt = existing.startedAt
  } else {
    const { success } = await guestStartLimiter.check(getClientIp(request))
    if (!success) {
      return NextResponse.json({ error: 'Too many guest games from this network. Create a free account to keep playing.' }, { status: 429 })
    }
    const count = await prisma.guestChallengePlay.count({ where: { challengeId: id } })
    if (count >= MAX_GUEST_PLAYS_PER_CHALLENGE) {
      return NextResponse.json({ error: 'This link has had a lot of guest players. Create a free account to play it.' }, { status: 429 })
    }
    const row = await prisma.guestChallengePlay.upsert({
      where: { challengeId_guestKeyHash: { challengeId: id, guestKeyHash: keyHash } },
      create: { challengeId: id, guestKeyHash: keyHash },
      update: {},
    })
    startedAt = row.startedAt
  }

  const elapsedSec = Math.floor((Date.now() - startedAt.getTime()) / 1000)
  return NextResponse.json(
    {
      questions: c.questions,
      timeLimit: c.timeLimit,
      questionCount: c.questionCount,
      startedAt: startedAt.toISOString(),
      remaining: Math.max(0, c.timeLimit - elapsedSec),
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
