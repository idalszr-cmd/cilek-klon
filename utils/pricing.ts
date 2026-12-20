export const FREE_SHIPPING_THRESHOLD = 1500
export const SHIPPING_FEE = 50

export const shippingFor = (subtotal: number): number =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE

export const discountPercent = (price: number, oldPrice: number | null): number =>
  oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0
