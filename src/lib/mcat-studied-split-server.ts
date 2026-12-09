/**
 * Loads what the "On topics you've studied" split needs from the database
 * (exit-quiz attempts and MASTERED progress) and computes it for one or many
 * MCAT diagnostics. The pure rules live in src/lib/mcat-studied-split.ts.
 */
import { prisma } from '@/lib/prisma'
import { computeStudiedSplit, reviewOf, studiedFlags, studiedTopicsAt, type ClearAttempt, type StudiedSplit } from '@/lib/mcat-studied-split'

export type SplitDiagnostic = { id: string; userId: string; results: unknown; createdAt: Date }

export type ClearingHistory = { attempts: ClearAttempt[]; mastered: string[] }

/** Each student's MCAT exit-quiz attempts and MASTERED topics. */
export async function clearingHistory(userIds: string[]): Promise<Map<string, ClearingHistory>> {
  const out = new Map<string, ClearingHistory>(userIds.map((id) => [id, { attempts: [], mastered: [] }]))
  if (userIds.length === 0) return out
  const [attempts, mastered] = await Promise.all([
    prisma.exitQuizAttempt.findMany({
      where: { userId: { in: userIds }, topicSlug: { startsWith: 'mcat-' } },
      select: { userId: true, topicSlug: true, score: true, totalQuestions: true, completedAt: true },
    }),
    prisma.topicProgress.findMany({
      where: { userId: { in: userIds }, status: 'MASTERED', topic: { slug: { startsWith: 'mcat-' } } },
      select: { userId: true, topic: { select: { slug: true } } },
    }),
  ])
  for (const a of attempts) out.get(a.userId)?.attempts.push(a)
  for (const m of mastered) out.get(m.userId)?.mastered.push(m.topic.slug)
  return out
}

/** Split per diagnostic id; diagnostics without a stored review are left out. */
export async function studiedSplitsFor(diagnostics: SplitDiagnostic[]): Promise<Map<string, StudiedSplit>> {
  const out = new Map<string, StudiedSplit>()
  const withReview = diagnostics.flatMap((d) => {
    const review = reviewOf(d.results)
    return review ? [{ ...d, review }] : []
  })
  if (withReview.length === 0) return out

  const history = await clearingHistory([...new Set(withReview.map((d) => d.userId))])
  for (const d of withReview) {
    const h = history.get(d.userId)!
    out.set(d.id, computeStudiedSplit(d.review.questions, d.review.answers, studiedTopicsAt(h.attempts, d.createdAt, h.mastered)))
  }
  return out
}

/** Split for one diagnostic, or null when it has no stored review. */
export async function studiedSplitFor(diagnostic: SplitDiagnostic): Promise<StudiedSplit | null> {
  return (await studiedSplitsFor([diagnostic])).get(diagnostic.id) ?? null
}

/** Split plus a per-question studied flag (by question position), for the review page filter. */
export async function studiedReviewFor(
  diagnostic: SplitDiagnostic,
): Promise<{ split: StudiedSplit; flags: (boolean | null)[] } | null> {
  const review = reviewOf(diagnostic.results)
  if (!review) return null
  const h = (await clearingHistory([diagnostic.userId])).get(diagnostic.userId)!
  const studied = studiedTopicsAt(h.attempts, diagnostic.createdAt, h.mastered)
  return { split: computeStudiedSplit(review.questions, review.answers, studied), flags: studiedFlags(review.questions, studied) }
}
