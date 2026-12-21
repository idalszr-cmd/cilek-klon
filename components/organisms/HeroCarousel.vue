<script setup lang="ts">
import type { Banner } from '~/types'

interface Props {
  banners: Banner[]
  interval?: number
}

const props = withDefaults(defineProps<Props>(), { interval: 5000 })

const index = ref(0)
const count = computed(() => props.banners.length)

const go = (i: number) => {
  if (count.value === 0) return
  index.value = (i + count.value) % count.value
}

let timer: ReturnType<typeof setInterval> | undefined

const stop = () => {
  if (timer !== undefined) clearInterval(timer)
  timer = undefined
}

const start = () => {
  stop()
  if (count.value > 1) timer = setInterval(() => go(index.value + 1), props.interval)
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section
    v-if="count > 0"
    class="hero"
    aria-roledescription="carousel"
    aria-label="Kampanyalar"
    @mouseenter="stop"
    @mouseleave="start"
  >
    <NuxtLink
      v-for="(b, i) in banners"
      :key="b.id"
      :to="b.link"
      :class="['hero__slide', { 'hero__slide--active': i === index }]"
      :aria-hidden="i !== index"
      :tabindex="i === index ? 0 : -1"
    >
      <img class="hero__image" :src="b.image" :alt="b.title" :loading="i === 0 ? 'eager' : 'lazy'">
      <span class="hero__caption">
        <span class="hero__title">{{ b.title }}</span>
        <span class="hero__cta">İncele</span>
      </span>
    </NuxtLink>

    <template v-if="count > 1">
      <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Önceki" @click="go(index - 1)">‹</button>
      <button type="button" class="hero__arrow hero__arrow--next" aria-label="Sonraki" @click="go(index + 1)">›</button>
      <div class="hero__dots">
        <button
          v-for="(b, i) in banners"
          :key="b.id"
          type="button"
          :class="['hero__dot', { 'hero__dot--active': i === index }]"
          :aria-label="`${i + 1}. slayt`"
          @click="go(i)"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero { position: relative; height: clamp(240px, 38vw, 480px); overflow: hidden; background: var(--color-bg-soft); }
.hero__slide { position: absolute; inset: 0; opacity: 0; transition: opacity 0.5s; pointer-events: none; }
.hero__slide--active { opacity: 1; pointer-events: auto; }
.hero__image { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; display: block; }
.hero__caption {
  position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 16px;
  padding: 24px 5%; color: #fff; background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
}
.hero__title { font-size: clamp(20px, 3vw, 36px); font-weight: 500; letter-spacing: 0.04em; }
.hero__cta { padding: 8px 18px; border: 1px solid #fff; font-size: 14px; }
.hero__arrow {
  position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border: none;
  background: rgba(255, 255, 255, 0.8); font-size: 28px; line-height: 1; cursor: pointer;
}
.hero__arrow:hover { background: #fff; }
.hero__arrow--prev { left: 12px; }
.hero__arrow--next { right: 12px; }
.hero__dots { position: absolute; right: 5%; bottom: 20px; display: flex; gap: 8px; }
.hero__dot { width: 10px; height: 10px; padding: 0; border-radius: 50%; border: 1px solid #fff; background: transparent; cursor: pointer; }
.hero__dot--active { background: #fff; }
</style>
