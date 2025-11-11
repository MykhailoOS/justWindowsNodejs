# JustWindows - Development Guide

Complete guide for developers working on JustWindows.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Development Workflow](#development-workflow)
4. [Code Examples](#code-examples)
5. [Testing](#testing)
6. [Debugging](#debugging)
7. [Best Practices](#best-practices)

---

## Getting Started

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd justwindows

# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Start development server
npm run dev
```

### Development Tools

**Recommended VS Code Extensions:**
- Vue - Official
- Prisma
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- GitLens

**Browser Extensions:**
- Vue Devtools
- React Developer Tools (for Radix components)

---

## Project Structure

### File Organization

```
justwindows/
├── pages/              # Routes (auto-imported)
├── components/         # Vue components (auto-imported)
├── composables/        # Reusable logic (auto-imported)
├── layouts/            # Page layouts (auto-imported)
├── middleware/         # Route middleware (auto-imported)
├── server/             # Backend code
│   ├── api/           # API endpoints
│   ├── middleware/    # Server middleware
│   └── utils/         # Server utilities
├── prisma/            # Database schema
├── locales/           # i18n translations
├── assets/            # CSS, fonts
├── public/            # Static files
└── storage/           # File uploads (private)
```

### Auto-imports

Nuxt automatically imports:
- Components from `/components`
- Composables from `/composables`
- Vue APIs (ref, computed, watch, etc.)
- Nuxt APIs (useRoute, useRouter, etc.)

No need to explicitly import these!

---

## Development Workflow

### Creating a New Page

1. **Create file in `/pages`:**

```vue
<!-- pages/about.vue -->
<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('nav.about'),
  description: 'About JustWindows platform',
})
</script>

<template>
  <div class="py-8">
    <div class="container-custom">
      <h1 class="text-4xl font-bold mb-6">{{ t('nav.about') }}</h1>
      <p class="text-lg text-muted-foreground">
        JustWindows is a modern platform for software catalog.
      </p>
    </div>
  </div>
</template>
```

2. **Add navigation link in Header:**

```vue
<!-- components/layout/Header.vue -->
<NuxtLink to="/about" class="text-sm font-medium">
  {{ t('nav.about') }}
</NuxtLink>
```

3. **Add translations:**

```json
// locales/en.json
{
  "nav": {
    "about": "About"
  }
}
```

### Creating a Component

```vue
<!-- components/FeatureCard.vue -->
<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon?: string
}

const props = defineProps<Props>()
</script>

<template>
  <div class="rounded-xl border bg-card p-6 hover-lift">
    <div v-if="icon" class="mb-4 text-4xl">{{ icon }}</div>
    <h3 class="mb-2 text-xl font-semibold">{{ title }}</h3>
    <p class="text-sm text-muted-foreground">{{ description }}</p>
  </div>
</template>
```

**Usage:**
```vue
<FeatureCard
  title="Fast"
  description="Lightning fast performance"
  icon="⚡"
/>
```

### Creating an API Endpoint

```typescript
// server/api/hello.get.ts
export default defineEventHandler(async (event) => {
  return {
    message: 'Hello, World!',
    timestamp: new Date().toISOString(),
  }
})
```

**With authentication:**
```typescript
// server/api/protected.get.ts
import { requireAuth } from '~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  
  return {
    message: `Hello, ${user.email}!`,
    userId: user.userId.toString(),
  }
})
```

**With database:**
```typescript
// server/api/users/[id].get.ts
import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  
  const user = await prisma.user.findUnique({
    where: { id: BigInt(id) },
    include: { profile: true },
  })
  
  if (!user) {
    throw createError({
      statusCode: 404,
      message: 'User not found',
    })
  }
  
  return {
    ...user,
    id: user.id.toString(),
  }
})
```

### Creating a Composable

```typescript
// composables/useNotifications.ts
export const useNotifications = () => {
  const notifications = ref<Array<{
    id: string
    type: 'success' | 'error' | 'info'
    message: string
  }>>([])

  const addNotification = (
    type: 'success' | 'error' | 'info',
    message: string
  ) => {
    const id = Math.random().toString(36).substr(2, 9)
    notifications.value.push({ id, type, message })
    
    setTimeout(() => {
      removeNotification(id)
    }, 5000)
  }

  const removeNotification = (id: string) => {
    notifications.value = notifications.value.filter(n => n.id !== id)
  }

  return {
    notifications: readonly(notifications),
    addNotification,
    removeNotification,
  }
}
```

**Usage:**
```vue
<script setup lang="ts">
const { addNotification } = useNotifications()

