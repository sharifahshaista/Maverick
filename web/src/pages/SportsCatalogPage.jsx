import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SportCard from '@/components/SportCard.jsx';
import SearchBar from '@/components/SearchBar.jsx';
import FilterBar from '@/components/FilterBar.jsx';
import { useFavorites } from '@/hooks/useFavorites.js';
import { useSportsData } from '@/hooks/useSportsData.js';
import { Skeleton } from '@/components/ui/skeleton';
import { Package } from 'lucide-react';

const SportsCatalogPage = () => {
  const [searchParams] = useSearchParams();
  const { sports, loading } = useSportsData();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [difficulty, setDifficulty] = useState('all');
  const { favorites, addFavorite, removeFavorite, isFavorited } = useFavorites();

  const filteredSports = sports.filter(sport => {
    const matchesSearch = sport.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (sport.description && sport.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = category === 'all' || sport.category === category;
    const matchesDifficulty = difficulty === 'all' || sport.difficulty === difficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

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

  return (
    <>
      <Helmet>
        <title>Explore Sports - SportVerse</title>
        <meta name="description" content="Browse our complete catalog of niche and adventure sports. Filter by category, difficulty, and more." />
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Explore sports</h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Discover niche and adventure sports from around the world
              </p>
            </motion.div>

            <div className="mb-8 space-y-4">
              <SearchBar 
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search sports by name or description..."
              />
              
              <FilterBar
                category={category}
                difficulty={difficulty}
                onCategoryChange={setCategory}
                onDifficultyChange={setDifficulty}
              />
            </div>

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
            ) : filteredSports.length === 0 ? (
              <div className="text-center py-20">
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">No sports found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredSports.map((sport, index) => (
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

export default SportsCatalogPage;