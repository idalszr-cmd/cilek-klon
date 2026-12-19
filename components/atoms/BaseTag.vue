<script setup lang="ts">
interface Props {
  removable?: boolean
}

withDefaults(defineProps<Props>(), { removable: false })

const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag">
    <slot />
    <button v-if="removable" type="button" class="tag__remove" aria-label="Kaldır" @click="emit('remove')">×</button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  font-size: 13px;
  background: var(--color-bg-soft);
}
.tag__remove { border: none; background: transparent; cursor: pointer; font-size: 16px; line-height: 1; color: var(--color-muted); }
.tag__remove:hover { color: var(--color-danger); }
</style>
