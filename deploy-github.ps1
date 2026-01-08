# Deploy to GitHub - Quick Script
# Run this script to push your code to GitHub

Write-Host "🚀 Starting GitHub Deployment..." -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-Not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Add all files
Write-Host "Adding files to Git..." -ForegroundColor Yellow
git add .

# Commit
$commitMessage = Read-Host "Enter commit message (or press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Update: CSS Component Library"
}

git commit -m "$commitMessage"

# Add remote if not exists
$remoteExists = git remote | Select-String "origin"
if (-Not $remoteExists) {
    Write-Host "Adding GitHub remote..." -ForegroundColor Yellow
    git remote add origin https://github.com/ankitm10039/css-custom-lib-react-vue.git
}

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

Write-Host ""
Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host "🔗 Repository: https://github.com/ankitm10039/css-custom-lib-react-vue" -ForegroundColor Cyan
