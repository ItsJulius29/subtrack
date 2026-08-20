import { beforeEach, describe, expect, it } from 'vitest'
import { repository } from './repository'
import type { SubscriptionInput } from '../types'

const baseInput: SubscriptionInput = {
  name: 'Test Sub',
  category: 'software',
  cost: 9.99,
  currency: 'USD',
  billingCycle: 'monthly',
  renewalDate: '2026-12-01',
  notes: '',
}

describe('repository', () => {
  beforeEach(async () => {
    await repository.reset()
  })

  it('seeds demo data on first read', async () => {
    const items = await repository.list()
    expect(items.length).toBeGreaterThan(0)
  })

  it('creates a subscription and persists it', async () => {
    await repository.reset()
    localStorage.setItem('subtrack:subscriptions', JSON.stringify([]))
    const created = await repository.create(baseInput)
    expect(created.id).toBeTruthy()
    expect(created.name).toBe('Test Sub')

    const items = await repository.list()
    expect(items).toHaveLength(1)
  })

  it('rejects a subscription with an empty name', async () => {
    await expect(repository.create({ ...baseInput, name: '  ' })).rejects.toThrow()
  })

  it('rejects a subscription with a non-positive cost', async () => {
    await expect(repository.create({ ...baseInput, cost: 0 })).rejects.toThrow()
  })

  it('updates an existing subscription', async () => {
    localStorage.setItem('subtrack:subscriptions', JSON.stringify([]))
    const created = await repository.create(baseInput)
    const updated = await repository.update(created.id, { ...baseInput, name: 'Renamed' })
    expect(updated.name).toBe('Renamed')
    expect(updated.id).toBe(created.id)
  })

  it('throws when updating a subscription that does not exist', async () => {
    await expect(repository.update('missing-id', baseInput)).rejects.toThrow()
  })

  it('removes a subscription', async () => {
    localStorage.setItem('subtrack:subscriptions', JSON.stringify([]))
    const created = await repository.create(baseInput)
    await repository.remove(created.id)
    const items = await repository.list()
    expect(items.find((s) => s.id === created.id)).toBeUndefined()
  })

  it('returns subscriptions sorted by renewal date', async () => {
    localStorage.setItem('subtrack:subscriptions', JSON.stringify([]))
    await repository.create({ ...baseInput, name: 'Later', renewalDate: '2026-12-31' })
    await repository.create({ ...baseInput, name: 'Sooner', renewalDate: '2026-01-01' })
    const items = await repository.list()
    expect(items[0].name).toBe('Sooner')
    expect(items[1].name).toBe('Later')
  })
})
