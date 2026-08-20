import { useTranslation } from 'react-i18next'
import type { Subscription } from '../types'
import { daysUntil, formatDate, renewalStatus } from '../utils/date'
import { formatMoney } from '../utils/currency'
import { StatusBadge } from './StatusBadge'

type Props = {
  subscription: Subscription
  onEdit: () => void
  onDelete: () => void
}

export function SubscriptionCard({ subscription, onEdit, onDelete }: Props) {
  const { t, i18n } = useTranslation()
  const status = renewalStatus(subscription.renewalDate)
  const days = daysUntil(subscription.renewalDate)

  const renewalLabel =
    days === 0
      ? t('list.renews_today')
      : days > 0
        ? t('list.renews_in_days', { count: days })
        : t('list.overdue_by_days', { count: Math.abs(days) })

  return (
    <li
      className="rounded-2xl p-5 border flex flex-col gap-3"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold" style={{ color: 'var(--text)' }}>
            {subscription.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            {t(`category.${subscription.category}`)} · {t(`cycle.${subscription.billingCycle}`)}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          {formatMoney(subscription.cost, subscription.currency, i18n.language)}
        </span>
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          {formatDate(subscription.renewalDate, i18n.language)}
        </span>
      </div>

      <p className="text-sm font-medium" style={{ color: 'var(--muted)' }}>
        {renewalLabel}
      </p>

      {subscription.notes && (
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          {subscription.notes}
        </p>
      )}

      <div className="flex gap-2 mt-auto pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        <button
          onClick={onEdit}
          className="text-sm px-3 py-1.5 rounded-lg border"
          style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          {t('actions.edit')}
        </button>
        <button
          onClick={onDelete}
          className="text-sm px-3 py-1.5 rounded-lg border"
          style={{ borderColor: 'var(--border)', color: 'var(--danger)' }}
        >
          {t('actions.delete')}
        </button>
      </div>
    </li>
  )
}
