/* ============================================================
   TOURIST ROUTE PLANNER — Pure Vanilla JavaScript App
   All data persisted in localStorage / sessionStorage
   ============================================================ */

'use strict';

// ============================================================
// DESTINATIONS DATA
// ============================================================
const DESTINATIONS = [
  {id:1,name:"Santorini",country:"Greece",category:"Beaches",rating:4.9,avgCost:2500,description:"Iconic white-washed buildings perched on volcanic cliffs above the stunning Aegean Sea. Famous for breathtaking sunsets, blue-domed churches, and rich history.",bestTime:"May–September",emoji:"🏖️",gradient:"linear-gradient(135deg,#06b6d4,#0ea5e9)"},
  {id:2,name:"Machu Picchu",country:"Peru",category:"Historical",rating:4.8,avgCost:1800,description:"Ancient Incan citadel set high in the Andes Mountains above Urubamba River valley. One of the New Seven Wonders of the World.",bestTime:"April–October",emoji:"🏛️",gradient:"linear-gradient(135deg,#f59e0b,#d97706)"},
  {id:3,name:"Banff National Park",country:"Canada",category:"Mountains",rating:4.9,avgCost:1500,description:"Pristine alpine wilderness with turquoise glacial lakes, dramatic mountain peaks, and diverse wildlife in the heart of the Canadian Rockies.",bestTime:"June–August",emoji:"🏔️",gradient:"linear-gradient(135deg,#10b981,#059669)"},
  {id:4,name:"Angkor Wat",country:"Cambodia",category:"Temples",rating:4.7,avgCost:1200,description:"Magnificent 12th-century temple complex and the world's largest religious monument. A masterpiece of Khmer architecture.",bestTime:"November–March",emoji:"⛩️",gradient:"linear-gradient(135deg,#f97316,#ea580c)"},
  {id:5,name:"Queenstown",country:"New Zealand",category:"Adventure",rating:4.8,avgCost:2000,description:"The adventure capital of the world, nestled between the Remarkables mountain range and Lake Wakatipu. Home to bungee jumping, skydiving, and skiing.",bestTime:"Year-round",emoji:"🪂",gradient:"linear-gradient(135deg,#ef4444,#dc2626)"},
  {id:6,name:"Amalfi Coast",country:"Italy",category:"Beaches",rating:4.8,avgCost:2200,description:"A stunning stretch of southern Italian coastline featuring cliffside villages, crystal-clear waters, and picturesque fishing harbors.",bestTime:"May–September",emoji:"🌊",gradient:"linear-gradient(135deg,#06b6d4,#0891b2)"},
  {id:7,name:"Mount Fuji",country:"Japan",category:"Mountains",rating:4.9,avgCost:1600,description:"Japan's iconic and sacred volcano is the country's tallest peak at 3,776m. A UNESCO World Heritage Site and symbol of Japan.",bestTime:"July–August",emoji:"🗻",gradient:"linear-gradient(135deg,#10b981,#047857)"},
  {id:8,name:"Petra",country:"Jordan",category:"Historical",rating:4.8,avgCost:1400,description:"A rose-red city half as old as time — this ancient Nabataean kingdom is carved directly into the rock and dates back to the 4th century BC.",bestTime:"March–May",emoji:"🏺",gradient:"linear-gradient(135deg,#f59e0b,#b45309)"},
  {id:9,name:"Bagan",country:"Myanmar",category:"Temples",rating:4.7,avgCost:1000,description:"An ancient city with over 2,000 Buddhist temples and pagodas spanning 104 square km, offering magical sunrise and sunset views.",bestTime:"October–February",emoji:"🕌",gradient:"linear-gradient(135deg,#f97316,#c2410c)"},
  {id:10,name:"Patagonia",country:"Chile/Argentina",category:"Adventure",rating:4.9,avgCost:2800,description:"Wild frontier at the end of the world with dramatic landscapes including Torres del Paine, Perito Moreno glacier, and pristine wilderness.",bestTime:"November–March",emoji:"🧗",gradient:"linear-gradient(135deg,#ef4444,#b91c1c)"},
  {id:11,name:"Maldives",country:"Maldives",category:"Beaches",rating:5.0,avgCost:4000,description:"Paradise atolls with crystal-clear turquoise waters, pristine white-sand beaches, and spectacular overwater bungalows.",bestTime:"November–April",emoji:"🌴",gradient:"linear-gradient(135deg,#06b6d4,#0e7490)"},
  {id:12,name:"Dolomites",country:"Italy",category:"Mountains",rating:4.8,avgCost:1800,description:"A dramatic UNESCO-listed mountain range in northeastern Italy featuring jagged peaks, alpine meadows, and charming villages.",bestTime:"June–September",emoji:"⛰️",gradient:"linear-gradient(135deg,#10b981,#065f46)"},
  {id:13,name:"Colosseum",country:"Italy",category:"Historical",rating:4.7,avgCost:1500,description:"The iconic ancient amphitheater in the heart of Rome, built in 70–80 AD and once holding up to 80,000 spectators for gladiatorial games.",bestTime:"Year-round",emoji:"🏟️",gradient:"linear-gradient(135deg,#f59e0b,#92400e)"},
  {id:14,name:"Borobudur",country:"Indonesia",category:"Temples",rating:4.6,avgCost:900,description:"A 9th-century Mahayana Buddhist temple and the world's largest Buddhist temple, featuring 72 stupas and incredible sunrise views.",bestTime:"April–October",emoji:"🛕",gradient:"linear-gradient(135deg,#f97316,#9a3412)"},
  {id:15,name:"Interlaken",country:"Switzerland",category:"Adventure",rating:4.8,avgCost:3000,description:"Europe's extreme sports hub nestled between two glacial lakes in the Swiss Alps, offering paragliding, skydiving, and scenic train rides.",bestTime:"June–September",emoji:"🎿",gradient:"linear-gradient(135deg,#ef4444,#991b1b)"},
  {id:16,name:"Phi Phi Islands",country:"Thailand",category:"Beaches",rating:4.7,avgCost:1100,description:"Stunning limestone cliffs rising from emerald waters, with pristine beaches, vibrant coral reefs, and clear turquoise lagoons.",bestTime:"November–April",emoji:"🏝️",gradient:"linear-gradient(135deg,#06b6d4,#155e75)"},
  {id:17,name:"Pamukkale",country:"Turkey",category:"Historical",rating:4.6,avgCost:1000,description:"Natural travertine terraces of calcium-rich thermal waters create a surreal white landscape. Adjacent to the ancient city of Hierapolis.",bestTime:"April–October",emoji:"🌋",gradient:"linear-gradient(135deg,#f59e0b,#78350f)"},
  {id:18,name:"Kilimanjaro",country:"Tanzania",category:"Mountains",rating:4.9,avgCost:2500,description:"Africa's highest peak and the world's tallest free-standing mountain at 5,895m. A bucket-list trek through five distinct climate zones.",bestTime:"January–March",emoji:"🏔️",gradient:"linear-gradient(135deg,#10b981,#064e3b)"},
  {id:19,name:"Tikal",country:"Guatemala",category:"Temples",rating:4.7,avgCost:1300,description:"Ancient Maya city deep in the jungle of Guatemala, with towering pyramids emerging from the rainforest canopy. A UNESCO World Heritage Site.",bestTime:"March–May",emoji:"🔺",gradient:"linear-gradient(135deg,#f97316,#7c2d12)"},
  {id:20,name:"Cappadocia",country:"Turkey",category:"Adventure",rating:4.9,avgCost:1400,description:"Surreal landscape of fairy chimneys, underground cities, and ancient cave churches. Famous for magical hot air balloon rides at sunrise.",bestTime:"April–June",emoji:"🎈",gradient:"linear-gradient(135deg,#ef4444,#7f1d1d)"}
];

const TRAVEL_TIPS = [
  "Book flights 6-8 weeks in advance for the best prices on international routes.",
  "Always carry a digital and physical copy of important documents when traveling.",
  "Travel insurance is not optional — it's essential for every trip abroad.",
  "Learn 5-10 basic phrases in the local language — locals will appreciate the effort.",
  "Keep a local SIM card or activate international roaming before you land.",
  "Pack light: check-in bags add stress. A carry-on handles most trips.",
  "Explore like a local — eat where the locals eat for authentic and affordable meals.",
  "Offset your carbon footprint by choosing direct flights and eco-friendly stays.",
  "Download offline maps (Google Maps offline) before heading into remote areas.",
  "Set spending alerts on your bank cards before traveling internationally."
];

const TESTIMONIALS = [
  {name:"Sarah Mitchell",role:"Frequent Traveler, 32 countries",text:"Tourist Route Planner completely transformed how I plan my trips. The route optimization alone saved me hours of research. Absolutely essential tool!",initials:"SM",color:"linear-gradient(135deg,#6366f1,#8b5cf6)"},
  {name:"James Okafor",role:"Travel Blogger",text:"I've tried dozens of travel apps and nothing comes close. The budget planner and journal features help me document every journey beautifully.",initials:"JO",color:"linear-gradient(135deg,#06b6d4,#0284c7)"},
  {name:"Priya Sharma",role:"Solo Traveler",text:"As a solo female traveler, being organized is everything. The checklist and calendar features give me confidence and peace of mind every trip.",initials:"PS",color:"linear-gradient(135deg,#f59e0b,#d97706)"},
  {name:"Marco Rossetti",role:"Adventure Photographer",text:"The destination explorer is phenomenal. I discovered hidden gems I never would have found otherwise. My photography portfolio has never looked better.",initials:"MR",color:"linear-gradient(135deg,#10b981,#059669)"}
];

// ============================================================
// STORAGE HELPERS
// ============================================================
const S = {
  get(key, session = false) {
    try { return JSON.parse((session ? sessionStorage : localStorage).getItem(key)); }
    catch { return null; }
  },
  set(key, val, session = false) {
    (session ? sessionStorage : localStorage).setItem(key, JSON.stringify(val));
  },
  del(key, session = false) {
    (session ? sessionStorage : localStorage).removeItem(key);
  }
};

// ============================================================
// AUTH
// ============================================================
function getUser() { return S.get('trp_user', true) || S.get('trp_remember'); }

function register(name, email, phone, password) {
  const users = S.get('trp_users') || [];
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { error: 'An account with this email already exists.' };
  }
  const user = { id: Date.now(), name, email, phone, password, joined: new Date().toISOString(), avatar: null };
  users.push(user);
  S.set('trp_users', users);
  return { success: true };
}

function login(email, password, remember) {
  const users = S.get('trp_users') || [];
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return { error: 'Invalid email or password. Please try again.' };
  S.set('trp_user', user, true);
  if (remember) S.set('trp_remember', user);
  logActivity('Logged in to your account');
  return { success: true };
}

function logout() {
  S.del('trp_user', true);
  navigate('#home');
  toast('You have been logged out successfully.', 'info');
}

function updateStoredUser(updates) {
  const user = getUser();
  if (!user) return;
  const updated = { ...user, ...updates };
  S.set('trp_user', updated, true);
  if (S.get('trp_remember')) S.set('trp_remember', updated);
  const users = S.get('trp_users') || [];
  const idx = users.findIndex(u => u.id === user.id);
  if (idx > -1) { users[idx] = updated; S.set('trp_users', users); }
  return updated;
}

