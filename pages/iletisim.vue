<script setup lang="ts">
useSeoMeta({
  title: 'İletişim | Çilek Klon',
  description: 'Sorularınız için bize yazın.',
  ogTitle: 'İletişim | Çilek Klon',
  ogDescription: 'Müşteri hizmetleri ile iletişime geçin.',
})

const toast = useToast()

const { values, errors, validateField, validate } = useFormValidation(
  { name: '', email: '', message: '' },
  {
    name: [validators.required('Ad soyad zorunlu.')],
    email: [validators.required('E-posta adresi zorunlu.'), validators.email()],
    message: [validators.required('Mesaj zorunlu.'), validators.minLength(10, 'Mesaj en az 10 karakter olmalı.')],
  },
)

// Demo: mesaj hiçbir yere gönderilmez
const submit = () => {
  if (!validate()) return
  toast.success('Mesajınız alındı (demo). Teşekkürler!')
  values.name = ''
  values.email = ''
  values.message = ''
}
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]" />
    <h1 class="page__title">İletişim</h1>
    <p class="page__lead">Müşteri hizmetleri: 0850 000 00 00 (demo) · destek@cilekklon.example</p>

    <form class="form" novalidate @submit.prevent="submit">
      <FormField label="Ad Soyad" :error="errors.name" required>
        <BaseInput v-model="values.name" :error="!!errors.name" @blur="validateField('name')" />
      </FormField>
      <FormField label="E-mail" :error="errors.email" required>
        <BaseInput v-model="values.email" type="email" :error="!!errors.email" @blur="validateField('email')" />
      </FormField>
      <FormField label="Mesajınız" :error="errors.message" required>
        <BaseTextarea v-model="values.message" :rows="5" :error="!!errors.message" @blur="validateField('message')" />
      </FormField>
      <div>
        <BaseButton type="submit" variant="dark">Gönder</BaseButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.page { max-width: 640px; margin: 0 auto; }
.page__title { margin: 16px 0 8px; font-size: 32px; }
.page__lead { margin: 0 0 24px; color: var(--color-muted); }
.form { display: grid; gap: 16px; }
</style>
