import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { signInUrl } from '@/lib/auth-redirect'
import { hasPartFrq, partFrqHref, ticksByPart } from '@/lib/part-frq'
import { loadPartFrq } from '@/lib/part-frq-server'
import PartFrqRunner from '@/components/PartFrqRunner'

/**
 * /topics/<slug>/free-response: the exam-style free-response question that
 * closes an AP Physics 2 video lesson. One at a time: the first on the first
 * time through, the second when the student clears the lesson again
 * (src/lib/part-frq.ts). It opens once the exit quiz is passed. A scored
 * question shows as a review.
 */

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params
  const topic = hasPartFrq(slug) ? await prisma.topic.findUnique({ where: { slug }, select: { title: true } }) : null
  if (!topic) notFound()
  return { title: `${topic.title} - Free-Response Question | Study Mondo`, robots: { index: false, follow: false } }
}

export default async function PartFrqPage(props: Props) {
  const { slug } = await props.params
  if (!hasPartFrq(slug)) notFound()
  const topic = await prisma.topic.findUnique({ where: { slug }, select: { title: true } })
  if (!topic) notFound()
  const session = await auth()
  if (!session?.user?.id) redirect(signInUrl({ callbackUrl: partFrqHref(slug), label: topic.title }))

  const { choice, attempts } = await loadPartFrq(session.user.id, slug)
  if (choice.state === 'none') notFound()
  const topicHref = `/topics/${slug}`

  if (choice.state === 'locked') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">Free-response question</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{topic.title}</h1>
        <p className="mt-4 text-gray-700 dark:text-gray-300">
          This question is the last step of the lesson. It opens when you finish every module and pass the exit quiz.
        </p>
        <Link href={topicHref} className="mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover">
          Go to the lesson
        </Link>
      </main>
    )
  }

  const stored = choice.state === 'done' ? attempts.find((a) => a.attemptId === choice.attemptId) : undefined
  return (
    <PartFrqRunner
      topicSlug={slug}
      topicTitle={topic.title}
      topicHref={topicHref}
      frq={choice.passage}
      repeat={choice.state === 'ready' && choice.repeat}
      initialTicks={stored ? ticksByPart(choice.passage, stored.earned) : null}
    />
  )
}
