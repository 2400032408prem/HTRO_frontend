import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

export function useDashboard(userId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashboard, stats, calls] = await Promise.all([
        api.getDashboard(userId),
        api.getStats(userId),
        api.getCallHistory(userId, 10),
      ]);
      setData({ dashboard, stats, calls });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  return { data, loading, error, refetch: load };
}
