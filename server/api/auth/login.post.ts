import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { verifyPassword } from '~/server/utils/hash'
import { signAccessToken, signRefreshToken } from '~/server/utils/jwt'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const validation = loginSchema.safeParse(body)
  if (!validation.success) {
    throw createError({
      statusCode: 400,
      message: 'Validation error',
      data: validation.error.errors,
    })
  }

  const { email, password } = validation.data

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      profile: true,
    },
  })

  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'Invalid credentials',
    })
  }

  if (user.isBanned) {
    throw createError({
      statusCode: 403,
      message: 'Account is banned',
    })
  }

  const isValidPassword = await verifyPassword(password, user.passwordHash)
  if (!isValidPassword) {
    throw createError({
      statusCode: 401,
      message: 'Invalid credentials',
    })
  }

  const accessToken = signAccessToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  })

  const refreshToken = signRefreshToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  })

  setCookie(event, 'access_token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 15,
  })

  setCookie(event, 'refresh_token', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  })

  await prisma.userProfile.update({
    where: { userId: user.id },
    data: { lastSeenAt: new Date() },
  })

  return {
    user: {
      id: user.id.toString(),
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      profile: user.profile,
    },
    accessToken,
    refreshToken,
  }
})
