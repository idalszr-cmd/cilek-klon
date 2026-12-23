# Çilek Klon

Web Programlama dersi dönem projesi: **cilek.com** (çocuk, genç ve bebek odası mobilyaları) sitesinin ön yüz klonu.

## Hedef site seçimi

cilek.com seçildi çünkü hem katalog (kategori, filtre, koleksiyon, kampanya) hem de kullanıcıya özel akışlar (sepet, favori, çok adımlı ödeme, sipariş geçmişi) içeriyor; ders gereksinimlerinin hepsini doğal biçimde karşılıyor.
Logo, metinler ve ürün adları kopyalanmadı: logo kendi çizdiğimiz SVG, ürün adları ve fiyatlar uydurma. Ürün fotoğrafları (`public/images/products`, 14 dosya) hocanın izniyle eğitim amaçlı cilek.com'dan elle seçildi ve yayımlanmayacaktır. Hedef sitenin API'sine otomatik istek atılmadı.

## Mimari

- **Nuxt 3** + Vue 3 `<script setup lang="ts">` + TypeScript strict
- **Express** (`server-api`, port 3001): herkese açık katalog verisi (ürün, kategori, marka, koleksiyon, kampanya, banner, yorum özeti)
- **Firebase** (Auth + Firestore): kullanıcı, sepet, favori, adres, sipariş, yorum
- **Pinia**: tarayıcıdaki anlık durum (sepet, favori, arayüz, katalog önbelleği)

Atomic Design: atom (store ve API yok), molekül (yalnızca props ve emits), organizma (store ve composable kullanabilir), layout (yalnızca slot), sayfa (veriyi çeker).

## Kurulum

```bash
npm install
cp .env.example .env     # Firebase değerlerini kendi bilgisayarında .env içine yaz
npm run api              # terminal 1: katalog API'si (http://localhost:3001)
npm run dev              # terminal 2: site (http://localhost:3000)
```

`.env` doldurulmadan da site açılır ve katalog çalışır; kayıt, giriş ve sipariş için Firebase değerleri gerekir.
`.env` dosyası git'e girmez. Firebase değerleri yalnızca `.env` içinde durur.
Örnek veriyi yeniden üretmek için `npm run seed`, kullanım haritası için `npm run harita` (`docs/KULLANIM-HARITASI.md`).
Firestore kuralları `firestore.rules` dosyasındadır; Firebase konsolundaki Rules sekmesine yapıştırılıp yayımlanmalıdır.
Üretim derlemesi: `npm run build` ve `npm run generate`.

## Klasör yapısı

```
components/atoms|molecules|organisms   Atomic Design bileşenleri
composables/                           useAuth, useCart, useProducts, useFormValidation, ...
layouts/                               default, auth, checkout, account
middleware/                            auth, guest, cart-not-empty
pages/                                 dosya tabanlı rotalar
plugins/                               Firebase ve kullanıcı verisi eşitleme
stores/                                Pinia store'ları
server-api/                            Express API ve örnek JSON verisi
types/  utils/  scripts/  docs/        tipler, yardımcılar, veri betikleri, kullanım haritası
```

## Sayfa ve render modu tablosu

`nuxt.config.ts` içindeki `routeRules` ile belirlenir.

| Mod | Sayfalar | Gerekçe |
|---|---|---|
| SSR | `/`, `/kategori/[slug]`, `/urun/[id]`, `/koleksiyon/[slug]`, `/kampanya/[slug]`, `/arama` | Katalog içeriği SEO için ilk yanıtta HTML olarak gelmeli; veri API'den gelir ve sık değişir |
| SSG | `/hakkimizda`, `/sss`, `/iletisim`, `/magaza`, `/gizlilik-politikasi`, `/iade-ve-degisim`, `/kullanim-kosullari` | İçerik nadiren değişir, build sırasında bir kez üretilir |
| CSR | `/sepet`, `/odeme`, `/siparis/[id]`, `/hesap/**`, `/favoriler`, `/giris`, `/kayit`, `/sifremi-unuttum` | Kullanıcıya özel veri Firebase'den tarayıcıda gelir, SEO gerekmez, middleware oturumu istemcide bekler |

## Sayfa listesi

- Alışveriş: ana sayfa, kategori (filtre, sıralama, sayfalama), arama, ürün detay, koleksiyon, kampanya
- Satın alma: sepet, ödeme (adres, kargo, ödeme), sipariş onayı
- Kimlik: giriş, kayıt, şifre sıfırlama
- Hesap: profil, siparişlerim (liste ve detay), adreslerim, favorilerim, yorumlarım
- Statik: hakkımızda, SSS, iletişim, en yakın mağaza, gizlilik, iade ve değişim, kullanım koşulları
- Sistem: 404 ve genel hata (`error.vue`)
- Modal ve çekmeceler: mini sepet, mobil menü, mobil filtre çekmecesi, hızlı ürün önizleme, adres ekle/düzenle, giriş modalı, toast

## Güvenlik notları

- Ödemede kart bilgisi alınmaz, yalnızca Kapıda Ödeme ve Havale/EFT vardır.
- Siparişler istemciden değiştirilemez ve silinemez, kullanıcı yalnızca kendi belgelerine erişir (`firestore.rules`).
- Giriş sonrası yönlendirme yalnızca site içi yollara izin verir.

## Bilinen eksikler

- Hero görseli içerik genişliğinde, tam genişlik değil; şeffaf header uygulanmadı.
- İletişim formu mesajı göndermez (demo).
- Hukuki metinler örnektir.
- Misafir sepeti ve favorileri yalnızca bellekte tutulur, sayfa yenilenince silinir. Giriş yapılınca Firestore'da saklanır.
