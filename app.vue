<template>
  <div style="padding: 24px; display: grid; gap: 20px; max-width: 480px">
    <ToastItem type="success" message="Ürün sepete eklendi." />
    <ToastItem type="error" message="Bir hata oluştu." @close="closed = true" />
    <p v-if="closed">Bildirim kapatma olayı geldi.</p>

    <FilterGroup v-model="selectedColors" title="Renk" :options="colorOptions" />
    <p>Seçili renkler: {{ selectedColors.join(', ') || '-' }}</p>

    <div style="width: 200px">
      <CategoryTile name="Çocuk Odası" to="/" image="https://placehold.co/600x450?text=Cocuk+Odasi" />
    </div>

    <StepIndicator :steps="['Adres', 'Kargo', 'Ödeme']" :current="step" />
    <div style="display: flex; gap: 8px">
      <BaseButton size="sm" variant="outline" :disabled="step <= 0" @click="step--">Geri</BaseButton>
      <BaseButton size="sm" :disabled="step >= 2" @click="step++">İleri</BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const closed = ref(false)
const selectedColors = ref<string[]>([])
const colorOptions = [
  { value: 'beyaz', label: 'Beyaz' },
  { value: 'ceviz', label: 'Ceviz' },
]
const step = ref(0)
</script>
