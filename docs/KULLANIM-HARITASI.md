# Kullanım Haritası

> `npm run harita` komutuyla otomatik üretilir. Hangi parçanın nerede kullanıldığını gösterir.

## Atomlar

- **BaseBadge** → molecule: AddressCard · organism: OrderDetail · sayfa: hesap/siparisler/index, urun/[id]
- **BaseButton** → molecule: AddressCard, CartItem, CartRow, Pagination, QuantitySelector, SearchBar, ToastItem · organism: AddressForm, FilterSidebar, LoginForm, MiniCart, QuickViewModal, RegisterForm, ResetPasswordForm, ReviewSection · sayfa: arama, favoriler, hesap/adresler, hesap/index, hesap/siparisler/[id], hesap/siparisler/index, hesap/yorumlar, iletisim, kampanya/[slug], kategori/[slug], koleksiyon/[slug], odeme, sepet, siparis/[id], urun/[id]
- **BaseCheckbox** → molecule: FilterGroup · sayfa: sepet
- **BaseDivider** → organism: CheckoutSummary, ReviewSection · sayfa: urun/[id]
- **BaseIcon** → molecule: AccordionItem, CartItem, SearchBar, ToastItem · organism: AddressModal, AppHeader, AuthModal, FilterDrawer, MiniCart, MobileMenu, QuickViewModal
- **BaseImage** → molecule: CartItem, CartRow, CategoryTile, ProductGallery · organism: OrderDetail, ProductCard, QuickViewModal
- **BaseInput** → molecule: SearchBar · organism: AddressForm, FilterSidebar, LoginForm, RegisterForm, ResetPasswordForm · sayfa: hesap/index, iletisim
- **BaseLogo** → layout: auth, checkout
- **BasePrice** → molecule: CartItem, CartRow, OptionCard, ProductPrice · organism: CheckoutSummary, MiniCart, OrderDetail · sayfa: hesap/siparisler/index, sepet
- **BaseRating** → organism: ReviewSection · sayfa: hesap/yorumlar, urun/[id]
- **BaseSelect** → molecule: SortSelect · organism: FilterSidebar, ReviewSection · sayfa: magaza
- **BaseSkeleton** → sayfa: arama, kampanya/[slug], kategori/[slug], koleksiyon/[slug]
- **BaseSpinner** → organism: ReviewSection · sayfa: favoriler, hesap/adresler, hesap/siparisler/[id], hesap/siparisler/index, hesap/yorumlar, odeme, sepet, siparis/[id]
- **BaseTag** → sayfa: arama
- **BaseTextarea** → organism: AddressForm, ReviewSection · sayfa: iletisim, sepet
- **DiscountBadge** → molecule: ProductGallery · organism: ProductCard · sayfa: index, kampanya/[slug]

## Molecule bileşenleri

- **AccordionItem** → sayfa: sss
- **AddressCard** → sayfa: hesap/adresler, odeme
- **Breadcrumb** → sayfa: arama, favoriler, gizlilik-politikasi, hakkimizda, hesap/siparisler/[id], iade-ve-degisim, iletisim, kampanya/[slug], kategori/[slug], koleksiyon/[slug], kullanim-kosullari, magaza, sss, urun/[id]
- **CartItem** → organism: MiniCart
- **CartRow** → sayfa: sepet
- **CategoryTile** → sayfa: index
- **FilterGroup** → — henüz kullanılmıyor —
- **FormField** → organism: AddressForm, FilterSidebar, LoginForm, RegisterForm, ResetPasswordForm, ReviewSection · sayfa: hesap/index, iletisim, magaza
- **InfoBlock** → sayfa: gizlilik-politikasi, hakkimizda, iade-ve-degisim, kullanim-kosullari
- **OptionCard** → sayfa: odeme
- **Pagination** → sayfa: arama, kampanya/[slug], kategori/[slug], koleksiyon/[slug]
- **ProductGallery** → sayfa: urun/[id]
- **ProductPrice** → organism: ProductCard, QuickViewModal · sayfa: urun/[id]
- **QuantitySelector** → molecule: CartItem, CartRow · sayfa: urun/[id]
- **SearchBar** → organism: AppHeader · sayfa: arama
- **SortSelect** → sayfa: arama, kampanya/[slug], kategori/[slug], koleksiyon/[slug]
- **StepIndicator** → sayfa: odeme
- **ToastItem** → organism: ToastContainer

## Organism bileşenleri

