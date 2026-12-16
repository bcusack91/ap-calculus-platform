/** The emails that carry a session's calendar invite. Pure. */
import { formatDuration } from './time'

const MAILING_ADDRESS = 'Study Mondo · 4713 Cardinal Avenue, Beltsville, MD 20705'

export type SessionMailKind = 'invite' | 'update' | 'cancel'

export interface SessionMailInput {
  kind: SessionMailKind
  /** 'host' = the teacher's own copy. */
  audience: 'student' | 'host'
  test?: boolean
  greetingName: string | null
  teacherName: string
  className: string
  title: string
  /** One line: the date and time, or the weekly pattern. */
  when: string
  durationMin: number
  note: string | null
  url: string
  appUrl: string
  unsubscribeUrl: string | null
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

export function buildSessionEmail(m: SessionMailInput): { subject: string; text: string; html: string } {
  const lead = { invite: '', update: 'Changed: ', cancel: 'Cancelled: ' }[m.kind]
  const subject = oneLine(`${m.test ? '[Test] ' : ''}${lead}${m.title}, ${m.when}`)
  const heading = { invite: 'You have a session', update: 'Your session changed', cancel: 'Session cancelled' }[m.kind]
  const intro =
    m.audience === 'host'
      ? { invite: 'Your copy of the invite you sent.', update: 'Your copy of the change you sent.', cancel: 'You cancelled this session.' }[m.kind]
      : {
          invite: `${m.teacherName} scheduled a session with you for ${m.className}.`,
          update: `${m.teacherName} changed this session. Here are the new details.`,
          cancel: `${m.teacherName} cancelled this session. You don't need to do anything.`,
        }[m.kind]
  const calendarLine = {
    invite: "The calendar invite is attached. If it isn't on your calendar yet, open the attached file. To tell your teacher whether you can come, use the button above: a reply inside your calendar does not reach the site.",
    update: "The updated calendar invite is attached. If your calendar doesn't change by itself, open the attached file.",
    cancel: "The cancellation is attached. If the session is still on your calendar, open the attached file or delete it.",
  }[m.kind]
  const hello = m.greetingName ? `Hi ${m.greetingName},` : 'Hi,'
  const facts: [string, string][] = [
    ['When', m.when],
    ['Length', formatDuration(m.durationMin)],
    ...(m.note ? ([['Note', m.note]] as [string, string][]) : []),
  ]
  const button = m.audience === 'host' ? 'Open the session' : 'Join and reply'

  const text = [
    hello, '', intro, '', m.title,
    ...facts.map(([k, v]) => `${k}: ${v}`), '',
    ...(m.kind === 'cancel' ? [] : [`${button}: ${m.url}`, '']),
    calendarLine,
    ...(m.unsubscribeUrl ? ['', `Stop emails from Study Mondo: ${m.unsubscribeUrl}`] : []),
    '', MAILING_ADDRESS,
  ].join('\n')

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background-color: #ffffff;">
      <div style="margin-bottom: 24px;">
        <a href="${m.appUrl}" style="text-decoration: none; font-size: 20px; font-weight: 700; color: #0369a1;">Study Mondo</a>
      </div>
      <h1 style="font-size: 20px; font-weight: 700; color: #111827; margin: 0 0 12px;">${heading}</h1>
      <p style="color: #374151; font-size: 15px; line-height: 1.5; margin: 0 0 20px;">${escapeHtml(hello)}<br>${escapeHtml(intro)}</p>
      <div style="border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; margin-bottom: 20px;">
        <p style="font-size: 16px; font-weight: 700; color: #111827; margin: 0 0 10px;${m.kind === 'cancel' ? ' text-decoration: line-through;' : ''}">${escapeHtml(m.title)}</p>
        ${facts.map(([k, v]) => `<p style="font-size: 14px; line-height: 1.5; color: #374151; margin: 0 0 6px;"><strong>${k}:</strong> ${escapeHtml(v).replace(/\r?\n/g, '<br>')}</p>`).join('')}
      </div>
      ${m.kind === 'cancel' ? '' : `<a href="${m.url}" style="display: inline-block; background-color: #0369a1; color: #ffffff; font-weight: 600; font-size: 16px; padding: 12px 28px; border-radius: 8px; text-decoration: none;">${button}</a>`}
      <p style="color: #6b7280; font-size: 13px; line-height: 1.5; margin: 20px 0 0;">${escapeHtml(calendarLine)}</p>
      <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 12px; margin: 0;">${m.unsubscribeUrl ? `<a href="${m.unsubscribeUrl}" style="color: #6b7280;">Stop emails from Study Mondo</a><br>` : ''}${MAILING_ADDRESS}</p>
      </div>
    </div>`
  return { subject, text, html }
}
