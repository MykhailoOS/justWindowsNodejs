import type { User } from '@prisma/client'

interface AuthUser {
  id: string
  email: string
  displayName: string
  role: string
  isEmailVerified: boolean
  profile: any
}

export const useAuth = () => {
  const user = useState<AuthUser | null>('auth:user', () => null)
  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN' || user.value?.role === 'MODERATOR')

  const login = async (email: string, password: string) => {
    const { data, error } = await useFetch('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })

    if (error.value) {
      throw new Error(error.value.data?.message || 'Login failed')
    }

    if (data.value) {
      user.value = data.value.user
    }

    return data.value
  }

  const register = async (email: string, password: string, displayName: string) => {
    const { data, error } = await useFetch('/api/auth/register', {
      method: 'POST',
      body: { email, password, displayName },
    })

    if (error.value) {
      throw new Error(error.value.data?.message || 'Registration failed')
    }

    if (data.value) {
      user.value = data.value.user
    }

    return data.value
  }

  const logout = async () => {
    await useFetch('/api/auth/logout', {
      method: 'POST',
    })

    user.value = null
    await navigateTo('/')
  }

  const fetchUser = async () => {
    const { data, error } = await useFetch('/api/auth/me')

    if (!error.value && data.value) {
      user.value = data.value as AuthUser
    }

    return data.value
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    fetchUser,
  }
}
