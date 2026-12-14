import { Metadata } from 'next'
import Link from 'next/link'
import { TeacherActivateCTA } from '@/components/TeacherActivateCTA'
import TryDemoCTA from '@/components/teacher/TryDemoCTA'
import { COURSE_COUNT } from '@/lib/site-stats'
import { HELP_ARTICLES, helpHref } from '@/components/HelpLink'
import {
  AlertTriangle,
  BookOpenCheck,
  ClipboardList,
  FileSignature,
  FlaskConical,
  Gamepad2,
  Lock,
  Radio,
  Send,
  ShieldCheck,
  Target,
  UserPlus,
  Users,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'For Teachers | Study Mondo: free classroom tools',
  description:
    'Run your class on Study Mondo for free: a Needs Attention list, one-click assignments, a real gradebook, standards mastery, class games and live lessons. Try a demo class with sample students first. We sign district DPAs.',
  alternates: { canonical: 'https://www.studymondo.com/for-teachers' },
}

/** What a teacher gets, in the order they would use it in their first week. */
const FEATURES = [
  {
    Icon: AlertTriangle,
    title: 'Who needs you today',
    body: 'A Needs Attention list names the students who scored below target, missed work, never signed in, or went quiet, with the reason. Mark them as seen once you follow up.',
  },
  {
    Icon: Send,
    title: 'Assign in two clicks',
    body: 'Press Assign on your dashboard or on any topic page, pick the class, done. Lessons, quizzes, flashcards, unit tests and free-response practice.',
  },
  {
    Icon: BookOpenCheck,
    title: 'A real gradebook',
    body: 'Every score lands in one grid. Edit a grade, leave feedback, print it, or export a CSV for your student information system.',
  },
  {
    Icon: Target,
    title: 'Mastery by standard',
    body: 'Class mastery grouped by AP® unit, SAT® domain or MCAT® category, plus suggested review for the topics your class has not cleared yet.',
  },
  {
    Icon: Gamepad2,
    title: 'Class games',
    body: 'Run a live review game students join with a code, schedule one for Friday, or set game practice as homework.',
  },
  {
    Icon: Radio,
    title: 'Live lessons',
    body: 'Teach over video with synced slides, polls and a shared whiteboard, then pair classmates by skill for ranked matches.',
  },
  {
    Icon: Users,
    title: 'Rosters your way',
    body: 'Share a join code, link or QR code, or import your class list from a CSV. Split the class into groups for targeted work.',
  },
  {
    Icon: UserPlus,
    title: 'Co-teachers',
    body: 'Share a class with another teacher. They can teach and grade; owner-only settings stay yours.',
  },
]

const DEMO_POINTS = [
  'Twelve sample students, about eight weeks into AP® Calculus AB',
  'A gradebook with on-time, late and missing work',
  'A Needs Attention list with real reasons',
  'Exit-quiz results and suggested review',
  'Labelled “Sample data” everywhere, and deleted in one click',
]

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is it really free for teachers?',
    a: 'Yes. Teacher accounts, classes, assignments, the gradebook, class games and live lessons cost nothing. There is nothing to pay and no card to enter.',
  },
  {
    q: 'What is the demo class?',
    a: 'A class filled with made-up students so you can click through every screen before inviting anyone. The sample students cannot sign in, nobody can join the class, nothing in it is emailed to anyone, and it never counts toward your own stats. Delete it whenever you like.',
  },
  {
    q: 'How do my students join?',
    a: 'They sign in and enter your class code at studymondo.com/join-class, open your join link, or scan the QR code. You can also import a class list from a CSV, and each student joins as soon as they sign in.',
  },
  {
    q: 'Which courses can I teach with it?',
    a: `${COURSE_COUNT} courses, from Grade 4 math through AP®, SAT®, ACT® and MCAT® prep. Each topic has a lesson, an exit quiz and flashcards.`,
  },
  {
    q: 'What do other students see about my students?',
    a: 'Never a last name. Other students and the public see a first name or an approved nickname only. You, as the teacher, see your students’ full names in your own class views.',
  },
  {
    q: 'Will you sign our district’s data privacy agreement?',
    a: (
      <>
        Yes. We work from the SDPC National Data Privacy Agreement and its state exhibits. See the{' '}
        <Link href="/dpa" className="font-semibold text-accent hover:underline">DPA page</Link> for how to request one.
      </>
    ),
  },
  {
    q: 'Does it sync with Clever, ClassLink or my LMS?',
    a: 'Not yet. Today classes are set up with a join code or a CSV import, and grades export as a CSV. District rostering is on our roadmap.',
  },
]

