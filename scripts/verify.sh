#!/bin/bash

# JustWindows - Project Verification Script

echo "🔍 JustWindows - Project Verification"
echo "======================================"
echo ""

ERRORS=0
WARNINGS=0

# Function to check file exists
check_file() {
    if [ -f "$1" ]; then
        echo "✅ $1"
    else
        echo "❌ Missing: $1"
        ERRORS=$((ERRORS + 1))
    fi
}

# Function to check directory exists
check_dir() {
    if [ -d "$1" ]; then
        echo "✅ $1/"
    else
        echo "❌ Missing directory: $1"
        ERRORS=$((ERRORS + 1))
    fi
}

echo "📝 Checking Configuration Files..."
check_file "package.json"
check_file "nuxt.config.ts"
check_file "tsconfig.json"
check_file "tailwind.config.ts"
check_file ".env"
check_file ".gitignore"
echo ""

echo "🗄️  Checking Database Files..."
check_file "prisma/schema.prisma"
echo ""

echo "📁 Checking Directory Structure..."
check_dir "pages"
check_dir "components"
check_dir "composables"
check_dir "layouts"
check_dir "server/api"
check_dir "locales"
check_dir "assets"
check_dir "public"
check_dir "storage"
echo ""

echo "🌐 Checking Key Pages..."
check_file "pages/index.vue"
check_file "pages/catalog.vue"
check_file "pages/item/[slug].vue"
check_file "pages/auth/login.vue"
check_file "pages/auth/register.vue"
check_file "pages/profile.vue"
check_file "pages/admin/index.vue"
echo ""

echo "🔌 Checking API Endpoints..."
check_file "server/api/auth/login.post.ts"
check_file "server/api/auth/register.post.ts"
check_file "server/api/auth/logout.post.ts"
check_file "server/api/auth/me.get.ts"
check_file "server/api/items/index.get.ts"
check_file "server/api/items/[slug].get.ts"
check_file "server/api/admin/stats.get.ts"
echo ""

echo "🎨 Checking Components..."
check_file "components/layout/Header.vue"
check_file "components/layout/Footer.vue"
check_file "components/ItemCard.vue"
check_file "components/ui/button.vue"
check_file "components/ui/card.vue"
check_file "components/ui/skeleton.vue"
echo ""

echo "🌍 Checking Locales..."
check_file "locales/ru.json"
check_file "locales/en.json"
check_file "locales/uk.json"
check_file "locales/pl.json"
echo ""

echo "📚 Checking Documentation..."
check_file "README.md"
check_file "SETUP.md"
check_file "QUICKSTART.md"
check_file "DEPLOYMENT.md"
check_file "CONTRIBUTING.md"
check_file "CHANGELOG.md"
check_file "PROJECT_SUMMARY.md"
check_file "LICENSE"
echo ""

echo "⚙️  Checking Utilities..."
check_file "server/utils/prisma.ts"
check_file "server/utils/jwt.ts"
check_file "server/utils/auth.ts"
check_file "server/utils/hash.ts"
check_file "composables/useAuth.ts"
check_file "composables/useItems.ts"
echo ""

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo "✅ node_modules/ (dependencies installed)"
else
    echo "⚠️  node_modules/ not found. Run 'npm install'"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# Check if .nuxt exists
if [ -d ".nuxt" ]; then
    echo "✅ .nuxt/ (Nuxt build cache exists)"
else
    echo "ℹ️  .nuxt/ not found (will be created on first run)"
fi
echo ""

# Check if Prisma Client is generated
if [ -d "node_modules/.prisma" ]; then
    echo "✅ Prisma Client generated"
else
    echo "⚠️  Prisma Client not generated. Run 'npx prisma generate'"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# Summary
echo "======================================"
echo "📊 Verification Summary"
echo "======================================"

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo "✅ All checks passed! Project is ready."
    echo ""
    echo "Next steps:"
    echo "1. Run 'npm run dev' to start development server"
    echo "2. Open http://localhost:3000 in your browser"
    echo "3. Register a new user"
    echo "4. Set user role to ADMIN in Prisma Studio"
    exit 0
elif [ $ERRORS -eq 0 ]; then
    echo "⚠️  $WARNINGS warning(s) found (non-critical)"
    echo ""
    echo "Recommended:"
    echo "- Run 'npm install' if dependencies not installed"
    echo "- Run 'npx prisma generate' if Prisma Client not generated"
    exit 0
else
    echo "❌ $ERRORS error(s) found"
    [ $WARNINGS -gt 0 ] && echo "⚠️  $WARNINGS warning(s) found"
    echo ""
    echo "Please fix the errors above before proceeding."
    exit 1
fi
