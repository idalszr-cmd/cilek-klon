<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" aria-live="polite">
    <ToastItem
      v-for="t in ui.toasts"
      :key="t.id"
      :type="t.type"
      :message="t.message"
      @close="ui.dismissToast(t.id)"
    />
  </div>
</template>

<style scoped>
.toasts {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 100;
  display: grid;
  gap: 8px;
}
</style>
