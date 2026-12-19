import type { ApiResponse, Brand, Category, PaginatedResponse, Product, ProductQuery } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const baseURL = useRuntimeConfig().public.apiBase

  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])

  const fetchCategories = async (): Promise<Category[]> => {
    if (categories.value.length === 0) {
      const res = await $fetch<ApiResponse<Category[]>>('/categories', { baseURL })
      categories.value = res.data
    }
    return categories.value
  }

  const fetchBrands = async (): Promise<Brand[]> => {
    if (brands.value.length === 0) {
      const res = await $fetch<ApiResponse<Brand[]>>('/brands', { baseURL })
      brands.value = res.data
    }
    return brands.value
  }

  const fetchProducts = (query: ProductQuery = {}) =>
    $fetch<PaginatedResponse<Product>>('/products', { baseURL, query })

  const fetchProduct = async (id: number): Promise<Product> => {
    const res = await $fetch<ApiResponse<Product>>(`/products/${id}`, { baseURL })
    return res.data
  }

  const fetchRelated = async (id: number): Promise<Product[]> => {
    const res = await $fetch<ApiResponse<Product[]>>(`/products/${id}/related`, { baseURL })
    return res.data
  }

  return { categories, brands, fetchCategories, fetchBrands, fetchProducts, fetchProduct, fetchRelated }
})
