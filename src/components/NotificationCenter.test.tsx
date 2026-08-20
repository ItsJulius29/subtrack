import { describe, expect, it } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { renderWithProviders } from '../test/test-utils'
import { NotificationCenter } from './NotificationCenter'
import type { Subscription } from '../types'

function makeSub(overrides: Partial<Subscription>): Subscription {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    name: 'Sub',
    category: 'other',
    cost: 10,
    currency: 'USD',
    billingCycle: 'monthly',
    renewalDate: new Date().toISOString().slice(0, 10),
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}

describe('NotificationCenter', () => {
  it('shows no badge when nothing is expiring', () => {
    const future = new Date()
    future.setDate(future.getDate() + 30)
    renderWithProviders(
      <NotificationCenter subscriptions={[makeSub({ name: 'Far Away', renewalDate: future.toISOString().slice(0, 10) })]} />,
    )
    expect(screen.queryByText('1')).not.toBeInTheDocument()
  })

  it('lists an alert for a subscription expiring soon', () => {
    renderWithProviders(<NotificationCenter subscriptions={[makeSub({ name: 'Netflix' })]} />)
    fireEvent.click(screen.getByRole('button', { name: /notifications/i }))
    expect(screen.getByText(/Netflix/)).toBeInTheDocument()
  })

  it('shows the empty message when there are no alerts', () => {
    renderWithProviders(<NotificationCenter subscriptions={[]} />)
    fireEvent.click(screen.getByRole('button', { name: /notifications/i }))
    expect(screen.getByText(/no pending notifications/i)).toBeInTheDocument()
  })
})
