# AGENTS.md - Çilek Klon Proje Kuralları

## Proje
Çilek (cilek.com) e-ticaret sitesinin ön yüz klonu. Yalnızca eğitim amaçlıdır.

## Teknoloji Yığını
- Nuxt 3, Vue 3 (Composition API, `<script setup lang="ts">`)
- TypeScript strict mod. Açık `any` kullanımı yasak.
- Pinia (stores/), Vue Router (Nuxt üzerinden)
- Express + yerel JSON API (server-api/), katalog verisi için
- Firebase Auth + Firestore, kullanıcıya özel veri için

## Atomic Design Kuralları
- atoms: tek sorumlu, store veya API çağrısı içermez.
- molecules: atomları birleştirir, sadece prop/emit ile çalışır, store'a erişmez.
- organisms: bağımsız arayüz bölümü, gerekirse composable veya store kullanır.
- layouts/: template katmanı, veri içermez, sadece yerleşim ve slot.
- pages/: veriyi çeker (useAsyncData / useFetch), organism'leri birleştirir.
- Bağımlılık yönü yalnızca yukarı doğrudur. Atom molecule'ü, molecule organism'i import edemez.

## İsimlendirme
- Bileşenler PascalCase (ProductCard.vue), composable'lar `use` önekiyle (useCart.ts).
- Tipler merkezi `types/` klasöründe tutulur.

## Yapılmaması Gerekenler
- Options API kullanma.
- Açık `any` kullanma.
- Hedef sitenin logo, fotoğraf ve metinlerini kopyalama. Yer tutucu görsel kullan.
- Hedef sitenin gerçek API'sine istek atma (scraping yasak).
- API anahtarı, Firebase gizli bilgisi veya kişisel veriyi koda ya da komutlara koyma. Gizli bilgiler `.env` içinde durur.
- json-server gibi hazır API araçları kullanma, Express elle yazılır.
- Çalıştırıp test etmeden kod commit etme.
