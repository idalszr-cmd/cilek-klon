<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'text'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--block': block }]"
  >
    <span v-if="loading">Yükleniyor...</span>
    <slot v-else />
  </button>
</template>

<style scoped>
.btn {
  border: 1px solid transparent;
  border-radius: var(--radius);
  cursor: pointer;
  font-family: inherit;
  font-weight: 600;
  transition: background 0.15s, color 0.15s;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn--sm { padding: 6px 12px; font-size: 13px; }
.btn--md { padding: 10px 20px; font-size: 15px; }
.btn--lg { padding: 14px 28px; font-size: 17px; }
.btn--block { width: 100%; }
.btn--primary { background: var(--color-primary); color: #fff; }
.btn--primary:hover:not(:disabled) { background: var(--color-primary-dark); }
.btn--outline { background: transparent; color: var(--color-primary); border-color: var(--color-primary); }
.btn--outline:hover:not(:disabled) { background: var(--color-primary); color: #fff; }
.btn--text { background: transparent; color: var(--color-text); }
.btn--text:hover:not(:disabled) { color: var(--color-primary); }
</style>
