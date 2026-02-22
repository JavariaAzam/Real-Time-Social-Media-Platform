/* ═══════════════════════════════════════════════════════
   app.js  —  Application Entry Point
   Bootstraps all modules after the user logs in.
   This is the last script loaded (see index.html).
═══════════════════════════════════════════════════════ */

/**
 * initApp()
 * Called by auth.js once a user has signed in.
 * Initialises every page/module in the correct order.
 */
function initApp() {
  // ── Feed ────────────────────────────────────────
  renderFeed();
  renderStories();
  renderRightWidgets();

  // ── Notifications ───────────────────────────────
  renderNotifications();

  // ── Messages ────────────────────────────────────
  renderChats();
  renderMessages('u2');

  // ── Friends ─────────────────────────────────────
  renderFriends('requests');

  // ── Explore ─────────────────────────────────────
  renderExplore();

  // ── Photos ──────────────────────────────────────
  renderPhotos();

  // ── Profile ─────────────────────────────────────
  renderProfilePosts();

  // ── Real-time (WebSocket simulation) ────────────
  simulateWebSocket();
}
