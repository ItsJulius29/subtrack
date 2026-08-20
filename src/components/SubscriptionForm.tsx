import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { BillingCycle, Category, Currency, Subscription, SubscriptionInput } from '../types'

const CATEGORIES: Category[] = ['streaming', 'software', 'gaming', 'music', 'cloud', 'fitness', 'other']
const CYCLES: BillingCycle[] = ['weekly', 'monthly', 'yearly']
const CURRENCIES: Currency[] = ['PEN', 'USD', 'EUR']

type Props = {
  initial?: Subscription
  onSubmit: (input: SubscriptionInput) => Promise<void>
  onClose: () => void
  isSaving: boolean
}

function emptyForm(): SubscriptionInput {
  return {
    name: '',
    category: 'other',
    cost: 0,
    currency: 'PEN',
    billingCycle: 'monthly',
    renewalDate: new Date().toISOString().slice(0, 10),
    notes: '',
  }
}

export function SubscriptionForm({ initial, onSubmit, onClose, isSaving }: Props) {
  const { t } = useTranslation()
  const [form, setForm] = useState<SubscriptionInput>(initial ?? emptyForm())
  const [error, setError] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.name.trim()) return setError(t('form.error_name_required'))
    if (form.cost <= 0) return setError(t('form.error_cost_positive'))
    if (!form.renewalDate) return setError(t('form.error_date_required'))
    try {
      await onSubmit(form)
    } catch {
      setError(t('error.generic'))
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="subscription-form-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl p-6 border"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
      >
        <h2 id="subscription-form-title" className="text-lg font-semibold mb-4" style={{ color: 'var(--text)' }}>
          {initial ? t('form.edit_title') : t('form.add_title')}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label={t('form.name')} htmlFor="name">
            <input
              id="name"
              ref={nameRef}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input"
            />
          </Field>

          <Field label={t('form.category')} htmlFor="category">
            <select
              id="category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
              className="input"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(`category.${c}`)}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label={t('form.cost')} htmlFor="cost">
              <input
                id="cost"
                type="number"
                min={0}
                step="0.01"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
                className="input"
              />
            </Field>
            <Field label={t('form.currency')} htmlFor="currency">
              <select
                id="currency"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value as Currency })}
                className="input"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label={t('form.billing_cycle')} htmlFor="cycle">
              <select
                id="cycle"
                value={form.billingCycle}
                onChange={(e) => setForm({ ...form, billingCycle: e.target.value as BillingCycle })}
                className="input"
              >
                {CYCLES.map((c) => (
                  <option key={c} value={c}>
                    {t(`cycle.${c}`)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t('form.renewal_date')} htmlFor="renewalDate">
              <input
                id="renewalDate"
                type="date"
                value={form.renewalDate}
                onChange={(e) => setForm({ ...form, renewalDate: e.target.value })}
                className="input"
              />
            </Field>
          </div>

          <Field label={t('form.notes')} htmlFor="notes">
            <textarea
              id="notes"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="input resize-none"
            />
          </Field>

          {error && (
            <p role="alert" className="text-sm" style={{ color: 'var(--danger)' }}>
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-sm px-4 py-2 rounded-lg border"
              style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
            >
              {t('form.cancel')}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="text-sm px-4 py-2 rounded-lg text-white font-medium disabled:opacity-60"
              style={{ background: 'var(--accent)' }}
            >
              {isSaving ? t('form.saving') : initial ? t('form.save') : t('form.add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5 text-sm">
      <span style={{ color: 'var(--muted)' }}>{label}</span>
      {children}
    </label>
  )
}