function logActivity(text) {
  const user = getUser();
  if (!user) return;
  const key = 'trp_activity_' + user.id;
  const acts = S.get(key) || [];
  acts.unshift({ text, time: new Date().toISOString() });
  S.set(key, acts.slice(0, 20));
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function toast(msg, type = 'success') {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.success}</span>
    <span class="toast-msg">${msg}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">×</button>
  `;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 350);
  }, 3500);
}

// ============================================================
// MODAL
// ============================================================
function openModal(html, wide = false) {
  const box = document.getElementById('modal-box');
  document.getElementById('modal-content').innerHTML = html;
  box.classList.toggle('wide', wide);
  document.getElementById('modal-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
});

// ============================================================
// DARK MODE
// ============================================================
function initTheme() {
  const saved = S.get('trp_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  S.set('trp_theme', next);
  renderNavbar();
}

// ============================================================
// NAVBAR
// ============================================================
function renderNavbar() {
  const user = getUser();
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const actionsEl = document.getElementById('nav-actions');
  const centerEl = document.getElementById('nav-center');

  if (centerEl) {
    centerEl.innerHTML = user ? `
      <button class="search-btn" id="search-open-btn">
        <span>🔍</span> <span>Search anything...</span>
      </button>
    ` : '';
  }

  if (actionsEl) {
    actionsEl.innerHTML = `
      <button class="theme-btn" id="theme-toggle-btn" title="Toggle dark mode">
        ${isDark ? '☀️' : '🌙'}
      </button>
      ${user ? `
        <div class="nav-avatar" id="nav-avatar-btn" title="${user.name}">
          ${user.avatar ? `<img src="${user.avatar}" alt="${user.name}">` : initials(user.name)}
        </div>
        <button class="nav-btn nav-btn-ghost" id="nav-logout-btn">Logout</button>
      ` : `
        <a href="#login" class="nav-btn nav-btn-ghost">Login</a>
        <a href="#register" class="nav-btn nav-btn-primary">Register</a>
      `}
    `;
  }

  // Bind actions
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const logoutBtn = document.getElementById('nav-logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  const searchBtn = document.getElementById('search-open-btn');
  if (searchBtn) searchBtn.addEventListener('click', openSearch);

  const avatarBtn = document.getElementById('nav-avatar-btn');
  if (avatarBtn) avatarBtn.addEventListener('click', () => navigate('#profile'));

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.onclick = openMobileDrawer;
  }
}

// ============================================================
// SIDEBAR
// ============================================================
const NAV_LINKS = [
  { hash: '#dashboard', label: 'Dashboard', icon: '📊' },
  { hash: '#planner', label: 'Route Planner', icon: '🗺️' },
  { hash: '#destinations', label: 'Destinations', icon: '📍' },
  { hash: '#budget', label: 'Budget Planner', icon: '💰' },
  { hash: '#checklist', label: 'Travel Checklist', icon: '✅' },
  { hash: '#favorites', label: 'Favorites', icon: '❤️' },
  { hash: '#journal', label: 'Travel Journal', icon: '📓' },
  { hash: '#calendar', label: 'Calendar', icon: '📅' },
  { hash: '#analytics', label: 'Analytics', icon: '📈' },
  { hash: '#profile', label: 'My Profile', icon: '👤' }
];

function renderSidebar() {
  const user = getUser();
  const sidebar = document.getElementById('sidebar');
  const page = document.getElementById('page');
  if (!user) {
    sidebar.classList.add('hidden');
    page.classList.remove('with-sidebar');
    sidebar.innerHTML = '';
    return;
  }
  sidebar.classList.remove('hidden');
  page.classList.add('with-sidebar');
  const cur = window.location.hash || '#home';
  sidebar.innerHTML = `
    <div class="sidebar-user">
      <div class="sidebar-avatar">
        ${user.avatar ? `<img src="${user.avatar}" alt="${user.name}">` : initials(user.name)}
      </div>
      <div class="sidebar-user-info">
        <div class="sidebar-user-name">${user.name}</div>
        <div class="sidebar-user-email">${user.email}</div>
      </div>
    </div>
    <div class="sidebar-section">
      <div class="sidebar-label">Navigation</div>
      ${NAV_LINKS.map(l => `
        <a href="${l.hash}" class="sidebar-link ${cur === l.hash ? 'active' : ''}">
          <span class="icon">${l.icon}</span> ${l.label}
        </a>
      `).join('')}
    </div>
    <div class="divider"></div>
    <button class="sidebar-logout" id="sidebar-logout">🚪 Logout</button>
  `;
  document.getElementById('sidebar-logout').addEventListener('click', logout);
}

function openMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const content = document.getElementById('drawer-content');
  const user = getUser();
  const cur = window.location.hash || '#home';
  content.innerHTML = `
    <div style="margin-bottom:20px">
      <div class="nav-brand" style="margin-bottom:16px">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
        <span>TRP</span>
      </div>
      ${user ? `
        <div class="sidebar-user" style="margin-bottom:16px">
          <div class="sidebar-avatar">${user.avatar ? `<img src="${user.avatar}" alt="${user.name}">` : initials(user.name)}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${user.name}</div>
            <div class="sidebar-user-email">${user.email}</div>
          </div>
        </div>
        ${NAV_LINKS.map(l => `<a href="${l.hash}" class="sidebar-link ${cur===l.hash?'active':''}" onclick="closeMobileDrawer()">${l.icon} ${l.label}</a>`).join('')}
        <div class="divider"></div>
        <button class="sidebar-logout" onclick="logout()">🚪 Logout</button>
      ` : `
        <a href="#login" class="btn btn-ghost w-full" style="margin-bottom:8px;justify-content:center" onclick="closeMobileDrawer()">Login</a>
        <a href="#register" class="btn btn-primary w-full" style="justify-content:center" onclick="closeMobileDrawer()">Register</a>
      `}
    </div>
  `;
  drawer.classList.remove('hidden');
  document.getElementById('drawer-close').addEventListener('click', closeMobileDrawer);
  drawer.addEventListener('click', e => { if (e.target === drawer) closeMobileDrawer(); });
}

function closeMobileDrawer() {
  document.getElementById('mobile-drawer').classList.add('hidden');
}

// ============================================================
// SEARCH
// ============================================================
function openSearch() {
  document.getElementById('search-overlay').classList.remove('hidden');
  setTimeout(() => document.getElementById('global-search').focus(), 50);
}
function closeSearch() {
  document.getElementById('search-overlay').classList.add('hidden');
  document.getElementById('global-search').value = '';
  document.getElementById('search-results').innerHTML = '';
}

function initSearch() {
  document.getElementById('search-close').addEventListener('click', closeSearch);
  document.getElementById('search-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('search-overlay')) closeSearch();
  });
  document.getElementById('global-search').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) { document.getElementById('search-results').innerHTML = ''; return; }
    const user = getUser();
    const results = [];
    // Destinations
    DESTINATIONS.filter(d => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)).forEach(d => {
      results.push({ icon: d.emoji, title: d.name, sub: d.country + ' · ' + d.category, type: 'Destination', action: () => { closeSearch(); navigate('#destinations'); } });
    });
    // Routes
    if (user) {
      const routes = S.get('trp_routes_' + user.id) || [];
      routes.filter(r => r.name.toLowerCase().includes(q) || r.origin.toLowerCase().includes(q) || r.destination.toLowerCase().includes(q)).forEach(r => {
        results.push({ icon: '🗺️', title: r.name, sub: r.origin + ' → ' + r.destination, type: 'Route', action: () => { closeSearch(); navigate('#planner'); } });
      });
      // Journal
      const journals = S.get('trp_journal_' + user.id) || [];
      journals.filter(j => j.title.toLowerCase().includes(q) || (j.notes||'').toLowerCase().includes(q)).forEach(j => {
        results.push({ icon: '📓', title: j.title, sub: j.destination + ' · ' + formatDate(j.date), type: 'Journal', action: () => { closeSearch(); navigate('#journal'); } });
      });
    }
    const el = document.getElementById('search-results');
    if (!results.length) { el.innerHTML = '<div class="search-empty">No results found for "' + q + '"</div>'; return; }
    el.innerHTML = results.slice(0, 10).map((r, i) => `
      <div class="search-result-item" data-idx="${i}">
        <span class="search-result-icon">${r.icon}</span>
        <div class="search-result-text">
          <div class="search-result-title">${r.title}</div>
          <div class="search-result-sub">${r.sub}</div>
        </div>
        <span class="search-result-type">${r.type}</span>
      </div>
    `).join('');
    el.querySelectorAll('.search-result-item').forEach((el, i) => {
      el.addEventListener('click', () => results[i].action());
    });
  });
}

// ============================================================
// ROUTER
// ============================================================
const PROTECTED = ['#dashboard','#planner','#destinations','#budget','#checklist','#favorites','#journal','#calendar','#profile','#analytics'];

function navigate(hash) {
  window.location.hash = hash;
}

function initRouter() {
  const go = () => {
    const hash = window.location.hash || '#home';
    const user = getUser();
    if (PROTECTED.includes(hash) && !user) { navigate('#login'); return; }
    if ((hash === '#login' || hash === '#register') && user) { navigate('#dashboard'); return; }
    renderNavbar();
    renderSidebar();
    renderPage(hash);
    window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', go);
  go();
}

function renderPage(hash) {
  const page = document.getElementById('page');
  page.innerHTML = `<div class="empty-state"><div class="skeleton" style="width:200px;height:28px;margin:0 auto 12px"></div><div class="skeleton" style="width:300px;height:16px;margin:0 auto"></div></div>`;
  setTimeout(() => {
    const renders = {
      '#home': pageLanding,
      '#login': pageLogin,
      '#register': pageRegister,
      '#dashboard': pageDashboard,
      '#planner': pagePlanner,
      '#destinations': pageDestinations,
      '#budget': pageBudget,
      '#checklist': pageChecklist,
      '#favorites': pageFavorites,
      '#journal': pageJournal,
      '#calendar': pageCalendar,
      '#profile': pageProfile,
      '#analytics': pageAnalytics
    };
    const fn = renders[hash] || page404;
    page.innerHTML = fn();
    const setups = {
      '#home': setupLanding,
      '#login': setupLogin,
      '#register': setupRegister,
      '#dashboard': setupDashboard,
      '#planner': setupPlanner,
      '#destinations': setupDestinations,
      '#budget': setupBudget,
      '#checklist': setupChecklist,
      '#favorites': setupFavorites,
      '#journal': setupJournal,
      '#calendar': setupCalendar,
      '#profile': setupProfile,
      '#analytics': setupAnalytics
    };
    if (setups[hash]) setups[hash]();
  }, 100);
}

function page404() {
  return `<div class="empty-state" style="height:60vh">
    <div class="empty-icon">🗺️</div>
    <h3>Page Not Found</h3>
    <p>This destination doesn't exist on our map.</p>
    <a href="#home" class="btn btn-primary mt-20">Go Home</a>
  </div>`;
}

// ============================================================
// UTILITIES
// ============================================================
function initials(name = '') {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function formatDate(str) {
  if (!str) return '—';
  return new Date(str).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function timeAgo(str) {
  const diff = Date.now() - new Date(str).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return mins + 'm ago';
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours + 'h ago';
  return Math.floor(hours / 24) + 'd ago';
}

function catColor(cat) {
  const map = { Beaches: '#06b6d4', Mountains: '#10b981', Historical: '#f59e0b', Temples: '#f97316', Adventure: '#ef4444' };
  return map[cat] || '#6366f1';
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + ' ' + rating;
}

// ============================================================
// LANDING PAGE
// ============================================================
function pageLanding() {
  return `
  <div id="landing">
    <!-- HERO -->
    <section class="hero">
      <div class="hero-badge"><span class="dot"></span> The #1 Travel Planning Platform</div>
      <h1>Discover Your<br>Perfect Journey</h1>
      <p>Plan, track, and organize every adventure with powerful tools designed for travelers who demand perfection.</p>
      <div class="hero-cta">
        <a href="#register" class="btn btn-primary btn-lg">Start Planning Free</a>
        <a href="#destinations" class="btn btn-ghost btn-lg" style="border:1px solid var(--border)">Explore Destinations</a>
      </div>
      <div class="hero-stats" style="margin-top:60px">
        <div class="hero-stat"><div class="hero-stat-value" data-count="10000">0</div><div class="hero-stat-label">Routes Planned</div></div>
        <div class="hero-stat"><div class="hero-stat-value" data-count="500">0</div><div class="hero-stat-label">Destinations</div></div>
        <div class="hero-stat"><div class="hero-stat-value" data-count="50000">0</div><div class="hero-stat-label">Happy Travelers</div></div>
        <div class="hero-stat" style="border-right:none"><div class="hero-stat-value">4.9★</div><div class="hero-stat-label">User Rating</div></div>
      </div>
    </section>

    <!-- DESTINATIONS -->
    <section style="padding:80px 40px;max-width:1100px;margin:0 auto">
      <div class="section-header">
        <h2>Popular Destinations</h2>
        <p>Explore our most-loved destinations around the world</p>
      </div>
      <div class="dest-grid">
        ${DESTINATIONS.slice(0, 6).map(d => `
          <div class="dest-card" data-id="${d.id}">
            <div class="dest-card-img" style="background:${d.gradient}">
              <span style="font-size:3rem">${d.emoji}</span>
            </div>
            <div class="dest-card-body">
              <div class="dest-card-meta">
                <span class="dest-card-name">${d.name}</span>
                <span class="badge badge-primary">${d.category}</span>
              </div>
              <div class="dest-card-meta">
                <span class="dest-card-country">📍 ${d.country}</span>
                <span class="dest-card-rating stars">${stars(d.rating)}</span>
              </div>
              <p style="font-size:0.8rem;color:var(--text-2);margin-top:8px;line-height:1.5">${d.description.substring(0, 80)}...</p>
            </div>
          </div>
        `).join('')}
      </div>
      <div style="text-align:center;margin-top:32px">
        <a href="${getUser() ? '#destinations' : '#register'}" class="btn btn-outline-primary btn-lg">View All 20 Destinations</a>
      </div>
    </section>

    <!-- FEATURED ROUTES -->
    <section style="padding:80px 40px;background:var(--bg-alt)">
      <div style="max-width:1100px;margin:0 auto">
        <div class="section-header">
          <h2>Featured Travel Routes</h2>
          <p>Inspiring itineraries crafted by experienced travelers</p>
        </div>
        <div class="routes-grid">
          ${[
            {name:"European Grand Tour",stops:["London","Paris","Amsterdam","Berlin","Vienna","Rome"],days:21,cost:"$3,200"},
            {name:"Southeast Asia Explorer",stops:["Bangkok","Chiang Mai","Hanoi","Ho Chi Minh City","Siem Reap"],days:18,cost:"$1,800"},
            {name:"South American Adventure",stops:["Buenos Aires","Santiago","Lima","Cusco","Machu Picchu"],days:24,cost:"$2,600"}
          ].map(r => `
            <div class="route-card">
              <div class="flex items-center justify-between mb-8">
                <h3 style="font-weight:700">${r.name}</h3>
                <span class="badge badge-success">${r.cost}</span>
              </div>
              <div class="route-stops">
                ${r.stops.map((s, i) => `<span class="route-stop-badge">${s}</span>${i < r.stops.length-1 ? '<span class="route-arrow">→</span>' : ''}`).join('')}
              </div>
              <div style="font-size:0.8rem;color:var(--text-2);margin-top:12px">
                📅 ${r.days} days &nbsp;|&nbsp; ${r.stops.length} stops
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section style="padding:80px 40px;max-width:1100px;margin:0 auto">
      <div class="section-header">
        <h2>Loved by Travelers Worldwide</h2>
        <p>Real stories from real adventurers</p>
      </div>
      <div class="testimonials-grid">
        ${TESTIMONIALS.map(t => `
          <div class="testimonial-card">
            <div class="stars" style="margin-bottom:12px">★★★★★</div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" style="background:${t.color}">${t.initials}</div>
              <div>
                <div class="testimonial-name">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- CTA SECTION -->
    <section style="padding:80px 40px;text-align:center;background:linear-gradient(135deg,var(--primary),var(--secondary))">
      <h2 style="color:white;font-size:2rem;font-weight:800;margin-bottom:16px">Ready to Plan Your Next Adventure?</h2>
      <p style="color:rgba(255,255,255,0.85);max-width:500px;margin:0 auto 32px;line-height:1.7">Join over 50,000 travelers who use Tourist Route Planner to make every journey unforgettable.</p>
      <a href="#register" class="btn btn-lg" style="background:white;color:var(--primary);font-weight:700">Get Started — It's Free</a>
    </section>

    <!-- FOOTER -->
    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
            Tourist Route Planner
          </div>
          <p class="footer-desc">The premium travel planning platform that helps you discover, plan, and experience the world's most incredible destinations.</p>
        </div>
        <div>
          <div class="footer-title">Features</div>
          <div class="footer-links">
            <a href="#planner">Route Planner</a>
            <a href="#destinations">Destinations</a>
            <a href="#budget">Budget Planner</a>
            <a href="#journal">Travel Journal</a>
          </div>
        </div>
        <div>
          <div class="footer-title">Tools</div>
          <div class="footer-links">
            <a href="#checklist">Travel Checklist</a>
            <a href="#calendar">Trip Calendar</a>
            <a href="#analytics">Analytics</a>
            <a href="#favorites">Favorites</a>
          </div>
        </div>
        <div>
          <div class="footer-title">Account</div>
          <div class="footer-links">
            <a href="#register">Create Account</a>
            <a href="#login">Sign In</a>
            <a href="#profile">My Profile</a>
            <a href="#dashboard">Dashboard</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">© ${new Date().getFullYear()} Tourist Route Planner. All rights reserved. Built with ❤️ for travelers everywhere.</div>
    </footer>
  </div>`;
}

function setupLanding() {
  // Animate counters
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + '+';
      if (current >= target) clearInterval(timer);
    }, 25);
  });
  // Destination cards open modal
  document.querySelectorAll('.dest-card[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      const dest = DESTINATIONS.find(d => d.id == card.dataset.id);
      if (dest) openDestModal(dest);
    });
  });
}

// ============================================================
// REGISTER PAGE
// ============================================================
function pageRegister() {
  return `
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
        <span>Tourist Route Planner</span>
      </div>
      <h1 class="auth-title">Create your account</h1>
      <p class="auth-sub">Join thousands of travelers planning their perfect journeys.</p>
      <form id="register-form">
        <div class="form-group">
          <label class="label">Full Name</label>
          <input type="text" class="input" id="reg-name" placeholder="Jane Doe" required>
        </div>
        <div class="form-group">
          <label class="label">Email Address</label>
          <input type="email" class="input" id="reg-email" placeholder="you@example.com" required>
        </div>
        <div class="form-group">
          <label class="label">Phone Number</label>
          <input type="tel" class="input" id="reg-phone" placeholder="+1 (555) 000-0000" required>
        </div>
        <div class="form-group">
          <label class="label">Password</label>
          <div class="password-wrap">
            <input type="password" class="input" id="reg-pwd" placeholder="Create a strong password" required>
            <button type="button" class="pwd-toggle" id="toggle-pwd">👁️</button>
          </div>
          <div class="strength-bar-wrap mt-8">
            <div class="strength-bar" id="strength-bar"></div>
          </div>
          <div id="strength-text" style="font-size:0.75rem;color:var(--text-2);margin-top:4px"></div>
        </div>
        <div class="form-group">
          <label class="label">Confirm Password</label>
          <div class="password-wrap">
            <input type="password" class="input" id="reg-confirm" placeholder="Repeat your password" required>
            <button type="button" class="pwd-toggle" id="toggle-confirm">👁️</button>
          </div>
        </div>
        <div id="reg-error" style="color:var(--danger);font-size:0.8rem;margin-bottom:12px;display:none"></div>
        <button type="submit" class="btn btn-primary w-full btn-lg">Create Account</button>
      </form>
      <div class="auth-footer">Already have an account? <a href="#login">Sign in</a></div>
    </div>
  </div>`;
}

function setupRegister() {
  const pwd = document.getElementById('reg-pwd');
  const bar = document.getElementById('strength-bar');
  const text = document.getElementById('strength-text');

  document.getElementById('toggle-pwd').addEventListener('click', () => {
    pwd.type = pwd.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('toggle-confirm').addEventListener('click', () => {
    const c = document.getElementById('reg-confirm');
    c.type = c.type === 'password' ? 'text' : 'password';
  });

  pwd.addEventListener('input', () => {
    const v = pwd.value;
    let s = 0;
    if (v.length >= 6) s += 25;
    if (v.length >= 10) s += 25;
    if (/[A-Z]/.test(v)) s += 25;
    if (/[0-9!@#$%^&*]/.test(v)) s += 25;
    const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    const idx = Math.floor(s / 26);
    bar.style.width = s + '%';
    bar.style.background = colors[Math.min(idx, 3)];
    text.textContent = s > 0 ? labels[Math.min(idx, 3)] : '';
    text.style.color = colors[Math.min(idx, 3)];
  });

  document.getElementById('register-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = pwd.value;
    const confirm = document.getElementById('reg-confirm').value;
    const errEl = document.getElementById('reg-error');

    if (password !== confirm) { errEl.textContent = 'Passwords do not match.'; errEl.style.display = 'block'; return; }
    if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; errEl.style.display = 'block'; return; }

    const res = register(name, email, phone, password);
    if (res.error) { errEl.textContent = res.error; errEl.style.display = 'block'; return; }

    document.querySelector('.auth-card').innerHTML = `
      <div class="success-animation">
        <div class="success-check">✅</div>
        <h2 style="font-weight:700;margin-bottom:8px">Account Created!</h2>
        <p style="color:var(--text-2)">Welcome to Tourist Route Planner, ${name}!</p>
        <p style="font-size:0.8rem;color:var(--text-3);margin-top:8px">Redirecting to login...</p>
      </div>`;
    toast('Account created successfully! Welcome aboard.', 'success');
    setTimeout(() => navigate('#login'), 1800);
  });
}

// ============================================================
// LOGIN PAGE
// ============================================================
function pageLogin() {
  const rem = S.get('trp_remember');
  return `
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
        <span>Tourist Route Planner</span>
      </div>
      <h1 class="auth-title">Welcome back</h1>
      <p class="auth-sub">Sign in to continue planning your journey.</p>
      <form id="login-form">
        <div class="form-group">
          <label class="label">Email Address</label>
          <input type="email" class="input" id="login-email" value="${rem ? rem.email : ''}" placeholder="you@example.com" required>
        </div>
        <div class="form-group">
          <label class="label">Password</label>
          <div class="password-wrap">
            <input type="password" class="input" id="login-pwd" value="${rem ? rem.password : ''}" placeholder="Your password" required>
            <button type="button" class="pwd-toggle" id="toggle-login-pwd">👁️</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
          <label style="display:flex;align-items:center;gap:8px;font-size:0.875rem;cursor:pointer">
            <input type="checkbox" id="remember-me" ${rem ? 'checked' : ''} style="accent-color:var(--primary)">
            Remember me
          </label>
        </div>
        <div id="login-error" style="color:var(--danger);font-size:0.8rem;margin-bottom:12px;display:none"></div>
        <button type="submit" class="btn btn-primary w-full btn-lg">Sign In</button>
      </form>
      <div class="auth-footer">New here? <a href="#register">Create an account</a></div>
    </div>
  </div>`;
}

function setupLogin() {
  document.getElementById('toggle-login-pwd').addEventListener('click', () => {
    const p = document.getElementById('login-pwd');
    p.type = p.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pwd = document.getElementById('login-pwd').value;
    const remember = document.getElementById('remember-me').checked;
    const errEl = document.getElementById('login-error');
    const res = login(email, pwd, remember);
    if (res.error) { errEl.textContent = res.error; errEl.style.display = 'block'; return; }
    toast('Welcome back, ' + getUser().name + '!', 'success');
    navigate('#dashboard');
  });
}

// ============================================================
// DASHBOARD
// ============================================================
function pageDashboard() {
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  const favDest = S.get('trp_fav_dest_' + user.id) || [];
  const journals = S.get('trp_journal_' + user.id) || [];
  const trips = S.get('trp_calendar_' + user.id) || [];
  const acts = S.get('trp_activity_' + user.id) || [];

  const nextTrip = trips.filter(t => new Date(t.start) > new Date()).sort((a,b) => new Date(a.start) - new Date(b.start))[0];
  const daysUntil = nextTrip ? Math.ceil((new Date(nextTrip.start) - Date.now()) / 86400000) : null;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const tip = TRAVEL_TIPS[Math.floor(Math.random() * TRAVEL_TIPS.length)];

  return `
  <div class="animate-in">
    <div class="welcome-card">
      <h2>${greeting}, ${user.name.split(' ')[0]}! ✈️</h2>
      <p>Ready to plan your next adventure? Let's go.</p>
    </div>

    <div class="stats-row">
      <div class="mini-stat">
        <span class="mini-stat-icon">🗺️</span>
        <div><div class="mini-stat-value">${routes.length}</div><div class="mini-stat-label">Routes Planned</div></div>
      </div>
      <div class="mini-stat">
        <span class="mini-stat-icon">📍</span>
        <div><div class="mini-stat-value">${favDest.length}</div><div class="mini-stat-label">Destinations Saved</div></div>
      </div>
      <div class="mini-stat">
        <span class="mini-stat-icon">📓</span>
        <div><div class="mini-stat-value">${journals.length}</div><div class="mini-stat-label">Journal Entries</div></div>
      </div>
      <div class="mini-stat">
        <span class="mini-stat-icon">📅</span>
        <div><div class="mini-stat-value">${daysUntil !== null ? daysUntil + 'd' : '—'}</div><div class="mini-stat-label">Until Next Trip</div></div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div>
        <!-- Recent Routes -->
        <div class="card mb-20">
          <div class="flex items-center justify-between mb-16">
            <h3 class="fw-700">Recent Routes</h3>
            <a href="#planner" class="btn btn-primary btn-sm">+ Plan New</a>
          </div>
          ${routes.length ? routes.slice(-5).reverse().map(r => `
            <div class="saved-route-item">
              <div class="saved-route-info">
                <div class="saved-route-name">${r.name}</div>
                <div class="saved-route-meta">📍 ${r.origin} → ${r.destination} &nbsp;|&nbsp; ${r.transport} &nbsp;|&nbsp; ${formatDate(r.saved)}</div>
              </div>
              <div class="flex items-center gap-8">
                ${r.favorite ? '<span style="color:var(--danger)">❤️</span>' : ''}
                <span class="badge badge-primary">${r.distance} km</span>
              </div>
            </div>
          `).join('') : `<div class="empty-state" style="padding:32px"><div class="empty-icon">🗺️</div><p>No routes yet. <a href="#planner" style="color:var(--primary)">Plan your first one!</a></p></div>`}
        </div>

        <!-- Quick Actions -->
        <div class="card mb-20">
          <h3 class="fw-700 mb-16">Quick Actions</h3>
          <div class="quick-actions">
            <button class="quick-action-btn" onclick="navigate('#planner')"><span class="icon">🗺️</span> Plan Route</button>
            <button class="quick-action-btn" onclick="navigate('#journal')"><span class="icon">📓</span> New Journal</button>
            <button class="quick-action-btn" onclick="navigate('#budget')"><span class="icon">💰</span> Set Budget</button>
            <button class="quick-action-btn" onclick="navigate('#checklist')"><span class="icon">✅</span> Checklist</button>
            <button class="quick-action-btn" onclick="navigate('#calendar')"><span class="icon">📅</span> Schedule Trip</button>
            <button class="quick-action-btn" onclick="navigate('#destinations')"><span class="icon">🌍</span> Explore</button>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="card">
          <h3 class="fw-700 mb-16">Recent Activity</h3>
          ${acts.length ? acts.slice(0, 8).map(a => `
            <div class="activity-item">
              <div class="activity-dot" style="background:var(--primary)"></div>
              <span class="activity-text">${a.text}</span>
              <span class="activity-time">${timeAgo(a.time)}</span>
            </div>
          `).join('') : `<p style="color:var(--text-2);font-size:0.875rem">No recent activity yet.</p>`}
        </div>
      </div>

      <div>
        <!-- Weather -->
        <div id="weather-widget-dash" class="mb-20">
          <div class="weather-widget">
            <div id="weather-content">
              <div class="weather-icon">🌤️</div>
              <div class="weather-temp">--°C</div>
              <div class="weather-city">Loading weather...</div>
            </div>
            <div class="weather-meta">
              <div class="weather-meta-item">💧 --%<br><small>Humidity</small></div>
              <div class="weather-meta-item">💨 -- km/h<br><small>Wind</small></div>
            </div>
            <div class="weather-search">
              <input type="text" id="weather-city-input" placeholder="Enter city..." />
              <button id="weather-search-btn">Go</button>
            </div>
          </div>
        </div>

        <!-- Travel Tip -->
        <div class="card tips-widget mb-20">
          <h3 class="fw-700 mb-12">💡 Travel Tip</h3>
          <p class="tip-text">${tip}</p>
        </div>

        <!-- Profile Summary -->
        <div class="card">
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">
            <div class="profile-avatar" style="width:52px;height:52px;font-size:1.2rem;margin:0;cursor:default">
              ${user.avatar ? `<img src="${user.avatar}" alt="${user.name}">` : initials(user.name)}
            </div>
            <div>
              <div class="fw-700">${user.name}</div>
              <div class="text-sm text-muted">${user.email}</div>
            </div>
          </div>
          <div style="font-size:0.8rem;color:var(--text-2);margin-bottom:12px">Member since ${formatDate(user.joined)}</div>
          <a href="#profile" class="btn btn-ghost btn-sm w-full" style="justify-content:center">Edit Profile</a>
        </div>

        ${nextTrip ? `
        <div class="card mt-20" style="border-left:3px solid var(--primary)">
          <h3 class="fw-700 mb-8">📅 Next Trip</h3>
          <div class="fw-600">${nextTrip.name}</div>
          <div class="text-sm text-muted mt-8">📍 ${nextTrip.destination}</div>
          <div class="text-sm text-muted">🗓️ ${formatDate(nextTrip.start)} → ${formatDate(nextTrip.end)}</div>
          <div class="badge badge-primary mt-12">${daysUntil} days to go</div>
        </div>` : ''}
      </div>
    </div>
  </div>`;
}

function setupDashboard() {
  fetchWeather('London');
  document.getElementById('weather-search-btn').addEventListener('click', () => {
    const city = document.getElementById('weather-city-input').value.trim();
    if (city) fetchWeather(city);
  });
  document.getElementById('weather-city-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') { const city = e.target.value.trim(); if (city) fetchWeather(city); }
  });
}

// ============================================================
// WEATHER
// ============================================================
async function fetchWeather(city) {
  const content = document.getElementById('weather-content');
  const metaEls = document.querySelectorAll('.weather-meta-item');
  if (!content) return;
  content.innerHTML = `<div style="font-size:1.5rem">⏳</div><div>Loading...</div>`;
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=bd5e378503939ddaee76f12ad7a97608&units=metric`);
    if (!res.ok) throw new Error('City not found');
    const d = await res.json();
    const icon = getWeatherEmoji(d.weather[0].main);
    const rec = getWeatherRec(d.weather[0].main, d.main.temp);
    content.innerHTML = `
      <div class="weather-icon">${icon}</div>
      <div class="weather-temp">${Math.round(d.main.temp)}°C</div>
      <div style="font-size:0.95rem;font-weight:600;margin-bottom:4px">${d.weather[0].description}</div>
      <div class="weather-city">📍 ${d.name}, ${d.sys.country}</div>
      <div style="font-size:0.75rem;margin-top:8px;opacity:0.8">💡 ${rec}</div>
    `;
    if (metaEls.length >= 2) {
      metaEls[0].innerHTML = `💧 ${d.main.humidity}%<br><small>Humidity</small>`;
      metaEls[1].innerHTML = `💨 ${Math.round(d.wind.speed * 3.6)} km/h<br><small>Wind</small>`;
    }
  } catch (err) {
    content.innerHTML = `
      <div style="font-size:2rem">🌤️</div>
      <div style="font-size:0.875rem;margin-top:8px;opacity:0.85">Weather unavailable</div>
      <div style="font-size:0.75rem;opacity:0.65;margin-top:4px">Check your connection</div>
    `;
  }
}

