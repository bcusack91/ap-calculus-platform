/**
 * What a share card may say, decided on the server (plan E2). The browser
 * names the RESULT (a match id, a challenge id, a diagnostic category, a topic
 * page) and never the words: subject labels come from our own catalog, and a
 * match or rank-up is read from the finished match itself. Anything a request
 * says about its own subject is used only to look up one of those labels.
 *
 * Diagnostic and quiz SCORES are still the browser's word: those results are
 * also available without an account, where the server has no attempt to read.
 * A card like that can only say how many were right on a named Study Mondo quiz.
 */
import { prisma } from '@/lib/prisma'
import { COMPETITIVE_COURSES } from '@/lib/competitive-catalog'
import { rankTierForMMR } from '@/lib/competitive-ranks'
import { isClassVocabSlug } from '@/lib/class-vocab-slug'
import { CHALLENGE_TOPIC_LABELS } from '@/lib/guest-challenge/topic-label'
import { CLASS_PLAN_COURSES, courseForCategory, diagnosticRouteForKey } from '@/lib/class-plan-config'

/** Most questions any quiz or exam on the site has. */
const MAX_TOTAL = 400
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,119}$/

export type ResolvedShare = { ok: true; input: Record<string, unknown> } | { ok: false; status: number; error: string }

const no = (status: number, error: string): ResolvedShare => ({ ok: false, status, error })

async function titleForSlug(slug: string): Promise<string | null> {
  if (!SLUG_RE.test(slug)) return null
  const topic = await prisma.topic.findUnique({ where: { slug }, select: { title: true } })
  if (topic?.title) return topic.title
  const course = await prisma.course.findUnique({ where: { slug }, select: { name: true } })
  return course?.name ?? null
}

/** A label we wrote for this competitive slug. Never the slug itself: a challenge's slug comes from a request. */
async function matchSubject(slug: string): Promise<string> {
  if (isClassVocabSlug(slug)) return 'Vocabulary'
  const listed = CHALLENGE_TOPIC_LABELS[slug] ?? COMPETITIVE_COURSES.find((c) => c.slug === slug)?.name
  return listed ?? (await titleForSlug(slug)) ?? 'Competitive'
}

/** Practice-exam names that are not a class-plan course label (key = normalized). */
const EXAM_LABELS: Record<string, string> = {
  'psat/nmsqt': 'PSAT/NMSQT',
  'organic chemistry 1': 'Organic Chemistry 1',
  'organic chemistry 2': 'Organic Chemistry 2',
  'ap computer science principles': 'AP Computer Science Principles',
  ...Object.fromEntries(CLASS_PLAN_COURSES.map((c) => [normalizeSubject(c.label), c.label])),
}

function normalizeSubject(s: string): string {
  return s.toLowerCase().replace(/[®.]/g, '').replace(/\s+/g, ' ').trim()
}

/** "AP® Biology Section I practice exam" → "AP Biology practice exam"; an unknown name → "Practice exam". */
export function examSubject(raw: unknown): string {
  const s = typeof raw === 'string' ? normalizeSubject(raw.slice(0, 120)) : ''
  const key = Object.keys(EXAM_LABELS)
    .filter((k) => s === k || s.startsWith(`${k} `))
    .sort((a, b) => b.length - a.length)[0]
  return key ? `${EXAM_LABELS[key]} practice exam` : 'Practice exam'
}

function scoreOf(body: Record<string, unknown>): { score: number; other: number } | null {
  const score = Math.round(Number(body.score))
  const other = Math.round(Number(body.other))
  if (!Number.isFinite(score) || !Number.isFinite(other) || score < 0 || other < 1 || score > other || other > MAX_TOTAL) return null
  return { score, other }
}