- **AccountSidebar** → layout: account
- **AddressForm** → organism: AddressModal · sayfa: odeme
- **AddressModal** → sayfa: hesap/adresler, odeme
- **AppFooter** → layout: account, default
- **AppHeader** → layout: account, default
- **AuthModal** → layout: default
- **CheckoutSummary** → sayfa: odeme
- **FilterDrawer** → sayfa: kategori/[slug]
- **FilterSidebar** → organism: FilterDrawer · sayfa: kategori/[slug]
- **HeroCarousel** → sayfa: index
- **LoginForm** → organism: AuthModal · sayfa: giris
- **MiniCart** → layout: account, default
- **MobileMenu** → layout: account, default
- **OrderDetail** → sayfa: hesap/siparisler/[id], siparis/[id]
- **ProductCard** → sayfa: arama, favoriler, index, kampanya/[slug], kategori/[slug], koleksiyon/[slug], urun/[id]
- **QuickViewModal** → layout: default
- **RegisterForm** → sayfa: kayit
- **ResetPasswordForm** → sayfa: sifremi-unuttum
- **ReviewSection** → sayfa: urun/[id]
- **ToastContainer** → layout: account, auth, checkout, default
- **TrustBar** → sayfa: index

## Pinia store'ları

- **useAddressesStore** (addresses.ts) → organism: AddressForm · sayfa: hesap/adresler, odeme · eklenti: sync-user-data.client
- **useAuthStore** (auth.ts) → organism: AccountSidebar, AppHeader, ReviewSection · sayfa: sepet · store: addresses, cart, favorites, orders · composable: useAuth, useMyReviews, useReviews · middleware: auth, guest · eklenti: init-auth.client, sync-user-data.client · yardımcı: waitForAuth
- **useCartStore** (cart.ts) → organism: AppHeader, CheckoutSummary · sayfa: odeme · composable: useCart · middleware: cart-not-empty · eklenti: sync-user-data.client
- **useCatalogStore** (catalog.ts) → organism: AppHeader, FilterSidebar, MobileMenu · sayfa: arama, favoriler, index, kampanya/[slug], kategori/[slug], koleksiyon/[slug], urun/[id] · composable: useMyReviews, useProducts
- **useFavoritesStore** (favorites.ts) → organism: ProductCard · sayfa: favoriler, urun/[id] · eklenti: sync-user-data.client
- **useOrdersStore** (orders.ts) → sayfa: hesap/siparisler/[id], hesap/siparisler/index, odeme, siparis/[id] · eklenti: sync-user-data.client
- **useUiStore** (ui.ts) → organism: AppHeader, AuthModal, FilterDrawer, MiniCart, MobileMenu, ProductCard, QuickViewModal, ToastContainer · sayfa: kategori/[slug], sepet · composable: useToast

## Composable'lar

- **useAuth** (useAuth.ts) → organism: LoginForm, RegisterForm, ResetPasswordForm · sayfa: hesap/index
- **useCart** (useCart.ts) → organism: MiniCart, ProductCard, QuickViewModal · sayfa: sepet, urun/[id]
- **useDebounce** (useDebounce.ts) → — henüz kullanılmıyor —
- **useFormValidation** (useFormValidation.ts) → organism: AddressForm, LoginForm, RegisterForm, ResetPasswordForm, ReviewSection · sayfa: hesap/index, iletisim
- **useMyReviews** (useMyReviews.ts) → sayfa: hesap/yorumlar
- **useProducts** (useProducts.ts) → sayfa: index, kampanya/[slug], kategori/[slug], koleksiyon/[slug]
- **useReviews** (useReviews.ts) → organism: ReviewSection
- **useToast** (useToast.ts) → organism: AccountSidebar, AddressForm, LoginForm, ProductCard, RegisterForm, ReviewSection · sayfa: hesap/adresler, hesap/index, iletisim, odeme, sepet · composable: useCart

## Route middleware

- **auth** → sayfa: hesap/adresler, hesap/index, hesap/siparisler/[id], hesap/siparisler/index, hesap/yorumlar, odeme, siparis/[id]
- **cart-not-empty** → sayfa: odeme
- **guest** → sayfa: giris, kayit, sifremi-unuttum

## Layout (template) kullanımı

- **account** → sayfa: hesap/adresler, hesap/index, hesap/siparisler/[id], hesap/siparisler/index, hesap/yorumlar
- **auth** → sayfa: giris, kayit, sifremi-unuttum
- **checkout** → sayfa: odeme
- **default** → sayfa: arama, favoriler, gizlilik-politikasi, hakkimizda, iade-ve-degisim, iletisim, index, kampanya/[slug], kategori/[slug], koleksiyon/[slug], kullanim-kosullari, magaza, sepet, siparis/[id], sss, urun/[id]

