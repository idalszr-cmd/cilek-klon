import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'

export const useFavoritesStore = defineStore('favorites', () => {
  const auth = useAuthStore()
  const ids = ref<number[]>([])

  const count = computed(() => ids.value.length)
  const has = (productId: number): boolean => ids.value.includes(productId)

  const persist = async () => {
    if (!auth.user) return
    const { $db } = useNuxtApp()
    await setDoc(doc($db, 'favorites', auth.user.uid), {
      productIds: [...ids.value],
      updatedAt: serverTimestamp(),
    })
  }

  const load = async (uid: string) => {
    const { $db } = useNuxtApp()
    const snap = await getDoc(doc($db, 'favorites', uid))
    const remote: number[] = snap.exists() ? (snap.data().productIds as number[]) : []
    ids.value = [...new Set([...remote, ...ids.value])]
    await persist()
  }

  const reset = () => {
    ids.value = []
  }

  const toggle = async (productId: number) => {
    ids.value = has(productId) ? ids.value.filter((id) => id !== productId) : [...ids.value, productId]
    await persist()
  }

  return { ids, count, has, load, reset, toggle }
})
