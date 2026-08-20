import { describe, expect, it, vi } from 'vitest'
import { screen, fireEvent, waitFor } from '@testing-library/react'
import { renderWithProviders } from '../test/test-utils'
import { SubscriptionForm } from './SubscriptionForm'

describe('SubscriptionForm', () => {
  it('blocks submit and shows an error when the name is empty', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<SubscriptionForm onSubmit={onSubmit} onClose={() => {}} isSaving={false} />)

    fireEvent.change(screen.getByLabelText(/cost/i), { target: { value: '10' } })
    fireEvent.click(screen.getByRole('button', { name: /add/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/name is required/i)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('blocks submit when the cost is not positive', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<SubscriptionForm onSubmit={onSubmit} onClose={() => {}} isSaving={false} />)

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: 'Disney+' } })
    fireEvent.change(screen.getByLabelText(/cost/i), { target: { value: '0' } })
    fireEvent.click(screen.getByRole('button', { name: /add/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/greater than 0/i)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits valid input', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(<SubscriptionForm onSubmit={onSubmit} onClose={() => {}} isSaving={false} />)

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: 'Disney+' } })
    fireEvent.change(screen.getByLabelText(/cost/i), { target: { value: '25' } })
    fireEvent.click(screen.getByRole('button', { name: /add/i }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ name: 'Disney+', cost: 25 })
  })

  it('closes when Escape is pressed', () => {
    const onClose = vi.fn()
    renderWithProviders(<SubscriptionForm onSubmit={vi.fn()} onClose={onClose} isSaving={false} />)

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })
})
