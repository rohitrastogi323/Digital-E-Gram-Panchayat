// utils.js - Helper functions for validation, storage, UI

// LocalStorage helpers
export const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || null;
    } catch {
      return null;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
  clearAll() {
    localStorage.clear();
  }
};

// Form validation
export const validateEmail = (email) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
export const validatePassword = (pwd) => pwd.length >= 6;
export const validateForm = (formData, rules) => {
  for (let field in rules) {
    if (!rules[field](formData[field])) {
      return { valid: false, field, error: `Invalid ${field}` };
    }
  }
  return { valid: true };
};

// UI Helpers
export const showToast = (message, type = 'info') => {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

export const showModal = (modalId, show = true) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = show ? 'flex' : 'none';
  }
};

export const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

// Load seed data if empty
export const initData = () => {
  if (!storage.get('services')) {
    const seed = JSON.parse(document.querySelector('#data-seed').textContent || '{}');
    storage.set('services', seed.services || []);
    storage.set('users', seed.users || []);
    storage.set('applications', seed.applications || []);
  }
};

// Format date
export const formatDate = (date) => new Date(date).toLocaleDateString('en-IN');

