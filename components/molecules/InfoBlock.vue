<script setup lang="ts">
interface Props {
  heading: string
  paragraphs: string[]
}

defineProps<Props>()
</script>

<template>
  <section class="info">
    <h2 class="info__heading">{{ heading }}</h2>
    <p v-for="p in paragraphs" :key="p" class="info__text">{{ p }}</p>
  </section>
</template>

<style scoped>
.info { margin-bottom: 28px; }
.info__heading { font-size: 20px; margin: 0 0 8px; }
.info__text { margin: 0 0 10px; line-height: 1.7; color: #3a3a3a; }
</style>
