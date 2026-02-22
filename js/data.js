/* ═══════════════════════════════════════════════════════
   data.js  —  Application State & Seed Data
   All mutable state lives here. Other modules read/write
   these variables directly (no framework needed).
═══════════════════════════════════════════════════════ */

// ─── CURRENT USER ───────────────────────────────────
let currentUser = {
  id: 'u1',
  name: 'Alex Johnson',
  handle: '@alexj',
  avatar: 'A',
  avatarClass: 'av-blue',
  bio: 'Full-stack developer passionate about building products people love.',
  location: 'San Francisco, CA'
};

// ─── USER DIRECTORY ─────────────────────────────────
let users = [
  { id: 'u1', name: 'Alex Johnson',    handle: '@alexj',   avatar: 'A', avatarClass: 'av-blue',   bio: 'Full-stack developer',       online: true  },
  { id: 'u2', name: 'Sarah Chen',      handle: '@sarahc',  avatar: 'S', avatarClass: 'av-purple', bio: 'UX Designer',                online: true  },
  { id: 'u3', name: 'Marcus Wright',   handle: '@marcusw', avatar: 'M', avatarClass: 'av-green',  bio: 'Photographer & filmmaker',   online: false },
  { id: 'u4', name: 'Priya Patel',     handle: '@priyap',  avatar: 'P', avatarClass: 'av-pink',   bio: 'Product Manager',            online: true  },
  { id: 'u5', name: 'James Rodriguez', handle: '@jamesr',  avatar: 'J', avatarClass: 'av-orange', bio: 'Startup founder',            online: false },
  { id: 'u6', name: 'Emma Wilson',     handle: '@emmaw',   avatar: 'E', avatarClass: 'av-teal',   bio: 'Data scientist',             online: true  },
  { id: 'u7', name: 'Liam Nguyen',     handle: '@liamn',   avatar: 'L', avatarClass: 'av-red',    bio: 'Backend engineer',           online: false },
  { id: 'u8', name: 'Zara Khan',       handle: '@zarak',   avatar: 'Z', avatarClass: 'av-purple', bio: 'Content creator',            online: true  },
];

// ─── SOCIAL GRAPH ────────────────────────────────────
let friendRequests = ['u4', 'u5'];
let friends        = ['u2', 'u3', 'u6'];

// ─── POSTS ───────────────────────────────────────────
let posts = [
  {
    id: 'p1',
    userId: 'u2',
    content: "Just shipped a major UI redesign for our app! After 3 months of user research and iterations, it's finally live. The feedback from users has been incredible 🚀 What do you all think about the importance of user research in product design?",
    feeling: '🎉 Excited',
    privacy: 'public',
    timestamp: '2h ago',
    likes: 47,
    likedBy: [],
    comments: [
      { id: 'c1', userId: 'u3', text: 'Congrats Sarah! The new UI looks amazing!',                   timestamp: '1h ago',  likes: 5 },
      { id: 'c2', userId: 'u6', text: 'User research is so underrated. Glad to see it paying off!',  timestamp: '45m ago', likes: 3 }
    ],
    shares: 8
  },
  {
    id: 'p2',
    userId: 'u3',
    content: "Golden hour in the city last evening. There's something magical about the way light falls on concrete and glass at dusk. 📸",
    media: '🌆',
    mediaType: 'photo',
    privacy: 'public',
    timestamp: '4h ago',
    likes: 124,
    likedBy: [],
    comments: [
      { id: 'c3', userId: 'u8', text: 'Absolutely stunning! What camera do you use?', timestamp: '3h ago', likes: 8 }
    ],
    shares: 23
  },
  {
    id: 'p3',
    userId: 'u5',
    content: "We just closed our seed round! 🎊 $2.5M to build the future of collaborative work. Incredibly grateful for everyone who believed in us from day one. The journey continues...",
    feeling: '🌟 Blessed',
    privacy: 'public',
    timestamp: '6h ago',
    likes: 312,
    likedBy: [],
    comments: [
      { id: 'c4', userId: 'u2', text: "Huge congratulations James! Well deserved 🙌",             timestamp: '5h ago', likes: 12 },
      { id: 'c5', userId: 'u4', text: "This is massive! Can't wait to see what you build!",       timestamp: '4h ago', likes: 9  }
    ],
    shares: 56
  },
  {
    id: 'p4',
    userId: 'u4',
    content: "Hot take: Most product roadmaps are wishful thinking disguised as strategy. Change my mind.",
    privacy: 'public',
    timestamp: '8h ago',
    likes: 89,
    likedBy: [],
    comments: [
      { id: 'c6', userId: 'u1', text: "Ooh strong take! But honestly... not wrong 😂", timestamp: '7h ago', likes: 15 }
    ],
    shares: 34
  },
  {
    id: 'p5',
    userId: 'u6',
    content: "Built a machine learning model that predicts customer churn with 94% accuracy using only 3 features. Sometimes simpler really is better in data science. Thread below 👇",
    privacy: 'public',
    timestamp: '12h ago',
    likes: 203,
    likedBy: [],
    comments: [],
    shares: 78
  }
];

