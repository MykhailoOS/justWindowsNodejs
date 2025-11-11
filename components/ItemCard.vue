<script setup lang="ts">
import { Download, Star, CheckCircle, Award } from 'lucide-vue-next'

interface Props {
  item: any
}

const props = defineProps<Props>()

const { t } = useI18n()

const osBadgeColor = computed(() => {
  switch (props.item.os) {
    case 'WINDOWS':
      return 'bg-blue-500/10 text-blue-500'
    case 'MACOS':
      return 'bg-purple-500/10 text-purple-500'
    case 'LINUX':
      return 'bg-orange-500/10 text-orange-500'
    default:
      return 'bg-gray-500/10 text-gray-500'
  }
})

const formatDownloads = (num: number) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}
</script>

<template>
  <NuxtLink
    :to="`/item/${item.slug}`"
    class="group block rounded-xl border bg-card transition-all hover-lift"
  >
    <div class="p-6">
      <div class="relative mb-4 aspect-video overflow-hidden rounded-lg bg-muted">
        <NuxtImg
          v-if="item.coverImage"
          :src="item.coverImage"
          :alt="item.translation?.title || 'Item'"
          class="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        <div v-else class="flex h-full w-full items-center justify-center">
          <span class="text-4xl font-bold text-muted-foreground">
            {{ item.translation?.title?.[0] || '?' }}
          </span>
        </div>

        <div class="absolute top-2 right-2 flex gap-2">
          <span
            v-if="item.isVerified"
            class="flex items-center gap-1 rounded-full bg-green-500 px-2 py-1 text-xs font-medium text-white"
          >
            <CheckCircle class="h-3 w-3" />
            {{ t('item.verified') }}
          </span>
          <span
            v-if="item.isFeatured"
            class="flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground"
          >
            <Award class="h-3 w-3" />
            {{ t('item.featured') }}
          </span>
        </div>
      </div>

      <h3 class="mb-2 text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
        {{ item.translation?.title || 'Untitled' }}
      </h3>

      <p class="mb-4 text-sm text-muted-foreground line-clamp-2">
        {{ item.translation?.shortDesc || '' }}
      </p>

      <div class="mb-4 flex flex-wrap gap-2">
        <span
          :class="osBadgeColor"
          class="rounded-full px-2 py-1 text-xs font-medium"
        >
          {{ item.os }}
        </span>
        <span class="rounded-full bg-muted px-2 py-1 text-xs font-medium">
          {{ item.architecture }}
        </span>
        <span
          v-if="item.latestVersion"
          class="rounded-full bg-muted px-2 py-1 text-xs font-medium"
        >
          v{{ item.latestVersion.version }}
        </span>
      </div>

      <div class="flex items-center justify-between text-sm">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-1 text-yellow-500">
            <Star class="h-4 w-4 fill-current" />
            <span class="font-medium">{{ item.rating }}</span>
          </div>
          <div class="flex items-center gap-1 text-muted-foreground">
            <Download class="h-4 w-4" />
            <span>{{ formatDownloads(item.downloads || 0) }}</span>
          </div>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
