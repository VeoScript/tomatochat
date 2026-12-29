import '../styles/tailwind.css'
import NextJSProgress from '../utils/NextJSProgress'
import type { AppProps } from 'next/app'
import { ThemeProvider } from 'next-themes'
import { MutationCache, QueryClient, QueryClientProvider } from '../lib/reactQueryCompat'

const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _context, mutation) => {
      if (mutation.options.meta?.skipGlobalInvalidation === true) return
      void queryClient.invalidateQueries()
    }
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1
    }
  }
})

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class">
        <NextJSProgress />
        <Component {...pageProps} />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default MyApp
