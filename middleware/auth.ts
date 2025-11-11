export default defineNuxtRouteMiddleware(async (to, from) => {
  const { isAuthenticated, fetchUser } = useAuth()

  if (!isAuthenticated.value) {
    try {
      await fetchUser()
    } catch (error) {
      return navigateTo('/auth/login')
    }
  }
})