async function resolveMatch(body: Record<string, unknown>, userId: string): Promise<ResolvedShare> {
  if (typeof body.challengeId === 'string') {
    const c = await prisma.asyncChallenge.findUnique({
      where: { id: body.challengeId },
      select: { status: true, challengerId: true, recipientId: true, challengerScore: true, recipientScore: true, winnerId: true, topicSlug: true },
    })
    const mine = !!c && (c.challengerId === userId || c.recipientId === userId)
    if (!c || !mine || c.status !== 'COMPLETED' || c.recipientScore == null) return no(404, 'That result is not available to share.')
    const isChallenger = c.challengerId === userId
    return {
      ok: true,
      input: {
        kind: 'match',
        subject: await matchSubject(c.topicSlug),
        score: isChallenger ? c.challengerScore : c.recipientScore,
        other: isChallenger ? c.recipientScore : c.challengerScore,
        outcome: c.winnerId === null ? 'tie' : c.winnerId === userId ? 'win' : 'loss',
        path: '/competitive',
      },
    }
  }
  if (typeof body.matchId !== 'string') return no(400, 'Open the result again to share it.')
  const m = await prisma.competitiveMatch.findUnique({
    where: { id: body.matchId },
    select: {
      status: true, player1Id: true, player2Id: true, player1Score: true, player2Score: true, winnerId: true, topicSlug: true,
      player1MMRBefore: true, player1MMRAfter: true, player2MMRBefore: true, player2MMRAfter: true,
    },
  })
  if (!m || m.status !== 'COMPLETED' || (m.player1Id !== userId && m.player2Id !== userId)) {
    return no(404, 'That result is not available to share.')
  }
  const isP1 = m.player1Id === userId
  const subject = await matchSubject(m.topicSlug)
  if (body.kind === 'rank-up') {
    const before = rankTierForMMR(isP1 ? m.player1MMRBefore : m.player2MMRBefore)
    const after = rankTierForMMR(isP1 ? m.player1MMRAfter : m.player2MMRAfter)
    if (after.min <= before.min) return no(400, 'That match did not change your rank.')
    return { ok: true, input: { kind: 'rank-up', subject, extra: after.name, path: '/competitive' } }
  }
  return {
    ok: true,
    input: {
      kind: 'match',
      subject,
      score: isP1 ? m.player1Score : m.player2Score,
      other: isP1 ? m.player2Score : m.player1Score,
      outcome: m.winnerId === null ? 'tie' : m.winnerId === userId ? 'win' : 'loss',
      path: '/competitive',
    },
  }
}

/** Turn a share request into the fields buildPayload takes. No text from the request survives. */
export async function resolveShareInput(body: Record<string, unknown>, userId: string | null): Promise<ResolvedShare> {
  const courseSlug = typeof body.courseSlug === 'string' && SLUG_RE.test(body.courseSlug) ? body.courseSlug : undefined

  if (body.kind === 'match' || body.kind === 'rank-up') {
    if (!userId) return no(401, 'Sign in to share this result.')
    const r = await resolveMatch(body, userId)
    return r.ok ? { ok: true, input: { ...r.input, courseSlug } } : r
  }

  const score = scoreOf(body)
  if (!score) return no(400, 'Invalid share payload')

  if (body.kind === 'exit-quiz') {
    const path = typeof body.path === 'string' ? body.path : ''
    const topicSlug = /^\/topics\/([a-z0-9-]{1,120})\/interactive$/.exec(path)?.[1]
    const title = (topicSlug ? await titleForSlug(topicSlug) : null) ?? (courseSlug ? await titleForSlug(courseSlug) : null)
    return { ok: true, input: { kind: 'exit-quiz', subject: title ?? 'Practice', ...score, courseSlug, ...(title && topicSlug ? { path } : {}) } }
  }

  if (body.kind === 'diagnostic') {
    if (typeof body.category === 'string') {
      const course = courseForCategory(body.category)
      return {
        ok: true,
        input: {
          kind: 'diagnostic',
          subject: course?.label ?? 'Study Mondo',
          ...score,
          courseSlug: course?.courseSlug ?? courseSlug,
          ...(course ? { path: diagnosticRouteForKey(course.key) } : {}),
        },
      }
    }
    return { ok: true, input: { kind: 'diagnostic', subject: examSubject(body.subject), ...score, courseSlug } }
  }
  return no(400, 'Invalid share payload')
}
