<script setup lang="ts">
import type { CartLine } from '~/types'

interface Props {
  item: CartLine
}

defineProps<Props>()

const emit = defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
}>()
</script>

<template>
  <div class="cart-item">
    <div class="cart-item__image">
      <BaseImage :src="item.image" :alt="item.name" />
    </div>
    <div class="cart-item__info">
      <p class="cart-item__name">{{ item.name }}</p>
      <BasePrice :value="item.price" />
      <QuantitySelector :model-value="item.quantity" @update:model-value="emit('update-quantity', $event)" />
    </div>
    <BaseButton variant="text" size="sm" aria-label="Sepetten çıkar" @click="emit('remove')">
      <BaseIcon name="close" :size="16" />
    </BaseButton>
  </div>
</template>

<style scoped>
.cart-item { display: flex; gap: 16px; align-items: flex-start; padding: 12px 0; }
.cart-item__image { width: 80px; flex-shrink: 0; }
.cart-item__info { display: grid; gap: 8px; flex: 1; }
.cart-item__name { margin: 0; font-weight: 600; }
</style>
