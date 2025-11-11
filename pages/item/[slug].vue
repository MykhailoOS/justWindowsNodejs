<script setup lang="ts">
import { Download, Star, Eye, CheckCircle, Award } from 'lucide-vue-next'

const { t } = useI18n()
const route = useRoute()
const { fetchItem } = useItems()

const item = ref(null)
const loading = ref(true)
const activeTab = ref('description')

const slug = route.params.slug as string

const loadItem = async () => {
  loading.value = true
  try {
    const result = await fetchItem(slug)
    item.value = result
  } catch (error) {
    console.error('Error fetching item:', error)
    navigateTo('/404')
  } finally {
    loading.value = false
  }
}

const downloadFile = async (fileId: string) => {
  window.open(`/api/download/${fileId}`, '_blank')
}

const formatDownloads = (num: number) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

onMounted(() => {
  loadItem()
})

watch(
  () => item.value,
  (newItem) => {
    if (newItem) {
      useSeoMeta({
        title: newItem.translation?.metaTitle || newItem.translation?.title,
        description: newItem.translation?.metaDescription || newItem.translation?.shortDesc,
        ogTitle: newItem.translation?.title,
        ogDescription: newItem.translation?.shortDesc,
        ogImage: newItem.coverImage,
        ogType: 'website',
      })

      useHead({
        script: [
          {
            type: 'application/ld+json',
            children: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: newItem.translation?.title,
              description: newItem.translation?.description,
              operatingSystem: newItem.os,
              applicationCategory: 'UtilitiesApplication',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: newItem.rating,
                ratingCount: newItem.ratingCount,
              },
            }),
          },
        ],
      })
    }
  }
)
</script>

