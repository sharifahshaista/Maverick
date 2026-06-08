import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SportCard from '@/components/SportCard.jsx';
import { useFavorites } from '@/hooks/useFavorites.js';
import pb from '@/lib/pocketbaseClient';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';

const FavoritesPage = () => {
  const { favorites, removeFavorite } = useFavorites();
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavoriteSports();
  }, [favorites]);

  const fetchFavoriteSports = async () => {
    if (favorites.length === 0) {
      setSports([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const sportIds = favorites.map(f => f.sport_id);
      const filter = sportIds.map(id => `id = "${id}"`).join(' || ');
      
      const records = await pb.collection('sports').getFullList({
        filter,
        $autoCancel: false,
      });
      setSports(records);
    } catch (error) {
      console.error('Error fetching favorite sports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (sportId) => {
    try {
      await removeFavorite(sportId);
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  return (
    <>
      <Helmet>
        <title>My Favorites - SportVerse</title>
        <meta name="description" content="View and manage your favorite sports." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">My favorites</h1>
              <p className="text-xl text-muted-foreground">
                Sports you want to try or keep track of
              </p>
            </motion.div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-48 w-full rounded-xl" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : sports.length === 0 ? (
              <div className="text-center py-20">
                <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">No favorites yet</h3>
                <p className="text-muted-foreground">
                  Start exploring sports and save your favorites here
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {sports.map((sport, index) => (
                  <motion.div
                    key={sport.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <SportCard
                      sport={sport}
                      isFavorited={true}
                      onToggleFavorite={handleRemoveFavorite}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FavoritesPage;