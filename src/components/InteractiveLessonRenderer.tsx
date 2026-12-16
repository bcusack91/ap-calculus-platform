'use client'

import { useState, useRef, useEffect, useCallback, useMemo, createContext, useContext } from 'react'
import DesmosCalculatorLink from '@/components/DesmosCalculatorLink'
import { isSatMathTopic } from '@/lib/sat-math-topics'
import type { PreloadedLessonPart } from '@/data/interactive-lessons/server-loader'
import ReactMarkdown, { type Components } from 'react-markdown'
import { escapeCurrencyMath } from '@/lib/escape-currency-math'
import { protectTableMathPipes } from '@/lib/table-math-pipes'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import { remarkSoftBreaks } from '@/lib/remark-soft-breaks'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import { useSearchParams, useRouter } from 'next/navigation'
import { competitiveHrefForCourse } from '@/lib/competitive-course-map'
import { useSession } from 'next-auth/react'
import { renderKatexSync, preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'
import { splitInlineMath } from '@/lib/inline-math-parts'
import { latexToPlain } from '@/lib/latex-to-plain'
import { FlashcardNotification } from '@/components/flashcard-notification'
import CorrectAnswerCelebration from '@/components/CorrectAnswerCelebration'
import BookmarkButton from '@/components/BookmarkButton'
import StudyNotes from '@/components/StudyNotes'
import StudyPlanNextUp from '@/components/StudyPlanNextUp'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { generateExitQuiz, hasExitQuiz, isTrackMix, type ExitQuizTrackMix } from '@/data/exit-quizzes'
import { bestSegment, termsOf } from '@/lib/text-terms'
import type { ExitQuizQuestion } from '@/data/exit-quizzes'
import LessonProgressBar from '@/components/LessonProgressBar'
import { postQuestionActivity } from '@/lib/question-activity-client'
import { filterSectionsForYield, lessonHasLowYield, splitYieldBlocks, stripLowYield, hasLowYieldBlock } from '@/lib/lesson-yield'
import { calculatePartMastery, nextPartToStudy, partFromMastery } from '@/lib/lesson-place'
import { estimatePartMinutes, isFromDiagnostic, type FirstSessionChoice } from '@/lib/first-session'
import { useFirstSession } from '@/hooks/useFirstSession'
import { FirstSessionChoice as FirstSessionChoiceScreen, FirstSessionProgressLine, FirstSessionCheckpoint } from '@/components/lesson/FirstSession'
import { LessonFigures } from '@/components/lesson/LessonFigure'
import { sectionFigures, type LessonFigureSpec } from '@/lib/lesson-figure'
import { trackLessonComplete, trackLessonFirstSessionStart, trackLessonPartComplete } from '@/lib/analytics'

// Lazy-load ExitQuiz since it's only shown after lesson completion
const ExitQuiz = dynamic(() => import('@/components/ExitQuiz'), { ssr: false })
// Lazy-load TopicEntranceQuiz since it's only shown before lesson starts
const TopicEntranceQuiz = dynamic(() => import('@/components/TopicEntranceQuiz'), { ssr: false })
import { hasEntranceQuiz, loadEntranceQuiz } from '@/data/entrance-quizzes'
import { isBeyondExam } from '@/data/interactive-lessons/beyond-exam'
import type { EntranceQuizQuestion } from '@/data/entrance-quizzes'
import KeyboardShortcutHint from '@/components/KeyboardShortcutHint'
import { useLessonKeyboard } from '@/hooks/useLessonKeyboard'
import TextToSpeech from '@/components/TextToSpeech'
import PrintButton from '@/components/PrintButton'
import FontSizeAdjuster from '@/components/FontSizeAdjuster'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import { shuffleOptions } from '@/lib/shuffle-options'
import MarkForReview from '@/components/MarkForReview'
import ScratchPad from '@/components/ScratchPad'
import { hasReferenceSheet, getCourseSlugFromTopic } from '@/data/ap-reference-sheets'
import { shuffleArray } from '@/lib/shuffle-options'
import { integerMustBeExact, isAnswerMatch } from '@/lib/lesson-answer-match'
import { useLessonProgressSaver } from '@/hooks/useLessonProgressSaver'
import { useActivitySurface } from '@/hooks/useActivitySurface'
import { useStudyCourse } from '@/lib/use-study-course'
import { PreferVideoToggle } from '@/components/video/PreferVideoToggle'
import ModuleNavigator from '@/components/lesson/ModuleNavigator'
import { useKatexReady } from '@/lib/use-katex-ready'
import {
  dropdownMatch,
  inputRevealAfter,
  isCheckSectionType,
  isMcqSectionType,
  normalizeDropdownExercise,
  normalizeInputExercise,
  normalizeMcqSection,
  progressiveHints,
  type NormalizedMcq,
  type SolutionPart,
} from '@/lib/lesson-section-schema'
import {
  MCQ_OPEN,
  answerMcq,
  clearSectionProgress,
  entranceMasteryKey,
  loadSectionProgress,
  mcqSettled,
  navStates,
  pickWarmupQuestions,
  prepareSectionForDisplay,
  rereadTarget,
  resumeIndex,
  saveSectionProgress,
  sectionKeys,
  sectionLabel,
  sectionMinutes,
  sectionProgressKey,
  sectionSpeechText,
  type McqCheckState,
} from '@/lib/lesson-engine'
const ReferenceSheetModal = dynamic(() => import('@/components/ReferenceSheetModal'), { ssr: false })

// Detects a markdown pipe-table (a row containing "|" immediately followed by a
// separator line like "| --- | --- |"). Used to route table-bearing text to the
// rich-text pipeline, since the inline LaTeX splitter can't handle tables.
function containsMarkdownTable(text: string): boolean {
  if (!text.includes('|')) return false
  const lines = text.split('\n')
  for (let i = 0; i + 1 < lines.length; i++) {
    if (lines[i].includes('|') && /^\s*\|?\s*[-:]+[-:|  ]+\s*$/.test(lines[i + 1])) {
      return true
    }
  }
  return false
}

// Helper component to render inline LaTeX within text strings
/**
 * Lightweight inline markup for lesson text rendered outside markdown:
 * `**bold**` and `<u>underline</u>` (the SAT convention — grammar questions
 * underline the error span being tested). Only these two markers are parsed;
 * everything else stays literal text (no raw-HTML injection).
 */
function formatInlineMarkers(text: string): React.ReactNode {
  const segs = text.split(/(\*\*[^*]+\*\*|<u>[\s\S]+?<\/u>)/g)
  if (segs.length === 1) return text
  return segs.map((seg, i) => {
    if (/^\*\*[^*]+\*\*$/.test(seg)) return <strong key={i}>{seg.slice(2, -2)}</strong>
    const u = seg.match(/^<u>([\s\S]+?)<\/u>$/)
    if (u) return <u key={i} className="underline decoration-2 underline-offset-4">{u[1]}</u>
    return <span key={i}>{seg}</span>
  })
}

// Parses $...$ and $$...$$ delimiters and renders via KaTeX
function InlineLatex({ text, className }: { text: string; className?: string }) {
  // KaTeX loads lazily; until it does renderKatexSync echoes the raw TeX.
  // Subscribing re-renders this text once KaTeX is ready (site review Plan D).
  useKatexReady()
  // Markdown pipe-tables can't be tokenized by the inline LaTeX splitter below,
  // so delegate table-containing text to the shared rich-text pipeline (which
  // handles markdown tables + $...$ math) and render the resulting HTML, in a
  // horizontal-scroll wrapper so a wide table never widens the page on a phone.
  if (text && containsMarkdownTable(text)) {
    return (
      <span
        className={`block max-w-full overflow-x-auto ${className ?? ''}`}
        dangerouslySetInnerHTML={{ __html: renderRichText(text) }}
      />
    )
  }

  if (!text || (!text.includes('$') && !text.includes('\\('))) {
    return <span className={className}>{formatInlineMarkers(text)}</span>
  }

  // Split on $...$ / $$...$$, honoring the `\$` currency escape on both
  // the prose side (literal $) and the KaTeX side (`\$`).
  const parts = splitInlineMath(text)
  if (parts.every((p) => p.type === 'text')) {
    return <span className={className}>{formatInlineMarkers(parts.map((p) => p.content).join(''))}</span>
  }

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.type === 'text') {
          // If text contains HTML tags (other than the <u> marker, which
          // formatInlineMarkers renders safely), render as HTML
          if (/<[a-z][\s\S]*>/i.test(part.content.replace(/<u>[\s\S]+?<\/u>/g, ''))) {
            return <span key={i} dangerouslySetInnerHTML={{ __html: part.content }} />
          }
          return <span key={i}>{formatInlineMarkers(part.content)}</span>
        }
        const latex = part.content
        try {
          return (
            <span
              key={i}
              dangerouslySetInnerHTML={{
                __html: renderKatexSync(latex, {
                  throwOnError: false,
                  displayMode: part.display,
                })
              }}
            />
          )
        } catch {
          return <span key={i}>{latex}</span>
        }
      })}
    </span>
  )
}

// Normalize Unicode superscript digits to regular digits
function normalizeSuperscripts(text: string): string {
  const map: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9'
  }
  return text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, ch => map[ch] || ch)
}

// Detect if a string looks like an electron configuration
function looksLikeElectronConfig(text: string): boolean {
  return /(\[[A-Za-z]{1,2}\]|[1-7][spdf]\d)/.test(text)
}

// Format electron configuration text with superscript JSX
function FormatElectronConfig({ text }: { text: string }): React.ReactElement {
  const regex = /(\[[A-Za-z]{1,2}\])|([1-7][spdf])(\d{1,2})/g
  const parts: React.ReactNode[] = []
  let lastIndex = 0
  let match
  let key = 0

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const between = text.slice(lastIndex, match.index)
      if (between.trim()) parts.push(<span key={key++}>{between}</span>)
    }
    if (match[1]) {
      parts.push(<span key={key++}>{match[1]}</span>)
    } else if (match[2] && match[3]) {
      parts.push(<span key={key++}>{match[2]}<sup>{match[3]}</sup></span>)
    }
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) {
    const rest = text.slice(lastIndex)
    if (rest.trim()) parts.push(<span key={key++}>{rest}</span>)
  }

  return <span className="font-mono text-lg tracking-tight">{parts}</span>
}

// Typed-answer matching (fraction ↔ decimal ↔ π-forms, sig-fig tolerance,
// normalized strings for words) lives in src/lib/lesson-answer-match.ts.

// Compare arrays of answers using smart numeric matching

// Section shapes are defined (and validated for every lesson file) in
// src/lib/lesson-section-schema.ts; this is the renderer's loose view of them.
interface Section {
  id: string
  type: 'text' | 'figure' | 'input-boxes' | 'input-box' | 'dropdown-select' | 'multiple-choice' | 'quiz' | 'mcq' | 'reference-angle-quiz' | 'factoring-practice' | 'mini-boss'
  content: string
  title?: string
  /** Per-part worked-example solutions, each behind its own toggle. */
  solutionParts?: SolutionPart[]
  /** Authored SVG figure(s), drawn above the section — shape in src/lib/lesson-figure.ts. */
  figure?: LessonFigureSpec | LessonFigureSpec[]
  exercise?: LessonExercise
  problemType?: 'gcf' | 'gcf-identify' | 'difference-of-squares' | 'simple-trinomials' | 'complex-trinomials' | 'mixed'
  miniBossConfig?: {
    bossName: string
    questionSequence: ('gcf-identify' | 'gcf-factor' | 'simple-diff-squares' | 'complex-diff-squares' | 'simple-trinomials' | 'complex-trinomials' | 'combined')[]
    questionBankModule: 'factoring-part2-boss' | 'factoring-part3-boss' | 'factoring-part4-boss' | 'factoring-part5-boss' | 'factoring-part6-boss' // Which question bank to use
    aiAccuracy: number // 0-1
    aiResponseTime: number // milliseconds
  }
}

interface ExerciseInput {
  label: string
  correctAnswer: string
  // Some lesson files write the key as `answer`; normalized to correctAnswer below.
  answer?: string
  explanation?: string
}

interface ExerciseDropdown {
  id?: string
  label?: string
  text?: string
  options: string[]
  correctIndex: number
  explanation?: string
}

interface ExerciseQuestion {
  question?: string
  text?: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface LessonExercise {
  inputs?: ExerciseInput[]
  boxes?: number
  correctAnswers?: string[]
  hint1?: string
  hint2?: string
  hint3?: string
  explanation?: string
  dropdowns?: ExerciseDropdown[]
  questions?: ExerciseQuestion[]
  [key: string]: unknown
}

interface MiniBossOption {
  label: string
  value: string
  isCorrect: boolean
  explanation?: string
}

interface MiniBossQuestion {
  id: string
  type: string
  question: string
  options: MiniBossOption[]
  hint?: string
  answer?: string
  [key: string]: unknown
}

interface FactoringProblem {
  id?: string
  problem: string
  answer: string
  hint?: string
}

/**
 * KaTeX HTML for `input` from the npm module (lazy, src/lib/katex-lazy.ts),
 * or `fallback` while it is still loading. Replaces the old window.katex CDN
 * global (katex@0.16.9, loaded beforeInteractive on every lesson page). The
 * callers subscribe with useKatexReady(), so they redraw once it loads.
 */
function renderMathOr(input: string, fallback: string, displayMode = false): string {
  const html = renderKatexSync(input, { throwOnError: false, displayMode })
  return html === input ? fallback : html
}

function extractTextContent(node: unknown): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractTextContent).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    const propsNode = node as { props?: { children?: unknown } }
    return extractTextContent(propsNode.props?.children)
  }
  return ''
}

function renderMarkdownH3({ children }: { children?: React.ReactNode }) {
  const headingText = extractTextContent(children)
  const isNumberedSubsection = /^\s*\d+\.\s+/.test(headingText)

  if (isNumberedSubsection) {
    return (
      <h3 className="text-xl sm:text-2xl font-bold mb-3 mt-6 rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white px-4 py-3 text-sky-900 shadow-sm dark:border-sky-700/70 dark:from-sky-900/30 dark:to-gray-900 dark:text-sky-100">
        {children}
      </h3>
    )
  }

  return <h3 className="text-2xl font-bold mb-3 mt-6 text-gray-800 dark:text-gray-100">{children}</h3>
}

interface InteractiveLessonRendererProps {
  topicSlug: string
  courseSlug?: string
  /** Display name of the course, for "Your first step in <course>" (Phase 3 W5). */
  courseName?: string
  preloadedParts: PreloadedLessonPart[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variantParts?: Record<number, any[]>
  totalVariants?: number
  completionDestination?: 'competitive' | 'complete'
  practiceModeParts?: number[]
  /** A published instructor video lesson exists for this topic (/topics/<slug>/video). */
  hasVideoLesson?: boolean
}

type LessonPart = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/**
 * Fallback entrance quiz assembled from the lesson's OWN multiple-choice
 * sections, for topics with no authored quiz in the entrance-quiz registry.
 * Mirrors the authored 2-questions-per-part format the mastery logic expects
 * (first and last of each part's pool, so both ends of the part are probed).
 * Parts with no multiple-choice questions can't be tested out of and are
 * omitted from the quiz. Returns null when the lesson has too few questions
 * for a meaningful test-out, in which case no quiz is offered.
 */
function buildFallbackEntranceQuiz(
  topicSlug: string,
  parts: PreloadedLessonPart[],
): { questions: EntranceQuizQuestion[]; parts: { partNumber: number; partTitle: string }[] } | null {
  type RawQuestion = {
    question?: string
    options?: string[]
    correctAnswer?: number
    correctIndex?: number
    explanation?: string
  }
  const questions: EntranceQuizQuestion[] = []
  const partMeta: { partNumber: number; partTitle: string }[] = []
  for (const [i, part] of parts.entries()) {
    const partNumber = i + 1
    const partTitle = part.title || `Part ${partNumber}`
    const pool: RawQuestion[] = []
    const consider = (q: RawQuestion) => {
      const correct = q.correctIndex ?? q.correctAnswer
      if (
        typeof q.question === 'string' && q.question.trim() &&
        Array.isArray(q.options) && q.options.length >= 2 &&
        typeof correct === 'number' && correct >= 0 && correct < q.options.length
      ) {
        pool.push(q)
      }
    }
    // Placement checks use the default view: low-yield questions never appear.
    for (const section of filterSectionsForYield(part.data?.sections ?? [], false)) {
      const s = section as { type?: string; exercise?: { questions?: RawQuestion[] } } & RawQuestion
      // Authoring shapes: 'multiple-choice' sections nest questions under
      // exercise.questions; 'mcq' (Physics C) and 'quiz' (SAT lessons)
      // sections ARE a single question themselves.
      if (s.type === 'multiple-choice' && Array.isArray(s.exercise?.questions)) {
        for (const q of s.exercise.questions) consider(q)
      } else if (s.type === 'mcq' || s.type === 'quiz') {
        consider(s)
      }
    }
    if (pool.length === 0) continue
    const picks = pool.length <= 2 ? pool : [pool[0], pool[pool.length - 1]]
    partMeta.push({ partNumber, partTitle })
    for (const [j, q] of picks.entries()) {
      questions.push({
        id: `${topicSlug}-ent-p${partNumber}-${j + 1}`,
        question: q.question as string,
        options: q.options as string[],
        correctIndex: (q.correctIndex ?? q.correctAnswer) as number,
        explanation: q.explanation ?? '',
        partNumber,
        partTitle,
      })
    }
  }
  if (questions.length < 3) return null
  return { questions, parts: partMeta }
}

export default function InteractiveLessonRenderer({ topicSlug, courseSlug, courseName, preloadedParts, variantParts, totalVariants: totalVariantsProp, completionDestination, practiceModeParts: practiceModePropParts, hasVideoLesson = false }: InteractiveLessonRendererProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { data: session } = useSession()
  // The course this student studies the topic FOR: AP Calculus BC for an AB
  // lesson opened by a BC student (src/lib/course-includes.ts). Labels and
  // links only; the AP track and lesson settings keep the owning course.
  const studyCourse = useStudyCourse(courseSlug, courseName)
  const linkCourseSlug = studyCourse?.courseSlug ?? courseSlug
  const displayCourseName = studyCourse?.courseName ?? courseName
  // Stable session keys for effect deps: every session refetch returns a new
  // object, which re-ran the load effects below (duplicate API calls that
  // count against the per-user rate limit).
  const sessionUserId = session?.user?.id
  /** undefined while the session loads, null when signed out, else the user id. */
  const sessionKey = session === undefined ? undefined : (session?.user?.id ?? null)
  const totalParts = preloadedParts.length || 1
  const entersCompetitiveModeOnComplete = completionDestination === 'competitive'
  const practiceModeParts = practiceModePropParts ?? []
  const allParts = useMemo(() => Array.from({ length: totalParts }, (_, i) => (i + 1) as LessonPart), [totalParts])

  // Pre-load KaTeX lazily on mount
  useEffect(() => { preloadKatex() }, [])
  
  // Get initial part from URL parameter (e.g., ?part=2)
  const urlPart = searchParams.get('part')
  // Short first session (Phase 3 W5): the student arrived from a diagnostic's
  // results page (?from=diagnostic) or opened their current plan topic. The
  // lesson then leads with "Start with Part 1", shows where the exit quiz is,
  // and offers a stopping point after Part 1 (src/lib/first-session.ts).
  const fromDiagnostic = isFromDiagnostic(searchParams)
  const firstSession = useFirstSession(topicSlug)
  const [firstSessionChoice, setFirstSessionChoice] = useState<FirstSessionChoice | null>(null)
  // The part just finished in a first session — shows the keep-going / stop card.
  const [checkpointPart, setCheckpointPart] = useState<number | null>(null)
  const requestedPart = urlPart ? parseInt(urlPart, 10) : 1
  const initialPart = Math.min(Math.max(Number.isFinite(requestedPart) ? requestedPart : 1, 1), Math.min(totalParts, 8)) as LessonPart
  
  const [lessonPart, setLessonPart] = useState<LessonPart>(initialPart)
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set())
  const [showPracticeMode, setShowPracticeMode] = useState(false)
  const [progressLoaded, setProgressLoaded] = useState(false)
  const [unlockedParts, setUnlockedParts] = useState<Set<LessonPart>>(new Set([1])) // Part 1 always unlocked
  const [cachedTopicId, setCachedTopicId] = useState<string | null>(null)
  const queryCountRef = useRef(0) // Track API calls


  // Celebration animation state
  const [showCelebration, setShowCelebration] = useState(false)
  const [celebrationKey, setCelebrationKey] = useState(0)
  const [celebrationScore, setCelebrationScore] = useState<number | undefined>(undefined)
  const [celebrationTotal, setCelebrationTotal] = useState<number | undefined>(undefined)
  
  // Flashcard notification state
  const [showFlashcardNotification, setShowFlashcardNotification] = useState(false)
  const [flashcardNotificationData, setFlashcardNotificationData] = useState<{
    newCards: number
    totalActive: number
    topicTitle: string
    newVocabWords?: number
  } | null>(null)

  // Exit quiz state
  const [showExitQuiz, setShowExitQuiz] = useState(false)
  const [showReference, setShowReference] = useState(false)
  const [exitQuizQuestions, setExitQuizQuestions] = useState<ExitQuizQuestion[]>([])
  // "Include low-yield details" (User.lessonIncludeLowYield, lesson-yield.ts).
  // Declared here because the exit-quiz opener below reads it.
  const [includeLowYield, setIncludeLowYield] = useState(false)
  // The setting the CURRENT exit quiz was drawn with (sent with its seed).
  const [exitQuizIncludeLowYield, setExitQuizIncludeLowYield] = useState(false)
  // Seed the quiz generation so the server can regenerate + regrade this exact
  // quiz authoritatively (see /api/exit-quiz/submit). 31-bit positive int.
  const [exitQuizSeed, setExitQuizSeed] = useState<number>(0)
  // Difficulty tier the current exit quiz was generated at. The first (gating)
  // attempt is mixed (undefined) — or, for an AP track student, the track's
  // mix (src/lib/ap-track.ts); students can re-open a tiered PRACTICE quiz
  // from the results screen without weakening the mastery gate.
  const [exitQuizDifficulty, setExitQuizDifficulty] = useState<'easy' | 'medium' | 'hard' | ExitQuizTrackMix | undefined>(undefined)
  // The student's AP track mix for this course, from /api/lessons/settings
  // (resolves undefined: no track, signed out, or the request failed).
  const trackMixRef = useRef<Promise<ExitQuizTrackMix | undefined>>(Promise.resolve(undefined))
  const [exitQuizStatus, setExitQuizStatus] = useState<{
    totalAttempts: number
    hasPassed: boolean
    lastScore: number | null
    mustRedoUnit: boolean
  }>({ totalAttempts: 0, hasPassed: false, lastScore: null, mustRedoUnit: false })
  // Bumped once per quiz OPENING and used as the ExitQuiz `key`, so every fresh
  // draw gets a new component instance. Without it, re-opening the overlay
  // (retake, tiered practice) swapped the `questions` prop underneath a mounted
  // ExitQuiz that still held the finished run's answers and results screen.
  const [exitQuizRun, setExitQuizRun] = useState(0)
  const topicHasExitQuiz = hasExitQuiz(topicSlug)

