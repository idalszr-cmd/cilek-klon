<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()
const emit = defineEmits<{ change: [page: number] }>()

const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1))

const go = (p: number) => {
  if (p >= 1 && p <= props.totalPages && p !== props.page) emit('change', p)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <BaseButton variant="outline" size="sm" :disabled="page <= 1" @click="go(page - 1)">Önceki</BaseButton>
    <BaseButton
      v-for="p in pages"
      :key="p"
      :variant="p === page ? 'primary' : 'outline'"
      size="sm"
      @click="go(p)"
    >
      {{ p }}
    </BaseButton>
    <BaseButton variant="outline" size="sm" :disabled="page >= totalPages" @click="go(page + 1)">Sonraki</BaseButton>
  </nav>
</template>

<style scoped>
.pagination { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
</style>
