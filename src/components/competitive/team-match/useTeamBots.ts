import { useEffect, useRef } from 'react'
import { botAnswerIndex, botAnswerPlan, matchPaceCourseKey, type PaceableQuestion } from '@/lib/bot-pacing'

/** The slice of a polled practice match the bots need (the API sends it for practice matches only). */
export interface TeamBotMatch {
  status: string
  topicSlug: string
  isPracticeMatch?: boolean
  aiDifficulty?: unknown
  paceCourseKey?: unknown
  questionIndices?: Record<string, number>
  questions: Array<PaceableQuestion & { answerIndex?: unknown }>
  team1: { players: Array<{ id: string; isBot?: boolean }> }
  team2: { players: Array<{ id: string; isBot?: boolean }> }
}

/**
 * Plays the practice bots' turns in a 2v2. Each bot has at most one answer
 * pending, for the question the server says it is on, paced by bot-pacing.ts.
 *
 * The pending answer survives every poll and every score change. It is dropped
 * only when that bot has moved on or the match ends: restarting the clocks on
 * each score change let a quick student keep all three bots from ever answering.
 */
export function useTeamBots(match: TeamBotMatch | null, matchId: string): void {
  const pending = useRef(new Map<string, { index: number; timer: ReturnType<typeof setTimeout> }>())

  useEffect(() => {
    const jobs = pending.current
    const live = match?.status === 'IN_PROGRESS' && match.isPracticeMatch === true
    if (!match || !live) {
      jobs.forEach((j) => clearTimeout(j.timer))
      jobs.clear()
      return
    }
    const course = matchPaceCourseKey({ topicSlug: match.topicSlug, gameData: { paceCourseKey: match.paceCourseKey } })
    for (const bot of [...match.team1.players, ...match.team2.players].filter((p) => p.isBot)) {
      const index = match.questionIndices?.[bot.id] ?? 0
      const question = match.questions[index]
      const job = jobs.get(bot.id)
      if (job?.index === index || !question) continue
      if (job) clearTimeout(job.timer)
      const plan = botAnswerPlan(question, course, match.aiDifficulty)
      const timer = setTimeout(async () => {
        try {
          await fetch(`/api/competitive/team-match/${matchId}/answer`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ questionIndex: index, answerIndex: botAnswerIndex(question, plan.correct), playerId: bot.id }),
          })
        } catch (err) {
          console.error('Team practice bot error:', err)
        }
        // Landed or not, the next poll says where this bot is and plans again.
        if (jobs.get(bot.id)?.timer === timer) jobs.delete(bot.id)
      }, plan.delayMs)
      jobs.set(bot.id, { index, timer })
    }
  }, [match, matchId])

  useEffect(() => {
    const jobs = pending.current
    return () => { jobs.forEach((j) => clearTimeout(j.timer)); jobs.clear() }
  }, [])
}
