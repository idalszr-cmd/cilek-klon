<template>
  <div style="padding: 24px">
    <p>Firebase proje kimliği: {{ projectId || 'bağlanamadı' }}</p>
  </div>
</template>

<script setup lang="ts">
const projectId = ref('')

onMounted(() => {
  const { $auth } = useNuxtApp()
  projectId.value = $auth.app.options.projectId ?? ''
})
</script>
