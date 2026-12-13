/**
 * InteractiveLessonSEO — Server Component
 * 
 * Renders all interactive lesson text content as server-side HTML
 * for search engine crawling. This content is visually hidden from
 * users (who see the interactive stepper) but fully crawlable by
 * Googlebot and other search engines.
 * 
 * The interactive client component (InteractiveLessonRenderer) 
 * continues to work unchanged on top of this.
 */

import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import { remarkSoftBreaks } from '@/lib/remark-soft-breaks'
import rehypeKatex from 'rehype-katex'
import { getInteractiveLessonSEOContent } from '@/data/interactive-lessons/seo-content-loader'
import { escapeCurrencyMath } from '@/lib/escape-currency-math'
import { protectTableMathPipes } from '@/lib/table-math-pipes'

type MarkdownChildrenProps = {
  children?: React.ReactNode
}

// Minimal styled components for the SEO content
const SEOMarkdownComponents = {
  h1: ({ children }: MarkdownChildrenProps) => <h2 className="text-2xl font-bold mb-4 mt-6">{children}</h2>,
  h2: ({ children }: MarkdownChildrenProps) => <h3 className="text-xl font-semibold mb-3 mt-5">{children}</h3>,
  h3: ({ children }: MarkdownChildrenProps) => <h4 className="text-lg font-semibold mb-2 mt-4">{children}</h4>,
  p: ({ children }: MarkdownChildrenProps) => <p className="mb-3 leading-relaxed">{children}</p>,
  ul: ({ children }: MarkdownChildrenProps) => <ul className="list-disc list-inside mb-3 space-y-1 ml-4">{children}</ul>,
  ol: ({ children }: MarkdownChildrenProps) => <ol className="list-decimal list-inside mb-3 space-y-1 ml-4">{children}</ol>,
  li: ({ children }: MarkdownChildrenProps) => <li>{children}</li>,
  blockquote: ({ children }: MarkdownChildrenProps) => <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 py-2 mb-3 italic">{children}</blockquote>,
  strong: ({ children }: MarkdownChildrenProps) => <strong className="font-bold">{children}</strong>,
  table: ({ children }: MarkdownChildrenProps) => <table className="w-full border-collapse mb-4">{children}</table>,
  th: ({ children }: MarkdownChildrenProps) => <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-left font-semibold">{children}</th>,
  td: ({ children }: MarkdownChildrenProps) => <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-800 dark:text-gray-200">{children}</td>,
}

interface InteractiveLessonSEOProps {
  topicSlug: string
  topicTitle: string
}

export default async function InteractiveLessonSEO({ topicSlug, topicTitle }: InteractiveLessonSEOProps) {
  const seoContent = await getInteractiveLessonSEOContent(topicSlug)

  if (!seoContent || seoContent.length === 0) {
    return null
  }

  // Build JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${topicTitle} - Interactive Lesson`,
    description: `Master ${topicTitle} with step-by-step interactive lessons, practice problems, and quizzes.`,
    provider: {
      '@type': 'Organization',
      name: 'Study Mondo',
      url: 'https://www.studymondo.com',
    },
    hasCourseInstance: seoContent.map((part) => ({
      '@type': 'CourseInstance',
      name: `Part ${part.partNumber}: ${part.partTitle}`,
      courseMode: 'online',
    })),
  }

  // Count total words for rich content signal
  const totalWords = seoContent.reduce((acc, part) => 
    acc + part.sections.reduce((sAcc, section) => 
      sAcc + section.content.split(/\s+/).length, 0
    ), 0
  )

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 
        Server-rendered lesson content for SEO crawling.
        
        This article is positioned off-screen using sr-only so:
        - Googlebot and other crawlers can index all lesson text
        - Screen readers can access the content
        - Sighted users see the interactive stepper instead
        
        We use clip-based sr-only rather than display:none because
        Google may ignore display:none content, but sr-only content
        is treated as legitimate accessible content.
      */}
      <article 
        className="sr-only" 
        aria-label={`${topicTitle} complete lesson content`}
        itemScope 
        itemType="https://schema.org/Article"
      >
        <meta itemProp="name" content={`${topicTitle} - Interactive Lesson`} />
        <meta itemProp="wordCount" content={String(totalWords)} />
        
        <h2 itemProp="headline">{topicTitle} - Complete Interactive Lesson</h2>
        
        {seoContent.map((part) => (
          <section key={part.partNumber} aria-label={`Part ${part.partNumber}: ${part.partTitle}`}>
            <h3>Part {part.partNumber}: {part.partTitle}</h3>
            {part.sections.map((section) => (
              <div key={section.id}>
                <ReactMarkdown
                  remarkPlugins={[remarkMath, remarkGfm, remarkSoftBreaks]}
                  rehypePlugins={[rehypeKatex]}
                  components={SEOMarkdownComponents}
                >
                  {protectTableMathPipes(escapeCurrencyMath(section.content))}
                </ReactMarkdown>
              </div>
            ))}
          </section>
        ))}
      </article>
    </>
  )
}
