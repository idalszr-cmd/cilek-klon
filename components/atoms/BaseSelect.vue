<script setup lang="ts">
interface Option {
  value: string
  label: string
}

interface Props {
  options: Option[]
  placeholder?: string
}

withDefaults(defineProps<Props>(), { placeholder: '' })

const model = defineModel<string>({ default: '' })
</script>

<template>
  <select v-model="model" class="select">
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>

<style scoped>
.select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-field);
  font-family: inherit;
  font-size: 15px;
  background: #fff;
}
.select:focus { outline: none; border-color: var(--color-primary); }
</style>
