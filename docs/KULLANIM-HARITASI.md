# Kullanım Haritası

> `npm run harita` komutuyla otomatik üretilir. Hangi parçanın nerede kullanıldığını gösterir.

## Atomlar

- **BaseBadge** → sayfa: urun/[id]
- **BaseButton** → molecule: CartItem, CartRow, Pagination, SearchBar, ToastItem · organism: FilterSidebar, MiniCart, ReviewSection · sayfa: kategori/[slug], koleksiyon/[slug], sepet, urun/[id]
- **BaseCheckbox** → molecule: CartRow, FilterGroup
- **BaseDivider** → organism: CheckoutSummary, ReviewSection · sayfa: sepet, urun/[id]
- **BaseIcon** → molecule: CartItem, SearchBar, ToastItem · organism: AppHeader, MiniCart, MobileMenu
- **BaseImage** → molecule: CartItem, CartRow, CategoryTile, ProductGallery · organism: ProductCard
- **BaseInput** → molecule: SearchBar · organism: FilterSidebar
- **BasePrice** → molecule: CartItem, CartRow, ProductPrice · organism: CheckoutSummary, MiniCart
- **BaseRating** → organism: ReviewSection · sayfa: urun/[id]
- **BaseSelect** → molecule: SortSelect · organism: FilterSidebar, ReviewSection
- **BaseSkeleton** → sayfa: kategori/[slug], koleksiyon/[slug]
- **BaseSpinner** → molecule: CartRow · organism: ReviewSection · sayfa: sepet
- **BaseTag** → — henüz kullanılmıyor —
- **BaseTextarea** → molecule: CartRow · organism: ReviewSection
- **DiscountBadge** → molecule: ProductGallery · organism: ProductCard

## Molecule bileşenleri

- **Breadcrumb** → sayfa: kategori/[slug], koleksiyon/[slug], sepet, urun/[id]
- **CartItem** → organism: MiniCart · sayfa: sepet
- **CartRow** → — henüz kullanılmıyor —
- **CategoryTile** → — henüz kullanılmıyor —
- **FilterGroup** → — henüz kullanılmıyor —
- **FormField** → organism: FilterSidebar, ReviewSection
- **Pagination** → sayfa: kategori/[slug], koleksiyon/[slug]
- **ProductGallery** → sayfa: urun/[id]
- **ProductPrice** → organism: ProductCard · sayfa: urun/[id]
- **QuantitySelector** → molecule: CartItem, CartRow · sayfa: urun/[id]
- **SearchBar** → organism: AppHeader
- **SortSelect** → sayfa: kategori/[slug], koleksiyon/[slug]
- **StepIndicator** → — henüz kullanılmıyor —
- **ToastItem** → organism: ToastContainer

## Organism bileşenleri

- **AppFooter** → layout: default
- **AppHeader** → layout: default
- **CheckoutSummary** → sayfa: sepet
- **FilterSidebar** → sayfa: kategori/[slug]
- **MiniCart** → layout: default
- **MobileMenu** → layout: default
- **ProductCard** → sayfa: index, kategori/[slug], koleksiyon/[slug], urun/[id]
- **ReviewSection** → sayfa: urun/[id]
- **ToastContainer** → layout: default

## Pinia store'ları

- **useAuthStore** (auth.ts) → organism: AppHeader, ReviewSection · store: cart, favorites · composable: useAuth, useReviews · middleware: auth, guest · eklenti: init-auth.client, sync-user-data.client · yardımcı: waitForAuth
- **useCartStore** (cart.ts) → organism: AppHeader, CheckoutSummary · composable: useCart · middleware: cart-not-empty · eklenti: sync-user-data.client
- **useCatalogStore** (catalog.ts) → organism: AppHeader, FilterSidebar, MobileMenu · sayfa: kategori/[slug], koleksiyon/[slug], urun/[id] · composable: useProducts
- **useFavoritesStore** (favorites.ts) → organism: ProductCard · sayfa: urun/[id] · eklenti: sync-user-data.client
- **useUiStore** (ui.ts) → organism: AppHeader, MiniCart, MobileMenu, ToastContainer · composable: useToast

## Composable'lar

- **useAuth** (useAuth.ts) → — henüz kullanılmıyor —
- **useCart** (useCart.ts) → molecule: CartRow · organism: MiniCart, ProductCard · sayfa: sepet, urun/[id]
- **useDebounce** (useDebounce.ts) → — henüz kullanılmıyor —
- **useFormValidation** (useFormValidation.ts) → organism: ReviewSection
- **useProducts** (useProducts.ts) → sayfa: index, kategori/[slug], koleksiyon/[slug]
- **useReviews** (useReviews.ts) → organism: ReviewSection
- **useToast** (useToast.ts) → molecule: CartRow · organism: ProductCard, ReviewSection · sayfa: sepet · composable: useCart

## Route middleware

- **auth** → — henüz kullanılmıyor —
- **cart-not-empty** → — henüz kullanılmıyor —
- **guest** → — henüz kullanılmıyor —

## Layout (template) kullanımı

- **default** → sayfa: index, kategori/[slug], koleksiyon/[slug], sepet, urun/[id]

## Sayfalar ve kullandıkları parçalar

- **index** → bileşenler: ProductCard · store: —
- **kategori/[slug]** → bileşenler: BaseButton, BaseSkeleton, Breadcrumb, Pagination, SortSelect, FilterSidebar, ProductCard · store: useCatalogStore
- **koleksiyon/[slug]** → bileşenler: BaseButton, BaseSkeleton, Breadcrumb, Pagination, SortSelect, ProductCard · store: useCatalogStore
- **sepet** → bileşenler: BaseButton, BaseDivider, BaseSpinner, Breadcrumb, CartItem, CheckoutSummary · store: —
- **urun/[id]** → bileşenler: BaseBadge, BaseButton, BaseDivider, BaseRating, Breadcrumb, ProductGallery, ProductPrice, QuantitySelector, ProductCard, ReviewSection · store: useCatalogStore, useFavoritesStore

## Gereksinim kontrolü

| Kalem | Şu an | Asgari | Durum |
|---|---|---|---|
| Sayfa | 5 | 15 | eksik (10) |
| Layout | 1 | 4 | eksik (3) |
| Atom | 15 | 15 | tamam |
| Molecule | 14 | 12 | tamam |
| Organism | 9 | 8 | tamam |
| Pinia store | 5 | 5 | tamam |
| Composable | 7 | 6 | tamam |
| Route middleware | 3 | 3 | tamam |
| Dinamik/iç içe rota | 3 | 4 | eksik (1) |
| Express GET ucu | 13 | 12 | tamam |
| Firestore koleksiyonu | 4 | 4 | tamam |
| TypeScript tip/arayüz | 19 | 12 | tamam |
| Commit | 52 | 50 | tamam |

Firestore koleksiyonları: users, carts, favorites, reviews
