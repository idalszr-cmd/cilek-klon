import { writeFileSync, mkdirSync } from 'node:fs'

const OUT = 'server-api/data'
mkdirSync(OUT, { recursive: true })

let seed = 7
const rand = () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}
const between = (min, max) => Math.floor(min + rand() * (max - min + 1))

const slugify = (s) =>
  s.replaceAll('İ', 'i').toLowerCase()
    .replaceAll('ı', 'i').replaceAll('ğ', 'g').replaceAll('ü', 'u')
    .replaceAll('ş', 's').replaceAll('ö', 'o').replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const ALL = ['Genç', 'Montessori', 'Çocuk', 'Bebek']
const NOT_BABY = ['Genç', 'Montessori', 'Çocuk']

const types = [
  { name: 'Bebek Karyolaları', items: [['Bebek Karyolası', '(60x120 cm)']], min: 20000, max: 40000, segments: ['Bebek'] },
  { name: 'Karyolalar', items: [['Karyola', '(90x190 cm)'], ['Geniş Karyola', '(120x200 cm)']], min: 18000, max: 30000, segments: NOT_BABY },
  { name: 'Alt Karyolalar', items: [['Alt Karyola', '(90x190 cm)']], min: 8000, max: 12000, segments: NOT_BABY },
  { name: 'Bazalar', items: [['Baza', '(90x190 cm)'], ['Geniş Baza', '(120x200 cm)']], min: 25000, max: 36000, segments: NOT_BABY },
  { name: 'Ranzalar', items: [['Ranza', '']], min: 35000, max: 60000, segments: ['Genç', 'Çocuk'] },
  { name: 'Dolaplar', items: [['Dolap', '']], min: 30000, max: 70000, segments: ALL },
  { name: 'Çalışma Masaları', items: [['Çalışma Masası', '']], min: 14000, max: 25000, segments: NOT_BABY },
  { name: 'Kitaplıklar', items: [['Kitaplık', '']], min: 8000, max: 16000, segments: ALL },
  { name: 'Şifonyerler', items: [['Şifonyer', '']], min: 14000, max: 24000, segments: ALL },
  { name: 'Komodinler', items: [['Komodin', '']], min: 5000, max: 9000, segments: ALL },
  { name: 'Nevresim Takımları', items: [['Nevresim Takımı', '']], min: 2000, max: 6000, segments: ALL },
  { name: 'Yatak Örtüleri', items: [['Yatak Örtüsü', '']], min: 2500, max: 7000, segments: NOT_BABY },
  { name: 'Aydınlatmalar', items: [['Aydınlatma', '']], min: 1500, max: 6000, segments: ALL },
  { name: 'Aynalar', items: [['Ayna', '']], min: 3000, max: 8000, segments: ALL },
]

const collections = [
  { name: 'Lavanta', segment: 'Genç', color: 'Beyaz' },
  { name: 'Meşe', segment: 'Genç', color: 'Ceviz' },
  { name: 'Gökyüzü', segment: 'Genç', color: 'Gri' },
  { name: 'Ormanlık', segment: 'Montessori', color: 'Ceviz' },
  { name: 'Roket', segment: 'Çocuk', color: 'Beyaz' },
  { name: 'Safari', segment: 'Çocuk', color: 'Krem' },
  { name: 'Papatya Baby', segment: 'Bebek', color: 'Beyaz' },
  { name: 'Ceylan Baby', segment: 'Bebek', color: 'Krem' },
].map((c, i) => ({ ...c, id: i + 1, slug: slugify(c.name) }))

const categories = types.map((t, i) => ({ id: i + 1, name: t.name, slug: slugify(t.name) }))
const brands = collections.map((c) => ({ id: c.id, name: c.name, slug: c.slug, segment: c.segment }))

const campaigns = [
  { id: 1, slug: 'yilsonu-indirimi', title: 'Yılsonu İndirimi', discountPercent: 30 },
  { id: 2, slug: 'hediye-yatak-firsati', title: 'Hediye Yatak Fırsatı', discountPercent: 25 },
  { id: 3, slug: 'pesin-fiyat-avantaji', title: 'Peşin Fiyat Avantajı', discountPercent: 20 },
]

const banners = [
  { id: 1, title: 'Yılsonu İndirimi', image: 'https://placehold.co/1200x500?text=Yilsonu+Indirimi', link: '/kampanya/yilsonu-indirimi' },
  { id: 2, title: 'Hediye Yatak Fırsatı', image: 'https://placehold.co/1200x500?text=Hediye+Yatak', link: '/kampanya/hediye-yatak-firsati' },
  { id: 3, title: 'Bebek Odası Koleksiyonları', image: 'https://placehold.co/1200x500?text=Bebek+Odalari', link: '/kategori/bebek-karyolalari' },
  { id: 4, title: 'Aksesuarlar', image: 'https://placehold.co/1200x500?text=Aksesuarlar', link: '/kategori/aydinlatmalar' },
]

const products = []
let id = 1
for (const col of collections) {
  types.forEach((type, typeIndex) => {
    if (!type.segments.includes(col.segment)) return
    for (const [label, size] of type.items) {
      const name = `${col.name} ${label}${size ? ' ' + size : ''}`
      const base = between(type.min / 10, type.max / 10) * 10
      const campaign = rand() < 0.6 ? campaigns[between(0, 2)] : null
      const price = campaign ? Math.round((base * (100 - campaign.discountPercent)) / 100 / 10) * 10 : base
      products.push({
        id,
        slug: slugify(name) + '-' + id,
        code: `20.21.${1000 + id}.01`,
        name,
        categoryId: typeIndex + 1,
        brandId: col.id,
        price,
        oldPrice: campaign ? base : null,
        campaignId: campaign ? campaign.id : null,
        rating: Math.round((3 + rand() * 2) * 10) / 10,
        reviewCount: between(0, 250),
        stock: between(0, 40),
        color: col.color,
        image: 'https://placehold.co/600x600?text=' + encodeURIComponent(name),
        images: [1, 2, 3].map((n) => 'https://placehold.co/600x600?text=' + encodeURIComponent(name + ' ' + n)),
        description: name + ' için örnek ürün açıklamasıdır. Bu veri eğitim amaçlı üretilmiştir.',
      })
      id++
    }
  })
}

const suggestions = ['karyola', 'baza', 'ranza', 'dolap', 'çalışma masası', 'nevresim', 'aydınlatma', 'bebek karyolası']

const write = (file, data) => writeFileSync(OUT + '/' + file, JSON.stringify(data, null, 2))
write('categories.json', categories)
write('brands.json', brands)
write('campaigns.json', campaigns)
write('banners.json', banners)
write('products.json', products)
write('suggestions.json', suggestions)

console.log(products.length + ' ürün, ' + categories.length + ' kategori, ' + brands.length + ' koleksiyon üretildi.')