// ─── NOTIFICATIONS ───────────────────────────────────
let notifications = [
  { id: 'n1', type: 'like',    userId: 'u2', text: 'Sarah Chen liked your post',                     time: '5m ago',  unread: true,  icon: '❤️', iconBg: '#FEE2E2' },
  { id: 'n2', type: 'comment', userId: 'u3', text: 'Marcus Wright commented: "Great work!"',         time: '12m ago', unread: true,  icon: '💬', iconBg: '#EFF6FF' },
  { id: 'n3', type: 'friend',  userId: 'u4', text: 'Priya Patel sent you a friend request',          time: '1h ago',  unread: true,  icon: '👤', iconBg: '#F0FDF4' },
  { id: 'n4', type: 'friend',  userId: 'u5', text: 'James Rodriguez sent you a friend request',      time: '2h ago',  unread: true,  icon: '👤', iconBg: '#F0FDF4' },
  { id: 'n5', type: 'mention', userId: 'u8', text: 'Zara Khan mentioned you in a post',              time: '3h ago',  unread: true,  icon: '🏷️', iconBg: '#FEF3C7' },
  { id: 'n6', type: 'like',    userId: 'u6', text: 'Emma Wilson and 14 others liked your photo',     time: '5h ago',  unread: false, icon: '❤️', iconBg: '#FEE2E2' },
  { id: 'n7', type: 'follow',  userId: 'u7', text: 'Liam Nguyen started following you',              time: '1d ago',  unread: false, icon: '➕', iconBg: '#EFF6FF' },
];

// ─── STORIES ─────────────────────────────────────────
let stories = [
  { userId: 'u2', seen: false, emoji: '🌅', text: 'Beautiful sunset today! 🌅',  bg: 'linear-gradient(135deg, #FF6B6B, #FFE66D)' },
  { userId: 'u3', seen: false, emoji: '📷', text: 'New shoot done ✨',            bg: 'linear-gradient(135deg, #4ECDC4, #45B7D1)' },
  { userId: 'u5', seen: true,  emoji: '🎉', text: 'Celebrating!',                 bg: 'linear-gradient(135deg, #667EEA, #764BA2)' },
  { userId: 'u8', seen: false, emoji: '✈️', text: 'Off to Tokyo! 🗾',             bg: 'linear-gradient(135deg, #F093FB, #F5576C)' },
];

// ─── MESSAGES ────────────────────────────────────────
let messages = {
  'u2': [
    { sender: 'u2', text: 'Hey! Did you see the new design I posted? 👀',                      time: '10:24 AM' },
    { sender: 'u1', text: 'Yes! It looks absolutely amazing 🔥 The color palette is spot on',  time: '10:26 AM' },
    { sender: 'u2', text: 'Thank you! It took forever to get the spacing right',               time: '10:27 AM' },
    { sender: 'u1', text: 'Worth it though. Are you presenting it to the team today?',         time: '10:29 AM' },
    { sender: 'u2', text: 'Yes! Wish me luck 🤞',                                              time: '10:30 AM' },
  ],
  'u3': [
    { sender: 'u3', text: "Hey! Would love to collaborate on a project someday", time: 'Yesterday' },
    { sender: 'u1', text: "Absolutely, let's do it!",                            time: 'Yesterday' },
  ],
  'u4': [
    { sender: 'u4', text: 'Did you read my product roadmap post? 😄', time: '2d ago' },
    { sender: 'u1', text: 'Ha! Yes, great take honestly',              time: '2d ago' },
    { sender: 'u4', text: 'The replies were wild 😂',                  time: '2d ago' },
  ],
};

// ─── APP STATE ───────────────────────────────────────
let currentChat  = 'u2';
let selectedFeeling = '';
let postPhotoUrl    = null;
let nextPostId      = 'p6';

// ─── HELPERS ─────────────────────────────────────────
function getUser(id) {
  return users.find(u => u.id === id) || currentUser;
}

function avatarHTML(user, size = 42, fontSize = '1rem') {
  return `<div class="user-avatar ${user.avatarClass}" style="width:${size}px;height:${size}px;font-size:${fontSize};flex-shrink:0;">${user.avatar}</div>`;
}

function randomGradient() {
  const pairs = [
    '#2563EB, #3B82F6', '#8B5CF6, #A78BFA', '#EC4899, #F472B6',
    '#10B981, #34D399', '#F59E0B, #FBBF24', '#EF4444, #F87171',
    '#14B8A6, #2DD4BF'
  ];
  return pairs[Math.floor(Math.random() * pairs.length)];
}
