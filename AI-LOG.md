# AI-LOG.md - Yapay Zeka Kullanım Günlüğü

Araç: Claude (sohbet)

## Kayıt 1 - Proje iskeleti
- **İstem:** Nuxt 3 projesini sıfırdan, Atomic Design klasör yapısıyla nasıl kurarım?
- **Değerlendirme:** Hazır başlatıcı yerine elle kurulum önerdi, her dosyanın amacını açıkladı.
- **Elle yapılan:** Komutları terminalde kendim çalıştırdım, tarayıcıda siteyi test ettim.

## Kayıt 2 - AGENTS.md
- **İstem:** Proje gereksinim belgesine göre ajan kural dosyası hazırla.
- **Değerlendirme:** Teknoloji yığını, Atomic Design kuralları ve yasaklar belgeyle uyumlu yazıldı.
- **Elle yapılan:** Dosyayı okuyup içeriği kontrol ettim, commit'ledim.

## Kayıt 3 - Örnek veri üretici
- **İstem:** 100 ürün, 10 kategori, 8 marka için telifsiz örnek veri scripti yaz.
- **Değerlendirme:** Script uydurma isimler ve yer tutucu görsel kullandı, belgedeki telif kuralına uygun.
- **Elle yapılan:** Scripti çalıştırıp çıkan JSON dosyalarını kontrol ettim.

## Kayıt 4 - Express API
- **İstem:** Filtre, sıralama ve sayfalama destekleyen 12 uçlu Express API yaz.
- **Değerlendirme:** İlk denemede sunucu dosyası oluşmadı, sonra iki kutu birleşince dosyaya fazladan bir satır girdi ve çalışmadı. Uçlar asgari şartı karşılıyor, hata kodları tutarlı.
- **Elle yapılan:** Hataları terminal çıktısından teşhis edip çöp satırı sildim, uçları tarayıcıda tek tek denedim.

## Kayıt 5 - İlk atom bileşeni (BaseButton)
- **İstem:** Atomic Design kurallarına uygun, store içermeyen bir düğme atomu yaz.
- **Değerlendirme:** Prop tabanlı (variant, size, loading), TypeScript tipli ve `<slot>` kullanıyor, atom kuralına uygun.
- **Elle yapılan:** Dört varyantı tarayıcıda denedim.

## Kayıt 6 - Temel atom bileşenleri
- **İstem:** Input, Badge, Price, Rating atomlarını store içermeyen, prop tabanlı ve TypeScript tipli yaz.
- **Değerlendirme:** `defineModel` ve `Intl.NumberFormat` kullandı, atom kurallarına uygun. Renkler CSS değişkenlerinden geliyor.
- **Elle yapılan:** Hepsini geçici test sayfasında tarayıcıda denedim.

## Kayıt 7 - İkinci atom grubu
- **İstem:** Icon, Checkbox, Tag, Spinner ve Select atomlarını store içermeden, prop/emit ile yaz.
- **Değerlendirme:** İkonlar paket kurmadan tek dosyada SVG olarak tanımlandı. `v-html` sadece koda sabit yazılmış SVG metinlerinde kullanıldı, güvenlik açısından kabul edilebilir.
- **Elle yapılan:** Hepsini geçici test sayfasında tarayıcıda denedim.

## Kayıt 8 - Üçüncü atom grubu
- **İstem:** Textarea, Radio, Skeleton, Divider ve Image atomlarını yaz, atom sayısı 15'e tamamlansın.
- **Değerlendirme:** Image atomu yüklenemeyen görselde yer tutucuya düşüyor, Skeleton yükleme durumları için lazım olacak. Hepsi prop tabanlı.
- **Elle yapılan:** Bozuk görsel adresiyle yedek görselin devreye girdiğini tarayıcıda doğruladım.

## Kayıt 9 - İlk molecule grubu
- **İstem:** FormField, SearchBar, QuantitySelector ve ProductPrice molecule'lerini sadece prop/emit ile çalışacak şekilde yaz.
- **Değerlendirme:** Hiçbiri store'a erişmiyor, atomları içe alıyor, bağımlılık yönü doğru. `defineModel` ile v-model desteği var.
- **Elle yapılan:** Arama gönderme, hata mesajı ve sayaç sınırlarını tarayıcıda denedim.

