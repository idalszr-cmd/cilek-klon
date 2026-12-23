<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'success' | 'danger' | 'neutral'
}

withDefaults(defineProps<Props>(), { variant: 'primary' })
</script>

<template>
  <span :class="['badge', `badge--${variant}`]"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-block;
  justify-self: start;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}
.badge--primary { background: var(--color-primary); color: #fff; }
.badge--success { background: var(--color-success); color: #fff; }
.badge--danger { background: var(--color-danger); color: #fff; }
.badge--neutral { background: var(--color-bg-soft); color: var(--color-muted); }
</style>
