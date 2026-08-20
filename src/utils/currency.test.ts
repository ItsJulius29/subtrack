import { describe, expect, it } from 'vitest'
import { toMonthlyCost } from './currency'

describe('toMonthlyCost', () => {
  it('leaves monthly costs unchanged', () => {
    expect(toMonthlyCost(30, 'monthly')).toBe(30)
  })

  it('divides yearly costs by 12', () => {
    expect(toMonthlyCost(120, 'yearly')).toBeCloseTo(10)
  })

  it('multiplies weekly costs by ~4.345', () => {
    expect(toMonthlyCost(10, 'weekly')).toBeCloseTo(43.45, 1)
  })
})
