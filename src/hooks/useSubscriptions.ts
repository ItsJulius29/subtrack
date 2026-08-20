import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { repository } from '../lib/repository'
import type { SubscriptionInput } from '../types'

const QUERY_KEY = ['subscriptions']

export function useSubscriptions() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: repository.list,
  })
}

export function useCreateSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: SubscriptionInput) => repository.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useUpdateSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: SubscriptionInput }) => repository.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useDeleteSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => repository.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}