  /**
   * Single entry point for showing the exit-quiz overlay: draws a fresh quiz at
   * a new seed (so a retake really is a new draw wherever the pool has more
   * than 10 items) and remounts the overlay. Returns false when the topic's
   * pool yields nothing, so callers can stay on the lesson.
   */
  // Each lesson part's vocabulary, so an exit-quiz question whose pool doesn't
  // say which part teaches it can still be placed (a failed quiz sends the
  // student back to exactly those parts, like the entrance quiz does).
  const partTerms = useMemo(
    () =>
      preloadedParts.map((p) => {
        const sections = (p.data?.sections ?? []) as { type?: string; content?: unknown; exercise?: { questions?: { question?: unknown }[] } }[]
        const text = [
          p.title,
          ...sections.map((sec) => (typeof sec.content === 'string' ? sec.content : '')),
          ...sections.flatMap((sec) => (sec.exercise?.questions ?? []).map((q) => (typeof q.question === 'string' ? q.question : ''))),
        ].join(' ')
        return termsOf(text)
      }),
    [preloadedParts],
  )
  const openExitQuiz = useCallback(
    async (requested?: 'easy' | 'medium' | 'hard' | ExitQuizTrackMix): Promise<boolean> => {
      const seed = (Math.floor(Math.random() * 0x7fffffff)) | 0
      // The gating quiz (no tier asked for) is drawn at the student's AP track
      // mix, if they have one; a slow lookup gives up after 2 s and draws untracked.
      const difficulty = requested ?? (await Promise.race([
        trackMixRef.current,
        new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 2000)),
      ]))
      let questions: ExitQuizQuestion[] = []
      try {
        // Low-yield questions are asked only of students who chose to see
        // low-yield material in the lesson.
        questions = await generateExitQuiz(topicSlug, 10, difficulty, seed, { includeLowYield })
      } catch {
        return false // topic without a usable quiz pool
      }
      if (questions.length === 0) return false
      if (partTerms.length > 1) {
        questions = questions.map((q) => {
          if (q.partNumber && q.partNumber >= 1 && q.partNumber <= partTerms.length) return q
          const idx = bestSegment(termsOf(`${q.question} ${q.options.join(' ')} ${q.explanation}`), partTerms)
          return idx >= 0 ? { ...q, partNumber: idx + 1 } : q
        })
      }
      setExitQuizSeed(seed)
      setExitQuizIncludeLowYield(includeLowYield)
      setExitQuizDifficulty(difficulty)
      setExitQuizQuestions(questions)
      setExitQuizRun((run) => run + 1)
      setShowExitQuiz(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return true
    },
    [topicSlug, includeLowYield, partTerms],
  )

  // Entrance quiz state (topic-level, e.g. moles-molar-mass). When no authored
  // entrance quiz exists (roughly half the interactive library — all of
  // Physics C, most elementary math, aliased MCAT subtopics — had no registry
  // entry, so those lessons never offered the test-out screen), fall back to a
  // quiz assembled from the lesson's OWN multiple-choice checks.
  const fallbackEntranceQuiz = useMemo(
    () => buildFallbackEntranceQuiz(topicSlug, preloadedParts),
    [topicSlug, preloadedParts],
  )
  const topicHasEntranceQuiz = hasEntranceQuiz(topicSlug) || fallbackEntranceQuiz !== null
  const [entranceQuizPhase, setEntranceQuizPhase] = useState<'choice' | 'quiz' | null>(null)
  const [entranceQuizQuestions, setEntranceQuizQuestions] = useState<EntranceQuizQuestion[]>([])
  const [entranceQuizParts, setEntranceQuizParts] = useState<{ partNumber: number; partTitle: string }[]>([])
  const [entranceQuizLoading, setEntranceQuizLoading] = useState(false)
  const [entranceQuizMasteredParts, setEntranceQuizMasteredParts] = useState<Set<number>>(new Set())

  // Variant tracking: which content variation the student is on (1-3)
  const [variant, setVariant] = useState(1)
  const totalVariants = totalVariantsProp ?? 1
  // Parts the student must redo after exit quiz failure (null = all parts)
  const [failedExitParts, setFailedExitParts] = useState<number[] | null>(null)
  // Answers to this visit's checks, so rereading a section doesn't lose them.
  const [checkMemory] = useState(() => new Map<string, unknown>())
  // Parts of that list finished in this review. The server keeps only what is
  // left, so a student who leaves comes back to the parts still to review.
  const [reviewedParts, setReviewedParts] = useState<ReadonlySet<number>>(new Set())
  const nextPart = nextPartToStudy(lessonPart, { totalParts, review: failedExitParts, reviewed: reviewedParts, testedOut: entranceQuizMasteredParts }) as LessonPart | null

  // Select the correct preloaded parts based on current variant
  const activePreloadedParts = variant <= 1 || !variantParts?.[variant]
    ? preloadedParts
    : (variantParts[variant] as PreloadedLessonPart[])

  // Lesson data from server-preloaded parts (no client-side dynamic imports needed)
  const lessonData = activePreloadedParts[lessonPart - 1]?.data ?? null

  // Exam-yield tiers (src/lib/lesson-yield.ts): low-yield sections and quiz
  // questions are hidden unless the student opts in (User.lessonIncludeLowYield).
  // Everything downstream (navigation, progress, mastery) uses this filtered
  // list, so a part completes at 100% whichever way the toggle is set.
  const rawSections = lessonData?.sections
  const sections = useMemo(() => filterSectionsForYield(rawSections ?? [], includeLowYield), [rawSections, includeLowYield])
  const partHasLowYield = useMemo(() => lessonHasLowYield(rawSections ?? []), [rawSections])

  // Update URL when lesson part changes
  const updateLessonPart = (newPart: LessonPart) => {
    setLessonPart(newPart)
    setCurrentSectionIndex(0)
    setCompletedSections(new Set())
    // Update URL without page reload
    const url = new URL(window.location.href)
    url.searchParams.set('part', newPart.toString())
    window.history.pushState({}, '', url.toString())
  }

  // Save progress to database
  // Active study time rides on every progress save (see useLessonProgressSaver).
  // The clock pauses while the entrance or exit quiz owns the screen — those
  // are timed as their own activity, not as lesson time.
  const { sendProgress } = useLessonProgressSaver({
    paused: showExitQuiz || entranceQuizPhase === 'quiz',
    unloadPayload: () => {
      if (!session?.user || (!cachedTopicId && !topicSlug)) return null
      const sectionCount = sections.length || 1
      return {
        topicId: cachedTopicId ?? undefined,
        topicSlug: cachedTopicId ? undefined : topicSlug,
        lessonPart,
        completedSections: Array.from(completedSections),
        masteryLevel: calculatePartMastery(lessonPart, completedSections.size, sectionCount, totalParts),
      }
    },
  })
  // Site-wide active time: the entrance and exit quizzes are their own activity.
  useActivitySurface(
    showExitQuiz
      ? { surface: 'EXIT_QUIZ', topicSlug }
      : entranceQuizPhase === 'quiz'
        ? { surface: 'ENTRANCE_QUIZ', topicSlug }
        : null,
  )

  const saveProgress = useCallback(async (forceTopicId?: string, isPartCompletion: boolean = false) => {
    if (!session?.user) return // Only save if user is logged in
    
    queryCountRef.current++
    const _usingCache = !!(forceTopicId || cachedTopicId)
    
    try {
      // Calculate mastery level based on overall progress
      const sectionCount = sections.length || 1
      // A part completion means the whole part. The click that finishes the
      // last section fires this save before React has added that section to
      // completedSections, and a save one section short reopened the lesson
      // at the part the student had just finished (partFromMastery).
      const doneCount = isPartCompletion ? sectionCount : completedSections.size
      const masteryLevel = calculatePartMastery(lessonPart, doneCount, sectionCount, totalParts)
      
      const response = await sendProgress({
        topicId: forceTopicId || cachedTopicId,
        topicSlug: !forceTopicId && !cachedTopicId ? topicSlug : undefined, // Fallback to slug if no ID cached
        lessonPart,
        completedSections: isPartCompletion ? Array.from({ length: sectionCount }, (_, i) => i) : Array.from(completedSections),
        masteryLevel,
        isPartCompletion, // Flag to indicate this is a part completion, not just progress save
        variant,
        // Finishing a reviewed part takes it off the saved list. The last one
        // stays: the student returns there, one click from the quiz.
        ...(isPartCompletion && failedExitParts?.length
          ? { failedExitParts: nextPart === null ? [lessonPart] : failedExitParts.filter((p) => p !== lessonPart && !reviewedParts.has(p)) }
          : {}),
      })
      
      // Check if flashcards were created (only show notification on part completion)
      const result = await response.json()
      if (isPartCompletion && result.flashcards?.created) {
        setFlashcardNotificationData({
          newCards: result.flashcards.newCards || 0,
          totalActive: result.flashcards.totalActive || 0,
          topicTitle: result.flashcards.topicTitle,
          newVocabWords: result.flashcards.newVocabWords || 0,
        })
        setShowFlashcardNotification(true)
      }
    } catch (error) {
      console.error('Failed to save progress:', error)
    }
  }, [session?.user, cachedTopicId, topicSlug, lessonPart, completedSections, totalParts, sections.length, variant, sendProgress, failedExitParts, reviewedParts, nextPart])

  // Load progress from database on mount
  useEffect(() => {
    const loadProgress = async () => {
      if (progressLoaded) return
      if (sessionKey === undefined) return

      // Non-logged-in users: offer entrance quiz if available, otherwise proceed
      if (!sessionKey) {
        if ((topicHasEntranceQuiz || fromDiagnostic) && !urlPart) {
          setEntranceQuizPhase('choice')
        }
        setProgressLoaded(true)
        return
      }
      
      try {
        queryCountRef.current++
        const response = await fetch(`/api/progress/load?topicSlug=${topicSlug}`)
        const data = await response.json()
        
        // Cache topicId to avoid future lookups
        if (data.topicId) {
          setCachedTopicId(data.topicId)
        }
        
        if (data.exists && data.progress) {
          // Restore variant and failedExitParts from DB
          const restoredVariant = data.progress.variant && data.progress.variant > 1 ? data.progress.variant : 1
          const restoredFailedParts = data.progress.failedExitParts && Array.isArray(data.progress.failedExitParts)
            ? (data.progress.failedExitParts as number[]).filter((p) => p >= 1 && p <= totalParts)
            : []

          if (restoredVariant > 1) {
            setVariant(restoredVariant)
          }

          // Mid-review after a failed exit quiz: open on the first part still
          // to review, not where the (finished) lesson left off. An address
          // left over from before the quiz names a part that isn't on the list.
          if (restoredFailedParts.length > 0) {
            setFailedExitParts(restoredFailedParts)
            setUnlockedParts(new Set(allParts))
            if (!urlPart || !restoredFailedParts.includes(initialPart)) {
              setLessonPart(restoredFailedParts[0] as LessonPart)
            }
            setProgressLoaded(true)
            return
          }

          // Determine lesson part from mastery level
          let resolvedPart = partFromMastery(Number(data.progress.masteryLevel ?? 0), totalParts) as LessonPart
          const unlocked: Set<LessonPart> = new Set([1]) // Part 1 always unlocked

          for (let i = 1; i <= resolvedPart; i++) {
            unlocked.add(i as LessonPart)
          }
          
          // Restore entrance-quiz mastered parts. Prefer the server-persisted set
          // (TopicProgress.masteredParts) so skips sync across devices; fall back
          // to localStorage for older/offline state. (#29)
          try {
            const serverParts = Array.isArray(data.progress.masteredParts)
              ? (data.progress.masteredParts as number[])
              : null
            const saved = localStorage.getItem(entranceMasteryKey(topicSlug, sessionUserId ?? null))
            {
              const savedParts: number[] = serverParts ?? (saved ? JSON.parse(saved) : [])
              if (Array.isArray(savedParts) && savedParts.length > 0) {
                const restored = new Set<number>(savedParts.filter(n => typeof n === 'number' && n >= 1 && n <= totalParts))
                setEntranceQuizMasteredParts(restored)
                // Unlock parts based on mastered parts
                for (const p of restored) {
                  unlocked.add(p as LessonPart)
                  if (p + 1 <= totalParts) unlocked.add((p + 1) as LessonPart)
                }
                // Navigate to first unmastered part instead of mastery-derived part
                if (!urlPart) {
                  let firstUnmastered: LessonPart | null = null
                  for (let i = 1; i <= totalParts; i++) {
                    if (!restored.has(i)) { firstUnmastered = i as LessonPart; break }
                  }
                  if (firstUnmastered) {
                    unlocked.add(firstUnmastered)
                    resolvedPart = firstUnmastered
                  }
                }
              }
            }
          } catch {}

          setUnlockedParts(unlocked)
          
          // Only update if not overridden by URL parameter
          if (!urlPart) {
            setLessonPart(resolvedPart)
          }
        } else if ((topicHasEntranceQuiz || fromDiagnostic) && !urlPart) {
          // Restore entrance quiz mastered parts even without DB progress
          try {
            const saved = localStorage.getItem(entranceMasteryKey(topicSlug, sessionUserId ?? null))
            if (saved) {
              const savedParts: number[] = JSON.parse(saved)
              if (Array.isArray(savedParts) && savedParts.length > 0) {
                const restored = new Set<number>(savedParts.filter(n => typeof n === 'number' && n >= 1 && n <= totalParts))
                setEntranceQuizMasteredParts(restored)
                const unlocked = new Set<LessonPart>([1 as LessonPart])
                let firstUnmastered: LessonPart | null = null
                for (let i = 1; i <= totalParts; i++) {
                  if (restored.has(i)) {
                    unlocked.add(i as LessonPart)
                    if (i + 1 <= totalParts) unlocked.add((i + 1) as LessonPart)
                  } else if (!firstUnmastered) {
                    firstUnmastered = i as LessonPart
                    unlocked.add(i as LessonPart)
                  }
                }
                setUnlockedParts(unlocked)
                if (firstUnmastered && !urlPart) {
                  setLessonPart(firstUnmastered)
                }
                setProgressLoaded(true)
                return
              }
            }
          } catch {}
          // No saved entrance quiz — offer entrance quiz choice
          setEntranceQuizPhase('choice')
        }
        
        setProgressLoaded(true)
      } catch (error) {
        console.error('Failed to load progress:', error)
        setProgressLoaded(true)
      }
    }
    
    loadProgress()
  }, [sessionKey, topicSlug, progressLoaded, urlPart, initialPart, totalParts, topicHasEntranceQuiz, fromDiagnostic, allParts, sessionUserId])
  

  // Smart batched saves: Save every 3 sections for progress tracking
  useEffect(() => {
    if (progressLoaded && completedSections.size > 0) {
      const shouldSave = completedSections.size % 3 === 0 // Every 3 sections
      if (shouldSave) {
        const timeoutId = setTimeout(() => {
          saveProgress(undefined, false) // Progress checkpoint, not part completion
        }, 0)
        return () => clearTimeout(timeoutId)
      }
    }
  }, [completedSections, progressLoaded, saveProgress])

  // Periodic auto-save every 60 seconds if there are completed sections
  useEffect(() => {
    if (!progressLoaded || completedSections.size === 0 || !session?.user) return
    const interval = setInterval(() => {
      saveProgress(undefined, false)
    }, 60000)
    return () => clearInterval(interval)
  }, [progressLoaded, completedSections.size, session?.user, saveProgress])

  // Fetch exit quiz status on mount (if topic has exit quiz)
  useEffect(() => {
    if (!topicHasExitQuiz || !sessionUserId) return
    const fetchStatus = async () => {
      try {
        const res = await fetch(`/api/exit-quiz/status?topicSlug=${encodeURIComponent(topicSlug)}`)
        if (res.ok) {
          const data = await res.json()
          setExitQuizStatus({
            totalAttempts: data.totalAttempts,
            hasPassed: data.hasPassed,
            lastScore: data.lastScore,
            mustRedoUnit: data.mustRedoUnit,
          })
        }
      } catch (err) {
        console.error('Failed to fetch exit quiz status:', err)
      }
    }
    fetchStatus()
  }, [topicHasExitQuiz, sessionUserId, topicSlug])

  // Deep link from in-class slide decks: ?exitQuiz=1 jumps straight into the
  // graded exit quiz. Students arrive here from the presentation's closing
  // slide — their "lesson" was the live class, so no self-paced parts are
  // required first (the unlock rule credits live-session attendance).
  const exitQuizDeepLinkFired = useRef(false)
  useEffect(() => {
    if (exitQuizDeepLinkFired.current || !topicHasExitQuiz) return
    if (typeof window === 'undefined') return
    // Wait for the session, so a signed-in student's AP track lookup (the
    // settings effect below) has started before the quiz is drawn.
    if (sessionKey === undefined) return
    if (!new URLSearchParams(window.location.search).has('exitQuiz')) return
    exitQuizDeepLinkFired.current = true
    // Deferred off the effect body so the overlay's state lands in a later
    // tick (and never cancelled on re-run: the ref guard fires exactly once, so
    // a cleanup could otherwise drop the quiz the student was sent to take).
    // Resolves false for a topic with no usable pool — stay on the lesson.
    void Promise.resolve().then(() => openExitQuiz())
  }, [topicHasExitQuiz, session?.user, sessionKey, openExitQuiz])

  // The student's saved choice (signed out: hidden, toggle lasts the visit),
  // and their AP difficulty track in this course (src/lib/ap-track.ts). The
  // fetch is shared with the submit-rejection path below, which re-reads the
  // track after the server refuses a quiz drawn at a stale mix.
  const loadLessonSettings = useCallback(
    (applyLowYield: (v: boolean) => void): Promise<ExitQuizTrackMix | undefined> =>
      fetch(`/api/lessons/settings${courseSlug ? `?courseSlug=${encodeURIComponent(courseSlug)}` : ''}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (typeof d?.includeLowYield === 'boolean') applyLowYield(d.includeLowYield)
          return isTrackMix(d?.apTrack?.mix) ? d.apTrack.mix : undefined
        })
        .catch(() => undefined),
    [courseSlug],
  )
  useEffect(() => {
    if (!sessionUserId) return
    let active = true
    trackMixRef.current = loadLessonSettings((v) => { if (active) setIncludeLowYield(v) })
    return () => { active = false }
  }, [sessionUserId, loadLessonSettings])

  /**
   * The submit route refused the finished quiz's AP track mix (409): the
   * student's track changed after the quiz was drawn (a teacher pinned them,
   * or a new diagnostic moved them). Nothing was recorded, so the attempt is
   * NOT counted here either; re-read the track and redraw the gating quiz.
   */
  const handleTrackMixRejected = useCallback(async () => {
    trackMixRef.current = loadLessonSettings(() => {})
    const reopened = await openExitQuiz()
    if (!reopened) setShowExitQuiz(false)
  }, [loadLessonSettings, openExitQuiz])

  /** Flip the low-yield setting, keeping the student on the same material:
   *  the current section and the completed ones are carried over by id. */
  const toggleLowYield = () => {
    const next = !includeLowYield
    const nextSections = filterSectionsForYield(rawSections ?? [], next)
    const idAt = (i: number) => (sections[i] as { id?: string } | undefined)?.id
    const indexOf = (id: string | undefined) => (id ? nextSections.findIndex((x) => (x as { id?: string }).id === id) : -1)
    let target = indexOf(idAt(currentSectionIndex))
    // The current section is being hidden: fall back to the nearest earlier one that stays.
    for (let i = currentSectionIndex - 1; target === -1 && i >= 0; i--) target = indexOf(idAt(i))
    setCurrentSectionIndex(Math.max(0, Math.min(target, nextSections.length - 1)))
    setCompletedSections((prev) => new Set([...prev].map((i) => indexOf(idAt(i))).filter((i) => i >= 0)))
    setIncludeLowYield(next)
    if (session?.user) {
      void fetch('/api/lessons/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ includeLowYield: next }),
      }).catch(() => {})
    }
  }

  const currentSection = sections?.[currentSectionIndex]
  const progress = sections?.length > 0 ? ((completedSections.size) / sections.length) * 100 : 0

  // ── Lessons v2 (site review Dec 2026, Plan B) ──────────────────────────
  // Section-level resume: finished sections are kept in localStorage per
  // topic, part and variant (src/lib/lesson-engine.ts), and a part reopens at
  // its first unfinished section. Server progress stays part-level.
  const resumeKey = sectionProgressKey(topicSlug, lessonPart, variant, sessionUserId ?? null)
  const resumeKeys = useMemo(() => sectionKeys(sections as never[]), [sections])
  const restoredKeyRef = useRef<string | null>(null)
  useEffect(() => {
    if (!progressLoaded || sections.length === 0 || restoredKeyRef.current === resumeKey) return
    restoredKeyRef.current = resumeKey
    const saved = new Set(loadSectionProgress(resumeKey))
    const done = new Set<number>()
    resumeKeys.forEach((k, i) => { if (saved.has(k)) done.add(i) })
    if (done.size === 0) return
    // Restoring from localStorage (an external store) once per part: the
    // effect is the right place, and it runs once per resumeKey.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompletedSections((prev) => new Set([...prev, ...done]))
    setCurrentSectionIndex(resumeIndex(sections.length, done))
  }, [progressLoaded, resumeKey, resumeKeys, sections.length])
  useEffect(() => {
    if (restoredKeyRef.current !== resumeKey) return
    saveSectionProgress(resumeKey, [...completedSections].map((i) => resumeKeys[i]).filter(Boolean))
  }, [completedSections, resumeKey, resumeKeys])

  // Set by "Reread this section": the check to return to.
  const [rereadReturn, setRereadReturn] = useState<number | null>(null)

  
  const handleNext = async () => {
    if (checkpointPart !== null) setCheckpointPart(null)
    setRereadReturn(null)
    // Section-level resume: record the section being left before any part
    // switch below clears completedSections.
    saveSectionProgress(resumeKey, [...completedSections, currentSectionIndex].map((i) => resumeKeys[i]).filter(Boolean))
    // Mark current section as complete when moving to next
    if (!completedSections.has(currentSectionIndex)) {
      setCompletedSections(prev => new Set([...prev, currentSectionIndex]))
    }
    
    // Special case: Part 2 Section 6 (last section) - enter practice mode instead of advancing
    if (topicSlug === 'the-unit-circle' && lessonPart === 2 && currentSectionIndex === sections.length - 1) {
      setShowPracticeMode(true)
      return
    }
    
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // On final section of a part, save progress and initialize flashcards
      // This triggers flashcard notification BEFORE transitioning to next part
      saveProgress(undefined, true) // Part completion - trigger flashcards
      trackLessonPartComplete(topicSlug, lessonPart)
      // Whole-lesson completion (key event): this was the last part left to
      // read — no later part the entrance quiz did not test out. A review run
      // after a failed exit quiz is revisiting parts, not finishing the lesson.
      {
        const isReviewRun = !!failedExitParts && failedExitParts.length > 0
        let hasLaterPart = false
        for (let i = lessonPart + 1; i <= totalParts; i++) if (!entranceQuizMasteredParts.has(i)) hasLaterPart = true
        if (!isReviewRun && !hasLaterPart) trackLessonComplete(linkCourseSlug || getCourseSlugFromTopic(topicSlug) || '', topicSlug)
      }
      
      // Multi-part lesson navigation
      if (lessonPart === 2 && topicSlug === 'the-unit-circle') {
        // Unit circle: Part 2 → Practice Mode
        setShowPracticeMode(true)
      } else if (nextPart !== null || lessonPart < totalParts) {
        if (nextPart) {
          if (failedExitParts?.length) setReviewedParts((prev) => new Set([...prev, lessonPart]))
          setUnlockedParts(prev => new Set([...prev, nextPart]))
          updateLessonPart(nextPart)
          setCurrentSectionIndex(0)
          setCompletedSections(new Set())
          // First session: after Part 1, offer a stopping point (not when the
          // student asked to read the whole lesson).
          if (lessonPart === 1 && firstSession.active && firstSessionChoice !== 'full') setCheckpointPart(1)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else if (topicHasExitQuiz && !exitQuizStatus.hasPassed) {
          // No more unmastered parts — show exit quiz
          await openExitQuiz()
          return
        } else {
          // Every remaining part was tested out and there is no quiz left:
          // this click finishes the lesson — show the completion panel.
          setCompletedSections(new Set(sections.map((_, i) => i)))
        }
      } else if (topicHasExitQuiz && !exitQuizStatus.hasPassed) {
        // Show exit quiz regardless of completion destination
        await openExitQuiz()
        return
      } else if (entersCompetitiveModeOnComplete) {
        // On final section, save full mastery, then STAY on the completion
        // panel (lessonFinished) — its primary action is the student's next
        // study step, with Competitive Mode offered as a secondary link. Never
        // auto-redirect a student off the completion screen (owner rule
        // 2026-09-28: Competitive is secondary).
        const allSections = new Set(sections.map((_, i) => i))
        setCompletedSections(allSections)
        const finalSave = async () => {
          if (session?.user) {
            try {
              await sendProgress({
                topicSlug,
                lessonPart: totalParts,
                completedSections: Array.from(allSections),
                masteryLevel: 1.0, // Full mastery
              })
              // Trigger competitive mode unlock check so the profile is ready
              fetch('/api/competitive/unlock-check').catch(() => {})
            } catch (error) {
              console.error('Failed to save final progress:', error)
            }
          }
        }
        finalSave()
      } else {
        // Fallback: mark as complete
        setCompletedSections(new Set(sections.map((_, i) => i)))
      }
    }
  }

  const handlePrevious = () => {
    setRereadReturn(null)
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSectionComplete = (score?: number, total?: number) => {
    if (!currentSection) return
    setCompletedSections(prev => new Set([...prev, currentSectionIndex]))
    
    // Trigger celebration animation for exercise completions
    const isExercise = isCheckSectionType(currentSection.type)
    if (isExercise) {
      setCelebrationScore(score)
      setCelebrationTotal(total)
      setCelebrationKey(prev => prev + 1)
      setShowCelebration(true)
    }

    // Record the section's score for the teacher's report (fire-and-forget).
    // Checks report FIRST-TRY results: `score` is the number right on the
    // first attempt (lessons v2 check loop), not after hints or a retry.
    if (session?.user && typeof score === 'number' && typeof total === 'number' && total > 0) {
      const answered = Math.min(Math.round(total), 50)
      postQuestionActivity([{
        source: 'LESSON',
        topicSlug,
        questionKey: `${topicSlug}:p${lessonPart}:s${currentSectionIndex}`,
        answered,
        correct: Math.max(0, Math.min(Math.round(score), answered)),
      }])
    }
  }

  // Exit quiz completion handler
  // Re-open the exit quiz as a tiered PRACTICE run (fresh seed, chosen tier).
  // Does not gate mastery — it's for "study where you are" drilling.
  const startExitQuizPractice = async (difficulty: 'easy' | 'medium' | 'hard') => {
    await openExitQuiz(difficulty)
  }

  /**
   * Real retake: a NEW graded attempt at the same tier, not a dismissal. The
   * results screen's retake button used to call onComplete, which merely closed
   * the overlay (and, on multi-variant topics, kicked the student back through
   * lesson parts) — so "🔄 Retake Quiz" never actually retook anything.
   * The finished attempt has already been submitted and scored server-side, so
   * all that is left here is to fold it into the local status and redraw.
   */
  const handleExitQuizRetake = async (score: number) => {
    setExitQuizStatus(prev => ({
      ...prev,
      totalAttempts: prev.totalAttempts + 1,
      lastScore: score,
      mustRedoUnit: false,
    }))
    const reopened = await openExitQuiz(exitQuizDifficulty)
    if (!reopened) setShowExitQuiz(false) // pool gone — fall back to the lesson
  }

  /** What a failed quiz sends the student back to, saved as soon as it is known. */
  const saveReviewList = (partsToRedo: number[]) => {
    // Lessons with content variants move to the next variant for the review.
    const nextVariant = totalVariants > 1 && variant < totalVariants ? variant + 1 : variant
    // The review starts each part from its first section.
    clearSectionProgress(topicSlug, sessionUserId ?? null)
    // Forget this visit's answers too, or a check finished earlier reopens as
    // already answered and never marks its section complete (Next stays locked).
    checkMemory.clear()
    if (session?.user) {
      sendProgress({
        topicId: cachedTopicId,
        topicSlug: !cachedTopicId ? topicSlug : undefined,
        lessonPart: partsToRedo[0],
        completedSections: [],
        masteryLevel: 0,
        variant: nextVariant,
        failedExitParts: partsToRedo,
      }).catch(err => console.error('Failed to save the review list:', err))
    }
    return nextVariant
  }

  const handleExitQuizComplete = (score: number, total: number, passed: boolean, mustRedoUnit: boolean, _wrongTopicSlugs?: string[], wrongPartNumbers?: number[]) => {
    setShowExitQuiz(false)
    setExitQuizStatus(prev => ({
      ...prev,
      totalAttempts: prev.totalAttempts + 1,
      hasPassed: passed || prev.hasPassed,
      lastScore: score,
      mustRedoUnit: !passed && mustRedoUnit,
    }))

    if (passed) {
      // Passed: the quiz's results screen already led with the next study
      // step (and offered Competitive as a secondary link); this is its
      // "Back to the lesson" action, so just return to the lesson.
      setFailedExitParts(null)
      setEntranceQuizPhase(null)
    } else {
      // Failed (any score): like the entrance quiz, the student reviews the
      // parts their missed questions came from — every part if none could be
      // placed — and the quiz returns with fresh questions after the last one.
      // Lessons with content variants move to the next variant for that
      // review; single-variant lessons re-read the same parts. (Owner, Oct
      // 2026: a plain "retry" after a presented lesson taught nothing.)
      const placed = (wrongPartNumbers ?? []).filter((p) => p >= 1 && p <= totalParts)
      const partsToRedo = placed.length > 0 ? placed : Array.from({ length: totalParts }, (_, i) => i + 1)

      setVariant(saveReviewList(partsToRedo))
      setFailedExitParts(partsToRedo)
      setReviewedParts(new Set())
      updateLessonPart(partsToRedo[0] as LessonPart)
      // A refresh now should land in the review, not reopen the quiz.
      const url = new URL(window.location.href)
      url.searchParams.delete('exitQuiz')
      window.history.replaceState({}, '', url.toString())
      // A student who came straight from a presentation has no progress row,
      // so the entrance-quiz choice screen may still be queued — the review
      // starts on the first part to study, not there.
      setEntranceQuizPhase(null)

      // The review list is where the student is sent; every other part stays
      // open too, to reread before the next try.
      setUnlockedParts(new Set(allParts))

      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Entrance quiz: load questions when user chooses to take it. Authored
  // quizzes win; otherwise use the quiz built from the lesson's own questions.
  const handleStartEntranceQuiz = useCallback(async () => {
    setEntranceQuizLoading(true)
    const data = (await loadEntranceQuiz(topicSlug)) ?? fallbackEntranceQuiz
    if (data) {
      setEntranceQuizQuestions(data.questions)
      setEntranceQuizParts(data.parts)
      setEntranceQuizPhase('quiz')
    } else {
      // Fallback: no quiz found, proceed to lesson
      setEntranceQuizPhase(null)
    }
    setEntranceQuizLoading(false)
  }, [topicSlug, fallbackEntranceQuiz])

  // Aced-entrance-quiz persistence, run as soon as the results screen shows
  // every part mastered — BEFORE the student picks a destination — so the
  // results screen can lead with the next study step (StudyPlanNextUp) and
  // its links can navigate straight away without losing the test-out. One
  // request carries masteredParts AND full mastery, so the flashcard unlock
  // (entrance-mastery waiver in flashcard-unlock.ts) sees both together.
  const entranceMasteryPersistedRef = useRef(false)
  const persistEntranceMastery = useCallback(async (quizMasteredParts: Set<number>): Promise<{ saved: boolean }> => {
    const masteredParts = new Set(
      [...quizMasteredParts].filter((p) => Number.isInteger(p) && p >= 1 && p <= totalParts),
    )
    if (masteredParts.size !== totalParts) return { saved: false }
    try {
      localStorage.setItem(entranceMasteryKey(topicSlug, sessionUserId ?? null), JSON.stringify(Array.from(masteredParts)))
    } catch {}
    if (!session?.user) return { saved: false }
    try {
      const res = await sendProgress({
        topicId: cachedTopicId,
        topicSlug: !cachedTopicId ? topicSlug : undefined,
        lessonPart: totalParts,
        completedSections: [],
        masteryLevel: 1.0,
        isPartCompletion: true,
        masteredParts: Array.from(masteredParts),
      })
      if (!res.ok) return { saved: false }
      entranceMasteryPersistedRef.current = true
      // Trigger competitive mode unlock check so the profile is created/updated
      fetch('/api/competitive/unlock-check').catch(() => {})
      return { saved: true }
    } catch {
      return { saved: false }
    }
  }, [totalParts, topicSlug, session?.user, sessionUserId, cachedTopicId, sendProgress])

  // Entrance quiz completion: skip mastered parts, credit them
  const handleEntranceQuizComplete = useCallback((quizMasteredParts: Set<number>, destination?: 'dashboard' | 'course' | 'competitive') => {
    // Only parts this LESSON has can be credited. Several entrance quizzes
    // have 7 parts gating a 5-part lesson, and counting the overflow let a
    // student who mastered any 5 of the 7 quiz parts (say 1-3, 6, 7) reach
    // size === totalParts and be granted full mastery with parts 4-5 failed.
    const masteredParts = new Set(
      [...quizMasteredParts].filter((p) => Number.isInteger(p) && p >= 1 && p <= totalParts),
    )
    setEntranceQuizPhase(null)
    setEntranceQuizMasteredParts(masteredParts)

    // Persist mastered parts to localStorage so students can leave and return
    if (masteredParts.size > 0) {
      try {
        localStorage.setItem(
          entranceMasteryKey(topicSlug, sessionUserId ?? null),
          JSON.stringify(Array.from(masteredParts))
        )
      } catch {}
      // Also persist server-side (TopicProgress.masteredParts) so skips sync
      // across devices (#29). The save route never downgrades mastery/status.
      // Already done when persistEntranceMastery ran for a full test-out.
      if (session?.user && !entranceMasteryPersistedRef.current) {
        sendProgress({
          topicId: cachedTopicId,
          topicSlug: !cachedTopicId ? topicSlug : undefined,
          masteredParts: Array.from(masteredParts),
        }).catch(() => {})
      }
    }

    if (masteredParts.size === 0) {
      // No parts mastered — start from part 1 normally
      return
    }

    // Unlock all mastered parts + the first unmastered part
    const unlocked = new Set<LessonPart>([1 as LessonPart])
    let firstUnmastered: LessonPart | null = null

    for (let i = 1; i <= totalParts; i++) {
      if (masteredParts.has(i)) {
        unlocked.add(i as LessonPart)
        // Also unlock the next part after each mastered part
        if (i + 1 <= totalParts) unlocked.add((i + 1) as LessonPart)
      } else if (!firstUnmastered) {
        firstUnmastered = i as LessonPart
        unlocked.add(i as LessonPart)
      }
    }

    setUnlockedParts(unlocked)

    if (masteredParts.size === totalParts) {
      // All parts mastered! Save full mastery directly (bypasses calculatePartMastery
      // which would return ~0 since lessonPart/completedSections haven't advanced yet)
      // — unless persistEntranceMastery already saved it from the results screen.
      if (session?.user && !entranceMasteryPersistedRef.current) {
        sendProgress({
          topicId: cachedTopicId,
          topicSlug: !cachedTopicId ? topicSlug : undefined,
          lessonPart: totalParts,
          completedSections: [],
          masteryLevel: 1.0,
          isPartCompletion: true,
          masteredParts: Array.from(masteredParts),
        })
          .then(() => {
            // Trigger competitive mode unlock check so the profile is created/updated
            fetch('/api/competitive/unlock-check').catch(() => {})
          })
          .catch(console.error)
      }
      if (destination === 'dashboard') {
        router.push('/dashboard')
      } else if (destination === 'course') {
        router.push(`/courses/${linkCourseSlug || 'ap-chemistry'}`)
      } else if (destination === 'competitive') {
        router.push(competitiveHrefForCourse(linkCourseSlug, topicSlug))
      }
    } else {
      // Jump to first unmastered part
      const targetPart = firstUnmastered || (1 as LessonPart)
      updateLessonPart(targetPart)
      // Save partial progress for mastered parts
      if (session?.user) {
        const partWeight = 1.0 / Math.max(totalParts, 1)
        // Calculate mastery based on the number of mastered parts
        const masteryLevel = Math.min(0.999, masteredParts.size * partWeight)
        sendProgress({
          topicId: cachedTopicId,
          topicSlug: !cachedTopicId ? topicSlug : undefined,
          lessonPart: targetPart,
          completedSections: [],
          masteryLevel,
          isPartCompletion: true,
        }).catch(console.error)
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [totalParts, topicSlug, linkCourseSlug, router, session?.user, sessionUserId, cachedTopicId, sendProgress])

  const [retryCounts, setRetryCounts] = useState<Record<number, number>>({})
  const isCurrentSectionComplete = completedSections.has(currentSectionIndex)

  // ── Lessons v2 (site review Dec 2026, Plan B), continued ──────────
  // Check loop: a check's answers survive a trip back to the reading
  // ("Reread this section"), keyed by part, variant, section and retry (checkMemory above).
  const rereadFrom = currentSection ? rereadTarget(sections as never[], currentSectionIndex) : null
  const handleReread = useCallback(() => {
    if (rereadFrom === null) return
    setRereadReturn(currentSectionIndex)
    setCurrentSectionIndex(rereadFrom)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [rereadFrom, currentSectionIndex])
  const checkContext = useMemo(
    () => ({
      topicSlug,
      memory: checkMemory,
      memoryKey: `${lessonPart}:${variant}:${currentSection?.id ?? currentSectionIndex}:${retryCounts[currentSectionIndex] || 0}`,
      onReread: rereadFrom === null ? null : handleReread,
    }),
    [topicSlug, checkMemory, lessonPart, variant, currentSection?.id, currentSectionIndex, retryCounts, rereadFrom, handleReread],
  )

  // Warm-up: at the start of Part N > 1, two retrieval questions from Part
  // N-1's own checks. Optional, never required for completion.
  const [warmupDone, setWarmupDone] = useState<Set<string>>(new Set())
  const warmupKey = `${lessonPart}:${variant}`
  const previousPartSections = activePreloadedParts[lessonPart - 2]?.data?.sections
  const warmupQuestions = useMemo(
    () =>
      lessonPart > 1 && previousPartSections
        ? pickWarmupQuestions(filterSectionsForYield(previousPartSections, includeLowYield) as never[], `${topicSlug}:${lessonPart}:${variant}`)
        : [],
    [lessonPart, previousPartSections, includeLowYield, topicSlug, variant],
  )
  const showWarmup =
    warmupQuestions.length > 0 && currentSectionIndex === 0 && !completedSections.has(0) && !warmupDone.has(warmupKey)

  // Module navigator: every section of this part, with state and minutes.
  const navItems = useMemo(() => {
    const states = navStates(sections as never[], completedSections, currentSectionIndex)
    return sections.map((sec, i) => ({
      label: sectionLabel(sec as never, i),
      minutes: sectionMinutes(sec as never),
      state: states[i],
      isCheck: isCheckSectionType((sec as { type?: unknown }).type),
    }))
  }, [sections, completedSections, currentSectionIndex])
  const goToSection = (index: number) => {
    if (index === currentSectionIndex) return
    // Leaving a reading step forward counts it as read, as Next does.
    if (index > currentSectionIndex && !isCheckSectionType(currentSection?.type) && !completedSections.has(currentSectionIndex)) {
      setCompletedSections((prev) => new Set([...prev, currentSectionIndex]))
    }
    setRereadReturn(null)
    setCurrentSectionIndex(index)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Render-time display fixes (duplicated opener, "Exit Quiz" block titles,
  // try-first worked examples); the lesson data itself is unchanged.
  const displayed = useMemo(
    () => (currentSection ? prepareSectionForDisplay(currentSection as { id?: string; type?: string; content?: string; title?: string; [key: string]: unknown }) : null),
    [currentSection],
  )

  const handleRetrySection = useCallback(() => {
    setCompletedSections(prev => {
      const next = new Set(prev)
      next.delete(currentSectionIndex)
      return next
    })
    setRetryCounts(prev => ({ ...prev, [currentSectionIndex]: (prev[currentSectionIndex] || 0) + 1 }))
  }, [currentSectionIndex])
  
  // Check if current section requires completion before proceeding: every
  // check type (src/lib/lesson-section-schema.ts CHECK_SECTION_TYPES, which
  // includes Physics C's 'mcq') plus the unit-circle games.
  const currentSectionRequiresCompletion = 
    !!currentSection && (
      isCheckSectionType(currentSection.type) ||
      (currentSection.type === 'text' && currentSection.content?.includes('[UNIT_CIRCLE_GAME]')) ||
      (currentSection.type === 'text' && currentSection.content?.includes('[FULL_UNIT_CIRCLE_GAME]'))
    )
  
  // Disable Next button if it's an exercise that hasn't been completed
  const canProceedToNext = !currentSectionRequiresCompletion || isCurrentSectionComplete

  // Lesson fully finished on THIS surface: viewing the last section of the
  // final unmastered part with every section complete, and no exit quiz left
  // to take. Drives the completion panel below the navigation buttons (next
  // study step first, Competitive Mode secondary) — including for lessons
  // configured with completionDestination 'competitive', which no longer
  // auto-redirect.
  const hasLaterUnmasteredPart = nextPart !== null
  const lessonFinished =
    !hasLaterUnmasteredPart &&
    sections.length > 0 &&
    currentSectionIndex === sections.length - 1 &&
    completedSections.size >= sections.length &&
    (!topicHasExitQuiz || exitQuizStatus.hasPassed)

  // Keyboard navigation for lessons
  useLessonKeyboard({
    onNext: handleNext,
    onPrevious: handlePrevious,
    canGoNext: !!currentSection && canProceedToNext,
    canGoPrevious: !!currentSection && currentSectionIndex > 0,
    enabled: !showPracticeMode && !!currentSection,
  })

  // "Lesson Complete!" fallback when there is no study-plan next step.
  const lessonCompleteFallback = (secondary: boolean) => (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Link
        href={linkCourseSlug ? `/courses/${linkCourseSlug}` : '/topics'}
        className={
          secondary
            ? 'px-6 py-3 rounded-xl font-semibold border-2 border-accent-light dark:border-accent-hover text-accent-hover dark:text-accent-muted hover:bg-accent-subtle dark:hover:bg-accent-light/30 text-center'
            : 'px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg text-center'
        }
      >
        Back to course
      </Link>
      <Link
        href="/topics"
        className="px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 text-center"
      >
        Browse more topics
      </Link>
    </div>
  )

  // Lesson title for progress bar and bookmark
  const lessonTitle = preloadedParts[lessonPart - 1]?.title || topicSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())

  // Show exit quiz overlay. Checked BEFORE the entrance-quiz phases: a
  // deep-linked student ("Open the exit quiz" on a presentation's last slide)
  // may be brand new to this lesson, and the entrance-quiz choice screen must
  // not shadow the quiz they were sent to take.
  if (showExitQuiz && exitQuizQuestions.length > 0) {
    return (
      <ExitQuiz
        // New instance per draw — otherwise a retake/practice redraw lands on
        // the previous run's finished results screen.
        key={exitQuizRun}
        topicSlug={topicSlug}
        topicTitle={lessonTitle}
        courseSlug={linkCourseSlug}
        questions={exitQuizQuestions}
        seed={exitQuizSeed}
        difficulty={exitQuizDifficulty}
        includeLowYield={exitQuizIncludeLowYield}
        onPracticeAtDifficulty={startExitQuizPractice}
        onRetake={handleExitQuizRetake}
        onTrackMixRejected={handleTrackMixRejected}
        onNeedsReview={saveReviewList}
        reviewParts={preloadedParts.length > 1 ? preloadedParts.map((p, i) => ({ partNumber: i + 1, title: p.title })) : undefined}
        onComplete={handleExitQuizComplete}
        onCancel={() => setShowExitQuiz(false)}
        previousAttempts={exitQuizStatus.totalAttempts}
        lastScore={exitQuizStatus.lastScore}
        mustRedoUnit={exitQuizStatus.mustRedoUnit}
        variant={variant}
        alreadyCleared={exitQuizStatus.hasPassed}
      />
    )
  }

  // Entrance quiz: show choice or quiz before lesson starts
  if (entranceQuizPhase === 'choice') {
    const topicTitle = preloadedParts[0]?.title || topicSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    if (firstSession.active) {
      // The short first session leads with Part 1 (~minutes from the part's
      // section count), with the whole lesson and the exit quiz as the
      // secondary paths; the entrance quiz stays available as a text link.
      const part1Sections = filterSectionsForYield(preloadedParts[0]?.data?.sections ?? [], includeLowYield).length
      const begin = (choice: FirstSessionChoice) => {
        setFirstSessionChoice(choice)
        trackLessonFirstSessionStart(topicSlug, courseSlug, choice)
        setEntranceQuizPhase(null)
        // No usable quiz pool resolves false and leaves the student at Part 1.
        if (choice === 'quiz') void openExitQuiz()
      }
      return (
        <FirstSessionChoiceScreen
          topicTitle={topicTitle}
          courseName={displayCourseName}
          totalParts={totalParts}
          partMinutes={estimatePartMinutes(part1Sections)}
          hasExitQuiz={topicHasExitQuiz && !exitQuizStatus.hasPassed}
          hasEntranceQuiz={topicHasEntranceQuiz}
          entranceQuizLoading={entranceQuizLoading}
          onChoice={begin}
          onEntranceQuiz={handleStartEntranceQuiz}
          videoHref={hasVideoLesson ? `/topics/${topicSlug}/video` : null}
        />
      )
    }
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
          <div className="text-5xl mb-4">📚</div>
          <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">{topicTitle}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            This lesson has <strong>{totalParts} parts</strong>. How would you like to start?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setEntranceQuizPhase(null)}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Start from the Beginning
            </button>
            <button
              onClick={handleStartEntranceQuiz}
              disabled={entranceQuizLoading}
              className="px-6 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-hover disabled:opacity-50 transition-colors shadow-lg"
            >
              {entranceQuizLoading ? 'Loading Quiz...' : 'Take Entrance Quiz'}
            </button>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
            Already know some of this material? Take the entrance quiz to skip parts you&apos;ve mastered.
          </p>
          {hasVideoLesson && (
            <Link href={`/topics/${topicSlug}/video`} className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-hover dark:text-accent-muted">
              Watch the video lesson instead →
            </Link>
          )}
        </div>
      </div>
    )
  }

  if (entranceQuizPhase === 'quiz' && entranceQuizQuestions.length > 0) {
    const topicTitle = preloadedParts[0]?.title || topicSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    return (
      <TopicEntranceQuiz
        topicTitle={topicTitle}
        topicSlug={topicSlug}
        courseSlug={linkCourseSlug}
        questions={entranceQuizQuestions}
        partTitles={entranceQuizParts}
        onComplete={handleEntranceQuizComplete}
        onAllPartsMastered={persistEntranceMastery}
        onCancel={() => setEntranceQuizPhase(null)}
      />
    )
  }

  if (!lessonData) {
    return <div>No interactive lesson available for this part.</div>
  }

  // Show practice mode if requested
  if (showPracticeMode && topicSlug === 'the-unit-circle') {
    // Use different practice mode for Part 2
    if (lessonPart === 2) {
      return (
        <Part2PracticeMode 
          onBack={() => setShowPracticeMode(false)} 
          onComplete={() => {
            setShowPracticeMode(false)
            if (totalParts >= 3) {
              setUnlockedParts(prev => new Set([...prev, 3 as LessonPart])) // Unlock Part 3
              updateLessonPart(3 as LessonPart) // Move to part 3 after completing Part 2 practice
            }
          }}
        />
      )
    }
    
    // Part 1 practice mode (counting method)
    if (lessonPart === 1) {
      return (
        <IndependentPracticeMode 
          onBack={() => setShowPracticeMode(false)} 
          onComplete={() => {
            setShowPracticeMode(false)
            if (totalParts >= 2) {
              setUnlockedParts(prev => new Set([...prev, 2 as LessonPart]))
              updateLessonPart(2 as LessonPart) // Move to part 2 after completing practice
            }
          }}
        />
      )
    }
    
    // Parts 3 and 4 don't have practice modes yet
    setShowPracticeMode(false)
  }

  if (!currentSection) {
    return <div>No interactive lesson available</div>
  }

  return (
    <LessonYieldContext.Provider value={includeLowYield}>
      {/* Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Sticky lesson progress bar */}
      <LessonProgressBar
        currentStep={currentSectionIndex}
        totalSteps={sections.length}
        completedSteps={completedSections}
        lessonTitle={lessonTitle}
        partNumber={lessonPart}
        totalParts={totalParts > 1 ? totalParts : undefined}
      />
      
      {/* Celebration animation */}
      <CorrectAnswerCelebration
        key={celebrationKey}
        show={showCelebration}
        onDone={() => setShowCelebration(false)}
        score={celebrationScore}
        total={celebrationTotal}
      />

      <div className="space-y-6">
      {/* Short first session: where this part sits on the way to the exit quiz. */}
      {firstSession.active && totalParts > 1 && (
        <FirstSessionProgressLine
          part={lessonPart}
          totalParts={totalParts}
          hasExitQuiz={topicHasExitQuiz}
          quizPassed={exitQuizStatus.hasPassed}
        />
      )}
      {/* After Part 1 in a first session: keep going, or stop with the place saved. */}
      {checkpointPart !== null && (
        <FirstSessionCheckpoint
          completedParts={checkpointPart}
          totalParts={totalParts}
          placeSaved={!!session?.user}
          stopHref={linkCourseSlug ? `/courses/${linkCourseSlug}` : '/dashboard'}
          onContinue={() => setCheckpointPart(null)}
        />
      )}
      {/* Enrichment notice for topics beyond the current exam's scope */}
      {isBeyondExam(topicSlug) && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 dark:border-amber-600/60 dark:bg-amber-900/20">
          <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
            🔭 Beyond the AP exam
          </p>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
            This topic goes beyond what the current AP exam tests. It&apos;s optional
            enrichment for students who want to dig deeper. You won&apos;t need it on
            test day.
          </p>
        </div>
      )}
      {/* Video preference: only where a video lesson exists to prefer. */}
      {hasVideoLesson && session?.user && <PreferVideoToggle videoHref={`/topics/${topicSlug}/video`} />}
      {/* Exam-yield toggle: shown only when this part has low-yield material. */}
      {partHasLowYield && (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
          <div>
            <p id="low-yield-label" className="text-sm font-semibold text-gray-900 dark:text-white">Include low-yield details</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Extra depth the exam rarely tests. Hidden by default; shown in labelled boxes when on.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={includeLowYield}
            aria-labelledby="low-yield-label"
            onClick={toggleLowYield}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${includeLowYield ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${includeLowYield ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        </div>
      )}
      {/* Part Navigation Menu - Show for multi-part lessons (hide if only 1 unmastered part remains) */}
      {preloadedParts.length > 1 && (preloadedParts.length - entranceQuizMasteredParts.size) > 1 && (
        <div className="bg-gradient-to-r from-indigo-100/80 via-accent-light/80 to-pink-100/80 dark:from-indigo-900/40 dark:via-accent-light/40 dark:to-pink-900/40 backdrop-blur-sm rounded-2xl p-5 border-2 border-indigo-200/70 dark:border-indigo-700/50 shadow-lg">
          {failedExitParts && failedExitParts.length > 0 && !exitQuizStatus.hasPassed && (
            <p className="mb-3 text-sm text-gray-700 dark:text-gray-300">
              Reviewing the part{failedExitParts.length === 1 ? '' : 's'} your last exit quiz missed. The quiz comes back with new questions when you finish {failedExitParts.length === 1 ? 'it' : 'them'}.
            </p>
          )}
          {/* Variant indicator */}
          {variant > 1 && totalVariants > 1 && (
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-accent-hover dark:text-accent-muted">
              <span className="bg-accent-light dark:bg-accent-light px-2 py-0.5 rounded-full">
                Attempt {variant} of {totalVariants}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Jump to:</span>
              <div className="flex gap-2 flex-wrap">
                {activePreloadedParts.map((partConfig, index) => {
                  const partNumber = (index + 1) as LessonPart
                  if (!partConfig) return null
                  const isUnlocked = unlockedParts.has(partNumber)
                  // Hide parts mastered via entrance quiz (only in non-retry mode)
                  if (!failedExitParts && entranceQuizMasteredParts.has(partNumber)) return null
                  const toReview = !!failedExitParts?.includes(partNumber) && !reviewedParts.has(partNumber)

                  return (
                    <button
                      key={`${topicSlug}-part-${partNumber}`}
                      onClick={() => isUnlocked && updateLessonPart(partNumber)}
                      disabled={!isUnlocked}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        lessonPart === partNumber
                          ? 'bg-accent text-white shadow-lg'
                          : isUnlocked
                          ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-accent-light dark:hover:bg-accent-light/30'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {!isUnlocked && '🔒 '}Part {partNumber}: <InlineLatex text={partConfig.title} />
                      {toReview && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Review</span>}
                    </button>
                  )
                })}
            </div>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Currently viewing: <span className="font-bold text-accent-hover dark:text-accent-muted">
              Part {lessonPart}
            </span>
          </div>
        </div>
        </div>
      )}
      
      {/* Progress Bar */}
      <div className="space-y-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-accent-light/50 dark:border-accent/20 shadow-md">
        <div className="bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
          <div 
            className="h-full transition-all duration-500 ease-out shadow-md animate-gradient"
            style={{ 
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #9333ea 0%, #ec4899 25%, #a855f7 50%, #ec4899 75%, #9333ea 100%)',
              backgroundSize: '200% 100%'
            }}
          />
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 dark:text-gray-400 font-medium">
            Section {currentSectionIndex + 1} of {sections.length}
          </span>
          <span className="text-accent-hover dark:text-accent-muted font-bold">
            {Math.round(progress)}% Complete
          </span>
        </div>
      </div>

      {/* Module navigator: this part's sections, done / skipped / locked, minutes. */}
      {sections.length > 1 && (
        <ModuleNavigator
          items={navItems}
          partLabel={totalParts > 1 ? `Part ${lessonPart} of ${totalParts}` : null}
          onSelect={goToSection}
        />
      )}

      {/* Lesson Toolbar */}
      <div className="flex items-center justify-end gap-2 flex-wrap">
        <TextToSpeech text={sectionSpeechText((displayed?.section ?? currentSection) as never)} />
        <MarkForReview cardId={`${topicSlug}-part${lessonPart}-section${currentSectionIndex}`} />
        <ScratchPad storageKey={`${topicSlug}-part${lessonPart}`} />
        {isSatMathTopic(topicSlug) && <DesmosCalculatorLink />}
        {courseSlug && hasReferenceSheet(courseSlug) && (
          <button
            onClick={() => setShowReference(true)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            📋 Reference Sheet
          </button>
        )}
        <PrintButton />
        <FontSizeAdjuster />
      </div>

      {courseSlug && <ReferenceSheetModal open={showReference} onClose={() => setShowReference(false)} courseSlug={courseSlug} />}

      {/* Back from "Reread this section" to the question that sent the student here. */}
      {rereadReturn !== null && rereadReturn > currentSectionIndex && (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-amber-700/60 dark:bg-amber-900/20">
          <p className="text-sm text-amber-900 dark:text-amber-200">Reread this section, then go back and try the question again.</p>
          <button
            type="button"
            onClick={() => { const back = rereadReturn; setRereadReturn(null); setCurrentSectionIndex(back); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Back to the question
          </button>
        </div>
      )}

      {/* Warm-up: two quick questions from the previous part (optional). */}
      {showWarmup && (
        <LessonWarmup
          key={warmupKey}
          questions={warmupQuestions}
          previousPart={lessonPart - 1}
          onDone={() => setWarmupDone((prev) => new Set([...prev, warmupKey]))}
        />
      )}

      {/* Current Section Content */}
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl shadow-2xl p-4 sm:p-10 border-2 border-accent-light/50 dark:border-accent/20 sm:min-h-[500px] transition-all duration-300 hover:shadow-3xl hover:border-accent-light/70 dark:hover:border-accent-muted/30" style={{ zoom: 'var(--content-zoom, 1)' }}>
        {/* The part's opener ("# Topic" + "**Part N of M: subtitle**") is shown
            compactly: the page hero already carries the topic title. */}
        {displayed?.opener && (
          <div className="mb-4 sm:mb-6">
            {totalParts > 1 && (
              <p className="text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-muted">
                Part {lessonPart} of {totalParts}
              </p>
            )}
            <h2 className="mt-1 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl dark:text-white">
              <InlineLatex text={displayed.opener.subtitle ?? lessonTitle} />
            </h2>
          </div>
        )}
        <LessonCheckContext.Provider value={checkContext}>
          <SectionRenderer 
            key={`${currentSection.id}-retry${retryCounts[currentSectionIndex] || 0}`}
            section={(displayed?.section ?? currentSection) as unknown as Section} 
            onComplete={handleSectionComplete}
            isComplete={isCurrentSectionComplete}
            isLastSection={currentSectionIndex === sections.length - 1}
            onStartPractice={practiceModeParts.includes(lessonPart) ? () => setShowPracticeMode(true) : undefined}
          />
        </LessonCheckContext.Provider>
        {isCurrentSectionComplete && currentSectionRequiresCompletion && (
          <div className="mt-6 text-center">
            <button
              onClick={handleRetrySection}
              className="px-6 py-3 rounded-xl font-semibold text-accent-hover dark:text-accent-muted bg-accent-subtle dark:bg-accent-light/30 border-2 border-accent-light dark:border-accent-hover hover:bg-accent-light dark:hover:bg-accent-light/50 hover:border-accent-muted dark:hover:border-accent transition-all duration-200"
            >
              🔄 Try Again
            </button>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center gap-2 pt-4">
        <button
          onClick={handlePrevious}
          disabled={currentSectionIndex === 0}
          aria-label="Previous section"
          className="group shrink-0 px-3 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-lg disabled:hover:shadow-none disabled:hover:bg-white dark:disabled:hover:bg-gray-800"
        >
          <span className="flex items-center gap-2">
            <span className="transform transition-transform group-hover:-translate-x-1">←</span>
            <span className="hidden sm:inline">Previous</span>
          </span>
        </button>

        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 min-w-0">
          {sections.map((_, index) => (
            <div
              key={index}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSectionIndex 
                  ? 'bg-gradient-to-r from-accent to-pink-600 w-8 sm:w-10 shadow-md' 
                  : completedSections.has(index)
                  ? 'bg-green-500 w-2.5 shadow-sm'
                  : 'bg-gray-300 dark:bg-gray-600 w-2.5'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={!canProceedToNext}
          className="group shrink-0 px-3 py-3 sm:px-8 sm:py-4 text-sm sm:text-base rounded-xl font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-accent to-pink-600 text-white hover:from-accent-hover hover:to-pink-700 shadow-lg hover:shadow-xl disabled:hover:shadow-lg border-2 border-transparent hover:scale-[1.02] disabled:hover:scale-100"
        >
          {currentSectionIndex !== sections.length - 1
            ? (<><span className="hidden sm:inline">Next </span><span>→</span></>)
            : topicSlug === 'the-unit-circle' && lessonPart === 2
            ? (<><span className="sm:hidden">🎯 Practice →</span><span className="hidden sm:inline">🎯 Practice Independently →</span></>)
            : (() => {
                // Check if there are remaining unmastered parts after this one
                if (nextPart !== null) {
                  if (lessonPart === 1 && topicSlug === 'the-unit-circle') {
                    return (<><span className="sm:hidden">Part 2 →</span><span className="hidden sm:inline">On to Part 2 →</span></>)
                  }
                  return (<><span className="sm:hidden">Next Part →</span><span className="hidden sm:inline">Continue to Next Part →</span></>)
                }
                if (topicHasExitQuiz && !exitQuizStatus.hasPassed) {
                  return (<><span className="sm:hidden">📝 Quiz →</span><span className="hidden sm:inline">📝 Take Exit Quiz →</span></>)
                }
                return (<><span className="sm:hidden">✅ Done!</span><span className="hidden sm:inline">✅ Lesson Complete!</span></>)
              })()}
        </button>
      </div>
      
      {/* Show hint if exercise not completed */}
      {currentSectionRequiresCompletion && !isCurrentSectionComplete && (
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          💡 Complete the exercise above to continue
        </div>
      )}

      {/* Lesson complete — never a dead end. Primary: the study-plan next
          step when this topic is one of the student's diagnostic
          recommendations (StudyPlanNextUp fetches on mount, i.e. only once
          the lesson is finished), else this topic's flashcards to rate, else
          "Back to course" / "Browse more topics". Competitive Mode is a
          secondary link. Signed-out students get the fallback directly. */}
      {lessonFinished && (
        <div
          data-testid="lesson-complete-panel"
          className="rounded-2xl border-2 border-green-200 dark:border-green-800 bg-white/95 dark:bg-gray-800/95 p-6 text-center shadow-md"
        >
          <p className="text-xl font-bold text-gray-900 dark:text-white">🎉 Lesson complete!</p>
          {session?.user ? (
            <StudyPlanNextUp
              topicSlug={topicSlug}
              completion="lesson"
              // The plan may still show this topic uncleared (its gating quiz
              // owed, e.g. a pass recorded under an older threshold): the panel
              // then leads with the exit quiz, opened in place.
              onTakeExitQuiz={() => { void openExitQuiz() }}
              fallback={({ hasPrimary }) => lessonCompleteFallback(hasPrimary)}
            />
          ) : (
            <div className="mt-4">{lessonCompleteFallback(false)}</div>
          )}
          <div className="mt-4 text-sm">
            <Link
              href={competitiveHrefForCourse(linkCourseSlug, topicSlug)}
              className="text-gray-600 dark:text-gray-300 hover:underline"
            >
              ⚔️ Try Competitive Mode
            </Link>
          </div>
        </div>
      )}


      {/* Bookmark and keyboard shortcuts */}
      <div className="flex items-center justify-between pt-2">
        <BookmarkButton lessonId={`${topicSlug}-part${lessonPart}`} lessonTitle={lessonTitle} />
        <KeyboardShortcutHint />
      </div>

      {/* Personal notes while studying — same server-synced note as the topic
          page (keyed by topicSlug, shared across all parts of this lesson). */}
      <StudyNotes topicSlug={topicSlug} />
    </div>

    {/* Flashcard Notification */}
    {flashcardNotificationData && (
      <FlashcardNotification
        show={showFlashcardNotification}
        newCards={flashcardNotificationData.newCards}
        totalActive={flashcardNotificationData.totalActive}
        topicTitle={flashcardNotificationData.topicTitle}
        newVocabWords={flashcardNotificationData.newVocabWords}
        topicSlug={topicSlug}
        onDismiss={() => {
          setShowFlashcardNotification(false)
          setFlashcardNotificationData(null)
        }}
      />
    )}
    </LessonYieldContext.Provider>
  )
}

// Section Renderer Component
function SectionRenderer({ 
  section, 
  onComplete, 
  isComplete
}: { 
  section: Section
  onComplete: (score?: number, total?: number) => void
  isComplete: boolean
  isLastSection?: boolean
  onStartPractice?: () => void
}) {
  // Figures (any section type, or a stand-alone 'figure' step) are drawn above
  // the section body; a 'figure' section's optional content renders as text.
  const figures = sectionFigures(section)
  if (figures.length > 0 || section.type === 'figure') {
    const body: Section = section.type === 'figure'
      ? { ...section, type: 'text', figure: undefined }
      : { ...section, figure: undefined }
    const hasBody = body.type !== 'text' || !!body.content?.trim()
    return (
      <>
        <LessonFigures figures={figures} />
        {hasBody && <SectionRenderer section={body} onComplete={onComplete} isComplete={isComplete} />}
      </>
    )
  }

  if (section.type === 'text') {
    return (
      <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-h1:text-3xl sm:prose-h1:text-5xl prose-h1:mb-8 prose-h1:mt-0 prose-h1:leading-tight prose-h1:text-gray-900 dark:prose-h1:text-white prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-5 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-5 prose-p:text-lg prose-strong:text-accent-hover dark:prose-strong:text-accent-muted prose-strong:font-semibold prose-a:text-accent dark:prose-a:text-accent-muted prose-a:no-underline hover:prose-a:underline prose-code:text-accent dark:prose-code:text-accent-muted prose-code:bg-accent-subtle dark:prose-code:bg-accent-light/20 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-sm prose-ul:my-6 prose-ul:space-y-2 prose-li:my-2 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:text-lg">
        <style jsx>{`
          :global(.prose h1) {
            font-size: 1.875rem !important;
          }
          @media (min-width: 640px) {
            :global(.prose h1) {
              font-size: 3rem !important;
            }
            margin-bottom: 2rem !important;
            line-height: 1.2 !important;
            font-weight: 800 !important;
          }
          :global(.prose ul) {
            margin-top: 1.5rem !important;
            margin-bottom: 2rem !important;
          }
          :global(.prose li) {
            font-size: 1.125rem !important;
            margin-top: 0.5rem !important;
            margin-bottom: 0.5rem !important;
          }
          :global(.prose p) {
            font-size: 1.125rem !important;
            margin-bottom: 1.25rem !important;
          }
        `}</style>
        <FadeInText content={section.content} onComplete={onComplete} />
        {Array.isArray(section.solutionParts) && section.solutionParts.length > 0 && (
          <SolutionPartToggles parts={section.solutionParts} />
        )}
      </div>
    )
  }

  if (section.type === 'input-boxes' || section.type === 'input-box') {
    return (
      <InputBoxExercise 
        section={section} 
        onComplete={onComplete}
        isComplete={isComplete}
      />
    )
  }

  if (section.type === 'dropdown-select') {
    return (
      <DropdownExercise 
        section={section} 
        onComplete={onComplete}
        isComplete={isComplete}
      />
    )
  }

  if (section.type === 'reference-angle-quiz') {
    return (
      <ReferenceAngleQuiz 
        section={section} 
        onComplete={onComplete}
        isComplete={isComplete}
      />
    )
  }

  if (section.type === 'factoring-practice') {
    return (
      <FactoringPractice 
        section={section} 
        onComplete={onComplete}
        isComplete={isComplete}
      />
    )
  }

  // The three MCQ shapes ('multiple-choice' with exercise.questions, and the
  // single-question 'quiz' (SAT) and 'mcq' (AP Physics C)) are normalized
  // into one internal shape (src/lib/lesson-section-schema.ts).
  if (isMcqSectionType(section.type)) {
    const mcq = normalizeMcqSection(section) ?? { content: '', questions: [] }
    return (
      <MultipleChoiceQuiz
        content={mcq.content}
        questions={mcq.questions}
        onComplete={onComplete}
      />
    )
  }

  if (section.type === 'mini-boss') {
    return (
      <MiniBossBattle 
        section={section} 
        onComplete={onComplete}
        isComplete={isComplete}
      />
    )
  }

  return <div>Unknown section type</div>
}

// Reference Angle Quiz Component
// Angles are stored in twelfths of π so every special angle is an integer.
const REFERENCE_ANGLE_TWELFTHS = [2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22]

function formatTwelfthsOfPi(k: number): string {
  if (k === 0) return '0'
  let num = k
  let den = 12
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
  const g = gcd(num, den)
  num /= g
  den /= g
  const top = num === 1 ? 'π' : `${num}π`
  return den === 1 ? top : `${top}/${den}`
}

// Accepts "π/6", "pi/6", "5pi/6", "0", or a decimal number of radians.
function parseRadianInput(text: string): number {
  const t = text.trim().toLowerCase().replace(/\s+/g, '').replace(/°/g, '').replace(/pi/g, 'π')
  if (t === '') return NaN
  const m = t.match(/^(\d*)π(?:\/(\d+))?$/)
  if (m) {
    const n = m[1] === '' ? 1 : Number(m[1])
    const d = m[2] ? Number(m[2]) : 1
    return d === 0 ? NaN : (n / d) * Math.PI
  }
  if (/^\d*\.?\d+$/.test(t)) return Number(t)
  return NaN
}

function ReferenceAngleQuiz({ section, onComplete, isComplete }: { section: Section, onComplete: (score?: number, total?: number) => void, isComplete: boolean }) {
  const pickAngle = () => REFERENCE_ANGLE_TWELFTHS[Math.floor(Math.random() * REFERENCE_ANGLE_TWELFTHS.length)]
  const [currentAngle, setCurrentAngle] = useState<number>(pickAngle)
  const [userAnswer, setUserAnswer] = useState<string>('')
  const [correctStreak, setCorrectStreak] = useState<number>(0)
  const [attemptCount, setAttemptCount] = useState<number>(0)
  const [feedback, setFeedback] = useState<string>('')
  const [feedbackType, setFeedbackType] = useState<'correct' | 'incorrect' | 'hint' | ''>('')
  const [hint1UsedCount, setHint1UsedCount] = useState<number>(0) // Track how many times hint 1 used
  const [hint2Used, setHint2Used] = useState<boolean>(false) // Track if hint 2 was used
  const [showingAnswer, setShowingAnswer] = useState<boolean>(false)

  const generateNewAngle = () => {
    setCurrentAngle(pickAngle())
    setUserAnswer('')
    setAttemptCount(0)
    setFeedback('')
    setFeedbackType('')
    setHint1UsedCount(0)
    setHint2Used(false)
    setShowingAnswer(false)
  }

  // currentAngle is in twelfths of π (12 = π, 24 = 2π).
  const getQuadrant = (k: number): number => {
    if (k >= 0 && k <= 6) return 1
    if (k > 6 && k <= 12) return 2
    if (k > 12 && k <= 18) return 3
    return 4
  }

  const calculateReferenceAngle = (k: number): number => {
    const quadrant = getQuadrant(k)
    if (quadrant === 1) return k
    if (quadrant === 2) return 12 - k
    if (quadrant === 3) return k - 12
    return 24 - k
  }

  const getQuadrantFormula = (k: number): string => {
    const quadrant = getQuadrant(k)
    if (quadrant === 1) return 'the angle itself'
    if (quadrant === 2) return 'π − angle'
    if (quadrant === 3) return 'angle − π'
    return '2π − angle'
  }

  const handleSubmit = () => {
    const correctAnswer = calculateReferenceAngle(currentAngle)
    const userNum = parseRadianInput(userAnswer)

    if (isNaN(userNum)) {
      setFeedback('Enter the angle in radians, such as π/6 or pi/6')
      setFeedbackType('incorrect')
      return
    }

    if (Math.abs(userNum - (correctAnswer * Math.PI) / 12) < 0.01) {
      // Correct!
      // Only reset streak if hint 2 was used OR hint 1 was used more than once
      const shouldResetStreak = hint2Used || hint1UsedCount > 1
      
      if (!shouldResetStreak) {
        const newStreak = correctStreak + 1
        setCorrectStreak(newStreak)
        if (hint1UsedCount === 1) {
          setFeedback(`✅ Correct! Streak: ${newStreak}/5 (used hint 1 once - no penalty)`)
        } else {
          setFeedback(`✅ Correct! Streak: ${newStreak}/5`)
        }
        setFeedbackType('correct')
        
        if (newStreak >= 5) {
          setTimeout(() => {
            onComplete()
          }, 1500)
        } else {
          setTimeout(() => {
            generateNewAngle()
          }, 1500)
        }
      } else {
        if (hint2Used) {
          setFeedback('✅ Correct, but you used hint 2. Streak reset to 0.')
        } else {
          setFeedback('✅ Correct, but you used hint 1 multiple times. Streak reset to 0.')
        }
        setFeedbackType('correct')
        setCorrectStreak(0)
        setTimeout(() => {
          generateNewAngle()
        }, 2000)
      }
    } else {
      // Incorrect answer
      const newAttemptCount = attemptCount + 1
      setAttemptCount(newAttemptCount)
      
      if (newAttemptCount === 1) {
        // First incorrect attempt - show Hint 1
        setHint1UsedCount(prev => prev + 1)
        const quadrant = getQuadrant(currentAngle)
        setFeedback(`❌ Incorrect. Hint: ${formatTwelfthsOfPi(currentAngle)} is in Quadrant ${quadrant === 1 ? 'I' : quadrant === 2 ? 'II' : quadrant === 3 ? 'III' : 'IV'}. Try again!`)
        setFeedbackType('hint')
        setUserAnswer('')
      } else if (newAttemptCount === 2) {
        // Second incorrect attempt - show Hint 2
        setHint1UsedCount(prev => prev + 1)
        const formula = getQuadrantFormula(currentAngle)
        setFeedback(`❌ Incorrect again. Hint: Use the formula: ${formula}. One more try!`)
        setFeedbackType('hint')
        setUserAnswer('')
      } else {
        // Third incorrect attempt - show answer and move to next
        setHint2Used(true)
        setFeedback(`❌ The correct answer is ${formatTwelfthsOfPi(correctAnswer)}. Let's try another one.`)
        setFeedbackType('incorrect')
        setCorrectStreak(0)
        setShowingAnswer(true)
        setTimeout(() => {
          generateNewAngle()
        }, 3000)
      }
    }
  }

  if (isComplete || correctStreak >= 5) {
    return (
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-500">
        <div className="text-center">
          <div className="text-4xl sm:text-6xl mb-4">🎉</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400 mb-4">
            Perfect! 5 Correct in a Row!
          </h3>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            You&apos;ve mastered finding reference angles without hints!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <FadeInText content={section.content} onComplete={() => {}} />
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 sm:p-8 border-2 border-accent-muted dark:border-accent-hover">
        {/* Progress */}
        <div className="mb-6 text-center">
          <div className="inline-block bg-accent-light dark:bg-accent-light/40 rounded-full px-6 py-3">
            <span className="text-2xl font-bold text-accent-hover dark:text-accent-muted">
              Correct Streak: {correctStreak}/5
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="text-center mb-8">
          <p className="text-xl mb-4 text-gray-700 dark:text-gray-300">
            What is the reference angle for:
          </p>
          <div className="text-4xl sm:text-6xl font-bold text-accent-hover dark:text-accent-muted mb-6">
            {formatTwelfthsOfPi(currentAngle)}
          </div>

          {/* Answer Input */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-32 h-16 text-center text-2xl font-bold border-2 border-accent rounded-lg bg-white text-gray-900 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-accent focus:outline-none"
              placeholder="π/6"
              aria-label="Reference angle in radians"
              disabled={feedbackType === 'correct'}
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={feedbackType === 'correct' || showingAnswer}
            className="px-4 sm:px-8 py-3 sm:py-4 bg-accent hover:bg-accent-hover disabled:bg-gray-400 text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
          >
            Check Answer
          </button>
        </div>

        {/* Feedback */}
        {feedback && (
          <div className={`text-center p-4 rounded-lg text-xl font-semibold ${
            feedbackType === 'correct' 
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-2 border-green-500' 
              : feedbackType === 'hint'
              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-2 border-yellow-500'
              : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-2 border-red-500'
          }`}>
            {feedback}
          </div>
        )}

        {/* Attempt counter */}
        {attemptCount > 0 && !showingAnswer && feedbackType !== 'correct' && (
          <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
            Attempt {attemptCount}/3 • {
              hint2Used 
                ? 'Used hint 2 - streak will reset' 
                : hint1UsedCount > 1 
                ? 'Used hint 1 multiple times - streak will reset'
                : hint1UsedCount === 1
                ? 'Used hint 1 once - no penalty!'
                : 'Get it right for your streak!'
            }
          </div>
        )}
      </div>
    </div>
  )
}

// Sine Table Component
function SineTable() {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const data = [
    { angle: '0', value: '0' },
    { angle: 'π/6', value: '\\frac{1}{2}' },
    { angle: 'π/4', value: '\\frac{\\sqrt{2}}{2}' },
    { angle: 'π/3', value: '\\frac{\\sqrt{3}}{2}' },
    { angle: 'π/2', value: '1' },
  ]

  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full border-collapse rounded-xl overflow-hidden shadow-2xl">
        <thead className="bg-gradient-to-r from-accent to-accent-dark">
          <tr>
            <th className="px-6 py-4 text-center text-white text-xl font-bold border-b-4 border-white/30">
              θ (theta)
            </th>
            <th className="px-6 py-4 text-center text-white text-xl font-bold border-b-4 border-white/30">
              sin(θ)
            </th>
          </tr>
        </thead>
        <tbody className="bg-gradient-to-b from-accent to-accent-hover">
          {data.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white/5' : 'bg-white/10'}>
              <td className="px-6 py-4 text-center text-white text-2xl font-semibold border-b border-white/10">
                {row.angle}
              </td>
              <td className="px-6 py-4 text-center text-white text-2xl font-semibold border-b border-white/10">
                {row.value === '0' || row.value === '1' ? (
                  row.value
                ) : (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: renderKatexSync(row.value, { 
                        throwOnError: false,
                        displayMode: false,
                        output: 'html'
                      })
                    }}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Cosine Table Component
function CosineTable() {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const data = [
    { angle: '0', value: '1' },
    { angle: 'π/6', value: '\\frac{\\sqrt{3}}{2}' },
    { angle: 'π/4', value: '\\frac{\\sqrt{2}}{2}' },
    { angle: 'π/3', value: '\\frac{1}{2}' },
    { angle: 'π/2', value: '0' },
  ]

  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full border-collapse rounded-xl overflow-hidden shadow-2xl">
        <thead className="bg-gradient-to-r from-pink-600 to-red-600">
          <tr>
            <th className="px-6 py-4 text-center text-white text-xl font-bold border-b-4 border-white/30">
              θ (theta)
            </th>
            <th className="px-6 py-4 text-center text-white text-xl font-bold border-b-4 border-white/30">
              cos(θ)
            </th>
          </tr>
        </thead>
        <tbody className="bg-gradient-to-b from-pink-500 to-red-600">
          {data.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white/5' : 'bg-white/10'}>
              <td className="px-6 py-4 text-center text-white text-2xl font-semibold border-b border-white/10">
                {row.angle}
              </td>
              <td className="px-6 py-4 text-center text-white text-2xl font-semibold border-b border-white/10">
                {row.value === '0' || row.value === '1' ? (
                  row.value
                ) : (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: renderKatexSync(row.value, { 
                        throwOnError: false,
                        displayMode: false,
                        output: 'html'
                      })
                    }}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Unit Circle Diagram Component
function UnitCircleDiagram() {
  return (
    <div className="my-8 flex justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-8 border-2 border-accent-light dark:border-accent-hover">
        <svg width="500" height="500" viewBox="-260 -260 520 520" className="max-w-full h-auto">
          {/* Grid lines */}
          <g stroke="#e5e7eb" strokeWidth="1" opacity="0.3">
            {[-200, -150, -100, -50, 50, 100, 150, 200].map(pos => (
              <g key={pos}>
                <line x1={pos} y1="-250" x2={pos} y2="250" />
                <line x1="-250" y1={pos} x2="250" y2={pos} />
              </g>
            ))}
          </g>
          
          {/* Axes */}
          <line x1="-250" y1="0" x2="250" y2="0" stroke="#6b7280" strokeWidth="2" markerEnd="url(#arrowhead-x)" />
          <line x1="0" y1="250" x2="0" y2="-250" stroke="#6b7280" strokeWidth="2" markerEnd="url(#arrowhead-y)" />
          
          {/* Arrow markers */}
          <defs>
            <marker id="arrowhead-x" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#6b7280" />
            </marker>
            <marker id="arrowhead-y" markerWidth="10" markerHeight="10" refX="3" refY="1" orient="auto">
              <polygon points="0 0, 6 10, 3 0" fill="#6b7280" />
            </marker>
          </defs>
          
          {/* Axis labels */}
          <text x="230" y="-10" fill="#6b7280" fontSize="18" fontWeight="bold">x</text>
          <text x="10" y="-230" fill="#6b7280" fontSize="18" fontWeight="bold">y</text>
          
          {/* The Unit Circle */}
          <circle cx="0" cy="0" r="200" fill="none" stroke="#8b5cf6" strokeWidth="4" />
          
          {/* Radius = 1 label */}
          <line x1="0" y1="0" x2="141" y2="-141" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />
          <text x="75" y="-80" fill="#ec4899" fontSize="16" fontWeight="bold">r = 1</text>
          
          {/* Origin point */}
          <circle cx="0" cy="0" r="5" fill="#6b7280" />
          <text x="10" y="20" fill="#6b7280" fontSize="14">(0, 0)</text>
          
          {/* Key points on the circle (First Quadrant) */}
          {/* 0° - (1, 0) */}
          <circle cx="200" cy="0" r="6" fill="#10b981" />
          <text x="210" y="5" fill="#10b981" fontSize="14" fontWeight="bold">(1, 0)</text>
          <text x="210" y="20" fill="#10b981" fontSize="12">0</text>
          
          {/* 30° */}
          <circle cx="173" cy="-100" r="6" fill="#10b981" />
          <text x="180" y="-95" fill="#10b981" fontSize="12" fontWeight="bold">π/6</text>
          
          {/* 45° */}
          <circle cx="141" cy="-141" r="6" fill="#10b981" />
          <text x="150" y="-145" fill="#10b981" fontSize="12" fontWeight="bold">π/4</text>
          
          {/* 60° */}
          <circle cx="100" cy="-173" r="6" fill="#10b981" />
          <text x="105" y="-175" fill="#10b981" fontSize="12" fontWeight="bold">π/3</text>
          
          {/* 90° - (0, 1) */}
          <circle cx="0" cy="-200" r="6" fill="#10b981" />
          <text x="10" y="-195" fill="#10b981" fontSize="14" fontWeight="bold">(0, 1)</text>
          <text x="10" y="-180" fill="#10b981" fontSize="12">π/2</text>
          
          {/* Quadrant labels */}
          <text x="120" y="-120" fill="#8b5cf6" fontSize="20" fontWeight="bold" opacity="0.5">Q1</text>
          <text x="-140" y="-120" fill="#8b5cf6" fontSize="20" fontWeight="bold" opacity="0.3">Q2</text>
          <text x="-140" y="140" fill="#8b5cf6" fontSize="20" fontWeight="bold" opacity="0.3">Q3</text>
          <text x="120" y="140" fill="#8b5cf6" fontSize="20" fontWeight="bold" opacity="0.3">Q4</text>
          
          {/* Scale markers */}
          <text x="195" y="20" fill="#6b7280" fontSize="12">1</text>
          <text x="-215" y="20" fill="#6b7280" fontSize="12">-1</text>
          <text x="10" y="-195" fill="#6b7280" fontSize="12">1</text>
          <text x="10" y="210" fill="#6b7280" fontSize="12">-1</text>
        </svg>
        
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="font-semibold">The Unit Circle: A circle with radius = 1 centered at the origin</p>
          <p className="mt-2">First quadrant (Q1) highlighted with key angles: 0, π/6, π/4, π/3, π/2 (radians)</p>
        </div>
      </div>
    </div>
  )
}

// Unit Circle Animation Component
function UnitCircleAnimation() {
  return (
    <div className="my-8 flex justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 border-2 border-indigo-200 dark:border-indigo-700">
        <div className="relative w-full max-w-2xl mx-auto">
          {/* Use iframe to embed the HTML animation */}
          <iframe
            src="/animations/unit-circle-animation.html"
            className="w-full h-[800px] rounded-lg border-0"
            title="Animated visualization of the unit circle showing the first quadrant with angles and coordinates"
          />
        </div>
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="font-semibold">Interactive Animation: Building the Unit Circle</p>
          <p className="mt-2">Watch how the angles and coordinate values populate in the first quadrant</p>
        </div>
      </div>
    </div>
  )
}

// Interactive Unit Circle Game Component
function UnitCircleGame({ onComplete }: { onComplete?: () => void }) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const [answers, setAnswers] = useState<Record<string, string>>({
    angle0: '',
    angle30: '',
    angle45: '',
    angle60: '',
    angle90: '',
    x0: '',
    y0: '',
    x30: '',
    y30: '',
    x45: '',
    y45: '',
    x60: '',
    y60: '',
    x90: '',
    y90: '',
  })

  const [checked, setChecked] = useState<Record<string, boolean | null>>({})
  const [allCorrect, setAllCorrect] = useState(false)

  const correctAnswers: Record<string, string[]> = {
    angle0: ['0'],
    angle30: ['π/6', 'pi/6'],
    angle45: ['π/4', 'pi/4'],
    angle60: ['π/3', 'pi/3'],
    angle90: ['π/2', 'pi/2'],
    x0: ['1'],
    y0: ['0'],
    x30: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'],
    y30: ['1/2'],
    x45: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'],
    y45: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'],
    x60: ['1/2'],
    y60: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'],
    x90: ['0'],
    y90: ['1'],
  }

  const handleInputChange = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value })
    // Reset check status when user changes input
    if (checked[key] !== undefined) {
      setChecked({ ...checked, [key]: null })
    }
  }

  const handleBlur = (key: string) => {
    const userAnswer = answers[key].trim().toLowerCase().replace(/\s+/g, '').replace(/[\u2212\u2013\u2014]/g, '-').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/([a-z])-(?=[a-z])/g, '$1')
    if (userAnswer === '') {
      setChecked({ ...checked, [key]: null })
      return
    }

    // Numeric equivalence (lesson-answer-match): 1/√2, 0.5, (√3)/2, -(1/2) and 0.707 all count.
    const isCorrect = correctAnswers[key].some((correct) => isAnswerMatch(answers[key], correct))
    
    setChecked({ ...checked, [key]: isCorrect })

    // Check if all answers are correct
    const allKeys = Object.keys(correctAnswers)
    const allAnswered = allKeys.every(k => answers[k].trim() !== '')
    if (allAnswered) {
      const allRight = allKeys.every((k) => correctAnswers[k].some((correct) => isAnswerMatch(answers[k], correct)))
      if (allRight) {
        setAllCorrect(true)
        // Call onComplete when all answers are correct
        if (onComplete) {
          onComplete()
        }
      } else {
        setAllCorrect(false)
      }
    }
  }

  const getInputClassName = (key: string) => {
    const baseClasses = "w-full px-2 py-1 border-2 rounded text-center text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400"
    if (checked[key] === true) {
      return `${baseClasses} border-green-500 bg-green-50 dark:bg-green-900 text-gray-900 dark:text-white`
    } else if (checked[key] === false) {
      return `${baseClasses} border-red-500 bg-red-50 dark:bg-red-900 text-gray-900 dark:text-white`
    }
    // Explicit light text color: these widgets can sit inside gradient callouts
    // whose inherited color is white — without text-gray-900 the typed answer is
    // white-on-white in light mode.
    return `${baseClasses} border-gray-300 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white`
  }

  // Format display value to show √ instead of sqrt.
  // Returns a discriminated result so the caller knows definitively whether the
  // string is trusted KaTeX HTML or raw user text — never the "includes('katex')"
  // heuristic, which could route raw user input into dangerouslySetInnerHTML.
  const formatDisplayValue = (value: string): { kind: 'html'; html: string } | { kind: 'text'; text: string } => {
    if (!value || value.trim() === '') return { kind: 'text', text: value }

    // Convert common patterns to LaTeX
    let latex = value
      .replace(/pi/gi, '\\pi ')
      .replace(/sqrt\((\d+)\)\/(\d+)/gi, '\\frac{\\sqrt{$1}}{$2}')
      .replace(/sqrt(\d+)\/(\d+)/gi, '\\frac{\\sqrt{$1}}{$2}')
      .replace(/sqrt\((\d+)\)/gi, '\\sqrt{$1}')
      .replace(/sqrt(\d+)/gi, '\\sqrt{$1}')

    // Check if we need to apply fraction formatting (only if not already in a fraction)
    if (!latex.includes('\\frac') && latex.match(/(\d+)\/(\d+)/)) {
      latex = latex.replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}')
    }

    // If it contains LaTeX commands, render with KaTeX (KaTeX escapes its input,
    // so the returned HTML is safe to inject).
    if (latex.includes('\\')) {
      try {
        const html = renderKatexSync(latex, {
          throwOnError: false,
          displayMode: false,
          output: 'html',
          strict: false
        })
        return { kind: 'html', html }
      } catch (e) {
        console.error('KaTeX rendering error:', e)
        // Fallback to simple replacement (plain text, rendered as a React child)
        return {
          kind: 'text',
          text: value
            .replace(/sqrt\((\d+)\)/gi, '√$1')
            .replace(/sqrt(\d+)/gi, '√$1'),
        }
      }
    }

    return { kind: 'text', text: value }
  }

  // Render input with formatted display
  const renderInput = (key: string, placeholder: string, width: string) => {
    const displayValue = formatDisplayValue(answers[key])
    const hasLatex = displayValue.kind === 'html'

    return (
      <div style={{ width, height: '32px', position: 'relative' }}>
        <input
          type="text"
          value={answers[key]}
          onChange={(e) => handleInputChange(key, e.target.value)}
          onBlur={() => handleBlur(key)}
          placeholder={placeholder}
          className={getInputClassName(key)}
          style={{ 
            fontSize: '14px',
            opacity: answers[key] ? 0 : 1,
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%'
          }}
        />
        {answers[key] && (
          <div 
            className={getInputClassName(key)}
            style={{ 
              fontSize: hasLatex ? '16px' : '14px',
              position: 'absolute',
              top: 0,
              left: 0,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              width: '100%',
              overflow: 'hidden'
            }}
          >
            {displayValue.kind === 'html' ? (
              <span dangerouslySetInnerHTML={{ __html: displayValue.html }} />
            ) : (
              displayValue.text
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="my-8 flex justify-center">
      <div className="bg-gradient-to-br from-indigo-50 to-accent-subtle dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-2xl p-4 sm:p-8 border-2 border-indigo-300 dark:border-indigo-700 max-w-5xl w-full">
        <h3 className="text-2xl font-bold text-center mb-4 text-indigo-900 dark:text-indigo-200">
          🎮 Fill in the First Quadrant!
        </h3>
        
        {allCorrect && (
          <div className="mb-4 p-4 bg-green-100 dark:bg-green-900 border-2 border-green-500 rounded-lg text-center animate-bounce">
            <p className="text-xl font-bold text-green-800 dark:text-green-200">🎉 Perfect! You&apos;ve mastered the first quadrant!</p>
          </div>
        )}

        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200 text-center">
            <strong>💡 Instructions:</strong> Fill in each angle in radians (type π/6 or pi/6) and the x, y coordinates. Use √ or sqrt for square roots (e.g., √2/2 or sqrt(2)/2).
          </p>
        </div>

        <div className="relative w-full mx-auto" style={{ maxWidth: '900px' }}>
          <svg width="100%" height="auto" viewBox="0 0 900 700" className="bg-white rounded-lg shadow-inner w-full h-auto" style={{ aspectRatio: '9 / 7' }}>
            {/* Grid */}
            <g stroke="#e2e8f0" strokeWidth="1">
              <line x1="0" y1="350" x2="900" y2="350"/>
              <line x1="450" y1="0" x2="450" y2="700"/>
              <circle cx="450" cy="350" r="280" fill="none" stroke="#cbd5e1" strokeDasharray="5,5"/>
            </g>
            
            {/* Axes */}
            <line x1="50" y1="350" x2="850" y2="350" stroke="#64748b" strokeWidth="3"/>
            <line x1="450" y1="650" x2="450" y2="50" stroke="#64748b" strokeWidth="3"/>
            
            {/* Axis labels */}
            <text x="820" y="340" fontSize="24" fill="#64748b" fontWeight="bold">x</text>
            <text x="460" y="80" fontSize="24" fill="#64748b" fontWeight="bold">y</text>
            
            {/* Unit circle */}
            <circle cx="450" cy="350" r="280" fill="none" stroke="#8b5cf6" strokeWidth="5"/>
            
            {/* Origin */}
            <circle cx="450" cy="350" r="6" fill="#64748b"/>
            <text x="460" y="370" fontSize="16" fill="#64748b">(0, 0)</text>
            
            {/* Angle points - positioned exactly on the circle perimeter */}
            {/* 0° at (450 + 280, 350) = (730, 350) */}
            <circle cx="730" cy="350" r="10" fill="#10b981"/>
            
            {/* 30° at angle 60° from horizontal (cos(60°), sin(60°)) */}
            {/* x = 450 + 280*cos(60°) = 450 + 280*0.5 = 590 */}
            {/* y = 350 - 280*sin(60°) = 350 - 280*0.866 = 107.5 */}
            <circle cx="590" cy="107.5" r="10" fill="#10b981"/>
            
            {/* 45° at (cos(45°), sin(45°)) */}
            {/* x = 450 + 280*cos(45°) = 450 + 280*0.707 = 648 */}
            {/* y = 350 - 280*sin(45°) = 350 - 280*0.707 = 152 */}
            <circle cx="648" cy="152" r="10" fill="#10b981"/>
            
            {/* 60° at angle 30° from horizontal (cos(30°), sin(30°)) */}
            {/* x = 450 + 280*cos(30°) = 450 + 280*0.866 = 692.5 */}
            {/* y = 350 - 280*sin(30°) = 350 - 280*0.5 = 210 */}
            <circle cx="692.5" cy="210" r="10" fill="#10b981"/>
            
            {/* 90° at (450, 350 - 280) = (450, 70) */}
            <circle cx="450" cy="70" r="10" fill="#10b981"/>
            
            {/* 0° - angle and coordinates */}
            <foreignObject x="660" y="380" width="70" height="32">
              {renderInput('angle0', 'angle', '70px')}
            </foreignObject>
            <text x="755" y="340" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="765" y="320" width="50" height="32">
              {renderInput('x0', 'x', '50px')}
            </foreignObject>
            <text x="818" y="340" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="825" y="320" width="50" height="32">
              {renderInput('y0', 'y', '50px')}
            </foreignObject>
            <text x="878" y="340" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* 30° - angle and coordinates */}
            <foreignObject x="610" y="235" width="70" height="32">
              {renderInput('angle30', 'angle', '70px')}
            </foreignObject>
            <text x="715" y="205" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="725" y="185" width="70" height="32">
              {renderInput('x30', 'x', '70px')}
            </foreignObject>
            <text x="798" y="205" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="805" y="185" width="50" height="32">
              {renderInput('y30', 'y', '50px')}
            </foreignObject>
            <text x="858" y="205" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* 45° - angle and coordinates */}
            <foreignObject x="565" y="165" width="70" height="32">
              {renderInput('angle45', 'angle', '70px')}
            </foreignObject>
            <text x="675" y="145" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="685" y="125" width="70" height="32">
              {renderInput('x45', 'x', '70px')}
            </foreignObject>
            <text x="758" y="145" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="765" y="125" width="70" height="32">
              {renderInput('y45', 'y', '70px')}
            </foreignObject>
            <text x="838" y="145" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* 60° - angle and coordinates */}
            <foreignObject x="510" y="118" width="70" height="32">
              {renderInput('angle60', 'angle', '70px')}
            </foreignObject>
            <text x="610" y="88" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="620" y="68" width="50" height="32">
              {renderInput('x60', 'x', '50px')}
            </foreignObject>
            <text x="673" y="88" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="680" y="68" width="70" height="32">
              {renderInput('y60', 'y', '70px')}
            </foreignObject>
            <text x="753" y="88" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* 90° - angle and coordinates */}
            <foreignObject x="365" y="95" width="70" height="32">
              {renderInput('angle90', 'angle', '70px')}
            </foreignObject>
            <text x="310" y="50" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="320" y="30" width="50" height="32">
              {renderInput('x90', 'x', '50px')}
            </foreignObject>
            <text x="373" y="50" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="380" y="30" width="50" height="32">
              {renderInput('y90', 'y', '50px')}
            </foreignObject>
            <text x="433" y="50" fontSize="14" fill="#666" fontWeight="bold">)</text>
          </svg>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Boxes turn <span className="text-green-600 font-bold">green ✓</span> when correct, <span className="text-red-600 font-bold">red ✗</span> when incorrect</p>
        </div>
      </div>
    </div>
  )
}

