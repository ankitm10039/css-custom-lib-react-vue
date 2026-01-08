# How to Run the UI CSS Components Library

## 🚀 Quick Start - View the Demo

### Option 1: Open the Demo Page Directly (Easiest)

Simply open the demo HTML file in your browser:

**Windows:**
```bash
# From the project root directory
cd examples
start index.html
```

Or just double-click the file:
```
examples/index.html
```

This will open an interactive demo page showing all components!

---

## 🎯 What You'll See

The demo page includes:
- ✅ All button variants (Primary, Secondary, Outline)
- ✅ Card components with different styles
- ✅ Input fields with validation states
- ✅ Working dropdowns (single and multi-select)
- ✅ Chart wrapper examples
- ✅ Interactive components you can click and test
- ✅ Code snippets for each component

---

## 🛠️ Using the Library in Your Own Project

### For a Simple HTML Project:

1. **Create a new HTML file** or use an existing one:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My App</title>
  
  <!-- Import the CSS library -->
  <link rel="stylesheet" href="../dist/ui-components.css">
</head>
<body>
  <h1>My Application</h1>
  
  <!-- Use the components -->
  <button class="btn btn-primary">Click Me!</button>
  
  <div class="card">
    <div class="card-body">
      <h3 class="card-title">Hello World</h3>
      <p class="card-text">This is using the UI CSS Components library!</p>
    </div>
  </div>
  
  <!-- Import JS for interactive components -->
  <script src="../dist/ui-components.js"></script>
  <script>
    // Auto-initialize all interactive components
    UIComponents.autoInit();
  </script>
</body>
</html>
```

2. **Open the file in your browser** - that's it!

---

## 📦 For React Projects

```bash
# In your React project
npm install # (if not already done)
```

Then use the React example:
```jsx
import 'ui-css-components/dist/ui-components.css';

function App() {
  return (
    <div>
      <button className="btn btn-primary">React Button</button>
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">Card in React</h3>
        </div>
      </div>
    </div>
  );
}
```

Check `examples/react-example.jsx` for a complete example.

---

## 🎨 For Vue Projects

```bash
# In your Vue project
npm install # (if not already done)
```

Then import and use:
```vue
<template>
  <div>
    <button class="btn btn-primary">Vue Button</button>
  </div>
</template>

<script>
import 'ui-css-components/dist/ui-components.css';
export default {
  name: 'App'
}
</script>
```

Check `examples/vue-example.vue` for a complete example.

---

## 🔧 Development Commands

```bash
# Build the distribution files
npm run build

# This creates:
# - dist/ui-components.css (all CSS bundled)
# - dist/ui-components.js (all JavaScript bundled)
```

---

## 📂 Project Structure Quick Reference

```
examples/index.html     ← Open this to see the demo!
dist/ui-components.css  ← Import this in your projects
dist/ui-components.js   ← Import this for interactive components
```

---

## ✨ Try It Now!

**Recommended:** Open `examples/index.html` to see all components in action!

Simply run:
```bash
cd "c:\Users\Ankit.Meena\OneDrive - PibyThree Consulting Services Private Limited\Desktop\Css-Library\examples"
start index.html
```

This will open your default browser with the interactive demo! 🎉
