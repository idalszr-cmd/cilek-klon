<template>
  <div style="padding: 24px; display: grid; gap: 16px; max-width: 360px">
    <BaseTextarea v-model="note" placeholder="Siparişiniz için not yazın" />
    <div style="display: flex; gap: 16px">
      <BaseRadio v-model="cargo" name="cargo" value="standard">Standart</BaseRadio>
      <BaseRadio v-model="cargo" name="cargo" value="fast">Hızlı ({{ cargo }})</BaseRadio>
    </div>
    <BaseSkeleton height="20px" />
    <BaseSkeleton width="60%" />
    <BaseDivider />
    <BaseImage src="https://placehold.co/600x600?text=Urun" alt="Örnek ürün" />
    <BaseImage src="https://bozuk.adres/yok.png" alt="Bozuk görsel" />
  </div>
</template>

<script setup lang="ts">
const note = ref('')
const cargo = ref('standard')
</script>
