/* ═══════════════════════════════════════════════════════
   posts.js  —  Post Rendering, Interactions & Creation
   Covers: renderPost(), likes, reactions, comments,
           share/save, post modal (create post flow).
═══════════════════════════════════════════════════════ */

const REACTIONS = ['❤️', '👍', '😂', '😮', '😢', '🔥'];

// ─── RENDER SINGLE POST ─────────────────────────────
function renderPost(post) {
  const user    = getUser(post.userId);
  const isLiked = post.likedBy.includes('u1');

  return `
  <div class="post-card" id="post-${post.id}">
    <div class="post-header">
      ${avatarHTML(user, 44, '1.1rem')}
      <div class="post-user-info">
        <div class="post-user-name" onclick="showPage('profile')">${user.name}</div>
        <div class="post-meta">
          ${post.timestamp} ·
          ${post.privacy === 'public' ? '🌍' : post.privacy === 'friends' ? '👥' : '🔒'}
          ${post.feeling ? `<span class="post-feeling"> · feeling ${post.feeling}</span>` : ''}
        </div>
      </div>
      <button class="post-menu" onclick="showPostMenu('${post.id}')">⋯</button>
    </div>

    <div class="post-body">
      <div class="post-text">${post.content}</div>
      ${post.media
        ? `<div class="post-media">
             <div style="background:${getMediaBg(post.media)};height:300px;display:flex;align-items:center;justify-content:center;font-size:5rem;">
               ${post.media}
             </div>
           </div>`
        : ''}
    </div>

    <div class="post-stats">
      <div style="display:flex;align-items:center;gap:4px;">
        <div class="post-reactions">
          ${REACTIONS.slice(0, 3).map(r => `<span class="post-reaction-icon">${r}</span>`).join('')}
        </div>
        <span>${post.likes} reactions</span>
      </div>
      <div style="display:flex;gap:12px;">
        <span onclick="toggleComments('${post.id}')" style="cursor:pointer;">
          ${post.comments.length} comment${post.comments.length !== 1 ? 's' : ''}
        </span>
        <span>${post.shares} shares</span>
      </div>
    </div>

    <div class="post-actions">
      <div class="post-action-wrap">
        <button class="post-action ${isLiked ? 'liked' : ''}" id="like-btn-${post.id}"
          onmouseenter="showReactions('${post.id}')"
          onmouseleave="hideReactions('${post.id}')"
          onclick="toggleLike('${post.id}')">
          ${isLiked ? '❤️' : '🤍'} Like
        </button>
        <div class="reaction-picker" id="reactions-${post.id}"
          onmouseenter="showReactions('${post.id}')"
          onmouseleave="hideReactions('${post.id}')">
          ${REACTIONS.map(r => `<span class="reaction-emoji" onclick="reactToPost('${post.id}','${r}')">${r}</span>`).join('')}
        </div>
      </div>
      <button class="post-action" onclick="toggleComments('${post.id}')">💬 Comment</button>
      <button class="post-action" onclick="sharePost('${post.id}')">🔗 Share</button>
      <button class="post-action" onclick="savePost('${post.id}')">🔖 Save</button>
    </div>

    <div class="comments-section" id="comments-${post.id}">
      ${post.comments.map(c => renderComment(c)).join('')}
      <div class="comment-input-wrap">
        ${avatarHTML(currentUser, 34, '0.9rem')}
        <input class="comment-input" type="text" placeholder="Write a comment..."
          id="comment-input-${post.id}"
          onkeydown="if(event.key==='Enter')addComment('${post.id}')">
        <button class="comment-submit" onclick="addComment('${post.id}')">➤</button>
      </div>
    </div>
  </div>`;
}

// ─── RENDER COMMENT ─────────────────────────────────
function renderComment(comment) {
  const user = getUser(comment.userId);
  return `
  <div class="comment">
    ${avatarHTML(user, 34, '0.9rem')}
    <div>
      <div class="comment-bubble">
        <div class="comment-author">${user.name}</div>
        <div class="comment-text">${comment.text}</div>
      </div>
      <div class="comment-footer">
        <span class="comment-action">Like (${comment.likes})</span>
        <span class="comment-action">Reply</span>
        <span>${comment.timestamp}</span>
      </div>
    </div>
  </div>`;
}

