# Contributing to JustWindows

Thank you for considering contributing to JustWindows! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, Node version, browser)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When suggesting an enhancement:

- **Use a clear title**
- **Provide detailed description**
- **Explain why this would be useful**
- **Include mockups or examples** (if applicable)

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Follow code style guidelines**
5. **Test your changes**
6. **Commit with clear messages**: `git commit -m 'Add amazing feature'`
7. **Push to your fork**: `git push origin feature/amazing-feature`
8. **Open a Pull Request**

## Development Setup

1. **Clone your fork**:
```bash
git clone https://github.com/your-username/justwindows.git
cd justwindows
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment**:
```bash
cp .env.example .env
# Edit .env with your credentials
```

4. **Set up database**:
```bash
npx prisma generate
npx prisma db push
```

5. **Start development server**:
```bash
npm run dev
```

## Code Style Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper types (avoid `any`)
- Use interfaces for object shapes
- Export types when they might be reused

```typescript
// Good
interface UserProfile {
  name: string
  email: string
  role: UserRole
}

// Bad
const profile: any = { ... }
```

### Vue Components

- Use Composition API
- Keep components small and focused
- Use `<script setup>` syntax
- Follow single-file component structure

```vue
<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  title: string
}

const props = defineProps<Props>()
const count = ref(0)
</script>

<template>
  <div>{{ title }}: {{ count }}</div>
</template>
```

### Naming Conventions

- **Components**: PascalCase (`UserCard.vue`)
- **Composables**: camelCase starting with "use" (`useAuth.ts`)
- **API Routes**: kebab-case (`user-profile.get.ts`)
- **Variables**: camelCase (`userName`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)

### CSS/Tailwind

- Prefer Tailwind utility classes
- Use `@apply` for repeated patterns
- Keep custom CSS minimal
- Use CSS variables for theming

```vue
<!-- Good -->
<div class="rounded-lg bg-card p-6 shadow-sm">

<!-- Avoid inline styles -->
<div style="padding: 24px">
```

### API Endpoints

- Use proper HTTP methods (GET, POST, PATCH, DELETE)
- Validate input with Zod
- Handle errors gracefully
- Return consistent response format

```typescript
// Example API endpoint
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Validate
  const validation = schema.safeParse(body)
  if (!validation.success) {
    throw createError({
      statusCode: 400,
      message: 'Validation error',
      data: validation.error.errors,
    })
  }
  
  // Process and return
  return { success: true, data: result }
})
```

## Database Changes

When modifying the database schema:

1. **Update `prisma/schema.prisma`**
2. **Generate migration**: `npx prisma migrate dev --name descriptive-name`
3. **Test migration locally**
4. **Document changes in PR**

## Testing

Currently, JustWindows doesn't have automated tests, but we plan to add:

- Unit tests (Vitest)
- Component tests (Vue Test Utils)
- E2E tests (Playwright)
- API tests (Supertest)

Contributions adding tests are highly welcome!

## Documentation

- Update README.md for user-facing changes
- Update SETUP.md for setup-related changes
- Add comments for complex logic
- Update API documentation

## Commit Messages

Follow conventional commits:

```
feat: add user profile page
fix: resolve login redirect issue
docs: update setup instructions
style: format code with prettier
refactor: simplify auth logic
test: add user service tests
chore: update dependencies
```

## Review Process

1. **Automated checks** must pass (linting, type-checking)
2. **At least one maintainer approval** required
3. **All conversations resolved**
4. **Squash and merge** for clean history

## Areas for Contribution

We especially welcome contributions in:

- **Features**: New functionality (comments, ratings, etc.)
- **UI/UX**: Design improvements, animations
- **Performance**: Optimization, caching
- **Testing**: Adding test coverage
- **Documentation**: Improving guides and examples
- **i18n**: Adding new languages
- **Security**: Security improvements
- **Accessibility**: A11y improvements

## Questions?

- Check existing issues and discussions
- Open a new issue with the question label
- Join our community chat (if available)

## License

By contributing, you agree that your contributions will be licensed under the project's license.

Thank you for contributing to JustWindows! 🎉
