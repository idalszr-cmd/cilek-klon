import express from 'express'
import type { Request, Response } from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type {
  ApiError,
  Banner,
  Brand,
  Campaign,
  Category,
  PaginatedResponse,
  Product,
  ProductSort,
} from '../types/index'

const PORT = 3001
const DATA_DIR = join(process.cwd(), 'server-api', 'data')

const load = <T>(file: string): T =>
  JSON.parse(readFileSync(join(DATA_DIR, file), 'utf-8')) as T

const products = load<Product[]>('products.json')
const categories = load<Category[]>('categories.json')
const brands = load<Brand[]>('brands.json')
const campaigns = load<Campaign[]>('campaigns.json')
const banners = load<Banner[]>('banners.json')
const suggestions = load<string[]>('suggestions.json')

const SORTS: ProductSort[] = ['price-asc', 'price-desc', 'rating', 'newest']

const app = express()
app.use(cors())

const sendError = (res: Response, status: number, code: string, message: string) => {
  const body: ApiError = { error: { code, message } }
  res.status(status).json(body)
}

const asString = (v: unknown): string | undefined =>
  typeof v === 'string' && v !== '' ? v : undefined

const asNumber = (v: unknown): number | undefined => {
  const s = asString(v)
  if (s === undefined) return undefined
  const n = Number(s)
  return Number.isFinite(n) ? n : undefined
}

const normalize = (s: string): string =>
  s.replaceAll('İ', 'i').toLowerCase()
    .replaceAll('ı', 'i').replaceAll('ğ', 'g').replaceAll('ü', 'u')
    .replaceAll('ş', 's').replaceAll('ö', 'o').replaceAll('ç', 'c')

// Filtreleme ve sıralama: kategori, marka, kampanya, fiyat aralığı, arama kelimesi
const filterProducts = (query: Request['query']): Product[] | string => {
  let list = [...products]

  const category = asString(query.category)
  if (category) {
    const found = categories.find((c) => c.slug === category)
    list = found ? list.filter((p) => p.categoryId === found.id) : []
  }

  const brand = asString(query.brand)
  if (brand) {
    const found = brands.find((b) => b.slug === brand)
    list = found ? list.filter((p) => p.brandId === found.id) : []
  }

  const campaign = asString(query.campaign)
  if (campaign) {
    const found = campaigns.find((c) => c.slug === campaign)
    list = found ? list.filter((p) => p.campaignId === found.id) : []
  }

  const minPrice = asNumber(query.minPrice)
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)

  const maxPrice = asNumber(query.maxPrice)
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)

  const q = asString(query.q)
  if (q) {
    const needle = normalize(q)
    list = list.filter((p) => normalize(p.name).includes(needle))
  }

  const sort = asString(query.sort)
  if (sort) {
    if (!SORTS.includes(sort as ProductSort)) {
      return 'sort parametresi şunlardan biri olmalı: ' + SORTS.join(', ')
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    if (sort === 'newest') list.sort((a, b) => b.id - a.id)
  }

  return list
}

// Sayfalama: page ve limit parametreleri
const paginate = <T>(items: T[], query: Request['query']): PaginatedResponse<T> => {
  const page = Math.max(1, asNumber(query.page) ?? 1)
  const limit = Math.min(48, Math.max(1, asNumber(query.limit) ?? 12))
  const total = items.length
  const start = (page - 1) * limit
  return {
    data: items.slice(start, start + limit),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  }
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({ data: { status: 'ok' } })
})

// 2. Ürün listesi (filtre, sıralama, sayfalama)
app.get('/api/products', (req, res) => {
  const result = filterProducts(req.query)
  if (typeof result === 'string') return sendError(res, 400, 'INVALID_QUERY', result)
  res.json(paginate(result, req.query))
})

// 3. Benzer ürünler (/:id'den önce tanımlanmalı)
app.get('/api/products/:id/related', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id))
  if (!product) return sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 8)
  res.json({ data: related })
})

// 4. Ürün detay
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return sendError(res, 400, 'INVALID_ID', 'Geçersiz ürün numarası.')
  const product = products.find((p) => p.id === id)
  if (!product) return sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  res.json({ data: product })
})

// 5. Kategori listesi
app.get('/api/categories', (_req, res) => {
  res.json({ data: categories })
})

// 6. Kategori detay (ürün sayısıyla)
app.get('/api/categories/:slug', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug)
  if (!category) return sendError(res, 404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı.')
  const productCount = products.filter((p) => p.categoryId === category.id).length
  res.json({ data: { ...category, productCount } })
})

// 7. Marka listesi
app.get('/api/brands', (_req, res) => {
  res.json({ data: brands })
})

// 8. Marka detay
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) return sendError(res, 404, 'BRAND_NOT_FOUND', 'Marka bulunamadı.')
  const productCount = products.filter((p) => p.brandId === brand.id).length
  res.json({ data: { ...brand, productCount } })
})

// 9. Kampanya listesi
app.get('/api/campaigns', (_req, res) => {
  res.json({ data: campaigns })
})

// 10. Kampanya detay (ürünleriyle)
app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) return sendError(res, 404, 'CAMPAIGN_NOT_FOUND', 'Kampanya bulunamadı.')
  const campaignProducts = products.filter((p) => p.campaignId === campaign.id)
  res.json({ data: { campaign, products: campaignProducts } })
})

// 11. Bannerlar
app.get('/api/banners', (_req, res) => {
  res.json({ data: banners })
})

// 12. Arama (q zorunlu)
app.get('/api/search', (req, res) => {
  if (!asString(req.query.q)) return sendError(res, 400, 'MISSING_QUERY', 'q parametresi zorunludur.')
  const result = filterProducts(req.query)
  if (typeof result === 'string') return sendError(res, 400, 'INVALID_QUERY', result)
  res.json(paginate(result, req.query))
})

// 13. Arama önerileri
app.get('/api/suggestions', (req, res) => {
  const q = asString(req.query.q)
  const list = q ? suggestions.filter((s) => normalize(s).includes(normalize(q))) : suggestions
  res.json({ data: list })
})

app.use('/api', (_req, res) => {
  sendError(res, 404, 'NOT_FOUND', 'Böyle bir uç yok.')
})

app.listen(PORT, () => {
  console.log('API hazır: http://localhost:' + PORT + '/api')
})