// Full Unit Circle Game Component (All 4 Quadrants)
function FullUnitCircleGame({ onComplete }: { onComplete?: () => void }) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  // 16 angles total (0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330)
  // 32 coordinates (x and y for each angle)
  // Total: 48 inputs
  const [answers, setAnswers] = useState<Record<string, string>>({
    // Quadrant I
    angle0: '', x0: '', y0: '',
    angle30: '', x30: '', y30: '',
    angle45: '', x45: '', y45: '',
    angle60: '', x60: '', y60: '',
    angle90: '', x90: '', y90: '',
    // Quadrant II
    angle120: '', x120: '', y120: '',
    angle135: '', x135: '', y135: '',
    angle150: '', x150: '', y150: '',
    angle180: '', x180: '', y180: '',
    // Quadrant III
    angle210: '', x210: '', y210: '',
    angle225: '', x225: '', y225: '',
    angle240: '', x240: '', y240: '',
    angle270: '', x270: '', y270: '',
    // Quadrant IV
    angle300: '', x300: '', y300: '',
    angle315: '', x315: '', y315: '',
    angle330: '', x330: '', y330: '',
  })

  const [checked, setChecked] = useState<Record<string, boolean | null>>({})
  const [allCorrect, setAllCorrect] = useState(false)

  const correctAnswers: Record<string, string[]> = {
    // Quadrant I (0° to 90°)
    angle0: ['0'], x0: ['1'], y0: ['0'],
    angle30: ['π/6', 'pi/6'], x30: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'], y30: ['1/2'],
    angle45: ['π/4', 'pi/4'], x45: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'], y45: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'],
    angle60: ['π/3', 'pi/3'], x60: ['1/2'], y60: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'],
    angle90: ['π/2', 'pi/2'], x90: ['0'], y90: ['1'],
    // Quadrant II (90° to 180°)
    angle120: ['2π/3', '2pi/3'], x120: ['-1/2'], y120: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'],
    angle135: ['3π/4', '3pi/4'], x135: ['-√2/2', '-sqrt2/2', '-sqrt(2)/2'], y135: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'],
    angle150: ['5π/6', '5pi/6'], x150: ['-√3/2', '-sqrt3/2', '-sqrt(3)/2'], y150: ['1/2'],
    angle180: ['π', 'pi'], x180: ['-1'], y180: ['0'],
    // Quadrant III (180° to 270°)
    angle210: ['7π/6', '7pi/6'], x210: ['-√3/2', '-sqrt3/2', '-sqrt(3)/2'], y210: ['-1/2'],
    angle225: ['5π/4', '5pi/4'], x225: ['-√2/2', '-sqrt2/2', '-sqrt(2)/2'], y225: ['-√2/2', '-sqrt2/2', '-sqrt(2)/2'],
    angle240: ['4π/3', '4pi/3'], x240: ['-1/2'], y240: ['-√3/2', '-sqrt3/2', '-sqrt(3)/2'],
    angle270: ['3π/2', '3pi/2'], x270: ['0'], y270: ['-1'],
    // Quadrant IV (270° to 360°)
    angle300: ['5π/3', '5pi/3'], x300: ['1/2'], y300: ['-√3/2', '-sqrt3/2', '-sqrt(3)/2'],
    angle315: ['7π/4', '7pi/4'], x315: ['√2/2', 'sqrt2/2', 'sqrt(2)/2'], y315: ['-√2/2', '-sqrt2/2', '-sqrt(2)/2'],
    angle330: ['11π/6', '11pi/6'], x330: ['√3/2', 'sqrt3/2', 'sqrt(3)/2'], y330: ['-1/2'],
  }

  const handleInputChange = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value })
    if (checked[key] !== undefined) {
      setChecked({ ...checked, [key]: null })
    }
  }

  const handleBlur = (key: string) => {
    const userAnswer = answers[key].trim().toLowerCase().replace(/\s+/g, '').replace(/[\u2212\u2013\u2014]/g, '-').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/([a-z])-(?=[a-z])/g, '$1')
    if (userAnswer === '') {
      setChecked({ ...checked, [key]: null })
      return
    }

    // Numeric equivalence (lesson-answer-match): 1/√2, 0.5, (√3)/2, -(1/2) and 0.707 all count.
    const isCorrect = correctAnswers[key].some((correct) => isAnswerMatch(answers[key], correct))
    setChecked({ ...checked, [key]: isCorrect })

    // Check if all fields are filled and correct
    const allKeys = Object.keys(correctAnswers)
    const allAnswered = allKeys.every((k) => answers[k]?.trim() !== '')
    
    if (allAnswered) {
      const allRight = allKeys.every((k) => correctAnswers[k].some((correct) => isAnswerMatch(answers[k], correct)))
      if (allRight) {
        setAllCorrect(true)
        if (onComplete) {
          onComplete()
        }
      } else {
        setAllCorrect(false)
      }
    }
  }

  const formatDisplayValue = (value: string): string => {
    if (!value) return ''
    
    let formatted = value
    // Typed "pi" in a radian angle renders as the symbol
    formatted = formatted.replace(/pi/gi, '\\pi ')
    // Handle negative sqrt patterns
    formatted = formatted.replace(/-sqrt\((\d+)\)\/(\d+)/gi, '-\\frac{\\sqrt{$1}}{$2}')
    formatted = formatted.replace(/-sqrt(\d+)\/(\d+)/gi, '-\\frac{\\sqrt{$1}}{$2}')
    // Handle positive sqrt patterns
    formatted = formatted.replace(/sqrt\((\d+)\)\/(\d+)/gi, '\\frac{\\sqrt{$1}}{$2}')
    formatted = formatted.replace(/sqrt(\d+)\/(\d+)/gi, '\\frac{\\sqrt{$1}}{$2}')
    // Handle simple fractions
    formatted = formatted.replace(/^-(\d+)\/(\d+)$/gi, '-\\frac{$1}{$2}')
    formatted = formatted.replace(/^(\d+)\/(\d+)$/gi, '\\frac{$1}{$2}')
    
    try {
      // KaTeX escapes its input, so the returned HTML is safe to inject.
      return renderKatexSync(formatted, {
        throwOnError: false,
        displayMode: false,
        output: 'html',
      })
    } catch {
      // Fallback returns raw user input — HTML-escape it before it reaches
      // dangerouslySetInnerHTML to avoid self-XSS.
      return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
    }
  }

  const renderInput = (key: string, placeholder: string, width: string) => {
    const borderColor = 
      checked[key] === true ? '#22c55e' : 
      checked[key] === false ? '#ef4444' : 
      '#d1d5db'
    
    return (
      <div style={{ position: 'relative', width, height: '32px' }}>
        <input
          type="text"
          value={answers[key] || ''}
          onChange={(e) => handleInputChange(key, e.target.value)}
          onBlur={() => handleBlur(key)}
          placeholder={placeholder}
          className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
          style={{
            width: '100%',
            height: '100%',
            padding: '4px 6px',
            border: `2px solid ${borderColor}`,
            borderRadius: '4px',
            fontSize: '14px',
            textAlign: 'center',
            backgroundColor: 'white',
            color: 'black',
            opacity: answers[key] ? 0 : 1,
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        />
        {answers[key] && (
          <div
            className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              padding: '4px 6px',
              border: `2px solid ${borderColor}`,
              borderRadius: '4px',
              fontSize: '14px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              // background comes from the bg-white/dark:bg-gray-800 classes —
              // an inline backgroundColor here would override the dark variant.
              color: 'black',
              pointerEvents: 'none',
            }}
            dangerouslySetInnerHTML={{ __html: formatDisplayValue(answers[key]) }}
          />
        )}
      </div>
    )
  }

  return (
    <div className="my-8">
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-50 to-accent-subtle dark:from-blue-950/30 dark:to-accent-subtle/30 rounded-lg p-8 border-2 border-accent-muted dark:border-accent-hover">
        {allCorrect && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border-2 border-green-500 rounded-lg text-center">
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">🎉 Perfect! You&apos;ve mastered the complete unit circle! 🎉</p>
          </div>
        )}
        
        <div className="flex justify-center">
          <svg viewBox="-50 0 1100 1000" style={{ width: '100%', maxWidth: '1200px', height: 'auto' }}>
            {/* Axes */}
            <line x1="50" y1="500" x2="950" y2="500" stroke="#666" strokeWidth="2" />
            <line x1="500" y1="50" x2="500" y2="950" stroke="#666" strokeWidth="2" />
            
            {/* Circle */}
            <circle cx="500" cy="500" r="350" fill="none" stroke="#9333ea" strokeWidth="3" />
            
            {/* Center dot */}
            <circle cx="500" cy="500" r="4" fill="#666" />

            {/* Quadrant I: 0° */}
            <circle cx="850" cy="500" r="6" fill="#22c55e" />
            <foreignObject x="740" y="484" width="70" height="32">
              {renderInput('angle0', 'angle', '70px')}
            </foreignObject>
            <text x="870" y="482" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="880" y="462" width="70" height="32">
              {renderInput('x0', 'x', '70px')}
            </foreignObject>
            <text x="953" y="482" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="960" y="462" width="70" height="32">
              {renderInput('y0', 'y', '70px')}
            </foreignObject>
            <text x="1033" y="482" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant I: 30° */}
            <circle cx="803.1" cy="325" r="6" fill="#22c55e" />
            <foreignObject x="710" y="310" width="70" height="32">
              {renderInput('angle30', 'angle', '70px')}
            </foreignObject>
            <text x="820" y="315" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="830" y="295" width="70" height="32">
              {renderInput('x30', 'x', '70px')}
            </foreignObject>
            <text x="903" y="315" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="910" y="295" width="70" height="32">
              {renderInput('y30', 'y', '70px')}
            </foreignObject>
            <text x="983" y="315" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant I: 45° */}
            <circle cx="747.5" cy="252.5" r="6" fill="#22c55e" />
            <foreignObject x="647" y="238" width="70" height="32">
              {renderInput('angle45', 'angle', '70px')}
            </foreignObject>
            <text x="763" y="241" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="773" y="221" width="70" height="32">
              {renderInput('x45', 'x', '70px')}
            </foreignObject>
            <text x="846" y="241" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="853" y="221" width="70" height="32">
              {renderInput('y45', 'y', '70px')}
            </foreignObject>
            <text x="926" y="241" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant I: 60° */}
            <circle cx="675" cy="196.9" r="6" fill="#22c55e" />
            <foreignObject x="570" y="179" width="70" height="32">
              {renderInput('angle60', 'angle', '70px')}
            </foreignObject>
            <text x="685" y="173" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="695" y="153" width="70" height="32">
              {renderInput('x60', 'x', '70px')}
            </foreignObject>
            <text x="768" y="173" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="775" y="153" width="70" height="32">
              {renderInput('y60', 'y', '70px')}
            </foreignObject>
            <text x="848" y="173" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant I: 90° */}
            <circle cx="500" cy="150" r="6" fill="#22c55e" />
            <foreignObject x="465" y="180" width="70" height="32">
              {renderInput('angle90', 'angle', '70px')}
            </foreignObject>
            <text x="410" y="125" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="420" y="105" width="70" height="32">
              {renderInput('x90', 'x', '70px')}
            </foreignObject>
            <text x="493" y="125" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="500" y="105" width="70" height="32">
              {renderInput('y90', 'y', '70px')}
            </foreignObject>
            <text x="573" y="125" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant II: 120° */}
            <circle cx="325" cy="196.9" r="6" fill="#22c55e" />
            <foreignObject x="360" y="179" width="70" height="32">
              {renderInput('angle120', 'angle', '70px')}
            </foreignObject>
            <text x="150" y="173" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="160" y="153" width="70" height="32">
              {renderInput('x120', 'x', '70px')}
            </foreignObject>
            <text x="233" y="173" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="240" y="153" width="70" height="32">
              {renderInput('y120', 'y', '70px')}
            </foreignObject>
            <text x="313" y="173" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant II: 135° */}
            <circle cx="252.5" cy="252.5" r="6" fill="#22c55e" />
            <foreignObject x="283" y="238" width="70" height="32">
              {renderInput('angle135', 'angle', '70px')}
            </foreignObject>
            <text x="75" y="237" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="85" y="217" width="70" height="32">
              {renderInput('x135', 'x', '70px')}
            </foreignObject>
            <text x="158" y="237" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="165" y="217" width="70" height="32">
              {renderInput('y135', 'y', '70px')}
            </foreignObject>
            <text x="238" y="237" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant II: 150° */}
            <circle cx="196.9" cy="325" r="6" fill="#22c55e" />
            <foreignObject x="220" y="310" width="70" height="32">
              {renderInput('angle150', 'angle', '70px')}
            </foreignObject>
            <text x="15" y="310" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="25" y="290" width="70" height="32">
              {renderInput('x150', 'x', '70px')}
            </foreignObject>
            <text x="98" y="310" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="105" y="290" width="70" height="32">
              {renderInput('y150', 'y', '70px')}
            </foreignObject>
            <text x="178" y="310" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant II: 180° */}
            <circle cx="150" cy="500" r="6" fill="#22c55e" />
            <foreignObject x="190" y="484" width="70" height="32">
              {renderInput('angle180', 'angle', '70px')}
            </foreignObject>
            <text x="-27" y="495" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="-17" y="475" width="70" height="32">
              {renderInput('x180', 'x', '70px')}
            </foreignObject>
            <text x="56" y="495" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="63" y="475" width="70" height="32">
              {renderInput('y180', 'y', '70px')}
            </foreignObject>
            <text x="138" y="495" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant III: 210° */}
            <circle cx="196.9" cy="675" r="6" fill="#22c55e" />
            <foreignObject x="220" y="658" width="70" height="32">
              {renderInput('angle210', 'angle', '70px')}
            </foreignObject>
            <text x="15" y="690" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="25" y="670" width="70" height="32">
              {renderInput('x210', 'x', '70px')}
            </foreignObject>
            <text x="98" y="690" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="105" y="670" width="70" height="32">
              {renderInput('y210', 'y', '70px')}
            </foreignObject>
            <text x="178" y="690" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant III: 225° */}
            <circle cx="252.5" cy="747.5" r="6" fill="#22c55e" />
            <foreignObject x="283" y="730" width="70" height="32">
              {renderInput('angle225', 'angle', '70px')}
            </foreignObject>
            <text x="75" y="762" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="85" y="742" width="70" height="32">
              {renderInput('x225', 'x', '70px')}
            </foreignObject>
            <text x="158" y="762" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="165" y="742" width="70" height="32">
              {renderInput('y225', 'y', '70px')}
            </foreignObject>
            <text x="238" y="762" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant III: 240° */}
            <circle cx="325" cy="803.1" r="6" fill="#22c55e" />
            <foreignObject x="360" y="789" width="70" height="32">
              {renderInput('angle240', 'angle', '70px')}
            </foreignObject>
            <text x="150" y="826" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="160" y="806" width="70" height="32">
              {renderInput('x240', 'x', '70px')}
            </foreignObject>
            <text x="233" y="826" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="240" y="806" width="70" height="32">
              {renderInput('y240', 'y', '70px')}
            </foreignObject>
            <text x="313" y="826" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant III: 270° */}
            <circle cx="500" cy="850" r="6" fill="#22c55e" />
            <foreignObject x="465" y="795" width="70" height="32">
              {renderInput('angle270', 'angle', '70px')}
            </foreignObject>
            <text x="410" y="875" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="420" y="855" width="70" height="32">
              {renderInput('x270', 'x', '70px')}
            </foreignObject>
            <text x="493" y="875" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="500" y="855" width="70" height="32">
              {renderInput('y270', 'y', '70px')}
            </foreignObject>
            <text x="573" y="875" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant IV: 300° */}
            <circle cx="675" cy="803.1" r="6" fill="#22c55e" />
            <foreignObject x="570" y="789" width="70" height="32">
              {renderInput('angle300', 'angle', '70px')}
            </foreignObject>
            <text x="685" y="826" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="695" y="806" width="70" height="32">
              {renderInput('x300', 'x', '70px')}
            </foreignObject>
            <text x="768" y="826" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="775" y="806" width="70" height="32">
              {renderInput('y300', 'y', '70px')}
            </foreignObject>
            <text x="848" y="826" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant IV: 315° */}
            <circle cx="747.5" cy="747.5" r="6" fill="#22c55e" />
            <foreignObject x="647" y="730" width="70" height="32">
              {renderInput('angle315', 'angle', '70px')}
            </foreignObject>
            <text x="760" y="762" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="770" y="742" width="70" height="32">
              {renderInput('x315', 'x', '70px')}
            </foreignObject>
            <text x="843" y="762" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="850" y="742" width="70" height="32">
              {renderInput('y315', 'y', '70px')}
            </foreignObject>
            <text x="923" y="762" fontSize="14" fill="#666" fontWeight="bold">)</text>

            {/* Quadrant IV: 330° */}
            <circle cx="803.1" cy="675" r="6" fill="#22c55e" />
            <foreignObject x="710" y="658" width="70" height="32">
              {renderInput('angle330', 'angle', '70px')}
            </foreignObject>
            <text x="820" y="690" fontSize="14" fill="#666" fontWeight="bold">(</text>
            <foreignObject x="830" y="670" width="70" height="32">
              {renderInput('x330', 'x', '70px')}
            </foreignObject>
            <text x="903" y="690" fontSize="14" fill="#666" fontWeight="bold">,</text>
            <foreignObject x="910" y="670" width="50" height="32">
              {renderInput('y330', 'y', '50px')}
            </foreignObject>
            <text x="963" y="690" fontSize="14" fill="#666" fontWeight="bold">)</text>
          </svg>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Boxes turn <span className="text-green-600 font-bold">green ✓</span> when correct, <span className="text-red-600 font-bold">red ✗</span> when incorrect</p>
          <p className="mt-2">Enter each angle in radians, from 0 up to 2π: type π/6 or pi/6, 5π/4 or 5pi/4, and so on.</p>
          <p className="mt-2">Total: 16 angles + 32 coordinates = <strong>48 inputs</strong></p>
        </div>
      </div>
    </div>
  )
}

