import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { signInUrl } from '@/lib/auth-redirect'
import { gradePartPassage, hasPartPassage, partPassageHref, publicPartPassage } from '@/lib/part-passage'
import { loadPartPassage } from '@/lib/part-passage-server'
import PartPassageRunner from '@/components/PartPassageRunner'

/**
 * /topics/<slug>/passage: the practice passage that closes a video-lesson
 * part. One passage at a time: the first on the first time through, the
 * second when the student clears the part again (src/lib/part-passage.ts).
 * It opens once the exit quiz is passed. A finished passage shows as a review.
 */

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params
  const topic = hasPartPassage(slug) ? await prisma.topic.findUnique({ where: { slug }, select: { title: true } }) : null
  if (!topic) notFound()
  return { title: `${topic.title} - Practice Passage | Study Mondo`, robots: { index: false, follow: false } }
}

export default async function PartPassagePage(props: Props) {
  const { slug } = await props.params
  if (!hasPartPassage(slug)) notFound()
  const topic = await prisma.topic.findUnique({ where: { slug }, select: { title: true } })
  if (!topic) notFound()
  const session = await auth()
  if (!session?.user?.id) redirect(signInUrl({ callbackUrl: partPassageHref(slug), label: topic.title }))

  const { choice, attempts } = await loadPartPassage(session.user.id, slug)
  if (choice.state === 'none') notFound()
  const topicHref = `/topics/${slug}`

  if (choice.state === 'locked') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">Practice passage</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{topic.title}</h1>
        <p className="mt-4 text-gray-700 dark:text-gray-300">
          This passage is the last step of the part. It opens when you finish the four modules and pass the exit quiz.
        </p>
        <Link href={topicHref} className="mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover">
          Go to the lesson
        </Link>
      </main>
    )
  }

  const stored = choice.state === 'done' ? attempts.find((a) => a.attemptId === choice.attemptId) : undefined
  return (
    <PartPassageRunner
      topicSlug={slug}
      topicTitle={topic.title}
      topicHref={topicHref}
      passage={publicPartPassage(choice.passage)}
      repeat={choice.state === 'ready' && choice.repeat}
      initialReview={stored ? gradePartPassage(choice.passage, stored.answers) : null}
    />
  )
}
