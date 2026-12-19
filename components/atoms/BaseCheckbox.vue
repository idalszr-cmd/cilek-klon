<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="checkbox">
    <input v-model="model" type="checkbox">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.checkbox { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 15px; }
.checkbox input { accent-color: var(--color-primary); width: 16px; height: 16px; }
</style>
