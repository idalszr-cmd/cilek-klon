<script setup lang="ts">
interface Props {
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), { min: 1, max: 99 })

const model = defineModel<number>({ default: 1 })

const decrease = () => {
  if (model.value > props.min) model.value--
}
const increase = () => {
  if (model.value < props.max) model.value++
}
</script>

<template>
  <div class="qty">
    <BaseButton variant="outline" size="sm" :disabled="model <= min" aria-label="Azalt" @click="decrease">−</BaseButton>
    <span class="qty__value">{{ model }}</span>
    <BaseButton variant="outline" size="sm" :disabled="model >= max" aria-label="Artır" @click="increase">+</BaseButton>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: center; gap: 12px; }
.qty__value { min-width: 24px; text-align: center; font-weight: 600; }
</style>
