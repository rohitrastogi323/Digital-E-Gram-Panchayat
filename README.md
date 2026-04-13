# 🌟 Digital E Gram Panchayat

Advanced Frontend Web Application for Gram Panchayat Digital Services. Built with pure **HTML5, CSS3, Vanilla JavaScript** (no frameworks/backend).

[![Demo Screenshot](https://via.placeholder.com/1200x600/2563eb/ffffff?text=Digital+E+Gram+Panchayat)](index.html)

## 🚀 Features

### **User Module** (Citizen)
- ✅ Register/Login
- ✅ Search & Apply Services (modal forms)
- ✅ Track My Applications Status
- ✅ My Profile (edit details)
- ✅ Responsive dashboard

### **Staff Module**
- ✅ Login & View Services
- ✅ Update Application Status (pending/approved/rejected)

### **Officer/Admin Module**
- ✅ Login & Full CRUD Services (Create/Update/Delete)
- ✅ Update Application Status
- ✅ Admin dashboard

### **Advanced UI/UX**
- 📱 **Fully Responsive** (Mobile-first, works on all devices)
- 🌙 **Dark/Light Theme** Toggle
- 🔍 **Real-time Search/Filter**
- 💫 **Smooth Animations** & Transitions
- 📊 **Charts** (Canvas-based application stats)
- 🔔 **Toast Notifications**
- 🎨 Modern **Google Fonts (Poppins)**, CSS Grid/Flexbox

### **Technical Stack**
```
Frontend: HTML5 | CSS3 | Vanilla JS (ES6+ modules)
Storage: localStorage (persistent data)
No dependencies! Zero setup.
```

## 📋 Quick Start

1. **Open in Browser**:
   ```
   # From project root
   start index.html
   ```
   Or double-click `index.html`

2. **Demo Credentials**:
   ```
   User:    user@test.com / 123
   Staff:   staff@test.com / 123  
   Admin:   admin@test.com / 123
   ```

3. **Test Flow**:
   ```
   User → Login → Apply Service → Profile → Track Status
   Staff → Login → Applications → Update Status  
   Admin → Login → Admin Panel → CRUD Services
   ```

## 📁 Project Structure
```
Digital E Gram Panchayat/
├── index.html          # Landing page
├── login.html          # Auth (login/register)
├── dashboard.html      # Role-based dashboard
├── services.html       # Search/apply services
├── profile.html        # User profile + apps
├── applications.html   # Manage app status (staff/admin)
├── admin-panel.html    # Admin service CRUD
├── styles.css          # Modern responsive theme
├── script.js           # Core app logic
├── utils.js            # Helpers (storage/UI)
├── data.json           # Seed data
├── README.md           # 📖 You're here!
└── TODO.md             # Implementation tracker
```

## 🎯 Data Flow (localStorage)
```
services[]     ←→ Admin CRUD
users[]        ←→ Register/Login  
applications[] ←→ Apply/Update Status
currentUser    ←→ Auth session
```

## 📱 Responsive Breakpoints
- **Desktop**: >1024px - Full sidebar
- **Tablet**: 768px - Collapsible nav  
- **Mobile**: <480px - Hamburger menu

## 🔧 Customization
1. **Add Services**: Edit `data.json` or use Admin panel
2. **New Features**: Extend `script.js` functions
3. **Theme**: Modify CSS custom properties
4. **Backend**: Easy API integration (fetch/replace localStorage)

## 🧪 Testing Status
✅ **Auth** (all roles)  
✅ **CRUD** (services)  
✅ **Apply/Track** (applications)  
✅ **Search/Filter**  
✅ **Responsive** (all devices)  
✅ **Theme Toggle**  
✅ **Data Persistence**

## 📈 Future Enhancements
- [ ] PDF Export (applications)
- [ ] File Uploads (documents)
- [ ] Email Notifications (service worker)
- [ ] PWA (offline support)
- [ ] Charts Library (Chart.js)

## 🤝 Credits
Built by **BLACKBOXAI** - Advanced Frontend Developer  
**License**: MIT - Free to use/modify

---

**Start your Gram Panchayat Digital Transformation today! 🚀**

[🌐 Live Demo](index.html) | [📱 Mobile View](index.html)
