/* ═══════════════════════════════════════════════════════
   explore.js  —  Explore / Search Page
   Each filter chip renders its own distinct section.
   The search bar filters people, posts, and groups live.
═══════════════════════════════════════════════════════ */

let currentFilter = 'all';
let currentQuery  = '';

// ─── SEED DATA ───────────────────────────────────────

const exploreGroups = [
  { id: 'g1', name: 'Frontend Devs 🌐',   members: '14.2K', category: 'Technology', emoji: '💻', color: 'linear-gradient(135deg,#2563EB,#7C3AED)' },
  { id: 'g2', name: 'Design Systems',      members:  '8.7K', category: 'Design',     emoji: '🎨', color: 'linear-gradient(135deg,#EC4899,#F59E0B)' },
  { id: 'g3', name: 'AI & ML Builders',    members: '22.1K', category: 'Technology', emoji: '🤖', color: 'linear-gradient(135deg,#10B981,#2563EB)' },
  { id: 'g4', name: 'Startup Founders',    members:  '5.3K', category: 'Business',   emoji: '🚀', color: 'linear-gradient(135deg,#F59E0B,#EF4444)' },
  { id: 'g5', name: 'Open Source Hub',     members: '31.4K', category: 'Dev',        emoji: '🔓', color: 'linear-gradient(135deg,#14B8A6,#3B82F6)' },
  { id: 'g6', name: 'Photography Circle',  members:  '9.8K', category: 'Creative',   emoji: '📸', color: 'linear-gradient(135deg,#8B5CF6,#EC4899)' },
];

const exploreVideos = [
  { id: 'v1', title: 'Build a REST API in 10 min',  author: 'Marcus Wright',   views: '24K', duration: '10:32', thumb: '🎬', color: 'linear-gradient(135deg,#1E293B,#2563EB)', tag: 'Tutorial'  },
  { id: 'v2', title: 'UI Design Tips for 2025',     author: 'Sarah Chen',      views: '18K', duration:  '8:14', thumb: '🎨', color: 'linear-gradient(135deg,#EC4899,#F472B6)', tag: 'Design'    },
  { id: 'v3', title: 'From 0 to $1M ARR',           author: 'James Rodriguez', views: '51K', duration: '22:07', thumb: '💰', color: 'linear-gradient(135deg,#F59E0B,#EF4444)', tag: 'Startup'   },
  { id: 'v4', title: 'Machine Learning Explained',  author: 'Emma Wilson',     views: '39K', duration: '15:45', thumb: '🤖', color: 'linear-gradient(135deg,#10B981,#2563EB)', tag: 'Education' },
  { id: 'v5', title: 'Street Photography in Tokyo', author: 'Marcus Wright',   views: '12K', duration:  '6:22', thumb: '🗾', color: 'linear-gradient(135deg,#8B5CF6,#EC4899)', tag: 'Travel'    },
  { id: 'v6', title: 'CSS Grid vs Flexbox',         author: 'Priya Patel',     views:  '8K', duration:  '9:55', thumb: '🖥️', color: 'linear-gradient(135deg,#4facfe,#00f2fe)', tag: 'Dev'       },
];

