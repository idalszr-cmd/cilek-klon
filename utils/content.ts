import type { FaqItem, InfoSection, StoreInfo } from '~/types'

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Siparişim ne zaman teslim edilir?',
    answer: 'Siparişler onaydan sonra yaklaşık 2 hafta içinde adresinize teslim edilir. Teslimat günü önceden telefonla bildirilir.',
  },
  {
    question: 'Kurulum ücretli mi?',
    answer: 'Hayır. Standart teslimatta ürünlerin kurulumu ücretsiz yapılır.',
  },
  {
    question: 'Kargo ücreti ne kadar?',
    answer: '1.500 TL ve üzeri siparişlerde kargo ücretsizdir. Altındaki siparişlerde 50 TL kargo ücreti alınır. Mağazadan teslimde kargo ücreti yoktur.',
  },
  {
    question: 'Hangi ödeme yöntemlerini kullanabilirim?',
    answer: 'Bu demo sitede kapıda ödeme ve havale / EFT seçenekleri bulunur. Kart bilgisi alınmaz.',
  },
  {
    question: 'Ürünü iade edebilir miyim?',
    answer: 'Teslimattan sonra 14 gün içinde, kullanılmamış ve paketi açılmamış ürünler iade edilebilir. Ayrıntılar için iade ve değişim sayfasına bakın.',
  },
  {
    question: 'Siparişimin durumunu nasıl görürüm?',
    answer: 'Giriş yaptıktan sonra Hesabım bölümündeki Siparişlerim sayfasından tüm siparişlerinizi ve durumlarını görebilirsiniz.',
  },
]

export const STORES: StoreInfo[] = [
  { name: 'Çilek Klon İstanbul Maslak', city: 'İstanbul', address: 'Örnek Mah. Mobilya Cad. No: 12', phone: '0212 000 00 01' },
  { name: 'Çilek Klon İstanbul Kadıköy', city: 'İstanbul', address: 'Örnek Mah. Bahariye Sok. No: 8', phone: '0216 000 00 02' },
  { name: 'Çilek Klon Ankara Çankaya', city: 'Ankara', address: 'Örnek Mah. Tunalı Cad. No: 25', phone: '0312 000 00 03' },
  { name: 'Çilek Klon İzmir Bornova', city: 'İzmir', address: 'Örnek Mah. Ege Cad. No: 41', phone: '0232 000 00 04' },
  { name: 'Çilek Klon Bursa Nilüfer', city: 'Bursa', address: 'Örnek Mah. Fethiye Cad. No: 6', phone: '0224 000 00 05' },
  { name: 'Çilek Klon Yalova Merkez', city: 'Yalova', address: 'Örnek Mah. Atatürk Cad. No: 3', phone: '0226 000 00 06' },
]

export const ABOUT_SECTIONS: InfoSection[] = [
  {
    heading: 'Biz Kimiz?',
    paragraphs: [
      'Çilek Klon, bir üniversite dersi kapsamında hazırlanmış eğitim amaçlı bir e-ticaret ön yüz projesidir. Gerçek bir mağaza değildir ve ürün satışı yapmaz.',
      'Çocuk, genç ve bebek odası mobilyaları üzerine kurulu örnek bir mağazanın alışveriş akışını (arama, ürün, sepet, ödeme, sipariş) uçtan uca gösterir.',
    ],
  },
  {
    heading: 'Nasıl Çalışır?',
    paragraphs: [
      'Ürün kataloğu yerel bir Express sunucusundan gelir. Kullanıcı hesabı, sepet, favoriler, adresler, siparişler ve yorumlar Firebase üzerinde saklanır.',
      'Örnek ürün adları ve açıklamaları bu proje için üretilmiştir. Ürün fotoğrafları yalnızca eğitim amacıyla kullanılmıştır ve proje yayımlanmaz.',
    ],
  },
]

export const RETURNS_SECTIONS: InfoSection[] = [
  {
    heading: 'İade Koşulları',
    paragraphs: [
      'Teslimat tarihinden itibaren 14 gün içinde, kullanılmamış ve orijinal ambalajında olan ürünler iade edilebilir.',
      'Montajı yapılmış ürünlerde iade, ürünün sökülmesi ve hasarsız olması koşuluyla değerlendirilir.',
    ],
  },
  {
    heading: 'Değişim',
    paragraphs: [
      'Renk veya model değişimi için iade süresi içinde müşteri hizmetleriyle iletişime geçin. Fiyat farkı varsa ödenir veya iade edilir.',
    ],
  },
  {
    heading: 'Hasarlı Ürün',
    paragraphs: [
      'Teslimat sırasında hasarlı gelen ürünleri teslim tutanağına yazdırın ve aynı gün müşteri hizmetlerine bildirin.',
    ],
  },
]

export const PRIVACY_SECTIONS: InfoSection[] = [
  {
    heading: 'Toplanan Bilgiler',
    paragraphs: [
      'Hesap oluştururken ad ve e-posta, sipariş verirken teslimat adresi ve telefon bilgisi alınır. Kart bilgisi alınmaz.',
    ],
  },
  {
    heading: 'Bilgilerin Kullanımı',
    paragraphs: [
      'Bilgiler yalnızca hesabınızı yönetmek ve siparişinizi teslim etmek için kullanılır, üçüncü kişilerle paylaşılmaz.',
      'Bu site eğitim amaçlı bir projedir; girdiğiniz verilerin gerçek olması gerekmez, uydurma bilgi kullanmanız önerilir.',
    ],
  },
  {
    heading: 'Haklarınız',
    paragraphs: [
      'Hesabınızdaki bilgileri Hesabım sayfasından güncelleyebilir, adreslerinizi ve yorumlarınızı silebilirsiniz.',
    ],
  },
]

export const TERMS_SECTIONS: InfoSection[] = [
  {
    heading: 'Genel',
    paragraphs: [
      'Bu site eğitim amaçlıdır. Sitedeki ürünler, fiyatlar ve kampanyalar örnektir; gerçek bir satış sözleşmesi oluşturmaz.',
    ],
  },
  {
    heading: 'Kullanıcı Sorumluluğu',
    paragraphs: [
      'Kullanıcı, hesap bilgilerinin gizliliğinden sorumludur. Başkasına ait kişisel verileri sisteme girmemelidir.',
    ],
  },
  {
    heading: 'Fikri Haklar',
    paragraphs: [
      'Sitedeki görseller eğitim amacıyla kullanılmıştır. Proje ticari amaçla kullanılamaz ve yayımlanamaz.',
    ],
  },
]
