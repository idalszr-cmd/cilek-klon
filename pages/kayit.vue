<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

useSeoMeta({
  title: 'Hesap Oluştur | Çilek Klon',
  description: 'Ücretsiz hesap oluşturun; sepetiniz, favorileriniz ve siparişleriniz her cihazda sizinle olsun.',
  robots: 'noindex',
})

const onSuccess = () => navigateTo('/hesap')
</script>

<template>
  <div>
    <h1 class="title">Hesap oluştur</h1>
    <RegisterForm @success="onSuccess" />
    <p class="foot">
      Zaten hesabınız var mı?
      <NuxtLink to="/giris" class="foot__link">Giriş yap</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.title { margin: 0 0 24px; text-align: center; font-size: 28px; }
.foot { margin: 20px 0 0; text-align: center; font-size: 14px; }
.foot__link { text-decoration: underline; font-weight: 600; }
</style>
