<script setup lang="ts">
interface Props {
  size?: number
}

withDefaults(defineProps<Props>(), { size: 40 })
</script>

<template>
  <span class="logo">
    <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22C6.5 18.5 4 13 5 8c2.5-1.2 4.5-1.2 7 0 2.5-1.2 4.5-1.2 7 0 1 5-1.5 10.5-7 14z" fill="#fff" />
      <path d="M12 7C10.5 3.5 7.5 3 6 4c2 .3 3 1.3 3.2 3M12 7c1.5-3.5 4.5-4 6-3-2 .3-3 1.3-3.2 3" fill="#3e9b4f" />
    </svg>
    <span class="logo__text">Çilek Klon</span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 8px; color: #fff; }
.logo__text { font-size: 20px; font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; }
</style>
