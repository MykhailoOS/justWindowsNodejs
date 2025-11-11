# JustWindows - Modern Software Catalog Platform

A clean, modern catalog platform for Windows builds and programs (including macOS) built with Nuxt 3, Prisma, and MySQL.

## Features

- 🎨 **Modern Dark UI** - Clean, minimalist design inspired by crypto dashboards
- 🔍 **Smart Search & Filters** - Advanced filtering by OS, architecture, license, and more
- 📱 **Fully Responsive** - Optimized for mobile with burger menu and touch gestures
- 🌐 **Multilingual (i18n)** - Support for RU, UA, EN, PL languages
- 🔐 **Authentication** - JWT-based auth with bcrypt password hashing
- 👥 **User Roles** - Guest, User, Moderator, Admin
- 💬 **Comments System** - Threaded comments with real-time updates
- ⭐ **Ratings & Reviews** - 5-star rating system
- 📊 **Admin Panel** - Full CRUD for items, categories, tags, users, and banners
- 🚀 **SEO Optimized** - SSR, meta tags, Open Graph, Schema.org markup
- 🎭 **Smooth Animations** - Skeleton loaders, transitions, and micro-interactions
- 📦 **File Management** - Secure file uploads with version control

## Tech Stack

### Frontend
- **Nuxt 3** - Vue 3 framework with SSR/SSG
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Headless UI components
- **Radix Vue** - Accessible primitives
- **Lucide Icons** - Beautiful icon set

### Backend
- **Node.js** - Runtime environment
- **Prisma ORM** - Type-safe database client
- **MySQL 8** - Relational database
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Zod** - Schema validation
- **Sharp** - Image processing
- **Multer** - File uploads

## Getting Started

### Prerequisites

- Node.js 20+
- MySQL 8+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd justwindows
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials and secrets.

4. Set up the database:
```bash
npx prisma db push
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The database includes the following main entities:

- **Users** - User accounts with profiles
- **Items** - Programs and builds with multilingual content
- **Categories & Tags** - Taxonomy with translations
- **Versions & Files** - Version control and file management
- **Comments** - Threaded comment system
- **Ratings** - User ratings for items
- **Banners** - Hero slider content
- **Audit Logs** - Action tracking

## Project Structure

```
justwindows/
├── assets/           # CSS, fonts
├── components/       # Vue components
│   ├── ui/          # shadcn/ui components
│   └── layout/      # Header, Footer
├── composables/     # Composable functions
├── layouts/         # Page layouts
├── locales/         # i18n translations
├── pages/           # File-based routing
├── prisma/          # Database schema
├── public/          # Static assets
├── server/          # Backend API
│   ├── api/        # API endpoints
│   └── utils/      # Server utilities
└── lib/            # Shared utilities
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Items
- `GET /api/items` - List items with filters
- `GET /api/items/:slug` - Get item details
- `POST /api/items` - Create item (admin)
- `PATCH /api/items/:id` - Update item (admin)
- `DELETE /api/items/:id` - Delete item (admin)

### Comments
- `GET /api/comments/:itemId` - Get comments for item
- `POST /api/comments` - Create comment
- `DELETE /api/comments/:id` - Delete comment (admin)

### Downloads
- `GET /api/download/:fileId` - Download file with logging

## Deployment

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## Security Features

- JWT-based authentication with httpOnly cookies
- bcrypt password hashing (12 rounds)
- CSRF protection with SameSite cookies
- XSS protection through Vue's automatic escaping
- SQL injection prevention via Prisma prepared statements
- File upload validation (type, size, MIME)
- Rate limiting on sensitive endpoints
- Audit logging for admin actions

## SEO Features

- Server-side rendering (SSR) for all pages
- Dynamic meta tags (title, description, OG, Twitter)
- Schema.org structured data (SoftwareApplication, BreadcrumbList)
- Automatic sitemap generation
- hreflang tags for multilingual content
- Canonical URLs
- Image optimization (WebP, AVIF)
- Lazy loading with IntersectionObserver

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

© 2024 JustWindows. All rights reserved.

## Support

For support, email support@justwindows.com or join our Telegram channel.