const explorePhotos = [
  { emoji: '🌅', bg: 'linear-gradient(135deg,#f093fb,#f5576c)', author: 'Marcus Wright',   likes: 124 },
  { emoji: '🏔️', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', author: 'Zara Khan',       likes:  87 },
  { emoji: '🌸', bg: 'linear-gradient(135deg,#43e97b,#38f9d7)', author: 'Sarah Chen',      likes: 203 },
  { emoji: '🌆', bg: 'linear-gradient(135deg,#667eea,#764ba2)', author: 'Marcus Wright',   likes: 312 },
  { emoji: '🌊', bg: 'linear-gradient(135deg,#30cfd0,#330867)', author: 'Emma Wilson',     likes:  56 },
  { emoji: '🎨', bg: 'linear-gradient(135deg,#fa709a,#fee140)', author: 'Priya Patel',     likes:  91 },
  { emoji: '🌿', bg: 'linear-gradient(135deg,#a8edea,#fed6e3)', author: 'Liam Nguyen',     likes:  44 },
  { emoji: '🎭', bg: 'linear-gradient(135deg,#fccb90,#d57eeb)', author: 'James Rodriguez', likes: 178 },
  { emoji: '🌌', bg: 'linear-gradient(135deg,#fd7943,#c44b4b)', author: 'Zara Khan',       likes: 265 },
];

// ─── ENTRY POINT ─────────────────────────────────────
function renderExplore(filter, query) {
  if (filter !== undefined) currentFilter = filter;
  if (query  !== undefined) currentQuery  = query;

  const container = document.getElementById('explore-content');
  if (!container) return;

  if (currentQuery.trim().length > 0) {
    renderSearchResults(container, currentQuery.trim().toLowerCase());
    return;
  }

  switch (currentFilter) {
    case 'all':    renderAll(container);        break;
    case 'people': renderPeopleTab(container);  break;
    case 'posts':  renderPostsTab(container);   break;
    case 'photos': renderPhotosTab(container);  break;
    case 'videos': renderVideosTab(container);  break;
    case 'groups': renderGroupsTab(container);  break;
    default:       renderAll(container);
  }
}

// ─── ALL ─────────────────────────────────────────────
function renderAll(container) {
  const suggested = users.filter(u => u.id !== 'u1').slice(0, 4);
  const topPosts  = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 2);

  container.innerHTML =
    sectionHeader('👥 People You May Know', 'people') +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px;margin-bottom:32px;">
      ${suggested.map(peopleCard).join('')}
    </div>` +
    sectionHeader('🔥 Trending Posts', 'posts') +
    `<div style="margin-bottom:32px;">${topPosts.map(p => renderPost(p)).join('')}</div>` +
    sectionHeader('🎬 Popular Videos', 'videos') +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin-bottom:32px;">
      ${exploreVideos.slice(0,3).map(videoCard).join('')}
    </div>` +
    sectionHeader('🫂 Suggested Groups', 'groups') +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;">
      ${exploreGroups.slice(0,3).map(groupCard).join('')}
    </div>`;
}

// ─── PEOPLE ──────────────────────────────────────────
function renderPeopleTab(container) {
  const all = users.filter(u => u.id !== 'u1');
  container.innerHTML =
    `<p style="margin-bottom:16px;font-size:0.88rem;color:var(--text-muted);">${all.length} people found</p>` +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;">
      ${all.map(peopleCard).join('')}
    </div>`;
}

// ─── POSTS ───────────────────────────────────────────
function renderPostsTab(container) {
  const sorted = [...posts].sort((a, b) => b.likes - a.likes);
  container.innerHTML =
    `<p style="margin-bottom:16px;font-size:0.88rem;color:var(--text-muted);">${sorted.length} posts</p>` +
    sorted.map(p => renderPost(p)).join('');
}

// ─── PHOTOS ──────────────────────────────────────────
function renderPhotosTab(container) {
  container.innerHTML =
    `<p style="margin-bottom:16px;font-size:0.88rem;color:var(--text-muted);">${explorePhotos.length} photos</p>` +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;">
      ${explorePhotos.map(p => `
      <div style="border-radius:14px;overflow:hidden;background:var(--bg-card);
        border:1px solid var(--border);cursor:pointer;transition:var(--transition);"
        onmouseenter="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-md)'"
        onmouseleave="this.style.transform='';this.style.boxShadow=''"
        onclick="showToast('🖼️ Opening photo...')">
        <div style="height:190px;background:${p.bg};display:flex;align-items:center;justify-content:center;font-size:3.5rem;">${p.emoji}</div>
        <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);">${p.author}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">❤️ ${p.likes}</span>
        </div>
      </div>`).join('')}
    </div>`;
}

// ─── VIDEOS ──────────────────────────────────────────
function renderVideosTab(container) {
  container.innerHTML =
    `<p style="margin-bottom:16px;font-size:0.88rem;color:var(--text-muted);">${exploreVideos.length} videos</p>` +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px;">
      ${exploreVideos.map(videoCard).join('')}
    </div>`;
}

