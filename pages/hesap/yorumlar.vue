<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

useSeoMeta({ title: 'Yorumlarım | Çilek Klon', robots: 'noindex' })

const { reviews, loading, error, load } = useMyReviews()

onMounted(load)
</script>

<template>
  <div>
    <h1 class="title">Yorumlarım</h1>

    <div v-if="loading" class="state"><BaseSpinner /></div>

    <div v-else-if="error" class="state">
      <p>{{ error }}</p>
      <BaseButton variant="outline" @click="load">Tekrar Dene</BaseButton>
    </div>

    <p v-else-if="reviews.length === 0" class="state">Henüz bir ürüne yorum yazmadınız.</p>

    <ul v-else class="list">
      <li v-for="r in reviews" :key="r.id" class="item">
        <NuxtLink :to="`/urun/${r.productId}`" class="item__product">{{ r.productName }}</NuxtLink>
        <BaseRating :value="r.rating" />
        <p class="item__comment">{{ r.comment }}</p>
        <p class="item__date">{{ formatDate(r.createdAt) }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.title { margin: 0 0 20px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 24px 0; color: var(--color-muted); }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.item { display: grid; gap: 6px; padding: 16px; border: 1px solid var(--color-border); }
.item__product { font-weight: 600; }
.item__product:hover { color: var(--color-primary); }
.item__comment { margin: 0; }
.item__date { margin: 0; font-size: 13px; color: var(--color-muted); }
</style>
