import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../test/test-utils'
import { SubscriptionList } from './SubscriptionList'

describe('SubscriptionList', () => {
  it('renders the empty state when there are no subscriptions', () => {
    renderWithProviders(<SubscriptionList subscriptions={[]} onEdit={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText(/no subscriptions found/i)).toBeInTheDocument()
  })
})