// ─── MEDIA BACKGROUND ───────────────────────────────
function getMediaBg(emoji) {
  const bgs = {
    '🌆': 'linear-gradient(135deg, #667eea, #764ba2)',
    '🌅': 'linear-gradient(135deg, #f093fb, #f5576c)',
    '🎉': 'linear-gradient(135deg, #4facfe, #00f2fe)',
    '📷': 'linear-gradient(135deg, #43e97b, #38f9d7)',
  };
  return bgs[emoji] || 'linear-gradient(135deg, #a8edea, #fed6e3)';
}

// ─── LIKE / REACTION ────────────────────────────────
function toggleLike(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;

  const idx = post.likedBy.indexOf('u1');
  if (idx === -1) {
    post.likedBy.push('u1');
    post.likes++;
  } else {
    post.likedBy.splice(idx, 1);
    post.likes--;
  }

  const isLiked = post.likedBy.includes('u1');
  const btn = document.getElementById(`like-btn-${postId}`);
  if (btn) {
    btn.className = `post-action ${isLiked ? 'liked' : ''}`;
    btn.innerHTML = `${isLiked ? '❤️' : '🤍'} Like`;
  }
  const statsEl = document.querySelector(`#post-${postId} .post-stats span`);
  if (statsEl) statsEl.textContent = `${post.likes} reactions`;
}

function reactToPost(postId, emoji) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  if (!post.likedBy.includes('u1')) {
    post.likedBy.push('u1');
    post.likes++;
  }
  const btn = document.getElementById(`like-btn-${postId}`);
  if (btn) { btn.className = 'post-action liked'; btn.innerHTML = `${emoji} Like`; }
  hideReactions(postId);
}

// ─── REACTION PICKER HOVER ──────────────────────────
let reactionTimeout = {};

function showReactions(postId) {
  clearTimeout(reactionTimeout[postId]);
  const el = document.getElementById(`reactions-${postId}`);
  if (el) el.classList.add('show');
}

function hideReactions(postId) {
  reactionTimeout[postId] = setTimeout(() => {
    const el = document.getElementById(`reactions-${postId}`);
    if (el) el.classList.remove('show');
  }, 300);
}

// ─── COMMENTS ───────────────────────────────────────
function toggleComments(postId) {
  const section = document.getElementById(`comments-${postId}`);
  section.classList.toggle('open');
  if (section.classList.contains('open')) {
    document.getElementById(`comment-input-${postId}`).focus();
  }
}

function addComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  const text  = input.value.trim();
  if (!text) return;

  const post = posts.find(p => p.id === postId);
  if (!post) return;

  const newComment = {
    id: 'c' + Date.now(),
    userId: 'u1',
    text,
    timestamp: 'Just now',
    likes: 0
  };

  post.comments.push(newComment);
  input.value = '';

  const section   = document.getElementById(`comments-${postId}`);
  const inputWrap = section.querySelector('.comment-input-wrap');
  const div       = document.createElement('div');
  div.innerHTML   = renderComment(newComment);
  section.insertBefore(div.firstElementChild, inputWrap);

  const statsEl = document.querySelector(`#post-${postId} .post-stats div:last-child span:first-child`);
  if (statsEl) statsEl.textContent = `${post.comments.length} comments`;
}

// ─── SHARE / SAVE / MENU ────────────────────────────
function sharePost(postId) {
  const post = posts.find(p => p.id === postId);
  if (post) { post.shares++; }
  showToast('🔗 Post shared to your timeline!');
}

function savePost() { showToast('🔖 Post saved to your collection!'); }

function showPostMenu() { showToast('Post options: Edit · Delete · Report · Hide'); }

// ─── POST MODAL ─────────────────────────────────────
function openPostModal(type) {
  document.getElementById('post-modal-overlay').classList.add('active');
  document.getElementById('post-content').focus();

  if (type === 'photo')   triggerImageUpload();
  if (type === 'feeling') document.getElementById('feeling-select').style.display = 'block';
  if (type === 'video')   showToast('🎥 Video upload coming soon!');
  if (type === 'live')    { showToast('📺 Going Live feature coming soon!'); closePostModal(); }
}

function closePostModal() {
  document.getElementById('post-modal-overlay').classList.remove('active');
  document.getElementById('post-content').value = '';
  document.getElementById('feeling-select').style.display = 'none';
  document.getElementById('media-preview').style.display  = 'none';
  selectedFeeling = '';
  postPhotoUrl    = null;
}