## Kayıt 10 - İkinci molecule grubu
- **İstem:** Breadcrumb, Pagination, CartItem ve SortSelect molecule'lerini yaz, sepet satırı için tip ekle.
- **Değerlendirme:** CartItem miktar değişimini ve silmeyi emit ile yukarı bildiriyor, store'a dokunmuyor. Sıralama seçenekleri API'dekiyle aynı.
- **Elle yapılan:** Sayfalama, miktar sınırları ve silme akışını tarayıcıda denedim.

## Kayıt 11 - Firebase bağlantısı
- **İstem:** Firebase'i runtimeConfig ve .env üzerinden, sadece istemci tarafında çalışan bir Nuxt eklentisiyle bağla.
- **Değerlendirme:** Yapılandırma değerleri kodda değil `.env` içinde, `.env.example` şablonu repoda. Eklenti `.client.ts` uzantılı, sunucuda çalışmıyor.
- **Elle yapılan:** Firebase projesini, Auth ve Firestore'u konsoldan kendim açtım, değerleri `.env` dosyasına kendim yazdım. Bağlantıyı tarayıcıda doğruladım.

## Kayıt 12 - Auth store
- **İstem:** Firebase Auth ile giriş, kayıt, çıkış ve şifre sıfırlama yapan bir Pinia store yaz, hata mesajları Türkçe olsun.
- **Değerlendirme:** `onAuthStateChanged` ile oturum yenilemede korunuyor. Hata kodları Türkçe mesaja çevriliyor. Eklenti adını alfabetik yükleme sırasına göre seçtirdim.
- **Elle yapılan:** Kayıt, yenileme, çıkış ve yanlış şifre senaryolarını tarayıcıda, kullanıcıyı da Firebase konsolunda doğruladım.

## Kayıt 13 - Catalog, cart ve favorites store'ları
- **İstem:** Katalog verisini Express'ten, sepet ve favorileri Firestore'dan yöneten Pinia store'ları yaz.
- **Değerlendirme:** Pinia yerel durumu tutuyor, Firestore kalıcı kopya. Girişte misafir sepeti ile hesap sepeti birleşiyor. Hocanın "Pinia yerel" açıklamasıyla uyumlu.
- **Elle yapılan:** Misafir sepeti, girişte birleşme, yenileme ve çıkışta sıfırlanmayı tarayıcıda, belgeleri Firestore konsolunda doğruladım.

## Kayıt 14 - UI store, composable'lar ve middleware
- **İstem:** ui store'u, 6 composable ve 3 route middleware yaz. Middleware'ler Firebase oturumu hazır olana kadar beklesin.
- **Değerlendirme:** Middleware'ler sunucuda çalışmıyor çünkü Firebase eklentisi sadece istemcide. Bu yüzden CSR sayfalarında kullanılacak. Form doğrulama `any` kullanmadan generic tiplerle yazıldı.
- **Elle yapılan:** Debounce gecikmesini, form hatalarını ve bildirimlerin silinmesini tarayıcıda denedim.

## Kayıt 15 - Üçüncü molecule grubu
- **İstem:** ToastItem, FilterGroup, CategoryTile ve StepIndicator molecule'lerini store'a erişmeden yaz.
- **Değerlendirme:** Hiçbiri store kullanmıyor. FilterGroup seçili değerleri `defineModel` ile dizi olarak yukarı bildiriyor. Bildirim durumunu store tutacak, ToastItem sadece görünüm.
- **Elle yapılan:** Seçim, kapatma ve adım ilerletme davranışlarını tarayıcıda denedim.

## Kayıt 16 - İlk organism'ler ve default layout
- **İstem:** AppHeader, AppFooter, ToastContainer ve ProductCard organism'lerini ve default layout'u yaz.
- **Değerlendirme:** Organism'ler store ve composable kullanabiliyor, molecule ve atomları birleştiriyor. Header kategorileri `useAsyncData` ile SSR'da çekiyor. Layout veri içermiyor, sadece yerleşim ve slot.
- **Elle yapılan:** Sepete ekleme, favori ve bildirimleri tarayıcıda, dar ekranda responsive davranışı pencereyi küçülterek denedim, konsolu hidrasyon hatası için kontrol ettim.

