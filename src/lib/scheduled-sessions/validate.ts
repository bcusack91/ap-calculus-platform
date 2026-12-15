/** Request shapes for scheduled sessions. Pure. */
import { z } from 'zod'
import { addDays, isValidTimeZone, MAX_OCCURRENCES, MAX_SERIES_DAYS, occurrences } from './time'

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && addDays(d, 0) === d, 'Choose a real date.')
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Choose a time.')
const timeZone = z.string().max(64).refine(isValidTimeZone, 'Unknown time zone.')
const title = z.string().trim().min(1, 'Add a topic.').max(120, 'Keep the topic under 120 characters.')
const note = z.string().trim().max(1000, 'Keep the note under 1,000 characters.').nullish().transform((v) => v || null)
const durationMin = z.number().int().min(10, 'Sessions are at least 10 minutes.').max(480, 'Sessions are at most 8 hours.')
const meetingUrl = z
  .string()
  .trim()
  .max(500)
  .nullish()
  .transform((v) => v || null)
  .refine((v) => {
    if (!v) return true
    try {
      return new URL(v).protocol === 'https:'
    } catch {
      return false
    }
  }, 'The meeting link must start with https://')

export const createSchema = z
  .object({
    classroomId: z.string().min(1).max(64),
    userIds: z.array(z.string().min(1).max(64)).min(1, 'Choose at least one student.').max(200),
    title,
    note,
    date: day,
    time,
    durationMin,
    timeZone,
    meetingUrl,
    repeat: z.object({ weekdays: z.array(z.number().int().min(0).max(6)).min(1, 'Choose at least one day.').max(7), until: day }).nullish(),
  })
  .strict()

export const updateSchema = z
  .object({
    scope: z.enum(['one', 'upcoming']),
    title,
    note,
    /** Ignored for 'upcoming': each session keeps its own day. */
    date: day,
    time,
    durationMin,
    timeZone,
    meetingUrl,
  })
  .strict()

export type CreateInput = z.infer<typeof createSchema>
export type UpdateInput = z.infer<typeof updateSchema>

/** The start times, or the reason they can't be scheduled. */
export function planStarts(input: Pick<CreateInput, 'date' | 'time' | 'timeZone' | 'repeat'>, now = new Date()): { starts: Date[] } | { error: string } {
  const { repeat } = input
  if (repeat) {
    if (repeat.until < input.date) return { error: 'The last day is before the first session.' }
    if (repeat.until > addDays(input.date, MAX_SERIES_DAYS)) return { error: 'Repeat for a year at most.' }
  }
  const starts = occurrences(input)
  if (starts.length === 0) return { error: 'None of those days fall between the first and last day.' }
  if (starts.length > MAX_OCCURRENCES) return { error: `That is ${starts.length} sessions. The most you can schedule at once is ${MAX_OCCURRENCES}.` }
  if (starts[0].getTime() <= now.getTime()) return { error: 'That time has already passed.' }
  return { starts }
}

export function firstIssue(err: z.ZodError): string {
  return err.issues[0]?.message || 'Please check the form.'
}
