<script setup lang="ts">
interface Props {
  label: string
  error?: string
  hint?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), { error: '', hint: '', required: false })
</script>

<template>
  <div class="field">
    <label class="field__label">
      {{ label }}<span v-if="required" class="field__required"> *</span>
    </label>
    <slot />
    <p v-if="error" class="field__error">{{ error }}</p>
    <p v-else-if="hint" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field { display: grid; gap: 6px; }
.field__label { font-size: 14px; font-weight: 600; }
.field__required { color: var(--color-danger); }
.field__error { margin: 0; font-size: 13px; color: var(--color-danger); }
.field__hint { margin: 0; font-size: 13px; color: var(--color-muted); }
</style>
