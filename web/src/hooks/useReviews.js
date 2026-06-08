import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useReviews = (sportId) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    if (!sportId) {
      setLoading(false);
      return;
    }

    try {
      const records = await pb.collection('reviews').getFullList({
        filter: `sport_id = "${sportId}"`,
        sort: '-date_created',
        expand: 'user_id',
        $autoCancel: false,
      });
      setReviews(records);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [sportId]);

  const addReview = async (userId, rating, reviewText) => {
    try {
      const record = await pb.collection('reviews').create({
        user_id: userId,
        sport_id: sportId,
        rating,
        review_text: reviewText,
        helpful_count: 0,
      }, { $autoCancel: false });
      
      setReviews(prev => [record, ...prev]);
      return record;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  return {
    reviews,
    loading,
    addReview,
    getAverageRating,
    refetch: fetchReviews,
  };
};