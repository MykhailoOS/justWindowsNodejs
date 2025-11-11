<template>
  <div class="min-h-screen bg-gradient-to-br from-primary/10 via-background to-background">
    <div class="absolute top-4 left-4">
      <NuxtLink to="/" class="flex items-center gap-2">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <span class="text-xl font-bold text-primary-foreground">JW</span>
        </div>
        <span class="text-xl font-bold">JustWindows</span>
      </NuxtLink>
    </div>
    <slot />
  </div>
</template>
