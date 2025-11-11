<script setup lang="ts">
const { t } = useI18n()
const { register } = useAuth()

const form = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  displayName: '',
})

const loading = ref(false)
const error = ref('')

const handleRegister = async () => {
  if (!form.email || !form.password || !form.displayName) {
    error.value = 'Please fill in all fields'
    return
  }

  if (form.password !== form.confirmPassword) {
    error.value = 'Passwords do not match'
    return
  }

  if (form.password.length < 8) {
    error.value = 'Password must be at least 8 characters'
    return
  }

  loading.value = true
  error.value = ''

  try {
    await register(form.email, form.password, form.displayName)
    await navigateTo('/')
  } catch (err: any) {
    error.value = err.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}

definePageMeta({
  layout: 'auth',
})

useSeoMeta({
  title: t('auth.register'),
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <h1 class="text-3xl font-bold mb-2">{{ t('auth.register') }}</h1>
        <p class="text-muted-foreground">{{ t('auth.haveAccount') }} <NuxtLink to="/auth/login" class="text-primary hover:underline">{{ t('auth.login') }}</NuxtLink></p>
      </div>

      <div class="rounded-xl border bg-card p-8">
        <form @submit.prevent="handleRegister" class="space-y-6">
          <div v-if="error" class="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {{ error }}
          </div>

          <div>
            <label for="displayName" class="mb-2 block text-sm font-medium">{{ t('auth.displayName') }}</label>
            <input
              id="displayName"
              v-model="form.displayName"
              type="text"
              required
              class="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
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
              minlength="8"
              class="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label for="confirmPassword" class="mb-2 block text-sm font-medium">{{ t('auth.confirmPassword') }}</label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              required
              class="w-full rounded-md border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {{ loading ? t('common.loading') : t('auth.registerButton') }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
