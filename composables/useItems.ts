export interface ItemFilters {
  os?: string
  type?: string
  architecture?: string
  license?: string
  categoryId?: number
  sort?: string
  search?: string
  page?: number
  limit?: number
}

export const useItems = () => {
  const { locale } = useI18n()

  const fetchItems = async (filters: ItemFilters = {}) => {
    const query = {
      ...filters,
      lang: locale.value,
    }

    const { data, error } = await useFetch('/api/items', {
      query,
    })

    if (error.value) {
      throw new Error(error.value.data?.message || 'Failed to fetch items')
    }

    return data.value
  }

  const fetchItem = async (slug: string) => {
    const { data, error } = await useFetch(`/api/items/${slug}`, {
      query: {
        lang: locale.value,
      },
    })

    if (error.value) {
      throw new Error(error.value.data?.message || 'Failed to fetch item')
    }

    return data.value
  }

  const fetchFeaturedItems = async (limit = 6) => {
    return await fetchItems({
      sort: 'popular',
      limit,
    })
  }

  const fetchLatestItems = async (limit = 12) => {
    return await fetchItems({
      sort: 'new',
      limit,
    })
  }

  return {
    fetchItems,
    fetchItem,
    fetchFeaturedItems,
    fetchLatestItems,
  }
}
