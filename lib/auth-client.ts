import { createAuthClient } from 'better-auth/react'

const client = createAuthClient({
  baseURL: typeof window === 'undefined' ? undefined : window.location.origin,
  fetchOptions: {
    credentials: 'include'
  }
})

export const authClient = client
export const signIn = (provider: string) => client.signIn.social({
  provider,
  callbackURL: '/'
})
export const signOut = () => client.signOut()

export function useSession() {
  const result = client.useSession()

  return {
    data: result.data
      ? {
          user: result.data.user,
          expires: result.data.session.expiresAt.toISOString()
        }
      : null,
    status: result.isPending
      ? 'loading'
      : result.data
        ? 'authenticated'
        : 'unauthenticated',
    error: result.error
  } as const
}
