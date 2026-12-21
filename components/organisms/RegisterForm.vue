<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const { register, loading, error } = useAuth()
const toast = useToast()

let currentPassword = (): string => ''

const { values, errors, validateField, validate } = useFormValidation(
  { name: '', email: '', password: '', passwordAgain: '' },
  {
    name: [validators.required('Ad soyad zorunlu.'), validators.minLength(2)],
    email: [validators.required('E-posta adresi zorunlu.'), validators.email()],
    password: [validators.required('Şifre zorunlu.'), validators.minLength(6, 'Şifre en az 6 karakter olmalı.')],
    passwordAgain: [(value: string): string | true => value === currentPassword() || 'Şifreler eşleşmiyor.'],
  },
)

currentPassword = (): string => values.password

const submit = async () => {
  if (!validate()) return
  const ok = await register(values.name.trim(), values.email.trim(), values.password)
  if (ok) {
    toast.success('Hesabınız oluşturuldu.')
    emit('success')
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <FormField label="Ad Soyad" :error="errors.name">
      <BaseInput v-model="values.name" :error="!!errors.name" @blur="validateField('name')" />
    </FormField>

    <FormField label="E-mail" :error="errors.email">
      <BaseInput v-model="values.email" type="email" :error="!!errors.email" @blur="validateField('email')" />
    </FormField>

    <FormField label="Şifre" hint="En az 6 karakter." :error="errors.password">
      <BaseInput v-model="values.password" type="password" :error="!!errors.password" @blur="validateField('password')" />
    </FormField>

    <FormField label="Şifre (tekrar)" :error="errors.passwordAgain">
      <BaseInput
        v-model="values.passwordAgain"
        type="password"
        :error="!!errors.passwordAgain"
        @blur="validateField('passwordAgain')"
      />
    </FormField>

    <p v-if="error" class="form__error" role="alert">{{ error }}</p>

    <BaseButton type="submit" variant="dark" size="lg" block :loading="loading">Hesap oluştur</BaseButton>
  </form>
</template>

<style scoped>
.form { display: grid; gap: 16px; }
.form__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
</style>
