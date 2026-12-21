<template>
  <div class="layout">
    <AppHeader />
    <main class="account">
      <AccountSidebar class="account__side" />
      <section class="account__content">
        <slot />
      </section>
    </main>
    <AppFooter />
    <MobileMenu />
    <MiniCart />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.account {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
  align-items: start;
}
.account__content { min-width: 0; }

@media (max-width: 768px) {
  .account { grid-template-columns: 1fr; gap: 16px; }
}
</style>
