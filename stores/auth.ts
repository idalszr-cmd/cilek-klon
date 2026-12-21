import { FirebaseError } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { AppUser } from '~/types'

const messages: Record<string, string> = {
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı kullanıcı yok.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı, biraz bekleyin.',
}

const toMessage = (e: unknown): string => {
  if (e instanceof FirebaseError) return messages[e.code] ?? 'Bir hata oluştu, tekrar deneyin.'
  return 'Bir hata oluştu, tekrar deneyin.'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  const ready = ref(false)
  const loading = ref(false)
  const error = ref('')

  const isLoggedIn = computed(() => user.value !== null)

  // Firebase oturum durumunu dinler, sayfa yenilenince kullanıcı geri gelir
  const init = () => {
    const { $auth } = useNuxtApp()
    onAuthStateChanged($auth, (fbUser) => {
      user.value = fbUser
        ? { uid: fbUser.uid, email: fbUser.email ?? '', displayName: fbUser.displayName ?? '' }
        : null
      ready.value = true
    })
  }

  const run = async (action: () => Promise<void>): Promise<boolean> => {
    loading.value = true
    error.value = ''
    try {
      await action()
      return true
    } catch (e) {
      error.value = toMessage(e)
      return false
    } finally {
      loading.value = false
    }
  }

  const login = (email: string, password: string) => {
    const { $auth } = useNuxtApp()
    return run(async () => {
      await signInWithEmailAndPassword($auth, email, password)
    })
  }

  const register = (name: string, email: string, password: string) => {
    const { $auth, $db } = useNuxtApp()
    return run(async () => {
      const cred = await createUserWithEmailAndPassword($auth, email, password)
      await updateProfile(cred.user, { displayName: name })
      await setDoc(doc($db, 'users', cred.user.uid), {
        name,
        email,
        createdAt: serverTimestamp(),
      })
      user.value = { uid: cred.user.uid, email, displayName: name }
    })
  }

  const logout = () => {
    const { $auth } = useNuxtApp()
    return run(async () => {
      await signOut($auth)
    })
  }

  const updateName = (name: string) => {
    const { $auth, $db } = useNuxtApp()
    return run(async () => {
      const current = $auth.currentUser
      if (!current) return
      await updateProfile(current, { displayName: name })
      await setDoc(doc($db, 'users', current.uid), { name }, { merge: true })
      if (user.value) user.value = { ...user.value, displayName: name }
    })
  }

  const resetPassword = (email: string) => {
    const { $auth } = useNuxtApp()
    return run(async () => {
      await sendPasswordResetEmail($auth, email)
    })
  }

  return { user, ready, loading, error, isLoggedIn, init, login, register, logout, updateName, resetPassword }
})
