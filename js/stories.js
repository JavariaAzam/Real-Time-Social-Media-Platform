/* ═══════════════════════════════════════════════════════
   stories.js  —  Stories Bar & Story Viewer
═══════════════════════════════════════════════════════ */

let storyAutoCloseTimer = null;

// ─── RENDER STORIES BAR ─────────────────────────────
function renderStories() {
  const container = document.getElementById('stories-container');
  if (!container) return;

  container.innerHTML = stories.map(s => {
    const user = getUser(s.userId);
    return `
    <div class="story" onclick="viewStory('${s.userId}')">
      <div class="story-ring ${s.seen ? 'seen' : ''}">
        <div class="story-avatar-wrap">
          <div class="user-avatar ${user.avatarClass}" style="width:100%;height:100%;font-size:1rem;">${user.avatar}</div>
        </div>
      </div>
      <span class="story-name">${user.name.split(' ')[0]}</span>
    </div>`;
  }).join('');
}

// ─── OPEN STORY VIEWER ──────────────────────────────
function viewStory(userId) {
  const story = stories.find(s => s.userId === userId);
  const user  = getUser(userId);
  if (!story) return;

  // Mark as seen
  story.seen = true;

  // Populate modal
  const bgEl   = document.getElementById('story-bg');
  const textEl = document.getElementById('story-text');

  bgEl.style.background = story.bg;
  bgEl.innerHTML        = `<span style="font-size:5rem;">${story.emoji}</span>`;
  textEl.textContent    = story.text;

  // Update user info in modal
  const infoEl = document.querySelector('#story-modal-content .story-user-info');
  if (infoEl) {
    infoEl.innerHTML = `
      ${avatarHTML(user, 36, '0.9rem')}
      <span style="color:#fff;font-weight:600;font-size:0.9rem;">${user.name}</span>
      <span style="color:rgba(255,255,255,0.6);font-size:0.78rem;">Just now</span>`;
  }

  // Reset progress animation by cloning the bar
  const progFill = document.querySelector('.story-prog-fill');
  if (progFill) {
    const clone = progFill.cloneNode(true);
    progFill.parentNode.replaceChild(clone, progFill);
  }

  // Show modal
  document.getElementById('story-modal-overlay').classList.add('active');

  // Auto-close after 5 s
  clearTimeout(storyAutoCloseTimer);
  storyAutoCloseTimer = setTimeout(closeStoryModal, 5000);

  // Refresh story rings
  renderStories();
}

// ─── CLOSE STORY VIEWER ─────────────────────────────
function closeStoryModal() {
  clearTimeout(storyAutoCloseTimer);
  document.getElementById('story-modal-overlay').classList.remove('active');
}
