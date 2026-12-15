'use client'

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ChevronLeft, ChevronRight, LibraryBig, MonitorPlay, Presentation, Search } from 'lucide-react'
import { deckPalette, SlideMotionStyles, SlideStage, TitleSlideView, ContentSlideView, QuizSlideView, PollSlideView } from '@/components/SlideVisuals'
import DeckBrowser from '@/components/slides/DeckBrowser'
import { groupCoursesByArea } from '@/lib/flashcard-catalog'
import type { FolderDeck } from '@/lib/slide-deck-folders'
import type { SlideFigure } from '@/lib/slide-deck'

/**
 * Teacher slide library — /teacher/slides[?topic=<slug>].
 *
 * Pick a course (grouped by subject area), then drill into its folders (SAT:
 * section → domain → track; ACT: section → track; MCAT: section → subject →
 * unit; other courses: unit; see src/lib/slide-deck-folders.ts) and preview
 * any deck slide by slide (polls show the correct answer: this is the
 * teacher's prep view). Deep-linked from Class Plan blocks. To present a deck
 * live: Go Live in your classroom, then pick it under "Present slides". The
 * preview renders on the same fixed stage as the live presentation.
 */

type Slide =
  | { kind: 'title'; title: string; subtitle: string }
  | { kind: 'content'; title: string; blocks: string[]; figure?: SlideFigure; layout?: 'side' | 'full' | 'grid' }
  | { kind: 'poll'; question: string; options: string[]; correctIndex: number; explanation: string }
  | { kind: 'quiz'; topicSlug: string; title: string }

interface CourseEntry { slug: string; name: string; deckCount: number }

