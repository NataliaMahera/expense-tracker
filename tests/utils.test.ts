import { describe, expect, it } from 'vitest'
import { formatCurrencyWith } from '@/lib/utils'

describe('formatCurrencyWith', () => {
  it('formats USD with cents by default', () => {
    expect(formatCurrencyWith(1188, 'USD')).toBe('$1,188.00')
  })

  it('drops cents when asked, as the chart axis does', () => {
    expect(formatCurrencyWith(1200, 'USD', 0)).toBe('$1,200')
  })

  it('uses the locale that matches the currency', () => {
    expect(formatCurrencyWith(1200, 'EUR')).toMatch(/^1\.200,00\s€$/)
    expect(formatCurrencyWith(1200, 'PLN')).toMatch(/zł$/)
  })
})
