import type { Metadata } from 'next'
import BattleView from '@/components/battles/BattleView'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Class battle | Study Mondo',
  description: 'Two classes, one question set, and a fair score for any class size.',
  robots: { index: false, follow: false },
}

/**
 * /battles/[id]: students in either class play here and see the scoreboard;
 * the classes' teachers manage the battle here. Not behind middleware so link
 * unfurlers can read the share card (opengraph-image); the API decides what
 * each viewer may see (signed out: a finished battle's class totals only).
 */
export default async function BattlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <main className="min-h-screen bg-gray-50 px-3 pb-12 pt-6 dark:bg-gray-950 sm:px-4">
      <BattleView battleId={id} />
    </main>
  )
}
