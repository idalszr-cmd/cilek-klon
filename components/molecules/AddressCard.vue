<script setup lang="ts">
import type { Address } from '~/types'

interface Props {
  address: Address
  selectable?: boolean
  selected?: boolean
}

withDefaults(defineProps<Props>(), { selectable: false, selected: false })
const emit = defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <article :class="['card', { 'card--selected': selected, 'card--selectable': selectable }]" @click="selectable && emit('select')">
    <header class="card__head">
      <strong>{{ address.title }}</strong>
      <BaseBadge v-if="selected" variant="success">Seçili</BaseBadge>
    </header>
    <p class="card__line">{{ address.fullName }} · {{ address.phone }}</p>
    <p class="card__line">{{ address.line }}</p>
    <p class="card__line">{{ address.district }} / {{ address.city }} {{ address.zip }}</p>
    <div class="card__actions">
      <BaseButton variant="text" size="sm" @click.stop="emit('edit')">Düzenle</BaseButton>
      <BaseButton variant="text" size="sm" @click.stop="emit('remove')">Sil</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.card { display: grid; gap: 4px; padding: 16px; border: 1px solid var(--color-border); background: #fff; }
.card--selectable { cursor: pointer; }
.card--selectable:hover { border-color: var(--color-text); }
.card--selected { border-color: var(--color-text); box-shadow: inset 0 0 0 1px var(--color-text); }
.card__head { display: flex; justify-content: space-between; align-items: center; }
.card__line { margin: 0; font-size: 14px; color: #3a3a3a; }
.card__actions { display: flex; gap: 8px; margin-top: 8px; }
</style>
