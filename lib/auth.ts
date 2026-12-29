import { betterAuth } from 'better-auth'
import { prismaAdapter } from '@better-auth/prisma-adapter'
import prisma from './Prisma'

const secret = process.env.BETTER_AUTH_SECRET

if (!secret) {
  throw new Error('BETTER_AUTH_SECRET must be configured')
}

export const auth = betterAuth({
  secret,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [
    process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
    'http://localhost:3000',
    'http://localhost:8787',
    'http://localhost:8788',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:8787',
    'http://127.0.0.1:8788',
    'https://tomatochat.jeromevillaruel1998.workers.dev',
    'https://tomatochat.jeromevillaruel.com'
  ],
  advanced: {
    useSecureCookies: process.env.BETTER_AUTH_URL?.startsWith('https://') ?? false
  },
  account: {
    // Keep the OAuth state in an encrypted, signed cookie instead of writing it
    // to D1 before redirecting to Google. This avoids a remote D1 write during
    // the initial OAuth request while preserving state validation on callback.
    storeStateStrategy: 'cookie'
  },
  database: prismaAdapter(prisma, {
    provider: 'sqlite'
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ''
    }
  },
  pages: {
    signIn: '/login'
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24
  }
})
