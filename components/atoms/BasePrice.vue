<script setup lang="ts">
interface Props {
  value: number
  oldValue?: number | null
}

const props = withDefaults(defineProps<Props>(), { oldValue: null })

const format = (n: number): string =>
  `${new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(n)} TL`

const current = computed(() => format(props.value))
const old = computed(() => (props.oldValue ? format(props.oldValue) : null))
</script>

<template>
  <span class="price">
    <span v-if="old" class="price__old">{{ old }}</span>
    <span class="price__current">{{ current }}</span>
  </span>
</template>

<style scoped>
.price { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: baseline; }
.price__current { font-weight: 600; font-size: 17px; }
.price__old { color: var(--color-muted); text-decoration: line-through; font-size: 15px; }
</style>
