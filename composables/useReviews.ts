import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore'
import type { Timestamp } from 'firebase/firestore'
import type { Review } from '~/types'

export const useReviews = (productId: MaybeRefOrGetter<number>) => {
  const auth = useAuthStore()
  const reviews = ref<Review[]>([])
  const loading = ref(false)
  const error = ref('')

  const average = computed(() => {
    if (reviews.value.length === 0) return 0
    return reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length
  })

  const load = async () => {
    const { $db } = useNuxtApp()
    loading.value = true
    error.value = ''
    try {
      const snap = await getDocs(
        query(collection($db, 'reviews'), where('productId', '==', toValue(productId))),
      )
      reviews.value = snap.docs
        .map((d): Review => {
          const data = d.data()
          return {
            id: d.id,
            productId: data.productId as number,
            userId: data.userId as string,
            userName: data.userName as string,
            rating: data.rating as number,
            comment: data.comment as string,
            createdAt: (data.createdAt as Timestamp | null)?.toMillis() ?? Date.now(),
          }
        })
        .sort((a, b) => b.createdAt - a.createdAt)
    } catch {
      error.value = 'Yorumlar yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  const add = async (rating: number, comment: string): Promise<boolean> => {
    if (!auth.user) return false
    const { $db } = useNuxtApp()
    error.value = ''
    try {
      await addDoc(collection($db, 'reviews'), {
        productId: toValue(productId),
        userId: auth.user.uid,
        userName: auth.user.displayName || 'Kullanıcı',
        rating,
        comment,
        createdAt: serverTimestamp(),
      })
      await load()
      return true
    } catch {
      error.value = 'Yorum gönderilemedi, tekrar deneyin.'
      return false
    }
  }

  return { reviews, loading, error, average, load, add }
}
