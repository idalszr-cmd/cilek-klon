<script setup lang="ts">
const ui = useUiStore()

const isOpen = computed(() => ui.modal === 'login')

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) ui.closeModal()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="overlay" @click.self="ui.closeModal()">
      <div class="modal" role="dialog" aria-modal="true" aria-label="Giriş yap">
        <button type="button" class="modal__close" aria-label="Kapat" @click="ui.closeModal()">
          <BaseIcon name="close" :size="20" />
        </button>
        <h2 class="modal__title">Giriş yap</h2>
        <LoginForm @success="ui.closeModal()" />
        <p class="modal__foot">
          Hesabınız yok mu?
          <NuxtLink to="/kayit" @click="ui.closeModal()">Hesap oluştur</NuxtLink>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 100; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; padding: 16px; }
.modal { position: relative; width: 100%; max-width: 420px; max-height: 90vh; overflow: auto; background: #fff; padding: 32px; }
.modal__close { position: absolute; top: 12px; right: 12px; border: none; background: transparent; cursor: pointer; }
.modal__title { margin: 0 0 16px; text-align: center; }
.modal__foot { margin: 16px 0 0; text-align: center; font-size: 14px; }
.modal__foot a { text-decoration: underline; }
</style>