// ─── GROUPS ──────────────────────────────────────────
function renderGroupsTab(container) {
  container.innerHTML =
    `<p style="margin-bottom:16px;font-size:0.88rem;color:var(--text-muted);">${exploreGroups.length} groups</p>` +
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px;">
      ${exploreGroups.map(groupCard).join('')}
    </div>`;
}

// ─── SEARCH RESULTS ──────────────────────────────────
function renderSearchResults(container, q) {
  const mUsers  = users.filter(u => u.id !== 'u1' && (u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q) || u.bio.toLowerCase().includes(q)));
  const mPosts  = posts.filter(p => p.content.toLowerCase().includes(q));
  const mVideos = exploreVideos.filter(v => v.title.toLowerCase().includes(q) || v.author.toLowerCase().includes(q) || v.tag.toLowerCase().includes(q));
  const mGroups = exploreGroups.filter(g => g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q));
  const total   = mUsers.length + mPosts.length + mVideos.length + mGroups.length;

  if (total === 0) {
    container.innerHTML = `
    <div style="text-align:center;padding:60px 20px;">
      <div style="font-size:3.5rem;margin-bottom:16px;">🔍</div>
      <div style="font-family:'Clash Display',sans-serif;font-size:1.3rem;font-weight:700;margin-bottom:8px;">No results for "${q}"</div>
      <div style="color:var(--text-muted);">Try different keywords or browse the filters above</div>
    </div>`;
    return;
  }

  let html = `<div style="margin-bottom:20px;padding:12px 16px;background:var(--brand-blue-soft);
    border:1px solid var(--brand-blue-light);border-radius:12px;font-size:0.9rem;
    color:var(--brand-blue);font-weight:500;">
    🔍 <strong>${total}</strong> result${total !== 1 ? 's' : ''} for "<strong>${q}</strong>"
  </div>`;

  if (mUsers.length)  html += sectionHeader(`👥 People (${mUsers.length})`, 'people')  + `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px;margin-bottom:28px;">${mUsers.map(peopleCard).join('')}</div>`;
  if (mPosts.length)  html += sectionHeader(`📝 Posts (${mPosts.length})`, 'posts')    + `<div style="margin-bottom:28px;">${mPosts.map(p => renderPost(p)).join('')}</div>`;
  if (mVideos.length) html += sectionHeader(`🎬 Videos (${mVideos.length})`, 'videos') + `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;margin-bottom:28px;">${mVideos.map(videoCard).join('')}</div>`;
  if (mGroups.length) html += sectionHeader(`🫂 Groups (${mGroups.length})`, 'groups') + `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;">${mGroups.map(groupCard).join('')}</div>`;

  container.innerHTML = html;
}

// ─── CARD BUILDERS ───────────────────────────────────

function sectionHeader(title, filter) {
  return `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
    <div style="font-family:'Clash Display',sans-serif;font-size:1rem;font-weight:700;">${title}</div>
    <button onclick="setFilter('${filter}')" style="font-size:0.8rem;color:var(--brand-blue);background:none;border:none;cursor:pointer;font-weight:600;font-family:'Satoshi',sans-serif;">See all →</button>
  </div>`;
}

function peopleCard(u) {
  const isFriend = friends.includes(u.id);
  return `
  <div class="card" style="padding:20px;text-align:center;transition:var(--transition);"
    onmouseenter="this.style.transform='translateY(-2px)';this.style.boxShadow='var(--shadow-md)'"
    onmouseleave="this.style.transform='';this.style.boxShadow=''">
    <div class="user-avatar ${u.avatarClass}" style="width:60px;height:60px;font-size:1.5rem;margin:0 auto 10px;">${u.avatar}</div>
    <div style="font-weight:700;font-size:0.9rem;margin-bottom:2px;">${u.name}</div>
    <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">${u.handle}</div>
    <div style="font-size:0.72rem;color:var(--text-secondary);margin-bottom:12px;line-height:1.4;">${u.bio}</div>
    ${isFriend
      ? `<button class="btn-outline" style="width:100%;padding:7px;font-size:0.8rem;" onclick="openChat('${u.id}')">💬 Message</button>`
      : `<button id="explore-add-${u.id}" class="btn-blue" style="width:100%;padding:7px;font-size:0.8rem;" onclick="sendFriendRequestExplore('${u.id}')">➕ Add Friend</button>`}
  </div>`;
}

