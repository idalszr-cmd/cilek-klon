<script setup lang="ts">
interface Props {
  title: string
  description?: string
  price?: number | null
  selected: boolean
}

withDefaults(defineProps<Props>(), { description: '', price: null })
const emit = defineEmits<{ select: [] }>()
</script>

<template>
  <button
    type="button"
    role="radio"
    :aria-checked="selected"
    :class="['option', { 'option--selected': selected }]"
    @click="emit('select')"
  >
    <span class="option__dot" />
    <span class="option__text">
      <strong>{{ title }}</strong>
      <small v-if="description">{{ description }}</small>
    </span>
    <span v-if="price !== null" class="option__price">
      <template v-if="price === 0">Ücretsiz</template>
      <BasePrice v-else :value="price" />
    </span>
  </button>
</template>

<style scoped>
.option {
  width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 16px; text-align: left;
  border: 1px solid var(--color-border); background: #fff; font: inherit; cursor: pointer;
}
.option:hover { border-color: var(--color-text); }
.option--selected { border-color: var(--color-text); box-shadow: inset 0 0 0 1px var(--color-text); }
.option__dot { flex: none; width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--color-border); }
.option--selected .option__dot { border-color: var(--color-primary); background: radial-gradient(var(--color-primary) 45%, #fff 50%); }
.option__text { flex: 1; display: grid; gap: 2px; }
.option__text small { color: var(--color-muted); }
.option__price { font-weight: 600; }
</style>
