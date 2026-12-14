import { prisma } from '@/lib/prisma'
import { mcatCreditSlugs } from '@/lib/mcat-topic-split'
import { satCreditSlugs } from '@/lib/sat-topic-split'
import { actCreditSlugs } from '@/lib/act-topic-split'
import { classDecksForTopic, getActiveStudyContext, studentClassDecks, unlockTargetContexts } from '@/lib/study-context'

/**
 * Put every card a student already holds into every deck it belongs in
 * (owner, 2026-12-07): Personal, the card's subject deck, and each class deck
 * that teaches or presented its topic (unlockTargetContexts). An unlock only
 * files cards in the decks that exist at that moment, so a student who joins
 * a class afterwards, or whose cards were earned under the older rules, would
 * find that deck empty. Run when a student joins a class or switches deck.
 *
 * A copy starts from the student's furthest-along copy of the card (most
 * reviews), so a card they know is not served as new again. Only ever adds
 * rows. Returns how many were added per deck.
 */
export async function syncStudentDecks(userId: string, opts: { dryRun?: boolean } = {}): Promise<Record<string, number>> {
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId },
    select: {
      flashcardId: true, context: true, easeFactor: true, interval: true, isMinuteInterval: true, repetitions: true,
      nextReview: true, lastReviewed: true, reviewCount: true, fsrsStability: true, fsrsDifficulty: true,
      flashcard: { select: { topic: { select: { slug: true, category: { select: { course: { select: { slug: true } } } } } } } },
    },
  })
  if (rows.length === 0) return {}
  const [activeContext, classes] = await Promise.all([getActiveStudyContext(userId), studentClassDecks(userId)])

  const byCard = new Map<string, typeof rows>()
  for (const r of rows) byCard.set(r.flashcardId, [...(byCard.get(r.flashcardId) ?? []), r])
  const targetsOfTopic = new Map<string, string[]>()
  const add: Record<string, (typeof rows)[number][]> = {}
  for (const [, copies] of byCard) {
    const topic = copies[0].flashcard.topic
    const courseSlug = topic.category?.course?.slug ?? null
    let targets = targetsOfTopic.get(topic.slug)
    if (!targets) {
      const slugs = [...new Set([...mcatCreditSlugs(topic.slug), ...satCreditSlugs(topic.slug), ...actCreditSlugs(topic.slug)])]
      // The active deck is not a reason here: it is a reason for cards earned
      // while it is active, not for every card the student has ever earned.
      targets = unlockTargetContexts({ activeContext: 'personal', topicCourseSlug: courseSlug, classContexts: classDecksForTopic(classes, courseSlug, slugs) })
      targetsOfTopic.set(topic.slug, targets)
    }
    const have = new Set(copies.map((c) => c.context))
    const best = [...copies].sort((a, b) => b.reviewCount - a.reviewCount || b.lastReviewed.getTime() - a.lastReviewed.getTime())[0]
    for (const ctx of targets) if (!have.has(ctx)) (add[ctx] ??= []).push(best)
  }
  void activeContext
  const added: Record<string, number> = {}
  for (const [context, list] of Object.entries(add)) {
    added[context] = list.length
    if (opts.dryRun) continue
    for (let i = 0; i < list.length; i += 500) {
      await prisma.flashcardProgress.createMany({
        data: list.slice(i, i + 500).map((r) => ({
          userId, flashcardId: r.flashcardId, context,
          easeFactor: r.easeFactor, interval: r.interval, isMinuteInterval: r.isMinuteInterval, repetitions: r.repetitions,
          nextReview: r.nextReview, lastReviewed: r.lastReviewed, reviewCount: r.reviewCount,
          fsrsStability: r.fsrsStability, fsrsDifficulty: r.fsrsDifficulty,
        })),
        skipDuplicates: true,
      })
    }
  }
  return added
}
