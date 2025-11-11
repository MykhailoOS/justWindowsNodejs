<script setup lang="ts">
import { Menu, X, Search, User, LogOut, Settings } from 'lucide-vue-next'

const { t, locale, locales, setLocale } = useI18n()
const { user, isAuthenticated, isAdmin, logout } = useAuth()
const mobileMenuOpen = ref(false)
const searchQuery = ref('')

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/catalog?search=${encodeURIComponent(searchQuery.value)}`)
    searchQuery.value = ''
  }
}

const changeLocale = (newLocale: string) => {
  setLocale(newLocale)
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full glass-effect border-b">
    <div class="container-custom">
      <div class="flex h-16 items-center justify-between">
        <div class="flex items-center gap-6 lg:gap-8">
          <NuxtLink to="/" class="flex items-center gap-2">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span class="text-xl font-bold text-primary-foreground">JW</span>
            </div>
            <span class="hidden text-xl font-bold sm:inline-block">JustWindows</span>
          </NuxtLink>

          <nav class="hidden lg:flex lg:gap-6">
            <NuxtLink
              to="/"
              class="text-sm font-medium transition-colors hover:text-primary"
              activeClass="text-primary"
            >
              {{ t('nav.home') }}
            </NuxtLink>
            <NuxtLink
              to="/catalog"
              class="text-sm font-medium transition-colors hover:text-primary"
              activeClass="text-primary"
            >
              {{ t('nav.catalog') }}
            </NuxtLink>
            <NuxtLink
              to="/catalog?os=WINDOWS"
              class="text-sm font-medium transition-colors hover:text-primary"
            >
              {{ t('nav.windows') }}
            </NuxtLink>
            <NuxtLink
              to="/catalog?os=MACOS"
              class="text-sm font-medium transition-colors hover:text-primary"
            >
              {{ t('nav.macos') }}
            </NuxtLink>
          </nav>
        </div>

        <div class="flex items-center gap-4">
          <div class="hidden md:flex items-center">
            <div class="relative">
              <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                v-model="searchQuery"
                type="text"
                :placeholder="t('hero.searchPlaceholder')"
                class="h-9 w-[200px] lg:w-[300px] rounded-md border border-input bg-background pl-9 pr-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                @keyup.enter="handleSearch"
              />
            </div>
          </div>

          <div class="hidden lg:flex items-center gap-2">
            <select
              :value="locale"
              @change="(e) => changeLocale((e.target as HTMLSelectElement).value)"
              class="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option
                v-for="loc in locales"
                :key="loc.code"
                :value="loc.code"
              >
                {{ loc.name }}
              </option>
            </select>
          </div>

          <div v-if="isAuthenticated" class="hidden lg:flex items-center gap-2">
            <NuxtLink
              v-if="isAdmin"
              to="/admin"
              class="inline-flex items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              <Settings class="h-4 w-4" />
              {{ t('nav.admin') }}
            </NuxtLink>
            <NuxtLink
              to="/profile"
              class="inline-flex items-center justify-center gap-2 rounded-md border border-input px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <User class="h-4 w-4" />
              {{ user?.displayName }}
            </NuxtLink>
            <button
              @click="logout"
              class="inline-flex items-center justify-center rounded-md border border-input p-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <LogOut class="h-4 w-4" />
            </button>
          </div>

          <div v-else class="hidden lg:flex items-center gap-2">
            <NuxtLink
              to="/auth/login"
              class="inline-flex items-center justify-center rounded-md border border-input px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              {{ t('nav.login') }}
            </NuxtLink>
            <NuxtLink
              to="/auth/register"
              class="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {{ t('nav.register') }}
            </NuxtLink>
          </div>

          <button
            @click="toggleMobileMenu"
            class="lg:hidden inline-flex items-center justify-center rounded-md p-2 transition-colors hover:bg-accent"
          >
            <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 translate-x-full"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-full"
    >
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 top-16 z-50 bg-background/95 backdrop-blur-sm lg:hidden"
      >
        <nav class="container-custom flex flex-col gap-4 py-6">
          <div class="flex md:hidden mb-4">
            <div class="relative w-full">
              <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                v-model="searchQuery"
                type="text"
                :placeholder="t('hero.searchPlaceholder')"
                class="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                @keyup.enter="handleSearch"
              />
            </div>
          </div>

          <NuxtLink
            to="/"
            class="rounded-md px-4 py-2 text-base font-medium transition-colors hover:bg-accent"
            @click="toggleMobileMenu"
          >
            {{ t('nav.home') }}
          </NuxtLink>
          <NuxtLink
            to="/catalog"
            class="rounded-md px-4 py-2 text-base font-medium transition-colors hover:bg-accent"
            @click="toggleMobileMenu"
          >
            {{ t('nav.catalog') }}
          </NuxtLink>
          <NuxtLink
            to="/catalog?os=WINDOWS"
            class="rounded-md px-4 py-2 text-base font-medium transition-colors hover:bg-accent"
            @click="toggleMobileMenu"
          >
            {{ t('nav.windows') }}
          </NuxtLink>
          <NuxtLink
            to="/catalog?os=MACOS"
            class="rounded-md px-4 py-2 text-base font-medium transition-colors hover:bg-accent"
            @click="toggleMobileMenu"
          >
            {{ t('nav.macos') }}
          </NuxtLink>

          <div class="my-4 h-px bg-border" />

          <div v-if="isAuthenticated" class="flex flex-col gap-4">
            <NuxtLink
              v-if="isAdmin"
              to="/admin"
              class="rounded-md bg-secondary px-4 py-2 text-base font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
              @click="toggleMobileMenu"
            >
              {{ t('nav.admin') }}
            </NuxtLink>
            <NuxtLink
              to="/profile"
              class="rounded-md border border-input px-4 py-2 text-base font-medium transition-colors hover:bg-accent"
              @click="toggleMobileMenu"
            >
              {{ user?.displayName }}
            </NuxtLink>
            <button
              @click="logout(); toggleMobileMenu()"
              class="rounded-md border border-destructive px-4 py-2 text-base font-medium text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground"
            >
              {{ t('nav.logout') }}
            </button>
          </div>

          <div v-else class="flex flex-col gap-4">
            <NuxtLink
              to="/auth/login"
              class="rounded-md border border-input px-4 py-2 text-center text-base font-medium transition-colors hover:bg-accent"
              @click="toggleMobileMenu"
            >
              {{ t('nav.login') }}
            </NuxtLink>
            <NuxtLink
              to="/auth/register"
              class="rounded-md bg-primary px-4 py-2 text-center text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              @click="toggleMobileMenu"
            >
              {{ t('nav.register') }}
            </NuxtLink>
          </div>

          <div class="my-4 h-px bg-border" />

          <div class="flex flex-col gap-2">
            <span class="px-4 text-sm text-muted-foreground">{{ t('common.language') || 'Language' }}</span>
            <select
              :value="locale"
              @change="(e) => changeLocale((e.target as HTMLSelectElement).value)"
              class="h-10 rounded-md border border-input bg-background px-4 text-base"
            >
              <option
                v-for="loc in locales"
                :key="loc.code"
                :value="loc.code"
              >
                {{ loc.name }}
              </option>
            </select>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
