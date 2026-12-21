<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

useSeoMeta({
  title: 'Şifremi Unuttum | Çilek Klon',
  description: 'E-posta adresinizi girerek şifre sıfırlama bağlantısı isteyin.',
  robots: 'noindex',
})
</script>

<template>
  <div>
    <h1 class="title">Şifremi unuttum</h1>
    <ResetPasswordForm />
    <p class="foot">
      <NuxtLink to="/giris" class="foot__link">Girişe dön</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.title { margin: 0 0 24px; text-align: center; font-size: 28px; }
.foot { margin: 20px 0 0; text-align: center; font-size: 14px; }
.foot__link { text-decoration: underline; font-weight: 600; }
</style>
