import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { resolveUnlockContexts } from '@/lib/study-context'
import { generateFlashcardsFromContent, getTopFlashcards } from '@/lib/flashcard-generation'
import { isVocabTopicSlug, isVocabWordFront } from '@/lib/sat-vocab-release'

/**
 * POST /api/flashcards/auto-generate
 * Auto-generate flashcards for a topic after completing practice/quiz
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { topicId, triggerType: _triggerType } = body // triggerType: 'quiz' | 'practice' | 'manual'
    void _triggerType;

    if (!topicId) {
      return NextResponse.json(
        { error: 'Topic ID is required' },
        { status: 400 }
      )
    }

    // Get the topic with its content
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
      include: {
        flashcards: true,
        exampleProblems: true,
        category: { select: { course: { select: { slug: true } } } },
      }
    })

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic not found' },
        { status: 404 }
      )
    }

    // Progress lands in the decks this topic belongs to — personal, its own
    // course mode, an active class deck — never another course's study mode.
    const { contexts } = await resolveUnlockContexts(
      session.user.id,
      topic.category?.course?.slug ?? null,
    )

    // Check if flashcards already exist for this topic
    if (topic.flashcards.length > 0) {
      // Initialize progress for existing flashcards
      // SAT vocabulary words trickle in (src/lib/sat-vocab-release.ts); never hand them all out here.
      const handOut = isVocabTopicSlug(topic.slug) ? topic.flashcards.filter((f) => !isVocabWordFront(f.front)) : topic.flashcards
      for (const flashcard of handOut) {
        for (const context of contexts) {
          await prisma.flashcardProgress.upsert({
            where: {
              userId_flashcardId_context: {
                userId: session.user.id,
                flashcardId: flashcard.id,
                context
              }
            },
            create: {
              userId: session.user.id,
              flashcardId: flashcard.id,
              context,
              easeFactor: 2.5,
              interval: 0,
              repetitions: 0,
              nextReview: new Date(),
              lastReviewed: new Date(),
              reviewCount: 0
            },
            update: {} // Don't overwrite if already exists
          })
        }
      }

      return NextResponse.json({
        message: 'Flashcards already exist for this topic',
        flashcards: topic.flashcards,
        newlyCreated: false
      })
    }

    // Generate flashcards from topic content
    const candidates = generateFlashcardsFromContent(topic.textContent)
    
    // Also analyze example problems for additional concepts
    const problemText = topic.exampleProblems
      .map(p => `${p.question}\n${p.solution}`)
      .join('\n\n')
    
    if (problemText) {
      const problemCandidates = generateFlashcardsFromContent(problemText)
      candidates.push(...problemCandidates)
    }

    // Get top flashcards
    const topFlashcards = getTopFlashcards(candidates, 8)

    // Create flashcards in database
    const createdFlashcards = await Promise.all(
      topFlashcards.map(async (card) => {
        const flashcard = await prisma.flashcard.create({
          data: {
            topicId: topic.id,
            front: card.front,
            back: card.back,
            hint: card.hint,
            isPremium: false
          }
        })

        // Initialize progress for the user, in every deck this topic feeds.
        await prisma.flashcardProgress.createMany({
          data: contexts.map((context) => ({
            userId: session.user.id,
            flashcardId: flashcard.id,
            context,
            easeFactor: 2.5,
            interval: 0,
            repetitions: 0,
            nextReview: new Date(),
            lastReviewed: new Date(),
            reviewCount: 0
          })),
          skipDuplicates: true,
        })

        return flashcard
      })
    )

    return NextResponse.json({
      message: `Successfully created ${createdFlashcards.length} flashcards`,
      flashcards: createdFlashcards,
      newlyCreated: true,
      topicTitle: topic.title
    })

  } catch (error) {
    console.error('Error auto-generating flashcards:', error)
    return NextResponse.json(
      { error: 'Failed to generate flashcards' },
      { status: 500 }
    )
  }
}
