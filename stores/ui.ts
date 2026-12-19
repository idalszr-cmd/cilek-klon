import type { DrawerName, ModalName, ToastMessage, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const toasts = ref<ToastMessage[]>([])
  const modal = ref<ModalName | null>(null)
  const drawer = ref<DrawerName | null>(null)
  let nextId = 1

  const dismissToast = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  const pushToast = (type: ToastType, message: string, duration = 3000) => {
    const id = nextId++
    toasts.value.push({ id, type, message })
    setTimeout(() => dismissToast(id), duration)
  }

  const openModal = (name: ModalName) => {
    modal.value = name
  }
  const closeModal = () => {
    modal.value = null
  }

  const openDrawer = (name: DrawerName) => {
    drawer.value = name
  }
  const closeDrawer = () => {
    drawer.value = null
  }

  return { toasts, modal, drawer, pushToast, dismissToast, openModal, closeModal, openDrawer, closeDrawer }
})
