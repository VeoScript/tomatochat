import type { GetServerSidePropsContext } from 'next'
import type { NextApiRequest } from 'next'
import { fromNodeHeaders } from 'better-auth/node'
import { auth } from './auth'

type RequestLike = NextApiRequest | GetServerSidePropsContext['req'] | { req: NextApiRequest }

export async function getSession(request: RequestLike) {
  const nodeRequest = 'req' in request ? request.req : request

  return auth.api.getSession({
    headers: fromNodeHeaders(nodeRequest.headers)
  })
}

export async function getProviders() {
  return {
    google: {
      id: 'google',
      name: 'Google',
      type: 'oauth'
    }
  } as const
}
