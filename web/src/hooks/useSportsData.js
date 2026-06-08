import { useState, useEffect } from 'react';
import sportsData from '@/data/sports_locations.json';

/**
 * Hook to load sports from local data file
 * Falls back to PocketBase if needed, but prefers local data
 */
export const useSportsData = () => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSports = async () => {
      try {
        setLoading(true);
        // Use local JSON data
        setSports(sportsData);
        setError(null);
      } catch (err) {
        console.error('Error loading sports data:', err);
        setError(err.message);
        setSports([]);
      } finally {
        setLoading(false);
      }
    };

    loadSports();
  }, []);

  return {
    sports,
    loading,
    error,
    refetch: () => window.location.reload(),
  };
};