function getWeatherEmoji(main) {
  const m = { Clear:'☀️', Clouds:'⛅', Rain:'🌧️', Drizzle:'🌦️', Thunderstorm:'⛈️', Snow:'❄️', Fog:'🌫️', Mist:'🌫️', Haze:'🌫️' };
  return m[main] || '🌤️';
}
function getWeatherRec(main, temp) {
  if (main === 'Rain' || main === 'Thunderstorm') return 'Pack an umbrella — indoor attractions are perfect today!';
  if (main === 'Snow') return 'Dress warm — great day for cozy cafes and winter activities.';
  if (temp > 30) return 'Hot weather ahead — stay hydrated and wear sunscreen!';
  if (temp < 5) return 'Very cold — bundle up for outdoor sightseeing.';
  return 'Perfect travel weather — enjoy your exploration!';
}

// ============================================================
// ROUTE PLANNER
// ============================================================
function pagePlanner() {
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Route Planner</h1><p class="page-subtitle">Plan and save your perfect travel routes</p></div>
    </div>
    <div class="planner-layout">
      <div>
        <div class="card">
          <h3 class="fw-700 mb-20">Plan a New Route</h3>
          <div class="form-group">
            <label class="label">Route Name</label>
            <input type="text" class="input" id="route-name" placeholder="e.g. European Adventure 2025">
          </div>
          <div class="form-group">
            <label class="label">Origin</label>
            <input type="text" class="input" id="route-origin" placeholder="Starting point">
          </div>
          <div id="stops-container" class="stops-list mb-12"></div>
          <button class="btn btn-ghost btn-sm mb-16" id="add-stop-btn">+ Add Stop</button>
          <div class="form-group">
            <label class="label">Destination</label>
            <input type="text" class="input" id="route-dest" placeholder="Final destination">
          </div>
          <div class="form-group">
            <label class="label">Transport Type</label>
            <select class="select" id="route-transport">
              <option value="driving">🚗 Driving</option>
              <option value="flying">✈️ Flying</option>
              <option value="train">🚂 Train</option>
              <option value="bus">🚌 Bus</option>
              <option value="cycling">🚴 Cycling</option>
              <option value="walking">🚶 Walking</option>
            </select>
          </div>
          <div class="flex gap-8">
            <button class="btn btn-secondary w-full" id="calc-route-btn">Calculate Route</button>
            <button class="btn btn-primary w-full" id="save-route-btn">Save Route</button>
          </div>
          <div id="route-estimate" class="route-estimate hidden mt-16">
            <h4 style="font-weight:700;margin-bottom:16px">Route Estimate</h4>
            <div class="route-estimate-grid">
              <div><div class="est-value" id="est-dist">--</div><div class="est-label">Distance (km)</div></div>
              <div><div class="est-value" id="est-time">--</div><div class="est-label">Est. Time</div></div>
              <div><div class="est-value" id="est-cost">--</div><div class="est-label">Est. Cost ($)</div></div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div class="card">
          <div class="flex items-center justify-between mb-20">
            <h3 class="fw-700">Saved Routes (${routes.length})</h3>
            <input type="text" class="input" id="routes-search" placeholder="Search routes..." style="max-width:200px">
          </div>
          <div id="saved-routes-list">
            ${renderRoutesList(routes)}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderRoutesList(routes) {
  if (!routes.length) return `<div class="empty-state" style="padding:40px"><div class="empty-icon">🗺️</div><h3>No routes yet</h3><p>Plan and save your first route above.</p></div>`;
  return routes.slice().reverse().map(r => `
    <div class="saved-route-item" data-rid="${r.id}">
      <div class="saved-route-info">
        <div class="saved-route-name">${r.name}</div>
        <div class="saved-route-meta">
          📍 ${r.origin} → ${r.destination}
          ${r.stops.length ? `(+${r.stops.length} stops)` : ''}
          &nbsp;|&nbsp; ${r.transport}
          &nbsp;|&nbsp; ${r.distance} km · ${r.time} · $${r.cost}
        </div>
        <div class="saved-route-meta" style="margin-top:2px">Saved ${formatDate(r.saved)}</div>
      </div>
      <div class="saved-route-actions">
        <button class="btn btn-sm btn-ghost fav-route-btn" title="Favorite" data-rid="${r.id}" style="color:${r.favorite?'var(--danger)':'var(--text-3)'}">❤️</button>
        <button class="btn btn-sm btn-ghost edit-route-btn" title="Edit" data-rid="${r.id}">✏️</button>
        <button class="btn btn-sm btn-danger del-route-btn" title="Delete" data-rid="${r.id}">🗑️</button>
      </div>
    </div>
  `).join('');
}

let stopCount = 0;
function setupPlanner() {
  stopCount = 0;
  document.getElementById('add-stop-btn').addEventListener('click', () => {
    if (stopCount >= 8) { toast('Maximum 8 stops allowed', 'warning'); return; }
    stopCount++;
    const container = document.getElementById('stops-container');
    const div = document.createElement('div');
    div.className = 'stop-item';
    div.dataset.stopId = stopCount;
    div.innerHTML = `
      <span class="stop-num">${stopCount}</span>
      <input type="text" class="input" placeholder="Stop ${stopCount}" style="flex:1;padding:8px 12px">
      <button class="remove-stop" data-stop="${stopCount}">✕</button>
    `;
    div.querySelector('.remove-stop').addEventListener('click', () => { div.remove(); stopCount--; renumberStops(); });
    container.appendChild(div);
  });

  document.getElementById('calc-route-btn').addEventListener('click', calcRoute);
  document.getElementById('save-route-btn').addEventListener('click', saveRoute);

  document.getElementById('routes-search').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    const user = getUser();
    const routes = S.get('trp_routes_' + user.id) || [];
    const filtered = q ? routes.filter(r => r.name.toLowerCase().includes(q) || r.origin.toLowerCase().includes(q) || r.destination.toLowerCase().includes(q)) : routes;
    document.getElementById('saved-routes-list').innerHTML = renderRoutesList(filtered);
    bindRouteActions();
  });

  bindRouteActions();
}

