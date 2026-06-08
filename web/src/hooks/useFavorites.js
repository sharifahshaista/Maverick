import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useFavorites = () => {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    if (!currentUser) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    try {
      const records = await pb.collection('favorites').getFullList({
        filter: `user_id = "${currentUser.id}"`,
        $autoCancel: false,
      });
      setFavorites(records);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [currentUser]);

  const addFavorite = async (sportId) => {
    if (!currentUser) return;

    try {
      const record = await pb.collection('favorites').create({
        user_id: currentUser.id,
        sport_id: sportId,
      }, { $autoCancel: false });
      
      setFavorites(prev => [...prev, record]);
      return record;
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  };

  const removeFavorite = async (sportId) => {
    if (!currentUser) return;

    try {
      const favorite = favorites.find(f => f.sport_id === sportId);
      if (favorite) {
        await pb.collection('favorites').delete(favorite.id, { $autoCancel: false });
        setFavorites(prev => prev.filter(f => f.sport_id !== sportId));
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw error;
    }
  };

  const isFavorited = (sportId) => {
    return favorites.some(f => f.sport_id === sportId);
  };

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    isFavorited,
    refetch: fetchFavorites,
  };
};