const STORAGE_KEY = 'hintro_feedbacks';

export function saveFeedback(feedback) {
  const existing = getFeedbacks();
  existing.push({ ...feedback, id: Date.now(), createdAt: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function getFeedbacks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function clearFeedbacks() {
  localStorage.removeItem(STORAGE_KEY);
}
