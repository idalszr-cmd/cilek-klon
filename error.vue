<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const notFound = computed(() => props.error.statusCode === 404)
const heading = computed(() => (notFound.value ? 'Sayfa bulunamadı' : 'Bir şeyler ters gitti'))
const text = computed(() =>
  notFound.value
    ? 'Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.'
    : 'Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar deneyin.',
)

useSeoMeta({ title: () => `${heading.value} | Çilek Klon`, robots: 'noindex' })

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="error">
      <p class="error__code">{{ error.statusCode }}</p>
      <h1 class="error__title">{{ heading }}</h1>
      <p class="error__text">{{ text }}</p>
      <BaseButton variant="dark" @click="goHome">Ana sayfaya dön</BaseButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error { display: grid; justify-items: center; gap: 12px; padding: 64px 0; text-align: center; }
.error__code { margin: 0; font-size: 72px; font-weight: 700; color: var(--color-primary); }
.error__title { margin: 0; font-size: 28px; }
.error__text { margin: 0 0 12px; color: var(--color-muted); }
</style>
