import type { RenewalStatus } from '../types'

const DAY_MS = 1000 * 60 * 60 * 24
export const EXPIRING_SOON_THRESHOLD_DAYS = 7

export function daysUntil(isoDate: string, from: Date = new Date()): number {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const target = new Date(isoDate + 'T00:00:00')
  return Math.round((target.getTime() - today.getTime()) / DAY_MS)
}

export function renewalStatus(isoDate: string, from?: Date): RenewalStatus {
  const days = daysUntil(isoDate, from)
  if (days < 0) return 'overdue'
  if (days <= EXPIRING_SOON_THRESHOLD_DAYS) return 'expiring_soon'
  return 'active'
}

export function formatDate(isoDate: string, locale: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
