import { describe, expect, it } from 'vitest'
import { expenseSchema } from '@/types/schema'

describe('expenseSchema', () => {
  it('parses a FormData-style string amount into a number', () => {
    const result = expenseSchema.parse({ title: 'Coffee', amount: ' 18 ' })
    expect(result).toEqual({ title: 'Coffee', amount: 18 })
  })

  it('accepts a numeric amount from the client form', () => {
    expect(expenseSchema.parse({ title: 'Rent', amount: 950 }).amount).toBe(950)
  })

  it.each([
    ['an empty title', { title: '', amount: 10 }, 'Title is required'],
    ['an empty amount', { title: 'Gym', amount: '' }, 'Amount is required'],
    ['a negative amount', { title: 'Gym', amount: -5 }, 'Amount must be > 0'],
    ['a fractional amount', { title: 'Gym', amount: 4.5 }, 'Amount must be an integer']
  ])('rejects %s', (_, input, message) => {
    const result = expenseSchema.safeParse(input)
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].message).toBe(message)
  })
})
