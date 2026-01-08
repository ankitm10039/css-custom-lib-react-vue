# UI CSS Components Library

<div align="center">

**A framework-independent CSS UI Component Library for React, Vue, and Vanilla JavaScript**

[![npm version](https://img.shields.io/npm/v/ui-css-components.svg)](https://www.npmjs.com/package/ui-css-components)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

## 🎯 Overview

**UI CSS Components** is a lightweight, framework-agnostic CSS component library designed to work seamlessly with React, Vue, and vanilla JavaScript projects. Built with pure CSS and minimal JavaScript, it provides beautiful, responsive, and accessible UI components without framework lock-in.

### ✨ Key Features

- 🎨 **Pure CSS** - Components styled with CSS custom properties for easy theming
- 🚀 **Framework-Independent** - Works with React, Vue, Angular, Svelte, or vanilla JS
- ⚡ **Lightweight** - Minimal JavaScript, only for interactive components
- 📱 **Responsive** - Mobile-first design approach
- ♿ **Accessible** - WCAG compliant with keyboard navigation support
- 🎭 **Customizable** - Easy theming with CSS variables
- 📦 **Easy to Use** - Simple class-based API

## 📦 Installation

```bash
npm install ui-css-components
```

Or using yarn:

```bash
yarn add ui-css-components
```

## 🚀 Quick Start

### Vanilla HTML/JavaScript

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="node_modules/ui-css-components/dist/ui-components.css">
</head>
<body>
  <button class="btn btn-primary">Click Me</button>
  
  <script src="node_modules/ui-css-components/dist/ui-components.js"></script>
  <script>
    // Auto-initialize all components
    UIComponents.autoInit();
  </script>
</body>
</html>
```

### React

```jsx
import 'ui-css-components/dist/ui-components.css';
import { useEffect, useRef } from 'react';
import { Dropdown } from 'ui-css-components/dist/ui-components.js';

function App() {
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Initialize dropdown for interactive components
    if (dropdownRef.current) {
      new Dropdown(dropdownRef.current);
    }
  }, []);

  return (
    <div>
      <button className="btn btn-primary">Primary Button</button>
      
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Card Title</h3>
        </div>
        <div className="card-body">
          <p className="card-text">Card content goes here.</p>
        </div>
      </div>
      
      <div className="dropdown" ref={dropdownRef}>
        <button className="dropdown-toggle">Select Option</button>
        <div className="dropdown-menu">
          <button className="dropdown-item" data-value="1">Option 1</button>
          <button className="dropdown-item" data-value="2">Option 2</button>
          <button className="dropdown-item" data-value="3">Option 3</button>
        </div>
      </div>
    </div>
  );
}
```

### Vue

```vue
<template>
  <div>
    <button class="btn btn-primary">Primary Button</button>
    
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Card Title</h3>
      </div>
      <div class="card-body">
        <p class="card-text">Card content goes here.</p>
      </div>
    </div>
    
    <div class="dropdown" ref="dropdown">
      <button class="dropdown-toggle">{{ selectedValue || 'Select Option' }}</button>
      <div class="dropdown-menu">
        <button class="dropdown-item" data-value="1">Option 1</button>
        <button class="dropdown-item" data-value="2">Option 2</button>
        <button class="dropdown-item" data-value="3">Option 3</button>
      </div>
    </div>
  </div>
</template>

<script>
import 'ui-css-components/dist/ui-components.css';
import { Dropdown } from 'ui-css-components/dist/ui-components.js';

export default {
  name: 'App',
  data() {
    return {
      selectedValue: null
    };
  },
  mounted() {
    // Initialize dropdown
    const dropdown = new Dropdown(this.$refs.dropdown);
    
    // Listen for changes
    this.$refs.dropdown.addEventListener('dropdown-change', (e) => {
      this.selectedValue = e.detail.value;
    });
  }
};
</script>
```

## 📚 Components

### 🔘 Button

Buttons come in three variants with multiple sizes.

```html
<!-- Variants -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>

<!-- Sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary btn-md">Medium</button>
<button class="btn btn-primary btn-lg">Large</button>

<!-- States -->
<button class="btn btn-primary" disabled>Disabled</button>

<!-- Full Width -->
<button class="btn btn-primary btn-block">Full Width</button>
```

### 🃏 Card

Cards are containers with optional header, body, and footer sections.

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-subtitle">Card subtitle</p>
  </div>
  <div class="card-body">
    <p class="card-text">This is the card content. You can add any HTML here.</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary btn-sm">Action</button>
  </div>
</div>

<!-- Variants -->
<div class="card card-bordered">Bordered Card</div>
<div class="card card-flat">Flat Card (no shadow)</div>
```

### 📝 Input & Forms

Form inputs with validation states and helper text.

