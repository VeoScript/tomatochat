import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
  useInfiniteQuery as useTanstackInfiniteQuery,
  useMutation as useTanstackMutation,
  useQuery as useTanstackQuery,
  useQueryClient,
  type QueryKey,
  type UseInfiniteQueryOptions,
  type UseMutationOptions,
  type UseQueryOptions
} from '@tanstack/react-query'

type LegacyQueryOptions<TData, TSelected = TData> = Omit<
  UseQueryOptions<TData, Error, TSelected, QueryKey>,
  'queryKey' | 'queryFn'
>

type LegacyInfiniteQueryOptions<TData> = Partial<
  Omit<
    UseInfiniteQueryOptions<TData, Error, TData, QueryKey, string>,
    'queryKey' | 'queryFn' | 'initialPageParam'
  >
>

type LegacyPageContext = {
  pageParam?: string
}

export function useQuery<TData, TSelected = TData>(
  queryKey: QueryKey,
  queryFn: () => Promise<TData>,
  options?: LegacyQueryOptions<TData, TSelected>
) {
  return useTanstackQuery({
    queryKey,
    queryFn,
    ...options
  })
}

export function useInfiniteQuery<TData>(
  queryKey: QueryKey | string,
  queryFn: (context: LegacyPageContext) => Promise<TData>,
  options?: LegacyInfiniteQueryOptions<TData>
) {
  const normalizedKey: QueryKey = typeof queryKey === 'string' ? [queryKey] : queryKey

  return useTanstackInfiniteQuery({
    queryKey: normalizedKey,
    queryFn: ({ pageParam }) => queryFn({ pageParam }),
    initialPageParam: '',
    ...options
  } as UseInfiniteQueryOptions<TData, Error, TData, QueryKey, string>)
}

export function useMutation<TData = unknown, TVariables = void, TContext = unknown>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: UseMutationOptions<TData, Error, TVariables, TContext>
) {
  return useTanstackMutation({ mutationFn, ...options })
}

export { MutationCache, QueryClient, QueryClientProvider, useQueryClient }
