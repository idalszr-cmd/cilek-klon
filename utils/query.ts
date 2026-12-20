import type { ProductSort } from '~/types'

const SORTS: ProductSort[] = ['price-asc', 'price-desc', 'rating', 'newest']

export const firstString = (value: unknown): string => {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' ? v : ''
}

export const toNumber = (value: string): number | undefined => {
  if (value === '') return undefined
  const n = Number(value)
  return Number.isFinite(n) ? n : undefined
}

export const toSort = (value: string): ProductSort | undefined =>
  SORTS.find((s) => s === value)
