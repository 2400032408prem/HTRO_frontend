const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://hintro-mock-api.onrender.com';

async function fetchWithUser(path, userId) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'x-user-id': userId },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const api = {
  getProfile: (userId) => fetchWithUser('/api/auth/profile', userId),
  getDashboard: (userId) => fetchWithUser('/api/auth/dashboard', userId),
  getStats: (userId) => fetchWithUser('/api/call-sessions/stats', userId),
  getCallHistory: (userId, limit = 10) =>
    fetchWithUser(`/api/call-sessions?limit=${limit}`, userId),
};
