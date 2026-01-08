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
