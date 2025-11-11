import { requireAdmin } from '~/server/utils/auth'
import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

  const [totalItems, weekDownloads, newUsers, pendingComments] = await Promise.all([
    prisma.item.count({
      where: { isPublished: true },
    }),
    prisma.downloadLog.count({
      where: {
        createdAt: { gte: weekAgo },
      },
    }),
    prisma.user.count({
      where: {
        createdAt: { gte: weekAgo },
      },
    }),
    prisma.comment.count({
      where: {
        isDeleted: false,
      },
    }),
  ])

  return {
    totalItems,
    weekDownloads,
    newUsers,
    pendingComments,
  }
})
