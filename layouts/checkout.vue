<template>
  <div class="checkout">
    <header class="checkout__header">
      <NuxtLink to="/" aria-label="Ana sayfaya dön">
        <BaseLogo />
      </NuxtLink>
      <NuxtLink to="/sepet" class="checkout__back">Sepete dön</NuxtLink>
    </header>

    <main class="checkout__main">
      <slot />
    </main>

    <footer class="checkout__footer">Eğitim amaçlı demo ödeme. Kart bilgisi alınmaz.</footer>
    <ToastContainer />
  </div>
</template>

<style scoped>
.checkout { min-height: 100vh; display: flex; flex-direction: column; }
.checkout__header { display: flex; justify-content: space-between; align-items: center; background: var(--color-primary); padding: 12px 20px; }
.checkout__back { color: #fff; font-size: 14px; text-decoration: underline; }
.checkout__main { flex: 1; width: 100%; max-width: 1100px; margin: 0 auto; padding: 24px 16px 48px; }
.checkout__footer { text-align: center; font-size: 13px; color: var(--color-muted); padding: 16px; background: var(--color-bg-soft); }
</style>
