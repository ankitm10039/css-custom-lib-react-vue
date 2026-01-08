# Publish to npm - Quick Script
# Run this script to publish your package to npm

Write-Host "📦 Starting npm Publishing..." -ForegroundColor Cyan
Write-Host ""

# Check if logged into npm
Write-Host "Checking npm login status..." -ForegroundColor Yellow
$npmUser = npm whoami 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Not logged into npm. Please login:" -ForegroundColor Yellow
    npm login
    Write-Host ""
}

# Build the project
Write-Host "Building distribution files..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please fix errors and try again." -ForegroundColor Red
    exit 1
}

# Show what will be published
Write-Host ""
Write-Host "Package contents preview:" -ForegroundColor Yellow
npm pack --dry-run

# Confirm publish
Write-Host ""
$confirm = Read-Host "Do you want to publish to npm? (yes/no)"

if ($confirm -eq "yes" -or $confirm -eq "y") {
    Write-Host "Publishing to npm..." -ForegroundColor Yellow
    npm publish --access public
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Successfully published to npm!" -ForegroundColor Green
        Write-Host "🔗 Package: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Install with: npm install @fullstackdev12/css-custom-lib-react-vue" -ForegroundColor White
    } else {
        Write-Host "❌ Publishing failed! Check the error messages above." -ForegroundColor Red
    }
} else {
    Write-Host "Publishing cancelled." -ForegroundColor Yellow
}