/** Whether the student has opted in to low-yield detail (lesson-yield.ts). */
const LessonYieldContext = createContext(false)

// Markdown elements for lesson text (one map for every FadeInText path).
// Tables: tighter cells on phones, in a horizontal-scroll wrapper. <details>:
// a styled collapsible (try-first worked examples, src/lib/lesson-engine.ts).
const LESSON_MD_COMPONENTS: Components = {
  h1: ({ children }) => <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 mt-2 text-gray-900 dark:text-white leading-tight">{children}</h1>,
  h2: ({ children }) => <h2 className="text-2xl sm:text-3xl font-bold mb-4 mt-8 text-gray-900 dark:text-white leading-snug">{children}</h2>,
  h3: renderMarkdownH3,
  p: ({ children }) => <p className="text-lg leading-relaxed mb-4">{children}</p>,
  strong: ({ children }) => <strong className="font-bold text-accent-hover dark:text-accent-muted">{children}</strong>,
  ul: ({ children }) => <ul className="space-y-3 text-lg ml-6">{children}</ul>,
  li: ({ children }) => <li className="text-lg">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-accent pl-6 py-3 bg-accent-subtle dark:bg-accent-light/20 rounded-r-lg text-lg font-semibold">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-t-2 border-accent-light dark:border-accent-light/50" />,
  table: ({ children }) => <div className="my-6 max-w-full overflow-x-auto"><table className="min-w-full border-collapse border-2 border-accent-muted dark:border-accent-hover">{children}</table></div>,
  thead: ({ children }) => <thead className="bg-accent-light dark:bg-accent-light/40">{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr className="border-b border-accent-light dark:border-accent-light">{children}</tr>,
  th: ({ children }) => <th className="px-2 py-2 sm:px-4 sm:py-3 text-left text-base sm:text-lg font-bold text-accent-dark dark:text-accent-dark border border-accent-muted dark:border-accent-hover">{children}</th>,
  td: ({ children }) => <td className="px-2 py-2 sm:px-4 sm:py-3 text-base sm:text-lg border border-accent-light dark:border-accent-light">{children}</td>,
  img: ({ src, alt }) => {
    const source = typeof src === 'string' ? src : ''
    const altText = alt || (source ? source.split('/').pop()?.replace(/[-_]/g, ' ').replace(/\.[^.]+$/, '') || 'Lesson image' : 'Lesson image')
    const isSvg = source.endsWith('.svg')
    return <Image src={source} alt={altText} width={800} height={450} className="max-w-full h-auto my-6 rounded-lg" sizes="(max-width: 768px) 100vw, 800px" unoptimized={isSvg} />
  },
  iframe: ({ src, width, height, node: _node, ...props }) => <iframe src={src} width={width || '100%'} height={height || '600'} className="w-full rounded-lg my-6" {...props} />,
  details: ({ children, className }) => (
    <details
      className={`group my-4 rounded-xl border not-prose ${
        className?.includes('lesson-solution')
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-900/15'
          : 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900/40'
      } [&>*:not(summary)]:px-4 [&>*:not(summary)]:text-gray-800 dark:[&>*:not(summary)]:text-gray-200`}
    >
      {children}
    </details>
  ),
  summary: ({ children }) => (
    <summary className="cursor-pointer select-none list-none rounded-xl px-4 py-3 font-semibold text-accent-hover hover:bg-black/5 dark:text-accent-muted dark:hover:bg-white/5 [&::-webkit-details-marker]:hidden">
      <span aria-hidden className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
      {children}
    </summary>
  ),
  div: ({ children, className, node: _node, ...rest }) =>
    className?.includes('lesson-worked-example') ? (
      <div className="my-6 rounded-xl border border-accent-light/70 bg-white/70 p-4 dark:border-accent/30 dark:bg-gray-900/40">{children}</div>
    ) : (
      <div className={className} {...rest}>{children}</div>
    ),
}

// Fade-in Text Component with LaTeX support
function FadeInText({ content, onComplete }: { content: string; onComplete?: () => void }) {
  // Low-yield passages: removed by default; shown in place, in a labelled box,
  // once the student opts in. Inner blocks carry no markers, so this recursion
  // stops after one level.
  const includeLowYield = useContext(LessonYieldContext)
  if (hasLowYieldBlock(content)) {
    if (!includeLowYield) {
      content = stripLowYield(content)
    } else {
      return (
        <>
          {splitYieldBlocks(content).map((block, i) =>
            block.low ? (
              <div key={i} className="my-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 pb-1 pt-3 dark:border-gray-600 dark:bg-gray-800/60">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Low yield: beyond core MCAT</p>
                <FadeInText content={block.text} onComplete={onComplete} />
              </div>
            ) : (
              <FadeInText key={i} content={block.text} onComplete={onComplete} />
            ),
          )}
        </>
      )
    }
  }
  // Escape currency dollar amounts ($5 ... $10) so remark-math does not treat
  // them as inline-math delimiters and swallow the prose between them; then
  // keep `|` inside table-cell math ($|x|$) from splitting the cell.
  content = protectTableMathPipes(escapeCurrencyMath(content))
  const hasLatex = content.includes('$') || content.includes('\\(') || content.includes('\\[')
  const hasSineTable = content.includes('[SINE_TABLE]')
  const hasCosineTable = content.includes('[COSINE_TABLE]')
  const hasUnitCircle = content.includes('[UNIT_CIRCLE]')
  const hasUnitCircleAnimation = content.includes('[UNIT_CIRCLE_ANIMATION]')
  const hasUnitCircleGame = content.includes('[UNIT_CIRCLE_GAME]')
  const hasFullUnitCircleGame = content.includes('[FULL_UNIT_CIRCLE_GAME]')
  const hasIframe = content.includes('<iframe')
  
  // If content has tables, unit circle, animation, or game, split and render
  if (hasSineTable || hasCosineTable || hasUnitCircle || hasUnitCircleAnimation || hasUnitCircleGame || hasFullUnitCircleGame) {
    const parts = content.split(/(\[SINE_TABLE\]|\[COSINE_TABLE\]|\[UNIT_CIRCLE\]|\[UNIT_CIRCLE_ANIMATION\]|\[UNIT_CIRCLE_GAME\]|\[FULL_UNIT_CIRCLE_GAME\])/)
    
    return (
      <div className="animate-fade-in prose prose-lg max-w-none dark:prose-invert">
        {parts.map((part, index) => {
          if (part === '[SINE_TABLE]') {
            return <SineTable key={index} />
          } else if (part === '[COSINE_TABLE]') {
            return <CosineTable key={index} />
          } else if (part === '[UNIT_CIRCLE]') {
            return <UnitCircleDiagram key={index} />
          } else if (part === '[UNIT_CIRCLE_ANIMATION]') {
            return <UnitCircleAnimation key={index} />
          } else if (part === '[UNIT_CIRCLE_GAME]') {
            return <UnitCircleGame key={index} onComplete={onComplete} />
          } else if (part === '[FULL_UNIT_CIRCLE_GAME]') {
            return <FullUnitCircleGame key={index} onComplete={onComplete} />
          } else if (part.trim()) {
            return (
              <ReactMarkdown
                key={index}
                remarkPlugins={[remarkMath, remarkGfm, remarkSoftBreaks]}
                rehypePlugins={[rehypeKatex, rehypeRaw]}
                components={LESSON_MD_COMPONENTS}
              >
                {part}
              </ReactMarkdown>
            )
          }
          return null
        })}
      </div>
    )
  }
  
  // If content has iframe or img tags, render with dangerouslySetInnerHTML for HTML while keeping markdown processing
  if (hasIframe || content.includes('<img')) {
    // Process markdown to HTML first, then render
    return (
      <div className="animate-fade-in prose prose-lg max-w-none dark:prose-invert">
        <ReactMarkdown
          remarkPlugins={[remarkMath, remarkGfm, remarkSoftBreaks]}
          rehypePlugins={[rehypeKatex, rehypeRaw]}
          components={LESSON_MD_COMPONENTS}
        >
          {content}
        </ReactMarkdown>
      </div>
    )
  }
  
  if (hasLatex) {
    return (
      <div className="animate-fade-in prose prose-lg max-w-none dark:prose-invert">
        <ReactMarkdown
          remarkPlugins={[remarkMath, remarkGfm, remarkSoftBreaks]}
          rehypePlugins={[rehypeKatex, rehypeRaw]}
          components={LESSON_MD_COMPONENTS}
        >
          {content}
        </ReactMarkdown>
      </div>
    )
  }
  
  return (
    <div className="animate-fade-in prose prose-lg max-w-none dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSoftBreaks]}
        rehypePlugins={[rehypeRaw]}
        components={LESSON_MD_COMPONENTS}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

/**
 * The check loop's link to the lesson: where a check keeps its answers while
 * the student rereads (so coming back resumes the same attempt), and the
 * "Reread this section" action (null when there is no reading before it).
 */
const LessonCheckContext = createContext<{
  topicSlug: string
  memory: Map<string, unknown>
  memoryKey: string
  onReread: (() => void) | null
} | null>(null)

/**
 * Per-part worked-example solutions (`solutionParts` on a section): the
 * problem stays in view and each part's solution opens on its own, so a
 * student can try (b) before reading it.
 */
function SolutionPartToggles({ parts }: { parts: SolutionPart[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  return (
    <div className="not-prose mt-6 space-y-3">
      <p className="text-sm text-gray-600 dark:text-gray-400">Try each part first, then check its solution.</p>
      {parts.map((part, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900/40">
          <button
            type="button"
            onClick={() => toggle(i)}
            aria-expanded={open.has(i)}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-accent-hover hover:bg-gray-100 dark:text-accent-muted dark:hover:bg-gray-800"
          >
            <span>
              {open.has(i) ? 'Hide' : 'Show'} solution for <InlineLatex text={part.label} />
            </span>
            <span aria-hidden className={`transition-transform ${open.has(i) ? 'rotate-90' : ''}`}>›</span>
          </button>
          {open.has(i) && (
            <div className="border-t border-gray-200 px-4 pb-2 pt-3 dark:border-gray-700">
              <FadeInText content={part.content} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

type McqRunState = { index: number; states: McqCheckState[]; finished: boolean }

// Multiple Choice Quiz Component: the check loop from the video player.
// A first miss offers "Reread this section" and a second try (the wrong pick
// is crossed out); a second miss reveals the answer and explanation. The
// answer is shown only once the question is right or revealed, and the
// section completes only when every question is. Reports FIRST-TRY results.
function MultipleChoiceQuiz({
  content,
  questions,
  onComplete,
}: {
  content: string
  questions: NormalizedMcq[]
  onComplete: (score?: number, total?: number) => void
}) {
  const check = useContext(LessonCheckContext)
  const memoryKey = check ? `mcq:${check.memoryKey}` : null
  const initial = (): McqRunState => {
    const saved = memoryKey ? (check!.memory.get(memoryKey) as McqRunState | undefined) : undefined
    if (saved && saved.states.length === questions.length) return saved
    return { index: 0, states: questions.map(() => MCQ_OPEN), finished: false }
  }
  const [run, setRunState] = useState<McqRunState>(initial)
  const setRun = (next: McqRunState) => {
    if (memoryKey) check!.memory.set(memoryKey, next)
    setRunState(next)
  }
  const [eliminatedOptions, setEliminatedOptions] = useState<Set<number>[]>(
    () => Array.from({ length: questions.length }, () => new Set<number>()),
  )

  const currentQuestionIndex = run.index
  const currentQuestion = questions[currentQuestionIndex]
  const state = run.states[currentQuestionIndex] ?? MCQ_OPEN

  // Pre-compute shuffled options for all questions (stable per question content)
  const shuffledQuestions = useMemo(
    () => questions.map((q) => shuffleOptions(q.options, q.correctIndex, q.question + JSON.stringify(q.options))),
    [questions],
  )
  const currentShuffled = shuffledQuestions[currentQuestionIndex]
  const firstTryScore = run.states.filter((st) => st.firstTry).length
  const settledCount = run.states.filter(mcqSettled).length

  const handleAnswerSelect = (optionIndex: number) => {
    if (!currentShuffled || eliminatedOptions[currentQuestionIndex]?.has(optionIndex)) return
    const nextState = answerMcq(state, optionIndex, currentShuffled.correctIndex)
    if (nextState === state) return
    const states = run.states.slice()
    states[currentQuestionIndex] = nextState
    setRun({ ...run, states })
  }

  const toggleEliminate = (optionIndex: number) => {
    if (mcqSettled(state)) return
    setEliminatedOptions((prev) => {
      const next = prev.map((set) => new Set(set))
      const qSet = new Set(next[currentQuestionIndex] ?? [])
      if (qSet.has(optionIndex)) qSet.delete(optionIndex)
      else qSet.add(optionIndex)
      next[currentQuestionIndex] = qSet
      return next
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setRun({ ...run, index: currentQuestionIndex + 1 })
    } else {
      setRun({ ...run, finished: true })
      onComplete(firstTryScore, questions.length)
    }
  }

  if (!questions || questions.length === 0 || !currentShuffled) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-800 dark:text-red-200">No questions available for this check.</p>
      </div>
    )
  }

  if (run.finished) {
    const score = firstTryScore
    const ratio = questions.length > 0 ? score / questions.length : 0
    const isPerfect = score === questions.length
    const isGood = ratio > 0.5

    return (
      <div className={`rounded-lg border-2 p-6 text-center sm:p-8 ${
        isPerfect
          ? 'border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 dark:border-green-700 dark:from-green-900/30 dark:to-emerald-900/20'
          : isGood
          ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-cyan-50 dark:border-blue-700 dark:from-blue-900/30 dark:to-cyan-900/20'
          : 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-700 dark:from-amber-900/30 dark:to-orange-900/20'
      }`}>
        <div className="mb-4 text-4xl sm:text-6xl">{isPerfect ? '🎉' : isGood ? '👍' : '📚'}</div>
        <h3 className="mb-2 text-2xl font-bold text-gray-800 dark:text-gray-100">Check complete</h3>
        <p className="mb-4 text-lg text-gray-700 dark:text-gray-300">
          {score} of {questions.length} right on the first try
        </p>
        {isPerfect && (
          <p className="font-semibold text-green-700 dark:text-green-300">Every one on the first try. Excellent work!</p>
        )}
        {!isPerfect && isGood && (
          <p className="font-semibold text-blue-700 dark:text-blue-300">Good effort! Look back over the ones you missed.</p>
        )}
        {!isPerfect && !isGood && (
          <p className="font-semibold text-amber-700 dark:text-amber-300">
            This is a learning opportunity. Reread the section, then use &quot;Try Again&quot; below.
          </p>
        )}
      </div>
    )
  }

  const settled = mcqSettled(state)
  const isRight = state.status === 'correct'

  return (
    <div className="space-y-6">
      {/* Section content (problem context) */}
      {content && <FadeInText content={content} onComplete={() => {}} />}

      {/* Progress indicator */}
      {questions.length > 1 && (
        <div className="mb-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span>{settledCount} of {questions.length} done</span>
        </div>
      )}

      {/* Current Question */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6 dark:border-gray-700 dark:bg-gray-900/60">
        <h3 className="mb-4 break-words overflow-x-auto text-base font-semibold text-gray-800 sm:text-lg dark:text-gray-100">
          <InlineLatex text={currentQuestion.question} />
        </h3>

        <div className="space-y-3">
          {currentShuffled.options.map((option: string, optionIndex: number) => {
            const isPicked = state.picked === optionIndex
            const isCorrect = optionIndex === currentShuffled.correctIndex
            const wasWrong = state.wrong.includes(optionIndex)
            const isEliminated = eliminatedOptions[currentQuestionIndex]?.has(optionIndex) ?? false
            const locked = settled || wasWrong

            let buttonStyle = 'w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all '
            if (settled && isCorrect) {
              buttonStyle += 'border-green-500 bg-green-50 dark:border-green-500 dark:bg-green-900/30'
            } else if (wasWrong) {
              buttonStyle += 'border-red-400 bg-red-50 dark:border-red-600 dark:bg-red-900/20'
            } else if (settled) {
              buttonStyle += 'border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/60'
            } else {
              buttonStyle += isPicked
                ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-900/30'
                : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-blue-500 dark:hover:bg-gray-800'
            }

            return (
              // The eliminate control is a sibling of the option button (not nested
              // inside it, which would be invalid nested interactive content) and is
              // revealed on hover or keyboard focus-within of this group.
              <div key={optionIndex} className="group relative">
                <button
                  onClick={() => !locked && handleAnswerSelect(optionIndex)}
                  disabled={locked}
                  className={buttonStyle}
                >
                  <div className="flex min-w-0 items-start justify-between gap-2">
                    <span className={`min-w-0 flex-1 break-words text-gray-800 dark:text-gray-100 ${isEliminated || wasWrong ? 'line-through opacity-60 decoration-2 decoration-gray-400 dark:decoration-gray-500' : ''}`}>
                      <InlineLatex text={option} />
                    </span>
                    <div className="flex shrink-0 items-center gap-2">
                      {/* Spacer reserves room for the absolutely-positioned eliminate control */}
                      {!locked && <span className="inline-block h-6 w-6" aria-hidden="true" />}
                      {settled && isCorrect && <span className="text-green-600 dark:text-green-400">✓</span>}
                      {wasWrong && <span className="text-red-600 dark:text-red-400">✗</span>}
                    </div>
                  </div>
                </button>
                {!locked && (
                  <button
                    type="button"
                    onClick={() => toggleEliminate(optionIndex)}
                    className={`absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition focus:opacity-100 ${
                      isEliminated
                        ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300 opacity-100'
                        : 'text-gray-400 dark:text-gray-500 opacity-40 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400'
                    }`}
                    title={isEliminated ? 'Restore this answer' : 'Eliminate this answer'}
                    aria-label={isEliminated ? 'Restore this answer' : 'Eliminate this answer'}
                  >
                    ✕
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* First miss: no answer yet. Reread, then one more try. */}
        {state.status === 'retry' && (
          <div role="status" className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-700/60 dark:bg-amber-900/20">
            <p className="font-semibold text-amber-900 dark:text-amber-200">Not quite. You have one more try.</p>
            <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
              {check?.onReread ? 'Reread the section if you need to, then pick again.' : 'Think it through again, then pick another answer.'}
            </p>
            {check?.onReread && (
              <button
                type="button"
                onClick={check.onReread}
                className="mt-3 rounded-lg border border-amber-300 bg-white px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-600 dark:bg-gray-900 dark:text-amber-200 dark:hover:bg-gray-800"
              >
                Reread this section
              </button>
            )}
          </div>
        )}

        {/* Right, or revealed after the second miss: answer + explanation. */}
        {settled && (
          <div className={`mt-4 rounded-lg p-4 ${
            isRight
              ? 'border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
              : 'border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
          }`}>
            <p className={`mb-2 font-semibold ${isRight ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
              {isRight ? (state.firstTry ? '✓ Correct!' : '✓ Correct on the second try.') : '✗ Not this time. The correct answer is marked.'}
            </p>
            {currentQuestion.explanation && (
              <p className="text-gray-700 dark:text-gray-300"><InlineLatex text={currentQuestion.explanation} /></p>
            )}
          </div>
        )}

        {/* Next button */}
        {settled && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleNext}
              className="rounded-lg bg-accent px-6 py-2 text-white transition-colors hover:bg-accent-hover"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Warm-up at the start of Part N > 1 (spaced retrieval): two questions from
 * Part N-1's own checks. One try each, then the answer. Skippable, and never
 * required: it sits above the part and does not touch section completion.
 */
function LessonWarmup({ questions, previousPart, onDone }: { questions: NormalizedMcq[]; previousPart: number; onDone: () => void }) {
  const [index, setIndex] = useState(0)
  const [picks, setPicks] = useState<(number | null)[]>(() => questions.map(() => null))
  const shuffled = useMemo(
    () => questions.map((q) => shuffleOptions(q.options, q.correctIndex, `warmup:${q.question}`)),
    [questions],
  )
  const q = questions[index]
  const sh = shuffled[index]
  const pick = picks[index]
  const done = index >= questions.length
  const right = picks.filter((p, i) => p !== null && p === shuffled[i]?.correctIndex).length

  return (
    <section aria-label="Warm-up" className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:p-6 dark:border-sky-800 dark:bg-sky-900/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">Warm-up</p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {questions.length === 1 ? 'One quick question' : `${questions.length} quick questions`} from Part {previousPart}. Optional.
          </p>
        </div>
        {!done && (
          <button type="button" onClick={onDone} className="shrink-0 text-sm font-semibold text-sky-700 hover:underline dark:text-sky-300">
            Skip warm-up
          </button>
        )}
      </div>

      {done ? (
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
            Warm-up done: {right} of {questions.length} right.
          </p>
          <button type="button" onClick={onDone} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
            Start Part {previousPart + 1}
          </button>
        </div>
      ) : (
        q && sh && (
          <div className="mt-3">
            <p className="mb-3 font-medium text-gray-900 dark:text-gray-100">
              <InlineLatex text={q.question} />
            </p>
            <div className="space-y-2">
              {sh.options.map((opt, i) => {
                const answered = pick !== null
                const isCorrect = i === sh.correctIndex
                const cls = !answered
                  ? 'border-gray-300 bg-white hover:border-sky-400 dark:border-gray-600 dark:bg-gray-900 dark:hover:border-sky-500'
                  : isCorrect
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/30'
                    : i === pick
                      ? 'border-red-400 bg-red-50 dark:border-red-600 dark:bg-red-900/20'
                      : 'border-gray-200 bg-white opacity-70 dark:border-gray-700 dark:bg-gray-900'
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={answered}
                    onClick={() => setPicks((prev) => prev.map((p, j) => (j === index ? i : p)))}
                    className={`w-full rounded-lg border-2 p-3 text-left text-gray-800 dark:text-gray-100 ${cls}`}
                  >
                    <InlineLatex text={opt} />
                  </button>
                )
              })}
            </div>
            {pick !== null && (
              <div className="mt-3 space-y-3">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong className={pick === sh.correctIndex ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}>
                    {pick === sh.correctIndex ? 'Correct. ' : 'Not quite. '}
                  </strong>
                  {q.explanation && <InlineLatex text={q.explanation} />}
                </p>
                <button
                  type="button"
                  onClick={() => setIndex(index + 1)}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  {index < questions.length - 1 ? 'Next warm-up question' : 'Finish warm-up'}
                </button>
              </div>
            )}
          </div>
        )
      )}
    </section>
  )
}

// Mini-Boss Battle Component
function MiniBossBattle({ 
  section, 
  onComplete
}: { 
  section: Section
  onComplete: (score?: number, total?: number) => void
  isComplete: boolean
}) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const [gameState, setGameState] = useState<'entrance' | 'battle' | 'victory' | 'defeat'>('entrance')
  const [playerScore, setPlayerScore] = useState<number>(0)
  const [aiScore, setAiScore] = useState<number>(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0)
  const [currentQuestion, setCurrentQuestion] = useState<MiniBossQuestion | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<string>('')
  const [showFeedback, setShowFeedback] = useState<boolean>(false)
  const [feedbackType, setFeedbackType] = useState<'correct' | 'incorrect'>('correct')
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>([])
  const [eliminatedOptions, setEliminatedOptions] = useState<Set<string>>(new Set())
  const [aiThinking, setAiThinking] = useState<boolean>(false)
  const [entranceAnimComplete, setEntranceAnimComplete] = useState<boolean>(false)
  const [aiTimerActive, setAiTimerActive] = useState<boolean>(false)

  const config = section.miniBossConfig!
  const questionTypes = config.questionSequence
  const WIN_SCORE = 5

  // Get AI response time based on question type
  const getAiResponseTime = (questionType: string): number => {
    switch (questionType) {
      case 'gcf-identify':
      case 'gcf-factor':
        return 10000 // 10 seconds for GCF questions
      case 'simple-diff-squares':
      case 'simple-trinomials':
        return 15000 // 15 seconds for simple questions
      case 'complex-diff-squares':
      case 'complex-trinomials':
      case 'combined':
        return 20000 // 20 seconds for complex questions
      default:
        return 15000
    }
  }

  // AI answers independently on a timer
  useEffect(() => {
    if (gameState === 'battle' && currentQuestion && !aiTimerActive) {
      setAiTimerActive(true)
      setAiThinking(true)
      
      const questionType = questionTypes[currentQuestionIndex % questionTypes.length]
      const aiTime = getAiResponseTime(questionType)
      
      const timer = setTimeout(() => {
        // AI has 80% accuracy
        const aiCorrect = Math.random() < config.aiAccuracy
        
        if (aiCorrect) {
          setAiScore(prev => {
            const newScore = prev + 1
            if (newScore >= WIN_SCORE) {
              setTimeout(() => setGameState('defeat'), 1500)
            }
            return newScore
          })
        }
        
        setAiThinking(false)
        setAiTimerActive(false)
      }, aiTime)
      
      return () => clearTimeout(timer)
    }
  }, [gameState, currentQuestion, aiTimerActive, currentQuestionIndex, config.aiAccuracy, questionTypes])

  const loadNextQuestion = useCallback(() => {
    if (currentQuestionIndex >= questionTypes.length) {
      // Restart question sequence if needed
      setCurrentQuestionIndex(0)
    }
    
    const questionType = questionTypes[currentQuestionIndex]
    
    // Dynamically import questions from the correct module
    import(
      /* webpackInclude: /boss\.ts$/ */
      `@/data/mini-boss-questions/${config.questionBankModule}`
    ).then(module => {
      const question = module.getRandomMiniBossQuestion(questionType, usedQuestionIds)
      
      // Shuffle, then re-letter by position. The letters are stored on the
      // options and the banks letter the correct one "A", so a label that moved
      // with its option would still give the answer away.
      const shuffledOptions = shuffleArray<MiniBossOption>(question.options).map(
        (option, i) => ({ ...option, label: String.fromCharCode(65 + i) }),
      )
      
      setCurrentQuestion({
        ...question,
        options: shuffledOptions
      })
      setUsedQuestionIds(prev => [...prev, question.id])
      setEliminatedOptions(new Set())
      setAiTimerActive(false) // Reset AI timer for new question
    })
    
    setSelectedAnswer('')
    setShowFeedback(false)
  }, [currentQuestionIndex, questionTypes, config.questionBankModule, usedQuestionIds])

  // Load first question after entrance animation
  useEffect(() => {
    if (gameState === 'battle' && !currentQuestion) {
      loadNextQuestion()
    }
  }, [gameState, currentQuestion, loadNextQuestion])

  // Start entrance animation
  useEffect(() => {
    if (gameState === 'entrance') {
      const timer = setTimeout(() => {
        setEntranceAnimComplete(true)
      }, 3000) // 3 second entrance animation
      return () => clearTimeout(timer)
    }
  }, [gameState])

  const handleAnswerSelect = (optionLabel: string) => {
    if (showFeedback) return
    if (eliminatedOptions.has(optionLabel)) return
    setSelectedAnswer(optionLabel)
  }

  const toggleEliminate = (optionLabel: string) => {
    if (showFeedback) return
    setEliminatedOptions(prev => {
      const next = new Set(prev)
      if (next.has(optionLabel)) {
        next.delete(optionLabel)
      } else {
        next.add(optionLabel)
        if (selectedAnswer === optionLabel) {
          setSelectedAnswer('')
        }
      }
      return next
    })
  }

  const handleSubmit = () => {
    if (!selectedAnswer || !currentQuestion || showFeedback) return

    const selectedOption = currentQuestion.options.find((opt: MiniBossOption) => opt.label === selectedAnswer)
    const isCorrect = selectedOption?.isCorrect

    setShowFeedback(true)
    setFeedbackType(isCorrect ? 'correct' : 'incorrect')

    if (isCorrect) {
      setPlayerScore(prev => {
        const newScore = prev + 1
        if (newScore >= WIN_SCORE) {
          setTimeout(() => setGameState('victory'), 1500)
        }
        return newScore
      })
    } else {
      // Wrong answer - lose a point
      setPlayerScore(prev => Math.max(0, prev - 1))
    }

    // Move to next question after brief delay
    setTimeout(() => {
      setCurrentQuestionIndex(prev => prev + 1)
      loadNextQuestion()
    }, 2000)
  }

  const startBattle = () => {
    setGameState('battle')
  }

  // Entrance Animation
  if (gameState === 'entrance') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-accent-dark via-red-900 to-black">
        <div className="text-center">
          <div className={`text-7xl sm:text-9xl mb-8 transition-all duration-1000 ${entranceAnimComplete ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
            ⚔️
          </div>
          <h1 className={`text-4xl sm:text-6xl font-bold text-red-500 mb-4 transition-all duration-1000 delay-500 ${entranceAnimComplete ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            MINI-BOSS CHALLENGE
          </h1>
          <h2 className={`text-4xl font-bold text-yellow-400 mb-8 transition-all duration-1000 delay-700 ${entranceAnimComplete ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {config.bossName}
          </h2>
          <div className={`text-2xl text-white mb-8 transition-all duration-1000 delay-1000 ${entranceAnimComplete ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="mb-2">Race to 5 points!</p>
            <p className="text-xl text-gray-300">Wrong answers cost you a point!</p>
          </div>
          {entranceAnimComplete && (
            <button
              onClick={startBattle}
              className="px-12 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-2xl rounded-lg transform hover:scale-105 transition-all shadow-lg animate-pulse"
            >
              BEGIN BATTLE!
            </button>
          )}
        </div>
      </div>
    )
  }

  // Victory Animation
  if (gameState === 'victory') {
    const isUltimateBoss = config.bossName === 'The Factoring Grandmaster'
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-400 via-orange-500 to-red-600">
        <div className="text-center animate-bounce-in">
          <div className="text-7xl sm:text-9xl mb-8 animate-spin-slow">🏆</div>
          <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            VICTORY!
          </h1>
          <p className="text-4xl text-white mb-4">You defeated {config.bossName}!</p>
          {isUltimateBoss ? (
            <>
              <p className="text-2xl text-yellow-200 mb-4">🎉 You&apos;ve mastered factoring! 🎉</p>
              <p className="text-xl text-yellow-100 mb-8">✨ Competitive Mode Unlocked! ✨</p>
              <div className="text-4xl sm:text-6xl mb-8">⭐ ⭐ ⭐</div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => onComplete()}
                  className="px-12 py-4 bg-white hover:bg-gray-100 text-accent-hover font-bold text-2xl rounded-lg transform hover:scale-105 transition-all shadow-2xl"
                >
                  Continue
                </button>
                <button
                  onClick={() => {
                    // Save completion and redirect to competitive mode
                    onComplete()
                    setTimeout(() => {
                      window.location.href = '/competitive'
                    }, 100)
                  }}
                  className="px-12 py-4 bg-gradient-to-r from-accent to-indigo-600 hover:from-accent-hover hover:to-indigo-700 text-white font-bold text-2xl rounded-lg transform hover:scale-105 transition-all shadow-2xl flex items-center gap-2"
                >
                  🎮 Enter Competitive Mode
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-2xl text-yellow-200 mb-8">Next Part Unlocked!</p>
              <div className="text-4xl sm:text-6xl mb-8">⭐ ⭐ ⭐</div>
              <button
                onClick={() => onComplete()}
                className="px-12 py-4 bg-white hover:bg-gray-100 text-accent-hover font-bold text-2xl rounded-lg transform hover:scale-105 transition-all shadow-2xl"
              >
                Continue
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  // Defeat Screen (optional - player can retry)
  if (gameState === 'defeat') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-800 via-gray-900 to-black">
        <div className="text-center">
          <div className="text-7xl sm:text-9xl mb-8">💀</div>
          <h1 className="text-4xl sm:text-6xl font-bold text-red-500 mb-6">
            DEFEATED...
          </h1>
          <p className="text-3xl text-gray-300 mb-8">{config.bossName} wins!</p>
          <button
            onClick={() => {
              setPlayerScore(0)
              setAiScore(0)
              setCurrentQuestionIndex(0)
              setUsedQuestionIds([])
              setGameState('entrance')
              setEntranceAnimComplete(false)
            }}
            className="px-12 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-2xl rounded-lg transform hover:scale-105 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // Battle Screen
  if (!currentQuestion) {
    return <div className="text-center py-8">Loading question...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent-dark to-indigo-900 py-4 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Score Display - More Compact */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Player Score */}
          <div className="bg-blue-600 rounded-lg p-4 text-center border-2 border-blue-400 shadow-lg">
            <div className="text-lg font-bold text-white mb-1">YOU</div>
            <div className="text-4xl font-bold text-white">{playerScore}</div>
            <div className="text-xs text-blue-200 mt-1">/ {WIN_SCORE} points</div>
          </div>

          {/* AI Score */}
          <div className={`bg-red-600 rounded-lg p-4 text-center border-2 border-red-400 shadow-lg ${aiThinking ? 'animate-pulse' : ''}`}>
            <div className="text-lg font-bold text-white mb-1">{config.bossName}</div>
            <div className="text-4xl font-bold text-white">{aiScore}</div>
            <div className="text-xs text-red-200 mt-1">
              {aiThinking ? '🤔 Thinking...' : `/ ${WIN_SCORE} points`}
            </div>
          </div>
        </div>

        {/* Question - More Compact */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 border-2 border-yellow-500">
          {/* Question Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="inline-block bg-accent-light dark:bg-accent-light/40 rounded-full px-4 py-1">
              <span className="text-sm font-bold text-accent-hover dark:text-accent-muted">
                Question {(currentQuestionIndex % questionTypes.length) + 1}
              </span>
            </div>
            {aiThinking && (
              <span className="text-sm text-yellow-400 animate-pulse">
                {config.bossName} is answering...
              </span>
            )}
          </div>

          {/* Problem */}
          <div className="text-center mb-4">
            <p className="text-lg mb-2 text-gray-700 dark:text-gray-300 font-semibold">
              {currentQuestion.type === 'gcf-identify' && 'Identify the GCF:'}
              {currentQuestion.type === 'gcf-factor' && 'Factor out the GCF:'}
              {currentQuestion.type === 'simple-diff-squares' && 'Factor using difference of squares:'}
              {currentQuestion.type === 'complex-diff-squares' && 'Factor using difference of squares:'}
              {currentQuestion.type === 'combined' && 'Factor COMPLETELY:'}
            </p>
            <div 
              className="text-3xl font-bold text-accent-hover dark:text-accent-muted mb-4 py-2"
              dangerouslySetInnerHTML={{
                __html: renderKatexSync(currentQuestion.question, {
                  throwOnError: false,
                  displayMode: true
                })
              }}
            />
          </div>

          {/* Multiple Choice Options - More Compact */}
          <div className="grid grid-cols-1 gap-3 mb-4">
            {currentQuestion.options.map((option: MiniBossOption) => (
              // The eliminate control is a sibling of the option button (not nested
              // inside it — that would be invalid nested interactive content) and is
              // revealed on hover or keyboard focus-within of this group.
              <div key={option.label} className="group relative">
                <button
                  onClick={() => handleAnswerSelect(option.label)}
                  disabled={showFeedback}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all transform hover:scale-102 ${
                    selectedAnswer === option.label
                      ? showFeedback
                        ? option.isCorrect
                          ? 'border-green-500 bg-green-100 dark:bg-green-900/30'
                          : 'border-red-500 bg-red-100 dark:bg-red-900/30'
                        : 'border-accent bg-accent-light dark:bg-accent-light/30'
                      : showFeedback && option.isCorrect
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-accent-muted'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-accent-hover dark:text-accent-muted">
                      {option.label}
                    </span>
                    <div
                      className={`text-xl flex-1 ${eliminatedOptions.has(option.label) ? 'line-through opacity-50 decoration-2 decoration-gray-400 dark:decoration-gray-500' : ''}`}
                      dangerouslySetInnerHTML={{
                        __html: renderKatexSync(option.value, {
                          throwOnError: false,
                          displayMode: false
                        })
                      }}
                    />
                    {/* Spacer reserves room for the absolutely-positioned eliminate control */}
                    {!showFeedback && <span className="inline-block h-6 w-6 shrink-0" aria-hidden="true" />}
                    {showFeedback && selectedAnswer === option.label && !option.isCorrect && option.explanation && (
                      <span className="text-xs text-red-600 dark:text-red-400 italic">
                        {option.explanation}
                      </span>
                    )}
                  </div>
                </button>
                {!showFeedback && (
                  <button
                    type="button"
                    onClick={() => toggleEliminate(option.label)}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition focus:opacity-100 ${
                      eliminatedOptions.has(option.label)
                        ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300 opacity-100'
                        : 'text-gray-400 dark:text-gray-500 opacity-40 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400'
                    }`}
                    title={eliminatedOptions.has(option.label) ? 'Restore this answer' : 'Eliminate this answer'}
                    aria-label={eliminatedOptions.has(option.label) ? 'Restore this answer' : 'Eliminate this answer'}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Submit Button */}
          {!showFeedback && (
            <div className="text-center">
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="px-8 py-3 bg-accent hover:bg-accent-hover disabled:bg-gray-400 text-white font-bold text-lg rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Submit Answer
              </button>
            </div>
          )}

          {/* Feedback */}
          {showFeedback && (
            <div className={`text-center text-xl font-bold p-4 rounded-lg ${
              feedbackType === 'correct' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
            }`}>
              {feedbackType === 'correct' ? '✅ Correct! +1 Point' : '❌ Incorrect! -1 Point'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Factoring Practice Component
function FactoringPractice({ 
  section, 
  onComplete, 
  isComplete 
}: { 
  section: Section
  onComplete: (score?: number, total?: number) => void
  isComplete: boolean
}) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const [currentProblem, setCurrentProblem] = useState<FactoringProblem | null>(null)
  const [userAnswer, setUserAnswer] = useState<string>('')
  const [correctStreak, setCorrectStreak] = useState<number>(0)
  const [attemptCount, setAttemptCount] = useState<number>(0)
  const [feedback, setFeedback] = useState<string>('')
  const [feedbackType, setFeedbackType] = useState<'correct' | 'incorrect' | 'hint' | ''>('')
  const [showHint, setShowHint] = useState<boolean>(false)
  const [showAnswer, setShowAnswer] = useState<boolean>(false)

  const requiredStreak = section.problemType === 'gcf' || section.problemType === 'gcf-identify' || section.problemType === 'difference-of-squares' ? 3 :
                         section.problemType === 'simple-trinomials' || section.problemType === 'complex-trinomials' ? 4 : 5

  // Helper function to convert plain text to LaTeX format
  const convertToLatex = (input: string): string => {
    if (!input.trim()) return ''
    
    // Replace ^ with proper LaTeX exponents
    let latex = input.replace(/\^(\d+)/g, '^{$1}')
    
    // Handle parentheses - they stay as is in LaTeX
    // Handle multiplication sign - space it out
    latex = latex.replace(/\*/g, ' \\cdot ')
    
    return latex
  }

  // Import the problem generators
  const getRandomProblem = useCallback(() => {
    if (!section.problemType) return null
    
    // Dynamically import and get problem
    import('@/utils/factoring-problems').then(module => {
      const problem = module.getRandomFactoringProblem(section.problemType!)
      setCurrentProblem(problem)
    })
  }, [section.problemType])

  useEffect(() => {
    if (!currentProblem) {
      getRandomProblem()
    }
  }, [currentProblem, getRandomProblem])

  // Reset state when section changes (different problemType means new section)
  useEffect(() => {
    setCorrectStreak(0)
    setUserAnswer('')
    setAttemptCount(0)
    setFeedback('')
    setFeedbackType('')
    setShowHint(false)
    setShowAnswer(false)
    setCurrentProblem(null)
    getRandomProblem()
  }, [section.id, section.problemType, getRandomProblem])

  const handleSubmit = async () => {
    if (!userAnswer.trim() || !currentProblem) return

    setAttemptCount(prev => prev + 1)
    
    // Check answer
    const { checkFactoringAnswer } = await import('@/utils/factoring-problems')
    const isCorrect = checkFactoringAnswer(userAnswer, currentProblem.answer)

    if (isCorrect) {
      setFeedbackType('correct')
      setFeedback('✅ Correct!')
      const newStreak = correctStreak + 1
      setCorrectStreak(newStreak)
      
      if (newStreak >= requiredStreak) {
        onComplete()
      } else {
        // Move to next problem after brief delay
        setTimeout(() => {
          setUserAnswer('')
          setFeedback('')
          setFeedbackType('')
          setShowHint(false)
          setShowAnswer(false)
          setAttemptCount(0)
          getRandomProblem()
        }, 1500)
      }
    } else {
      setFeedbackType('incorrect')
      setFeedback('❌ Not quite. Try again!')
      
      // Reset streak on incorrect answer
      if (correctStreak > 0) {
        setCorrectStreak(0)
      }
    }
  }

  const handleShowHint = () => {
    setShowHint(true)
    setFeedbackType('hint')
    setFeedback(currentProblem?.hint || 'Try factoring step by step')
  }

  const handleShowAnswer = () => {
    setShowAnswer(true)
    setUserAnswer(currentProblem?.answer || '')
    setFeedbackType('hint')
    setFeedback('Study this answer, then click Next Problem to continue')
    setCorrectStreak(0) // Reset streak when showing answer
  }

  const handleNextProblem = () => {
    setUserAnswer('')
    setFeedback('')
    setFeedbackType('')
    setShowHint(false)
    setShowAnswer(false)
    setAttemptCount(0)
    getRandomProblem()
  }

  if (!currentProblem) {
    return <div className="text-center py-4">Loading problem...</div>
  }

  if (isComplete || correctStreak >= requiredStreak) {
    return (
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 border-2 border-green-500">
        <div className="text-center">
          <div className="text-4xl sm:text-6xl mb-4">🎉</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400 mb-4">
            Excellent! {requiredStreak} Correct in a Row!
          </h3>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            You&apos;ve mastered this factoring technique!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <FadeInText content={section.content} onComplete={() => {}} />
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 sm:p-8 border-2 border-accent-muted dark:border-accent-hover">
        {/* Progress */}
        <div className="mb-6 text-center">
          <div className="inline-block bg-accent-light dark:bg-accent-light/40 rounded-full px-6 py-3">
            <span className="text-2xl font-bold text-accent-hover dark:text-accent-muted">
              Correct Streak: {correctStreak}/{requiredStreak}
            </span>
          </div>
        </div>

        {/* Problem */}
        <div className="text-center mb-8">
          <p className="text-xl mb-4 text-gray-700 dark:text-gray-300">
            {section.problemType === 'gcf-identify' ? 'Identify the GCF (Greatest Common Factor):' : 'Factor completely:'}
          </p>
          <div 
            className="text-4xl font-bold text-accent-hover dark:text-accent-muted mb-6"
            dangerouslySetInnerHTML={{
              __html: renderKatexSync(currentProblem.problem, {
                throwOnError: false,
                displayMode: true
              })
            }}
          />

          {/* Answer Input */}
          <div className="flex flex-col items-center gap-4 mb-6">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full max-w-md h-16 text-center text-xl font-mono border-2 border-accent rounded-lg bg-white text-gray-900 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-accent focus:outline-none px-4"
              placeholder={section.problemType === 'gcf-identify' ? 'Enter GCF (e.g., 3x^2)' : 'Enter factored form'}
              disabled={feedbackType === 'correct'}
            />
            
            {/* Live Preview with KaTeX */}
            {userAnswer.trim() && (
              <div className="w-full max-w-md">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Your answer:</p>
                <div 
                  className="text-2xl p-3 bg-accent-subtle dark:bg-accent-light/20 rounded-lg border border-accent-muted dark:border-accent-hover"
                  dangerouslySetInnerHTML={{
                    __html: renderKatexSync(convertToLatex(userAnswer), {
                      throwOnError: false,
                      displayMode: false
                    })
                  }}
                />
              </div>
            )}
            
            <p className="text-sm text-gray-500">
              {section.problemType === 'gcf-identify' 
                ? 'Example format: 3x or 5x^2y' 
                : 'Example format: (x + 2)(x + 3) or 2x(x + 1)'}
            </p>
          </div>

          {/* Submit Button */}
          {!showAnswer && (
            <button
              onClick={handleSubmit}
              disabled={!userAnswer.trim() || feedbackType === 'correct'}
              className="px-8 py-3 bg-accent hover:bg-accent-hover disabled:bg-gray-400 text-white font-bold rounded-lg transition-colors text-lg"
            >
              Check Answer
            </button>
          )}

          {showAnswer && (
            <button
              onClick={handleNextProblem}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors text-lg"
            >
              Next Problem
            </button>
          )}
        </div>

        {/* Feedback */}
        {feedback && (
          <div className={`text-center text-xl font-bold p-4 rounded-lg mb-4 ${
            feedbackType === 'correct' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
            feedbackType === 'incorrect' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
            'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
          }`}>
            {feedback}
          </div>
        )}

        {/* Hint and Show Answer buttons */}
        {!showAnswer && feedbackType !== 'correct' && (
          <div className="flex justify-center gap-4 mt-6">
            {!showHint && attemptCount >= 1 && (
              <button
                onClick={handleShowHint}
                className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors"
              >
                💡 Show Hint
              </button>
            )}
            
            {attemptCount >= 2 && (
              <button
                onClick={handleShowAnswer}
                className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
              >
                👁️ Show Answer
              </button>
            )}
          </div>
        )}

        {/* Display hint if shown */}
        {showHint && currentProblem.hint && !showAnswer && (
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-2 border-yellow-400">
            <p className="text-lg text-gray-800 dark:text-gray-200">
              <strong>Hint:</strong> {currentProblem.hint}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// Input Box Exercise Component
//
// Typed answers in Formats A to D, normalized by normalizeInputExercise
// (src/lib/lesson-section-schema.ts). Hints: one per box on a multi-box
// exercise with exactly that many hints (shown beside the boxes still
// wrong); otherwise progressive (hint 1 after the first miss, hint 2 after the
// second, ...). Format D's per-question `hint` shows under its own row. The
// answers are revealed after four misses (or one more than the progressive
// hints). Reports the number right on the FIRST submission.
type InputRunState = { answers: string[]; misses: number; firstTry: number | null; submitted: boolean; revealed: boolean }

function InputBoxExercise({ 
  section, 
  onComplete, 
  isComplete 
}: { 
  section: Section
  onComplete: (score?: number, total?: number) => void
  isComplete: boolean
}) {
  const check = useContext(LessonCheckContext)
  const exercise: LessonExercise = section.exercise ?? {}
  const norm = useMemo(() => normalizeInputExercise(section.exercise ?? {}), [section.exercise])
  const boxes = norm?.boxes && norm.boxes.length > 0 ? norm.boxes : [{ label: '', answer: '', accepted: [] as string[] }]
  const numBoxes = boxes.length
  const hasInputsFormat = !!norm && !norm.grid
  const hints = norm?.hints ?? []
  const hintMode = norm?.hintMode ?? 'progressive'
  const revealAfter = norm ? inputRevealAfter(norm) : 4
  const correctAnswersList = boxes.map((b) => b.answer)

  // Format D boxes carry their own question; the grid's questions are all in the content.
  const exactInteger = boxes.map((b) => integerMustBeExact(check?.topicSlug ?? '', b.label || section.content || ''))
  const isBoxCorrect = (index: number, answer: string): boolean =>
    (boxes[index]?.accepted ?? []).some((a) => isAnswerMatch(answer, a, { exactInteger: exactInteger[index] }))
  const areAllCorrect = (studentAnswers: string[]): boolean =>
    studentAnswers.length === numBoxes && studentAnswers.every((a, i) => isBoxCorrect(i, a))

  const memoryKey = check ? `input:${check.memoryKey}` : null
  const [run, setRunState] = useState<InputRunState>(() => {
    const saved = memoryKey ? (check!.memory.get(memoryKey) as InputRunState | undefined) : undefined
    return saved && saved.answers.length === numBoxes
      ? saved
      : { answers: Array(numBoxes).fill(''), misses: 0, firstTry: null, submitted: false, revealed: false }
  })
  const setRun = (next: InputRunState) => {
    if (memoryKey) check!.memory.set(memoryKey, next)
    setRunState(next)
  }
  const { answers, misses, submitted: hasSubmitted, revealed: showAnswer } = run
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // A blank is not a try: four blank tries used to reveal the answers and pass the check.
  const allFilled = answers.every((a) => a.trim() !== '')
  const handleSubmit = () => {
    if (!allFilled) return
    const allRight = areAllCorrect(answers)
    const rightNow = answers.filter((a, i) => isBoxCorrect(i, a)).length
    const firstTry = run.firstTry ?? rightNow
    if (allRight) {
      setRun({ ...run, submitted: true, firstTry })
      if (!isComplete) setTimeout(() => onComplete(firstTry, numBoxes), 1000)
      return
    }
    const newMisses = misses + 1
    const reveal = newMisses >= revealAfter
    setRun({ ...run, submitted: true, firstTry, misses: newMisses, revealed: reveal })
    if (reveal) setTimeout(() => onComplete(firstTry, numBoxes), 500)
  }

  const handleInputChange = (index: number, value: string) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setRun({ ...run, answers: newAnswers })
    
    // Auto-advance to next input only if all correct answers are single-digit
    const hasMultiDigitAnswers = correctAnswersList.some((ans: string) => ans.length > 1)
    if (value && index < numBoxes - 1 && !hasMultiDigitAnswers) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const isCorrect = areAllCorrect(answers)

  // Add Q-labels to numbered questions so they match the answer boxes (Q1, Q2, etc.)
  const labeledContent = (section.content || '').replace(/^(\d+)\)/gm, (_, num) => `**Q${num}.**`)

  const wrongIndices = Array.from({ length: numBoxes })
    .map((_, i) => (isBoxCorrect(i, answers[i]) ? null : i))
    .filter((i): i is number => i !== null)
  const showHints = misses > 0 && !isCorrect && !showAnswer

  return (
    <div className="space-y-6">
      <FadeInText content={labeledContent} />
      
      {/* Inputs format: labeled input fields with descriptions */}
      {hasInputsFormat ? (
        <div className="space-y-4">
          {boxes.map((box, index: number) => {
            const isEConfig = looksLikeElectronConfig(box.answer)
            const boxWrong = hasSubmitted && !isBoxCorrect(index, answers[index])
            return (
            <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <label className="flex-1 text-base font-medium text-gray-700 dark:text-gray-300">
                  <InlineLatex text={box.label} />
                </label>
                <input
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  value={answers[index]}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  className={`${isEConfig ? 'w-full sm:w-64' : 'w-full sm:w-32'} px-3 py-2 text-lg text-center border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent-light bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
                  disabled={isComplete || showAnswer}
                  placeholder={isEConfig ? 'e.g. [Ne]3s23p5' : (box as { placeholder?: string }).placeholder || '?'}
                  aria-label={box.label ? undefined : `Answer ${index + 1}`}
                />
                {/* Per-input feedback */}
                {hasSubmitted && (
                  <span className="text-xl">
                    {isBoxCorrect(index, answers[index]) ? '✅' : '❌'}
                  </span>
                )}
              </div>
              {/* Live formatted preview for electron config inputs */}
              {isEConfig && answers[index].trim().length > 0 && (
                <div className="mt-2 ml-2 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <span>Preview:</span>
                  <FormatElectronConfig text={normalizeSuperscripts(answers[index])} />
                </div>
              )}
              {/* Format D: this question's own hint, after a miss on it */}
              {showHints && boxWrong && (box as { hint?: string }).hint && (
                <p className="mt-2 rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-900 dark:bg-blue-900/30 dark:text-blue-200">
                  💡 <InlineLatex text={(box as { hint?: string }).hint!} />
                </p>
              )}
            </div>
            )
          })}
        </div>
      ) : (
        /* Original boxes format: simple grid of input squares */
        <div className="flex gap-4 justify-center flex-wrap">
          {Array.from({ length: numBoxes }).map((_, index) => {
            const boxCorrect = hasSubmitted ? isBoxCorrect(index, answers[index]) : null
            const needsWideBox = correctAnswersList.some((ans: string) => ans.length > 2)
            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <span className="text-base font-bold text-accent dark:text-accent-muted">Q{index + 1}</span>
                <input
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  value={answers[index]}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  aria-label={`Answer ${index + 1}`}
                  className={`${needsWideBox ? 'w-36 h-14 text-lg' : 'w-20 h-20 text-3xl'} text-center border-2 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent-light bg-white text-gray-900 dark:bg-gray-700 dark:text-white ${
                    boxCorrect === true
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/30'
                      : boxCorrect === false
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/30'
                        : 'border-gray-300 dark:border-gray-600'
                  }`}
                  disabled={isComplete || showAnswer}
                  placeholder="?"
                />
                {boxCorrect === true && <span className="text-lg">✅</span>}
                {boxCorrect === false && <span className="text-lg">❌</span>}
              </div>
            )
          })}
        </div>
      )}

      {!isComplete && !showAnswer && (
        <button
          onClick={handleSubmit}
          disabled={!allFilled}
          className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg text-lg transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        >
          {allFilled ? 'Check Answer' : numBoxes > 1 ? 'Fill in every box to check' : 'Type an answer to check'}
        </button>
      )}

      {showHints && hints.length > 0 && (
        <div className="space-y-3">
          {hintMode === 'per-box'
            ? wrongIndices.map((i) =>
                hints[i] ? (
                  <div key={i} className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <p className="text-lg font-semibold text-blue-900 dark:text-blue-200">
                      💡 Hint for ({i + 1}): <InlineLatex text={hints[i]} />
                    </p>
                  </div>
                ) : null,
              )
            : progressiveHints(hints, misses).map((hint, i) => (
                <div key={i} className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-lg font-semibold text-blue-900 dark:text-blue-200">
                    💡 {hints.length > 1 ? `Hint ${i + 1}: ` : 'Hint: '}<InlineLatex text={hint} />
                  </p>
                </div>
              ))}
        </div>
      )}

      {showHints && check?.onReread && (
        <div className="text-center">
          <button
            type="button"
            onClick={check.onReread}
            className="text-sm font-semibold text-accent-hover underline-offset-2 hover:underline dark:text-accent-muted"
          >
            Reread this section
          </button>
        </div>
      )}

      {showAnswer && (
        <div className="bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 p-6 rounded-r-lg">
          {/* Inputs format: show each answer with its explanation */}
          {hasInputsFormat ? (
            <div className="space-y-3">
              <p className="text-lg font-semibold text-green-900 dark:text-green-200 mb-2">✓ Answers:</p>
              {boxes.map((box, index: number) => (
                <div key={index} className="pl-4 border-l-2 border-green-400">
                  <p className="font-medium text-green-900 dark:text-green-200">
                    <InlineLatex text={box.label} />:{' '}
                    {looksLikeElectronConfig(box.answer) ? (
                      <strong><FormatElectronConfig text={box.answer} /></strong>
                    ) : (
                      <strong>{box.answer}</strong>
                    )}
                  </p>
                  {box.explanation && (
                    <p className="text-sm text-green-800 dark:text-green-300 mt-1">
                      <InlineLatex text={box.explanation} />
                    </p>
                  )}
                </div>
              ))}
              {norm?.format !== 'C' && exercise.explanation && (
                <p className="text-base text-green-800 dark:text-green-300 mt-2">
                  <InlineLatex text={exercise.explanation} />
                </p>
              )}
            </div>
          ) : (
            /* Original format: show combined answer and explanation */
            <>
              <p className="text-lg font-semibold text-green-900 dark:text-green-200 mb-3">
                ✓ Answer: {correctAnswersList.join(', ')}
              </p>
              <p className="text-lg text-green-800 dark:text-green-300">
                <InlineLatex text={exercise.explanation || ''} />
              </p>
            </>
          )}
        </div>
      )}

      {isCorrect && hasSubmitted && (
        <div className="text-center text-2xl font-bold text-green-600 dark:text-green-400 animate-bounce">
          ✓ Perfect! 🎉
        </div>
      )}
    </div>
  )
}

// Dropdown Exercise Component
//
// Every authored dropdown shape (objects, 'Prompt → [a|b|c]' strings, or a
// `questions` list; answers top-level or per dropdown) is normalized by
// normalizeDropdownExercise (src/lib/lesson-section-schema.ts). Reports the
// number right on the FIRST check.
function DropdownExercise({ 
  section, 
  onComplete, 
  isComplete 
}: { 
  section: Section
  onComplete: (score?: number, total?: number) => void
  isComplete: boolean
}) {
  const check = useContext(LessonCheckContext)
  const exercise: LessonExercise = section.exercise ?? {}
  const norm = useMemo(() => normalizeDropdownExercise(section.exercise ?? {}), [section.exercise])
  const dropdowns: ExerciseDropdown[] = useMemo(
    () => (norm?.dropdowns ?? []).map((dd) => ({ label: dd.label, options: dd.options, correctIndex: -1, explanation: dd.explanation })),
    [norm],
  )
  const correctAnswersList: string[] = (norm?.dropdowns ?? []).map((dd) => dd.answer)
  // Hints 1 to 3 show after misses 1 to 3; a fourth authored hint gets its own miss.
  const dropdownRevealAfter = Math.max(4, (norm?.hints.length ?? 0) + 1)

  const [answers, setAnswers] = useState<string[]>(Array(dropdowns.length).fill(''))
  const [randomizedOptions] = useState(() => 
    dropdowns.map((dropdown: ExerciseDropdown) => 
      shuffleArray(dropdown.options)
    )
  )
  const [attempts, setAttempts] = useState(0)
  const [validated, setValidated] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [firstTry, setFirstTry] = useState<number | null>(null)

  // Compare a selected option against the keyed answer (format-insensitive:
  // see dropdownMatch in src/lib/lesson-section-schema.ts).
  const ddMatch = (index: number) => dropdownMatch(answers[index], correctAnswersList[index], dropdowns[index]?.options ?? [])

  const handleSubmit = () => {
    setValidated(true)
    const isCorrect = correctAnswersList.every((_: string, index: number) => ddMatch(index))
    const rightNow = correctAnswersList.filter((_: string, index: number) => ddMatch(index)).length
    const first = firstTry ?? rightNow
    if (firstTry === null) setFirstTry(rightNow)
    
    if (isCorrect && !isComplete) {
      setTimeout(() => {
        onComplete(first, dropdowns.length)
      }, 1000)
    } else if (!isCorrect) {
      const newAttempts = attempts + 1
      setAttempts(newAttempts)
      setShowHint(true)
      
      if (newAttempts >= dropdownRevealAfter) {
        setShowAnswer(true)
        setTimeout(() => {
          onComplete(first, dropdowns.length)
        }, 500)
      }
    }
  }

  const isFullyCorrect = validated && correctAnswersList.every((_: string, index: number) => ddMatch(index))

  const filledCount = answers.filter(a => a !== '').length
  const allFilled = filledCount === dropdowns.length

  return (
    <div className="space-y-6">
      <FadeInText content={section.content} />

      <div className="space-y-3">
        {dropdowns.map((dropdown: ExerciseDropdown, index: number) => {
          const isCorrect = ddMatch(index)
          const showFeedback = validated && answers[index] !== ''
          const isAnswered = answers[index] !== ''

          const dropdownLabel = dropdown.label || dropdown.text
          // Many lessons author labels as fill-in-the-blank prompts ending with
          // ": ___" or just "___". Detect that, strip it from the visible text,
          // and render a stylized blank glyph instead so the prompt still reads
          // like a fill-in but doesn't show a tacky colon + raw underscores.
          const hadBlank = !!dropdownLabel && /_{2,}\s*$/.test(dropdownLabel.trim())
          const cleanedLabel = dropdownLabel
            ? dropdownLabel
                .replace(/[\s:]*_{2,}\s*$/g, '')
                .replace(/[\s:]+$/g, '')
                .trim()
            : ''

          // Build state-driven classes for the row card
          const rowStateClass = showFeedback
            ? isCorrect
              ? 'border-green-300 bg-green-50/60 dark:border-green-700/60 dark:bg-green-900/15'
              : 'border-red-300 bg-red-50/60 dark:border-red-700/60 dark:bg-red-900/15'
            : isAnswered
              ? 'border-accent-muted bg-accent-subtle/40 dark:border-accent-hover/50 dark:bg-accent-light/10'
              : 'border-gray-200 bg-white hover:border-accent-light hover:bg-accent-subtle/30 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-accent-hover/50 dark:hover:bg-accent-light/10'

          const badgeStateClass = showFeedback
            ? isCorrect
              ? 'bg-green-500 text-white ring-green-200 dark:ring-green-900/40'
              : 'bg-red-500 text-white ring-red-200 dark:ring-red-900/40'
            : isAnswered
              ? 'bg-accent text-white ring-accent-light dark:ring-accent-light/40'
              : 'bg-gray-100 text-gray-600 ring-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:ring-gray-700'

          const selectStateClass = showFeedback
            ? isCorrect
              ? 'border-green-400 bg-white text-green-900 focus:ring-green-200 dark:bg-gray-900 dark:text-green-200 dark:border-green-600'
              : 'border-red-400 bg-white text-red-900 focus:ring-red-200 dark:bg-gray-900 dark:text-red-200 dark:border-red-600'
            : 'border-gray-300 bg-white text-gray-900 focus:ring-accent-light focus:border-accent dark:bg-gray-900 dark:text-gray-100 dark:border-gray-600 dark:focus:border-accent-muted'

          return (
            <div
              key={index}
              className={`group rounded-xl border-2 px-5 py-4 transition-all duration-200 ${rowStateClass}`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {/* Numbered badge */}
                <div
                  className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-sm font-bold ring-4 transition-colors ${badgeStateClass}`}
                  aria-hidden="true"
                >
                  {showFeedback ? (isCorrect ? '✓' : '✗') : index + 1}
                </div>

                {/* Prompt label */}
                {cleanedLabel && (
                  <div className="flex-1 text-lg font-semibold text-gray-900 dark:text-gray-100 sm:text-xl">
                    <InlineLatex text={cleanedLabel} />
                    {hadBlank && (
                      <span
                        aria-hidden="true"
                        className="mx-2 inline-block h-[3px] w-14 rounded-full bg-gradient-to-r from-accent-muted to-accent-muted dark:from-accent dark:to-accent sm:w-16"
                        style={{ verticalAlign: '-0.15em' }}
                      />
                    )}
                  </div>
                )}

                {/* Custom-styled select */}
                <div className="relative flex-none">
                  <select
                    value={answers[index]}
                    onChange={(e) => {
                      const newAnswers = [...answers]
                      newAnswers[index] = e.target.value
                      setAnswers(newAnswers)
                      setValidated(false)
                    }}
                    className={`w-full appearance-none rounded-lg border-2 py-2.5 pl-4 pr-10 text-base font-medium shadow-sm transition-all focus:outline-none focus:ring-2 sm:min-w-[14rem] sm:text-lg ${selectStateClass} ${(isComplete || showAnswer) ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
                    disabled={isComplete || showAnswer}
                    aria-label={cleanedLabel ? `Choose for: ${cleanedLabel}` : `Choice ${index + 1}`}
                  >
                    <option value="" disabled>Choose an answer…</option>
                    {randomizedOptions[index].map((option: string) => (
                      // Native <option> can't render KaTeX, so display a readable
                      // plain-text/unicode form. The raw `option` stays as the
                      // value, so answer matching is unaffected.
                      <option key={option} value={option}>{latexToPlain(option)}</option>
                    ))}
                  </select>
                  {/* Chevron */}
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 dark:text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {!isComplete && !showAnswer && (
        <div className="space-y-3">
          {/* Progress indicator */}
          <div className="flex items-center justify-between text-sm font-medium text-gray-600 dark:text-gray-400">
            <span>{filledCount} of {dropdowns.length} answered</span>
            <div className="flex gap-1.5">
              {dropdowns.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-6 rounded-full transition-colors ${answers[i] ? 'bg-accent' : 'bg-gray-200 dark:bg-gray-700'}`}
                />
              ))}
            </div>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!allFilled}
            className={`w-full rounded-lg py-3 text-lg font-bold text-white shadow-md transition-all ${allFilled ? 'bg-gradient-to-r from-accent to-accent-hover hover:from-accent-hover hover:to-accent-dark hover:shadow-lg active:scale-[0.99]' : 'cursor-not-allowed bg-gray-300 dark:bg-gray-700'}`}
          >
            {allFilled ? 'Check Answers' : `Pick all ${dropdowns.length} to continue`}
          </button>
        </div>
      )}

      {showHint && !isFullyCorrect && !showAnswer && check?.onReread && (
        <div className="text-center">
          <button
            type="button"
            onClick={check.onReread}
            className="text-sm font-semibold text-accent-hover underline-offset-2 hover:underline dark:text-accent-muted"
          >
            Reread this section
          </button>
        </div>
      )}

      {showHint && attempts === 1 && !isFullyCorrect && (
        <div className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-6 rounded-r-lg">
          <p className="text-lg font-semibold text-blue-900 dark:text-blue-200">
            💡 Hint: <InlineLatex text={norm?.hints[0] || 'Try matching each statement to its core rule before choosing.'} />
          </p>
        </div>
      )}

      {showHint && attempts === 2 && !isFullyCorrect && (
        <div className="bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-yellow-500 p-6 rounded-r-lg">
          <p className="text-lg font-semibold text-yellow-900 dark:text-yellow-200">
            💡 Hint: <InlineLatex text={norm?.hints[1] || 'Eliminate obviously wrong options first, then compare the remaining two carefully.'} />
          </p>
        </div>
      )}

      {showHint && attempts === 3 && !isFullyCorrect && !showAnswer && (
        <div className="bg-orange-100 dark:bg-orange-900/30 border-l-4 border-orange-500 p-6 rounded-r-lg">
          <p className="text-lg font-semibold text-orange-900 dark:text-orange-200">
            💡 Hint: <InlineLatex text={norm?.hints[2] || 'Final hint: look for keywords in each prompt (direction, sign, relation) and match exactly.'} />
          </p>
        </div>
      )}

      {showHint && attempts === 4 && !isFullyCorrect && !showAnswer && norm?.hints[3] && (
        <div className="bg-orange-100 dark:bg-orange-900/30 border-l-4 border-orange-500 p-6 rounded-r-lg">
          <p className="text-lg font-semibold text-orange-900 dark:text-orange-200">
            💡 Hint: <InlineLatex text={norm.hints[3]} />
          </p>
        </div>
      )}

      {showAnswer && (
        <div className="bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 p-6 rounded-r-lg">
          <p className="text-lg font-semibold text-green-900 dark:text-green-200 mb-3">
            ✓ Correct answers:
          </p>
          <ul className="space-y-2 text-lg text-green-800 dark:text-green-300">
            {dropdowns.map((dropdown: ExerciseDropdown, index: number) => {
              const rawLabel = dropdown.label || ''
              const cleanLabel = rawLabel
                .replace(/[\s:]*_{2,}\s*$/g, '')
                .replace(/[\s:]+$/g, '')
                .trim()
              return (
                <li key={index}>
                  {cleanLabel && <><InlineLatex text={cleanLabel} />: </>}<strong><InlineLatex text={correctAnswersList[index]} /></strong>
                  {dropdown.explanation && (
                    <p className="text-sm text-green-700 dark:text-green-400 mt-1 ml-4">
                      <InlineLatex text={dropdown.explanation} />
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          {exercise.explanation && (
            <p className="text-lg text-green-800 dark:text-green-300 mt-4">
              <InlineLatex text={exercise.explanation} />
            </p>
          )}
        </div>
      )}

      {isFullyCorrect && (
        <div className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 text-2xl font-bold text-green-700 shadow-sm dark:from-green-900/30 dark:to-emerald-900/30 dark:text-green-300">
          <span className="animate-bounce">🎉</span>
          <span>Excellent work, all correct!</span>
        </div>
      )}
    </div>
  )
}

// Square Root Input Component - Khan Academy style
function SquareRootInput({ 
  value, 
  onChange, 
  disabled, 
  className,
  inputRef,
  hint
}: { 
  value: string
  onChange: (value: string) => void
  disabled: boolean
  className?: string
  inputRef?: (el: HTMLInputElement | null) => void
  hint?: string
}) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  // Convert internal format (√n) to display format (sqrt(n))
  const displayValue = value.replace(/√(\d+)/g, 'sqrt($1)')
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value
    // Convert sqrt(n) to √n format
    input = input.replace(/sqrt\((\d+)\)/g, '√$1')
    // Also handle just typing sqrt without parentheses
    input = input.replace(/sqrt(\d+)/g, '√$1')
    onChange(input)
  }

  // Generate LaTeX for rendering
  const getLatex = () => {
    if (!value) return ''
    // Convert √n to \sqrt{n}
    return value.replace(/√(\d+)/g, '\\sqrt{$1}')
  }

  return (
    <div className="flex flex-col items-center gap-2">
      {/* KaTeX rendered preview */}
      <div className={`min-w-[5rem] min-h-[5rem] flex items-center justify-center border-2 rounded-lg p-2 ${className}`}>
        {value ? (
          <span 
            className="katex-display text-2xl"
            dangerouslySetInnerHTML={{ 
              __html: renderMathOr(getLatex(), value)
            }}
          />
        ) : (
          <span className="text-3xl text-gray-400">?</span>
        )}
      </div>
      
      {/* Text input - Khan Academy style */}
      <input
        ref={inputRef}
        type="text"
        value={displayValue}
        onChange={handleChange}
        disabled={disabled}
        className="w-24 h-10 text-base text-center border-2 rounded focus:ring-2 focus:ring-blue-500 px-2"
        placeholder={hint || 'e.g. sqrt(2)'}
      />
    </div>
  )
}

// Fraction Input Component - Khan Academy style
function FractionInput({
  value,
  onChange,
  disabled,
  className,
  inputRef
}: {
  value: string
  onChange: (value: string) => void
  disabled: boolean
  className?: string
  inputRef?: (el: HTMLInputElement | null) => void
}) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  // Convert display format: √2/2 -> sqrt(2)/2
  const displayValue = value.replace(/√(\d+)/g, 'sqrt($1)')
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value
    // Convert sqrt(n) to √n format
    input = input.replace(/sqrt\((\d+)\)/g, '√$1')
    // Also handle just typing sqrt without parentheses
    input = input.replace(/sqrt(\d+)/g, '√$1')
    onChange(input)
  }

  // Generate LaTeX for rendering
  const getLatex = () => {
    if (!value) return ''
    
    // Handle fractions
    if (value.includes('/')) {
      const [num, den] = value.split('/')
      // Convert √n to \sqrt{n} in numerator
      const numLatex = num.replace(/√(\d+)/g, '\\sqrt{$1}')
      return `\\frac{${numLatex}}{${den}}`
    }
    
    // Handle just square roots
    return value.replace(/√(\d+)/g, '\\sqrt{$1}')
  }

  return (
    <div className="flex flex-col items-center gap-2">
      {/* KaTeX rendered preview */}
      <div className={`min-w-[6rem] min-h-[5rem] flex items-center justify-center border-2 rounded-lg p-2 ${className}`}>
        {value ? (
          <span 
            className="katex-display text-2xl"
            dangerouslySetInnerHTML={{ 
              __html: renderMathOr(getLatex(), value)
            }}
          />
        ) : (
          <span className="text-3xl text-gray-400">?</span>
        )}
      </div>
      
      {/* Text input - Khan Academy style */}
      <input
        ref={inputRef}
        type="text"
        value={displayValue}
        onChange={handleChange}
        disabled={disabled}
        className="w-32 h-10 text-base text-center border-2 rounded focus:ring-2 focus:ring-blue-500 px-2"
        placeholder="e.g. sqrt(2)/2"
      />
      <div className="text-xs text-gray-500">Type: 1/2 or sqrt(2)/2</div>
    </div>
  )
}

// Independent Practice Mode Component
function IndependentPracticeMode({ onBack, onComplete }: { onBack: () => void, onComplete?: () => void }) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const [currentStep, setCurrentStep] = useState(0)
  const [step0Answers, setStep0Answers] = useState(['', '', '', '', ''])
  const [step1Answers, setStep1Answers] = useState(['', '', '', '', ''])
  const [step2Answers, setStep2Answers] = useState(['', '', '', '', ''])
  const [step3Answers, setStep3Answers] = useState(['', '', '', '', ''])
  const [step4Answers, setStep4Answers] = useState(['', '', '', '', ''])
  const [step0Complete, setStep0Complete] = useState(false)
  const [step1Complete, setStep1Complete] = useState(false)
  const [step2Complete, setStep2Complete] = useState(false)
  const [step3Complete, setStep3Complete] = useState(false)
  const [step4Complete, setStep4Complete] = useState(false)

  const step0Refs = useRef<(HTMLInputElement | null)[]>([])
  const step1Refs = useRef<(HTMLInputElement | null)[]>([])
  const step2Refs = useRef<(HTMLInputElement | null)[]>([])
  const step3Refs = useRef<(HTMLInputElement | null)[]>([])
  const step4Refs = useRef<(HTMLInputElement | null)[]>([])

  const step0Correct = ['0', '1', '2', '3', '4']
  const step1Correct = ['√0', '√1', '√2', '√3', '√4']
  const step2Correct = ['0', '1', '√2', '√3', '2']
  const step3Correct = ['2', '2', '2', '2', '2']
  const step4Correct = ['0', '1/2', '√2/2', '√3/2', '1']

  const handleStep0Change = (index: number, value: string) => {
    const newAnswers = [...step0Answers]
    newAnswers[index] = value
    setStep0Answers(newAnswers)
    if (value && index < 4) {
      step0Refs.current[index + 1]?.focus()
    }
  }

  const handleStep1Change = (index: number, value: string) => {
    const newAnswers = [...step1Answers]
    newAnswers[index] = value
    setStep1Answers(newAnswers)
  }

  const handleStep2Change = (index: number, value: string) => {
    const newAnswers = [...step2Answers]
    newAnswers[index] = value
    setStep2Answers(newAnswers)
  }

  const handleStep3Change = (index: number, value: string) => {
    const newAnswers = [...step3Answers]
    newAnswers[index] = value
    setStep3Answers(newAnswers)
    if (value && index < 4) {
      step3Refs.current[index + 1]?.focus()
    }
  }

  const handleStep4Change = (index: number, value: string) => {
    const newAnswers = [...step4Answers]
    newAnswers[index] = value
    setStep4Answers(newAnswers)
  }

  const validateStep0 = () => {
    const isCorrect = step0Answers.every((ans, i) => ans.trim() === step0Correct[i])
    if (isCorrect) {
      setStep0Complete(true)
      setCurrentStep(1)
      setTimeout(() => step1Refs.current[0]?.focus(), 100)
    }
    return isCorrect
  }

  const validateStep1 = () => {
    const isCorrect = step1Answers.every((ans, i) => ans.trim() === step1Correct[i])
    if (isCorrect) {
      setStep1Complete(true)
      setCurrentStep(2)
      setTimeout(() => step2Refs.current[0]?.focus(), 100)
    }
    return isCorrect
  }

  const validateStep2 = () => {
    const isCorrect = step2Answers.every((ans, i) => ans.trim() === step2Correct[i])
    if (isCorrect) {
      setStep2Complete(true)
      setCurrentStep(3)
      setTimeout(() => step3Refs.current[0]?.focus(), 100)
    }
    return isCorrect
  }

  const validateStep3 = () => {
    const isCorrect = step3Answers.every((ans, i) => ans.trim() === step3Correct[i])
    if (isCorrect) {
      setStep3Complete(true)
      setCurrentStep(4)
      setTimeout(() => step4Refs.current[0]?.focus(), 100)
    }
    return isCorrect
  }

  const validateStep4 = () => {
    const isCorrect = step4Answers.every((ans, i) => ans.trim() === step4Correct[i])
    if (isCorrect) {
      setStep4Complete(true)
    }
    return isCorrect
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={onBack}
          className="mb-6 px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg text-foreground font-semibold transition-colors"
        >
          ← Back to Lesson
        </button>

        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
          🎯 Independent Practice
        </h1>

        <p className="text-xl text-center mb-12 text-foreground">
          Complete all 5 steps to master the counting method!
        </p>

        {/* Step 0: Count */}
        <div className={`mb-8 p-8 rounded-xl border-2 ${step0Complete ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'}`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Step 1: Count</h2>
            {step0Complete && <span className="text-3xl">✅</span>}
          </div>
          <p className="text-lg mb-6 text-foreground">Count from 0 to 4:</p>
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {step0Answers.map((answer, i) => (
              <input
                key={i}
                ref={(el) => { step0Refs.current[i] = el }}
                type="text"
                value={answer}
                onChange={(e) => handleStep0Change(i, e.target.value)}
                disabled={step0Complete}
                className={`w-20 h-20 text-3xl text-center border-2 rounded-lg ${
                  step0Complete
                    ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                    : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                } focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                placeholder="?"
              />
            ))}
          </div>
          {!step0Complete && (
            <button
              onClick={validateStep0}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Check Step 1
            </button>
          )}
        </div>

        {/* Step 1: Square Root */}
        <div className={`mb-8 p-8 rounded-xl border-2 ${
          currentStep < 1 ? 'opacity-50 bg-gray-100 dark:bg-gray-900/50 border-gray-300 dark:border-gray-700' :
          step1Complete ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 
          'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Step 2: Square Root (Don&apos;t Simplify Yet!)</h2>
            {step1Complete && <span className="text-3xl">✅</span>}
            {currentStep < 1 && <span className="text-2xl">🔒</span>}
          </div>
          <p className="text-lg mb-6 text-foreground">
            Take the square root of each number. Don&apos;t simplify - just put each number under a square root.
          </p>
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {step1Answers.map((answer, i) => (
              <SquareRootInput
                key={i}
                value={answer}
                onChange={(value) => handleStep1Change(i, value)}
                disabled={currentStep < 1 || step1Complete}
                className={
                  step1Complete
                    ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                    : currentStep >= 1
                    ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                    : 'bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 text-gray-500'
                }
                inputRef={(el) => { step1Refs.current[i] = el }}
                hint="sqrt(n)"
              />
            ))}
          </div>
          {currentStep >= 1 && !step1Complete && (
            <button
              onClick={validateStep1}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Check Step 2
            </button>
          )}
        </div>

        {/* Step 2: Simplify - Only show after Step 1 is complete */}
        {step1Complete && (
          <div className={`mb-8 p-8 rounded-xl border-2 ${
            currentStep < 2 ? 'opacity-50 bg-gray-100 dark:bg-gray-900/50 border-gray-300 dark:border-gray-700' :
            step2Complete ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 
            'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
          }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Step 3: Simplify</h2>
            {step2Complete && <span className="text-3xl">✅</span>}
            {currentStep < 2 && <span className="text-2xl">🔒</span>}
          </div>
          <p className="text-lg mb-6 text-foreground">
            Simplify each square root if possible. Use &quot;Add √&quot; for values that can&apos;t be simplified.
          </p>
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {step2Answers.map((answer, i) => {
              // Convert √n to LaTeX for rendering
              const getLatex = (value: string) => {
                if (!value) return ''
                return value.replace(/√(\d+)/g, '\\sqrt{$1}')
              }
              
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="text-lg text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-2">
                    <span 
                      dangerouslySetInnerHTML={{ 
                        __html: renderMathOr(getLatex(step1Answers[i]), step1Answers[i])
                      }}
                    />
                    <span>=</span>
                  </div>
                  <SquareRootInput
                    value={answer}
                    onChange={(value) => handleStep2Change(i, value)}
                    disabled={currentStep < 2 || step2Complete}
                    className={
                      step2Complete
                        ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                        : currentStep >= 2
                        ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                        : 'bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 text-gray-500'
                    }
                    inputRef={(el) => { step2Refs.current[i] = el }}
                  />
                </div>
              )
            })}
          </div>
          {currentStep >= 2 && !step2Complete && (
            <button
              onClick={validateStep2}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Check Step 3
            </button>
          )}
          </div>
        )}

        {/* Step 3: Divide By - Only show after Step 2 is complete */}
        {step2Complete && (
          <div className={`mb-8 p-8 rounded-xl border-2 ${
            currentStep < 3 ? 'opacity-50 bg-gray-100 dark:bg-gray-900/50 border-gray-300 dark:border-gray-700' :
            step3Complete ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 
            'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
          }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Step 4: Divide By</h2>
            {step3Complete && <span className="text-3xl">✅</span>}
            {currentStep < 3 && <span className="text-2xl">🔒</span>}
          </div>
          <p className="text-lg mb-6 text-foreground">What should you divide each value by?</p>
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {step3Answers.map((answer, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-2xl text-gray-600 dark:text-gray-400 mb-2">
                  {step2Answers[i]}
                </div>
                <div className="w-20 border-t-2 border-gray-800 dark:border-gray-300"></div>
                <input
                  ref={(el) => { step3Refs.current[i] = el }}
                  type="text"
                  value={answer}
                  onChange={(e) => handleStep3Change(i, e.target.value)}
                  disabled={currentStep < 3 || step3Complete}
                  className={`w-20 h-20 text-3xl text-center border-2 rounded-lg ${
                    step3Complete
                      ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                      : currentStep >= 3
                      ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                      : 'bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 text-gray-500'
                  } focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="?"
                />
              </div>
            ))}
          </div>
          {currentStep >= 3 && !step3Complete && (
            <button
              onClick={validateStep3}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Check Step 4
            </button>
          )}
        </div>
        )}

        {/* Step 4: Final Simplify - Only show after Step 3 is complete */}
        {step3Complete && (
          <div className={`mb-8 p-8 rounded-xl border-2 ${
            currentStep < 4 ? 'opacity-50 bg-gray-100 dark:bg-gray-900/50 border-gray-300 dark:border-gray-700' :
            step4Complete ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 
            'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
          }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Step 5: Simplify</h2>
            {step4Complete && <span className="text-3xl">✅</span>}
            {currentStep < 4 && <span className="text-2xl">🔒</span>}
          </div>
          <p className="text-lg mb-6 text-foreground">
            Write each value in simplified form. Some will be whole numbers, others will be fractions.
          </p>
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {step4Answers.map((answer, i) => {
              // For i=0 (0/2=0) and i=4 (2/2=1), use simple input
              // For i=1,2,3, use FractionInput
              const needsFraction = i === 1 || i === 2 || i === 3
              
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="text-lg mb-2 text-gray-600 dark:text-gray-400">
                    {step2Answers[i]}/{step3Answers[i]} =
                  </div>
                  {needsFraction ? (
                    <FractionInput
                      value={answer}
                      onChange={(value) => handleStep4Change(i, value)}
                      disabled={currentStep < 4 || step4Complete}
                      className={
                        step4Complete
                          ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                          : currentStep >= 4
                          ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                          : 'bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 text-gray-500'
                      }
                      inputRef={(el) => { step4Refs.current[i] = el }}
                    />
                  ) : (
                    <input
                      ref={(el) => { step4Refs.current[i] = el }}
                      type="text"
                      value={answer}
                      onChange={(e) => handleStep4Change(i, e.target.value)}
                      disabled={currentStep < 4 || step4Complete}
                      className={`w-20 h-20 text-3xl text-center border-2 rounded-lg ${
                        step4Complete
                          ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                          : currentStep >= 4
                          ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-foreground'
                          : 'bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 text-gray-500'
                      } focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder="?"
                    />
                  )}
                </div>
              )
            })}
          </div>
          {currentStep >= 4 && !step4Complete && (
            <button
              onClick={validateStep4}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-lg transition-colors"
            >
              Check Step 5
            </button>
          )}
          </div>
        )}

        {/* Completion Message */}
        {step4Complete && (
          <div className="text-center p-12 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-xl border-2 border-green-500">
            <div className="text-4xl sm:text-6xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Perfect! You&apos;ve mastered it!
            </h2>
            <p className="text-xl text-foreground mb-6">
              You&apos;ve successfully completed all 5 steps of the counting method!
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={onBack}
                className="px-4 sm:px-8 py-3 sm:py-4 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
              >
                Return to Lesson
              </button>
              {onComplete && (
                <button
                  onClick={onComplete}
                  className="px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Continue to Part 2 →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Part 2 Independent Practice Mode - Fill in the table row by row
function Part2PracticeMode({ onBack, onComplete }: { onBack: () => void, onComplete?: () => void }) {
  // Redraw the math once the lazily loaded KaTeX module arrives.
  useKatexReady()
  const [currentRow, setCurrentRow] = useState<'theta' | 'sine' | 'cosine' | 'complete'>('theta')
  const [thetaAnswers, setThetaAnswers] = useState(['', '', '', '', ''])
  const [sineAnswers, setSineAnswers] = useState(['', '', '', '', ''])
  const [cosineAnswers, setCosineAnswers] = useState(['', '', '', '', ''])
  const [thetaValidation, setThetaValidation] = useState<(boolean | null)[]>([null, null, null, null, null])
  const [sineValidation, setSineValidation] = useState<(boolean | null)[]>([null, null, null, null, null])
  const [cosineValidation, setCosineValidation] = useState<(boolean | null)[]>([null, null, null, null, null])
  const [errorMade, setErrorMade] = useState(false) // Track if any errors were made during this attempt
  
  const thetaRefs = useRef<(HTMLInputElement | null)[]>([])
  const sineRefs = useRef<(HTMLInputElement | null)[]>([])
  const cosineRefs = useRef<(HTMLInputElement | null)[]>([])

  const thetaCorrect = ['0', 'π/6', 'π/4', 'π/3', 'π/2']
  const sineCorrect = ['0', '1/2', '√2/2', '√3/2', '1']
  const cosineCorrect = ['1', '√3/2', '√2/2', '1/2', '0']

  const normalizeAnswer = (answer: string): string => {
    let normalized = answer.trim().toLowerCase()
    // Convert sqrt(n) to √n
    normalized = normalized.replace(/sqrt\((\d+)\)/g, '√$1')
    normalized = normalized.replace(/sqrt(\d+)/g, '√$1')
    // Remove spaces
    normalized = normalized.replace(/\s/g, '')
    // Handle degree symbol, and let students type "pi" for π
    normalized = normalized.replace(/°/g, '').replace(/pi/g, 'π')
    return normalized
  }

  // Convert input to KaTeX LaTeX format
  const toLatex = (value: string): string => {
    if (!value) return ''
    let latex = value
    // Convert √n to \sqrt{n}
    latex = latex.replace(/√(\d+)/g, '\\sqrt{$1}')
    // Convert sqrt(n) to \sqrt{n}
    latex = latex.replace(/sqrt\((\d+)\)/g, '\\sqrt{$1}')
    // Convert fractions like 1/2 to \frac{1}{2}
    latex = latex.replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}')
    // Handle √2/2 format
    latex = latex.replace(/√(\d+)\/(\d+)/g, '\\frac{\\sqrt{$1}}{$2}')
    latex = latex.replace(/\\sqrt\{(\d+)\}\/(\d+)/g, '\\frac{\\sqrt{$1}}{$2}')
    return latex
  }

  const checkRow = (rowType: 'theta' | 'sine' | 'cosine') => {
    let answers: string[]
    let correct: string[]
    let setValidation: (validation: (boolean | null)[]) => void
    
    if (rowType === 'theta') {
      answers = thetaAnswers
      correct = thetaCorrect
      setValidation = setThetaValidation
    } else if (rowType === 'sine') {
      answers = sineAnswers
      correct = sineCorrect
      setValidation = setSineValidation
    } else {
      answers = cosineAnswers
      correct = cosineCorrect
      setValidation = setCosineValidation
    }

    // Check each cell individually
    const validation = answers.map((answer, index) => 
      normalizeAnswer(answer) === normalizeAnswer(correct[index])
    )
    
    setValidation(validation)

    // Track if any errors in this row
    const hasErrors = validation.some(isCorrect => isCorrect === false)
    if (hasErrors) {
      setErrorMade(true) // Mark that an error was made during this attempt
    }

    // Check if all are correct
    const allCorrect = validation.every(isCorrect => isCorrect === true)

    if (allCorrect) {
      // Move to next row after a brief delay to show green feedback
      setTimeout(() => {
        if (rowType === 'theta') {
          setCurrentRow('sine')
          setThetaValidation([null, null, null, null, null])
        } else if (rowType === 'sine') {
          setCurrentRow('cosine')
          setSineValidation([null, null, null, null, null])
        } else {
          setCurrentRow('complete')
          setCosineValidation([null, null, null, null, null])
        }
      }, 1000)
    }
  }

  const handleThetaChange = (index: number, value: string) => {
    const newAnswers = [...thetaAnswers]
    newAnswers[index] = value
    setThetaAnswers(newAnswers)
    
    // Auto-advance only after the first angle, 0; radian answers such as
    // pi/6 have no fixed length, so the student moves on with Tab or a tap.
    if (value === '0' && index === 0) {
      thetaRefs.current[index + 1]?.focus()
    }
  }

  const handleSineChange = (index: number, value: string) => {
    const newAnswers = [...sineAnswers]
    newAnswers[index] = value
    setSineAnswers(newAnswers)
  }

  const handleCosineChange = (index: number, value: string) => {
    const newAnswers = [...cosineAnswers]
    newAnswers[index] = value
    setCosineAnswers(newAnswers)
  }

  // Insert a symbol (√) at the caret of a specific sine/cosine input. Students
  // otherwise had to know to type "sqrt(2)/2"; a tappable √ makes the notation
  // discoverable. The answer checker already accepts √, sqrt2, and sqrt(2).
  const insertSymbol = (rowType: 'sine' | 'cosine', index: number, symbol: string) => {
    const refs = rowType === 'sine' ? sineRefs : cosineRefs
    const answers = rowType === 'sine' ? sineAnswers : cosineAnswers
    const setAnswers = rowType === 'sine' ? setSineAnswers : setCosineAnswers
    const el = refs.current[index]
    const current = answers[index]
    // Insert at the caret if the input is focused, else append.
    const caret = el && el.selectionStart !== null ? el.selectionStart : current.length
    const next = current.slice(0, caret) + symbol + current.slice(caret)
    const newAnswers = [...answers]
    newAnswers[index] = next
    setAnswers(newAnswers)
    // Restore focus and place the caret just after the inserted symbol.
    requestAnimationFrame(() => {
      const node = refs.current[index]
      if (node) {
        node.focus()
        const pos = caret + symbol.length
        node.setSelectionRange(pos, pos)
      }
    })
  }

  const resetPractice = () => {
    setCurrentRow('theta')
    setThetaAnswers(['', '', '', '', ''])
    setSineAnswers(['', '', '', '', ''])
    setCosineAnswers(['', '', '', '', ''])
    setThetaValidation([null, null, null, null, null])
    setSineValidation([null, null, null, null, null])
    setCosineValidation([null, null, null, null, null])
    setErrorMade(false) // Reset error tracking for new attempt
    // Focus first input after a brief delay
    setTimeout(() => {
      thetaRefs.current[0]?.focus()
    }, 100)
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
            Complete the Unit Circle Table
          </h1>
          <p className="text-xl text-foreground">
            Fill in each row of the table for the first quadrant angles (angles in radians: type π/6 or pi/6)
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Tip: tap the <span className="font-semibold text-accent-hover dark:text-accent-muted">√</span> button to enter a square root, e.g. <span className="font-mono">√2/2</span>.
          </p>
        </div>

        {/* The Table */}
        <div className="overflow-x-auto my-8">
          <table className="w-full border-collapse rounded-xl overflow-hidden shadow-xl">
            <thead className="bg-gradient-to-r from-indigo-600 to-accent">
              <tr>
                <th className="px-4 py-4 text-left text-white text-lg font-bold border-r border-white/30">
                  
                </th>
                <th className="px-4 py-4 text-center text-white text-lg font-bold border-r border-white/20">1st</th>
                <th className="px-4 py-4 text-center text-white text-lg font-bold border-r border-white/20">2nd</th>
                <th className="px-4 py-4 text-center text-white text-lg font-bold border-r border-white/20">3rd</th>
                <th className="px-4 py-4 text-center text-white text-lg font-bold border-r border-white/20">4th</th>
                <th className="px-4 py-4 text-center text-white text-lg font-bold">5th</th>
              </tr>
            </thead>
            <tbody>
              {/* Theta Row */}
              <tr className="bg-gradient-to-r from-indigo-50 to-accent-subtle dark:from-indigo-900/20 dark:to-accent-light/20 border-b-2 border-gray-300 dark:border-gray-600">
                <td className="px-4 py-6 font-bold text-lg text-accent-hover dark:text-accent-muted border-r border-gray-300 dark:border-gray-600">
                  θ (theta)
                </td>
                {[0, 1, 2, 3, 4].map((i) => (
                  <td key={i} className="px-4 py-6 text-center border-r border-gray-200 dark:border-gray-700">
                    {currentRow === 'theta' ? (
                      <input
                        ref={(el) => { thetaRefs.current[i] = el }}
                        type="text"
                        value={thetaAnswers[i]}
                        onChange={(e) => handleThetaChange(i, e.target.value)}
                        className={`w-20 h-16 text-center text-xl font-bold border-2 rounded-lg focus:ring-2 focus:ring-accent ${
                          thetaValidation[i] === null 
                            ? 'border-accent focus:border-accent' 
                            : thetaValidation[i] 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                              : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                        }`}
                        placeholder="?"
                      />
                    ) : (
                      <div className="w-20 h-16 mx-auto flex items-center justify-center text-xl font-bold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-lg border-2 border-green-500">
                        {thetaCorrect[i]}
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              {/* Sine Row */}
              <tr className="bg-gradient-to-r from-accent-subtle to-pink-50 dark:from-accent-light/20 dark:to-pink-900/20 border-b-2 border-gray-300 dark:border-gray-600">
                <td className="px-4 py-6 font-bold text-lg text-accent-hover dark:text-accent-muted border-r border-gray-300 dark:border-gray-600">
                  sin(θ)
                </td>
                {[0, 1, 2, 3, 4].map((i) => (
                  <td key={i} className="px-4 py-6 text-center border-r border-gray-200 dark:border-gray-700">
                    {currentRow === 'sine' ? (
                      <div className="flex flex-col items-center gap-2">
                        {/* KaTeX Preview */}
                        <div className={`w-24 h-12 flex items-center justify-center border-2 rounded-lg ${
                          sineValidation[i] === null 
                            ? 'border-accent-muted bg-accent-subtle dark:bg-accent-light/20' 
                            : sineValidation[i] 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        }`}>
                          {sineAnswers[i] ? (
                            <span
                              className={`text-lg ${
                                sineValidation[i] === null 
                                  ? '' 
                                  : sineValidation[i] 
                                    ? 'text-green-700 dark:text-green-400' 
                                    : 'text-red-700 dark:text-red-400'
                              }`}
                              dangerouslySetInnerHTML={{
                                __html: renderMathOr(toLatex(sineAnswers[i]), sineAnswers[i])
                              }}
                            />
                          ) : (
                            <span className="text-2xl text-gray-400">?</span>
                          )}
                        </div>
                        {/* Input */}
                        <input
                          ref={(el) => { sineRefs.current[i] = el }}
                          type="text"
                          value={sineAnswers[i]}
                          onChange={(e) => handleSineChange(i, e.target.value)}
                          className={`w-24 h-10 text-center text-sm border-2 rounded-lg focus:ring-2 focus:ring-accent ${
                            sineValidation[i] === null
                              ? 'border-accent'
                              : sineValidation[i]
                                ? 'border-green-500'
                                : 'border-red-500'
                          }`}
                          placeholder="e.g. 1/2"
                        />
                        {/* Tap to insert a square root — onMouseDown preventDefault
                            keeps the input from blurring before the click fires. */}
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => insertSymbol('sine', i, '√')}
                          className="px-2 py-0.5 text-sm font-semibold rounded-md border border-accent-muted text-accent-hover dark:text-accent-muted hover:bg-accent-subtle dark:hover:bg-accent-light/20 transition-colors"
                          aria-label="Insert square root symbol"
                          title="Insert √"
                        >
                          √
                        </button>
                      </div>
                    ) : currentRow === 'cosine' || currentRow === 'complete' ? (
                      <div className="w-24 h-16 mx-auto flex items-center justify-center text-lg font-bold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-lg border-2 border-green-500">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: renderMathOr(toLatex(sineCorrect[i]), sineCorrect[i])
                          }}
                        />
                      </div>
                    ) : (
                      <div className="text-center text-gray-400 text-2xl">🔒</div>
                    )}
                  </td>
                ))}
              </tr>

              {/* Cosine Row */}
              <tr className="bg-gradient-to-r from-pink-50 to-red-50 dark:from-pink-900/20 dark:to-red-900/20">
                <td className="px-4 py-6 font-bold text-lg text-accent-hover dark:text-accent-muted border-r border-gray-300 dark:border-gray-600">
                  cos(θ)
                </td>
                {[0, 1, 2, 3, 4].map((i) => (
                  <td key={i} className="px-4 py-6 text-center border-r border-gray-200 dark:border-gray-700">
                    {currentRow === 'cosine' ? (
                      <div className="flex flex-col items-center gap-2">
                        {/* KaTeX Preview */}
                        <div className={`w-24 h-12 flex items-center justify-center border-2 rounded-lg ${
                          cosineValidation[i] === null 
                            ? 'border-accent-muted bg-accent-subtle dark:bg-accent-light/20' 
                            : cosineValidation[i] 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        }`}>
                          {cosineAnswers[i] ? (
                            <span
                              className={`text-lg ${
                                cosineValidation[i] === null 
                                  ? '' 
                                  : cosineValidation[i] 
                                    ? 'text-green-700 dark:text-green-400' 
                                    : 'text-red-700 dark:text-red-400'
                              }`}
                              dangerouslySetInnerHTML={{
                                __html: renderMathOr(toLatex(cosineAnswers[i]), cosineAnswers[i])
                              }}
                            />
                          ) : (
                            <span className="text-2xl text-gray-400">?</span>
                          )}
                        </div>
                        {/* Input */}
                        <input
                          ref={(el) => { cosineRefs.current[i] = el }}
                          type="text"
                          value={cosineAnswers[i]}
                          onChange={(e) => handleCosineChange(i, e.target.value)}
                          className={`w-24 h-10 text-center text-sm border-2 rounded-lg focus:ring-2 focus:ring-accent ${
                            cosineValidation[i] === null
                              ? 'border-accent'
                              : cosineValidation[i]
                                ? 'border-green-500'
                                : 'border-red-500'
                          }`}
                          placeholder="e.g. 1/2"
                        />
                        {/* Tap to insert a square root (see sine row). */}
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => insertSymbol('cosine', i, '√')}
                          className="px-2 py-0.5 text-sm font-semibold rounded-md border border-accent-muted text-accent-hover dark:text-accent-muted hover:bg-accent-subtle dark:hover:bg-accent-light/20 transition-colors"
                          aria-label="Insert square root symbol"
                          title="Insert √"
                        >
                          √
                        </button>
                      </div>
                    ) : currentRow === 'complete' ? (
                      <div className="w-24 h-16 mx-auto flex items-center justify-center text-lg font-bold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-lg border-2 border-green-500">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: renderMathOr(toLatex(cosineCorrect[i]), cosineCorrect[i])
                          }}
                        />
                      </div>
                    ) : (
                      <div className="text-center text-gray-400 text-2xl">🔒</div>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Check Row Button */}
        {currentRow !== 'complete' && (
          <div className="text-center mt-8">
            <button
              onClick={() => checkRow(currentRow)}
              className="px-12 py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
            >
              Check {currentRow === 'theta' ? 'θ' : currentRow === 'sine' ? 'sin(θ)' : 'cos(θ)'} Row
            </button>
          </div>
        )}

        {/* Completion Message */}
        {currentRow === 'complete' && (
          <div className={`text-center p-12 rounded-xl border-2 mt-8 ${
            errorMade 
              ? 'bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 border-orange-500'
              : 'bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 border-green-500'
          }`}>
            <div className="text-4xl sm:text-6xl mb-4">{errorMade ? '📝' : '🎉'}</div>
            <h2 className={`text-4xl font-bold mb-4 bg-gradient-to-r ${
              errorMade 
                ? 'from-orange-600 to-red-600'
                : 'from-green-600 to-blue-600'
            } bg-clip-text text-transparent`}>
              {errorMade ? 'Some errors were found!' : 'Perfect! Zero errors!'}
            </h2>
            <p className="text-xl text-foreground mb-6">
              {errorMade 
                ? 'You completed the table, but some answers were incorrect. Please try again to master the unit circle!'
                : "Excellent work! You've completed the table with zero errors. You're ready to continue to Part 3!"
              }
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={resetPractice}
                className="px-4 sm:px-8 py-3 sm:py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
              >
                🔄 Try Again
              </button>
              <button
                onClick={onBack}
                className="px-4 sm:px-8 py-3 sm:py-4 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
              >
                Return to Lesson
              </button>
              {onComplete && !errorMade && (
                <button
                  onClick={onComplete}
                  className="px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold rounded-lg text-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Continue to Part 3 →
                </button>
              )}
            </div>
          </div>
        )}

        {/* Back Button (always visible) */}
        {currentRow !== 'complete' && (
          <div className="text-center mt-6">
            <button
              onClick={onBack}
              className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-medium"
            >
              ← Back to Lesson
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
