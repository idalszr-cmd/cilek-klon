<script setup lang="ts">
interface Props {
  question: string
  answer: string
}

defineProps<Props>()

const open = ref(false)
</script>

<template>
  <div class="accordion">
    <button type="button" class="accordion__head" :aria-expanded="open" @click="open = !open">
      <span>{{ question }}</span>
      <BaseIcon name="chevron-down" :size="18" :class="{ 'accordion__icon--open': open }" />
    </button>
    <p v-if="open" class="accordion__body">{{ answer }}</p>
  </div>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--color-border); }
.accordion__head {
  width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px;
  padding: 16px 0; border: none; background: transparent; font: inherit; font-size: 17px; text-align: left; cursor: pointer;
}
.accordion__head:hover { color: var(--color-primary); }
.accordion__icon--open { transform: rotate(180deg); }
.accordion__body { margin: 0 0 16px; color: var(--color-muted); line-height: 1.6; }
</style>
