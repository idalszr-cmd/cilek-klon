<script setup lang="ts">
interface Props {
  percent: number
}

defineProps<Props>()
</script>

<template>
  <span class="discount" role="img" :aria-label="`%${percent} indirim`">
    <span class="discount__sign">%</span>
    <span class="discount__label">İNDİRİM</span>
    <span class="discount__value">{{ percent }}</span>
  </span>
</template>

<style scoped>
.discount {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: var(--color-success);
  border: 2px solid #fff;
  color: #fff;
  line-height: 1;
  text-align: center;
}
.discount__sign { font-size: 11px; font-weight: 700; }
.discount__label { font-size: 9px; font-weight: 700; letter-spacing: 0.04em; }
.discount__value { font-size: 20px; font-weight: 700; }
</style>
