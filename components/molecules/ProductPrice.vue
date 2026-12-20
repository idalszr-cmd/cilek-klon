<script setup lang="ts">
interface Props {
  price: number
  oldPrice?: number | null
}

withDefaults(defineProps<Props>(), { oldPrice: null })
</script>

<template>
  <BasePrice :value="price" :old-value="oldPrice" />
</template>
