/* ═══════════════════════════════════════════════════════
   notifications.js  —  Notification Panel
   Renders the notification list, handles read/unread state,
   and the badge counts throughout the UI.
═══════════════════════════════════════════════════════ */

// ─── RENDER NOTIFICATION LIST ───────────────────────
function renderNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;

  list.innerHTML = notifications.map(n => `
  <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="markRead('${n.id}')">
    <div class="notif-icon-wrap" style="background:${n.iconBg}">${n.icon}</div>
    <div class="notif-body">
      <div class="notif-text">${n.text}</div>
      <div class="notif-time">${n.time}</div>
    </div>
    ${n.unread ? '<div class="unread-dot"></div>' : ''}
  </div>`).join('');

  updateNotifBadges();
}

// ─── UPDATE BADGE COUNTS ────────────────────────────
function updateNotifBadges() {
  const unreadCount = notifications.filter(n => n.unread).length;

  const badge = document.getElementById('notif-badge');
  if (badge) badge.textContent = unreadCount;

  const dot = document.getElementById('notif-dot');
  if (dot) dot.style.display = unreadCount ? 'block' : 'none';
}

// ─── TOGGLE PANEL ───────────────────────────────────
function toggleNotifications() {
  const panel = document.getElementById('notif-panel');
  panel.classList.toggle('show');
}

function closeNotifications() {
  const panel = document.getElementById('notif-panel');
  if (panel) panel.classList.remove('show');
}

// ─── MARK READ ──────────────────────────────────────
function markRead(id) {
  const n = notifications.find(n => n.id === id);
  if (n) { n.unread = false; renderNotifications(); }
}

function markAllRead() {
  notifications.forEach(n => n.unread = false);
  renderNotifications();
}

// ─── ADD NEW NOTIFICATION ───────────────────────────
function addNotification(notif) {
  notifications.unshift({ id: 'n' + Date.now(), ...notif });
  renderNotifications();
}
