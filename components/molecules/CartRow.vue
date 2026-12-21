<script setup lang="ts">
import type { CartLine } from '~/types'

interface Props {
  item: CartLine
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
}>()

const lineTotal = computed(() => props.item.price * props.item.quantity)
</script>

<template>
  <div class="row">
    <div class="row__image">
      <BaseImage :src="item.image" :alt="item.name" />
    </div>
    <div class="row__info">
      <p class="row__name">{{ item.name }}</p>
      <p v-if="item.code" class="row__code">{{ item.code }}</p>
      <BaseButton variant="text" size="sm" @click="emit('remove')">Kaldır</BaseButton>
    </div>
    <div class="row__qty">
      <QuantitySelector :model-value="item.quantity" @update:model-value="emit('update-quantity', $event)" />
    </div>
    <div class="row__total">
      <BasePrice :value="lineTotal" />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 126px 1fr 160px 140px;
  gap: 16px;
  align-items: center;
  padding: 24px 0;
  border-top: 1px solid var(--color-border);
}
.row__name { margin: 0 0 4px; font-weight: 700; }
.row__code { margin: 0 0 4px; color: var(--color-muted); }
.row__total { text-align: right; }
.row__total :deep(.price__current) { font-weight: 400; }

@media (max-width: 768px) {
  .row { grid-template-columns: 96px 1fr; }
  .row__qty { grid-column: 2; }
  .row__total { grid-column: 2; text-align: left; }
}
</style>
