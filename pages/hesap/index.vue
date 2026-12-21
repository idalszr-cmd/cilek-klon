<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

useSeoMeta({ title: 'Profilim | Çilek Klon', robots: 'noindex' })

const { user, updateName, loading, error } = useAuth()
const toast = useToast()

const { values, errors, validateField, validate } = useFormValidation(
  { name: user.value?.displayName ?? '' },
  { name: [validators.required('Ad soyad zorunlu.'), validators.minLength(2)] },
)

const submit = async () => {
  if (!validate()) return
  const ok = await updateName(values.name.trim())
  if (ok) toast.success('Profiliniz güncellendi.')
}
</script>

<template>
  <div>
    <h1 class="title">Profilim</h1>

    <form class="form" novalidate @submit.prevent="submit">
      <FormField label="Ad Soyad" :error="errors.name">
        <BaseInput v-model="values.name" :error="!!errors.name" @blur="validateField('name')" />
      </FormField>

      <FormField label="E-mail" hint="E-posta adresi değiştirilemez.">
        <BaseInput :model-value="user?.email ?? ''" type="email" disabled />
      </FormField>

      <p v-if="error" class="form__error" role="alert">{{ error }}</p>

      <div>
        <BaseButton type="submit" variant="dark" :loading="loading">Kaydet</BaseButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.title { margin: 0 0 20px; }
.form { display: grid; gap: 16px; max-width: 420px; }
.form__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
</style>
