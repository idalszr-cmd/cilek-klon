import type { OrderStatus, PaymentMethod, ShippingMethod } from '~/types'

export const SHIPPING_LABELS: Record<ShippingMethod, string> = {
  standard: 'Standart Teslimat',
  'store-pickup': 'Mağazadan Teslim',
}

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  'cash-on-delivery': 'Kapıda Ödeme',
  'bank-transfer': 'Havale / EFT',
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  received: 'Sipariş alındı',
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi',
}

// Mağazadan teslimde kargo ücreti yoktur
export const shippingCost = (method: ShippingMethod, subtotal: number): number =>
  method === 'store-pickup' ? 0 : shippingFor(subtotal)

export const formatDate = (millis: number): string =>
  new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(millis))

// Sipariş numarası olarak belge kimliğinin son 8 karakteri gösterilir
export const shortOrderId = (id: string): string => id.slice(-8).toUpperCase()
