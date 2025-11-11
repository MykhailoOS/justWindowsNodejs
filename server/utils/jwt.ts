import jwt from 'jsonwebtoken'

export interface JWTPayload {
  userId: bigint
  email: string
  role: string
}

export const signAccessToken = (payload: JWTPayload): string => {
  const config = useRuntimeConfig()
  return jwt.sign(
    { userId: payload.userId.toString(), email: payload.email, role: payload.role },
    config.jwtAccessSecret,
    { expiresIn: config.jwtAccessExpiresIn }
  )
}

export const signRefreshToken = (payload: JWTPayload): string => {
  const config = useRuntimeConfig()
  return jwt.sign(
    { userId: payload.userId.toString(), email: payload.email, role: payload.role },
    config.jwtRefreshSecret,
    { expiresIn: config.jwtRefreshExpiresIn }
  )
}

export const verifyAccessToken = (token: string): JWTPayload => {
  const config = useRuntimeConfig()
  const decoded = jwt.verify(token, config.jwtAccessSecret) as any
  return {
    userId: BigInt(decoded.userId),
    email: decoded.email,
    role: decoded.role,
  }
}

export const verifyRefreshToken = (token: string): JWTPayload => {
  const config = useRuntimeConfig()
  const decoded = jwt.verify(token, config.jwtRefreshSecret) as any
  return {
    userId: BigInt(decoded.userId),
    email: decoded.email,
    role: decoded.role,
  }
}
