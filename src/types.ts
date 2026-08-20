export type BillingCycle = 'weekly' | 'monthly' | 'yearly'

export type Currency = 'PEN' | 'USD' | 'EUR'

export type Category =
  | 'streaming'
  | 'software'
  | 'gaming'
  | 'music'
  | 'cloud'
  | 'fitness'
  | 'other'

export type Subscription = {
  id: string
  name: string
  category: Category
  cost: number
  currency: Currency
  billingCycle: BillingCycle
  renewalDate: string // ISO date (yyyy-mm-dd)
  notes?: string
  createdAt: string
  updatedAt: string
}

export type SubscriptionInput = Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>

export type RenewalStatus = 'active' | 'expiring_soon' | 'overdue'
