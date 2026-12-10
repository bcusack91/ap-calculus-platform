/**
 * Which of a topic's two URLs Google is asked to index.
 *
 * Every topic has a page (/topics/<slug>) and an interactive lesson
 * (/topics/<slug>/interactive). Asking Google to index both doubled the number
 * of URLs it had to consider (about 1,800 for 900 topics) while it was crawling
 * only a handful of pages a day (Search Console, Dec 2026). One URL per topic:
 *
 *  - the topic page, when it has real content of its own;
 *  - the interactive lesson, only when the topic page is a thin stub (those
 *    stubs are noindexed and the lesson is the only substantial page).
 *
 * The sitemap and both pages' metadata must agree, so all three use this file.
 */

export interface TopicContentCounts {
  /** Length of the topic's trimmed text content. */
  textLength: number
  exampleCount: number
  subtopicCount: number
}

/** Very little written content, no practice problems and no subtopics. */
export function isThinTopic({ textLength, exampleCount, subtopicCount }: TopicContentCounts): boolean {
  return textLength < 600 && exampleCount === 0 && subtopicCount === 0
}

/**
 * The interactive lesson is indexable only when it is the topic's one
 * substantial page: it has a lesson to show and the topic page is a thin stub.
 */
export function isInteractiveIndexable(hasLessonContent: boolean, counts: TopicContentCounts): boolean {
  return hasLessonContent && isThinTopic(counts)
}
