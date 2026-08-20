import { useTranslation } from 'react-i18next'
import type { Category, RenewalStatus } from '../types'

const CATEGORIES: Category[] = ['streaming', 'software', 'gaming', 'music', 'cloud', 'fitness', 'other']
const STATUSES: RenewalStatus[] = ['active', 'expiring_soon', 'overdue']

export type Filters = {
  search: string
  category: Category | 'all'
  status: RenewalStatus | 'all'
}

type Props = {
  filters: Filters
  onChange: (filters: Filters) => void
  onAdd: () => void
}

export function FilterBar({ filters, onChange, onAdd }: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-wrap gap-3 items-center justify-between">
      <div className="flex flex-wrap gap-3 flex-1 min-w-0">
        <input
          type="search"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder={t('filters.search')}
          aria-label={t('filters.search')}
          className="min-w-[200px] flex-1 rounded-xl px-4 py-2.5 text-sm border outline-none"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
        />
        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value as Filters['category'] })}
          aria-label={t('filters.all_categories')}
          className="rounded-xl px-3 py-2.5 text-sm border outline-none"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          <option value="all">{t('filters.all_categories')}</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t(`category.${c}`)}
            </option>
          ))}
        </select>
        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as Filters['status'] })}
          aria-label={t('filters.all_status')}
          className="rounded-xl px-3 py-2.5 text-sm border outline-none"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          <option value="all">{t('filters.all_status')}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {t(`status.${s}`)}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={onAdd}
        className="rounded-xl px-4 py-2.5 text-sm font-medium text-white shrink-0"
        style={{ background: 'var(--accent)' }}
      >
        + {t('actions.add')}
      </button>
    </div>
  )
}
