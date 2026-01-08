# 🚀 QUICK START - Deploy to GitHub & npm

## ⚡ Fastest Way to Deploy

### Step 1: Deploy to GitHub (30 seconds)

```powershell
# Run the automated script
.\deploy-github.ps1
```

OR manually:
```bash
git add .
git commit -m "Initial commit: CSS Component Library v1.0.0"
git remote add origin https://github.com/ankitm10039/css-custom-lib-react-vue.git
git branch -M main
git push -u origin main
```

✅ **Done!** Your code is now on GitHub: https://github.com/ankitm10039/css-custom-lib-react-vue

---

### Step 2: Publish to npm (1 minute)

```powershell
# First time: Login to npm
npm login
# Username: fullstackdev12
# Password: [your password]
# Email: [your email]

# Then run the automated script
.\publish-npm.ps1
```

OR manually:
```bash
npm run build
npm publish --access public
```

✅ **Done!** Your package is live: https://www.npmjs.com/package/@fullstackdev12/css-custom-lib-react-vue

---

## 📦 Using Your Published Package

### Installation:
```bash
npm install @fullstackdev12/css-custom-lib-react-vue
```

### In React:
```jsx
import '@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css';

function App() {
  return <button className="btn btn-primary">Hello!</button>;
}
```

### In Vue:
```vue
<template>
  <button class="btn btn-primary">Hello!</button>
</template>

<script>
import '@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css';
</script>
```

### In HTML:
```html
<link rel="stylesheet" href="node_modules/@fullstackdev12/css-custom-lib-react-vue/dist/ui-components.css">
<button class="btn btn-primary">Hello!</button>
```

---

## 🔄 Update & Republish (Future)

```bash
# Make changes, then:
npm version patch        # Bump version
npm run build           # Rebuild
git add .
git commit -m "Update"
git push
npm publish --access public
```

---

## 📚 Full Documentation

- **Detailed Guide**: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- **README**: [README.md](README.md)
- **How to Run**: [HOW_TO_RUN.md](HOW_TO_RUN.md)

---

## ✅ Checklist

- [ ] Git initialized ✅ (Already done!)
- [ ] Push to GitHub: `.\deploy-github.ps1`
- [ ] Login to npm: `npm login`
- [ ] Publish to npm: `.\publish-npm.ps1`
- [ ] Test installation: `npm install @fullstackdev12/css-custom-lib-react-vue`

**That's it! Your library is ready to share with the world!** 🎉
