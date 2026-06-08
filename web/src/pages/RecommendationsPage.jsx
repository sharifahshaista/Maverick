import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SportCard from '@/components/SportCard.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useFavorites } from '@/hooks/useFavorites.js';
import pb from '@/lib/pocketbaseClient';
import { Skeleton } from '@/components/ui/skeleton';

const RecommendationsPage = () => {
  const { currentUser } = useAuth();
  const { isFavorited, addFavorite, removeFavorite } = useFavorites();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [currentUser]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      let filter = '';
      
      if (currentUser?.fitness_level) {
        filter = `difficulty = "${currentUser.fitness_level}"`;
      }

      const records = await pb.collection('sports').getList(1, 6, {
        filter: filter || undefined,
        sort: '-created',
        $autoCancel: false,
      });

      setRecommendations(records.items);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (sportId) => {
    try {
      if (isFavorited(sportId)) {
        await removeFavorite(sportId);
      } else {
        await addFavorite(sportId);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const hasProfile = currentUser?.fitness_level || currentUser?.sports_interests || currentUser?.experience_level;

  return (
    <>
      <Helmet>
        <title>Recommendations - SportVerse</title>
        <meta name="description" content="Get personalized sport recommendations based on your profile." />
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
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-balance">Recommendations for you</h1>
              </div>
              <p className="text-xl text-muted-foreground">
                Sports tailored to your fitness level and interests
              </p>
            </motion.div>

            {!hasProfile && (
              <Card className="mb-12 border-primary/20 bg-primary/5">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Complete your profile for better recommendations</h3>
                      <p className="text-muted-foreground mb-4">
                        Tell us about your fitness level and interests to get personalized sport suggestions
                      </p>
                      <Link to="/profile">
                        <Button>
                          Complete Profile
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="w-32 h-32 rounded-2xl bg-gradient-primary flex items-center justify-center">
                      <Sparkles className="h-16 w-16 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-48 w-full rounded-xl" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : recommendations.length === 0 ? (
              <div className="text-center py-20">
                <Sparkles className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">No recommendations yet</h3>
                <p className="text-muted-foreground mb-6">
                  Complete your profile to get personalized sport suggestions
                </p>
                <Link to="/profile">
                  <Button>Complete Profile</Button>
                </Link>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {recommendations.map((sport, index) => (
                  <motion.div
                    key={sport.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <SportCard
                      sport={sport}
                      isFavorited={isFavorited(sport.id)}
                      onToggleFavorite={handleToggleFavorite}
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

export default RecommendationsPage;