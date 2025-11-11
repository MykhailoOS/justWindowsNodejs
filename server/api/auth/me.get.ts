import { getUserFromEvent } from '~/server/utils/auth'
import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const authUser = await getUserFromEvent(event)

  if (!authUser) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized',
    })
  }

  const user = await prisma.user.findUnique({
    where: { id: authUser.userId },
    include: {
      profile: true,
    },
  })

  if (!user) {
    throw createError({
      statusCode: 404,
      message: 'User not found',
    })
  }

  return {
    id: user.id.toString(),
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    profile: user.profile,
  }
})
