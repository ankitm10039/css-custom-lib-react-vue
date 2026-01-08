# 🚀 Quick Deployment Scripts

This folder contains automated scripts to make deployment easier.

## 📜 Available Scripts

### 1. `deploy-github.ps1` - Deploy to GitHub

Automatically pushes your code to GitHub.

**Usage:**
```powershell
.\deploy-github.ps1
```

What it does:
- Initializes Git if needed
- Adds all files
- Commits with your message
- Pushes to GitHub repository

---

### 2. `publish-npm.ps1` - Publish to npm

Automatically publishes your package to npm.

**Usage:**
```powershell
.\publish-npm.ps1
```

What it does:
- Checks npm login status
- Builds distribution files
- Shows package preview
- Publishes to npm registry

---

## 📝 Manual Commands

If you prefer manual control, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed step-by-step instructions.

### GitHub (Manual):
```bash
git add .
git commit -m "Your message"
git push origin main
```

### npm (Manual):
```bash
npm run build
npm publish --access public
```

---

## ⚠️ First Time Setup

Before using these scripts:

1. **GitHub**: Make sure your repository exists at:
   https://github.com/ankitm10039/css-custom-lib-react-vue

2. **npm**: Login to your npm account:
   ```bash
   npm login
   # Username: fullstackdev12
   ```

---

## 🔗 Important Links

- **GitHub Repo**: https://github.com/ankitm10039/css-custom-lib-react-vue
- **npm Package**: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue
- **Full Guide**: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
