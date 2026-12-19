<script setup lang="ts">
interface Props {
  src: string
  alt: string
  ratio?: string
}

const props = withDefaults(defineProps<Props>(), { ratio: '1 / 1' })

const failed = ref(false)
const source = computed(() => (failed.value ? 'https://placehold.co/600x600?text=Gorsel+Yok' : props.src))
</script>

<template>
  <img
    class="image"
    :src="source"
    :alt="alt"
    :style="{ aspectRatio: ratio }"
    loading="lazy"
    @error="failed = true"
  >
</template>

<style scoped>
.image { display: block; width: 100%; object-fit: cover; background: var(--color-bg-soft); }
</style>