function SlideLibrary() {
  const searchParams = useSearchParams()
  const deepLinkTopic = searchParams.get('topic')

  const [courses, setCourses] = useState<CourseEntry[] | null>(null)
  const [courseSlug, setCourseSlug] = useState<string | null>(null)
  const [courseQuery, setCourseQuery] = useState('')
  const [decks, setDecks] = useState<FolderDeck[] | null>(null)
  const [courseName, setCourseName] = useState('')
  const [preview, setPreview] = useState<{ slug: string; title: string; slides: Slide[] } | null>(null)
  const [focusSlug, setFocusSlug] = useState<string | null>(null)
  const [slideIdx, setSlideIdx] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/teacher/slide-library', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!d) return
        setCourses(d.courses ?? [])
        if (d.courses?.length === 1) setCourseSlug(d.courses[0].slug)
      })
      .catch(() => setError('Could not load the slide library'))
  }, [])

  useEffect(() => {
    if (!courseSlug) return
    let active = true
    fetch(`/api/teacher/slide-library?course=${encodeURIComponent(courseSlug)}`, { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d && active) { setDecks(d.decks ?? []); setCourseName(d.courseName ?? '') } })
      .catch(() => {})
    return () => { active = false }
  }, [courseSlug])

  const openPreview = useCallback((slug: string, opts: { selectCourse?: boolean } = {}) => {
    fetch(`/api/teacher/slide-library?topic=${encodeURIComponent(slug)}`, { cache: 'no-store' })
      .then(async r => {
        const d = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(d.error || 'Could not load the deck')
        setPreview({ slug, title: d.deck.title, slides: d.deck.slides as Slide[] })
        setSlideIdx(0)
        setError(null)
        // A deep link also opens the deck's course and folder.
        if (opts.selectCourse && d.deck.courseSlug) {
          setCourseSlug(d.deck.courseSlug)
          setFocusSlug(slug)
        }
      })
      .catch(e => setError(e instanceof Error ? e.message : 'Could not load the deck'))
  }, [])

  // Deep link (?topic=…) opens the preview straight away.
  useEffect(() => {
    if (deepLinkTopic) openPreview(deepLinkTopic, { selectCourse: true })
  }, [deepLinkTopic, openPreview])

  // Arrow keys step through the preview (not while typing in the search box).
  useEffect(() => {
    if (!preview) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.key === 'ArrowRight') setSlideIdx(i => Math.min(preview.slides.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setSlideIdx(i => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [preview])

  const chooseCourse = (slug: string | null) => {
    setDecks(null)
    setPreview(null)
    setFocusSlug(null)
    setCourseSlug(slug)
  }

  const areas = useMemo(() => {
    const q = courseQuery.trim().toLowerCase()
    const list = (courses ?? []).filter(c => !q || c.name.toLowerCase().includes(q))
    return groupCoursesByArea(list)
  }, [courses, courseQuery])

  const slide = preview?.slides[slideIdx]
  const palette = deckPalette(preview?.title ?? 'deck')
  const activeCourse = courses?.find(c => c.slug === courseSlug)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link href="/teacher" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Dashboard
        </Link>
        <div className="mb-6 mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              <LibraryBig className="-mt-1 mr-2 inline h-7 w-7 text-accent" aria-hidden />
              Slide Library
            </h1>
            <p className="mt-1 max-w-2xl text-gray-600 dark:text-gray-400">
              Ready-made decks for every topic. Preview one here, then present it from a live lesson under <span className="font-semibold">Present slides</span>.
            </p>
          </div>
        </div>
        {error && <p className="mb-4 text-sm text-red-600 dark:text-red-400">{error}</p>}

        {/* Step 1: course */}
        {!courseSlug && courses !== null && (
          courses.length === 0 ? (
            <p className="text-sm text-gray-600 dark:text-gray-400">No decks generated yet.</p>
          ) : (
            <div className="space-y-6">
              <label className="relative block max-w-sm">
                <span className="sr-only">Find a course</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
                <input
                  id="slide-library-course-search"
                  type="search"
                  value={courseQuery}
                  onChange={e => setCourseQuery(e.target.value)}
                  placeholder="Find a course"
                  className="w-full rounded-xl border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-ring dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                />
              </label>
              {areas.map(({ area, courses: list }) => (
                <section key={area.key}>
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">{area.name}</h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {list.map(c => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => chooseCourse(c.slug)}
                        className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:border-gray-700 dark:bg-gray-800 dark:hover:border-accent-muted"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent dark:bg-gray-700 dark:text-accent-muted">
                          <Presentation className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold leading-snug text-gray-900 dark:text-white">{c.name}</span>
                          <span className="text-xs text-gray-600 dark:text-gray-400">{c.deckCount} decks</span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5" aria-hidden />
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              {areas.length === 0 && <p className="text-sm text-gray-600 dark:text-gray-400">No course matches &ldquo;{courseQuery.trim()}&rdquo;.</p>}
            </div>
          )
        )}

        {/* Step 2: folders + preview */}
        {courseSlug && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Course</p>
                  <p className="truncate font-bold text-gray-900 dark:text-white">
                    {courseName || activeCourse?.name || 'Loading…'}
                    {decks && <span className="ml-2 text-sm font-normal text-gray-600 dark:text-gray-400">{decks.length} decks</span>}
                  </p>
                </div>
                {courses && courses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => chooseCourse(null)}
                    className="shrink-0 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:border-accent hover:text-accent dark:border-gray-600 dark:text-gray-200"
                  >
                    Change course
                  </button>
                )}
              </div>
              {decks === null ? (
                <p className="text-sm text-gray-600 dark:text-gray-400">Loading decks…</p>
              ) : (
                <DeckBrowser
                  decks={decks}
                  courseName={courseName || activeCourse?.name || 'All decks'}
                  selectedSlug={preview?.slug ?? null}
                  focusSlug={focusSlug}
                  onSelect={d => openPreview(d.slug)}
                  columns={2}
                />
              )}
            </div>

            {/* Preview */}
            <div className="lg:sticky lg:top-20 lg:self-start">
              {!preview ? (
                <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 px-6 text-center text-sm text-gray-600 dark:border-gray-600 dark:text-gray-400">
                  <MonitorPlay className="h-8 w-8 text-gray-400" aria-hidden />
                  Open a folder and pick a deck to preview it here.
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900 dark:text-white">{preview.title}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Preview · slide {slideIdx + 1} of {preview.slides.length} · poll answers shown</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSlideIdx(i => Math.max(0, i - 1))}
                        disabled={slideIdx === 0}
                        aria-label="Previous slide"
                        className="rounded-lg border border-gray-300 p-1.5 text-gray-700 transition hover:border-accent hover:text-accent disabled:opacity-40 dark:border-gray-600 dark:text-gray-200"
                      ><ChevronLeft className="h-5 w-5" /></button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx(i => Math.min(preview.slides.length - 1, i + 1))}
                        disabled={slideIdx >= preview.slides.length - 1}
                        aria-label="Next slide"
                        className="rounded-lg bg-accent p-1.5 text-white transition hover:bg-accent-hover disabled:opacity-40"
                      ><ChevronRight className="h-5 w-5" /></button>
                    </div>
                  </div>
                  <SlideMotionStyles />
                  <SlideStage key={slideIdx}>
                    {slide?.kind === 'title' && (
                      <TitleSlideView title={slide.title} subtitle={slide.subtitle} palette={palette} />
                    )}
                    {slide?.kind === 'content' && (
                      <ContentSlideView title={slide.title} blocks={slide.blocks} palette={palette} figure={slide.figure} layout={slide.layout} />
                    )}
                    {slide?.kind === 'poll' && (
                      <PollSlideView
                        question={slide.question}
                        options={slide.options}
                        palette={palette}
                        chipText="📊 Poll · answer shown (prep view)"
                        states={slide.options.map((_, i) => ({ correct: i === slide.correctIndex }))}
                        showTallies={false}
                        explanation={slide.explanation || null}
                      />
                    )}
                    {slide?.kind === 'quiz' && (
                      <QuizSlideView title={slide.title} palette={palette} />
                    )}
                  </SlideStage>
                  {/* Slide strip: jump anywhere in the deck. */}
                  <div className="flex gap-1 overflow-x-auto border-t border-gray-100 px-4 py-3 dark:border-gray-700" aria-label="Slides">
                    {preview.slides.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        aria-label={`Slide ${i + 1}${s.kind === 'poll' ? ' (poll)' : ''}`}
                        aria-current={i === slideIdx ? 'true' : undefined}
                        className={`h-2 min-w-[0.75rem] flex-1 rounded-full transition ${
                          i === slideIdx ? 'bg-accent' : s.kind === 'poll' ? 'bg-amber-300 hover:bg-amber-400 dark:bg-amber-700' : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function TeacherSlidesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <SlideLibrary />
    </Suspense>
  )
}
