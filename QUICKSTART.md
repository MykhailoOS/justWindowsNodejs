# JustWindows - Quick Start Guide

Get JustWindows up and running in 5 minutes!

## Prerequisites

- ✅ Node.js 20+ installed
- ✅ npm or yarn installed
- ✅ Database credentials (already in `.env`)

## Installation

### Option 1: Automated Setup (Recommended)

**Linux/Mac:**
```bash
./scripts/setup.sh
```

**Windows:**
```powershell
.\scripts\setup.ps1
```

### Option 2: Manual Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Generate Prisma Client:**
```bash
npx prisma generate
```

3. **Push database schema:**
```bash
npx prisma db push
```

4. **Start development server:**
```bash
npm run dev
```

## First Steps

1. **Open your browser:** http://localhost:3000

2. **Register a new account:**
   - Click "Register" in the top right
   - Fill in your details
   - Click "Create account"

3. **Make yourself an admin:**
   - Open Prisma Studio: `npx prisma studio`
   - Go to the `users` table
   - Find your user
   - Change `role` from `USER` to `ADMIN`
   - Save changes

4. **Access admin panel:** http://localhost:3000/admin

5. **Create your first item:**
   - Go to Admin Dashboard
   - Click "Create item"
   - Fill in the details
   - Upload files
   - Publish!

## Project Structure (Simplified)

```
justwindows/
├── pages/              # Your pages (add new routes here)
│   ├── index.vue       # Home page
│   ├── catalog.vue     # Catalog page
│   └── item/[slug].vue # Item detail page
│
├── components/         # Reusable components
│   ├── ItemCard.vue    # Item card component
│   └── layout/         # Header, Footer
│
├── server/api/        # Backend API
│   ├── auth/          # Login, register
│   ├── items/         # Get items
│   └── admin/         # Admin operations
│
├── prisma/            # Database
│   └── schema.prisma  # Database schema
│
└── locales/           # Translations
    ├── ru.json        # Russian
    ├── en.json        # English
    ├── uk.json        # Ukrainian
    └── pl.json        # Polish
```

## Common Tasks

### Add a new page

Create a file in `/pages`:
```vue
<!-- pages/about.vue -->
<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="py-8">
    <div class="container-custom">
      <h1 class="text-4xl font-bold">{{ t('nav.about') }}</h1>
    </div>
  </div>
</template>
```

Access at: http://localhost:3000/about

### Add a new component

Create in `/components`:
```vue
<!-- components/MyComponent.vue -->
<script setup lang="ts">
interface Props {
  title: string
}

const props = defineProps<Props>()
</script>

<template>
  <div class="rounded-lg border bg-card p-6">
    {{ title }}
  </div>
</template>
```

Use it:
```vue
<MyComponent title="Hello!" />
```

### Add a new API endpoint

Create in `/server/api`:
```typescript
// server/api/hello.get.ts
export default defineEventHandler(async (event) => {
  return { message: 'Hello, World!' }
})
```

Access at: http://localhost:3000/api/hello

### Update database schema

1. Edit `prisma/schema.prisma`
2. Run: `npx prisma db push`
3. Run: `npx prisma generate`

### Add translations

Edit files in `/locales`:
```json
{
  "myKey": "My Value",
  "nested": {
    "key": "Nested Value"
  }
}
```

Use in components:
```vue
{{ t('myKey') }}
{{ t('nested.key') }}
```

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Database
npx prisma studio        # Open database GUI
npx prisma db push       # Push schema to database
npx prisma generate      # Generate Prisma Client
npx prisma db seed       # Seed database (if configured)

# Prisma Client
npx prisma format        # Format schema file
npx prisma validate      # Validate schema

# Cleaning
rm -rf .nuxt .output node_modules
npm install
```

## Tips & Tricks

### 1. Hot Reload Not Working?

Restart the dev server:
```bash
# Kill process
Ctrl + C

# Start again
npm run dev
```

### 2. Database Connection Failed?

Check your `.env` file:
```bash
DATABASE_URL="mysql://user:password@host:3306/database"
```

Test connection:
```bash
npx prisma db pull
```

### 3. Port 3000 Already in Use?

Use a different port:
```bash
PORT=3001 npm run dev
```

### 4. TypeScript Errors?

Restart TypeScript server in your IDE, or:
```bash
rm -rf .nuxt
npm run dev
```

### 5. Component Not Found?

Nuxt auto-imports components. Make sure:
- File is in `/components` directory
- File name is PascalCase (e.g., `MyComponent.vue`)
- No need to import explicitly

## Environment Variables

Key variables in `.env`:

```bash
# Database (already configured)
DATABASE_URL="mysql://..."

# JWT Secrets (change in production!)
JWT_ACCESS_SECRET="change-this-secret"
JWT_REFRESH_SECRET="change-this-secret"

# App URL
APP_URL="http://localhost:3000"
```

## Resources

- **Full Documentation:** See [README.md](./README.md)
- **Setup Guide:** See [SETUP.md](./SETUP.md)
- **Deployment:** See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Contributing:** See [CONTRIBUTING.md](./CONTRIBUTING.md)

- **Nuxt 3 Docs:** https://nuxt.com
- **Prisma Docs:** https://prisma.io
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com

## Getting Help

1. Check existing issues on GitHub
2. Read the documentation
3. Join our community (Discord/Telegram)
4. Open a new issue with details

## Next Steps

1. ✅ Complete the quick start above
2. 📖 Read [SETUP.md](./SETUP.md) for detailed info
3. 🎨 Customize the design in `tailwind.config.ts`
4. 🌐 Add more content through the admin panel
5. 🚀 Deploy using [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Happy coding! 🎉**

If you found this helpful, please ⭐ star the repository!
