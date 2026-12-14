import Link from 'next/link'
import { auth } from '@/lib/auth'
import { ChallengeAFriend } from '@/components/ChallengeAFriend'
import { unlockCompetitiveViaChallenge } from '@/lib/guest-challenge/server'

/**
 * /competitive/challenge: start a playable challenge (plan E1).
 *
 * Old links (/competitive/challenge?s=<subject>&c=<name>&q=..&t=..) still
 * work: they land here with that subject's course picked, and the visitor's
 * competitive mode is unlocked as accepting such a link always did. The old
 * `c` name is ignored: it was free text typed by the sender and could hold a
 * last name (owner rule 2026-12-14). The middleware sends signed-out visitors
 * to sign-up first and keeps the query string.
 */

// Old ChallengeAFriend subject ids → competitive course slugs.
const LEGACY_SUBJECT_COURSE: Record<string, string> = {
  'ap-calculus-ab': 'ap-calculus-ab',
  'ap-calculus-bc': 'ap-calculus-bc',
  'ap-chemistry': 'ap-chemistry',
  'ap-biology': 'ap-biology',
  'ap-physics-1': 'ap-physics1',
  'ap-physics1': 'ap-physics1',
  'sat-math': 'sat',
  'sat-reading': 'sat',
  'sat-punctuation': 'sat',
  'sat-punctuation-commas-semicolons': 'sat',
  'algebra-1': 'algebra-1',
  algebra: 'algebra-1',
  geometry: 'geometry',
  'pre-calculus': 'ap-precalculus',
  precalc: 'ap-precalculus',
  derivatives: 'ap-calculus-ab',
  limits: 'ap-calculus-ab',
  integrals: 'ap-calculus-ab',
}

export default async function ChallengeStartPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const legacySubject = typeof sp.s === 'string' ? sp.s : null
  const initialCourse = legacySubject ? LEGACY_SUBJECT_COURSE[legacySubject] : typeof sp.course === 'string' ? sp.course : undefined

  const session = await auth()
  if (legacySubject && session?.user?.id) await unlockCompetitiveViaChallenge(session.user.id)

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-gray-950 sm:py-12">
      <div className="mx-auto max-w-xl space-y-4">
        <ChallengeAFriend
          initialCourse={initialCourse}
          note={
            legacySubject
              ? 'A friend sent you a challenge link. Play a quick 10-question round, then send your link back so they can try to beat you.'
              : undefined
          }
        />
        <p className="text-center">
          <Link href="/competitive" className="text-sm font-medium text-muted-foreground hover:text-accent">
            Back to Competitive
          </Link>
        </p>
      </div>
    </div>
  )
}