function renumberStops() {
  document.querySelectorAll('#stops-container .stop-item').forEach((el, i) => {
    el.querySelector('.stop-num').textContent = i + 1;
  });
  stopCount = document.querySelectorAll('#stops-container .stop-item').length;
}

function calcRoute() {
  const origin = document.getElementById('route-origin').value.trim();
  const dest = document.getElementById('route-dest').value.trim();
  const transport = document.getElementById('route-transport').value;
  if (!origin || !dest) { toast('Please enter origin and destination.', 'warning'); return; }
  const stops = document.querySelectorAll('#stops-container .stop-item input');
  const totalLegs = stops.length + 1;
  const baseDist = 200 + Math.floor(Math.random() * 1800);
  const dist = baseDist * (1 + totalLegs * 0.4);
  const speeds = { driving: 80, flying: 850, train: 160, bus: 60, cycling: 18, walking: 5 };
  const costPerKm = { driving: 0.12, flying: 0.15, train: 0.08, bus: 0.04, cycling: 0, walking: 0 };
  const speed = speeds[transport] || 80;
  const hours = dist / speed;
  const cost = Math.round(dist * (costPerKm[transport] || 0.1) + (transport === 'flying' ? 150 : 0));
  document.getElementById('est-dist').textContent = Math.round(dist);
  document.getElementById('est-time').textContent = hours < 1 ? Math.round(hours * 60) + ' min' : (Math.round(hours * 10) / 10) + ' h';
  document.getElementById('est-cost').textContent = cost;
  document.getElementById('route-estimate').classList.remove('hidden');
  window._lastEstimate = { distance: Math.round(dist), time: hours < 1 ? Math.round(hours * 60) + ' min' : (Math.round(hours * 10) / 10) + ' h', cost };
}

