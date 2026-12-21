import { addDoc, collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { DocumentData } from 'firebase/firestore'
import type { Address, AddressInput } from '~/types'

const toAddress = (id: string, d: DocumentData): Address => ({
  id,
  userId: d.userId as string,
  title: d.title as string,
  fullName: d.fullName as string,
  phone: d.phone as string,
  city: d.city as string,
  district: d.district as string,
  zip: d.zip as string,
  line: d.line as string,
})

export const useAddressesStore = defineStore('addresses', () => {
  const auth = useAuthStore()
  const items = ref<Address[]>([])
  const loading = ref(false)
  const error = ref('')

  const load = async () => {
    if (!auth.user) return
    const { $db } = useNuxtApp()
    loading.value = true
    error.value = ''
    try {
      const snap = await getDocs(query(collection($db, 'addresses'), where('userId', '==', auth.user.uid)))
      items.value = snap.docs.map((d) => toAddress(d.id, d.data()))
    } catch {
      error.value = 'Adresler yüklenemedi, tekrar deneyin.'
    } finally {
      loading.value = false
    }
  }

  const add = async (input: AddressInput): Promise<Address> => {
    if (!auth.user) throw new Error('Giriş gerekli.')
    const { $db } = useNuxtApp()
    const created = await addDoc(collection($db, 'addresses'), { ...input, userId: auth.user.uid })
    const address: Address = { ...input, id: created.id, userId: auth.user.uid }
    items.value = [...items.value, address]
    return address
  }

  const update = async (id: string, input: AddressInput) => {
    if (!auth.user) throw new Error('Giriş gerekli.')
    const { $db } = useNuxtApp()
    await setDoc(doc($db, 'addresses', id), { ...input, userId: auth.user.uid })
    items.value = items.value.map((a) => (a.id === id ? { ...input, id, userId: a.userId } : a))
  }

  const remove = async (id: string) => {
    const { $db } = useNuxtApp()
    await deleteDoc(doc($db, 'addresses', id))
    items.value = items.value.filter((a) => a.id !== id)
  }

  const reset = () => {
    items.value = []
  }

  return { items, loading, error, load, add, update, remove, reset }
})