const handleSuccess = () => {
  addNotification('success', 'Operation successful!')
}
</script>
```

### Database Migrations

**Add a new field:**
```prisma
// prisma/schema.prisma
model User {
  id          BigInt   @id @default(autoincrement())
  email       String   @unique
  phoneNumber String?  // New field
}
```

**Apply changes:**
```bash
npx prisma db push
npx prisma generate
```

**Create a migration (recommended for production):**
```bash
npx prisma migrate dev --name add-phone-number
```

---

## Code Examples

### Fetching Data in Pages

```vue
<script setup lang="ts">
const route = useRoute()
const { fetchItem } = useItems()

const { data: item, pending, error } = await useFetch(
  `/api/items/${route.params.slug}`
)

// Or using composable
const item = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    item.value = await fetchItem(route.params.slug)
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>
```

### Form Handling with Validation

```vue
<script setup lang="ts">
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
})

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const errors = ref<Record<string, string>>({})
const loading = ref(false)

const handleSubmit = async () => {
  errors.value = {}
  
  const validation = schema.safeParse(form)
  if (!validation.success) {
    validation.error.errors.forEach((err) => {
      errors.value[err.path[0]] = err.message
    })
    return
  }
  
  loading.value = true
  
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form,
    })
    
    // Success
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <input v-model="form.name" type="text" />
      <span v-if="errors.name" class="text-destructive">
        {{ errors.name }}
      </span>
    </div>
    
    <button :disabled="loading" type="submit">
      {{ loading ? 'Sending...' : 'Send' }}
    </button>
  </form>
</template>
```

### Infinite Scroll

```vue
<script setup lang="ts">
const items = ref<any[]>([])
const page = ref(1)
const hasMore = ref(true)
const loading = ref(false)

const loadMore = async () => {
  if (loading.value || !hasMore.value) return
  
  loading.value = true
  
  try {
    const { data } = await $fetch('/api/items', {
      query: { page: page.value, limit: 24 },
    })
    
    items.value.push(...data.items)
    hasMore.value = page.value < data.pagination.totalPages
    page.value++
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadMore()
  
  // Intersection Observer for infinite scroll
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadMore()
    }
  })
  
  const sentinel = document.querySelector('#scroll-sentinel')
  if (sentinel) observer.observe(sentinel)
  
  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <div>
    <ItemCard v-for="item in items" :key="item.id" :item="item" />
    <div id="scroll-sentinel" />
    <div v-if="loading">Loading...</div>
  </div>
</template>
```

### Real-time Updates (Socket.io)

```typescript
// composables/useSocket.ts
import { io, Socket } from 'socket.io-client'