function saveRoute() {
  const name = document.getElementById('route-name').value.trim() || 'My Route';
  const origin = document.getElementById('route-origin').value.trim();
  const dest = document.getElementById('route-dest').value.trim();
  const transport = document.getElementById('route-transport').value;
  if (!origin || !dest) { toast('Please enter origin and destination.', 'warning'); return; }
  if (!window._lastEstimate) { calcRoute(); }
  const stops = Array.from(document.querySelectorAll('#stops-container .stop-item input')).map(i => i.value.trim()).filter(Boolean);
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  const route = { id: Date.now(), name, origin, destination: dest, stops, transport, distance: window._lastEstimate?.distance || 0, time: window._lastEstimate?.time || '--', cost: window._lastEstimate?.cost || 0, saved: new Date().toISOString(), favorite: false };
  routes.push(route);
  S.set('trp_routes_' + user.id, routes);
  toast('Route saved successfully!', 'success');
  logActivity(`Saved route: "${name}"`);
  document.getElementById('saved-routes-list').innerHTML = renderRoutesList(routes);
  bindRouteActions();
  // reset form
  document.getElementById('route-name').value = '';
  document.getElementById('route-origin').value = '';
  document.getElementById('route-dest').value = '';
  document.getElementById('stops-container').innerHTML = '';
  document.getElementById('route-estimate').classList.add('hidden');
  window._lastEstimate = null; stopCount = 0;
}

function bindRouteActions() {
  const user = getUser();
  document.querySelectorAll('.fav-route-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const routes = S.get('trp_routes_' + user.id) || [];
      const r = routes.find(r => r.id == btn.dataset.rid);
      if (r) { r.favorite = !r.favorite; S.set('trp_routes_' + user.id, routes); renderPage('#planner'); toast(r.favorite ? 'Added to favorites!' : 'Removed from favorites', r.favorite ? 'success' : 'info'); }
    });
  });
  document.querySelectorAll('.del-route-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const routes = S.get('trp_routes_' + user.id) || [];
      const updated = routes.filter(r => r.id != btn.dataset.rid);
      S.set('trp_routes_' + user.id, updated);
      toast('Route deleted.', 'info');
      document.getElementById('saved-routes-list').innerHTML = renderRoutesList(updated);
      bindRouteActions();
    });
  });
  document.querySelectorAll('.edit-route-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const routes = S.get('trp_routes_' + user.id) || [];
      const r = routes.find(r => r.id == btn.dataset.rid);
      if (!r) return;
      openModal(`
        <h2 style="font-weight:700;margin-bottom:20px">Edit Route</h2>
        <div class="form-group">
          <label class="label">Route Name</label>
          <input type="text" class="input" id="edit-route-name" value="${r.name}">
        </div>
        <div class="form-group">
          <label class="label">Origin</label>
          <input type="text" class="input" id="edit-origin" value="${r.origin}">
        </div>
        <div class="form-group">
          <label class="label">Destination</label>
          <input type="text" class="input" id="edit-dest" value="${r.destination}">
        </div>
        <button class="btn btn-primary w-full mt-16" id="save-edit-btn">Save Changes</button>
      `);
      document.getElementById('save-edit-btn').addEventListener('click', () => {
        r.name = document.getElementById('edit-route-name').value.trim() || r.name;
        r.origin = document.getElementById('edit-origin').value.trim() || r.origin;
        r.destination = document.getElementById('edit-dest').value.trim() || r.destination;
        S.set('trp_routes_' + user.id, routes);
        closeModal();
        toast('Route updated!', 'success');
        document.getElementById('saved-routes-list').innerHTML = renderRoutesList(routes);
        bindRouteActions();
      });
    });
  });
}

// ============================================================
// DESTINATIONS EXPLORER
// ============================================================
function pageDestinations() {
  const user = getUser();
  const favs = S.get('trp_fav_dest_' + user.id) || [];
  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Destination Explorer</h1><p class="page-subtitle">Discover ${DESTINATIONS.length} amazing destinations worldwide</p></div>
    </div>
    <div style="display:flex;gap:16px;align-items:center;margin-bottom:20px;flex-wrap:wrap">
      <input type="text" class="input" id="dest-search" placeholder="Search destinations..." style="max-width:280px">
    </div>
    <div class="filter-pills" id="filter-pills">
      ${['All','Beaches','Mountains','Historical','Temples','Adventure'].map(c => `
        <button class="filter-pill ${c==='All'?'active':''}" data-cat="${c}">${c}</button>
      `).join('')}
    </div>
    <div class="destinations-grid" id="destinations-grid">
      ${renderDestCards(DESTINATIONS, favs)}
    </div>
  </div>`;
}

function renderDestCards(dests, favs) {
  if (!dests.length) return `<div class="empty-state" style="grid-column:1/-1;padding:60px"><div class="empty-icon">🔍</div><h3>No destinations found</h3></div>`;
  return dests.map(d => {
    const isFav = favs.includes(d.id);
    return `
      <div class="destination-card" data-id="${d.id}">
        <div class="destination-img" style="background:${d.gradient}">
          <span>${d.emoji}</span>
          <button class="fav-btn-overlay ${isFav?'active':''}" data-fid="${d.id}" title="${isFav?'Remove from favorites':'Add to favorites'}">${isFav?'❤️':'🤍'}</button>
        </div>
        <div class="destination-body">
          <div class="destination-name">${d.name}</div>
          <div class="destination-country">📍 ${d.country}</div>
          <div class="destination-meta">
            <span class="stars">${stars(d.rating)}</span>
            <span class="destination-cost">~$${d.avgCost.toLocaleString()}</span>
          </div>
          <span class="badge badge-primary mt-8" style="font-size:0.65rem">${d.category}</span>
        </div>
      </div>`;
  }).join('');
}

function openDestModal(dest, isFav) {
  openModal(`
    <div class="dest-detail-img" style="background:${dest.gradient}">
      <span style="font-size:4rem">${dest.emoji}</span>
    </div>
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px">
      <h2 style="font-weight:800;font-size:1.5rem">${dest.name}</h2>
      <span class="badge badge-primary">${dest.category}</span>
    </div>
    <p style="color:var(--text-2);margin-bottom:16px">📍 ${dest.country}</p>
    <p style="line-height:1.7;margin-bottom:20px">${dest.description}</p>
    <div class="dest-detail-meta">
      <div class="dest-detail-meta-item">
        <div class="dest-detail-meta-value stars">${stars(dest.rating)}</div>
        <div class="dest-detail-meta-label">Rating</div>
      </div>
      <div class="dest-detail-meta-item">
        <div class="dest-detail-meta-value">~$${dest.avgCost.toLocaleString()}</div>
        <div class="dest-detail-meta-label">Avg. Cost</div>
      </div>
      <div class="dest-detail-meta-item">
        <div class="dest-detail-meta-value" style="font-size:0.75rem">${dest.bestTime}</div>
        <div class="dest-detail-meta-label">Best Time</div>
      </div>
    </div>
    <div style="display:flex;gap:12px;margin-top:20px">
      <button class="btn btn-primary w-full" id="modal-fav-btn">${isFav?'❤️ Remove Favorite':'🤍 Add to Favorites'}</button>
      <button class="btn btn-ghost" onclick="navigate('#planner')">Plan Route</button>
    </div>
  `);

  document.getElementById('modal-fav-btn').addEventListener('click', function() {
    const user = getUser();
    const favs = S.get('trp_fav_dest_' + user.id) || [];
    const idx = favs.indexOf(dest.id);
    if (idx > -1) { favs.splice(idx, 1); toast('Removed from favorites', 'info'); this.textContent = '🤍 Add to Favorites'; }
    else { favs.push(dest.id); toast('Added to favorites!', 'success'); this.textContent = '❤️ Remove Favorite'; logActivity(`Added ${dest.name} to favorites`); }
    S.set('trp_fav_dest_' + user.id, favs);
    if (document.getElementById('destinations-grid')) {
      const dests = getCurrentFilteredDests();
      const newFavs = S.get('trp_fav_dest_' + user.id) || [];
      document.getElementById('destinations-grid').innerHTML = renderDestCards(dests, newFavs);
      bindDestActions();
    }
  });
}

function getCurrentFilteredDests() {
  const pill = document.querySelector('.filter-pill.active');
  const cat = pill ? pill.dataset.cat : 'All';
  const q = (document.getElementById('dest-search')?.value || '').toLowerCase();
  return DESTINATIONS.filter(d => {
    const matchCat = cat === 'All' || d.category === cat;
    const matchQ = !q || d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
}

function setupDestinations() {
  bindDestActions();
  document.getElementById('dest-search').addEventListener('input', () => filterDests());
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      filterDests();
    });
  });
}

function filterDests() {
  const user = getUser();
  const favs = S.get('trp_fav_dest_' + user.id) || [];
  const dests = getCurrentFilteredDests();
  document.getElementById('destinations-grid').innerHTML = renderDestCards(dests, favs);
  bindDestActions();
}

function bindDestActions() {
  const user = getUser();
  const favs = S.get('trp_fav_dest_' + user.id) || [];
  document.querySelectorAll('.destination-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.classList.contains('fav-btn-overlay') || e.target.closest('.fav-btn-overlay')) return;
      const dest = DESTINATIONS.find(d => d.id == card.dataset.id);
      if (dest) openDestModal(dest, favs.includes(dest.id));
    });
  });
  document.querySelectorAll('.fav-btn-overlay').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const favs2 = S.get('trp_fav_dest_' + user.id) || [];
      const id = parseInt(btn.dataset.fid);
      const idx = favs2.indexOf(id);
      if (idx > -1) { favs2.splice(idx, 1); btn.textContent = '🤍'; btn.classList.remove('active'); toast('Removed from favorites', 'info'); }
      else { favs2.push(id); btn.textContent = '❤️'; btn.classList.add('active'); toast('Added to favorites!', 'success'); logActivity(`Added ${DESTINATIONS.find(d=>d.id===id)?.name} to favorites`); }
      S.set('trp_fav_dest_' + user.id, favs2);
    });
  });
}

// ============================================================
// BUDGET PLANNER
// ============================================================
function pageBudget() {
  const user = getUser();
  const saved = S.get('trp_budget_' + user.id) || {};
  const cats = [
    { key: 'transport', label: 'Transport', icon: '🚗' },
    { key: 'accommodation', label: 'Accommodation', icon: '🏨' },
    { key: 'food', label: 'Food & Dining', icon: '🍽️' },
    { key: 'activities', label: 'Activities', icon: '🎭' },
    { key: 'shopping', label: 'Shopping', icon: '🛍️' },
    { key: 'misc', label: 'Miscellaneous', icon: '💳' }
  ];
  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Smart Budget Planner</h1><p class="page-subtitle">Track and manage your travel expenses</p></div>
    </div>
    <div class="budget-layout">
      <div>
        <div class="card">
          <div class="form-group">
            <label class="label">Total Trip Budget</label>
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-2);font-weight:700">$</span>
              <input type="number" class="input" id="budget-total" value="${saved.total || 5000}" style="padding-left:28px;font-size:1.2rem;font-weight:700">
            </div>
          </div>
          <div class="divider"></div>
          <h4 style="font-weight:700;margin-bottom:16px">Budget Breakdown</h4>
          ${cats.map(c => `
            <div class="budget-item">
              <label>${c.icon} ${c.label}</label>
              <div style="position:relative;flex:1">
                <span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--text-3);font-size:0.8rem">$</span>
                <input type="number" class="input budget-cat" id="budget-${c.key}" data-cat="${c.key}" value="${saved[c.key] || 0}" style="padding-left:22px">
              </div>
            </div>
          `).join('')}
          <div class="flex gap-8 mt-20">
            <button class="btn btn-primary w-full" id="calc-budget-btn">Calculate</button>
            <button class="btn btn-success w-full" id="save-budget-btn">Save Budget</button>
          </div>
        </div>
      </div>

      <div>
        <div class="budget-total-card mb-20">
          <div style="font-size:0.875rem;opacity:0.85;margin-bottom:8px">Total Budget</div>
          <div class="budget-amount" id="display-total">$${(saved.total || 5000).toLocaleString()}</div>
          <div style="margin-top:12px;display:flex;gap:24px">
            <div><div style="font-size:1.1rem;font-weight:700" id="display-spent">$0</div><div style="font-size:0.75rem;opacity:0.8">Allocated</div></div>
            <div><div style="font-size:1.1rem;font-weight:700" id="display-remain">$${(saved.total || 5000).toLocaleString()}</div><div style="font-size:0.75rem;opacity:0.8">Remaining</div></div>
          </div>
        </div>

        <div class="card mb-20">
          <h3 class="fw-700 mb-16">Breakdown</h3>
          <div id="budget-bars">
            ${cats.map(c => `
              <div class="budget-category-bar">
                <span>${c.icon} ${c.label}</span>
                <div class="progress-track"><div class="progress-fill" id="bar-${c.key}" style="width:0%"></div></div>
                <span class="pct" id="pct-${c.key}">0%</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h3 class="fw-700 mb-16">Budget Chart</h3>
          <div class="chart-wrap" style="max-width:280px;margin:0 auto">
            <canvas id="budget-chart" height="280"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

