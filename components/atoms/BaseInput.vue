<script setup lang="ts">
interface Props {
  type?: 'text' | 'email' | 'password' | 'tel' | 'number'
  placeholder?: string
  error?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: false,
  disabled: false,
})

const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="['input', { 'input--error': error }]"
  >
</template>

<style scoped>
.input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-field);
  font-family: inherit;
  font-size: 15px;
}
.input:focus { outline: none; border-color: var(--color-primary); }
.input--error { border-color: var(--color-danger); }
.input:disabled { background: var(--color-bg-soft); }
</style>
