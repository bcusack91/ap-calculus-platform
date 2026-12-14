// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFirstInteraction, countsAsHuman, HUMAN_EVENTS } from '@/lib/use-first-interaction'

const acceptAll = () => true

describe('useFirstInteraction (GA waits for a person)', () => {
  it('stays false while the page only loads, like a scraper that never interacts', () => {
    const { result } = renderHook(() => useFirstInteraction(acceptAll))
    expect(result.current).toBe(false)
    act(() => {
      window.dispatchEvent(new Event('load'))
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(false)
  })

  it('does not count a scroll on its own (crawlers scroll to lazy-load pages)', () => {
    expect(HUMAN_EVENTS).not.toContain('scroll')
    const { result } = renderHook(() => useFirstInteraction(acceptAll))
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(false)
  })

  it.each(HUMAN_EVENTS)('turns true on the first %s and stays true', (type) => {
    const { result } = renderHook(() => useFirstInteraction(acceptAll))
    act(() => {
      window.dispatchEvent(new Event(type))
    })
    expect(result.current).toBe(true)
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(true)
  })

  it('with the default check, ignores events a script dispatches (isTrusted is false)', () => {
    const { result } = renderHook(() => useFirstInteraction())
    act(() => {
      window.dispatchEvent(new Event('pointermove'))
      window.dispatchEvent(new Event('keydown'))
    })
    expect(result.current).toBe(false)
  })

  it('keeps listening after a rejected event, so a later real one still counts', () => {
    let allow = false
    const { result } = renderHook(() => useFirstInteraction(() => allow))
    act(() => {
      window.dispatchEvent(new Event('pointermove'))
    })
    expect(result.current).toBe(false)
    allow = true
    act(() => {
      window.dispatchEvent(new Event('pointermove'))
    })
    expect(result.current).toBe(true)
  })
})

describe('countsAsHuman', () => {
  it('counts a trusted event in an ordinary browser', () => {
    expect(countsAsHuman({ isTrusted: true }, { webdriver: false })).toBe(true)
    expect(countsAsHuman({ isTrusted: true }, {})).toBe(true)
  })
  it('rejects script-dispatched events', () => {
    expect(countsAsHuman({ isTrusted: false }, { webdriver: false })).toBe(false)
  })
  it('rejects every event when the browser reports automation', () => {
    expect(countsAsHuman({ isTrusted: true }, { webdriver: true })).toBe(false)
  })
})
