/**
 * One indexable URL per topic: the topic page when it has real content, the
 * interactive lesson only when the topic page is a thin stub. The sitemap and
 * both pages must apply the same rule, so each has to use the shared helper.
 */
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { isThinTopic, isInteractiveIndexable } from '@/lib/topic-indexing'

const rich = { textLength: 4000, exampleCount: 3, subtopicCount: 0 }
const stub = { textLength: 120, exampleCount: 0, subtopicCount: 0 }

describe('topic indexing rule', () => {
  it('calls a topic thin only when it has little text, no problems and no subtopics', () => {
    expect(isThinTopic(stub)).toBe(true)
    expect(isThinTopic(rich)).toBe(false)
    expect(isThinTopic({ ...stub, exampleCount: 1 })).toBe(false)
    expect(isThinTopic({ ...stub, subtopicCount: 1 })).toBe(false)
    expect(isThinTopic({ ...stub, textLength: 600 })).toBe(false)
  })

  it('never asks Google to index both of a topic\'s URLs', () => {
    for (const counts of [rich, stub]) {
      const topicIndexed = !isThinTopic(counts)
      const lessonIndexed = isInteractiveIndexable(true, counts)
      expect(topicIndexed && lessonIndexed).toBe(false)
    }
  })

  it('indexes the lesson for a stub topic, and nothing extra without a lesson', () => {
    expect(isInteractiveIndexable(true, stub)).toBe(true)
    expect(isInteractiveIndexable(false, stub)).toBe(false)
    expect(isInteractiveIndexable(true, rich)).toBe(false)
  })

  it.each([
    ['src/app/sitemap.ts', ['isThinTopic(', 'isInteractiveIndexable(']],
    ['src/app/topics/[slug]/page.tsx', ['isThinTopic(']],
    ['src/app/topics/[slug]/interactive/page.tsx', ['isInteractiveIndexable(']],
  ])('%s uses the shared rule', (file, calls) => {
    const src = fs.readFileSync(path.join(process.cwd(), file), 'utf8')
    for (const call of calls) expect(src, `${file} should call ${call}`).toContain(call)
    // No private copy of the 600-character threshold.
    expect(src).not.toMatch(/<\s*600/)
  })
})
