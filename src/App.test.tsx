import { describe, expect, it, vi } from 'vitest'
import { screen, fireEvent, waitFor, within } from '@testing-library/react'
import { renderWithProviders } from './test/test-utils'
import App from './App'

describe('App', () => {
  it('renders the seeded subscriptions', async () => {
    renderWithProviders(<App />)
    expect(await screen.findByText('Netflix')).toBeInTheDocument()
    expect(screen.getByText('Spotify')).toBeInTheDocument()
  })

  it('filters the list by search text', async () => {
    renderWithProviders(<App />)
    await screen.findByText('Netflix')

    fireEvent.change(screen.getByPlaceholderText(/search subscription/i), {
      target: { value: 'spotify' },
    })

    expect(screen.getByText('Spotify')).toBeInTheDocument()
    expect(screen.queryByText('Netflix')).not.toBeInTheDocument()
  })

  it('adds a new subscription through the form', async () => {
    renderWithProviders(<App />)
    await screen.findByText('Netflix')

    fireEvent.click(screen.getByRole('button', { name: /add subscription/i }))

    const dialog = await screen.findByRole('dialog')
    fireEvent.change(within(dialog).getByLabelText(/^name$/i), { target: { value: 'HBO Max' } })
    fireEvent.change(within(dialog).getByLabelText(/cost/i), { target: { value: '29.9' } })
    fireEvent.click(within(dialog).getByRole('button', { name: /^add$/i }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(await screen.findByText('HBO Max')).toBeInTheDocument()
  })

  it('edits an existing subscription', async () => {
    renderWithProviders(<App />)
    await screen.findByText('Netflix')

    const card = screen.getByText('Netflix').closest('li')!
    fireEvent.click(within(card).getByRole('button', { name: /edit/i }))

    const dialog = await screen.findByRole('dialog')
    fireEvent.change(within(dialog).getByLabelText(/^name$/i), { target: { value: 'Netflix Premium' } })
    fireEvent.click(within(dialog).getByRole('button', { name: /^save$/i }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(await screen.findByText('Netflix Premium')).toBeInTheDocument()
    expect(screen.queryByText('Netflix')).not.toBeInTheDocument()
  })

  it('deletes a subscription after confirming', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderWithProviders(<App />)
    await screen.findByText('Netflix')

    const card = screen.getByText('Netflix').closest('li')!
    fireEvent.click(within(card).getByRole('button', { name: /delete/i }))

    await waitFor(() => expect(screen.queryByText('Netflix')).not.toBeInTheDocument())
  })

  it('keeps a subscription when delete is not confirmed', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderWithProviders(<App />)
    await screen.findByText('Netflix')

    const card = screen.getByText('Netflix').closest('li')!
    fireEvent.click(within(card).getByRole('button', { name: /delete/i }))

    expect(screen.getByText('Netflix')).toBeInTheDocument()
  })
})
