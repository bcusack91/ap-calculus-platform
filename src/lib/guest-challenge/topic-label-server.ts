import { prisma } from '@/lib/prisma'
import { CHALLENGE_TOPIC_LABELS, humanizeTopicSlug } from './topic-label'

/** The topic's title from the curriculum when there is one, else the table / humanized slug. */
export async function challengeSubjectLabel(topicSlug: string): Promise<string> {
  if (CHALLENGE_TOPIC_LABELS[topicSlug]) return CHALLENGE_TOPIC_LABELS[topicSlug]
  try {
    const topic = await prisma.topic.findUnique({ where: { slug: topicSlug }, select: { title: true } })
    if (topic?.title) return topic.title
    const course = await prisma.course.findUnique({ where: { slug: topicSlug }, select: { name: true } })
    if (course?.name) return course.name
  } catch {
    // fall through to the humanized slug
  }
  return humanizeTopicSlug(topicSlug)
}
