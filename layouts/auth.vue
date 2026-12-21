<template>
  <div class="auth">
    <header class="auth__header">
      <NuxtLink to="/" aria-label="Ana sayfaya dön">
        <BaseLogo />
      </NuxtLink>
    </header>

    <main class="auth__main">
      <div class="auth__card">
        <slot />
      </div>
    </main>

    <p class="auth__note">Bu site eğitim amaçlı bir ödev projesidir. Gerçek bilgilerinizi girmeyin.</p>
    <ToastContainer />
  </div>
</template>

<style scoped>
.auth { min-height: 100vh; display: flex; flex-direction: column; background: var(--color-bg-soft); }
.auth__header { background: var(--color-primary); padding: 12px 20px; }
.auth__main { flex: 1; display: flex; justify-content: center; align-items: flex-start; padding: 48px 16px; }
.auth__card { width: 100%; max-width: 440px; background: #fff; padding: 32px; border: 1px solid var(--color-border); }
.auth__note { text-align: center; font-size: 13px; color: var(--color-muted); padding: 0 16px 24px; margin: 0; }
</style>
