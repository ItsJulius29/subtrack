import type { Subscription, SubscriptionInput } from '../types'

const STORAGE_KEY = 'subtrack:subscriptions'
const SIMULATED_LATENCY_MS = import.meta.env.MODE === 'test' ? 0 : 350

function delay<T>(value: T, ms = SIMULATED_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

function read(): Subscription[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return seed()
  try {
    return JSON.parse(raw) as Subscription[]
  } catch {
    return []
  }
}

function write(items: Subscription[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

function seed(): Subscription[] {
  const today = new Date()
  const iso = (offsetDays: number) => {
    const d = new Date(today)
    d.setDate(d.getDate() + offsetDays)
    return d.toISOString().slice(0, 10)
  }
  const now = new Date().toISOString()
  const items: Subscription[] = [
    {
      id: crypto.randomUUID(),
      name: 'Netflix',
      category: 'streaming',
      cost: 44.9,
      currency: 'PEN',
      billingCycle: 'monthly',
      renewalDate: iso(3),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'GitHub Copilot',
      category: 'software',
      cost: 10,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: iso(21),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'Spotify',
      category: 'music',
      cost: 19.9,
      currency: 'PEN',
      billingCycle: 'monthly',
      renewalDate: iso(-2),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'iCloud+',
      category: 'cloud',
      cost: 0.99,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: iso(15),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      name: 'PlayStation Plus',
      category: 'gaming',
      cost: 219,
      currency: 'PEN',
      billingCycle: 'yearly',
      renewalDate: iso(60),
      createdAt: now,
      updatedAt: now,
    },
  ]
  write(items)
  return items
}

function validate(input: SubscriptionInput): void {
  if (!input.name.trim()) throw new Error('validation.name_required')
  if (input.cost <= 0) throw new Error('validation.cost_positive')
  if (!input.renewalDate) throw new Error('validation.date_required')
}

export const repository = {
  async list(): Promise<Subscription[]> {
    const items = read()
    return delay([...items].sort((a, b) => a.renewalDate.localeCompare(b.renewalDate)))
  },

  async create(input: SubscriptionInput): Promise<Subscription> {
    validate(input)
    const now = new Date().toISOString()
    const item: Subscription = { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now }
    const items = read()
    write([...items, item])
    return delay(item)
  },

  async update(id: string, input: SubscriptionInput): Promise<Subscription> {
    validate(input)
    const items = read()
    const existing = items.find((s) => s.id === id)
    if (!existing) throw new Error('validation.not_found')
    const updated: Subscription = { ...existing, ...input, updatedAt: new Date().toISOString() }
    write(items.map((s) => (s.id === id ? updated : s)))
    return delay(updated)
  },

  async remove(id: string): Promise<void> {
    const items = read()
    write(items.filter((s) => s.id !== id))
    return delay(undefined)
  },

  async reset(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY)
    return delay(undefined)
  },
}