## Kayıt 17 - Kategori listeleme sayfası
- **İstem:** Filtre, sıralama ve sayfalama durumunu URL'de tutan kategori sayfasını ve FilterSidebar organism'ini yaz.
- **Değerlendirme:** Durum URL'den okunuyor, sayfa yenilenince kaybolmuyor. Yükleme (skeleton), hata (tekrar dene) ve boş durum ekranları var. Filtre paneli marka listesini store'dan aldığı için organism.
- **Elle yapılan:** Filtre, sıralama, sayfalama, boş sonuç ve API kapalıyken hata durumunu tarayıcıda denedim.

## Kayıt 18 - Ürün detay sayfası ve yorumlar
- **İstem:** Galeri, renk varyantı, miktar seçici, Firestore yorumları ve benzer ürünler içeren ürün detay sayfasını yaz.
- **Değerlendirme:** Yorumlar sadece istemcide yükleniyor (Firebase eklentisi `.client.ts`), bu yüzden SSR'da hidrasyon uyuşmazlığı olmuyor. Tek alanlı `where` sorgusu kullanıldı, sıralama istemcide yapıldığı için Firestore'da bileşik indeks gerekmedi. Sayfa anahtarı `fullPath` yapılmazsa varyant değişince eski ürün kalıyordu.
- **Elle yapılan:** Galeri, varyant geçişi, sepete ekleme, yorum doğrulaması ve 404 durumunu tarayıcıda denedim.

## Kayıt 19 - Sepet sayfası ve mini sepet çekmecesi
- **İstem:** Sepet sayfasını, ortak sipariş özeti organism'ini ve ui store ile yönetilen mini sepet çekmecesini yaz.
- **Değerlendirme:** Çekmecenin açık/kapalı durumu ui store'da, böylece header ve başka bileşenler aynı yerden açabiliyor. CheckoutSummary hem sepette hem ödemede kullanılacak. Header değişikliğini sed ile yaptırdım, grep ile doğruladım.
- **Elle yapılan:** Çekmece kapanma yollarını (dış tıklama, Esc, sayfa değişimi), boş sepet, kargo eşiği ve yenileme sonrası sepetin kalıcılığını denedim.

## Kayıt 20 - Veri modelini hedef siteye göre düzeltme
- **İstem:** cilek.com'un menü, ürün ve fiyat yapısına göre kategori ve örnek veriyi yeniden üret.
- **Değerlendirme:** İlk veri modelini siteye bakmadan uydurmuştum (halı, oyuncak gibi olmayan kategoriler, gerçekçi olmayan fiyatlar). Ekran görüntülerine bakıp ürün türlerini kategori, koleksiyonları marka yerine koydum. Koleksiyon ve ürün adları telif kuralı gereği uyduruldu.
- **Elle yapılan:** Hedef siteyi telefondan gezip ekran görüntüleri aldım, API uçlarını tarayıcıda doğruladım.

## Kayıt 21 - Hedef siteye görsel yaklaştırma
- **İstem:** cilek.com mobil ekran görüntülerine göre header, menü çekmecesi, ürün kartı, indirim rozeti ve fiyat biçimini yeniden yaz.
- **Değerlendirme:** Renkler ekran görüntüsünden gözle tahmin edildi, yazı tipi bilinmediği için sistem yazı tipi kullanıldı. Logo kendi çizdiğimiz basit bir SVG, telif kuralı gereği hedef sitenin logosu kullanılmadı. Menü etiketleri aynı, koleksiyon ve ürün adları uydurma.
- **Elle yapılan:** Menü, çekmeceler, koleksiyon sayfası ve kartları telefon ve masaüstü genişliğinde hedef sitenin ekran görüntüleriyle karşılaştırdım.

