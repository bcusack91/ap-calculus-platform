'use client'

import type { PartPassageBlock, PartPassageFigure } from '@/data/mcat/part-passages/types'
import MCATFigure from '@/components/MCATFigure'
import { RichTextBlock, SafeSvgFigure } from '@/components/MCATDiagnosticVisuals'
import { FIGURE_THEME_CLASSES } from '@/lib/lesson-figure'

/** One figure of a passage or free-response question: a diagram, a data graph or a table, with its caption. */
export function PartFigure({ figure }: { figure: PartPassageFigure }) {
  if (figure.chart) {
    return (
      <figure>
        <MCATFigure spec={{ ...figure.chart, title: `${figure.label}. ${figure.caption}` }} />
      </figure>
    )
  }
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900/40">
      {figure.svg && (
        <div role="img" aria-label={figure.alt}>
          <SafeSvgFigure svg={figure.svg} className={`${FIGURE_THEME_CLASSES} overflow-x-auto rounded-lg p-2 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:w-full [&>svg]:max-w-xl`} />
        </div>
      )}
      {figure.table && <RichTextBlock text={figure.table} className="prose prose-sm max-w-none overflow-x-auto dark:prose-invert" />}
      <figcaption className="mt-2 text-sm text-gray-700 dark:text-gray-300">
        <RichTextBlock text={`**${figure.label}.** ${figure.caption}`} />
      </figcaption>
    </figure>
  )
}

/** Prose and figures in reading order. */
export function PartBlocks({ blocks }: { blocks: readonly PartPassageBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) =>
        'text' in b ? (
          <RichTextBlock key={i} text={b.text} className="prose prose-sm max-w-none leading-relaxed text-gray-800 dark:prose-invert dark:text-gray-200" />
        ) : (
          <PartFigure key={i} figure={b.figure} />
        ),
      )}
    </div>
  )
}
