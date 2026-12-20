<script setup lang="ts">
import type { ToastType } from '~/types'

interface Props {
  type: ToastType
  message: string
}

defineProps<Props>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div :class="['toast', `toast--${type}`]" role="status">
    <span class="toast__message">{{ message }}</span>
    <BaseButton variant="text" size="sm" aria-label="Kapat" @click="emit('close')">
      <BaseIcon name="close" :size="14" />
    </BaseButton>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 260px;
  padding: 10px 14px;
  border-radius: var(--radius);
  background: #fff;
  border-left: 4px solid var(--color-muted);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
  font-size: 14px;
}
.toast--success { border-left-color: var(--color-success); }
.toast--error { border-left-color: var(--color-danger); }
.toast--info { border-left-color: var(--color-primary); }
</style>
