import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Heart, MapPin, AlertCircle, DollarSign, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import DifficultyBadge from '@/components/DifficultyBadge.jsx';
import EquipmentList from '@/components/EquipmentList.jsx';
import ReviewCard from '@/components/ReviewCard.jsx';
import FacilityCard from '@/components/FacilityCard.jsx';
import { useFavorites } from '@/hooks/useFavorites.js';
import { useReviews } from '@/hooks/useReviews.js';
import { useSportsTried } from '@/hooks/useSportsTried.js';
import pb from '@/lib/pocketbaseClient';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext.jsx';

const SportDetailPage = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [sport, setSport] = useState(null);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isFavorited, addFavorite, removeFavorite } = useFavorites();
  const { reviews, loading: reviewsLoading } = useReviews(id);
  const { hasTried, addSportTried } = useSportsTried();

  useEffect(() => {
    fetchSportDetails();
    fetchNearbyFacilities();
  }, [id]);

  const fetchSportDetails = async () => {
    try {
      const record = await pb.collection('sports').getOne(id, { $autoCancel: false });
      setSport(record);
    } catch (error) {
      console.error('Error fetching sport:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchNearbyFacilities = async () => {
    try {
      const records = await pb.collection('facilities').getList(1, 5, {
        sort: 'distance_km',
        $autoCancel: false,
      });
      setFacilities(records.items);
    } catch (error) {
      console.error('Error fetching facilities:', error);
    }
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      toast('Please log in to save favorites');
      return;
    }

    try {
      if (isFavorited(id)) {
        await removeFavorite(id);
        toast('Removed from favorites');
      } else {
        await addFavorite(id);
        toast('Added to favorites');
      }
    } catch (error) {
      toast('Failed to update favorites');
    }
  };

  const handleTryIt = async () => {
    if (!isAuthenticated) {
      toast('Please log in to track your journey');
      return;
    }

    try {
      await addSportTried(id, {
        date_tried: new Date().toISOString().split('T')[0],
      });
      toast('Added to your journey');
    } catch (error) {
      toast('Failed to add to journey');
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-96 w-full rounded-2xl mb-8" />
          <Skeleton className="h-8 w-3/4 mb-4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Footer />
      </>
    );
  }

  if (!sport) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Sport not found</h1>
          <Link to="/sports">
            <Button>Back to Sports</Button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const imageUrl = sport.image 
    ? pb.files.getUrl(sport, sport.image)
    : 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200';

  const categoryColors = {
    urban: 'bg-blue-500/10 text-blue-600',
    water: 'bg-cyan-500/10 text-cyan-600',
    outdoor: 'bg-green-500/10 text-green-600',
  };

  return (
    <>
      <Helmet>
        <title>{`${sport.name} - SportVerse`}</title>
        <meta name="description" content={sport.description || `Learn about ${sport.name} and find facilities near you.`} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <div className="relative h-96 overflow-hidden">
            <img 
              src={imageUrl} 
              alt={sport.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute inset-0 flex items-end">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <Link to="/sports">
                  <Button variant="ghost" className="text-white hover:bg-white/20 mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Sports
                  </Button>
                </Link>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Badge className={categoryColors[sport.category] || categoryColors.urban}>
                      {sport.category}
                    </Badge>
                    <DifficultyBadge difficulty={sport.difficulty} />
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
                    {sport.name}
                  </h1>
                  
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={handleToggleFavorite} variant="secondary">
                      <Heart className={`mr-2 h-5 w-5 ${isFavorited(id) ? 'fill-red-500 text-red-500' : ''}`} />
                      {isFavorited(id) ? 'Saved' : 'Save'}
                    </Button>
                    <Button onClick={handleTryIt} disabled={hasTried(id)}>
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      {hasTried(id) ? 'Already Tried' : 'Mark as Tried'}
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>About this sport</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {sport.description || 'An exciting sport that challenges your limits and offers unique experiences.'}
                    </p>
                  </CardContent>
                </Card>

                {sport.equipment && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Equipment needed</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <EquipmentList equipment={sport.equipment} />
                    </CardContent>
                  </Card>
                )}

                {sport.facilities_needed && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Facility requirements</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {sport.facilities_needed}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {sport.safety_tips && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-yellow-600" />
                        Safety tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {sport.safety_tips}
                      </p>
                    </CardContent>
                  </Card>
                )}

                <div>
                  <h2 className="text-2xl font-bold mb-6">Community reviews</h2>
                  {reviewsLoading ? (
                    <div className="space-y-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="h-32 w-full" />
                      ))}
                    </div>
                  ) : reviews.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map(review => (
                        <ReviewCard key={review.id} review={review} />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                {sport.estimated_cost && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5" />
                        Estimated cost
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-primary">{sport.estimated_cost}</p>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Nearby facilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {facilities.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No facilities found nearby</p>
                    ) : (
                      <div className="space-y-4">
                        {facilities.slice(0, 3).map(facility => (
                          <FacilityCard key={facility.id} facility={facility} />
                        ))}
                        <Link to="/facilities">
                          <Button variant="outline" className="w-full">
                            View All Facilities
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SportDetailPage;