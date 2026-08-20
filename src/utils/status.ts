import type { RenewalStatus } from '../types'

export const statusStyles: Record<RenewalStatus, { fg: string; bg: string }> = {
  active: { fg: 'var(--ok)', bg: 'var(--ok-soft)' },
  expiring_soon: { fg: 'var(--warn)', bg: 'var(--warn-soft)' },
  overdue: { fg: 'var(--danger)', bg: 'var(--danger-soft)' },
}
