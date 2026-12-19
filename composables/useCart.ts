import type { Product } from '~/types'

export const useCart = () => {
  const store = useCartStore()
  const toast = useToast()
  const { items, count, total, loading } = storeToRefs(store)

  const addProduct = async (product: Product, quantity = 1) => {
    try {
      await store.add(product, quantity)
      toast.success(`${product.name} sepete eklendi.`)
    } catch {
      toast.error('Sepet güncellenemedi, tekrar deneyin.')
    }
  }

  return {
    items,
    count,
    total,
    loading,
    addProduct,
    setQuantity: store.setQuantity,
    remove: store.remove,
    clear: store.clear,
  }
}
