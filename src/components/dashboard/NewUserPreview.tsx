import { ClipboardList, Gauge, Layers, Swords } from 'lucide-react'

const ITEMS = [
  {
    icon: ClipboardList,
    title: 'A study plan built for you',
    body: 'A short diagnostic finds what you already know, then lists the topics you most need, in order.',
  },
  {
    icon: Layers,
    title: 'Flashcards that unlock as you go',
    body: 'Clear a topic’s lesson and exit quiz and its cards join your daily review.',
  },
  {
    icon: Gauge,
    title: 'Your exams in one place',
    body: 'A predicted score, the days left to your exam and the next step to be ready.',
  },
  {
    icon: Swords,
    title: 'Compete when you want to',
    body: 'Race a practice bot or challenge a friend on your course’s questions.',
  },
]

/**
 * What a brand-new student will see here once they start (Plan F): shown in
 * place of stats that would all read zero.
 */
export default function NewUserPreview() {
  return (
    <section aria-labelledby="preview-heading" className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 id="preview-heading" className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
        Here&apos;s what you&apos;ll get
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-subtle dark:bg-accent-light/20">
              <Icon className="h-5 w-5 text-accent dark:text-accent-muted" aria-hidden />
            </span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{title}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
