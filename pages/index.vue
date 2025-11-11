<script setup lang="ts">
import { ChevronRight, TrendingUp, Clock, Star } from 'lucide-vue-next'

const { t } = useI18n()
const { fetchFeaturedItems, fetchLatestItems } = useItems()

const featuredItems = ref([])
const latestItems = ref([])
const loading = ref(true)

useSeoMeta({
  title: t('hero.title'),
  description: t('hero.subtitle'),
  ogTitle: t('hero.title'),
  ogDescription: t('hero.subtitle'),
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: useRuntimeConfig().public.appUrl,
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'JustWindows',
        url: useRuntimeConfig().public.appUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${useRuntimeConfig().public.appUrl}/catalog?search={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }),
    },
  ],
})

onMounted(async () => {
  try {
    const [featured, latest] = await Promise.all([
      fetchFeaturedItems(6),
      fetchLatestItems(12),
    ])
    featuredItems.value = featured?.items || []
    latestItems.value = latest?.items || []
  } catch (error) {
    console.error('Error fetching items:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <section class="relative h-[500px] lg:h-[600px] overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      
      <div class="container-custom relative h-full flex flex-col justify-center">
        <div class="max-w-3xl animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {{ t('hero.title') }}
          </h1>
          <p class="text-lg sm:text-xl text-muted-foreground mb-8">
            {{ t('hero.subtitle') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink
              to="/catalog"
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover-lift"
            >
              {{ t('hero.browse') }}
              <ChevronRight class="h-5 w-5" />
            </NuxtLink>
            <NuxtLink
              to="/catalog?os=WINDOWS"
              class="inline-flex items-center justify-center gap-2 rounded-lg border border-input px-8 py-4 text-base font-medium transition-all hover:bg-accent hover-lift"
            >
              {{ t('nav.windows') }}
            </NuxtLink>
            <NuxtLink
              to="/catalog?os=MACOS"
              class="inline-flex items-center justify-center gap-2 rounded-lg border border-input px-8 py-4 text-base font-medium transition-all hover:bg-accent hover-lift"
            >
              {{ t('nav.macos') }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>

    <section class="py-16 lg:py-24">
      <div class="container-custom">
        <div class="mb-12 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <TrendingUp class="h-6 w-6 text-primary" />
              <h2 class="text-3xl font-bold">Featured</h2>
            </div>
            <p class="text-muted-foreground">Top rated programs and builds</p>
          </div>
          <NuxtLink
            to="/catalog?sort=popular"
            class="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all
            <ChevronRight class="h-4 w-4" />
          </NuxtLink>
        </div>

        <div v-if="loading" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="i in 6" :key="i" class="rounded-xl border bg-card p-6">
            <UiSkeleton class="h-48 w-full mb-4" />
            <UiSkeleton class="h-6 w-3/4 mb-2" />
            <UiSkeleton class="h-4 w-full mb-4" />
            <div class="flex gap-2">
              <UiSkeleton class="h-8 w-20" />
              <UiSkeleton class="h-8 w-20" />
            </div>
          </div>
        </div>

        <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ItemCard
            v-for="item in featuredItems"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </section>

    <section class="py-16 lg:py-24 bg-muted/30">
      <div class="container-custom">
        <div class="mb-12 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <Clock class="h-6 w-6 text-primary" />
              <h2 class="text-3xl font-bold">Latest Releases</h2>
            </div>
            <p class="text-muted-foreground">Recently added programs and builds</p>
          </div>
          <NuxtLink
            to="/catalog?sort=new"
            class="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all
            <ChevronRight class="h-4 w-4" />
          </NuxtLink>
        </div>

        <div v-if="loading" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <div v-for="i in 12" :key="i" class="rounded-xl border bg-card p-6">
            <UiSkeleton class="h-48 w-full mb-4" />
            <UiSkeleton class="h-6 w-3/4 mb-2" />
            <UiSkeleton class="h-4 w-full" />
          </div>
        </div>

        <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <ItemCard
            v-for="item in latestItems"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </section>

    <section class="py-16 lg:py-24">
      <div class="container-custom">
        <div class="mx-auto max-w-4xl text-center">
          <h2 class="text-3xl font-bold mb-4">Why Choose JustWindows?</h2>
          <p class="text-lg text-muted-foreground mb-12">
            The most comprehensive catalog of Windows and macOS software
          </p>

          <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div class="rounded-xl border bg-card p-6">
              <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Star class="h-6 w-6 text-primary" />
              </div>
              <h3 class="mb-2 text-xl font-semibold">Verified</h3>
              <p class="text-sm text-muted-foreground">
                All programs are verified and safe to download
              </p>
            </div>

            <div class="rounded-xl border bg-card p-6">
              <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp class="h-6 w-6 text-primary" />
              </div>
              <h3 class="mb-2 text-xl font-semibold">Always Updated</h3>
              <p class="text-sm text-muted-foreground">
                Latest versions and regular updates
              </p>
            </div>

            <div class="rounded-xl border bg-card p-6">
              <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock class="h-6 w-6 text-primary" />
              </div>
              <h3 class="mb-2 text-xl font-semibold">Fast Downloads</h3>
              <p class="text-sm text-muted-foreground">
                High-speed servers for quick downloads
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
