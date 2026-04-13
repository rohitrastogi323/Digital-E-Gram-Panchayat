// script.js - Core application logic (main shared script)
// Import utils
import { storage, initData, showToast, formatDate } from './utils.js';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initData();
  initAuthCheck();
  initNavigation();
  initTheme();
});

const currentUser = storage.get('currentUser');

// Auth & Navigation
function initAuthCheck() {
  if (!currentUser && window.location.pathname.includes('dashboard')) {
    window.location.href = 'login.html';
  }
}

function initNavigation() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    // Toggle sidebar on mobile
    const toggleBtn = document.getElementById('sidebarToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
  }
}

function logout() {
  storage.remove('currentUser');
  showToast('Logged out successfully');
  window.location.href = 'index.html';
}

// Common UI functions
function renderRoleNav() {
  const navList = document.getElementById('roleNav');
  if (!navList || !currentUser) return;
  
  const links = {
    user: [
      { href: 'services.html', text: 'Services', icon: '📋' },
      { href: 'profile.html', text: 'Profile', icon: '👤' },
      { href: 'applications.html', text: 'My Applications', icon: '📊' }
    ],
    staff: [
      { href: 'services.html', text: 'Services', icon: '📋' },
      { href: 'applications.html', text: 'Applications', icon: '📋' }
    ],
    admin: [
      { href: 'admin-panel.html', text: 'Services', icon: '⚙️' },
      { href: 'applications.html', text: 'Applications', icon: '📋' }
    ]
  };
  
  navList.innerHTML = links[currentUser.role].map(link => 
    `<a href="${link.href}" class="nav-link">${link.icon} ${link.text}</a>`
  ).join('') + '<a href="#" onclick="logout()" class="nav-link" style="color: var(--danger);">🚪 Logout</a>';
}

function loadServices(containerId) {
  const services = storage.get('services') || [];
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = services.map(service => `
    <div class="card">
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <p><strong>Requirements:</strong> ${service.requirements}</p>
      <span class="btn btn-sm ${service.status === 'active' ? 'btn-secondary' : 'btn-outline'}">${service.status.toUpperCase()}</span>
    </div>
  `).join('');
}

function createApplication(serviceId) {
  const app = {
    id: Date.now(),
    userId: currentUser.id,
    serviceId,
    status: 'pending',
    submittedDate: new Date().toISOString()
  };
  const apps = storage.get('applications') || [];
  apps.push(app);
  storage.set('applications', apps);
  showToast('Application submitted successfully!');
}

function renderApplications(containerId, editable = false) {
  const apps = storage.get('applications') || [];
  const userApps = apps.filter(app => app.userId === currentUser.id || currentUser.role !== 'user');
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = userApps.map(app => {
    const service = (storage.get('services') || []).find(s => s.id === app.serviceId);
    return `
      <tr>
        <td>${service ? service.name : 'Unknown'}</td>
        <td>${formatDate(app.submittedDate)}</td>
        <td>
          <span class="badge badge-${app.status}">
            ${app.status.toUpperCase()}
          </span>
        </td>
        ${editable ? `<td><select onchange="updateStatus(${app.id}, this.value)">
          <option ${app.status === 'pending' ? 'selected' : ''}>pending</option>
          <option ${app.status === 'approved' ? 'selected' : ''}>approved</option>
          <option ${app.status === 'rejected' ? 'selected' : ''}>rejected</option>
        </select></td>` : ''}
      </tr>
    `;
  }).join('');
}

window.updateStatus = (appId, status) => {
  const apps = storage.get('applications') || [];
  const app = apps.find(a => a.id === appId);
  if (app) {
    app.status = status;
    storage.set('applications', apps);
    showToast('Status updated');
    renderApplications('appsTableBody');
  }
};

function initTheme() {
  const theme = localStorage.getItem('theme') || 'light';
  document.body.setAttribute('data-theme', theme);
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  document.body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Expose to global for onclick etc.
window.logout = logout;
window.renderRoleNav = renderRoleNav;
window.loadServices = loadServices;
window.createApplication = createApplication;
window.renderApplications = renderApplications;
window.toggleTheme = toggleTheme;
