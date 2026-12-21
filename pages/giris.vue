<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

useSeoMeta({
  title: 'Giriş Yap | Çilek Klon',
  description: 'Hesabınıza giriş yapın, sepetinize ve siparişlerinize ulaşın.',
  robots: 'noindex',
})

const route = useRoute()

// Yalnızca site içi yönlendirmeye izin verilir
const target = computed(() => {
  const redirect = firstString(route.query.redirect)
  return redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/hesap'
})

const onSuccess = () => navigateTo(target.value)
</script>

<template>
  <div>
    <h1 class="title">Giriş yap</h1>
    <LoginForm @success="onSuccess" />
    <p class="foot">
      Hesabınız yok mu?
      <NuxtLink to="/kayit" class="foot__link">Hesap oluştur</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.title { margin: 0 0 24px; text-align: center; font-size: 28px; }
.foot { margin: 20px 0 0; text-align: center; font-size: 14px; }
.foot__link { text-decoration: underline; font-weight: 600; }
</style>
