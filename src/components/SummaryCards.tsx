import { useTranslation } from 'react-i18next'
import type { Subscription } from '../types'
import { renewalStatus } from '../utils/date'
import { formatMoney, toMonthlyCost } from '../utils/currency'

export function SummaryCards({ subscriptions }: { subscriptions: Subscription[] }) {
  const { t, i18n } = useTranslation()

  const active = subscriptions.filter((s) => renewalStatus(s.renewalDate) === 'active').length
  const expiringSoon = subscriptions.filter((s) => renewalStatus(s.renewalDate) === 'expiring_soon').length
  const overdue = subscriptions.filter((s) => renewalStatus(s.renewalDate) === 'overdue').length

  // Suma en PEN asumiendo una única moneda dominante para el estimado;
  // en un dashboard real esto vendría de un servicio de tasas de cambio.
  const monthlySpend = subscriptions
    .filter((s) => s.currency === 'PEN')
    .reduce((sum, s) => sum + toMonthlyCost(s.cost, s.billingCycle), 0)

  const cards = [
    { key: 'active', value: active, tone: 'ok' as const },
    { key: 'expiring_soon', value: expiringSoon, tone: 'warn' as const },
    { key: 'overdue', value: overdue, tone: 'danger' as const },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="rounded-2xl p-5 border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
        >
          <p className="text-sm mb-2" style={{ color: 'var(--muted)' }}>
            {t(`summary.${card.key}`)}
          </p>
          <p
            className="text-3xl font-semibold"
            style={{ color: card.tone === 'ok' ? 'var(--ok)' : card.tone === 'warn' ? 'var(--warn)' : 'var(--danger)' }}
          >
            {card.value}
          </p>
        </div>
      ))}
      <div
        className="rounded-2xl p-5 border"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
      >
        <p className="text-sm mb-2" style={{ color: 'var(--muted)' }}>
          {t('summary.monthly_spend')}
        </p>
        <p className="text-3xl font-semibold" style={{ color: 'var(--text)' }}>
          {formatMoney(monthlySpend, 'PEN', i18n.language)}
        </p>
      </div>
    </div>
  )
}
