import { describe, expect, it, vi } from 'vitest'
import { loadWithRetry } from '@/lib/katex-lazy'

const noWait = () => Promise.resolve()

describe('loadWithRetry', () => {
  it('returns at once when the first attempt works', async () => {
    const load = vi.fn().mockResolvedValue('ok')
    await expect(loadWithRetry(load, [1, 2], noWait)).resolves.toBe('ok')
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('tries again after a failure and waits the listed delays', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error('x')).mockRejectedValueOnce(new Error('x')).mockResolvedValue('ok')
    const waits: number[] = []
    await expect(loadWithRetry(load, [10, 20, 30], async (ms) => { waits.push(ms) })).resolves.toBe('ok')
    expect(load).toHaveBeenCalledTimes(3)
    expect(waits).toEqual([10, 20])
  })

  it('gives up with the last error once the delays run out', async () => {
    const load = vi.fn().mockRejectedValue(new Error('down'))
    await expect(loadWithRetry(load, [1, 2], noWait)).rejects.toThrow('down')
    expect(load).toHaveBeenCalledTimes(3)
  })
})
