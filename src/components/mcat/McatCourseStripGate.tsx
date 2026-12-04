'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { MCAT_STUDENT_HINT_KEY, mcatStripMode } from '@/lib/mcat-nav'
import { useBrowserHint } from '@/lib/use-browser-hint'

/** Holds the strip's height while its code loads, so the page below does not jump. */
function StripPlaceholder() {
  return <div className="h-11 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950" aria-hidden />
}

const McatCourseStrip = dynamic(() => import('./McatCourseStrip'), { loading: StripPlaceholder })

/**
 * Mounted once in the root layout, so it runs on every page: it only decides
 * whether this page gets the MCAT strip, and loads the strip's code on the
 * pages that do (MCAT pages; flashcards for a student with an MCAT study plan).
 */
export default function McatCourseStripGate() {
  const pathname = usePathname()
  const mcatStudent = useBrowserHint(MCAT_STUDENT_HINT_KEY)
  const mode = mcatStripMode(pathname)
  if (mode === 'never' || (mode === 'mcat-student' && !mcatStudent)) return null
  return <McatCourseStrip pathname={pathname ?? ''} />
}
