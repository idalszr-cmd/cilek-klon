const DIR = '/images/products'

// Her ürün türü için public/images/products içindeki görsel (bkz. scripts/apply-images.mjs)
export const CATEGORY_IMAGES: Record<string, string> = {
  'bebek-karyolalari': `${DIR}/bebek-karyolalari.webp`,
  karyolalar: `${DIR}/karyolalar.webp`,
  'alt-karyolalar': `${DIR}/alt-karyolalar.webp`,
  bazalar: `${DIR}/bazalar.jpg`,
  ranzalar: `${DIR}/ranzalar.jpg`,
  dolaplar: `${DIR}/dolaplar.jpg`,
  'calisma-masalari': `${DIR}/calisma-masalari.jpg`,
  kitapliklar: `${DIR}/kitapliklar.jpg`,
  sifonyerler: `${DIR}/sifonyerler.jpg`,
  komodinler: `${DIR}/komodinler.jpg`,
  'nevresim-takimlari': `${DIR}/nevresim-takimlari.jpg`,
  'yatak-ortuleri': `${DIR}/yatak-ortuleri.png`,
  aydinlatmalar: `${DIR}/aydinlatmalar.jpg`,
  aynalar: `${DIR}/aynalar.png`,
}

export const categoryImage = (slug: string): string => CATEGORY_IMAGES[slug] ?? `${DIR}/karyolalar.webp`
