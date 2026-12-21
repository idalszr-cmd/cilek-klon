<script setup lang="ts">
import type { ProductFilters } from '~/types'

interface Props {
  filters: ProductFilters
}

defineProps<Props>()
const emit = defineEmits<{
  apply: [filters: ProductFilters]
  reset: []
}>()

const ui = useUiStore()
const open = computed(() => ui.drawer === 'filters')

const onApply = (f: ProductFilters) => {
  emit('apply', f)
  ui.closeDrawer()
}
const onReset = () => {
  emit('reset')
  ui.closeDrawer()
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) ui.closeDrawer()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="drawer">
      <div class="drawer__overlay" @click="ui.closeDrawer()" />
      <aside class="drawer__panel" aria-label="Filtreler">
        <button type="button" class="drawer__close" aria-label="Kapat" @click="ui.closeDrawer()">
          <BaseIcon name="close" :size="20" />
        </button>
        <FilterSidebar :filters="filters" @apply="onApply" @reset="onReset" />
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer { position: fixed; inset: 0; z-index: 90; }
.drawer__overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); }
.drawer__panel { position: absolute; top: 0; bottom: 0; left: 0; width: min(340px, 100%); overflow-y: auto; background: #fff; padding: 48px 16px 16px; }
.drawer__close { position: absolute; top: 12px; right: 12px; border: none; background: transparent; cursor: pointer; }
</style>
