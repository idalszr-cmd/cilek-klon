<script setup lang="ts">
interface Option {
  value: string
  label: string
}

interface Props {
  title: string
  options: Option[]
}

defineProps<Props>()

const model = defineModel<string[]>({ default: () => [] })

const toggle = (value: string, checked: boolean) => {
  model.value = checked ? [...model.value, value] : model.value.filter((v) => v !== value)
}
</script>

<template>
  <fieldset class="filter-group">
    <legend class="filter-group__title">{{ title }}</legend>
    <BaseCheckbox
      v-for="o in options"
      :key="o.value"
      :model-value="model.includes(o.value)"
      @update:model-value="toggle(o.value, $event)"
    >
      {{ o.label }}
    </BaseCheckbox>
  </fieldset>
</template>

<style scoped>
.filter-group { display: grid; gap: 8px; border: none; padding: 0; margin: 0; }
.filter-group__title { font-weight: 700; margin-bottom: 8px; padding: 0; }
</style>
