# JustWindows - Quick Setup Script (Windows PowerShell)

Write-Host "🚀 JustWindows - Quick Setup" -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 20+ first." -ForegroundColor Red
    exit 1
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating .env file from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "⚠️  Please update .env with your actual credentials!" -ForegroundColor Yellow
    Write-Host ""
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependencies installed" -ForegroundColor Green
Write-Host ""

# Generate Prisma Client
Write-Host "🔧 Generating Prisma Client..." -ForegroundColor Cyan
npx prisma generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to generate Prisma Client" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Prisma Client generated" -ForegroundColor Green
Write-Host ""

# Push schema to database
Write-Host "🗄️  Creating SQLite database..." -ForegroundColor Cyan
Write-Host "⚠️  This will create a local database file (dev.db)" -ForegroundColor Yellow
$response = Read-Host "Continue? (y/n)"

if ($response -match "^[Yy]$") {
    npx prisma db push
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to create database" -ForegroundColor Red
        Write-Host "Please check your configuration" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "✅ Database created (dev.db)" -ForegroundColor Green
} else {
    Write-Host "⏭️  Skipped database setup" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Database: SQLite (local file)" -ForegroundColor Cyan
Write-Host "   File: dev.db" -ForegroundColor Cyan
Write-Host "   Perfect for development!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:"
Write-Host "1. Run 'npm run dev' to start the development server"
Write-Host "2. Open http://localhost:3000 in your browser"
Write-Host "3. Register a new user"
Write-Host "4. Run 'npx prisma studio' to open database GUI"
Write-Host "5. Set your user role to ADMIN in Prisma Studio"
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Yellow
Write-Host "   - Use 'npx prisma studio' to manage your database"
Write-Host "   - See DATABASE.md for PostgreSQL setup (production)"
Write-Host "   - See SETUP.md for detailed instructions"
Write-Host ""
