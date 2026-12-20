<script setup lang="ts">
const ui = useUiStore()
const route = useRoute()
const { items, count, total, setQuantity, remove } = useCart()

const open = computed(() => ui.drawer === 'mini-cart')

const goToCart = () => {
  ui.closeDrawer()
  navigateTo('/sepet')
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') ui.closeDrawer()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

watch(
  () => route.fullPath,
  () => {
    if (open.value) ui.closeDrawer()
  },
)
</script>

<template>
  <div v-if="open" class="drawer">
    <div class="drawer__overlay" @click="ui.closeDrawer()" />
    <aside class="drawer__panel" aria-label="Mini sepet">
      <header class="drawer__head">
        <h2>Sepetim ({{ count }})</h2>
        <BaseButton variant="text" size="sm" aria-label="Kapat" @click="ui.closeDrawer()">
          <BaseIcon name="close" />
        </BaseButton>
      </header>

      <p v-if="items.length === 0" class="drawer__empty">Sepetiniz boş.</p>
      <div v-else class="drawer__items">
        <CartItem
          v-for="i in items"
          :key="i.productId"
          :item="i"
          @update-quantity="setQuantity(i.productId, $event)"
          @remove="remove(i.productId)"
        />
      </div>

      <footer class="drawer__foot">
        <div class="drawer__total">
          <span>Ara toplam</span>
          <BasePrice :value="total" />
        </div>
        <BaseButton block :disabled="items.length === 0" @click="goToCart">Sepete Git</BaseButton>
      </footer>
    </aside>
  </div>
</template>

<style scoped>
.drawer { position: fixed; inset: 0; z-index: 90; }
.drawer__overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); }
.drawer__panel { position: absolute; top: 0; right: 0; bottom: 0; width: min(420px, 100%); display: flex; flex-direction: column; background: #fff; padding: 16px; }
.drawer__head { display: flex; justify-content: space-between; align-items: center; }
.drawer__head h2 { margin: 0; font-size: 18px; }
.drawer__items { flex: 1; overflow-y: auto; }
.drawer__empty { flex: 1; color: var(--color-muted); }
.drawer__foot { display: grid; gap: 12px; padding-top: 12px; border-top: 1px solid var(--color-border); }
.drawer__total { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
</style>
