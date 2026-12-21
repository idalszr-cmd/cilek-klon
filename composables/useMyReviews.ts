import { collection, getDocs, query, where } from 'firebase/firestore'
import type { Timestamp } from 'firebase/firestore'
import type { Review, ReviewWithProduct } from '~/types'

// Giriş yapan kullanıcının yazdığı yorumlar (ürün adlarıyla birlikte)
export const useMyReviews = () => {
  const auth = useAuthStore()
  const catalog = useCatalogStore()
  const reviews = ref<ReviewWithProduct[]>([])
  const loading = ref(false)
  const error = ref('')

  const load = async () => {
    if (!auth.user) return
    const { $db } = useNuxtApp()
    loading.value = true
    error.value = ''
    try {
      const snap = await getDocs(query(collection($db, 'reviews'), where('userId', '==', auth.user.uid)))
      const list = snap.docs.map((d): Review => {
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

      const withNames = await Promise.all(
        list.map(async (r): Promise<ReviewWithProduct> => {
          const product = await catalog.fetchProduct(r.productId).catch(() => null)
          return { ...r, productName: product?.name ?? `Ürün ${r.productId}` }
        }),
      )
      reviews.value = withNames.sort((a, b) => b.createdAt - a.createdAt)
    } catch {
      error.value = 'Yorumlar yüklenemedi, tekrar deneyin.'
    } finally {
      loading.value = false
    }
  }

  return { reviews, loading, error, load }
}
