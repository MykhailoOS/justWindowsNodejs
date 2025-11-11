<script setup lang="ts">
const { t } = useI18n()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t bg-card mt-auto">
    <div class="container-custom py-12">
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span class="text-xl font-bold text-primary-foreground">JW</span>
            </div>
            <span class="text-xl font-bold">JustWindows</span>
          </div>
          <p class="text-sm text-muted-foreground">
            {{ t('hero.subtitle') }}
          </p>
        </div>

        <div>
          <h3 class="mb-4 text-sm font-semibold">{{ t('nav.catalog') }}</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/catalog?os=WINDOWS" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('nav.windows') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/catalog?os=MACOS" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('nav.macos') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/catalog?type=PROGRAM" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('nav.programs') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/catalog?type=BUILD" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('nav.builds') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-sm font-semibold">{{ t('footer.about') }}</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/about" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('footer.about') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('footer.contact') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('footer.terms') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/privacy" class="text-muted-foreground hover:text-primary transition-colors">
                {{ t('footer.privacy') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-sm font-semibold">Social</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <a href="#" class="text-muted-foreground hover:text-primary transition-colors">
                Telegram
              </a>
            </li>
            <li>
              <a href="#" class="text-muted-foreground hover:text-primary transition-colors">
                Discord
              </a>
            </li>
            <li>
              <a href="#" class="text-muted-foreground hover:text-primary transition-colors">
                Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
        <p>© {{ currentYear }} JustWindows. {{ t('footer.copyright').split('. ')[1] }}</p>
      </div>
    </div>
  </footer>
</template>
