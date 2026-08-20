import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Subscription } from '../types'
import { daysUntil, renewalStatus } from '../utils/date'

export function NotificationCenter({ subscriptions }: { subscriptions: Subscription[] }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const alerts = subscriptions
    .filter((s) => renewalStatus(s.renewalDate) !== 'active')
    .sort((a, b) => a.renewalDate.localeCompare(b.renewalDate))

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const messageFor = (s: Subscription) => {
    const days = daysUntil(s.renewalDate)
    if (days < 0) return t('notifications.overdue', { name: s.name })
    if (days === 0) return t('notifications.expiring_today', { name: s.name })
    return t('notifications.expiring_soon', { name: s.name, days })
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t('notifications.title')}
        aria-expanded={open}
        className="relative rounded-full w-10 h-10 flex items-center justify-center border"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <BellIcon />
        {alerts.length > 0 && (
          <span
            className="absolute -top-1 -right-1 rounded-full text-[10px] font-semibold w-4.5 h-4.5 min-w-4.5 flex items-center justify-center text-white"
            style={{ background: 'var(--danger)' }}
          >
            {alerts.length}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-72 rounded-2xl border p-2 z-40"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
        >
          <p className="text-xs font-semibold px-2 py-1.5" style={{ color: 'var(--muted)' }}>
            {t('notifications.title')}
          </p>
          {alerts.length === 0 ? (
            <p className="text-sm px-2 py-3" style={{ color: 'var(--muted)' }}>
              {t('notifications.empty')}
            </p>
          ) : (
            <ul className="flex flex-col">
              {alerts.map((s) => (
                <li key={s.id} className="text-sm px-2 py-2 rounded-lg" style={{ color: 'var(--text)' }}>
                  {messageFor(s)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text)' }}>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
