export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  await waitForAuth()

  const auth = useAuthStore()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  }
})
