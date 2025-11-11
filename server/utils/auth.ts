import type { H3Event } from 'h3'
import { verifyAccessToken } from './jwt'

export interface AuthUser {
  userId: bigint
  email: string
  role: string
}

export const getUserFromEvent = async (event: H3Event): Promise<AuthUser | null> => {
  const authHeader = getHeader(event, 'authorization')
  const token = authHeader?.replace('Bearer ', '')

  if (!token) {
    const cookieToken = getCookie(event, 'access_token')
    if (!cookieToken) return null
    
    try {
      return verifyAccessToken(cookieToken)
    } catch (error) {
      return null
    }
  }

  try {
    return verifyAccessToken(token)
  } catch (error) {
    return null
  }
}

export const requireAuth = async (event: H3Event): Promise<AuthUser> => {
  const user = await getUserFromEvent(event)
  
  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized',
    })
  }

  return user
}

export const requireAdmin = async (event: H3Event): Promise<AuthUser> => {
  const user = await requireAuth(event)
  
  if (user.role !== 'ADMIN' && user.role !== 'MODERATOR') {
    throw createError({
      statusCode: 403,
      message: 'Forbidden',
    })
  }

  return user
}
