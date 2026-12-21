import type { ApiResponse, Banner, Brand, Campaign, Category, PaginatedResponse, Product, ProductQuery } from '~/types'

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

  const fetchCampaigns = async (): Promise<Campaign[]> => {
    const res = await $fetch<ApiResponse<Campaign[]>>('/campaigns', { baseURL })
    return res.data
  }

  const fetchCampaign = async (slug: string): Promise<Campaign | null> => {
    try {
      const res = await $fetch<ApiResponse<{ campaign: Campaign }>>(`/campaigns/${slug}`, { baseURL })
      return res.data.campaign
    } catch {
      return null
    }
  }

  const fetchBanners = async (): Promise<Banner[]> => {
    const res = await $fetch<ApiResponse<Banner[]>>('/banners', { baseURL })
    return res.data
  }

  const fetchSuggestions = async (q = ''): Promise<string[]> => {
    const res = await $fetch<ApiResponse<string[]>>('/suggestions', { baseURL, query: { q } })
    return res.data
  }

  const searchProducts = (query: ProductQuery) =>
    $fetch<PaginatedResponse<Product>>('/search', { baseURL, query })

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

  return {
    categories,
    brands,
    fetchCategories,
    fetchBrands,
    fetchCampaigns,
    fetchCampaign,
    fetchBanners,
    fetchSuggestions,
    searchProducts,
    fetchProducts,
    fetchProduct,
    fetchRelated,
  }
})
