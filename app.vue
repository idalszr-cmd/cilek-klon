<template>
  <div style="padding: 24px; display: grid; gap: 14px; max-width: 420px">
    <div style="display: flex; gap: 8px">
      <BaseButton size="sm" @click="toast.success('Kaydedildi')">Başarılı</BaseButton>
      <BaseButton size="sm" variant="outline" @click="toast.error('Bir hata oldu')">Hata</BaseButton>
      <BaseButton size="sm" variant="text" @click="toast.info('Bilgi')">Bilgi</BaseButton>
    </div>
    <p v-for="t in ui.toasts" :key="t.id">[{{ t.type }}] {{ t.message }}</p>

    <BaseDivider />
    <BaseInput v-model="search" placeholder="Yaz, 300 ms sonra görünsün" />
    <p>Anlık: {{ search }} | Gecikmeli: {{ delayed }}</p>

    <BaseDivider />
    <FormField label="E-posta" :error="errors.email">
      <BaseInput v-model="values.email" :error="!!errors.email" @blur="validateField('email')" />
    </FormField>
    <FormField label="Şifre" :error="errors.password">
      <BaseInput v-model="values.password" type="password" :error="!!errors.password" @blur="validateField('password')" />
    </FormField>
    <BaseButton @click="submit">Doğrula</BaseButton>
  </div>
</template>

<script setup lang="ts">
const toast = useToast()
const ui = useUiStore()

const search = ref('')
const delayed = useDebounce(search, 300)

const { values, errors, validateField, validate } = useFormValidation(
  { email: '', password: '' },
  {
    email: [validators.required(), validators.email()],
    password: [validators.required(), validators.minLength(6)],
  },
)

const submit = () => {
  if (validate()) toast.success('Form geçerli')
}
</script>
