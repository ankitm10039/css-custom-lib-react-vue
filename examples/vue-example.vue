<template>
  <div class="app-container">
    <div class="card">
      <div class="card-header">
        <h1 class="card-title">Vue Example - UI CSS Components</h1>
        <p class="card-subtitle">
          Framework-independent CSS library working seamlessly with Vue.js
        </p>
      </div>
      
      <div class="card-body">
        <!-- Button Examples -->
        <section class="section">
          <h2 class="section-title">Buttons</h2>
          <div class="button-group">
            <button class="btn btn-primary">Primary</button>
            <button class="btn btn-secondary">Secondary</button>
            <button class="btn btn-outline">Outline</button>
            <button class="btn btn-primary btn-sm">Small</button>
            <button class="btn btn-primary" disabled>Disabled</button>
          </div>
        </section>

        <!-- Form Example -->
        <section class="section">
          <h2 class="section-title">Form Inputs</h2>
          <form @submit.prevent="handleSubmit">
            <div class="input-group">
              <label class="input-label required">Email Address</label>
              <input 
                type="email" 
                class="input" 
                placeholder="Enter your email"
                v-model="formData.email"
                required
              />
              <span class="input-helper">We'll never share your email</span>
            </div>

            <div class="input-group">
              <label class="input-label required">Password</label>
              <input 
                type="password" 
                class="input input-password" 
                placeholder="Enter password"
                v-model="formData.password"
                required
              />
            </div>

            <!-- Dropdown - Single Select -->
            <div class="input-group">
              <label class="input-label">Country</label>
              <div class="dropdown" ref="countryDropdown">
                <button type="button" class="dropdown-toggle">
                  {{ formData.country || 'Select a Country' }}
                </button>
                <div class="dropdown-menu">
                  <button class="dropdown-item" data-value="United States">United States</button>
                  <button class="dropdown-item" data-value="United Kingdom">United Kingdom</button>
                  <button class="dropdown-item" data-value="Canada">Canada</button>
                  <button class="dropdown-item" data-value="Australia">Australia</button>
                  <button class="dropdown-item" data-value="India">India</button>
                </div>
              </div>
            </div>

            <!-- Dropdown - Multi Select -->
            <div class="input-group">
              <label class="input-label">Skills</label>
              <div class="dropdown dropdown-multiselect" ref="skillsDropdown">
                <button type="button" class="dropdown-toggle">Select Skills</button>
                <div class="dropdown-menu">
                  <button class="dropdown-item" data-value="JavaScript">JavaScript</button>
                  <button class="dropdown-item" data-value="React">React</button>
                  <button class="dropdown-item" data-value="Vue.js">Vue.js</button>
                  <button class="dropdown-item" data-value="CSS">CSS</button>
                  <button class="dropdown-item" data-value="HTML">HTML</button>
                </div>
              </div>
              <span v-if="formData.skills.length > 0" class="input-helper success">
                Selected: {{ formData.skills.join(', ') }}
              </span>
            </div>

            <button type="submit" class="btn btn-primary btn-block">
              Submit Form
            </button>
          </form>
        </section>

        <!-- Card Example -->
        <section class="section">
          <h2 class="section-title">Nested Card</h2>
          <div class="card card-bordered">
            <div class="card-body">
              <h3 class="card-title">Card Component</h3>
              <p class="card-text">
                Cards can be nested and styled independently. This is a bordered
                variant inside another card.
              </p>
              <button class="btn btn-outline btn-sm">Learn More</button>
            </div>
          </div>
        </section>

        <!-- Display Form Data -->
        <section class="section" v-if="submitted">
          <h2 class="section-title">Submitted Data</h2>
          <div class="card card-flat" style="background: var(--color-primary-50);">
            <div class="card-body">
              <pre style="margin: 0; font-size: 0.875rem;">{{ JSON.stringify(formData, null, 2) }}</pre>
            </div>
          </div>
        </section>
      </div>

      <div class="card-footer">
        <p style="font-size: 0.875rem; color: var(--color-secondary-600);">
          Built with Vue.js + UI CSS Components Library
        </p>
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
      formData: {
        email: '',
        password: '',
        country: '',
        skills: []
      },
      submitted: false
    };
  },
  mounted() {
    // Initialize country dropdown (single select)
    if (this.$refs.countryDropdown) {
      new Dropdown(this.$refs.countryDropdown);
      
      this.$refs.countryDropdown.addEventListener('dropdown-change', (e) => {
        this.formData.country = e.detail.value;
      });
    }

    // Initialize skills dropdown (multi-select)
    if (this.$refs.skillsDropdown) {
      new Dropdown(this.$refs.skillsDropdown);
      
      this.$refs.skillsDropdown.addEventListener('dropdown-change', (e) => {
        this.formData.skills = e.detail.values;
      });
    }
  },
  methods: {
    handleSubmit() {
      console.log('Form submitted:', this.formData);
      this.submitted = true;
      
      setTimeout(() => {
        this.submitted = false;
      }, 5000);
    }
  }
};
</script>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
}

.section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--color-secondary-900);
}

.button-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
