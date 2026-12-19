export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await waitForAuth()
  await nextTick()

  const cart = useCartStore()
  while (cart.loading) {
    await new Promise((resolve) => setTimeout(resolve, 50))
  }

  if (cart.count === 0) {
    return navigateTo('/sepet')
  }
})
