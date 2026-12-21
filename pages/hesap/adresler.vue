<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })

useSeoMeta({ title: 'Adreslerim | Çilek Klon', robots: 'noindex' })

const store = useAddressesStore()
const toast = useToast()
const { items, loading, error } = storeToRefs(store)

const modalOpen = ref(false)
const editing = ref<Address | null>(null)

const openNew = () => {
  editing.value = null
  modalOpen.value = true
}
const openEdit = (address: Address) => {
  editing.value = address
  modalOpen.value = true
}

const onSaved = () => {
  modalOpen.value = false
}

const remove = async (address: Address) => {
  try {
    await store.remove(address.id)
    toast.info('Adres silindi.')
  } catch {
    toast.error('Adres silinemedi, tekrar deneyin.')
  }
}

onMounted(() => store.load())
</script>

<template>
  <div>
    <div class="head">
      <h1 class="title">Adreslerim</h1>
      <BaseButton variant="dark" @click="openNew">Adres ekle</BaseButton>
    </div>

    <div v-if="loading" class="state"><BaseSpinner /></div>

    <div v-else-if="error" class="state">
      <p>{{ error }}</p>
      <BaseButton variant="outline" @click="store.load()">Tekrar Dene</BaseButton>
    </div>

    <p v-else-if="items.length === 0" class="state">Kayıtlı adresiniz yok.</p>

    <div v-else class="grid">
      <AddressCard
        v-for="a in items"
        :key="a.id"
        :address="a"
        @edit="openEdit(a)"
        @remove="remove(a)"
      />
    </div>

    <AddressModal :open="modalOpen" :address="editing" @close="modalOpen = false" @saved="onSaved" />
  </div>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
.title { margin: 0; }
.state { display: grid; gap: 12px; justify-items: start; padding: 24px 0; color: var(--color-muted); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
</style>
