<script setup lang="ts">
import { BarChart3, Download, Users, MessageSquare } from 'lucide-vue-next'

const { t } = useI18n()
const { isAdmin } = useAuth()

definePageMeta({
  middleware: 'auth',
})

if (!isAdmin.value) {
  navigateTo('/')
}

const stats = ref({
  totalItems: 0,
  weekDownloads: 0,
  newUsers: 0,
  pendingComments: 0,
})

onMounted(async () => {
  try {
    const { data } = await useFetch('/api/admin/stats')
    if (data.value) {
      stats.value = data.value as any
    }
  } catch (error) {
    console.error('Error fetching stats:', error)
  }
})

useSeoMeta({
  title: t('admin.dashboard'),
})
</script>

<template>
  <div class="min-h-screen bg-muted/30">
    <div class="border-b bg-card">
      <div class="container-custom">
        <div class="flex h-16 items-center justify-between">
          <h1 class="text-2xl font-bold">{{ t('admin.dashboard') }}</h1>
          <NuxtLink
            to="/"
            class="text-sm text-muted-foreground hover:text-primary"
          >
            {{ t('common.back') }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="container-custom py-8">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div class="rounded-xl border bg-card p-6">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <BarChart3 class="h-6 w-6 text-primary" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">{{ t('admin.totalItems') }}</p>
              <p class="text-2xl font-bold">{{ stats.totalItems }}</p>
            </div>
          </div>
        </div>

        <div class="rounded-xl border bg-card p-6">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
              <Download class="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">{{ t('admin.weekDownloads') }}</p>
              <p class="text-2xl font-bold">{{ stats.weekDownloads }}</p>
            </div>
          </div>
        </div>

        <div class="rounded-xl border bg-card p-6">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
              <Users class="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">{{ t('admin.newUsers') }}</p>
              <p class="text-2xl font-bold">{{ stats.newUsers }}</p>
            </div>
          </div>
        </div>

        <div class="rounded-xl border bg-card p-6">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/10">
              <MessageSquare class="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">{{ t('admin.pendingComments') }}</p>
              <p class="text-2xl font-bold">{{ stats.pendingComments }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <div class="rounded-xl border bg-card p-6">
          <h2 class="text-lg font-semibold mb-4">Quick Actions</h2>
          <div class="space-y-2">
            <NuxtLink
              to="/admin/items/create"
              class="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span class="text-xl">➕</span>
              </div>
              <div>
                <p class="font-medium">{{ t('admin.createItem') }}</p>
                <p class="text-sm text-muted-foreground">Add new program or build</p>
              </div>
            </NuxtLink>

            <NuxtLink
              to="/admin/categories"
              class="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span class="text-xl">📁</span>
              </div>
              <div>
                <p class="font-medium">{{ t('admin.categories') }}</p>
                <p class="text-sm text-muted-foreground">Manage categories</p>
              </div>
            </NuxtLink>

            <NuxtLink
              to="/admin/users"
              class="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <span class="text-xl">👥</span>
              </div>
              <div>
                <p class="font-medium">{{ t('admin.users') }}</p>
                <p class="text-sm text-muted-foreground">Manage users</p>
              </div>
            </NuxtLink>
          </div>
        </div>

        <div class="rounded-xl border bg-card p-6">
          <h2 class="text-lg font-semibold mb-4">Recent Activity</h2>
          <div class="space-y-4">
            <div class="flex items-start gap-3 text-sm">
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                ✓
              </div>
              <div class="flex-1">
                <p class="font-medium">New item published</p>
                <p class="text-muted-foreground">Windows 11 Pro Build</p>
                <p class="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>

            <div class="flex items-start gap-3 text-sm">
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                👤
              </div>
              <div class="flex-1">
                <p class="font-medium">New user registered</p>
                <p class="text-muted-foreground">john@example.com</p>
                <p class="text-xs text-muted-foreground">5 hours ago</p>
              </div>
            </div>

            <div class="flex items-start gap-3 text-sm">
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                💬
              </div>
              <div class="flex-1">
                <p class="font-medium">New comment</p>
                <p class="text-muted-foreground">On Adobe Photoshop 2024</p>
                <p class="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
