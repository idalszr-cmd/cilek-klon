import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { extname, basename } from 'node:path'

const DATA = 'server-api/data'
const DIR = 'public/images/products'
const EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.avif']

mkdirSync(DIR, { recursive: true })

const categories = JSON.parse(readFileSync(`${DATA}/categories.json`, 'utf-8'))
const products = JSON.parse(readFileSync(`${DATA}/products.json`, 'utf-8'))
const slugOf = new Map(categories.map((c) => [c.id, c.slug]))

const colorSlug = (c) =>
  c.toLowerCase().replaceAll('ı', 'i').replaceAll('ş', 's').replaceAll('ğ', 'g').replaceAll('ü', 'u').replaceAll('ö', 'o').replaceAll('ç', 'c')

// Klasördeki dosyalar: ad (uzantısız, küçük harf) -> gerçek dosya adı
const files = new Map()
for (const name of readdirSync(DIR)) {
  const ext = extname(name).toLowerCase()
  if (EXTS.includes(ext)) files.set(basename(name, extname(name)).toLowerCase(), name)
}

const url = (name) => `/images/products/${encodeURIComponent(name)}`

let linked = 0
const missing = new Set()

for (const p of products) {
  const slug = slugOf.get(p.categoryId)
  if (!slug) continue
  const color = colorSlug(p.color)

  // Önce renge özel dosya (karyolalar-ceviz.jpg), yoksa tür dosyası (karyolalar.jpg)
  const main = files.get(`${slug}-${color}`) ?? files.get(slug)
  if (!main) {
    missing.add(slug)
    continue
  }
  const second = files.get(`${slug}-${color}-2`) ?? files.get(`${slug}-2`)

  p.image = url(main)
  p.images = [main, second].filter((n) => typeof n === 'string').map(url)
  linked++
}

writeFileSync(`${DATA}/products.json`, JSON.stringify(products, null, 2))

console.log(`${linked} / ${products.length} ürüne gerçek görsel bağlandı.`)
if (missing.size > 0) {
  console.log(`Görseli olmayan ${missing.size} tür (yer tutucu kalır):`)
  for (const s of [...missing].sort()) console.log(`  - ${s}`)
}
