import { describe, expect, it } from 'vitest'
import { daysUntil, renewalStatus } from './date'

describe('daysUntil', () => {
  const from = new Date('2026-08-20T12:00:00')

  it('returns 0 for today', () => {
    expect(daysUntil('2026-08-20', from)).toBe(0)
  })

  it('returns a positive count for a future date', () => {
    expect(daysUntil('2026-08-27', from)).toBe(7)
  })

  it('returns a negative count for a past date', () => {
    expect(daysUntil('2026-08-15', from)).toBe(-5)
  })
})

describe('renewalStatus', () => {
  const from = new Date('2026-08-20T12:00:00')

  it('is overdue for dates in the past', () => {
    expect(renewalStatus('2026-08-19', from)).toBe('overdue')
  })

  it('is expiring_soon within the 7-day threshold, inclusive', () => {
    expect(renewalStatus('2026-08-20', from)).toBe('expiring_soon')
    expect(renewalStatus('2026-08-27', from)).toBe('expiring_soon')
  })

  it('is active beyond the threshold', () => {
    expect(renewalStatus('2026-08-28', from)).toBe('active')
  })
})