function videoCard(v) {
  return `
  <div style="border-radius:14px;overflow:hidden;background:var(--bg-card);border:1px solid var(--border);
    box-shadow:var(--shadow-sm);cursor:pointer;transition:var(--transition);"
    onmouseenter="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-md)'"
    onmouseleave="this.style.transform='';this.style.boxShadow='var(--shadow-sm)'"
    onclick="showToast('▶️ Playing: ${v.title.replace(/'/g,"\\'")}')">
    <div style="height:150px;background:${v.color};display:flex;align-items:center;justify-content:center;position:relative;">
      <div style="font-size:2.8rem;">${v.thumb}</div>
      <div style="position:absolute;bottom:8px;right:10px;background:rgba(0,0,0,0.75);color:#fff;font-size:0.7rem;padding:2px 7px;border-radius:5px;font-weight:600;">${v.duration}</div>
      <div style="position:absolute;top:8px;left:10px;background:var(--brand-blue);color:#fff;font-size:0.65rem;padding:2px 8px;border-radius:5px;font-weight:700;letter-spacing:0.3px;">${v.tag}</div>
    </div>
    <div style="padding:12px 14px;">
      <div style="font-weight:700;font-size:0.88rem;margin-bottom:5px;">${v.title}</div>
      <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-muted);">
        <span>${v.author}</span>
        <span>👁 ${v.views} views</span>
      </div>
    </div>
  </div>`;
}

function groupCard(g) {
  return `
  <div style="border-radius:14px;overflow:hidden;background:var(--bg-card);border:1px solid var(--border);
    box-shadow:var(--shadow-sm);transition:var(--transition);"
    onmouseenter="this.style.transform='translateY(-2px)';this.style.boxShadow='var(--shadow-md)'"
    onmouseleave="this.style.transform='';this.style.boxShadow='var(--shadow-sm)'">
    <div style="height:80px;background:${g.color};display:flex;align-items:center;justify-content:center;font-size:2.4rem;">${g.emoji}</div>
    <div style="padding:14px 16px;">
      <div style="font-weight:700;font-size:0.92rem;margin-bottom:4px;">${g.name}</div>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:12px;">
        <span style="background:var(--brand-blue-soft);color:var(--brand-blue);padding:2px 8px;border-radius:20px;font-weight:600;font-size:0.7rem;">${g.category}</span>
        &nbsp;· ${g.members} members
      </div>
      <button id="join-${g.id}" class="btn-blue" style="width:100%;padding:8px;font-size:0.82rem;"
        onclick="joinGroup('${g.id}','${g.name.replace(/'/g,"\\'")}')">➕ Join Group</button>
    </div>
  </div>`;
}

// ─── FILTER CHIP HANDLER ─────────────────────────────
function toggleFilter(btn, filterName) {
  document.querySelectorAll('.search-filters .filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  currentQuery = '';
  const si = document.getElementById('global-search');
  if (si) si.value = '';
  renderExplore(filterName);
}

function setFilter(filterName) {
  const map = { all:0, people:1, posts:2, photos:3, videos:4, groups:5 };
  const chips = document.querySelectorAll('.search-filters .filter-chip');
  chips.forEach((c, i) => c.classList.toggle('active', i === (map[filterName] ?? 0)));
  currentQuery = '';
  renderExplore(filterName);
}

// ─── SEARCH ──────────────────────────────────────────
function handleSearch(val) {
  showPage('explore');
  currentQuery = val;
  // reset chips to All
  document.querySelectorAll('.search-filters .filter-chip').forEach((c, i) => c.classList.toggle('active', i === 0));
  renderExplore('all', val);
}

// ─── ACTIONS ─────────────────────────────────────────
function sendFriendRequestExplore(uid) {
  const btn = document.getElementById('explore-add-' + uid);
  if (!btn) return;
  btn.textContent      = '✓ Request Sent';
  btn.style.background = 'var(--accent-green)';
  btn.disabled         = true;
  showToast('✅ Friend request sent to ' + getUser(uid).name + '!');
}

function joinGroup(id, name) {
  const btn = document.getElementById('join-' + id);
  if (!btn) return;
  btn.textContent      = '✓ Joined';
  btn.style.background = 'var(--accent-green)';
  btn.disabled         = true;
  showToast('🎉 You joined "' + name + '"!');
}
