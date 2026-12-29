import type { NextApiRequest, NextApiResponse } from 'next'
import type { Prisma } from '@prisma/client'
import { getSession } from '../../../../../lib/auth-server'
import prisma from '../../../../../lib/Prisma'

export default async function handler(req: NextApiRequest,  res: NextApiResponse) {
  const session = await getSession({ req })

  if (!session) {
    res.status(401).json({ Error: 'UNAUTHENTICATED!' })
    return
  }
  
  const limit = 10
  const userId = typeof req.body.userId === 'string' ? req.body.userId : ''
  const cursor = typeof req.query.cursor === 'string' ? req.query.cursor : ''
  const where: Prisma.JoinedRoomWhereInput = { userId }

  if (cursor !== '') {
    const cursorRoom = await prisma.joinedRoom.findFirst({
      where: {
        id: cursor,
        userId
      },
      select: {
        createdAt: true
      }
    })

    if (!cursorRoom) {
      res.status(400).json({ Error: 'INVALID_CURSOR' })
      return
    }

    where.AND = [
      {
        OR: [
          { createdAt: { lt: cursorRoom.createdAt } },
          {
            createdAt: cursorRoom.createdAt,
            id: { lt: cursor }
          }
        ]
      }
    ]
  }

  const joined_rooms = await prisma.joinedRoom.findMany({
    where,
    select: {
      id: true,
      index: true,
      userId: true,
      seen: true,
      lastChat: true,
      lastChatType: true,
      lastSentUserName: true,
      lastSentDate: true,
      room: {
        select: {
          id: true,
          index: true,
          photo: true,
          name: true,
          slug: true,
          description: true,
          privacy: true,
          chats: {
            select: {
              id: true,
              roomSlug: true,
              userId: true
            }
          }
        }
      }
    },
    orderBy: [
      { createdAt: 'desc' },
      { id: 'desc' }
    ],
    take: limit,
  })

  res.status(200).json({
    joined_rooms,
    nextId:  joined_rooms.length === limit ? joined_rooms[limit - 1].id : undefined
  })
}
