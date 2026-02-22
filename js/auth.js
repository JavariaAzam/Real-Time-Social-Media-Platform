/* ═══════════════════════════════════════════════════════
   auth.js  —  Authentication (localStorage-backed)
   
   How it works:
   - Signup  → saves {name, handle, avatar, avatarClass, email, password} to localStorage
   - Login   → looks up email in localStorage, checks password, loads profile
   - Logout  → clears the "logged-in session" key (keeps accounts intact)
   - Auto-login → if a session exists from last visit, skip the auth screen
═══════════════════════════════════════════════════════ */

const LS_USERS   = 'ss_users';    // key: all registered accounts
const LS_SESSION = 'ss_session';  // key: currently logged-in email

// ─── BOOT: AUTO-LOGIN IF SESSION EXISTS ─────────────
// Called by a <script> at the bottom of index.html before initApp
function bootAuth() {
  const email = localStorage.getItem(LS_SESSION);
  if (email) {
    const user = getStoredUser(email);
    if (user) {
      applySession(user, false); // false = "returning user" toast
      return;
    }
  }
  // No session — show auth screen
  document.getElementById('auth-screen').classList.add('active');
}

// ─── AUTH TAB SWITCHER ───────────────────────────────
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.querySelector(`[onclick="switchAuthTab('${tab}')"]`).classList.add('active');
  document.getElementById(`${tab}-form`).classList.add('active');
  clearAuthError();
}

// ─── LOGIN ───────────────────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const user = getStoredUser(email);

  if (!user) {
    showAuthError('No account found with that email. Please sign up first.');
    return;
  }
  if (user.password !== password) {
    showAuthError('Incorrect password. Please try again.');
    return;
  }

  localStorage.setItem(LS_SESSION, email);
  applySession(user, false);
}

// ─── SIGN UP ─────────────────────────────────────────
function handleSignup(e) {
  e.preventDefault();
  const fname    = document.getElementById('signup-fname').value.trim();
  const lname    = document.getElementById('signup-lname').value.trim();
  const email    = document.getElementById('signup-email').value.trim().toLowerCase();
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value;

  // Basic validation
  if (!fname || !lname) { showAuthError('Please enter your full name.'); return; }
  if (!email.includes('@')) { showAuthError('Please enter a valid email.'); return; }
  if (password.length < 6) { showAuthError('Password must be at least 6 characters.'); return; }

  // Check if email already registered
  if (getStoredUser(email)) {
    showAuthError('An account with that email already exists. Please sign in.');
    return;
  }

  const handle      = username ? (username.startsWith('@') ? username : '@' + username) : '@' + fname.toLowerCase();
  const avatar      = fname[0].toUpperCase();
  const avatarClasses = ['av-blue', 'av-purple', 'av-pink', 'av-green', 'av-orange', 'av-teal'];
  const avatarClass = avatarClasses[Math.floor(Math.random() * avatarClasses.length)];

  const newUser = {
    id:          'u_' + Date.now(),
    name:        `${fname} ${lname}`,
    handle,
    avatar,
    avatarClass,
    email,
    password,   // plain text — fine for a demo; use bcrypt in production
    bio:         'Hey there! I just joined SocialSphere 👋',
    location:    '',
    joinedDate:  new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  };

  saveStoredUser(newUser);
  localStorage.setItem(LS_SESSION, email);
  applySession(newUser, true); // true = "new user" welcome toast
}

// ─── APPLY SESSION (shared by login + auto-login) ────
function applySession(user, isNew) {
  // Override the default currentUser with the real profile
  currentUser = {
    id:          user.id,
    name:        user.name,
    handle:      user.handle,
    avatar:      user.avatar,
    avatarClass: user.avatarClass,
    bio:         user.bio         || 'SocialSphere member',
    location:    user.location    || '',
    joinedDate:  user.joinedDate  || 'Recently'
  };

  // Also pre-fill the settings page inputs with real data
  const sName = document.getElementById('settings-name');
  const sHandle = document.getElementById('settings-handle');
  if (sName)   sName.value   = currentUser.name;
  if (sHandle) sHandle.value = currentUser.handle;

  updateUserUI();
  clearAuthError();

  document.getElementById('auth-screen').classList.remove('active');
  document.getElementById('app-screen').classList.add('active');

  initApp();

  const greeting = isNew
    ? `🎉 Welcome to SocialSphere, ${currentUser.name.split(' ')[0]}!`
    : `👋 Welcome back, ${currentUser.name.split(' ')[0]}!`;
  setTimeout(() => showToast(greeting), 500);
}

// ─── LOGOUT ──────────────────────────────────────────
function handleLogout() {
  localStorage.removeItem(LS_SESSION); // clear session, keep account data
  document.getElementById('app-screen').classList.remove('active');
  document.getElementById('auth-screen').classList.add('active');

  // Reset login form to blank (not pre-filled with Alex)
  document.getElementById('login-email').value    = '';
  document.getElementById('login-password').value = '';
  clearAuthError();
}

// ─── SAVE SETTINGS (persist back to localStorage) ────
function saveSettings() {
  const name   = document.getElementById('settings-name').value.trim();
  const handle = document.getElementById('settings-handle').value.trim();
  if (!name) { showToast('⚠️ Name cannot be empty'); return; }

  currentUser.name   = name;
  currentUser.handle = handle;
  updateUserUI();

  // Persist changes back to stored account
  const email = localStorage.getItem(LS_SESSION);
  if (email) {
    const user = getStoredUser(email);
    if (user) {
      user.name   = name;
      user.handle = handle;
      saveStoredUser(user);
    }
  }
  showToast('✅ Profile updated and saved!');
}

// ─── LOCALSTORAGE HELPERS ────────────────────────────
function getStoredUser(email) {
  const all = JSON.parse(localStorage.getItem(LS_USERS) || '{}');
  return all[email] || null;
}

function saveStoredUser(user) {
  const all = JSON.parse(localStorage.getItem(LS_USERS) || '{}');
  all[user.email] = user;
  localStorage.setItem(LS_USERS, JSON.stringify(all));
}

// ─── ERROR DISPLAY ───────────────────────────────────
function showAuthError(msg) {
  let el = document.getElementById('auth-error');
  if (!el) {
    el = document.createElement('div');
    el.id = 'auth-error';
    el.style.cssText = `
      background:#FEF2F2;border:1px solid #FECACA;color:#EF4444;
      border-radius:10px;padding:10px 14px;font-size:0.85rem;
      font-weight:500;margin-top:12px;text-align:center;`;
    // Insert before the submit button of whichever form is active
    const activeForm = document.querySelector('.auth-form.active');
    if (activeForm) activeForm.appendChild(el);
  }
  el.textContent = '⚠️ ' + msg;
  el.style.display = 'block';
}

function clearAuthError() {
  const el = document.getElementById('auth-error');
  if (el) el.remove();
}
