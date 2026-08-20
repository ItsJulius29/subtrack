import { useTranslation } from 'react-i18next'

export function EmptyState() {
  const { t } = useTranslation()
  return (
    <div
      className="rounded-2xl border border-dashed p-12 text-center"
      style={{ borderColor: 'var(--border)' }}
    >
      <p className="font-medium" style={{ color: 'var(--text)' }}>
        {t('list.empty_title')}
      </p>
      <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
        {t('list.empty_body')}
      </p>
    </div>
  )
}
