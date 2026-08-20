import type { Subscription } from '../types'
import { SubscriptionCard } from './SubscriptionCard'
import { EmptyState } from './EmptyState'

type Props = {
  subscriptions: Subscription[]
  onEdit: (subscription: Subscription) => void
  onDelete: (subscription: Subscription) => void
}

export function SubscriptionList({ subscriptions, onEdit, onDelete }: Props) {
  if (subscriptions.length === 0) return <EmptyState />

  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {subscriptions.map((s) => (
        <SubscriptionCard key={s.id} subscription={s} onEdit={() => onEdit(s)} onDelete={() => onDelete(s)} />
      ))}
    </ul>
  )
}
