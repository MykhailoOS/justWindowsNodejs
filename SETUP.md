# JustWindows - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 20+** - [Download](https://nodejs.org/)
- **MySQL 8+** - Already configured at `sql308.infinityfree.com`
- **npm** or **yarn** - Comes with Node.js

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Nuxt 3 and Vue 3
- Prisma ORM
- Tailwind CSS and shadcn/ui
- Authentication libraries (JWT, bcrypt)
- And all other dependencies

### 2. Database Setup

The database credentials are already configured in `.env`:

```
DATABASE_URL="mysql://if0_39948852:MF10WtR86K8GIHA@sql308.infinityfree.com:3306/if0_39948852_just_windows"
```

#### Initialize Prisma

Generate Prisma Client:
```bash
npx prisma generate
```

Push the schema to the database:
```bash
npx prisma db push
```

This will create all the necessary tables in your MySQL database.

#### (Optional) Open Prisma Studio

To visually explore and edit your database:
```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555`

### 3. Environment Variables

The `.env` file is already configured with default values. You may want to update:

- **JWT Secrets** - Change these in production:
  ```
  JWT_ACCESS_SECRET="your-secure-secret-here"
  JWT_REFRESH_SECRET="your-secure-refresh-secret-here"
  ```

- **Email Configuration** (for email verification):
  ```
  SMTP_HOST="smtp.gmail.com"
  SMTP_PORT=587
  SMTP_USER="your-email@gmail.com"
  SMTP_PASSWORD="your-app-password"
  ```

- **App URL** (update for production):
  ```
  APP_URL="https://your-domain.com"
  ```

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api

### 5. Create Admin User

Once the server is running, you can create an admin user in two ways:

#### Option A: Via Prisma Studio
1. Run `npx prisma studio`
2. Open the `users` table
3. Create a new user with `role = "ADMIN"`

#### Option B: Via API
1. Register a new user at http://localhost:3000/auth/register
2. Open Prisma Studio: `npx prisma studio`
3. Find your user in the `users` table
4. Change the `role` field from `USER` to `ADMIN`

### 6. Seed Sample Data (Optional)

To add sample data for testing, you can:

1. Create categories through Prisma Studio or API
2. Upload some test programs/builds through the admin panel
3. Add sample comments and ratings

## Building for Production

### Build the application:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

### Deploy

The built application will be in the `.output` directory. You can deploy it to:

- **Vercel** - Zero-config deployment
- **Netlify** - Automatic deployments
- **VPS** - Use PM2 or Docker
- **Railway** - Easy deployment with MySQL

## Troubleshooting

### Database Connection Issues

If you can't connect to the database:

1. Check that the credentials in `.env` are correct
2. Ensure your IP is allowed by the database server
3. Try pinging the database host: `ping sql308.infinityfree.com`

### Prisma Issues

If Prisma commands fail:

```bash
# Clean and regenerate
rm -rf node_modules/.prisma
npx prisma generate
```

### Port Already in Use

If port 3000 is already in use:

```bash
# Use a different port
PORT=3001 npm run dev
```

Or kill the process using port 3000:
```bash
# On Linux/Mac
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Build Errors

If you encounter build errors:

```bash
# Clear Nuxt cache
rm -rf .nuxt .output

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

## Project Structure Overview

```
justwindows/
├── assets/              # CSS and static assets
├── components/          # Vue components
│   ├── ui/             # shadcn/ui components
│   └── layout/         # Header, Footer, etc.
├── composables/        # Reusable composition functions
├── layouts/            # Page layouts
├── locales/            # i18n translation files
├── pages/              # File-based routing
│   ├── index.vue       # Home page
│   ├── catalog.vue     # Catalog with filters
│   ├── item/           # Item detail pages
│   ├── auth/           # Login, Register
│   ├── profile.vue     # User profile
│   └── admin/          # Admin panel
├── prisma/             # Database schema
├── public/             # Public static files
├── server/             # Backend code
│   ├── api/            # API endpoints
│   │   ├── auth/       # Authentication
│   │   ├── items/      # Items CRUD
│   │   └── admin/      # Admin endpoints
│   └── utils/          # Server utilities
└── storage/            # File uploads (outside public)
```

## Key Features Implemented

✅ **Authentication System**
- JWT-based auth with httpOnly cookies
- Password hashing with bcrypt
- Role-based access control (Guest, User, Moderator, Admin)

✅ **Item Management**
- Full CRUD for programs and builds
- Version control with multiple files per version
- Category and tag taxonomy
- Multilingual content (RU, UA, EN, PL)

✅ **User Interface**
- Dark mode design inspired by crypto dashboards
- Fully responsive with mobile burger menu
- Smooth animations and skeleton loaders
- shadcn/ui components with Tailwind CSS

✅ **Search & Filters**
- Advanced filtering (OS, architecture, license, type)
- Full-text search
- Multiple sort options
- Pagination

✅ **SEO Optimization**
- Server-side rendering (SSR)
- Dynamic meta tags
- Open Graph and Twitter Cards
- Schema.org structured data
- Automatic sitemap generation

✅ **Security**
- CSRF protection
- XSS prevention
- SQL injection prevention (Prisma)
- Rate limiting ready
- Secure file uploads

## Admin Panel

Access the admin panel at: http://localhost:3000/admin

Features:
- Dashboard with statistics
- Item management (create, edit, delete)
- User management
- Category and tag management
- Comment moderation
- Banner management for hero slider

## API Documentation

### Authentication Endpoints

```
POST /api/auth/register
Body: { email, password, displayName }

POST /api/auth/login
Body: { email, password }

POST /api/auth/logout

GET /api/auth/me
```

### Items Endpoints

```
GET /api/items
Query: ?os=WINDOWS&type=PROGRAM&sort=popular&page=1

GET /api/items/:slug

POST /api/items (Admin only)
Body: { slug, type, os, architecture, license, categoryId, translations[], tags[] }

PATCH /api/items/:id (Admin only)

DELETE /api/items/:id (Admin only)
```

### Download Endpoint

```
GET /api/download/:fileId
```

## Next Steps

1. **Add Sample Content** - Create some programs/builds through the admin panel
2. **Configure Email** - Set up SMTP for email verification
3. **Customize Design** - Adjust colors and styles in `tailwind.config.ts`
4. **Add More Features** - Comments system, ratings, etc.
5. **Deploy to Production** - Choose a hosting provider and deploy

## Support

For questions or issues:
- Check the README.md for general information
- Review the code comments for implementation details
- Consult Nuxt 3 documentation: https://nuxt.com
- Prisma documentation: https://prisma.io

## License

© 2024 JustWindows. All rights reserved.
