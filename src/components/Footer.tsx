import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="mt-16 pt-6 border-t text-sm flex flex-wrap items-center justify-between gap-2" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
      <p>{t('footer.built_by')}</p>
      <a
        href="https://github.com/itsjulius29/subtrack"
        target="_blank"
        rel="noopener noreferrer"
        className="underline"
        style={{ color: 'var(--accent)' }}
      >
        {t('footer.source')}
      </a>
    </footer>
  )
}
