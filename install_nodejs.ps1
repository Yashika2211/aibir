# AIBIR - Node.js Installation Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    AIBIR - Node.js Installation" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is already installed
try {
    $nodeVersion = & node --version 2>$null
    if ($nodeVersion) {
        Write-Host "✅ Node.js is already installed: $nodeVersion" -ForegroundColor Green
        Write-Host ""
        Write-Host "Starting frontend setup..." -ForegroundColor Yellow
        
        # Install npm dependencies
        Write-Host "Installing dependencies..." -ForegroundColor Yellow
        & npm install
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
            Write-Host ""
            Write-Host "🚀 Starting AIBIR frontend..." -ForegroundColor Cyan
            Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Green
            Write-Host ""
            & npm run dev
        } else {
            Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
            Write-Host "Try running: npm cache clean --force" -ForegroundColor Yellow
        }
        exit
    }
} catch {
    # Node.js not installed, continue with installation
}

Write-Host "❌ Node.js is not installed" -ForegroundColor Red
Write-Host ""
Write-Host "📋 Manual Installation Required:" -ForegroundColor Yellow
Write-Host "1. Go to https://nodejs.org/" -ForegroundColor White
Write-Host "2. Download the LTS version (left green button)" -ForegroundColor White
Write-Host "3. Run the installer and accept all defaults" -ForegroundColor White
Write-Host "4. Restart your terminal" -ForegroundColor White
Write-Host "5. Run: npm install" -ForegroundColor White
Write-Host "6. Run: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Opening Node.js website..." -ForegroundColor Yellow
Start-Process "https://nodejs.org/"

Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")