import { getCloudflareContext } from '@opennextjs/cloudflare'
import { PrismaD1 } from '@prisma/adapter-d1'
import { PrismaClient } from '@prisma/client'

type D1Database = ConstructorParameters<typeof PrismaD1>[0]

type CloudflareContext = {
  env: {
    DB: D1Database
  }
}

let client: PrismaClient | undefined
let clientDatabase: D1Database | undefined

async function getClient(): Promise<PrismaClient> {
  const context = (await getCloudflareContext({ async: true })) as unknown as CloudflareContext
  const database = context.env.DB

  if (!client || clientDatabase !== database) {
    client = new PrismaClient({ adapter: new PrismaD1(database) })
    clientDatabase = database
  }

  return client
}

type PrismaMethod = (...args: readonly unknown[]) => Promise<unknown>

const prisma = new Proxy({} as PrismaClient, {
  get(_target, model: string | symbol) {
    if (typeof model !== 'string') return undefined

    return new Proxy(
      {},
      {
        get(_delegate, method: string | symbol) {
          if (typeof method !== 'string') return undefined

          return async (...args: readonly unknown[]) => {
            const databaseClient = await getClient()
            const delegate = (databaseClient as unknown as Record<string, Record<string, unknown>>)[
              model
            ]
            const operation = delegate?.[method] as PrismaMethod | undefined

            if (!operation) {
              throw new Error(`Unknown Prisma operation: ${model}.${method}`)
            }

            return Reflect.apply(operation, delegate, [...args])
          }
        }
      }
    )
  }
})

export default prisma
