// Local mock server — no dependencies, run with: node mock-server.js
import http from 'http';

const PORT = 3001;

// ── helpers ──────────────────────────────────────────────────────────────────
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randItem(arr) { return arr[rand(0, arr.length - 1)]; }

function isoAgo(daysAgo, hoursAgo = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(d.getHours() - hoursAgo);
  return d.toISOString();
}

// ── static data ───────────────────────────────────────────────────────────────
const USERS = {
  u1: { _id: 'u1', firstName: 'Alex', lastName: 'Morgan', email: 'alex@example.com', plan: 'free' },
  u2: { _id: 'u2', firstName: 'Jordan', lastName: 'Lee', email: 'jordan@example.com', plan: 'pro' },
};

const CLIENTS = ['Acme Corp', 'Beta Inc', 'Gamma Ltd', 'Delta Co', 'Epsilon LLC'];
const DESCRIPTIONS = [
  'Product Demo Call', 'Sales Discovery', 'Onboarding Session',
  'Quarterly Review', 'Technical Deep Dive', 'Follow-up Call',
];
const PARTICIPANT_NAMES = ['Sarah K.', 'Mike T.', 'Priya S.', 'Tom W.', 'Lisa M.', 'James R.'];

function makeSession(daysAgo, hoursAgo) {
  const names = [randItem(PARTICIPANT_NAMES), randItem(PARTICIPANT_NAMES)];
  return {
    _id: `sess_${Date.now()}_${rand(1000, 9999)}`,
    client: randItem(CLIENTS),
    description: randItem(DESCRIPTIONS),
    started_at: isoAgo(daysAgo, hoursAgo),
    duration: rand(120, 3600),          // seconds
    aiInteractions: rand(1, 15),
    participants: names.map(name => ({ name })),
    status: 'completed',
  };
}

// ── route handlers ────────────────────────────────────────────────────────────
function getProfile(userId) {
  const user = USERS[userId] || USERS.u1;
  return { user };
}

function getDashboard(userId) {
  const user = USERS[userId] || USERS.u1;
  const isEmpty = userId === 'u1';
  return {
    user,
    subscription: {
      plan: user.plan,
      status: 'active',
      renewsAt: isoAgo(-30),
    },
    usage: isEmpty ? {
      kb_files: { used: 0, limit: 1000, percentage: 0 },
      calls: { used: 0, limit: 100, percentage: 0 },
    } : {
      kb_files: { used: rand(200, 800), limit: 1000, percentage: rand(20, 80) },
      calls: { used: rand(20, 80), limit: 100, percentage: rand(20, 80) },
    },
  };
}

function getStats(userId) {
  if (userId === 'u1') {
    return {
      totalSessions: 0,
      averageDuration: 0,
      totalAIInteractions: 0,
      lastSession: null,
    };
  }
  return {
    totalSessions: rand(12, 48),
    averageDuration: rand(600, 2400),   // seconds
    totalAIInteractions: rand(30, 150),
    lastSession: isoAgo(rand(0, 5)),
  };
}

function getCallSessions(userId, limit = 10) {
  if (userId === 'u1') {
    return { callSessions: [], total: 0 };
  }
  const sessions = [];
  // spread across last 5 days
  for (let i = 0; i < Math.min(limit, rand(6, 10)); i++) {
    sessions.push(makeSession(rand(0, 4), rand(0, 8)));
  }
  sessions.sort((a, b) => new Date(b.started_at) - new Date(a.started_at));
  return { callSessions: sessions, total: sessions.length };
}

// ── HTTP server ───────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'x-user-id, content-type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const userId = req.headers['x-user-id'] || 'u1';
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;

  let data;
  if (path === '/health') {
    data = { status: 'ok' };
  } else if (path === '/api/auth/profile') {
    data = getProfile(userId);
  } else if (path === '/api/auth/dashboard') {
    data = getDashboard(userId);
  } else if (path === '/api/call-sessions/stats') {
    data = getStats(userId);
  } else if (path === '/api/call-sessions') {
    const limit = parseInt(url.searchParams.get('limit') || '10', 10);
    data = getCallSessions(userId, limit);
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify(data));
});

server.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}`);
  console.log('  u1 → empty states | u2 → random data');
});
