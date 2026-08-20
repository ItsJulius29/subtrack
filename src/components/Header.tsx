import { useTranslation } from 'react-i18next'
import type { Subscription } from '../types'
import { NotificationCenter } from './NotificationCenter'

type Props = {
  subscriptions: Subscription[]
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function Header({ subscriptions, theme, onToggleTheme }: Props) {
  const { t, i18n } = useTranslation()
  const otherLang = i18n.language === 'es' ? 'en' : 'es'

  return (
    <header className="flex items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
          {t('app.title')}
        </h1>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          {t('app.tagline')}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <NotificationCenter subscriptions={subscriptions} />
        <button
          onClick={() => i18n.changeLanguage(otherLang)}
          className="rounded-full w-10 h-10 flex items-center justify-center border text-xs font-semibold uppercase"
          style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)' }}
          aria-label="Toggle language"
        >
          {otherLang}
        </button>
        <button
          onClick={onToggleTheme}
          aria-label={t('theme.toggle')}
          className="rounded-full w-10 h-10 flex items-center justify-center border"
          style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)' }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  )
}
