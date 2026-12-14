import { describe, expect, it } from 'vitest'
import {
  CLASS_GAME_KINDS,
  competitionStatusLabel,
  gameModeLabel,
  humanizeSlug,
  lobbyStatusLabel,
  sentenceCase,
  topicLabel,
} from './teacher-labels'

describe('teacher labels', () => {
  it('maps scheduled-game statuses to words', () => {
    expect(competitionStatusLabel('ACTIVE').label).toBe('Live now')
    expect(competitionStatusLabel('SCHEDULED').label).toBe('Scheduled')
    expect(competitionStatusLabel('COMPLETED').label).toBe('Finished')
    expect(competitionStatusLabel('CANCELLED').tone).toBe('red')
    expect(competitionStatusLabel('SOMETHING_NEW').label).toBe('Something new')
  })

  it('maps live-game statuses', () => {
    expect(lobbyStatusLabel('OPEN').label).toBe('Waiting for players')
    expect(lobbyStatusLabel('IN_PROGRESS').label).toBe('Playing')
    expect(lobbyStatusLabel('CLOSED').label).toBe('Ended')
  })

  it('maps game modes', () => {
    expect(gameModeLabel('SPEED_RACE')).toBe('Speed race')
    expect(gameModeLabel('TEAM_BATTLE')).toBe('Team battle')
    expect(gameModeLabel('NEW_MODE')).toBe('New mode')
    expect(gameModeLabel(null)).toBe('')
  })

  it('never shows a raw enum or slug', () => {
    for (const s of ['SCHEDULED', 'ACTIVE', 'COMPLETED', 'CANCELLED']) {
      expect(competitionStatusLabel(s).label).not.toMatch(/^[A-Z_]+$/)
    }
    expect(sentenceCase('IN_PROGRESS')).toBe('In progress')
  })

  it('humanizes slugs when no title is known', () => {
    expect(humanizeSlug('chain-rule-calcab')).toBe('Chain Rule')
    expect(humanizeSlug('sat-topic-linear-equations')).toBe('Linear Equations')
    expect(humanizeSlug('limits-at-infinity')).toBe('Limits at Infinity')
    expect(humanizeSlug('rhetoric-act')).toBe('Rhetoric')
  })

  it('prefers a known title', () => {
    expect(topicLabel('chain-rule-calcab', { 'chain-rule-calcab': 'Chain Rule (AB)' })).toBe('Chain Rule (AB)')
    expect(topicLabel('chain-rule-calcab', new Map([['x', 'y']]))).toBe('Chain Rule')
    expect(topicLabel(null)).toBe('')
  })

  it('has a one-line description for every class game kind, without em dashes', () => {
    for (const k of Object.values(CLASS_GAME_KINDS)) {
      expect(k.description.length).toBeGreaterThan(20)
      expect(k.description).not.toContain('—')
      expect(k.label).not.toContain('—')
    }
  })
})
