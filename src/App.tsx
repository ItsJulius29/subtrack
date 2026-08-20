import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Header } from './components/Header'
import { SummaryCards } from './components/SummaryCards'
import { FilterBar, type Filters } from './components/FilterBar'
import { SubscriptionList } from './components/SubscriptionList'
import { SubscriptionForm } from './components/SubscriptionForm'
import { Footer } from './components/Footer'
import { useTheme } from './hooks/useTheme'
import {
  useCreateSubscription,
  useDeleteSubscription,
  useSubscriptions,
  useUpdateSubscription,
} from './hooks/useSubscriptions'
import type { Subscription, SubscriptionInput } from './types'
import { renewalStatus } from './utils/date'

const INITIAL_FILTERS: Filters = { search: '', category: 'all', status: 'all' }

export default function App() {
  const { t } = useTranslation()
  const { theme, toggle: toggleTheme } = useTheme()

  const { data: subscriptions = [], isLoading, isError } = useSubscriptions()
  const createMutation = useCreateSubscription()
  const updateMutation = useUpdateSubscription()
  const deleteMutation = useDeleteSubscription()

  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS)
  const [editing, setEditing] = useState<Subscription | 'new' | null>(null)

  const filtered = useMemo(() => {
    return subscriptions.filter((s) => {
      if (filters.search && !s.name.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.category !== 'all' && s.category !== filters.category) return false
      if (filters.status !== 'all' && renewalStatus(s.renewalDate) !== filters.status) return false
      return true
    })
  }, [subscriptions, filters])

  const handleSubmit = async (input: SubscriptionInput) => {
    if (editing && editing !== 'new') {
      await updateMutation.mutateAsync({ id: editing.id, input })
    } else {
      await createMutation.mutateAsync(input)
    }
    setEditing(null)
  }

  const handleDelete = (subscription: Subscription) => {
    if (window.confirm(t('actions.confirm_delete', { name: subscription.name }))) {
      deleteMutation.mutate(subscription.id)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Header subscriptions={subscriptions} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex flex-col gap-8">
        <SummaryCards subscriptions={subscriptions} />

        <FilterBar filters={filters} onChange={setFilters} onAdd={() => setEditing('new')} />

        {isLoading && (
          <p className="text-sm text-center py-12" style={{ color: 'var(--muted)' }}>
            {t('loading')}
          </p>
        )}

        {isError && (
          <p role="alert" className="text-sm text-center py-12" style={{ color: 'var(--danger)' }}>
            {t('error.generic')}
          </p>
        )}

        {!isLoading && !isError && (
          <SubscriptionList subscriptions={filtered} onEdit={(s) => setEditing(s)} onDelete={handleDelete} />
        )}
      </main>

      <Footer />

      {editing && (
        <SubscriptionForm
          initial={editing === 'new' ? undefined : editing}
          onSubmit={handleSubmit}
          onClose={() => setEditing(null)}
          isSaving={createMutation.isPending || updateMutation.isPending}
        />
      )}
    </div>
  )
}
