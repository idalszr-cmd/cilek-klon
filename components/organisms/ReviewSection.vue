<script setup lang="ts">
interface Props {
  productId: number
}

const props = defineProps<Props>()

const auth = useAuthStore()
const toast = useToast()
const { reviews, loading, error, average, load, add } = useReviews(() => props.productId)

const ratingOptions = [
  { value: '5', label: '5 - Çok iyi' },
  { value: '4', label: '4 - İyi' },
  { value: '3', label: '3 - Orta' },
  { value: '2', label: '2 - Kötü' },
  { value: '1', label: '1 - Çok kötü' },
]

const { values, errors, validateField, validate } = useFormValidation(
  { rating: '5', comment: '' },
  { comment: [validators.required('Yorum yazmalısınız.'), validators.minLength(10, 'Yorum en az 10 karakter olmalı.')] },
)

const sending = ref(false)

const submit = async () => {
  if (!validate()) return
  sending.value = true
  const ok = await add(Number(values.rating), values.comment.trim())
  sending.value = false
  if (ok) {
    values.comment = ''
    toast.success('Yorumunuz eklendi.')
  }
}

const formatDate = (ms: number) => new Intl.DateTimeFormat('tr-TR').format(new Date(ms))

onMounted(load)
</script>

<template>
  <section class="reviews">
    <h2>Değerlendirmeler</h2>
    <p v-if="reviews.length > 0" class="reviews__summary">
      <BaseRating :value="average" :count="reviews.length" />
      <span>Ortalama {{ average.toFixed(1) }} / 5</span>
    </p>

    <BaseSpinner v-if="loading" />
    <p v-else-if="error" class="reviews__error">{{ error }}</p>
    <p v-else-if="reviews.length === 0" class="reviews__empty">Bu ürün için henüz yorum yok. İlk yorumu siz yazın.</p>

    <ul v-else class="reviews__list">
      <li v-for="r in reviews" :key="r.id" class="reviews__item">
        <div class="reviews__head">
          <strong>{{ r.userName }}</strong>
          <BaseRating :value="r.rating" />
          <span class="reviews__date">{{ formatDate(r.createdAt) }}</span>
        </div>
        <p>{{ r.comment }}</p>
      </li>
    </ul>

    <BaseDivider />

    <form v-if="auth.isLoggedIn" class="reviews__form" @submit.prevent="submit">
      <h3>Yorum yaz</h3>
      <FormField label="Puan">
        <BaseSelect v-model="values.rating" :options="ratingOptions" />
      </FormField>
      <FormField label="Yorumunuz" :error="errors.comment">
        <BaseTextarea v-model="values.comment" :error="!!errors.comment" @blur="validateField('comment')" />
      </FormField>
      <BaseButton type="submit" :loading="sending">Gönder</BaseButton>
    </form>
    <p v-else>Yorum yazmak için <NuxtLink to="/giris" class="reviews__link">giriş yapın</NuxtLink>.</p>
  </section>
</template>

<style scoped>
.reviews { display: grid; gap: 12px; }
.reviews__summary { display: flex; align-items: center; gap: 12px; margin: 0; }
.reviews__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
.reviews__head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.reviews__date { color: var(--color-muted); font-size: 13px; }
.reviews__item p { margin: 6px 0 0; }
.reviews__form { display: grid; gap: 12px; max-width: 480px; }
.reviews__error { color: var(--color-danger); }
.reviews__empty { color: var(--color-muted); }
.reviews__link { color: var(--color-primary); text-decoration: underline; }
</style>
