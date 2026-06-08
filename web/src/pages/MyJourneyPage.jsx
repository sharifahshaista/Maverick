import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useSportsTried } from '@/hooks/useSportsTried.js';
import pb from '@/lib/pocketbaseClient';
import { Skeleton } from '@/components/ui/skeleton';

const MyJourneyPage = () => {
  const { sportsTried, loading: triedLoading } = useSportsTried();
  const [sportsData, setSportsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSportsData();
  }, [sportsTried]);

  const fetchSportsData = async () => {
    if (sportsTried.length === 0) {
      setSportsData([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const sportIds = sportsTried.map(s => s.sport_id);
      const filter = sportIds.map(id => `id = "${id}"`).join(' || ');
      
      const records = await pb.collection('sports').getFullList({
        filter,
        $autoCancel: false,
      });

      const enriched = sportsTried.map(tried => {
        const sport = records.find(s => s.id === tried.sport_id);
        return { ...tried, sport };
      });

      setSportsData(enriched);
    } catch (error) {
      console.error('Error fetching sports data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const stats = {
    total: sportsTried.length,
    avgRating: sportsTried.length > 0 
      ? (sportsTried.reduce((sum, s) => sum + (s.rating || 0), 0) / sportsTried.filter(s => s.rating).length).toFixed(1)
      : 0,
  };

  return (
    <>
      <Helmet>
        <title>My Journey - SportVerse</title>
        <meta name="description" content="Track your sports journey and progress." />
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">My journey</h1>
              <p className="text-xl text-muted-foreground">
                Track the sports you've tried and your progress
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Sports tried</p>
                      <p className="text-3xl font-bold">{stats.total}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                      <Star className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Average rating</p>
                      <p className="text-3xl font-bold">{stats.avgRating || 'N/A'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">This month</p>
                      <p className="text-3xl font-bold">
                        {sportsTried.filter(s => {
                          const date = new Date(s.date_tried);
                          const now = new Date();
                          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                        }).length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {loading || triedLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-48 w-full rounded-xl" />
                ))}
              </div>
            ) : sportsData.length === 0 ? (
              <div className="text-center py-20">
                <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">No sports tried yet</h3>
                <p className="text-muted-foreground">
                  Start exploring and mark sports as tried to track your journey
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {sportsData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-xl mb-2">
                              {item.sport?.name || 'Unknown Sport'}
                            </CardTitle>
                            <div className="flex items-center gap-2">
                              {item.sport?.category && (
                                <Badge variant="secondary">{item.sport.category}</Badge>
                              )}
                              {item.date_tried && (
                                <span className="text-sm text-muted-foreground">
                                  {new Date(item.date_tried).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                          {item.rating && (
                            <div className="flex items-center gap-1">
                              {renderStars(item.rating)}
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      
                      {(item.review || item.tips) && (
                        <CardContent>
                          {item.review && (
                            <div className="mb-4">
                              <p className="text-sm font-medium mb-1">My review</p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {item.review}
                              </p>
                            </div>
                          )}
                          
                          {item.tips && (
                            <div>
                              <p className="text-sm font-medium mb-1">Tips</p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {item.tips}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default MyJourneyPage;