## Sayfalar ve kullandıkları parçalar

- **arama** → bileşenler: BaseButton, BaseSkeleton, BaseTag, Breadcrumb, Pagination, SearchBar, SortSelect, ProductCard · store: useCatalogStore
- **favoriler** → bileşenler: BaseButton, BaseSpinner, Breadcrumb, ProductCard · store: useFavoritesStore, useCatalogStore
- **giris** → bileşenler: LoginForm · store: —
- **gizlilik-politikasi** → bileşenler: Breadcrumb, InfoBlock · store: —
- **hakkimizda** → bileşenler: Breadcrumb, InfoBlock · store: —
- **hesap/adresler** → bileşenler: BaseButton, BaseSpinner, AddressCard, AddressModal · store: useAddressesStore
- **hesap/index** → bileşenler: BaseButton, BaseInput, FormField · store: —
- **hesap/siparisler/[id]** → bileşenler: BaseButton, BaseSpinner, Breadcrumb, OrderDetail · store: useOrdersStore
- **hesap/siparisler/index** → bileşenler: BaseBadge, BaseButton, BasePrice, BaseSpinner · store: useOrdersStore
- **hesap/yorumlar** → bileşenler: BaseButton, BaseRating, BaseSpinner · store: —
- **iade-ve-degisim** → bileşenler: Breadcrumb, InfoBlock · store: —
- **iletisim** → bileşenler: BaseButton, BaseInput, BaseTextarea, Breadcrumb, FormField · store: —
- **index** → bileşenler: DiscountBadge, CategoryTile, HeroCarousel, ProductCard, TrustBar · store: useCatalogStore
- **kampanya/[slug]** → bileşenler: BaseButton, BaseSkeleton, DiscountBadge, Breadcrumb, Pagination, SortSelect, ProductCard · store: useCatalogStore
- **kategori/[slug]** → bileşenler: BaseButton, BaseSkeleton, Breadcrumb, Pagination, SortSelect, FilterDrawer, FilterSidebar, ProductCard · store: useUiStore, useCatalogStore
- **kayit** → bileşenler: RegisterForm · store: —
- **koleksiyon/[slug]** → bileşenler: BaseButton, BaseSkeleton, Breadcrumb, Pagination, SortSelect, ProductCard · store: useCatalogStore
- **kullanim-kosullari** → bileşenler: Breadcrumb, InfoBlock · store: —
- **magaza** → bileşenler: BaseSelect, Breadcrumb, FormField · store: —
- **odeme** → bileşenler: BaseButton, BaseSpinner, AddressCard, OptionCard, StepIndicator, AddressForm, AddressModal, CheckoutSummary · store: useCartStore, useAddressesStore, useOrdersStore
- **sepet** → bileşenler: BaseButton, BaseCheckbox, BasePrice, BaseSpinner, BaseTextarea, CartRow · store: useAuthStore, useUiStore
- **sifremi-unuttum** → bileşenler: ResetPasswordForm · store: —
- **siparis/[id]** → bileşenler: BaseButton, BaseSpinner, OrderDetail · store: useOrdersStore
- **sss** → bileşenler: AccordionItem, Breadcrumb · store: —
- **urun/[id]** → bileşenler: BaseBadge, BaseButton, BaseDivider, BaseRating, Breadcrumb, ProductGallery, ProductPrice, QuantitySelector, ProductCard, ReviewSection · store: useCatalogStore, useFavoritesStore

## Gereksinim kontrolü

| Kalem | Şu an | Asgari | Durum |
|---|---|---|---|
| Sayfa | 25 | 15 | tamam |
| Layout | 4 | 4 | tamam |
| Atom | 16 | 15 | tamam |
| Molecule | 18 | 12 | tamam |
| Organism | 21 | 8 | tamam |
| Pinia store | 7 | 5 | tamam |
| Composable | 8 | 6 | tamam |
| Route middleware | 3 | 3 | tamam |
| Dinamik/iç içe rota | 6 | 4 | tamam |
| Express GET ucu | 13 | 12 | tamam |
| Firestore koleksiyonu | 6 | 4 | tamam |
| TypeScript tip/arayüz | 30 | 12 | tamam |
| Commit | 65 | 50 | tamam |

Firestore koleksiyonları: addresses, users, carts, favorites, orders, reviews
