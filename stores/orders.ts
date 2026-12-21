import { addDoc, collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import type { DocumentData } from 'firebase/firestore'
import type { Order, OrderInput } from '~/types'

const toOrder = (id: string, d: DocumentData): Order => ({
  id,
  userId: d.userId as string,
  items: d.items as Order['items'],
  address: d.address as Order['address'],
  shipping: d.shipping as Order['shipping'],
  payment: d.payment as Order['payment'],
  subtotal: d.subtotal as number,
  shippingFee: d.shippingFee as number,
  total: d.total as number,
  note: (d.note as string | undefined) ?? '',
  status: d.status as Order['status'],
  createdAt: d.createdAt as number,
})

export const useOrdersStore = defineStore('orders', () => {
  const auth = useAuthStore()
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref('')

  // Kullanıcının siparişlerini yükler (yeniden eskiye)
  const load = async () => {
    if (!auth.user) return
    const { $db } = useNuxtApp()
    loading.value = true
    error.value = ''
    try {
      const snap = await getDocs(query(collection($db, 'orders'), where('userId', '==', auth.user.uid)))
      orders.value = snap.docs.map((d) => toOrder(d.id, d.data())).sort((a, b) => b.createdAt - a.createdAt)
    } catch {
      error.value = 'Siparişler yüklenemedi, tekrar deneyin.'
    } finally {
      loading.value = false
    }
  }

  // Tek sipariş; başkasına ait siparişi göstermez
  const fetchOne = async (id: string): Promise<Order | null> => {
    if (!auth.user) return null
    const { $db } = useNuxtApp()
    const snap = await getDoc(doc($db, 'orders', id))
    if (!snap.exists()) return null
    const order = toOrder(snap.id, snap.data())
    return order.userId === auth.user.uid ? order : null
  }

  // Siparişi oluşturur ve belge numarasını döndürür
  const place = async (input: OrderInput): Promise<string> => {
    if (!auth.user) throw new Error('Sipariş için giriş yapmalısınız.')
    const { $db } = useNuxtApp()
    const created = await addDoc(collection($db, 'orders'), {
      userId: auth.user.uid,
      items: input.items.map((i) => ({
        productId: i.productId,
        code: i.code ?? '',
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
      })),
      address: { ...input.address },
      shipping: input.shipping,
      payment: input.payment,
      subtotal: input.subtotal,
      shippingFee: input.shippingFee,
      total: input.total,
      note: input.note,
      status: 'received',
      createdAt: Date.now(),
    })
    return created.id
  }

  const reset = () => {
    orders.value = []
  }

  return { orders, loading, error, load, fetchOne, place, reset }
})
