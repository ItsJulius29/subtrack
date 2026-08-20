import type { BillingCycle, Currency } from '../types'

const WEEKS_PER_MONTH = 4.345

export function toMonthlyCost(cost: number, cycle: BillingCycle): number {
  if (cycle === 'weekly') return cost * WEEKS_PER_MONTH
  if (cycle === 'yearly') return cost / 12
  return cost
}

export function formatMoney(amount: number, currency: Currency, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}
