import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useSportsTried = () => {
  const { currentUser } = useAuth();
  const [sportsTried, setSportsTried] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSportsTried = async () => {
    if (!currentUser) {
      setSportsTried([]);
      setLoading(false);
      return;
    }

    try {
      const records = await pb.collection('sports_tried').getFullList({
        filter: `user_id = "${currentUser.id}"`,
        sort: '-date_tried',
        $autoCancel: false,
      });
      setSportsTried(records);
    } catch (error) {
      console.error('Error fetching sports tried:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSportsTried();
  }, [currentUser]);

  const addSportTried = async (sportId, data) => {
    if (!currentUser) return;

    try {
      const record = await pb.collection('sports_tried').create({
        user_id: currentUser.id,
        sport_id: sportId,
        ...data,
      }, { $autoCancel: false });
      
      setSportsTried(prev => [record, ...prev]);
      return record;
    } catch (error) {
      console.error('Error adding sport tried:', error);
      throw error;
    }
  };

  const updateRating = async (recordId, rating, review, tips) => {
    try {
      const record = await pb.collection('sports_tried').update(recordId, {
        rating,
        review,
        tips,
      }, { $autoCancel: false });
      
      setSportsTried(prev => prev.map(s => s.id === recordId ? record : s));
      return record;
    } catch (error) {
      console.error('Error updating rating:', error);
      throw error;
    }
  };

  const hasTried = (sportId) => {
    return sportsTried.some(s => s.sport_id === sportId);
  };

  return {
    sportsTried,
    loading,
    addSportTried,
    updateRating,
    hasTried,
    refetch: fetchSportsTried,
  };
};