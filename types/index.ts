export interface Category {
  id: number
  name: string
  slug: string
}

export interface Brand {
  id: number
  name: string
  slug: string
  segment: string
}

export interface Campaign {
  id: number
  slug: string
  title: string
  discountPercent: number
}

export interface Banner {
  id: number
  title: string
  image: string
  link: string
}

export interface Product {
  id: number
  slug: string
  code: string
  name: string
  categoryId: number
  brandId: number
  price: number
  oldPrice: number | null
  campaignId: number | null
  rating: number
  reviewCount: number
  stock: number
  color: string
  image: string
  images: string[]
  description: string
}

export type ProductSort = 'price-asc' | 'price-desc' | 'rating' | 'newest'

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  data: T
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: Pagination
}

export interface ApiError {
  error: {
    code: string
    message: string
  }
}

export interface CartLine {
  productId: number
  code?: string
  name: string
  image: string
  price: number
  quantity: number
}

export interface AppUser {
  uid: string
  email: string
  displayName: string
}

export interface ProductQuery {
  category?: string
  brand?: string
  campaign?: string
  minPrice?: number
  maxPrice?: number
  q?: string
  sort?: ProductSort
  page?: number
  limit?: number
}

export type ToastType = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: number
  type: ToastType
  message: string
}

export type ModalName = 'login' | 'address' | 'quick-view'
export type DrawerName = 'mini-cart' | 'mobile-menu' | 'filters'

export interface ProductFilters {
  brand: string
  minPrice: string
  maxPrice: string
}

export interface Review {
  id: string
  productId: number
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: number
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  zip: string
  line: string
}

export type AddressInput = Omit<Address, 'id' | 'userId'>

export type ShippingMethod = 'standard' | 'store-pickup'
export type PaymentMethod = 'cash-on-delivery' | 'bank-transfer'
export type OrderStatus = 'received' | 'preparing' | 'shipped' | 'delivered'

export interface Order {
  id: string
  userId: string
  items: CartLine[]
  address: AddressInput
  shipping: ShippingMethod
  payment: PaymentMethod
  subtotal: number
  shippingFee: number
  total: number
  note: string
  status: OrderStatus
  createdAt: number
}

export type OrderInput = Omit<Order, 'id' | 'userId' | 'status' | 'createdAt'>

export interface FaqItem {
  question: string
  answer: string
}

export interface StoreInfo {
  name: string
  city: string
  address: string
  phone: string
}

export interface InfoSection {
  heading: string
  paragraphs: string[]
}

export interface ReviewWithProduct extends Review {
  productName: string
}
