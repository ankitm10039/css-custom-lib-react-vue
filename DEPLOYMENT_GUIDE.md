# 🚀 Deployment Guide - GitHub & npm

This guide will walk you through deploying your CSS component library to GitHub and publishing it as an npm package.

---

## 📋 Prerequisites

Before you begin, make sure you have:

- ✅ Git installed on your system
- ✅ A GitHub account (username: **ankitm10039**)
- ✅ An npm account (username: **fullstackdev12**)
- ✅ GitHub repository created: https://github.com/ankitm10039/css-custom-lib-react-vue.git

---

## 🔧 Step 1: Initialize Git Repository

```bash
# Navigate to your project directory
cd "c:\Users\Ankit.Meena\OneDrive - PibyThree Consulting Services Private Limited\Desktop\Css-Library"

# Initialize Git (if not already done)
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: CSS Component Library v1.0.0"
```

---

## 🌐 Step 2: Push to GitHub

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/ankitm10039/css-custom-lib-react-vue.git

# Verify the remote was added correctly
git remote -v

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

**Note:** If you encounter authentication issues, you may need to:
- Use a Personal Access Token (PAT) instead of password
- Configure Git credentials: https://docs.github.com/en/authentication

---

## 📦 Step 3: Publish to npm

### 3.1 Login to npm

```bash
# Login to your npm account
npm login

# Enter your credentials when prompted:
# Username: fullstackdev12
# Password: [your npm password]
# Email: [your email]
```

### 3.2 Verify Package Configuration

Your package is configured as:
- **Package Name**: `@fullstackdev12/css-custom-lib-react-vue`
- **Version**: `1.0.0`
- **Repository**: https://github.com/ankitm10039/css-custom-lib-react-vue.git

### 3.3 Build Before Publishing

```bash
# Make sure distribution files are built
npm run build

# Verify dist files exist
dir dist
```

### 3.4 Test Package Locally (Optional but Recommended)

```bash
# Run npm pack to see what will be published
npm pack

# This creates a .tgz file you can inspect
# Delete it after verification:
# del *.tgz
```

### 3.5 Publish to npm

```bash
# Publish to npm registry
npm publish --access public
```

**Note:** The `--access public` flag is required for scoped packages (@fullstackdev12/...)

---

## ✅ Step 4: Verify Deployment

### Verify GitHub:
1. Visit: https://github.com/ankitm10039/css-custom-lib-react-vue
2. Check that all files are uploaded
3. Verify README displays correctly

### Verify npm:
1. Visit: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue
2. Check package page displays correctly
3. Verify version is 1.0.0

### Test Installation:
```bash
# Create a test directory
mkdir test-install
cd test-install

# Install your package
npm install @fullstackdev12/css-custom-lib-react-vue

# Verify it installed correctly
dir node_modules/@fullstackdev12/css-custom-lib-react-vue
```

---

## 🎯 Step 5: Using Your Published Package

### In HTML Projects:
```bash
npm install @fullstackdev12/css-custom-lib-react-vue
```

```html
<link rel="stylesheet" href="node_modules/@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css">
<script src="node_modules/@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.js"></script>
```

### In React Projects:
```bash
npm install @fullstackdev12/css-custom-lib-react-vue
```

```jsx
import '@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css';
import { Dropdown } from '@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.js';
```

### In Vue Projects:
```bash
npm install @fullstackdev12/css-custom-lib-react-vue
```

```vue
<script>
import '@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css';
</script>
```

---

## 🔄 Updating Your Package (Future Versions)

When you make changes and want to publish a new version:

```bash
# 1. Make your changes to the code

# 2. Rebuild the distribution files
npm run build

# 3. Update version number (choose one):
npm version patch   # 1.0.0 → 1.0.1 (bug fixes)
npm version minor   # 1.0.0 → 1.1.0 (new features)
npm version major   # 1.0.0 → 2.0.0 (breaking changes)

# 4. Commit and push to GitHub
git add .
git commit -m "Version bump and new features"
git push origin main

# 5. Publish to npm
npm publish --access public
```

---

## 📝 Quick Reference Commands

```bash
# GitHub
git add .
git commit -m "Your commit message"
git push origin main

# npm
npm login
npm run build
npm publish --access public

# Check published versions
npm view @fullstackdev12/css-custom-lib-react-vue versions
```

---

## 🎉 Success Checklist

- [ ] Git repository initialized
- [ ] Code pushed to GitHub: https://github.com/ankitm10039/css-custom-lib-react-vue
- [ ] Logged into npm as fullstackdev12
- [ ] Package built (`npm run build`)
- [ ] Published to npm
- [ ] Package visible at: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue
- [ ] Tested installation in a new project

---

## 🆘 Troubleshooting

### "Repository not found" error:
- Make sure the GitHub repository exists
- Check if you have push access
- Verify the remote URL: `git remote -v`

### npm publish fails:
- Make sure you're logged in: `npm whoami`
- Check if package name is available: `npm view @fullstackdev12/css-custom-lib-react-vue`
- Ensure you have the right permissions

### Authentication issues:
- For GitHub: Use a Personal Access Token
- For npm: Verify your credentials with `npm login`

---

## 🔗 Important Links

- **GitHub Repository**: https://github.com/ankitm10039/css-custom-lib-react-vue
- **npm Package**: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue
- **npm Profile**: https://www.npmjs.com/~fullstackdev12
- **GitHub Profile**: https://github.com/ankitm10039

---

## 📚 Additional Resources

- [GitHub Documentation](https://docs.github.com)
- [npm Documentation](https://docs.npmjs.com)
- [Semantic Versioning](https://semver.org)

---

**🎊 Congratulations!** Your CSS component library is now live and ready to be used by the community!
