<template>
  <div style="padding: 24px; display: grid; gap: 12px; max-width: 360px">
    <p v-if="!auth.ready">Oturum kontrol ediliyor...</p>
    <template v-else-if="auth.isLoggedIn">
      <p>Giriş yapıldı: {{ auth.user?.displayName }} ({{ auth.user?.email }})</p>
      <BaseButton variant="outline" @click="auth.logout()">Çıkış Yap</BaseButton>
    </template>
    <template v-else>
      <BaseInput v-model="name" placeholder="Ad Soyad (sadece kayıt için)" />
      <BaseInput v-model="email" type="email" placeholder="E-posta" />
      <BaseInput v-model="password" type="password" placeholder="Şifre" />
      <BaseButton :loading="auth.loading" @click="auth.register(name, email, password)">Kayıt Ol</BaseButton>
      <BaseButton variant="outline" :loading="auth.loading" @click="auth.login(email, password)">Giriş Yap</BaseButton>
      <p v-if="auth.error" style="color: var(--color-danger)">{{ auth.error }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
const auth = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
</script>