export default function ForTeachersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-gradient-br text-white">
        <div className="container py-20 text-center">
          <div className="mx-auto max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-sm font-medium mb-5">
              Free for teachers. Student privacy first.
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              See who needs help, assign in two clicks, and grade in one place
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Study Mondo runs your class across {COURSE_COUNT} courses, from Grade 4 math through AP®, SAT®, ACT® and MCAT®.
              Open a demo class with sample students and see it working before you invite anyone.
            </p>
            <div className="flex flex-col items-center gap-6">
              <TryDemoCTA />
              <div id="activate" className="scroll-mt-24">
                <TeacherActivateCTA />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-16" aria-labelledby="features-heading">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <h2 id="features-heading" className="text-3xl font-bold text-center text-foreground mb-3">What you get</h2>
            <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
              Everything a teacher uses in the first week, with nothing to install.
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map(({ Icon, title, body }) => (
                <div key={title} className="bg-card rounded-2xl border border-card-border p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                    <Icon className="w-5 h-5" aria-hidden />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo class */}
      <section className="bg-gray-50 dark:bg-gray-900/40 py-16" aria-labelledby="demo-heading">
        <div className="container">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900 dark:bg-amber-900/30 dark:text-amber-200">
                <FlaskConical className="h-4 w-4" aria-hidden /> Sample data
              </p>
              <h2 id="demo-heading" className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Try it on a demo class first
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Most teacher tools look empty until your students arrive. Ours opens with a full class you can explore,
                so you know exactly what you will see once yours join.
              </p>
              <TryDemoCTA variant="solid" />
            </div>
            <ul className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              {DEMO_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-gray-800 dark:text-gray-200">
                  <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16" aria-labelledby="steps-heading">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 id="steps-heading" className="text-2xl font-bold text-center text-foreground mb-10">Get started in three steps</h2>
            <div className="grid gap-8 sm:grid-cols-3 text-center">
              {[
                { n: '1', t: 'Create your teacher account', b: 'Sign up as a teacher. Teacher features turn on right away, free.' },
                { n: '2', t: 'Add your class', b: 'Create a class, then share the join code or import your roster from a CSV.' },
                { n: '3', t: 'Assign and follow up', b: 'Assign a diagnostic and a first lesson, then work the Needs Attention list.' },
              ].map((s) => (
                <div key={s.n}>
                  <div className="w-12 h-12 mx-auto rounded-full bg-accent text-white font-bold text-lg flex items-center justify-center mb-4">{s.n}</div>
                  <h3 className="font-semibold text-foreground mb-1">{s.t}</h3>
                  <p className="text-sm text-muted-foreground">{s.b}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Want the details?{' '}
              <Link href={helpHref(HELP_ARTICLES.gettingStartedTeachers)} className="font-semibold text-accent hover:underline">
                Read the teacher guide
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-gray-50 dark:bg-gray-900/40 py-16" aria-labelledby="privacy-heading">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <h2 id="privacy-heading" className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-3">
              Built for schools, private by default
            </h2>
            <p className="text-center text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
              Most of our users are high school students, so student data is handled the way a district expects.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { Icon: Lock, title: 'No selling student data', body: 'We never sell student data.' },
                { Icon: ShieldCheck, title: 'No last names in public', body: 'Classmates and the public only ever see a first name or an approved nickname.' },
                { Icon: FileSignature, title: 'We sign DPAs', body: 'We work from the SDPC National Data Privacy Agreement and its state exhibits.' },
              ].map(({ Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                  <Icon className="mb-3 h-7 w-7 text-accent" aria-hidden />
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{title}</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-gray-700 dark:text-gray-300">
              Read our <Link href="/security" className="font-semibold text-accent hover:underline">Security &amp; Student Data Privacy</Link>{' '}
              page, or <Link href="/dpa" className="font-semibold text-accent hover:underline">request a DPA</Link> for your district.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" aria-labelledby="faq-heading">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="text-3xl font-bold text-center text-foreground mb-8">Questions teachers ask</h2>
            <div className="space-y-3">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="group rounded-2xl border border-card-border bg-card p-5">
                  <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                    <span className="flex items-center justify-between gap-4">
                      {q}
                      <span className="text-accent transition-transform group-open:rotate-45" aria-hidden>+</span>
                    </span>
                  </summary>
                  <div className="mt-3 text-muted-foreground leading-relaxed">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-gradient-br text-white">
        <div className="container py-16 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-3">Free for teachers</h2>
            <p className="text-white/90 mb-8">Open the demo class, look around, then set up your own class when you are ready.</p>
            <TryDemoCTA />
          </div>
        </div>
      </section>
    </div>
  )
}