export const useSocket = () => {
  const socket = ref<Socket | null>(null)
  const connected = ref(false)

  const connect = () => {
    socket.value = io('http://localhost:3001')
    
    socket.value.on('connect', () => {
      connected.value = true
    })
    
    socket.value.on('disconnect', () => {
      connected.value = false
    })
  }

  const disconnect = () => {
    socket.value?.disconnect()
  }

  const emit = (event: string, data: any) => {
    socket.value?.emit(event, data)
  }

  const on = (event: string, callback: (data: any) => void) => {
    socket.value?.on(event, callback)
  }

  onMounted(() => {
    connect()
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    socket,
    connected,
    emit,
    on,
  }
}
```

---

## Testing

### Unit Tests (Planned)

```typescript
// composables/__tests__/useAuth.test.ts
import { describe, it, expect } from 'vitest'
import { useAuth } from '../useAuth'

describe('useAuth', () => {
  it('should initialize with null user', () => {
    const { user } = useAuth()
    expect(user.value).toBeNull()
  })

  it('should set user after login', async () => {
    const { login, user } = useAuth()
    await login('test@example.com', 'password')
    expect(user.value).not.toBeNull()
  })
})
```

### Component Tests (Planned)

```typescript
// components/__tests__/ItemCard.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ItemCard from '../ItemCard.vue'

describe('ItemCard', () => {
  it('renders item title', () => {
    const wrapper = mount(ItemCard, {
      props: {
        item: {
          id: '1',
          translation: {
            title: 'Test Item',
          },
        },
      },
    })
    
    expect(wrapper.text()).toContain('Test Item')
  })
})
```

---

## Debugging

### Server-side Debugging

```typescript
// server/api/debug.get.ts
export default defineEventHandler(async (event) => {
  console.log('Headers:', getHeaders(event))
  console.log('Query:', getQuery(event))
  console.log('Method:', getMethod(event))
  
  return { debug: 'info' }
})
```

### Client-side Debugging

```vue
<script setup lang="ts">
// Vue Devtools
const debug = ref({
  route: useRoute(),
  user: useAuth().user,
  // Add any state to debug
})

// Log when value changes
watch(debug, (val) => {
  console.log('Debug:', val)
}, { deep: true })
</script>
```

### Prisma Debugging

```bash
# Enable query logging
DATABASE_URL="mysql://...?connection_limit=5&query_logging=true"

# Or in prisma schema
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["tracing"]
}
```

---

## Best Practices

### 1. TypeScript Types

Always define types for props and emits:

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}

interface Emits {
  (e: 'update', value: string): void
  (e: 'close'): void
}

const props = withDefaults(defineProps<Props>(), {
  count: 0,
})

const emit = defineEmits<Emits>()
</script>
```

### 2. Composable Naming

Always start with "use":
- ✅ `useAuth`, `useItems`, `useNotifications`
- ❌ `auth`, `items`, `notifications`

### 3. Component Naming

Use PascalCase for components:
- ✅ `ItemCard.vue`, `UserProfile.vue`
- ❌ `item-card.vue`, `userProfile.vue`

### 4. Error Handling

Always handle errors:

```typescript
try {
  const data = await $fetch('/api/endpoint')
} catch (error) {
  if (error.statusCode === 404) {
    // Handle 404
  } else {
    // Handle other errors
  }
}
```

### 5. Loading States

Always show loading states:

```vue
<template>
  <div v-if="loading">
    <UiSkeleton class="h-48 w-full" />
  </div>
  <div v-else-if="error">
    Error: {{ error }}
  </div>
  <div v-else>
    {{ data }}
  </div>
</template>
```

### 6. SEO Meta Tags

Always add SEO meta tags to pages:

```vue
<script setup lang="ts">
useSeoMeta({
  title: 'Page Title',
  description: 'Page description',
  ogTitle: 'Page Title',
  ogDescription: 'Page description',
  ogImage: '/images/og-image.jpg',
})
</script>
```

### 7. Accessibility

Always add proper accessibility:

```vue
<button
  type="button"
  aria-label="Close"
  @click="handleClose"
>
  <X class="h-4 w-4" />
</button>
```

### 8. Performance

Use lazy loading for heavy components:

```vue
<script setup lang="ts">
const HeavyComponent = defineAsyncComponent(() =>
  import('~/components/HeavyComponent.vue')
)
</script>

<template>
  <HeavyComponent v-if="showHeavy" />
</template>
```

---

## Useful Resources

- **Nuxt 3:** https://nuxt.com
- **Vue 3:** https://vuejs.org
- **Prisma:** https://prisma.io
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com
- **Zod:** https://zod.dev

---

**Happy coding! 🚀**
