import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { CartLine, Product } from '~/types'

export const useCartStore = defineStore('cart', () => {
  const auth = useAuthStore()
  const items = ref<CartLine[]>([])
  const loading = ref(false)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const total = computed(() => items.value.reduce((sum, i) => sum + i.price * i.quantity, 0))

  // Giriş yapılmışsa sepeti Firestore'a yazar, misafirken sadece yerelde kalır
  const persist = async () => {
    if (!auth.user) return
    const { $db } = useNuxtApp()
    await setDoc(doc($db, 'carts', auth.user.uid), {
      items: items.value.map((i) => ({ ...i })),
      updatedAt: serverTimestamp(),
    })
  }

  // Girişte Firestore'daki sepetle misafir sepetini birleştirir
  const load = async (uid: string) => {
    const { $db } = useNuxtApp()
    loading.value = true
    try {
      const snap = await getDoc(doc($db, 'carts', uid))
      const merged: CartLine[] = snap.exists() ? (snap.data().items as CartLine[]) : []
      for (const local of items.value) {
        const found = merged.find((m) => m.productId === local.productId)
        if (found) found.quantity += local.quantity
        else merged.push({ ...local })
      }
      items.value = merged
      await persist()
    } finally {
      loading.value = false
    }
  }

  // Çıkışta sadece yereli temizler, Firestore'a dokunmaz
  const reset = () => {
    items.value = []
  }

  const add = async (product: Product, quantity = 1) => {
    const found = items.value.find((i) => i.productId === product.id)
    if (found) {
      found.quantity += quantity
    } else {
      items.value.push({
        productId: product.id,
        code: product.code,
        code: product.code,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      })
    }
    await persist()
  }

  const setQuantity = async (productId: number, quantity: number) => {
    const found = items.value.find((i) => i.productId === productId)
    if (!found) return
    found.quantity = Math.max(1, quantity)
    await persist()
  }

  const remove = async (productId: number) => {
    items.value = items.value.filter((i) => i.productId !== productId)
    await persist()
  }

  const clear = async () => {
    items.value = []
    await persist()
  }

  return { items, loading, count, total, load, reset, add, setQuantity, remove, clear }
})
