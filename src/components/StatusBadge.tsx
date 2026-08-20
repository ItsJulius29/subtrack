import { useTranslation } from 'react-i18next'
import type { RenewalStatus } from '../types'
import { statusStyles } from '../utils/status'

export function StatusBadge({ status }: { status: RenewalStatus }) {
  const { t } = useTranslation()
  const style = statusStyles[status]
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ color: style.fg, background: style.bg }}
    >
      {t(`status.${status}`)}
    </span>
  )
}
