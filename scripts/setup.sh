#!/bin/bash

# JustWindows - Quick Setup Script

echo "🚀 JustWindows - Quick Setup"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env created with SQLite configuration"
    echo ""
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npx prisma generate

if [ $? -ne 0 ]; then
    echo "❌ Failed to generate Prisma Client"
    exit 1
fi

echo "✅ Prisma Client generated"
echo ""

# Push schema to database
echo "🗄️  Creating SQLite database..."
echo "⚠️  This will create a local database file (dev.db)"
read -p "Continue? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    npx prisma db push
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to create database"
        echo "Please check your configuration"
        exit 1
    fi
    
    echo "✅ Database created (dev.db)"
else
    echo "⏭️  Skipped database setup"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📊 Database: SQLite (local file)"
echo "   File: dev.db"
echo "   Perfect for development!"
echo ""
echo "Next steps:"
echo "1. Run 'npm run dev' to start the development server"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Register a new user"
echo "4. Run 'npx prisma studio' to open database GUI"
echo "5. Set your user role to ADMIN in Prisma Studio"
echo ""
echo "💡 Tips:"
echo "   - Use 'npx prisma studio' to manage your database"
echo "   - See DATABASE.md for PostgreSQL setup (production)"
echo "   - See SETUP.md for detailed instructions"
echo ""
