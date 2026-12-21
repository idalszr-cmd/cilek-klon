<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

interface Props {
  address?: Address | null
}

const props = withDefaults(defineProps<Props>(), { address: null })
const emit = defineEmits<{ saved: [address: Address]; cancel: [] }>()

const addresses = useAddressesStore()
const toast = useToast()
const saving = ref(false)
const failed = ref('')

const phoneRule = (value: string) => /^0?\d{10}$/.test(value.replace(/\s/g, '')) || 'Telefon 10 haneli olmalı (örn. 5xx xxx xx xx).'

const { values, errors, validateField, validate } = useFormValidation(
  {
    title: props.address?.title ?? '',
    fullName: props.address?.fullName ?? '',
    phone: props.address?.phone ?? '',
    city: props.address?.city ?? '',
    district: props.address?.district ?? '',
    zip: props.address?.zip ?? '',
    line: props.address?.line ?? '',
  },
  {
    title: [validators.required('Adres başlığı zorunlu.')],
    fullName: [validators.required('Ad soyad zorunlu.'), validators.minLength(2)],
    phone: [validators.required('Telefon zorunlu.'), phoneRule],
    city: [validators.required('İl zorunlu.')],
    district: [validators.required('İlçe zorunlu.')],
    zip: [validators.pattern(/^\d{5}$/, 'Posta kodu 5 haneli olmalı.')],
    line: [validators.required('Adres zorunlu.'), validators.minLength(10, 'Adresi biraz daha ayrıntılı yazın.')],
  },
)

const submit = async () => {
  if (!validate()) return
  saving.value = true
  failed.value = ''
  const input: AddressInput = {
    title: values.title.trim(),
    fullName: values.fullName.trim(),
    phone: values.phone.replace(/\s/g, ''),
    city: values.city.trim(),
    district: values.district.trim(),
    zip: values.zip.trim(),
    line: values.line.trim(),
  }
  try {
    if (props.address) {
      await addresses.update(props.address.id, input)
      emit('saved', { ...props.address, ...input })
    } else {
      emit('saved', await addresses.add(input))
    }
    toast.success('Adres kaydedildi.')
  } catch {
    failed.value = 'Adres kaydedilemedi, tekrar deneyin.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <FormField label="Adres başlığı" :error="errors.title" required>
      <BaseInput v-model="values.title" placeholder="Ev, İş..." :error="!!errors.title" @blur="validateField('title')" />
    </FormField>

    <div class="form__row">
      <FormField label="Ad Soyad" :error="errors.fullName" required>
        <BaseInput v-model="values.fullName" :error="!!errors.fullName" @blur="validateField('fullName')" />
      </FormField>
      <FormField label="Telefon" :error="errors.phone" required>
        <BaseInput v-model="values.phone" type="tel" placeholder="5xx xxx xx xx" :error="!!errors.phone" @blur="validateField('phone')" />
      </FormField>
    </div>

    <div class="form__row">
      <FormField label="İl" :error="errors.city" required>
        <BaseInput v-model="values.city" :error="!!errors.city" @blur="validateField('city')" />
      </FormField>
      <FormField label="İlçe" :error="errors.district" required>
        <BaseInput v-model="values.district" :error="!!errors.district" @blur="validateField('district')" />
      </FormField>
      <FormField label="Posta kodu" :error="errors.zip" required>
        <BaseInput v-model="values.zip" :error="!!errors.zip" @blur="validateField('zip')" />
      </FormField>
    </div>

    <FormField label="Adres" :error="errors.line" required>
      <BaseTextarea v-model="values.line" :rows="3" :error="!!errors.line" @blur="validateField('line')" />
    </FormField>

    <p v-if="failed" class="form__error" role="alert">{{ failed }}</p>

    <div class="form__actions">
      <BaseButton type="button" variant="outline" @click="emit('cancel')">Vazgeç</BaseButton>
      <BaseButton type="submit" variant="dark" :loading="saving">Kaydet</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.form { display: grid; gap: 14px; }
.form__row { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.form__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
.form__actions { display: flex; justify-content: flex-end; gap: 8px; }
</style>
