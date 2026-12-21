<template>
  <div class="layout">
    <AppHeader />
    <main class="layout__main">
      <slot />
    </main>
    <AppFooter />
    <MobileMenu />
    <MiniCart />
    <AuthModal />
    <QuickViewModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__main { flex: 1; max-width: 1200px; width: 100%; margin: 0 auto; padding: 24px 16px; }
</style>
