<script setup lang="ts">
const { t } = useI18n()
const { login } = useAuth()

const form = reactive({
  email: '',
  password: '',
})

const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  if (!form.email || !form.password) {
    error.value = 'Please fill in all fields'
    return
  }

  loading.value = true
  error.value = ''

  try {
    await login(form.email, form.password)
    await navigateTo('/')
  } catch (err: any) {
    error.value = err.message || 'Login failed'
  } finally {
    loading.value = false
  }
}

definePageMeta({
  layout: 'auth',
})

useSeoMeta({
  title: t('auth.login'),
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <h1 class="text-3xl font-bold mb-2">{{ t('auth.login') }}</h1>
        <p class="text-muted-foreground">{{ t('auth.noAccount') }} <NuxtLink to="/auth/register" class="text-primary hover:underline">{{ t('auth.register') }}</NuxtLink></p>
      </div>

      <div class="rounded-xl border bg-card p-8">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div v-if="error" class="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {{ error }}
          </div>

          <div>
            <label for="email" class="mb-2 block text-sm font-medium">{{ t('auth.email') }}</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label for="password" class="mb-2 block text-sm font-medium">{{ t('auth.password') }}</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2">
              <input type="checkbox" class="rounded border-input" />
              <span class="text-muted-foreground">Remember me</span>
            </label>
            <NuxtLink to="/auth/forgot-password" class="text-primary hover:underline">
              {{ t('auth.forgotPassword') }}
            </NuxtLink>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {{ loading ? t('common.loading') : t('auth.loginButton') }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
