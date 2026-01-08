/**
 * Dropdown Component JavaScript
 * Framework-independent dropdown functionality
 */

class Dropdown {
  constructor(element) {
    this.dropdown = element;
    this.toggle = element.querySelector('.dropdown-toggle');
    this.menu = element.querySelector('.dropdown-menu');
    this.items = element.querySelectorAll('.dropdown-item');
    this.isMultiSelect = element.classList.contains('dropdown-multiselect');
    this.selectedItems = [];

    this.init();
  }

  init() {
    // Toggle dropdown on click
    this.toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleDropdown();
    });

    // Handle item selection
    this.items.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectItem(item);
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.dropdown.contains(e.target)) {
        this.closeDropdown();
      }
    });

    // Keyboard navigation
    this.toggle.addEventListener('keydown', (e) => this.handleKeyboard(e));
    this.items.forEach((item) => {
      item.addEventListener('keydown', (e) => this.handleKeyboard(e));
    });
  }

  toggleDropdown() {
    this.dropdown.classList.toggle('active');
    const isActive = this.dropdown.classList.contains('active');
    this.toggle.setAttribute('aria-expanded', isActive);

    if (isActive && this.items.length > 0) {
      this.items[0].focus();
    }
  }

  openDropdown() {
    this.dropdown.classList.add('active');
    this.toggle.setAttribute('aria-expanded', 'true');
  }

  closeDropdown() {
    this.dropdown.classList.remove('active');
    this.toggle.setAttribute('aria-expanded', 'false');
  }

  selectItem(item) {
    const value = item.getAttribute('data-value') || item.textContent.trim();

    if (this.isMultiSelect) {
      // Multi-select logic
      const isSelected = item.classList.contains('selected');
      
      if (isSelected) {
        item.classList.remove('selected');
        this.selectedItems = this.selectedItems.filter(v => v !== value);
      } else {
        item.classList.add('selected');
        this.selectedItems.push(value);
      }

      this.updateToggleText();
      
      // Emit custom event
      this.dropdown.dispatchEvent(new CustomEvent('dropdown-change', {
        detail: { 
          values: this.selectedItems,
          type: 'multi-select'
        }
      }));
    } else {
      // Single select logic
      this.items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      this.toggle.textContent = item.textContent.trim();
      this.closeDropdown();
      
      // Emit custom event
      this.dropdown.dispatchEvent(new CustomEvent('dropdown-change', {
        detail: { 
          value: value,
          type: 'single-select'
        }
      }));
    }
  }

  updateToggleText() {
    const count = this.selectedItems.length;
    if (count === 0) {
      this.toggle.textContent = 'Select options';
    } else if (count === 1) {
      this.toggle.textContent = this.selectedItems[0];
    } else {
      this.toggle.textContent = `${count} items selected`;
    }
  }

  handleKeyboard(e) {
    const key = e.key;
    
    switch (key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (e.target === this.toggle) {
          this.toggleDropdown();
        } else if (e.target.classList.contains('dropdown-item')) {
          this.selectItem(e.target);
        }
        break;
      
      case 'Escape':
        e.preventDefault();
        this.closeDropdown();
        this.toggle.focus();
        break;
      
      case 'ArrowDown':
        e.preventDefault();
        this.focusNextItem(e.target);
        break;
      
      case 'ArrowUp':
        e.preventDefault();
        this.focusPreviousItem(e.target);
        break;
    }
  }

  focusNextItem(currentElement) {
    const itemsArray = Array.from(this.items);
    const currentIndex = itemsArray.indexOf(currentElement);
    
    if (currentElement === this.toggle || currentIndex === -1) {
      if (this.items.length > 0) {
        this.openDropdown();
        this.items[0].focus();
      }
    } else {
      const nextIndex = (currentIndex + 1) % this.items.length;
      this.items[nextIndex].focus();
    }
  }

  focusPreviousItem(currentElement) {
    const itemsArray = Array.from(this.items);
    const currentIndex = itemsArray.indexOf(currentElement);
    
    if (currentIndex > 0) {
      this.items[currentIndex - 1].focus();
    } else if (currentIndex === 0) {
      this.toggle.focus();
    }
  }

  getValue() {
    if (this.isMultiSelect) {
      return this.selectedItems;
    } else {
      const activeItem = this.dropdown.querySelector('.dropdown-item.active');
      return activeItem ? (activeItem.getAttribute('data-value') || activeItem.textContent.trim()) : null;
    }
  }

  setValue(value) {
    if (this.isMultiSelect) {
      // Set multiple values
      const values = Array.isArray(value) ? value : [value];
      this.selectedItems = [];
      
      this.items.forEach(item => {
        const itemValue = item.getAttribute('data-value') || item.textContent.trim();
        if (values.includes(itemValue)) {
          item.classList.add('selected');
          this.selectedItems.push(itemValue);
        } else {
          item.classList.remove('selected');
        }
      });
      
      this.updateToggleText();
    } else {
      // Set single value
      this.items.forEach(item => {
        const itemValue = item.getAttribute('data-value') || item.textContent.trim();
        if (itemValue === value) {
          item.classList.add('active');
          this.toggle.textContent = item.textContent.trim();
        } else {
          item.classList.remove('active');
        }
      });
    }
  }

  destroy() {
    // Clean up event listeners if needed
    this.dropdown.classList.remove('active');
  }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Dropdown;
}
/**
 * UI CSS Components - JavaScript Utilities
 * Main export file
 */

// Import Dropdown class (for build process, this will be concatenated)
// In production, dropdown.js content will be included before this file

/**
 * Initialize all dropdowns on the page
 * @param {string} selector - CSS selector for dropdown elements
 * @returns {Array} Array of Dropdown instances
 */
function initDropdowns(selector = '.dropdown') {
    const dropdownElements = document.querySelectorAll(selector);
    const instances = [];

    dropdownElements.forEach(element => {
        const instance = new Dropdown(element);
        instances.push(instance);
        // Store instance on element for later access
        element.dropdownInstance = instance;
    });

    return instances;
}

/**
 * Auto-initialize components when DOM is ready
 */
function autoInit() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initDropdowns();
        });
    } else {
        initDropdowns();
    }
}

// Export functions
const UIComponents = {
    Dropdown,
    initDropdowns,
    autoInit
};

// Auto-initialize if data-auto-init attribute is present
if (document.querySelector('[data-ui-auto-init]')) {
    autoInit();
}

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIComponents;
}

if (typeof window !== 'undefined') {
    window.UIComponents = UIComponents;
}
