<script setup lang="ts">
import { Filter, X } from 'lucide-vue-next'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { fetchItems } = useItems()

const items = ref([])
const pagination = ref({})
const loading = ref(true)
const showFilters = ref(false)

const filters = reactive({
  os: (route.query.os as string) || '',
  type: (route.query.type as string) || '',
  architecture: (route.query.architecture as string) || '',
  license: (route.query.license as string) || '',
  sort: (route.query.sort as string) || 'popular',
  search: (route.query.search as string) || '',
  page: parseInt(route.query.page as string) || 1,
})

const osOptions = [
  { value: '', label: 'All' },
  { value: 'WINDOWS', label: 'Windows' },
  { value: 'MACOS', label: 'macOS' },
  { value: 'LINUX', label: 'Linux' },
  { value: 'CROSS_PLATFORM', label: 'Cross-platform' },
]

const typeOptions = [
  { value: '', label: 'All' },
  { value: 'PROGRAM', label: 'Program' },
  { value: 'BUILD', label: 'Build' },
]

const architectureOptions = [
  { value: '', label: 'All' },
  { value: 'X64', label: 'x64' },
  { value: 'X86', label: 'x86' },
  { value: 'ARM64', label: 'ARM64' },
  { value: 'UNIVERSAL', label: 'Universal' },
]

const licenseOptions = [
  { value: '', label: 'All' },
  { value: 'FREE', label: 'Free' },
  { value: 'OPENSOURCE', label: 'Open Source' },
  { value: 'TRIAL', label: 'Trial' },
  { value: 'COMMERCIAL', label: 'Commercial' },
]

const sortOptions = [
  { value: 'popular', label: t('catalog.sortPopular') },
  { value: 'new', label: t('catalog.sortNew') },
  { value: 'rating', label: t('catalog.sortRating') },
  { value: 'downloads', label: t('catalog.sortDownloads') },
]

const loadItems = async () => {
  loading.value = true
  try {
    const query: any = {}
    if (filters.os) query.os = filters.os
    if (filters.type) query.type = filters.type
    if (filters.architecture) query.architecture = filters.architecture
    if (filters.license) query.license = filters.license
    if (filters.sort) query.sort = filters.sort
    if (filters.search) query.search = filters.search
    query.page = filters.page

    const result = await fetchItems(query)
    items.value = result?.items || []
    pagination.value = result?.pagination || {}
  } catch (error) {
    console.error('Error fetching items:', error)
  } finally {
    loading.value = false
  }
}

const applyFilters = () => {
  filters.page = 1
  updateRoute()
}

const resetFilters = () => {
  filters.os = ''
  filters.type = ''
  filters.architecture = ''
  filters.license = ''
  filters.search = ''
  filters.page = 1
  updateRoute()
}

const updateRoute = () => {
  const query: any = {}
  if (filters.os) query.os = filters.os
  if (filters.type) query.type = filters.type
  if (filters.architecture) query.architecture = filters.architecture
  if (filters.license) query.license = filters.license
  if (filters.sort) query.sort = filters.sort
  if (filters.search) query.search = filters.search
  if (filters.page > 1) query.page = filters.page

  router.push({ query })
}

watch(() => route.query, () => {
  filters.os = (route.query.os as string) || ''
  filters.type = (route.query.type as string) || ''
  filters.architecture = (route.query.architecture as string) || ''
  filters.license = (route.query.license as string) || ''
  filters.sort = (route.query.sort as string) || 'popular'
  filters.search = (route.query.search as string) || ''
  filters.page = parseInt(route.query.page as string) || 1
  loadItems()
}, { deep: true })

onMounted(() => {
  loadItems()
})

useSeoMeta({
  title: t('catalog.title'),
  description: t('hero.subtitle'),
})
</script>

<template>
  <div class="py-8">
    <div class="container-custom">
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-2">{{ t('catalog.title') }}</h1>
        <p class="text-muted-foreground">{{ t('hero.subtitle') }}</p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <div class="sticky top-20">
            <div class="lg:hidden mb-4">
              <button
                @click="showFilters = !showFilters"
                class="flex w-full items-center justify-between rounded-lg border bg-card px-4 py-3 font-medium"
              >
                <span class="flex items-center gap-2">
                  <Filter class="h-5 w-5" />
                  {{ t('catalog.filter') }}
                </span>
                <X v-if="showFilters" class="h-5 w-5" />
              </button>
            </div>

            <div :class="['space-y-6', showFilters ? 'block' : 'hidden lg:block']" class="rounded-xl border bg-card p-6">
              <div>
                <label class="mb-2 block text-sm font-medium">{{ t('catalog.sort') }}</label>
                <select
                  v-model="filters.sort"
                  @change="applyFilters"
                  class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option v-for="option in sortOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium">{{ t('catalog.os') }}</label>
                <select
                  v-model="filters.os"
                  class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option v-for="option in osOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium">{{ t('catalog.type') }}</label>
                <select
                  v-model="filters.type"
                  class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option v-for="option in typeOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium">{{ t('catalog.architecture') }}</label>
                <select
                  v-model="filters.architecture"
                  class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option v-for="option in architectureOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium">{{ t('catalog.license') }}</label>
                <select
                  v-model="filters.license"
                  class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option v-for="option in licenseOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </div>

              <div class="flex gap-2">
                <button
                  @click="applyFilters"
                  class="flex-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  {{ t('catalog.apply') }}
                </button>
                <button
                  @click="resetFilters"
                  class="flex-1 rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent"
                >
                  {{ t('catalog.reset') }}
                </button>
              </div>
            </div>
          </div>
        </aside>

        <div class="flex-1">
          <div v-if="loading" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="i in 12" :key="i" class="rounded-xl border bg-card p-6">
              <UiSkeleton class="h-48 w-full mb-4" />
              <UiSkeleton class="h-6 w-3/4 mb-2" />
              <UiSkeleton class="h-4 w-full mb-4" />
              <div class="flex gap-2">
                <UiSkeleton class="h-8 w-20" />
                <UiSkeleton class="h-8 w-20" />
              </div>
            </div>
          </div>

          <div v-else-if="items.length === 0" class="flex flex-col items-center justify-center py-16 text-center">
            <p class="text-lg text-muted-foreground">{{ t('catalog.noResults') }}</p>
          </div>

          <div v-else>
            <div class="mb-6 text-sm text-muted-foreground">
              {{ t('catalog.showing', { count: items.length, total: pagination.total }) }}
            </div>

            <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ItemCard
                v-for="item in items"
                :key="item.id"
                :item="item"
              />
            </div>

            <div v-if="pagination.totalPages > 1" class="mt-8 flex justify-center">
              <div class="flex gap-2">
                <button
                  v-for="page in pagination.totalPages"
                  :key="page"
                  @click="filters.page = page; updateRoute()"
                  :class="[
                    'h-10 w-10 rounded-md border font-medium transition-colors',
                    page === filters.page
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  ]"
                >
                  {{ page }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
