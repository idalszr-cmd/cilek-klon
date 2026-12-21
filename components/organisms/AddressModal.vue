<script setup lang="ts">
import type { Address } from '~/types'

interface Props {
  open: boolean
  address?: Address | null
}

withDefaults(defineProps<Props>(), { address: null })
const emit = defineEmits<{ close: []; saved: [address: Address] }>()
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click.self="emit('close')">
      <div class="modal" role="dialog" aria-modal="true" aria-label="Adres">
        <button type="button" class="modal__close" aria-label="Kapat" @click="emit('close')">
          <BaseIcon name="close" :size="20" />
        </button>
        <h2 class="modal__title">{{ address ? 'Adresi düzenle' : 'Adres ekle' }}</h2>
        <AddressForm :address="address" @saved="emit('saved', $event)" @cancel="emit('close')" />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 100; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; padding: 16px; }
.modal { position: relative; width: 100%; max-width: 560px; max-height: 92vh; overflow: auto; background: #fff; padding: 32px; }
.modal__close { position: absolute; top: 12px; right: 12px; border: none; background: transparent; cursor: pointer; }
.modal__title { margin: 0 0 16px; }
</style>
