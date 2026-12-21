export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  typescript: { strict: true },
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
    },
  },
  // Render modu: her rota için bilinçli seçim (gerekçeler README'de)
  routeRules: {
    // SSR: SEO ve ilk yükleme hızı gerekir, içerik katalogdan gelir
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/koleksiyon/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/arama': { ssr: true },

    // SSG: içerik nadiren değişir, build sırasında HTML üretilir
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/magaza': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/kullanim-kosullari': { prerender: true },

    // CSR: kullanıcıya özel (Firebase) içerik, SEO gerekmez, middleware istemcide çalışır
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis/**': { ssr: false },
    '/hesap/**': { ssr: false },
    '/favoriler': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
    },
  },
})
