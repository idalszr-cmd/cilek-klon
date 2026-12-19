import { writeFileSync, mkdirSync } from 'node:fs'

const OUT = 'server-api/data'
mkdirSync(OUT, { recursive: true })

let seed = 42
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

const categories = [
  { id: 1, name: 'Bebek Odası', items: ['Beşik', 'Bebek Dolabı', 'Alt Değiştirme Komodini', 'Emzirme Koltuğu', 'Bebek Şifonyeri'] },
  { id: 2, name: 'Çocuk Odası', items: ['Karyola', 'Gardırop', 'Çalışma Masası', 'Kitaplık', 'Yatak Başlığı'] },
  { id: 3, name: 'Genç Odası', items: ['Genç Karyolası', 'Genç Gardırobu', 'Genç Çalışma Masası', 'Genç Komodin', 'Genç Kitaplığı'] },
  { id: 4, name: 'Yatak', items: ['Ortopedik Yatak', 'Yaylı Yatak', 'Bebek Yatağı', 'Yatak Koruyucu', 'Baza'] },
  { id: 5, name: 'Dekorasyon', items: ['Duvar Rafı', 'Duvar Saati', 'Tablo', 'Aynalı Raf', 'Dekoratif Kutu'] },
  { id: 6, name: 'Aydınlatma', items: ['Abajur', 'Gece Lambası', 'Avize', 'Masa Lambası', 'Aplik'] },
  { id: 7, name: 'Halı', items: ['Çocuk Halısı', 'Oyun Halısı', 'Yolluk', 'Kilim', 'Yuvarlak Halı'] },
  { id: 8, name: 'Tekstil', items: ['Nevresim Takımı', 'Uyku Tulumu', 'Battaniye', 'Perde', 'Yastık'] },
  { id: 9, name: 'Oyuncak', items: ['Ahşap Blok Seti', 'Oyun Çadırı', 'Salıncaklı At', 'Mutfak Seti', 'Yap Boz'] },
  { id: 10, name: 'Depolama', items: ['Oyuncak Sepeti', 'Raf Ünitesi', 'Ayakkabılık', 'Sandık', 'Düzenleyici Kutu'] },
]

const brandNames = ['Minik Dünya', 'Yıldız Mobilya', 'Bulut Kids', 'Orman Ev', 'Papatya Home', 'Gökkuşağı', 'Nar Design', 'Şeker Oda']
const brands = brandNames.map((name, i) => ({ id: i + 1, name, slug: slugify(name) }))

const colors = ['Beyaz', 'Ceviz']

const campaigns = [
  { id: 1, slug: 'yilbasi-indirimi', title: 'Yılbaşı İndirimi', discountPercent: 20 },
  { id: 2, slug: 'bebek-odasi-firsati', title: 'Bebek Odası Fırsatı', discountPercent: 15 },
  { id: 3, slug: 'sezon-sonu', title: 'Sezon Sonu Fırsatları', discountPercent: 30 },
]

const banners = [
  { id: 1, title: 'Yeni Sezon Çocuk Odaları', image: 'https://placehold.co/1200x400?text=Banner+1', link: '/category/cocuk-odasi' },
  { id: 2, title: 'Yılbaşı İndirimi', image: 'https://placehold.co/1200x400?text=Banner+2', link: '/campaign/yilbasi-indirimi' },
  { id: 3, title: 'Bebek Odası Fırsatı', image: 'https://placehold.co/1200x400?text=Banner+3', link: '/campaign/bebek-odasi-firsati' },
  { id: 4, title: 'Aydınlatma Koleksiyonu', image: 'https://placehold.co/1200x400?text=Banner+4', link: '/category/aydinlatma' },
]

const products = []
let id = 1
for (const cat of categories) {
  for (const item of cat.items) {
    for (const color of colors) {
      const name = item + ' ' + color
      const price = between(300, 9000)
      const onSale = rand() < 0.4
      const campaign = onSale ? campaigns[between(0, 2)] : null
      const finalPrice = campaign ? Math.round(price * (100 - campaign.discountPercent) / 100) : price
      products.push({
        id,
        slug: slugify(name) + '-' + id,
        name,
        categoryId: cat.id,
        brandId: between(1, 8),
        price: finalPrice,
        oldPrice: campaign ? price : null,
        campaignId: campaign ? campaign.id : null,
        rating: Math.round((3 + rand() * 2) * 10) / 10,
        reviewCount: between(0, 250),
        stock: between(0, 40),
        color,
        image: 'https://placehold.co/600x600?text=' + encodeURIComponent(name),
        images: [1, 2, 3].map((n) => 'https://placehold.co/600x600?text=' + encodeURIComponent(name + ' ' + n)),
        description: name + ' için örnek ürün açıklamasıdır. Bu veri eğitim amaçlı üretilmiştir.',
      })
      id++
    }
  }
}

const suggestions = ['karyola', 'gardırop', 'halı', 'abajur', 'yatak', 'oyuncak', 'bebek odası', 'çalışma masası']

const write = (file, data) => writeFileSync(OUT + '/' + file, JSON.stringify(data, null, 2))
write('categories.json', categories.map((c) => ({ id: c.id, name: c.name, slug: slugify(c.name) })))
write('brands.json', brands)
write('campaigns.json', campaigns)
write('banners.json', banners)
write('products.json', products)
write('suggestions.json', suggestions)

console.log(products.length + ' ürün, ' + categories.length + ' kategori, ' + brands.length + ' marka üretildi.')
