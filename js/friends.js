/* ═══════════════════════════════════════════════════════
   friends.js  —  Friends Page
   Tabs: Requests, All Friends, Suggestions, Birthdays.
   Also handles accept/decline friend request actions.
═══════════════════════════════════════════════════════ */

// ─── TAB SWITCHER ───────────────────────────────────
function switchFriendsTab(tab, btn) {
  document.querySelectorAll('#page-friends .filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderFriends(tab);
}

// ─── RENDER FRIENDS CONTENT ─────────────────────────
function renderFriends(tab = 'requests') {
  const container = document.getElementById('friends-content');
  if (!container) return;

  if (tab === 'requests')    renderFriendRequests(container);
  else if (tab === 'all')    renderAllFriends(container);
  else if (tab === 'suggestions') renderSuggestions(container);
  else if (tab === 'birthdays')   renderBirthdays(container);
}

function renderFriendRequests(container) {
  container.innerHTML = `
  <div style="margin-bottom:16px;font-weight:600;color:var(--text-secondary);">
    ${friendRequests.length} friend request${friendRequests.length !== 1 ? 's' : ''}
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;">
    ${friendRequests.length
      ? friendRequests.map(uid => {
          const u = getUser(uid);
          return `
          <div class="card" style="padding:20px;display:flex;align-items:center;gap:14px;" id="fr-card-${uid}">
            ${avatarHTML(u, 56, '1.4rem')}
            <div style="flex:1">
              <div style="font-weight:600;margin-bottom:2px;">${u.name}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);">3 mutual friends</div>
              <div style="display:flex;gap:8px;margin-top:10px;">
                <button class="btn-accept" onclick="acceptFriend('${uid}');renderFriends('requests')">Confirm</button>
                <button class="btn-decline" onclick="declineFriend('${uid}');renderFriends('requests')">Delete</button>
              </div>
            </div>
          </div>`;
        }).join('')
      : '<p style="color:var(--text-muted);grid-column:1/-1;">No pending requests</p>'
    }
  </div>`;
}

function renderAllFriends(container) {
  container.innerHTML = `
  <div class="friends-grid">
    ${friends.map(uid => {
      const u = getUser(uid);
      return `
      <div class="friend-card">
        <div class="friend-card-cover" style="background:linear-gradient(135deg,${randomGradient()})"></div>
        <div class="friend-card-body">
          <div class="friend-card-avatar ${u.avatarClass}">${u.avatar}</div>
          <div class="friend-card-name">${u.name}</div>
          <div class="friend-card-mutual">${u.bio}</div>
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="btn-blue" style="padding:7px 14px;font-size:0.8rem;"
              onclick="openChat('${uid}')">Message</button>
            <button class="btn-outline" style="padding:7px 14px;font-size:0.8rem;"
              onclick="showPage('profile')">Profile</button>
          </div>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderSuggestions(container) {
  const suggestions = users.filter(u =>
    u.id !== 'u1' && !friends.includes(u.id) && !friendRequests.includes(u.id)
  );
  container.innerHTML = `
  <div class="friends-grid">
    ${suggestions.map(u => `
    <div class="friend-card">
      <div class="friend-card-cover" style="background:linear-gradient(135deg,${randomGradient()})"></div>
      <div class="friend-card-body">
        <div class="friend-card-avatar ${u.avatarClass}">${u.avatar}</div>
        <div class="friend-card-name">${u.name}</div>
        <div class="friend-card-mutual">${u.bio}</div>
        <button class="btn-blue" style="width:100%;padding:8px;font-size:0.85rem;"
          onclick="sendFriendRequest('${u.id}', this)">➕ Add Friend</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function renderBirthdays(container) {
  container.innerHTML = `
  <div class="card" style="padding:28px;text-align:center;">
    <div style="font-size:3rem;margin-bottom:12px;">🎂</div>
    <div style="font-family:Clash Display,sans-serif;font-size:1.2rem;font-weight:700;margin-bottom:8px;">No Birthdays Today</div>
    <div style="color:var(--text-muted);font-size:0.9rem;">Upcoming: Emma Wilson in 3 days! 🎉</div>
  </div>`;
}

// ─── ACCEPT / DECLINE ───────────────────────────────
function acceptFriend(uid) {
  friends.push(uid);
  friendRequests = friendRequests.filter(id => id !== uid);

  // Remove from widget
  const widgetEl = document.getElementById(`freq-${uid}`);
  if (widgetEl) widgetEl.remove();

  // Update badge
  const badge = document.getElementById('friends-badge');
  if (badge) {
    const n = parseInt(badge.textContent) - 1;
    badge.textContent = n;
    if (!n) badge.style.display = 'none';
  }

  showToast(`✅ You and ${getUser(uid).name} are now friends!`);

  addNotification({
    type: 'friend_accepted',
    userId: uid,
    text: `You accepted ${getUser(uid).name}'s friend request`,
    time: 'Just now',
    icon: '✅',
    iconBg: '#F0FDF4',
    unread: false
  });

  renderRightWidgets();
}

function declineFriend(uid) {
  friendRequests = friendRequests.filter(id => id !== uid);

  const widgetEl = document.getElementById(`freq-${uid}`);
  if (widgetEl) {
    widgetEl.style.opacity    = '0';
    widgetEl.style.transition = 'opacity 0.3s';
    setTimeout(() => widgetEl.remove(), 300);
  }

  showToast(`Request from ${getUser(uid).name} declined.`);
}

// ─── SEND FRIEND REQUEST ────────────────────────────
function sendFriendRequest(uid, btn) {
  btn.textContent       = '✓ Request Sent';
  btn.style.background  = 'var(--accent-green)';
  btn.disabled          = true;
  showToast(`✅ Friend request sent to ${getUser(uid).name}!`);
}
