import type { ProductQuery } from '~/types'

export const useProducts = (key: string, query: MaybeRefOrGetter<ProductQuery> = {}) => {
  const catalog = useCatalogStore()

  return useAsyncData(key, () => catalog.fetchProducts(toValue(query)), {
    watch: [() => toValue(query)],
  })
}
