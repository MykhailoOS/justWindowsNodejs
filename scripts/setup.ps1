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
Write-Host "🗄️  Pushing schema to database..." -ForegroundColor Cyan
Write-Host "⚠️  This will create tables in your database" -ForegroundColor Yellow
$response = Read-Host "Continue? (y/n)"

if ($response -match "^[Yy]$") {
    npx prisma db push
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to push schema to database" -ForegroundColor Red
        Write-Host "Please check your DATABASE_URL in .env" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "✅ Database schema created" -ForegroundColor Green
} else {
    Write-Host "⏭️  Skipped database setup" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:"
Write-Host "1. Update .env with your credentials (if you haven't already)"
Write-Host "2. Run 'npm run dev' to start the development server"
Write-Host "3. Open http://localhost:3000 in your browser"
Write-Host "4. Register a new user and set their role to ADMIN in Prisma Studio"
Write-Host ""
Write-Host "For more information, see SETUP.md"
Write-Host ""
