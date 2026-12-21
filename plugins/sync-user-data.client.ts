export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const orders = useOrdersStore()
  const addresses = useAddressesStore()

  watch(
    () => auth.user?.uid,
    (uid) => {
      if (uid) {
        cart.load(uid)
        favorites.load(uid)
      } else {
        cart.reset()
        favorites.reset()
        orders.reset()
        addresses.reset()
      }
    },
    { immediate: true },
  )
})
