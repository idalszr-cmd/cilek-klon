<script setup lang="ts">
interface Props {
  images: string[]
  alt: string
  discount?: number
}

const props = withDefaults(defineProps<Props>(), { discount: 0 })

const selected = ref(0)
const main = computed(() => props.images[selected.value] ?? props.images[0] ?? '')
</script>

<template>
  <div class="gallery">
    <div class="gallery__main">
      <BaseImage :src="main" :alt="alt" />
      <DiscountBadge v-if="discount > 0" :percent="discount" class="gallery__badge" />
    </div>
    <div class="gallery__thumbs">
      <button
        v-for="(src, i) in images"
        :key="src"
        type="button"
        :class="['gallery__thumb', { 'gallery__thumb--active': i === selected }]"
        :aria-label="`${i + 1}. görseli göster`"
        @click="selected = i"
      >
        <BaseImage :src="src" :alt="`${alt} ${i + 1}`" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.gallery { display: grid; gap: 12px; }
.gallery__main { position: relative; }
.gallery__badge { position: absolute; left: 12px; bottom: 12px; }
.gallery__thumbs { display: flex; gap: 8px; }
.gallery__thumb { width: 72px; padding: 0; border: 2px solid transparent; background: none; cursor: pointer; overflow: hidden; }
.gallery__thumb--active { border-color: var(--color-text); }
</style>
