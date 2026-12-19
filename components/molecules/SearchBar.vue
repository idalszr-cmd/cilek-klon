<script setup lang="ts">
interface Props {
  placeholder?: string
}

withDefaults(defineProps<Props>(), { placeholder: 'Ürün, kategori veya marka ara' })

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [query: string] }>()

const onSubmit = () => {
  const query = model.value.trim()
  if (query) emit('submit', query)
}
</script>

<template>
  <form class="search" @submit.prevent="onSubmit">
    <BaseInput v-model="model" :placeholder="placeholder" />
    <BaseButton type="submit" aria-label="Ara">
      <BaseIcon name="search" :size="18" />
    </BaseButton>
  </form>
</template>

<style scoped>
.search { display: flex; gap: 8px; }
</style>
