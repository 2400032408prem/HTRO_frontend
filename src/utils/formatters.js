export function formatDuration(totalSeconds) {
  if (!totalSeconds) return '0';
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  if (m === 0) return `${s}sec`;
  if (s === 0) return `${m}m`;
  return `${m}m ${s}sec`;
}

export function formatLastSession(isoString) {
  if (!isoString) return '-';
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  return `${diffDays} days ago`;
}

export function groupCallsByDate(sessions) {
  const groups = {};
  sessions.forEach((s) => {
    const d = new Date(s.started_at || s.createdAt);
    const day = d.getDate();
    const suffix =
      day % 10 === 1 && day !== 11 ? 'st' :
      day % 10 === 2 && day !== 12 ? 'nd' :
      day % 10 === 3 && day !== 13 ? 'rd' : 'th';
    const label = d.toLocaleDateString('en-US', { month: 'long' }) + ' ' + day + suffix;
    if (!groups[label]) groups[label] = [];
    groups[label].push(s);
  });
  return groups;
}

export function formatCallTime(isoString) {
  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  });
}

export function getInitials(firstName = '', lastName = '') {
  return `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase() || 'U';
}
