<script setup lang="ts">
const { resetPassword, loading, error } = useAuth()

const sent = ref(false)

const { values, errors, validateField, validate } = useFormValidation(
  { email: '' },
  { email: [validators.required('E-posta adresi zorunlu.'), validators.email()] },
)

const submit = async () => {
  if (!validate()) return
  sent.value = await resetPassword(values.email.trim())
}
</script>

<template>
  <div>
    <p v-if="sent" class="done" role="status">
      Bu adres kayıtlıysa şifre sıfırlama bağlantısı gönderildi. E-postanızı kontrol edin.
    </p>

    <form v-else class="form" novalidate @submit.prevent="submit">
      <p class="form__lead">Hesabınızın e-posta adresini girin, size sıfırlama bağlantısı gönderelim.</p>

      <FormField label="E-mail" :error="errors.email">
        <BaseInput v-model="values.email" type="email" :error="!!errors.email" @blur="validateField('email')" />
      </FormField>

      <p v-if="error" class="form__error" role="alert">{{ error }}</p>

      <BaseButton type="submit" variant="dark" size="lg" block :loading="loading">Bağlantı gönder</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.form { display: grid; gap: 16px; }
.form__lead { margin: 0; color: var(--color-muted); }
.form__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
.done { margin: 0; padding: 12px; background: #eaf5ec; color: var(--color-success); }
</style>
