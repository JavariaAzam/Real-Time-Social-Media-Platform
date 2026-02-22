/* ═══════════════════════════════════════════════════════
   feed.js  —  Home Feed & Right-Sidebar Widgets
   Renders the post feed, story bar, friend-request widget,
   trending topics and online-friends widget.
═══════════════════════════════════════════════════════ */

// ─── MAIN FEED ───────────────────────────────────────
function renderFeed() {
  const container = document.getElementById('feed-posts');
  container.innerHTML = posts.map(post => renderPost(post)).join('');
}

// ─── RIGHT SIDEBAR WIDGETS ───────────────────────────
function renderRightWidgets() {
  renderFriendRequestsWidget();
  renderTrendingWidget();
  renderOnlineFriendsWidget();
}

function renderFriendRequestsWidget() {
  const container = document.getElementById('friend-requests-widget');
  if (!container) return;

  if (friendRequests.length === 0) {
    container.innerHTML = '<p style="font-size:0.85rem;color:var(--text-muted);">No pending requests</p>';
    return;
  }

  container.innerHTML = friendRequests.map(uid => {
    const u = getUser(uid);
    return `
    <div class="friend-req" id="freq-${uid}">
      ${avatarHTML(u, 40, '1rem')}
      <div class="friend-req-info">
        <div class="friend-req-name">${u.name}</div>
        <div class="friend-req-mutual">3 mutual friends</div>
      </div>
      <div class="friend-req-btns">
        <button class="btn-accept"  onclick="acceptFriend('${uid}')">✓</button>
        <button class="btn-decline" onclick="declineFriend('${uid}')">✕</button>
      </div>
    </div>`;
  }).join('');
}

function renderTrendingWidget() {
  const trending = [
    { cat: 'Technology', topic: '#AItools',          count: '24.5K posts' },
    { cat: 'Design',     topic: '#UIDesign',          count: '18.2K posts' },
    { cat: 'Startup',    topic: '#BuildInPublic',      count: '15.7K posts' },
    { cat: 'Science',    topic: '#SpaceExploration',   count: '12.1K posts' },
    { cat: 'Dev',        topic: '#OpenSource',         count:  '9.8K posts' },
  ];

  const container = document.getElementById('trending-widget');
  if (!container) return;

  container.innerHTML = trending.map((t, i) => `
  <div class="trending-item" onclick="showPage('explore')">
    <div class="trending-num">${i + 1}</div>
    <div class="trending-info">
      <div class="trending-category">${t.cat}</div>
      <div class="trending-topic">${t.topic}</div>
      <div class="trending-count">${t.count}</div>
    </div>
  </div>`).join('');
}

function renderOnlineFriendsWidget() {
  const onlineCount = friends.filter(uid => getUser(uid).online).length;
  const countEl = document.getElementById('online-count');
  if (countEl) countEl.textContent = `● ${onlineCount} online`;

  const container = document.getElementById('online-friends-widget');
  if (!container) return;

  container.innerHTML = friends.map(uid => {
    const u = getUser(uid);
    return `
    <div class="online-friend" onclick="openChat('${uid}')">
      <div class="online-indicator">
        ${avatarHTML(u, 36, '0.9rem')}
        ${u.online ? '<div class="online-dot"></div>' : ''}
      </div>
      <div class="online-friend-name">${u.name}</div>
    </div>`;
  }).join('');
}
