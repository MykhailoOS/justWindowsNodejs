<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: '404 - Page Not Found',
})
</script>

<template>
  <div class="flex min-h-[60vh] items-center justify-center px-4">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-primary mb-4">404</h1>
      <h2 class="text-3xl font-bold mb-4">Page Not Found</h2>
      <p class="text-lg text-muted-foreground mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {{ t('common.back') }} to Home
      </NuxtLink>
    </div>
  </div>
</template>