let budgetChart = null;
function setupBudget() {
  const cats = ['transport','accommodation','food','activities','shopping','misc'];
  const update = () => {
    const total = parseFloat(document.getElementById('budget-total').value) || 0;
    const vals = {};
    let spent = 0;
    cats.forEach(c => { vals[c] = parseFloat(document.getElementById('budget-' + c).value) || 0; spent += vals[c]; });
    document.getElementById('display-total').textContent = '$' + total.toLocaleString();
    document.getElementById('display-spent').textContent = '$' + spent.toLocaleString();
    const remain = total - spent;
    const remEl = document.getElementById('display-remain');
    remEl.textContent = '$' + Math.abs(remain).toLocaleString() + (remain < 0 ? ' OVER' : '');
    remEl.style.color = remain < 0 ? '#fca5a5' : 'white';
    cats.forEach(c => {
      const pct = total > 0 ? Math.min(100, Math.round(vals[c] / total * 100)) : 0;
      const bar = document.getElementById('bar-' + c);
      if (bar) { bar.style.width = pct + '%'; bar.style.background = pct > 40 ? 'var(--danger)' : 'linear-gradient(90deg,var(--primary),var(--secondary))'; }
      const pctEl = document.getElementById('pct-' + c);
      if (pctEl) pctEl.textContent = pct + '%';
    });
    updateBudgetChart(cats.map(c => vals[c]));
  };
  document.getElementById('calc-budget-btn').addEventListener('click', update);
  document.getElementById('save-budget-btn').addEventListener('click', () => {
    const user = getUser();
    const total = parseFloat(document.getElementById('budget-total').value) || 0;
    const data = { total };
    cats.forEach(c => data[c] = parseFloat(document.getElementById('budget-' + c).value) || 0);
    S.set('trp_budget_' + user.id, data);
    toast('Budget saved!', 'success');
    logActivity('Updated travel budget');
  });
  document.querySelectorAll('.budget-cat').forEach(el => el.addEventListener('input', update));
  document.getElementById('budget-total').addEventListener('input', update);
  initBudgetChart();
  update();
}

function initBudgetChart() {
  const ctx = document.getElementById('budget-chart');
  if (!ctx) return;
  budgetChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Transport','Accommodation','Food','Activities','Shopping','Misc'],
      datasets: [{ data: [0,0,0,0,0,0], backgroundColor: ['#6366f1','#06b6d4','#10b981','#f59e0b','#ef4444','#8b5cf6'], borderWidth: 2, borderColor: 'var(--surface)' }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }, cutout: '65%' }
  });
}

function updateBudgetChart(vals) {
  if (budgetChart) { budgetChart.data.datasets[0].data = vals; budgetChart.update(); }
}

// ============================================================
// TRAVEL CHECKLIST
// ============================================================
const DEFAULT_CHECKLIST = [
  { cat: 'Documents', items: ['Passport', 'Visa', 'Travel Insurance', 'Boarding Pass', 'Hotel Confirmation'] },
  { cat: 'Clothes', items: ['Comfortable Shoes', 'Jacket / Sweater', 'Casual Outfits', 'Swimwear', 'Formal Outfit'] },
  { cat: 'Electronics', items: ['Phone + Charger', 'Power Bank', 'Universal Adapter', 'Earphones', 'Camera'] },
  { cat: 'Health', items: ['Prescription Medication', 'First Aid Kit', 'Sunscreen', 'Hand Sanitizer', 'Face Masks'] }
];

function pageChecklist() {
  const user = getUser();
  const saved = S.get('trp_checklist_' + user.id) || [];
  const all = saved.length ? saved : DEFAULT_CHECKLIST.flatMap(c => c.items.map((item, i) => ({ id: c.cat + '_' + i, cat: c.cat, text: item, done: false })));
  if (!saved.length) S.set('trp_checklist_' + user.id, all);
  const total = all.length, done = all.filter(i => i.done).length, pct = total ? Math.round(done / total * 100) : 0;
  const cats = [...new Set(all.map(i => i.cat))];

  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Travel Checklist</h1><p class="page-subtitle">${done} of ${total} items ready (${pct}%)</p></div>
      <button class="btn btn-primary" id="add-item-btn">+ Add Item</button>
    </div>
    <div class="card mb-20">
      <div class="flex items-center gap-12 mb-8">
        <span style="font-size:0.875rem;font-weight:600">${pct}% packed</span>
        <div class="progress-track" style="flex:1"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="text-sm text-muted">${done}/${total}</span>
      </div>
    </div>
    <div id="checklist-body">
      ${cats.map(cat => {
        const items = all.filter(i => i.cat === cat);
        return `
          <div class="checklist-section">
            <div class="checklist-section-title">
              <span>${catEmoji(cat)} ${cat}</span>
              <span class="badge badge-success">${items.filter(i=>i.done).length}/${items.length}</span>
            </div>
            ${items.map(item => `
              <div class="checklist-item ${item.done?'done':''}" data-iid="${item.id}">
                <input type="checkbox" class="checklist-cb" ${item.done?'checked':''}>
                <span class="checklist-label">${item.text}</span>
                <button class="checklist-del">✕</button>
              </div>
            `).join('')}
          </div>`;
      }).join('')}
    </div>
  </div>`;
}

function catEmoji(cat) {
  const m = { Documents: '📄', Clothes: '👕', Electronics: '🔌', Health: '💊', Custom: '📌' };
  return m[cat] || '📌';
}

function setupChecklist() {
  const user = getUser();
  document.getElementById('add-item-btn').addEventListener('click', () => {
    openModal(`
      <h2 style="font-weight:700;margin-bottom:20px">Add Checklist Item</h2>
      <div class="form-group">
        <label class="label">Item Name</label>
        <input type="text" class="input" id="new-item-text" placeholder="e.g. Sunscreen">
      </div>
      <div class="form-group">
        <label class="label">Category</label>
        <select class="select" id="new-item-cat">
          <option>Documents</option><option>Clothes</option><option>Electronics</option><option>Health</option><option>Custom</option>
        </select>
      </div>
      <button class="btn btn-primary w-full mt-16" id="confirm-add-item">Add Item</button>
    `);
    document.getElementById('confirm-add-item').addEventListener('click', () => {
      const text = document.getElementById('new-item-text').value.trim();
      const cat = document.getElementById('new-item-cat').value;
      if (!text) { toast('Please enter an item name.', 'warning'); return; }
      const list = S.get('trp_checklist_' + user.id) || [];
      list.push({ id: Date.now(), cat, text, done: false });
      S.set('trp_checklist_' + user.id, list);
      closeModal();
      toast('Item added!', 'success');
      renderPage('#checklist');
    });
  });

  document.querySelectorAll('.checklist-item').forEach(el => {
    const cb = el.querySelector('.checklist-cb');
    const del = el.querySelector('.checklist-del');
    cb.addEventListener('change', () => {
      const list = S.get('trp_checklist_' + user.id) || [];
      const item = list.find(i => i.id == el.dataset.iid || i.id === el.dataset.iid);
      if (item) { item.done = cb.checked; S.set('trp_checklist_' + user.id, list); renderPage('#checklist'); }
    });
    del.addEventListener('click', () => {
      const list = S.get('trp_checklist_' + user.id) || [];
      S.set('trp_checklist_' + user.id, list.filter(i => String(i.id) !== String(el.dataset.iid)));
      renderPage('#checklist');
    });
  });
}

// ============================================================
// FAVORITES
// ============================================================
function pageFavorites() {
  const user = getUser();
  const favDestIds = S.get('trp_fav_dest_' + user.id) || [];
  const favDests = DESTINATIONS.filter(d => favDestIds.includes(d.id));
  const allRoutes = S.get('trp_routes_' + user.id) || [];
  const favRoutes = allRoutes.filter(r => r.favorite);

  return `
  <div class="animate-in">
    <div class="page-header"><div><h1 class="page-title">Favorites</h1><p class="page-subtitle">Your saved destinations and routes</p></div></div>
    <div class="tabs">
      <button class="tab active" data-tab="destinations">Destinations (${favDests.length})</button>
      <button class="tab" data-tab="routes">Routes (${favRoutes.length})</button>
    </div>
    <div id="fav-tab-destinations">
      ${favDests.length ? `
        <div class="favorites-dest-grid">
          ${favDests.map(d => `
            <div class="fav-dest-card">
              <div class="fav-dest-img" style="background:${d.gradient}"><span>${d.emoji}</span></div>
              <div class="fav-dest-body">
                <div class="fav-dest-name">${d.name}</div>
                <div class="fav-dest-country">📍 ${d.country}</div>
                <div class="stars" style="font-size:0.75rem;margin-top:4px">${stars(d.rating)}</div>
              </div>
              <div class="fav-dest-actions">
                <button class="btn btn-sm btn-outline-primary" onclick="navigate('#destinations')">Explore</button>
                <button class="btn btn-sm btn-danger remove-fav-dest" data-fid="${d.id}">Remove</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `<div class="empty-state"><div class="empty-icon">❤️</div><h3>No favorite destinations yet</h3><p>Explore destinations and tap the heart icon to save them.</p><a href="#destinations" class="btn btn-primary mt-20">Explore Destinations</a></div>`}
    </div>
    <div id="fav-tab-routes" class="hidden">
      ${favRoutes.length ? favRoutes.map(r => `
        <div class="fav-route-item">
          <div class="fav-route-info">
            <div class="fav-route-name">${r.name}</div>
            <div class="fav-route-meta">📍 ${r.origin} → ${r.destination} &nbsp;|&nbsp; ${r.transport} &nbsp;|&nbsp; ${r.distance} km · $${r.cost}</div>
          </div>
          <div class="flex gap-8">
            <button class="btn btn-sm btn-outline-primary" onclick="navigate('#planner')">View</button>
            <button class="btn btn-sm btn-danger remove-fav-route" data-rid="${r.id}">Remove</button>
          </div>
        </div>
      `).join('') : `<div class="empty-state"><div class="empty-icon">🗺️</div><h3>No favorite routes yet</h3><p>Go to Route Planner and mark routes as favorites.</p><a href="#planner" class="btn btn-primary mt-20">Plan Routes</a></div>`}
    </div>
  </div>`;
}

function setupFavorites() {
  const user = getUser();
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('fav-tab-destinations').classList.toggle('hidden', tab.dataset.tab !== 'destinations');
      document.getElementById('fav-tab-routes').classList.toggle('hidden', tab.dataset.tab !== 'routes');
    });
  });
  document.querySelectorAll('.remove-fav-dest').forEach(btn => {
    btn.addEventListener('click', () => {
      const favs = S.get('trp_fav_dest_' + user.id) || [];
      S.set('trp_fav_dest_' + user.id, favs.filter(id => id != btn.dataset.fid));
      toast('Removed from favorites', 'info');
      renderPage('#favorites');
    });
  });
  document.querySelectorAll('.remove-fav-route').forEach(btn => {
    btn.addEventListener('click', () => {
      const routes = S.get('trp_routes_' + user.id) || [];
      const r = routes.find(r => r.id == btn.dataset.rid);
      if (r) { r.favorite = false; S.set('trp_routes_' + user.id, routes); toast('Removed from favorites', 'info'); renderPage('#favorites'); }
    });
  });
}

// ============================================================
// TRAVEL JOURNAL
// ============================================================
function pageJournal() {
  const user = getUser();
  const entries = S.get('trp_journal_' + user.id) || [];
  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Travel Journal</h1><p class="page-subtitle">${entries.length} memories recorded</p></div>
      <button class="btn btn-primary" id="new-journal-btn">+ New Entry</button>
    </div>
    <div class="journal-grid" id="journal-grid">
      ${entries.length ? entries.slice().reverse().map(j => `
        <div class="journal-card">
          <div class="journal-card-img">
            ${j.image ? `<img src="${j.image}" alt="${j.title}">` : '📖'}
          </div>
          <div class="journal-card-body">
            <div class="journal-card-title">${j.title}</div>
            <div class="journal-card-meta">📍 ${j.destination || 'Unknown'} &nbsp;|&nbsp; 📅 ${formatDate(j.date)}</div>
            <div class="journal-card-excerpt">${j.notes || 'No notes added.'}</div>
          </div>
          <div class="journal-card-actions">
            <button class="btn btn-sm btn-ghost edit-journal-btn w-full" data-jid="${j.id}">✏️ Edit</button>
            <button class="btn btn-sm btn-danger del-journal-btn" data-jid="${j.id}">🗑️</button>
          </div>
        </div>
      `).join('') : `<div class="empty-state" style="grid-column:1/-1;padding:60px"><div class="empty-icon">📓</div><h3>No journal entries yet</h3><p>Start documenting your travels!</p></div>`}
    </div>
  </div>`;
}

