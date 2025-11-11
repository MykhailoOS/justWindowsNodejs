import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { hashPassword } from '~/server/utils/hash'
import { signAccessToken, signRefreshToken } from '~/server/utils/jwt'

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().min(2).max(100),
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const validation = registerSchema.safeParse(body)
  if (!validation.success) {
    throw createError({
      statusCode: 400,
      message: 'Validation error',
      data: validation.error.errors,
    })
  }

  const { email, password, displayName } = validation.data

  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    throw createError({
      statusCode: 409,
      message: 'User already exists',
    })
  }

  const passwordHash = await hashPassword(password)

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      displayName,
      profile: {
        create: {},
      },
    },
    select: {
      id: true,
      email: true,
      displayName: true,
      role: true,
      createdAt: true,
    },
  })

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

  return {
    user: {
      ...user,
      id: user.id.toString(),
    },
    accessToken,
    refreshToken,
  }
})
