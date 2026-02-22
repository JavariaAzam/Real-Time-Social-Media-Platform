/* ═══════════════════════════════════════════════════════
   websocket.js  —  Simulated WebSocket / Real-time Layer
   In production this would connect to a real WS server
   (e.g. ws://api.socialsphere.io/ws).  For this demo we
   schedule timed events that mimic server-pushed messages.
═══════════════════════════════════════════════════════ */

/**
 * Boot the WebSocket simulation.
 * Called once from app.js after init.
 */
function simulateWebSocket() {
  console.log('[WS] WebSocket connection established — ws://api.socialsphere.io/ws');

  // ─── SCRIPTED EVENTS ────────────────────────────
  const events = [
    {
      delay: 8000,
      fn: () => {
        showToast('🔔 Sarah Chen liked your post!');
        addNotification({
          type: 'like', userId: 'u2',
          text: 'Sarah Chen liked your recent post',
          time: 'Just now', icon: '❤️', iconBg: '#FEE2E2', unread: true
        });
      }
    },
    {
      delay: 15000,
      fn: () => {
        showToast('💬 Marcus Wright: "Great work on the UI!"', 4000);
        addNotification({
          type: 'comment', userId: 'u3',
          text: 'Marcus Wright commented on your post',
          time: 'Just now', icon: '💬', iconBg: '#EFF6FF', unread: true
        });
      }
    },
    {
      delay: 22000,
      fn: () => wsInjectLivePost()
    },
    {
      delay: 30000,
      fn: () => {
        // Simulate a new friend request arriving
        if (!friendRequests.includes('u6')) {
          friendRequests.push('u6');
          const badge = document.getElementById('friends-badge');
          if (badge) {
            badge.textContent = parseInt(badge.textContent) + 1;
            badge.style.display = '';
          }
          showToast('👤 Emma Wilson sent you a friend request!');
          addNotification({
            type: 'friend', userId: 'u6',
            text: 'Emma Wilson sent you a friend request',
            time: 'Just now', icon: '👤', iconBg: '#F0FDF4', unread: true
          });
          renderRightWidgets();
        }
      }
    },
    {
      delay: 40000,
      fn: () => showToast('🎉 Your post hit 50 likes!')
    },
    {
      delay: 50000,
      fn: () => wsSimulateTyping()
    }
  ];

  events.forEach(({ delay, fn }) => setTimeout(fn, delay));

  // ─── PERIODIC "NEW CONTENT" NOTIFICATION ────────
  setTimeout(() => {
    setInterval(() => {
      const postUser = users[Math.floor(Math.random() * (users.length - 1)) + 1];
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className   = 'toast';
      toast.style.background = 'linear-gradient(135deg, #1E293B, #334155)';
      toast.style.cursor = 'pointer';
      toast.innerHTML = `
        🔄 New post from <strong style="margin:0 4px;">${postUser.name}</strong>
        <button onclick="event.stopPropagation();this.closest('.toast').remove();scrollToTop();"
          style="margin-left:6px;background:var(--brand-blue);border:none;color:#fff;
                 padding:3px 10px;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:600;">
          View
        </button>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity    = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
      }, 6000);
    }, 45000);
  }, 25000);
}

// ─── INJECT LIVE POST ───────────────────────────────
function wsInjectLivePost() {
  const liveUsers = [users[1], users[2], users[4]];
  const u         = liveUsers[Math.floor(Math.random() * liveUsers.length)];
  const contents  = [
    "Just had an amazing breakthrough on this project! The architecture finally clicked ✨",
    "Productivity tip: Time-block your calendar for deep work. Changed my life. 🧠",
    "Reading old code I wrote 2 years ago is like reading a diary from my awkward phase 😂",
    "The best time to start something is yesterday. The second best time is now. 💪"
  ];

  const newPost = {
    id: 'ws-' + Date.now(),
    userId: u.id,
    content: contents[Math.floor(Math.random() * contents.length)],
    privacy: 'public',
    timestamp: 'Just now',
    likes: Math.floor(Math.random() * 20),
    likedBy: [],
    comments: [],
    shares: Math.floor(Math.random() * 5)
  };

  posts.unshift(newPost);

  const feedPosts = document.getElementById('feed-posts');
  if (feedPosts) {
    const div = document.createElement('div');
    div.innerHTML = renderPost(newPost);
    feedPosts.insertBefore(div.firstElementChild, feedPosts.firstElementChild);
  }

  showToast(`🆕 New post from ${u.name}`, 4000);
}

// ─── SIMULATE TYPING INDICATOR ──────────────────────
function wsSimulateTyping() {
  if (currentChat !== 'u2') return;
  showToast('⌨️ Sarah Chen is typing...', 2500);
  setTimeout(() => {
    messages['u2'].push({ sender: 'u2', text: 'Hey! What have you been up to? 😊', time: 'Now' });
    renderMessages('u2');
    renderChats();
  }, 3000);
}
