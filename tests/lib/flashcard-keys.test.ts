// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { flashcardKeyAction } from '@/lib/flashcard-keys'

const body = () => document.body
function key(k: string, extra: Partial<KeyboardEvent> & { target?: EventTarget | null } = {}) {
  return { key: k, repeat: false, metaKey: false, ctrlKey: false, altKey: false, target: body(), ...extra } as KeyboardEvent
}

describe('flashcardKeyAction', () => {
  it('Space and Enter reveal the answer, and do nothing once it is showing', () => {
    expect(flashcardKeyAction(key(' '), false)).toBe('reveal')
    expect(flashcardKeyAction(key('Enter'), false)).toBe('reveal')
    expect(flashcardKeyAction(key(' '), true)).toBeNull()
  })

  it('1 to 4 rate Again, Hard, Good, Easy in button order once revealed', () => {
    expect(['1', '2', '3', '4'].map((k) => flashcardKeyAction(key(k), true))).toEqual(['again', 'hard', 'good', 'easy'])
  })

  it('number keys do nothing before the answer is shown', () => {
    expect(flashcardKeyAction(key('3'), false)).toBeNull()
  })

  it('ignores other keys, held-down keys and browser shortcuts such as Cmd+1', () => {
    expect(flashcardKeyAction(key('5'), true)).toBeNull()
    expect(flashcardKeyAction(key('3', { repeat: true }), true)).toBeNull()
    expect(flashcardKeyAction(key('1', { metaKey: true }), true)).toBeNull()
    expect(flashcardKeyAction(key('1', { ctrlKey: true }), true)).toBeNull()
  })

  it('never takes keys from a text field', () => {
    const input = document.createElement('input')
    const area = document.createElement('textarea')
    expect(flashcardKeyAction(key('2', { target: input }), true)).toBeNull()
    expect(flashcardKeyAction(key(' ', { target: area }), false)).toBeNull()
  })

  it('leaves Space on a focused button to the button, but number keys still rate', () => {
    const button = document.createElement('button')
    const span = document.createElement('span')
    button.appendChild(span)
    expect(flashcardKeyAction(key(' ', { target: span }), false)).toBeNull()
    expect(flashcardKeyAction(key('4', { target: button }), true)).toBe('easy')
  })
})
