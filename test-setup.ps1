# Comprehensive setup and test script for Windows
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Retail Media Tool - Setup & Test Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✓ npm installed: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "✗ npm not found" -ForegroundColor Red
    exit 1
}

# Check MongoDB (optional)
Write-Host ""
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
try {
    $mongoCheck = mongod --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ MongoDB detected" -ForegroundColor Green
    } else {
        Write-Host "⚠ MongoDB not found in PATH (may still be running as service)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠ MongoDB check failed (may still be running)" -ForegroundColor Yellow
}

# Setup environment files
Write-Host ""
Write-Host "Setting up environment files..." -ForegroundColor Yellow
& ".\setup-env.ps1"

# Install dependencies
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
    npm install
}

if (-not (Test-Path "backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
    cd backend
    npm run install:all
    cd ..
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env files in backend/services/*/ directories" -ForegroundColor White
Write-Host "2. Make sure MongoDB is running" -ForegroundColor White
Write-Host "3. Run: .\start-dev.bat" -ForegroundColor White
Write-Host ""

