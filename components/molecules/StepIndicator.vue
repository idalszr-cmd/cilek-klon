<script setup lang="ts">
interface Props {
  steps: string[]
  current: number
}

defineProps<Props>()
</script>

<template>
  <ol class="steps">
    <li
      v-for="(step, i) in steps"
      :key="step"
      :class="['steps__item', { 'steps__item--done': i < current, 'steps__item--active': i === current }]"
    >
      <span class="steps__number">{{ i + 1 }}</span>
      <span class="steps__label">{{ step }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps { display: flex; gap: 24px; list-style: none; margin: 0; padding: 0; }
.steps__item { display: flex; align-items: center; gap: 8px; color: var(--color-muted); }
.steps__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  font-weight: 700;
  font-size: 14px;
}
.steps__item--active { color: var(--color-text); font-weight: 600; }
.steps__item--active .steps__number { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
.steps__item--done .steps__number { background: var(--color-success); border-color: var(--color-success); color: #fff; }
</style>
