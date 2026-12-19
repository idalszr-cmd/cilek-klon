export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()

  watch(
    () => auth.user?.uid,
    (uid) => {
      if (uid) {
        cart.load(uid)
        favorites.load(uid)
      } else {
        cart.reset()
        favorites.reset()
      }
    },
    { immediate: true },
  )
})