## Kayıt 22 - Masaüstü header, açılır menü ve sepet sayfası
- **İstem:** cilek.com masaüstü ekran görüntülerine göre açılır menülü header'ı ve tablo düzenli sepet sayfasını yaz.
- **Değerlendirme:** Menü açılışı JavaScript yerine CSS `:hover` ve `:focus-within` ile yapıldı, klavye ile de çalışıyor. Form alanı köşesi CSS değişkeniyle ayrıldı, ödeme sayfasında yuvarlak, diğerlerinde kare olacak. `lang=tr` olmadan büyük harf dönüşümü yanlış çıkıyordu, onu da ekledim.
- **Elle yapılan:** Menü, sepet toplamları ve onay kutusu doğrulamasını geniş ve dar pencerede, hedef siteyle yan yana karşılaştırarak denedim.

## Kayıt 23 - Hoca geri bildirimi, görseller ve kullanım haritası
- **İstem:** Hocanın "görseller konuya uygun olmalı" ve "videoda parçaların nerede kullanıldığı gösterilmeli" geri bildirimlerine göre ürün görselleri ve bir kullanım haritası betiği yaz.
- **Değerlendirme:** Gri yer tutucu kutular konuya uygun olmadığı için önce kendi çizdiğimiz mobilya illüstrasyonları denendi, sonra hocanın yeni açıklamasına göre bu yoldan vazgeçilip gerçek ürün görsellerine geçildi (Kayıt 24). Kullanım haritası betiği (`npm run harita`) bileşen etiketlerini ve store çağrılarını tarayarak `docs/KULLANIM-HARITASI.md` üretiyor; betiği geçici bir klasörde sahte projeyle çalıştırıp çıktıyı kontrol ettim.
- **Elle yapılan:** Haritayı projede çalıştırıp çıktısını kontrol ettim.

## Kayıt 24 - Gerçek ürün görselleri
- **İstem:** Hocanın "web sitesindeki görselleri alabilirsiniz, konuya uygun olmalı" açıklamasına göre ürün görsellerini gerçek fotoğraflarla değiştir.
- **Değerlendirme:** Gereksinim belgesi hedef sitenin gerçek API'lerine otomatik istek atmayı yasakladığı için toplu indirme betiği yazılmadı. Her ürün türü için sitenin koleksiyon sayfasındaki ilk ürünün tek görseli seçildi (14 dosya, `public/images/products`). Bir betik (`npm run gorsel`) dosya adlarını ürün türüne göre eşleyip ürün verisine bağlıyor; renge özel ya da ikinci görsel dosyası varsa onu da kullanıyor. İndirilen görsellerin türüne uygunluğu tek tek göz ile kontrol edildi. Görseller eğitim amaçlıdır, cilek.com'dan alınmıştır ve yayımlanmayacaktır.
- **Elle yapılan:** Kayıt sonrası sitede kartların ve ürün sayfalarının doğru görselle göründüğünü kontrol edeceğim.

## Kayıt 25 - Kimlik doğrulama ve hesap alanı
- **İstem:** Giriş, kayıt, şifre sıfırlama ve hesabım sayfalarını (profil, siparişler, adresler, yorumlar) mevcut bileşen ve store yapısına uygun yaz; giriş modalı ekle.
- **Değerlendirme:** Formlar `useFormValidation` ile istemci tarafında doğrulanıyor. `auth` ve `guest` middleware'leri sunucuda erken dönüp istemcide `waitForAuth()` bekliyor, çünkü Firebase oturumu yalnızca tarayıcıda biliniyor. `redirect` parametresi yalnızca `/` ile başlayan yollara izin veriyor (açık yönlendirme açığı olmasın diye). Bu bölümde Firebase gerçek anahtarlarıyla denenmedi, yalnızca sayfaların açıldığı ve konsolda hata olmadığı kontrol edildi.
- **Elle yapılan:** `.env` dosyasını kendim dolduracağım ve giriş, kayıt akışını uydurma bilgilerle deneyeceğim.

## Kayıt 26 - Ödeme akışı, sipariş ve adresler
- **İstem:** Adres, kargo ve ödeme adımlı ödeme sayfasını, sipariş onayını ve adres yönetimini yaz.
- **Değerlendirme:** Kart bilgisi alınmıyor, yalnızca Kapıda Ödeme ve Havale/EFT var. TC kimlik alanı bilinçli olarak eklenmedi. Siparişler Firestore'a yalnızca sahibinin `userId` değeriyle yazılıyor ve `firestore.rules` istemcinin sipariş güncellemesini ve silmesini engelliyor. Sepet boşken `cart-not-empty` middleware'i ödemeye girişi engelliyor.
- **Elle yapılan:** Ödeme akışını uydurma ad ve adresle uçtan uca deneyeceğim.

