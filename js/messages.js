/* ═══════════════════════════════════════════════════════
   messages.js  —  Direct Messaging
   Renders the chat list, individual conversations,
   sending messages and simulating auto-replies.
═══════════════════════════════════════════════════════ */

// ─── RENDER CHAT LIST ───────────────────────────────
function renderChats() {
  const container = document.getElementById('chats-list-items');
  if (!container) return;

  const chatUsers = friends.map(uid => getUser(uid));

  container.innerHTML = chatUsers.map(u => {
    const lastMsg = (messages[u.id] || []).slice(-1)[0];
    const isActive = currentChat === u.id;
    return `
    <div class="chat-item ${isActive ? 'active' : ''}" onclick="openChat('${u.id}')" id="chat-item-${u.id}">
      <div class="online-indicator">
        ${avatarHTML(u, 44, '1.1rem')}
        ${u.online ? '<div class="online-dot"></div>' : ''}
      </div>
      <div class="chat-info">
        <div class="chat-name">${u.name}</div>
        <div class="chat-preview">${lastMsg ? lastMsg.text : 'Start a conversation'}</div>
      </div>
      <div class="chat-meta">
        <div class="chat-time">${lastMsg ? lastMsg.time : ''}</div>
        ${u.id === 'u2' ? '<div class="chat-unread">2</div>' : ''}
      </div>
    </div>`;
  }).join('');
}

// ─── OPEN CHAT ──────────────────────────────────────
function openChat(uid) {
  currentChat = uid;
  if (!messages[uid]) messages[uid] = [];

  // Update active state in list
  document.querySelectorAll('.chat-item').forEach(c => c.classList.remove('active'));
  const ci = document.getElementById(`chat-item-${uid}`);
  if (ci) ci.classList.add('active');

  // Update message header
  const user   = getUser(uid);
  const header = document.getElementById('message-header');
  if (header) {
    header.innerHTML = `
      <div class="online-indicator">
        ${avatarHTML(user, 40, '1rem')}
        ${user.online ? '<div class="online-dot"></div>' : ''}
      </div>
      <div>
        <div class="message-user-name">${user.name}</div>
        <div class="message-status">${user.online ? '● Active now' : '○ Offline'}</div>
      </div>
      <div style="margin-left:auto;display:flex;gap:8px;">
        <button class="topbar-btn" onclick="showToast('📞 Voice call starting...')">📞</button>
        <button class="topbar-btn" onclick="showToast('📹 Video call starting...')">📹</button>
        <button class="topbar-btn">ℹ️</button>
      </div>`;
  }

  renderMessages(uid);
  showPage('messages');
}

// ─── RENDER MESSAGE THREAD ──────────────────────────
function renderMessages(uid) {
  const area = document.getElementById('message-area');
  if (!area) return;

  const msgs = messages[uid] || [];
  area.innerHTML = msgs.map(m => `
  <div class="msg-bubble ${m.sender === 'u1' ? 'sent' : 'received'}">
    <div class="msg-text">${m.text}</div>
    <div class="msg-time">${m.time}</div>
  </div>`).join('');

  area.scrollTop = area.scrollHeight;
}

// ─── SEND MESSAGE ───────────────────────────────────
function sendMessage() {
  const input = document.getElementById('msg-input');
  const text  = input.value.trim();
  if (!text) return;

  const now     = new Date();
  const timeStr = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0') + ' ' +
                  (now.getHours() >= 12 ? 'PM' : 'AM');

  if (!messages[currentChat]) messages[currentChat] = [];
  messages[currentChat].push({ sender: 'u1', text, time: timeStr });
  input.value = '';

  renderMessages(currentChat);
  renderChats();

  // Simulate reply from online users
  const chatUser = getUser(currentChat);
  if (chatUser.online) {
    setTimeout(() => {
      const replies = [
        'That sounds great!', 'Haha yes totally!', "I was thinking the same thing 😄",
        "Let's catch up soon!", '💯 Agreed', 'Really? Tell me more!', '😂 Oh wow',
        "That's amazing news!", 'I love that idea', "Can't wait!"
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      messages[currentChat].push({ sender: currentChat, text: reply, time: timeStr });
      renderMessages(currentChat);
      renderChats();
    }, 1000 + Math.random() * 2000);
  }
}