<template>
  <div class="py-8">
    <div class="container-custom">
      <div v-if="loading" class="space-y-8">
        <UiSkeleton class="h-64 w-full" />
        <UiSkeleton class="h-96 w-full" />
      </div>

      <div v-else-if="item" class="space-y-8">
        <div class="grid gap-8 lg:grid-cols-3">
          <div class="lg:col-span-2">
            <div class="mb-4">
              <div class="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <NuxtLink to="/" class="hover:text-primary">{{ t('nav.home') }}</NuxtLink>
                <span>/</span>
                <NuxtLink to="/catalog" class="hover:text-primary">{{ t('nav.catalog') }}</NuxtLink>
                <span>/</span>
                <span>{{ item.translation?.title }}</span>
              </div>
              <div class="flex items-start gap-4">
                <div class="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-lg border bg-muted">
                  <NuxtImg
                    v-if="item.coverImage"
                    :src="item.coverImage"
                    :alt="item.translation?.title"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-start gap-2 mb-2">
                    <h1 class="text-3xl font-bold">{{ item.translation?.title }}</h1>
                    <CheckCircle v-if="item.isVerified" class="h-6 w-6 text-green-500" />
                    <Award v-if="item.isFeatured" class="h-6 w-6 text-primary" />
                  </div>
                  <p class="text-lg text-muted-foreground mb-4">
                    {{ item.translation?.shortDesc }}
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <span class="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {{ item.os }}
                    </span>
                    <span class="rounded-full bg-muted px-3 py-1 text-sm font-medium">
                      {{ item.architecture }}
                    </span>
                    <span class="rounded-full bg-muted px-3 py-1 text-sm font-medium">
                      {{ item.license }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="rounded-xl border bg-card">
              <div class="border-b">
                <div class="flex gap-4 p-4">
                  <button
                    @click="activeTab = 'description'"
                    :class="['px-4 py-2 text-sm font-medium transition-colors', activeTab === 'description' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground']"
                  >
                    {{ t('item.description') }}
                  </button>
                  <button
                    @click="activeTab = 'versions'"
                    :class="['px-4 py-2 text-sm font-medium transition-colors', activeTab === 'versions' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground']"
                  >
                    {{ t('item.versions') }}
                  </button>
                  <button
                    @click="activeTab = 'screenshots'"
                    :class="['px-4 py-2 text-sm font-medium transition-colors', activeTab === 'screenshots' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground']"
                  >
                    {{ t('item.screenshots') }}
                  </button>
                </div>
              </div>

              <div class="p-6">
                <div v-if="activeTab === 'description'" class="prose prose-invert max-w-none">
                  <div v-html="item.translation?.description || 'No description available.'" />
                </div>

                <div v-else-if="activeTab === 'versions'" class="space-y-4">
                  <div
                    v-for="version in item.versions"
                    :key="version.id"
                    class="rounded-lg border p-4"
                  >
                    <div class="mb-2 flex items-center justify-between">
                      <h3 class="text-lg font-semibold">Version {{ version.version }}</h3>
                      <span class="text-sm text-muted-foreground">
                        {{ new Date(version.releaseDate).toLocaleDateString() }}
                      </span>
                    </div>
                    <div v-if="version.files.length" class="space-y-2">
                      <div
                        v-for="file in version.files"
                        :key="file.id"
                        class="flex items-center justify-between rounded border bg-muted/50 p-3"
                      >
                        <div>
                          <p class="font-medium">{{ file.fileName }}</p>
                          <p class="text-sm text-muted-foreground">
                            {{ (file.fileSize / 1024 / 1024).toFixed(2) }} MB
                          </p>
                        </div>
                        <button
                          @click="downloadFile(file.id)"
                          class="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          <Download class="h-4 w-4" />
                          {{ t('item.download') }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-else-if="activeTab === 'screenshots'" class="grid gap-4 sm:grid-cols-2">
                  <div
                    v-for="screenshot in item.screenshots"
                    :key="screenshot.id"
                    class="overflow-hidden rounded-lg border"
                  >
                    <NuxtImg
                      :src="screenshot.imagePath"
                      :alt="screenshot.caption || 'Screenshot'"
                      class="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-1">
            <div class="sticky top-20 space-y-6">
              <div class="rounded-xl border bg-card p-6">
                <h3 class="mb-4 text-lg font-semibold">{{ t('item.download') }}</h3>
                <button
                  v-if="item.versions[0]?.files[0]"
                  @click="downloadFile(item.versions[0].files[0].id)"
                  class="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover-lift"
                >
                  <Download class="h-5 w-5" />
                  {{ t('item.download') }}
                </button>

                <div class="space-y-3 text-sm">
                  <div class="flex items-center justify-between">
                    <span class="text-muted-foreground">{{ t('item.version') }}</span>
                    <span class="font-medium">{{ item.versions[0]?.version }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-muted-foreground">{{ t('item.os') }}</span>
                    <span class="font-medium">{{ item.os }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-muted-foreground">{{ t('item.architecture') }}</span>
                    <span class="font-medium">{{ item.architecture }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-muted-foreground">{{ t('item.license') }}</span>
                    <span class="font-medium">{{ item.license }}</span>
                  </div>
                </div>
              </div>

              <div class="rounded-xl border bg-card p-6">
                <h3 class="mb-4 text-lg font-semibold">Statistics</h3>
                <div class="space-y-3">
                  <div class="flex items-center gap-2">
                    <Star class="h-5 w-5 fill-yellow-500 text-yellow-500" />
                    <span class="text-2xl font-bold">{{ item.rating }}</span>
                    <span class="text-sm text-muted-foreground">({{ item.ratingCount }} {{ t('profile.ratings') }})</span>
                  </div>
                  <div class="flex items-center gap-2 text-muted-foreground">
                    <Download class="h-5 w-5" />
                    <span>{{ formatDownloads(item.downloads) }} {{ t('item.downloads') }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-muted-foreground">
                    <Eye class="h-5 w-5" />
                    <span>{{ formatDownloads(item.views) }} {{ t('item.views') }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
