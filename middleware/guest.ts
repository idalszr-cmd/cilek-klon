export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await waitForAuth()

  const auth = useAuthStore()
  if (auth.isLoggedIn) {
    return navigateTo('/hesap')
  }
})
