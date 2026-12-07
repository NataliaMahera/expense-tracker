import { describe, expect, it } from 'vitest'
import { fillMonths } from '@/lib/months'

const now = new Date('2026-12-07T12:00:00Z')

describe('fillMonths', () => {
  it('returns the requested number of months ending with the current one', () => {
    const result = fillMonths([], 3, now)
    expect(result.map(r => r.month)).toEqual(['2026-10', '2026-11', '2026-12'])
  })

  it('fills months without rows with zero', () => {
    const result = fillMonths([{ month: '2026-11', total: 120 }], 3, now)
    expect(result).toEqual([
      { month: '2026-10', total: 0 },
      { month: '2026-11', total: 120 },
      { month: '2026-12', total: 0 }
    ])
  })

  it('crosses a year boundary', () => {
    const result = fillMonths([], 3, new Date('2027-01-15T00:00:00Z'))
    expect(result.map(r => r.month)).toEqual(['2026-11', '2026-12', '2027-01'])
  })

  it('drops rows older than the window', () => {
    const result = fillMonths([{ month: '2025-01', total: 50 }], 2, now)
    expect(result.every(r => r.total === 0)).toBe(true)
  })

  it('coerces totals that Postgres returns as strings', () => {
    const rows = [{ month: '2026-12', total: '42' as unknown as number }]
    expect(fillMonths(rows, 1, now)).toEqual([{ month: '2026-12', total: 42 }])
  })
})