// ─── IMAGE UPLOAD ───────────────────────────────────
function triggerImageUpload() {
  document.getElementById('image-upload').click();
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    postPhotoUrl = e.target.result;
    document.getElementById('preview-img').src = postPhotoUrl;
    document.getElementById('media-preview').style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function removeMedia() {
  document.getElementById('media-preview').style.display = 'none';
  postPhotoUrl = null;
}

// ─── FEELING PICKER ─────────────────────────────────
function toggleFeeling() {
  const el = document.getElementById('feeling-select');
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function selectFeeling(feeling) {
  selectedFeeling = feeling;
  document.getElementById('feeling-select').style.display = 'none';
  showToast(`${feeling} selected`);
}

// ─── SUBMIT POST ────────────────────────────────────
function submitPost() {
  const content = document.getElementById('post-content').value.trim();
  if (!content && !postPhotoUrl) { showToast('⚠️ Please write something first!'); return; }

  const privacy = document.getElementById('post-privacy').value;
  const newPost = {
    id: nextPostId++,
    userId: 'u1',
    content: content || '📷 Shared a photo',
    feeling: selectedFeeling,
    privacy,
    timestamp: 'Just now',
    likes: 0,
    likedBy: [],
    comments: [],
    shares: 0
  };

  if (postPhotoUrl) { newPost.media = postPhotoUrl; newPost.mediaType = 'photo'; }

  posts.unshift(newPost);
  closePostModal();

  const feedPosts = document.getElementById('feed-posts');
  const div = document.createElement('div');
  div.innerHTML = renderPost(newPost);
  feedPosts.insertBefore(div.firstElementChild, feedPosts.firstElementChild);

  showToast('✅ Post published!');

  const count = document.getElementById('profile-posts-count');
  if (count) count.textContent = parseInt(count.textContent) + 1;
}

// ─── PROFILE POSTS ──────────────────────────────────
function renderProfilePosts() {
  const myPosts  = posts.filter(p => p.userId === 'u1');
  const container = document.getElementById('profile-posts');
  if (!container) return;

  if (myPosts.length === 0) {
    container.innerHTML = `
    <div class="card" style="padding:40px;text-align:center;">
      <div style="font-size:3rem;margin-bottom:12px;">📝</div>
      <div style="font-family:Clash Display,sans-serif;font-size:1.1rem;font-weight:600;">No Posts Yet</div>
      <div style="color:var(--text-muted);margin-top:6px;">Share something with your friends!</div>
      <button class="btn-blue" style="margin-top:16px;padding:10px 24px;" onclick="openPostModal()">Create Post</button>
    </div>`;
  } else {
    container.innerHTML = myPosts.map(p => renderPost(p)).join('');
  }
}

// ─── PHOTOS PAGE ────────────────────────────────────
function renderPhotos() {
  const photoEmojis = ['🌅','🌆','🏔️','🌊','🌸','🎨','🌿','🎭','🌌','🏙️','🦋','🎪','🌺','⛰️','🎑'];
  const colors = [
    'linear-gradient(135deg,#667eea 0%,#764ba2)',
    'linear-gradient(135deg,#f093fb 0%,#f5576c)',
    'linear-gradient(135deg,#4facfe 0%,#00f2fe)',
    'linear-gradient(135deg,#43e97b 0%,#38f9d7)',
    'linear-gradient(135deg,#fa709a 0%,#fee140)',
    'linear-gradient(135deg,#a18cd1 0%,#fbc2eb)',
    'linear-gradient(135deg,#fccb90 0%,#d57eeb)',
    'linear-gradient(135deg,#a1c4fd 0%,#c2e9fb)',
    'linear-gradient(135deg,#fd7943 0%,#c44b4b)',
    'linear-gradient(135deg,#0fd850 0%,#f9f047)',
    'linear-gradient(135deg,#30cfd0 0%,#330867)',
    'linear-gradient(135deg,#a8edea 0%,#fed6e3)',
  ];

  const grid = document.getElementById('photos-grid');
  if (!grid) return;

  grid.innerHTML = photoEmojis.map((emoji, i) => `
  <div style="aspect-ratio:1;background:${colors[i % colors.length]};border-radius:8px;
    display:flex;align-items:center;justify-content:center;font-size:2.5rem;
    cursor:pointer;transition:transform 0.2s;"
    onmouseenter="this.style.transform='scale(1.03)'"
    onmouseleave="this.style.transform=''"
    onclick="showToast('🖼️ Opening photo...')">
    ${emoji}
  </div>`).join('');
}
