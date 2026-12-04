'use client'

import { useEffect, useState } from 'react'
import VideoLessonPlayer, { type VideoLessonPlayerProps } from './VideoLessonPlayer'
import { studentResumeIndex, studentStepsComplete, type ProgressSteps } from '@/lib/video-lesson-core'
import { guestProgressSteps, readGuestLesson, rememberGuestLesson } from '@/lib/video-lesson-guest'

type Props = Omit<VideoLessonPlayerProps, 'initialProgress' | 'initialIndex' | 'initiallyComplete' | 'partInitiallyComplete' | 'guest'> & {
  guest: NonNullable<VideoLessonPlayerProps['guest']>
  /** A short link's clip (index into `steps`): open its checkpoint. */
  focusIndex: number | null
}

/**
 * The player for a signed-out visitor's free module
 * (src/lib/video-lesson-guest.ts). Their progress lives in this browser, so
 * the player mounts only after it has been read (the server rendered none),
 * and this lesson is remembered as their free one.
 */
export default function GuestVideoLesson({ focusIndex, ...props }: Props) {
  const [progress, setProgress] = useState<ProgressSteps | null>(null)
  useEffect(() => {
    rememberGuestLesson(props.lessonId)
    // Read once, after hydration: the server has no copy of a guest's progress.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(guestProgressSteps(readGuestLesson(props.lessonId)))
  }, [props.lessonId])

  if (!progress) {
    return (
      <div className="animate-pulse space-y-4" aria-busy="true">
        <div className="h-28 rounded-2xl bg-gray-200 dark:bg-gray-800" />
        <div className="aspect-video rounded-2xl bg-gray-200 dark:bg-gray-800 lg:w-2/3" />
      </div>
    )
  }
  const done = studentStepsComplete(props.steps, progress)
  return (
    <VideoLessonPlayer
      {...props}
      initialProgress={progress}
      initialIndex={focusIndex ?? studentResumeIndex(props.steps, progress)}
      initiallyComplete={false}
      partInitiallyComplete={done}
    />
  )
}
