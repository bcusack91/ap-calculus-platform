'use client'

import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { CompetitiveRichText } from '@/components/competitive/CompetitiveRichText'
import type { PublicCompetitivePassage } from '@/lib/mcat-passage-slug'

/**
 * The reading side of a passage-mode match: the passage both players share,
 * beside (wide screens) or above (phones) the current question. It scrolls on
 * its own so the question and the clock never leave the screen.
 */
export function PassagePane({ passageId }: { passageId: string }) {
  const [passage, setPassage] = useState<PublicCompetitivePassage | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let live = true
    const load = async (attempt: number) => {
      try {
        const res = await fetch(`/api/competitive/passage/${encodeURIComponent(passageId)}`)
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as { passage: PublicCompetitivePassage }
        if (live) setPassage(data.passage)
      } catch {
        if (!live) return
        if (attempt < 3) setTimeout(() => void load(attempt + 1), 1000 * (attempt + 1))
        else setFailed(true)
      }
    }
    void load(0)
    return () => {
      live = false
    }
  }, [passageId])

  return (
    <section
      aria-label="Passage"
      data-qa="passage-pane"
      className="max-h-[42vh] overflow-y-auto rounded-3xl border border-card-border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-4 lg:max-h-[calc(100vh-7rem)]"
    >
      <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        Passage{passage ? ` · ${passage.sectionShort}` : ''}
      </p>
      {failed && <p className="text-sm text-red-700 dark:text-red-300">The passage did not load. Reload the page to try again.</p>}
      {!passage && !failed && <p className="text-sm text-muted-foreground">Loading the passage…</p>}
      {passage && (
        <>
          <h2 className="mb-3 text-lg font-bold text-foreground">{passage.title}</h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-foreground">
            {blocksOf(passage.passageText).map((block, i) => (
              <div key={i} className="overflow-x-auto">
                <CompetitiveRichText text={block} inline={false} />
              </div>
            ))}
          </div>
          {passage.figure && (
            <div className="mt-4 space-y-2 overflow-x-auto rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-foreground dark:bg-gray-800/60">
              {blocksOf(passage.figure).map((block, i) => (
                <CompetitiveRichText key={i} text={block} inline={false} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

/** Paragraphs and tables, split on blank lines (a table's rows stay together). */
function blocksOf(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
}