```html
<div class="input-group">
  <label class="input-label required">Email</label>
  <input type="email" class="input" placeholder="Enter your email">
  <span class="input-helper">We'll never share your email.</span>
</div>

<!-- Password Input -->
<div class="input-group">
  <label class="input-label">Password</label>
  <input type="password" class="input input-password" placeholder="Enter password">
</div>

<!-- Validation States -->
<input type="text" class="input error" placeholder="Error state">
<span class="input-helper error">This field is required</span>

<input type="text" class="input success" placeholder="Success state">
<span class="input-helper success">Looks good!</span>

<!-- Sizes -->
<input type="text" class="input input-sm" placeholder="Small">
<input type="text" class="input" placeholder="Default">
<input type="text" class="input input-lg" placeholder="Large">

<!-- Textarea -->
<textarea class="input" placeholder="Enter your message"></textarea>
```

### 📋 Dropdown

Single-select and multi-select dropdowns with keyboard navigation.

```html
<!-- Single Select -->
<div class="dropdown">
  <button class="dropdown-toggle">Select an option</button>
  <div class="dropdown-menu">
    <button class="dropdown-item" data-value="option1">Option 1</button>
    <button class="dropdown-item" data-value="option2">Option 2</button>
    <button class="dropdown-item" data-value="option3">Option 3</button>
  </div>
</div>

<!-- Multi-Select -->
<div class="dropdown dropdown-multiselect">
  <button class="dropdown-toggle">Select options</button>
  <div class="dropdown-menu">
    <button class="dropdown-item" data-value="opt1">Option 1</button>
    <button class="dropdown-item" data-value="opt2">Option 2</button>
    <button class="dropdown-item" data-value="opt3">Option 3</button>
  </div>
</div>

<!-- Right-aligned menu -->
<div class="dropdown">
  <button class="dropdown-toggle">Options</button>
  <div class="dropdown-menu dropdown-menu-right">
    <button class="dropdown-item">Action</button>
    <button class="dropdown-item">Another action</button>
  </div>
</div>
```

**JavaScript API:**

```javascript
// Initialize
const dropdown = new Dropdown(document.querySelector('.dropdown'));

// Get value
const value = dropdown.getValue();

// Set value
dropdown.setValue('option1'); // Single select
dropdown.setValue(['opt1', 'opt2']); // Multi-select

// Listen for changes
element.addEventListener('dropdown-change', (e) => {
  console.log(e.detail.value); // Single select
  console.log(e.detail.values); // Multi-select
});
```

### 📊 Chart Wrapper

Responsive containers for charts and data visualizations.

```html
<div class="chart-wrapper chart-wrapper-16-9">
  <div class="chart-toolbar">
    <h3 class="chart-title">Sales Overview</h3>
    <div class="chart-toolbar-actions">
      <button class="btn btn-sm btn-outline">Export</button>
    </div>
  </div>
  
  <p class="chart-subtitle">Monthly revenue for 2024</p>
  
  <div class="chart-container">
    <!-- Your chart library content (Chart.js, D3, etc.) -->
    <canvas id="myChart"></canvas>
  </div>
  
  <div class="chart-legend">
    <div class="chart-legend-item">
      <span class="chart-legend-color" style="background: #3b82f6"></span>
      <span>Revenue</span>
    </div>
    <div class="chart-legend-item">
      <span class="chart-legend-color" style="background: #10b981"></span>
      <span>Profit</span>
    </div>
  </div>
</div>

<!-- Aspect Ratios -->
<div class="chart-wrapper chart-wrapper-16-9">16:9</div>
<div class="chart-wrapper chart-wrapper-4-3">4:3</div>
<div class="chart-wrapper chart-wrapper-1-1">1:1 (Square)</div>
<div class="chart-wrapper chart-wrapper-21-9">21:9 (Ultrawide)</div>
```

## 🎨 Customization & Theming

All components use CSS custom properties (variables) for easy theming. Override these in your own CSS:

```css
:root {
  /* Primary Color */
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  
  /* Typography */
  --font-family-base: 'Your Font', sans-serif;
  --font-size-base: 1rem;
  
  /* Spacing */
  --spacing-4: 1rem;
  
  /* Border Radius */
  --radius-lg: 0.5rem;
  
  /* Shadows */
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

## ⌨️ Keyboard Navigation

- **Dropdown**: `Enter/Space` to open, `Arrow` keys to navigate, `Escape` to close
- **Buttons**: `Enter/Space` to activate
- **Inputs**: Standard input behavior with `Tab` navigation
- **Focus indicators**: All interactive elements have visible focus states

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📄 License

MIT © Ankit Meena

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📞 Support

For questions and support, please open an issue on GitHub.

---

**Made with ❤️ for the developer community**