## Kayıt 27 - Arama, kampanya, favoriler ve statik sayfalar
- **İstem:** Arama, kampanya ve favoriler sayfalarını; hakkımızda, SSS, iletişim, mağaza, iade, gizlilik ve kullanım koşulları sayfalarını; 404 ve genel hata sayfasını yaz.
- **Değerlendirme:** Filtre, sıralama ve sayfa numarası URL'den okunuyor. Statik içerik `utils/content.ts` içinde tutuluyor, sayfalar yalnızca `InfoBlock` ve `AccordionItem` ile gösteriyor. Hukuki metinler örnektir. Favoriler sayfasında önce `definePageMeta({ ssr: false })` kullanılmıştı, bunu `routeRules` içine taşıyıp tek yerden yönetilir hale getirdim. İletişim formu doğrulama yapıyor ama mesajı hiçbir yere göndermiyor.
- **Elle yapılan:** Sayfaları tarayıcıda gezip başlıkları ve boş durumları kontrol edeceğim.

## Kayıt 28 - Render stratejisi ve Firestore güvenlik kuralları
- **İstem:** Sayfaları SSR, SSG ve CSR olarak dağıt ve Firestore'da her kullanıcının yalnızca kendi verisine erişebildiği kurallar yaz.
- **Değerlendirme:** Katalog sayfaları SEO için SSR, değişmeyen içerik sayfaları SSG, kullanıcıya özel sayfalar CSR yapıldı. Gerekçeler README'de. `firestore.rules` içinde `users`, `carts`, `favorites` belge kimliği uid ile eşleşiyor; `addresses`, `orders` `userId` alanı ile; `reviews` herkese okunur, yalnızca sahibi yazar. Kuralları Firebase konsoluna ben yapıştırıp yayımlayacağım, test modundan çıkacağım.
- **Elle yapılan:** Kuralları konsolda yayımlayıp başka hesapla veriye erişilemediğini deneyeceğim.

## Kayıt 29 - Hızlı önizleme modalı ve mobil filtre çekmecesi
- **İstem:** Gereksinim listesindeki hızlı ürün önizleme modalını ve mobil filtre panelini ekle.
- **Değerlendirme:** Önizleme için `ui` store'una `quickViewProduct` ve `openQuickView` eklendi, modal `Teleport` ile gövdeye çiziliyor ve Esc ile kapanıyor. Filtre çekmecesi masaüstündeki `FilterSidebar` bileşenini yeniden kullanıyor, böylece iki yerde ayrı filtre kodu yok. Dokunmatik cihazlarda "Hızlı Bak" düğmesi gizli, çünkü üzerine gelme (hover) yok.
- **Elle yapılan:** Telefon genişliğinde filtre çekmecesini ve önizleme modalını deneyeceğim.

## Kayıt 30 - Temiz kurulum testi ve son düzeltmeler
- **İstem:** Projeyi hocanın belgesiyle karşılaştır, hata varsa düzelt.
- **Değerlendirme:** Depo sıfırdan indirilip `.env` olmadan çalıştırıldığında Firebase eklentisi `auth/invalid-api-key` hatasıyla çöküyor ve sunucuda çizilen sayfa tarayıcıda kayboluyordu; eklenti artık eksik ayarda da siteyi açıyor. Üründe varyant kodu vardı ama veride varyantlı ürün olmadığı için hiç görünmüyordu; aynı koleksiyondaki farklı ölçüler varyant yapıldı. Logo ve stok etiketi görünümü düzeltildi. 22 adres masaüstü, tablet ve mobil genişlikte tarayıcı testiyle açıldı, hidrasyon uyarısı ve yatay taşma kalmadı.
- **Araç kullanımı:** Kayıt 25-30 arasında araç dosyaları doğrudan projeye yazdı ve testleri kendisi çalıştırdı.
