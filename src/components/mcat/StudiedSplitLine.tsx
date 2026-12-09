import type { StudiedSplit, Tally } from '@/lib/mcat-studied-split'

const pct = (t: Tally) => (t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0)

/**
 * "On topics you've studied" line for an MCAT diagnostic (see
 * src/lib/mcat-studied-split.ts). `audience` switches the wording between the
 * student's own report and a teacher looking at a student.
 */
export default function StudiedSplitLine({
  split,
  audience = 'student',
  compact = false,
}: {
  split: StudiedSplit
  audience?: 'student' | 'teacher'
  compact?: boolean
}) {
  const you = audience === 'student'
  const studiedLabel = you ? "On topics you've studied" : 'On topics studied'
  const counted = split.studied.total + split.notStudied.total

  if (compact) {
    return (
      <span className="text-xs text-gray-600 dark:text-gray-400">
        {split.studied.total > 0 ? (
          <>
            Studied topics{' '}
            <span className="font-semibold tabular-nums text-gray-900 dark:text-white">
              {split.studied.correct}/{split.studied.total}
            </span>
          </>
        ) : (
          'No studied-topic questions'
        )}
        {split.notStudied.total > 0 && (
          <span className="tabular-nums"> · not yet studied {split.notStudied.correct}/{split.notStudied.total}</span>
        )}
      </span>
    )
  }

  let note: string
  if (split.topicsCleared === 0) {
    note = you
      ? "You hadn't cleared any topics before this diagnostic, so it shows your starting point."
      : 'No topics were cleared before this diagnostic, so it shows a starting point.'
  } else if (split.studied.total === 0) {
    note = `None of these questions were on the ${split.topicsCleared} topic${split.topicsCleared === 1 ? '' : 's'} ${you ? "you'd" : 'they had'} cleared. The diagnostic samples the whole MCAT, so this grows as more topics are cleared.`
  } else {
    const cleared = `${split.topicsCleared} topic${split.topicsCleared === 1 ? '' : 's'} cleared before this diagnostic.`
    note =
      split.studied.total < split.notStudied.total
        ? `${cleared} The diagnostic samples the whole MCAT, so most questions are on topics not studied yet.`
        : cleared
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {studiedLabel}:{' '}
          <span className="text-lg font-bold tabular-nums text-accent-hover dark:text-accent-muted">
            {split.studied.total > 0 ? `${split.studied.correct}/${split.studied.total}` : '—'}
          </span>
          {split.studied.total > 0 && (
            <span className="ml-1 text-sm tabular-nums text-gray-500 dark:text-gray-400">({pct(split.studied)}%)</span>
          )}
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Not yet studied:{' '}
          <span className="font-semibold tabular-nums text-gray-900 dark:text-white">
            {split.notStudied.correct}/{split.notStudied.total}
          </span>
          {split.notStudied.total > 0 && (
            <span className="ml-1 tabular-nums text-gray-500 dark:text-gray-400">({pct(split.notStudied)}%)</span>
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {note} Counts the {counted} science question{counted === 1 ? '' : 's'} tied to a lesson topic; a topic counts as
        studied once its exit quiz was passed. CARS and figure-reading questions aren&apos;t included.
      </p>
    </div>
  )
}
