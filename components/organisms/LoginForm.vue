<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const { login, loading, error } = useAuth()
const toast = useToast()

const { values, errors, validateField, validate } = useFormValidation(
  { email: '', password: '' },
  {
    email: [validators.required('E-posta adresi zorunlu.'), validators.email()],
    password: [validators.required('Şifre zorunlu.')],
  },
)

const submit = async () => {
  if (!validate()) return
  const ok = await login(values.email.trim(), values.password)
  if (ok) {
    toast.success('Giriş yapıldı.')
    emit('success')
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <FormField label="E-mail" :error="errors.email">
      <BaseInput
        v-model="values.email"
        type="email"
        placeholder="ornek@mail.com"
        :error="!!errors.email"
        @blur="validateField('email')"
      />
    </FormField>

    <FormField label="Şifre" :error="errors.password">
      <BaseInput
        v-model="values.password"
        type="password"
        :error="!!errors.password"
        @blur="validateField('password')"
      />
    </FormField>

    <p v-if="error" class="form__error" role="alert">{{ error }}</p>

    <NuxtLink to="/sifremi-unuttum" class="form__link">Şifrenizi mi unuttunuz?</NuxtLink>

    <BaseButton type="submit" variant="dark" size="lg" block :loading="loading">Giriş yap</BaseButton>
  </form>
</template>

<style scoped>
.form { display: grid; gap: 16px; }
.form__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
.form__link { font-size: 14px; text-decoration: underline; width: fit-content; }
</style>