function openJournalModal(entry = null) {
  const isEdit = !!entry;
  openModal(`
    <h2 style="font-weight:700;margin-bottom:24px">${isEdit ? 'Edit Entry' : 'New Journal Entry'}</h2>
    <div class="form-group">
      <label class="label">Title</label>
      <input type="text" class="input" id="j-title" placeholder="My amazing adventure" value="${entry?.title || ''}">
    </div>
    <div class="grid-2 mb-16" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div class="form-group mb-0">
        <label class="label">Destination</label>
        <input type="text" class="input" id="j-dest" placeholder="Where were you?" value="${entry?.destination || ''}">
      </div>
      <div class="form-group mb-0">
        <label class="label">Date</label>
        <input type="date" class="input" id="j-date" value="${entry?.date || new Date().toISOString().split('T')[0]}">
      </div>
    </div>
    <div class="form-group">
      <label class="label">Your Story</label>
      <textarea class="input" id="j-notes" placeholder="Write about your experience..." rows="5">${entry?.notes || ''}</textarea>
    </div>
    <div class="form-group">
      <label class="label">Photo (Preview Only)</label>
      <input type="file" id="j-image" accept="image/*" style="font-size:0.875rem;color:var(--text-2)">
      <div id="img-preview" style="margin-top:12px">
        ${entry?.image ? `<img src="${entry.image}" style="max-height:160px;border-radius:8px;object-fit:cover;width:100%">` : ''}
      </div>
    </div>
    <button class="btn btn-primary w-full btn-lg" id="save-journal-btn">${isEdit ? 'Save Changes' : 'Save Entry'}</button>
  `, true);

  document.getElementById('j-image').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById('img-preview').innerHTML = `<img src="${ev.target.result}" style="max-height:160px;border-radius:8px;object-fit:cover;width:100%">`;
      window._journalImg = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  window._journalImg = entry?.image || null;

  document.getElementById('save-journal-btn').addEventListener('click', () => {
    const user = getUser();
    const title = document.getElementById('j-title').value.trim();
    const destination = document.getElementById('j-dest').value.trim();
    const date = document.getElementById('j-date').value;
    const notes = document.getElementById('j-notes').value.trim();
    if (!title) { toast('Please enter a title.', 'warning'); return; }
    const entries = S.get('trp_journal_' + user.id) || [];
    if (isEdit) {
      const idx = entries.findIndex(e => e.id === entry.id);
      if (idx > -1) entries[idx] = { ...entry, title, destination, date, notes, image: window._journalImg };
    } else {
      entries.push({ id: Date.now(), title, destination, date, notes, image: window._journalImg, created: new Date().toISOString() });
    }
    S.set('trp_journal_' + user.id, entries);
    closeModal();
    toast(isEdit ? 'Journal entry updated!' : 'Journal entry saved!', 'success');
    logActivity(isEdit ? `Updated journal: "${title}"` : `Created journal entry: "${title}"`);
    renderPage('#journal');
  });
}

