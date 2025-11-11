<script setup lang="ts">
import { User, Mail, Calendar, MapPin, Globe } from 'lucide-vue-next'

const { t } = useI18n()
const { user, isAuthenticated } = useAuth()

definePageMeta({
  middleware: 'auth',
})

if (!isAuthenticated.value) {
  navigateTo('/auth/login')
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

useSeoMeta({
  title: t('profile.title'),
})
</script>

<template>
  <div class="py-8">
    <div class="container-custom">
      <div class="mx-auto max-w-4xl">
        <div class="rounded-xl border bg-card overflow-hidden">
          <div class="h-32 bg-gradient-to-r from-primary/20 to-primary/10" />
          
          <div class="px-6 pb-6">
            <div class="flex flex-col sm:flex-row gap-6 -mt-16">
              <div class="relative">
                <div class="h-32 w-32 rounded-full border-4 border-card bg-muted flex items-center justify-center">
                  <User class="h-16 w-16 text-muted-foreground" />
                </div>
              </div>

              <div class="flex-1 mt-16 sm:mt-20">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 class="text-2xl font-bold mb-1">{{ user?.displayName }}</h1>
                    <div class="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail class="h-4 w-4" />
                      {{ user?.email }}
                    </div>
                  </div>
                  
                  <div class="flex gap-2">
                    <span
                      :class="[
                        'rounded-full px-3 py-1 text-xs font-medium',
                        user?.role === 'ADMIN'
                          ? 'bg-red-500/10 text-red-500'
                          : user?.role === 'MODERATOR'
                          ? 'bg-blue-500/10 text-blue-500'
                          : 'bg-muted'
                      ]"
                    >
                      {{ user?.role }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-8 space-y-6">
              <div>
                <h2 class="text-lg font-semibold mb-4">{{ t('profile.title') }} Info</h2>
                <div class="grid gap-4 sm:grid-cols-2">
                  <div class="flex items-center gap-3 rounded-lg border p-4">
                    <Calendar class="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p class="text-sm text-muted-foreground">{{ t('profile.joinedAt') }}</p>
                      <p class="font-medium">{{ user?.createdAt ? formatDate(user.createdAt) : 'N/A' }}</p>
                    </div>
                  </div>

                  <div v-if="user?.profile?.location" class="flex items-center gap-3 rounded-lg border p-4">
                    <MapPin class="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p class="text-sm text-muted-foreground">{{ t('profile.location') }}</p>
                      <p class="font-medium">{{ user.profile.location }}</p>
                    </div>
                  </div>

                  <div v-if="user?.profile?.website" class="flex items-center gap-3 rounded-lg border p-4">
                    <Globe class="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p class="text-sm text-muted-foreground">{{ t('profile.website') }}</p>
                      <a :href="user.profile.website" target="_blank" class="font-medium text-primary hover:underline">
                        {{ user.profile.website }}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="user?.profile?.bio">
                <h2 class="text-lg font-semibold mb-4">{{ t('profile.bio') }}</h2>
                <div class="rounded-lg border p-4">
                  <p class="text-muted-foreground">{{ user.profile.bio }}</p>
                </div>
              </div>

              <div>
                <h2 class="text-lg font-semibold mb-4">{{ t('profile.activity') }}</h2>
                <div class="grid gap-4 sm:grid-cols-3">
                  <div class="rounded-lg border p-4 text-center">
                    <p class="text-3xl font-bold mb-1">0</p>
                    <p class="text-sm text-muted-foreground">{{ t('profile.comments') }}</p>
                  </div>
                  <div class="rounded-lg border p-4 text-center">
                    <p class="text-3xl font-bold mb-1">0</p>
                    <p class="text-sm text-muted-foreground">{{ t('profile.ratings') }}</p>
                  </div>
                  <div class="rounded-lg border p-4 text-center">
                    <p class="text-3xl font-bold mb-1">0</p>
                    <p class="text-sm text-muted-foreground">Downloads</p>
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
