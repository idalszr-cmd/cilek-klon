<template>
  <div style="padding: 24px; display: grid; gap: 20px; max-width: 480px">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Çocuk Odası', to: '/' }, { label: 'Karyola' }]" />
    <SortSelect v-model="sort" />
    <p>Seçili sıralama: {{ sort || '-' }}</p>
    <CartItem
      :item="line"
      @update-quantity="line.quantity = $event"
      @remove="removed = true"
    />
    <p v-if="removed">Ürün sepetten çıkarıldı.</p>
    <Pagination :page="page" :total-pages="9" @change="page = $event" />
    <p>Aktif sayfa: {{ page }}</p>
  </div>
</template>

<script setup lang="ts">
import type { CartLine } from '~/types'

const sort = ref('')
const page = ref(1)
const removed = ref(false)
const line = ref<CartLine>({
  productId: 1,
  name: 'Beşik Beyaz',
  image: 'https://placehold.co/600x600?text=Besik',
  price: 4500,
  quantity: 2,
})
</script>
