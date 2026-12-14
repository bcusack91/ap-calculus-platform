import { describe, it, expect } from 'vitest'
import {
  firstNameOf,
  isUnder13,
  nameChangeRequired,
  publicDisplayName,
  studentPublicName,
} from './display-name'

describe('publicDisplayName', () => {
  it('returns the first name only, never a last name or initial', () => {
    expect(publicDisplayName('John Smith')).toBe('John')
    expect(publicDisplayName('Mary Ann Lee')).toBe('Mary')
    expect(publicDisplayName('  Maya  ')).toBe('Maya')
    expect(publicDisplayName("D'Andre Jones")).toBe("D'Andre")
  })
  it('falls back for empty, email-like or inappropriate names', () => {
    expect(publicDisplayName(null)).toBe('Anonymous')
    expect(publicDisplayName('', 'Student')).toBe('Student')
    expect(publicDisplayName('me@x.com', 'Student')).toBe('Student')
    expect(publicDisplayName('Fuck You', 'Student')).toBe('Student')
    expect(publicDisplayName('Admin Person', 'Student')).toBe('Student')
  })
  it('is idempotent on its own output and on one-word aliases', () => {
    expect(publicDisplayName(publicDisplayName('John Smith'))).toBe('John')
    expect(publicDisplayName('Calc_Queen')).toBe('Calc_Queen')
  })
  it('firstNameOf', () => {
    expect(firstNameOf('A B')).toBe('A')
    expect(firstNameOf(' ')).toBeNull()
  })
})

describe('studentPublicName', () => {
  const year = new Date().getFullYear()
  it('prefers an approved alias', () => {
    expect(studentPublicName({ name: 'John Smith', alias: 'MathWiz', aliasStatus: 'APPROVED' })).toBe('MathWiz')
  })
  it('ignores an alias that is not approved', () => {
    expect(studentPublicName({ name: 'John Smith', alias: 'MathWiz', aliasStatus: 'FLAGGED' })).toBe('John')
    expect(studentPublicName({ name: 'John Smith', alias: 'MathWiz', aliasStatus: 'NONE' })).toBe('John')
  })
  it('shows "Student" for under-13 users and flagged names', () => {
    expect(studentPublicName({ name: 'John Smith', birthYear: year - 10 })).toBe('Student')
    expect(studentPublicName({ name: 'John Smith', alias: 'MathWiz', aliasStatus: 'APPROVED', birthYear: year - 12 })).toBe('Student')
    expect(studentPublicName({ name: 'John Smith', birthYear: year - 13 })).toBe('John')
    expect(studentPublicName({ name: 'John Smith', nameFlagged: true })).toBe('Student')
    expect(studentPublicName(null)).toBe('Student')
    expect(studentPublicName({ name: null }, 'Classmate')).toBe('Classmate')
  })
  it('shows teachers and admins by their name as entered (they are adults)', () => {
    expect(studentPublicName({ name: 'Ms. Rivera', role: 'TEACHER' })).toBe('Ms. Rivera')
    expect(studentPublicName({ name: 'Jordan Lee', role: 'FREE' })).toBe('Jordan')
    expect(nameChangeRequired({ name: 'Teacher Bob', role: 'TEACHER' })).toEqual({ required: false })
    expect(nameChangeRequired({ name: 'Teacher Bob', role: 'FREE' }).required).toBe(true)
  })
  it('keeps a practice bot\'s stored name', () => {
    expect(studentPublicName({ name: 'AI Teammate', isBot: true })).toBe('AI Teammate')
    expect(studentPublicName({ name: 'Alex Chen', email: 'alex@studyai.com' })).toBe('Alex Chen')
  })
  it('isUnder13 matches the birth-year route rule', () => {
    expect(isUnder13(year - 12)).toBe(true)
    expect(isUnder13(year - 13)).toBe(false)
    expect(isUnder13(null)).toBe(false)
  })
})

describe('nameChangeRequired', () => {
  it('is not required for a clean first name or a good alias', () => {
    expect(nameChangeRequired({ name: 'John Smith' })).toEqual({ required: false })
    expect(nameChangeRequired({ name: 'Fuck Face', alias: 'MathWiz', aliasStatus: 'APPROVED' })).toEqual({ required: false })
    expect(nameChangeRequired({ name: null })).toEqual({ required: false })
  })
  it('is required for a bad first name with no alias, a flagged alias or a flagged name', () => {
    expect(nameChangeRequired({ name: 'Shit Head' }).required).toBe(true)
    expect(nameChangeRequired({ name: 'John', alias: 'MathWiz', aliasStatus: 'FLAGGED' }).required).toBe(true)
    expect(nameChangeRequired({ name: 'John', nameFlagged: true }).required).toBe(true)
    expect(nameChangeRequired({ name: 'John', alias: 'kys', aliasStatus: 'APPROVED' }).required).toBe(true)
  })
})
