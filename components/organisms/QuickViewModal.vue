<script setup lang="ts">
const ui = useUiStore()
const { addProduct } = useCart()

const product = computed(() => (ui.modal === 'quick-view' ? ui.quickViewProduct : null))

const add = async () => {
  if (!product.value) return
  await addProduct(product.value)
  ui.closeModal()
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && product.value) ui.closeModal()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <div v-if="product" class="overlay" @click.self="ui.closeModal()">
      <div class="modal" role="dialog" aria-modal="true" :aria-label="product.name">
        <button type="button" class="modal__close" aria-label="Kapat" @click="ui.closeModal()">
          <BaseIcon name="close" :size="20" />
        </button>
        <BaseImage :src="product.image" :alt="product.name" />
        <div class="modal__info">
          <h2 class="modal__title">{{ product.name }}</h2>
          <ProductPrice :price="product.price" :old-price="product.oldPrice" />
          <p v-if="product.stock === 0" class="modal__soldout">Tükendi</p>
          <BaseButton block :disabled="product.stock === 0" @click="add">Sepete Ekle</BaseButton>
          <NuxtLink :to="`/urun/${product.id}`" class="modal__link" @click="ui.closeModal()">
            Ürün detayına git
          </NuxtLink>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 100; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; padding: 16px; }
.modal { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; width: 100%; max-width: 760px; max-height: 92vh; overflow: auto; background: #fff; padding: 32px; }
.modal__close { position: absolute; top: 12px; right: 12px; border: none; background: transparent; cursor: pointer; }
.modal__info { display: grid; gap: 12px; align-content: center; }
.modal__title { margin: 0; font-size: 22px; }
.modal__soldout { margin: 0; color: var(--color-danger); font-weight: 600; }
.modal__link { text-align: center; text-decoration: underline; }
@media (max-width: 640px) { .modal { grid-template-columns: 1fr; padding: 24px 16px; } }
</style>