function setupJournal() {
  const user = getUser();
  document.getElementById('new-journal-btn').addEventListener('click', () => openJournalModal());
  document.querySelectorAll('.edit-journal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const entries = S.get('trp_journal_' + user.id) || [];
      const entry = entries.find(e => e.id == btn.dataset.jid);
      if (entry) openJournalModal(entry);
    });
  });
  document.querySelectorAll('.del-journal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal(`
        <div style="text-align:center;padding:20px">
          <div style="font-size:3rem;margin-bottom:16px">🗑️</div>
          <h3 style="font-weight:700;margin-bottom:8px">Delete Entry?</h3>
          <p style="color:var(--text-2);margin-bottom:24px">This action cannot be undone.</p>
          <div style="display:flex;gap:12px;justify-content:center">
            <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
            <button class="btn btn-danger" id="confirm-del-journal">Delete</button>
          </div>
        </div>
      `);
      document.getElementById('confirm-del-journal').addEventListener('click', () => {
        const entries = S.get('trp_journal_' + user.id) || [];
        S.set('trp_journal_' + user.id, entries.filter(e => e.id != btn.dataset.jid));
        closeModal(); toast('Entry deleted.', 'info'); renderPage('#journal');
      });
    });
  });
}

// ============================================================
// TRAVEL CALENDAR
// ============================================================
let calendarDate = new Date();

function pageCalendar() {
  const user = getUser();
  const trips = S.get('trp_calendar_' + user.id) || [];
  const upcoming = trips.filter(t => new Date(t.start) >= new Date()).sort((a, b) => new Date(a.start) - new Date(b.start));
  return `
  <div class="animate-in">
    <div class="page-header">
      <div><h1 class="page-title">Travel Calendar</h1><p class="page-subtitle">Plan and track your upcoming adventures</p></div>
      <button class="btn btn-primary" id="add-trip-btn">+ Add Trip</button>
    </div>
    <div class="calendar-layout">
      <div class="card">
        <div class="cal-nav">
          <button class="btn btn-ghost btn-sm" id="cal-prev">← Prev</button>
          <h3 id="cal-month-label"></h3>
          <button class="btn btn-ghost btn-sm" id="cal-next">Next →</button>
        </div>
        <div class="cal-grid" id="cal-grid"></div>
      </div>
      <div>
        <div class="card">
          <h3 class="fw-700 mb-16">Upcoming Trips</h3>
          ${upcoming.length ? upcoming.slice(0, 5).map(t => `
            <div class="upcoming-trip">
              <div class="upcoming-trip-name">${t.name}</div>
              <div class="upcoming-trip-date">📍 ${t.destination}</div>
              <div class="upcoming-trip-date">🗓️ ${formatDate(t.start)} → ${formatDate(t.end)}</div>
              <button class="btn btn-sm btn-danger mt-8 del-trip-btn" data-tid="${t.id}">Remove</button>
            </div>
          `).join('') : `<div class="empty-state" style="padding:32px"><div class="empty-icon">📅</div><p>No upcoming trips. Add one!</p></div>`}
        </div>
      </div>
    </div>
  </div>`;
}

function renderCalendar() {
  const user = getUser();
  const trips = S.get('trp_calendar_' + user.id) || [];
  const year = calendarDate.getFullYear(), month = calendarDate.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const label = document.getElementById('cal-month-label');
  if (label) label.textContent = monthNames[month] + ' ' + year;
  const grid = document.getElementById('cal-grid');
  if (!grid) return;
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const prevTotal = new Date(year, month, 0).getDate();
  const today = new Date();
  let html = days.map(d => `<div class="cal-day-header">${d}</div>`).join('');
  for (let i = 0; i < first; i++) {
    html += `<div class="cal-day other-month"><div class="cal-day-num">${prevTotal - first + i + 1}</div></div>`;
  }
  for (let d = 1; d <= total; d++) {
    const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const dayTrips = trips.filter(t => dateStr >= t.start && dateStr <= t.end);
    html += `<div class="cal-day${isToday?' today':''}">
      <div class="cal-day-num">${d}</div>
      ${dayTrips.map(t => `<div class="cal-event">${t.name}</div>`).join('')}
    </div>`;
  }
  const cells = first + total;
  const remaining = cells % 7 ? 7 - (cells % 7) : 0;
  for (let i = 1; i <= remaining; i++) html += `<div class="cal-day other-month"><div class="cal-day-num">${i}</div></div>`;
  grid.innerHTML = html;
}

function setupCalendar() {
  const user = getUser();
  document.getElementById('cal-prev').addEventListener('click', () => { calendarDate.setMonth(calendarDate.getMonth() - 1); renderCalendar(); });
  document.getElementById('cal-next').addEventListener('click', () => { calendarDate.setMonth(calendarDate.getMonth() + 1); renderCalendar(); });
  renderCalendar();

  document.getElementById('add-trip-btn').addEventListener('click', () => {
    const today = new Date().toISOString().split('T')[0];
    openModal(`
      <h2 style="font-weight:700;margin-bottom:24px">Add Trip to Calendar</h2>
      <div class="form-group"><label class="label">Trip Name</label><input type="text" class="input" id="t-name" placeholder="Summer Vacation 2025"></div>
      <div class="form-group"><label class="label">Destination</label><input type="text" class="input" id="t-dest" placeholder="Paris, France"></div>
      <div class="grid-2" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div><label class="label">Start Date</label><input type="date" class="input" id="t-start" value="${today}"></div>
        <div><label class="label">End Date</label><input type="date" class="input" id="t-end" value="${today}"></div>
      </div>
      <div class="form-group"><label class="label">Notes</label><textarea class="input" id="t-notes" placeholder="What to pack, things to do..." rows="3"></textarea></div>
      <button class="btn btn-primary w-full btn-lg" id="save-trip-btn">Add to Calendar</button>
    `);
    document.getElementById('save-trip-btn').addEventListener('click', () => {
      const name = document.getElementById('t-name').value.trim();
      const dest = document.getElementById('t-dest').value.trim();
      const start = document.getElementById('t-start').value;
      const end = document.getElementById('t-end').value;
      if (!name || !start || !end) { toast('Please fill all required fields.', 'warning'); return; }
      const trips = S.get('trp_calendar_' + user.id) || [];
      trips.push({ id: Date.now(), name, destination: dest, start, end, notes: document.getElementById('t-notes').value.trim() });
      S.set('trp_calendar_' + user.id, trips);
      closeModal(); toast('Trip added to calendar!', 'success'); logActivity(`Scheduled trip: "${name}"`);
      renderPage('#calendar');
    });
  });

  document.querySelectorAll('.del-trip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const trips = S.get('trp_calendar_' + user.id) || [];
      S.set('trp_calendar_' + user.id, trips.filter(t => t.id != btn.dataset.tid));
      toast('Trip removed.', 'info'); renderPage('#calendar');
    });
  });
}

// ============================================================
// PROFILE
// ============================================================
function pageProfile() {
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  const journals = S.get('trp_journal_' + user.id) || [];
  const favs = S.get('trp_fav_dest_' + user.id) || [];
  return `
  <div class="animate-in">
    <div class="page-header"><div><h1 class="page-title">My Profile</h1><p class="page-subtitle">Manage your account and preferences</p></div></div>
    <div class="profile-layout">
      <div>
        <div class="profile-avatar-section">
          <div class="profile-avatar" id="profile-avatar-click">
            ${user.avatar ? `<img src="${user.avatar}" alt="${user.name}">` : `<span>${initials(user.name)}</span>`}
            <div class="profile-avatar-overlay">📷</div>
          </div>
          <input type="file" id="avatar-file" accept="image/*" style="display:none">
          <div class="profile-name">${user.name}</div>
          <div class="profile-email">${user.email}</div>
          <div style="font-size:0.75rem;color:var(--text-3);margin-bottom:16px">Member since ${formatDate(user.joined)}</div>
          <div class="profile-stat">
            <div class="profile-stat-value">${routes.length}</div>
            <div class="profile-stat-label">Routes</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
            <div class="profile-stat"><div class="profile-stat-value">${journals.length}</div><div class="profile-stat-label">Journals</div></div>
            <div class="profile-stat"><div class="profile-stat-value">${favs.length}</div><div class="profile-stat-label">Favorites</div></div>
          </div>
        </div>
      </div>
      <div>
        <div class="card mb-20">
          <h3 class="fw-700 mb-20">Personal Information</h3>
          <div class="form-group"><label class="label">Full Name</label><input type="text" class="input" id="prof-name" value="${user.name}"></div>
          <div class="form-group"><label class="label">Email Address</label><input type="email" class="input" id="prof-email" value="${user.email}" readonly style="opacity:0.6;cursor:not-allowed"></div>
          <div class="form-group"><label class="label">Phone Number</label><input type="tel" class="input" id="prof-phone" value="${user.phone || ''}"></div>
          <button class="btn btn-primary" id="save-profile-btn">Save Changes</button>
        </div>
        <div class="card mb-20">
          <h3 class="fw-700 mb-20">Change Password</h3>
          <div class="form-group"><label class="label">Current Password</label><input type="password" class="input" id="cur-pwd" placeholder="Current password"></div>
          <div class="form-group"><label class="label">New Password</label><input type="password" class="input" id="new-pwd" placeholder="New password"></div>
          <div class="form-group"><label class="label">Confirm New Password</label><input type="password" class="input" id="confirm-pwd" placeholder="Repeat new password"></div>
          <button class="btn btn-secondary" id="change-pwd-btn">Update Password</button>
        </div>
        <div class="card">
          <h3 class="fw-700 mb-20">Travel Preferences</h3>
          <div class="form-group">
            <label class="label">Preferred Transport</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap" id="transport-prefs">
              ${['✈️ Flying','🚂 Train','🚗 Driving','🚌 Bus','🚴 Cycling'].map(t => {
                const prefs = user.prefs?.transport || [];
                const active = prefs.includes(t);
                return `<button class="filter-pill ${active?'active':''}" data-pref="${t}">${t}</button>`;
              }).join('')}
            </div>
          </div>
          <div class="form-group">
            <label class="label">Interests</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${['🏖️ Beaches','⛰️ Mountains','🏛️ History','⛩️ Temples','🪂 Adventure','🍽️ Food','🎨 Art','🛍️ Shopping'].map(i => {
                const ints = user.prefs?.interests || [];
                return `<button class="filter-pill ${ints.includes(i)?'active':''}" data-interest="${i}">${i}</button>`;
              }).join('')}
            </div>
          </div>
          <button class="btn btn-success" id="save-prefs-btn">Save Preferences</button>
        </div>
      </div>
    </div>
  </div>`;
}

function setupProfile() {
  const user = getUser();
  const avatarClick = document.getElementById('profile-avatar-click');
  const avatarFile = document.getElementById('avatar-file');
  avatarClick.addEventListener('click', () => avatarFile.click());
  avatarFile.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const updated = updateStoredUser({ avatar: ev.target.result });
      avatarClick.innerHTML = `<img src="${ev.target.result}" alt="${updated.name}"><div class="profile-avatar-overlay">📷</div>`;
      renderNavbar(); renderSidebar();
      toast('Profile photo updated!', 'success');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('save-profile-btn').addEventListener('click', () => {
    const name = document.getElementById('prof-name').value.trim();
    const phone = document.getElementById('prof-phone').value.trim();
    if (!name) { toast('Name cannot be empty.', 'warning'); return; }
    updateStoredUser({ name, phone });
    toast('Profile updated!', 'success');
    logActivity('Updated profile information');
    renderNavbar(); renderSidebar();
  });

  document.getElementById('change-pwd-btn').addEventListener('click', () => {
    const cur = document.getElementById('cur-pwd').value;
    const newP = document.getElementById('new-pwd').value;
    const conf = document.getElementById('confirm-pwd').value;
    if (cur !== user.password) { toast('Current password is incorrect.', 'error'); return; }
    if (newP.length < 6) { toast('New password must be at least 6 characters.', 'warning'); return; }
    if (newP !== conf) { toast('Passwords do not match.', 'error'); return; }
    updateStoredUser({ password: newP });
    toast('Password updated!', 'success');
    document.getElementById('cur-pwd').value = '';
    document.getElementById('new-pwd').value = '';
    document.getElementById('confirm-pwd').value = '';
  });

  document.getElementById('save-prefs-btn').addEventListener('click', () => {
    const transport = Array.from(document.querySelectorAll('[data-pref].active')).map(b => b.dataset.pref);
    const interests = Array.from(document.querySelectorAll('[data-interest].active')).map(b => b.dataset.interest);
    updateStoredUser({ prefs: { transport, interests } });
    toast('Preferences saved!', 'success');
  });

  document.querySelectorAll('[data-pref],[data-interest]').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('active'));
  });
}

// ============================================================
// ANALYTICS
// ============================================================
function pageAnalytics() {
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  const favDest = S.get('trp_fav_dest_' + user.id) || [];
  const journals = S.get('trp_journal_' + user.id) || [];
  const budget = S.get('trp_budget_' + user.id) || {};
  const totalBudget = budget.total || 0;
  const spent = Object.entries(budget).filter(([k]) => k !== 'total').reduce((s, [, v]) => s + (v || 0), 0);

  return `
  <div class="animate-in">
    <div class="page-header"><div><h1 class="page-title">Analytics Dashboard</h1><p class="page-subtitle">Your travel insights at a glance</p></div></div>
    <div class="grid-4 mb-24" style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
      <div class="stat-card" style="border-top:3px solid var(--primary)">
        <div class="stat-icon">🗺️</div><div class="stat-value" style="color:var(--primary)">${routes.length}</div><div class="stat-label">Routes Planned</div>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--secondary)">
        <div class="stat-icon">📍</div><div class="stat-value" style="color:var(--secondary)">${favDest.length}</div><div class="stat-label">Destinations Saved</div>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--accent)">
        <div class="stat-icon">📓</div><div class="stat-value" style="color:var(--accent)">${journals.length}</div><div class="stat-label">Journal Entries</div>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--success)">
        <div class="stat-icon">💰</div><div class="stat-value" style="color:var(--success)">$${spent.toLocaleString()}</div><div class="stat-label">Budget Allocated</div>
      </div>
    </div>
    <div class="analytics-grid">
      <div class="chart-card">
        <h3>Routes Planned (Last 6 Months)</h3>
        <div class="chart-wrap"><canvas id="chart-bar" height="220"></canvas></div>
      </div>
      <div class="chart-card">
        <h3>Destinations by Category</h3>
        <div class="chart-wrap"><canvas id="chart-doughnut" height="220"></canvas></div>
      </div>
      <div class="chart-card">
        <h3>Budget Usage by Category</h3>
        <div class="chart-wrap"><canvas id="chart-line" height="220"></canvas></div>
      </div>
      <div class="chart-card">
        <h3>Activity Overview</h3>
        <div class="chart-wrap"><canvas id="chart-area" height="220"></canvas></div>
      </div>
    </div>
  </div>`;
}

function setupAnalytics() {
  const user = getUser();
  const routes = S.get('trp_routes_' + user.id) || [];
  const favDest = S.get('trp_fav_dest_' + user.id) || [];
  const budget = S.get('trp_budget_' + user.id) || {};
  const acts = S.get('trp_activity_' + user.id) || [];

  // Routes per month (last 6 months)
  const months = [];
  const routeCounts = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(); d.setMonth(d.getMonth() - i);
    months.push(d.toLocaleString('default', { month: 'short' }));
    const m = d.getMonth(), y = d.getFullYear();
    routeCounts.push(routes.filter(r => { const rd = new Date(r.saved); return rd.getMonth() === m && rd.getFullYear() === y; }).length + Math.floor(Math.random() * 3));
  }

  new Chart(document.getElementById('chart-bar'), {
    type: 'bar',
    data: { labels: months, datasets: [{ label: 'Routes', data: routeCounts, backgroundColor: 'rgba(99,102,241,0.7)', borderColor: '#6366f1', borderWidth: 2, borderRadius: 6 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
  });

  // Category breakdown of favorited destinations
  const cats = { Beaches: 0, Mountains: 0, Historical: 0, Temples: 0, Adventure: 0 };
  favDest.forEach(id => { const d = DESTINATIONS.find(d => d.id === id); if (d) cats[d.category] = (cats[d.category] || 0) + 1; });
  if (!favDest.length) { cats.Beaches = 3; cats.Mountains = 4; cats.Historical = 2; cats.Adventure = 5; cats.Temples = 1; }

  new Chart(document.getElementById('chart-doughnut'), {
    type: 'doughnut',
    data: { labels: Object.keys(cats), datasets: [{ data: Object.values(cats), backgroundColor: ['#06b6d4','#10b981','#f59e0b','#f97316','#ef4444'], borderWidth: 2, borderColor: 'var(--surface)' }] },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }, cutout: '60%' }
  });

  // Budget bar chart
  const budgetCats = ['Transport','Accommodation','Food','Activities','Shopping','Misc'];
  const budgetVals = [budget.transport||0,budget.accommodation||0,budget.food||0,budget.activities||0,budget.shopping||0,budget.misc||0];
  if (budgetVals.every(v => v === 0)) { budgetVals.splice(0, 6, 800, 1200, 600, 400, 300, 200); }
  new Chart(document.getElementById('chart-line'), {
    type: 'bar',
    data: { labels: budgetCats, datasets: [{ label: 'Allocated ($)', data: budgetVals, backgroundColor: ['rgba(99,102,241,0.7)','rgba(6,182,212,0.7)','rgba(16,185,129,0.7)','rgba(245,158,11,0.7)','rgba(239,68,68,0.7)','rgba(139,92,246,0.7)'], borderRadius: 6 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
  });

  // Activity line chart (simulated)
  const actMonths = months;
  const actCounts = actMonths.map(() => Math.floor(Math.random() * 15) + 5);
  actCounts[5] = acts.length + 3;
  new Chart(document.getElementById('chart-area'), {
    type: 'line',
    data: { labels: actMonths, datasets: [{ label: 'Activities', data: actCounts, backgroundColor: 'rgba(99,102,241,0.1)', borderColor: '#6366f1', borderWidth: 2, fill: true, tension: 0.4, pointBackgroundColor: '#6366f1', pointRadius: 5 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSearch();
  initRouter();

  // Hide loading screen
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
  }, 1600);
});
