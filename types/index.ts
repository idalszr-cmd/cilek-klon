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
