<script setup lang="ts">
interface Props {
  placeholder?: string
  rows?: number
  error?: boolean
}

withDefaults(defineProps<Props>(), { placeholder: '', rows: 4, error: false })

const model = defineModel<string>({ default: '' })
</script>

<template>
  <textarea
    v-model="model"
    :rows="rows"
    :placeholder="placeholder"
    :class="['textarea', { 'textarea--error': error }]"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-field);
  font-family: inherit;
  font-size: 15px;
  resize: vertical;
}
.textarea:focus { outline: none; border-color: var(--color-primary); }
.textarea--error { border-color: var(--color-danger); }
</style>
