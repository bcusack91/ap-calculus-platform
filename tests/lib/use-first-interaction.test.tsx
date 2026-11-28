// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFirstInteraction, HUMAN_EVENTS } from '@/lib/use-first-interaction'

describe('useFirstInteraction (GA waits for a person)', () => {
  it('stays false while the page only loads, like a scraper that never interacts', () => {
    const { result } = renderHook(() => useFirstInteraction())
    expect(result.current).toBe(false)
    act(() => {
      window.dispatchEvent(new Event('load'))
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(false)
  })

  it.each(HUMAN_EVENTS)('turns true on the first %s and stays true', (type) => {
    const { result } = renderHook(() => useFirstInteraction())
    act(() => {
      window.dispatchEvent(new Event(type))
    })
    expect(result.current).toBe(true)
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(true)
  })
})
