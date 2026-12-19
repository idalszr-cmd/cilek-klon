<script setup lang="ts">
interface Props {
  price: number
  oldPrice?: number | null
}

const props = withDefaults(defineProps<Props>(), { oldPrice: null })

const discount = computed(() => {
  if (!props.oldPrice || props.oldPrice <= props.price) return 0
  return Math.round(((props.oldPrice - props.price) / props.oldPrice) * 100)
})
</script>

<template>
  <div class="product-price">
    <BaseBadge v-if="discount > 0" variant="danger">%{{ discount }}</BaseBadge>
    <BasePrice :value="price" :old-value="oldPrice" />
  </div>
</template>

<style scoped>
.product-price { display: flex; align-items: center; gap: 10px; }
</style>
