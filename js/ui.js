/* ═══════════════════════════════════════════════════════
   ui.js  —  Shared UI Utilities
   Toast notifications, page routing, toggle switches,
   and any helper that multiple modules need.
═══════════════════════════════════════════════════════ */

// ─── PAGE NAVIGATION ────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');

  const navItem = document.querySelector(`[onclick="showPage('${name}')"]`);
  if (navItem) navItem.classList.add('active');

  closeNotifications();
}

// ─── TOAST ───────────────────────────────────────────
/**
 * Show a floating toast message.
 * @param {string} msg      - Message text (can contain emoji).
 * @param {number} duration - Auto-dismiss delay in ms. Default 3500.
 */
function showToast(msg, duration = 3500) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.onclick = () => toast.remove();
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px) scale(0.9)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Show a "new content" update toast with a Refresh button.
 * @param {string} msg
 */
function showUpdateToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast update-toast';
  toast.innerHTML = `
    <span>🔴</span> ${msg}
    <button onclick="location.reload()"
      style="margin-left:8px;background:rgba(255,255,255,0.2);border:none;color:#fff;
             padding:3px 8px;border-radius:6px;cursor:pointer;font-size:0.8rem;">
      Refresh
    </button>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

// ─── TOGGLE SWITCH ───────────────────────────────────
function toggleSwitch(el) {
  el.classList.toggle('on');
  const label = el.previousElementSibling.querySelector('.settings-label').textContent;
  const isOn  = el.classList.contains('on');
  showToast(`${isOn ? '✅' : '❌'} "${label}" ${isOn ? 'enabled' : 'disabled'}`);
}

// saveSettings() lives in auth.js so it can also persist to localStorage

// ─── UPDATE ALL USER UI REFS ─────────────────────────
function updateUserUI() {
  document.getElementById('sidebar-name').textContent   = currentUser.name;
  document.getElementById('sidebar-handle').textContent = currentUser.handle;
  document.getElementById('topbar-avatar-btn').textContent = currentUser.avatar;
  document.getElementById('modal-name').textContent   = currentUser.name;
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-handle').textContent = currentUser.handle;

  ['sidebar-avatar', 'create-avatar', 'modal-avatar', 'profile-big-avatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = currentUser.avatar;
      el.className   = 'user-avatar ' + currentUser.avatarClass;
    }
  });
}

// ─── CLOSE ALL DROPDOWNS ─────────────────────────────
function closeAllDropdowns(except = []) {
  if (!except.includes('notif-panel')) {
    document.getElementById('notif-panel').classList.remove('show');
  }
}

// ─── SCROLL TO TOP ───────────────────────────────────
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showPage('feed');
}

// ─── CLICK-OUTSIDE: CLOSE NOTIFICATIONS ─────────────
document.addEventListener('click', (e) => {
  if (
    !e.target.closest('#notif-panel') &&
    !e.target.closest('[onclick*="toggleNotifications"]')
  ) {
    const panel = document.getElementById('notif-panel');
    if (panel) panel.classList.remove('show');
  }
});
