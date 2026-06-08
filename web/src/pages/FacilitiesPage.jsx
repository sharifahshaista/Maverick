import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FacilityCard from '@/components/FacilityCard.jsx';
import LocationInput from '@/components/LocationInput.jsx';
import { useLocationServices } from '@/hooks/useLocationServices.js';
import facilitiesData from '@/data/facilities_locations.json';
import { Skeleton } from '@/components/ui/skeleton';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { MapPin, AlertCircle, RefreshCw } from 'lucide-react';

const FacilitiesPage = () => {
  const [allFacilities, setAllFacilities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [userLocation, setUserLocation] = useState(null);
  const [maxDistance, setMaxDistance] = useState(50); // Default 50km radius
  
  const { calculateDistance } = useLocationServices();

  useEffect(() => {
    // Load facilities from local data
    setAllFacilities(facilitiesData);
  }, []);

  const handleLocationChange = (coords) => {
    setUserLocation(coords);
  };

  const displayedFacilities = useMemo(() => {
    if (!allFacilities.length) return [];
    
    // If no user location is set, just show all facilities alphabetically
    if (!userLocation) {
      return [...allFacilities].sort((a, b) => a.name.localeCompare(b.name));
    }

    // Process distances and filter
    return allFacilities
      .map(facility => {
        if (facility.coordinates) {
          const [lat, lng] = facility.coordinates.split(',').map(Number);
          if (!isNaN(lat) && !isNaN(lng)) {
            const distance = calculateDistance(userLocation.lat, userLocation.lng, lat, lng);
            return { ...facility, distance_km: distance };
          }
        }
        return facility;
      })
      .filter(f => f.distance_km !== undefined && f.distance_km <= maxDistance)
      .sort((a, b) => a.distance_km - b.distance_km);
  }, [allFacilities, userLocation, maxDistance, calculateDistance]);

  return (
    <>
      <Helmet>
        <title>Find Facilities - SportVerse</title>
        <meta name="description" content="Discover sports facilities near you. Find gyms, parks, water centers, and adventure facilities." />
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Find facilities near you</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mb-8">
                Discover gyms, parks, water centers, and adventure facilities in your area
              </p>

              <div className="bg-card border shadow-sm rounded-2xl p-6 mb-8">
                <div className="flex flex-col lg:flex-row gap-8 lg:items-end">
                  <div className="flex-1 w-full">
                    <Label className="text-sm font-semibold mb-3 block">Your Location</Label>
                    <LocationInput onLocationChange={handleLocationChange} />
                  </div>
                  
                  <div className="w-full lg:w-72 flex-shrink-0 transition-opacity duration-300">
                    <div className="flex justify-between items-center mb-4">
                      <Label className="text-sm font-semibold">Search Radius</Label>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                        {maxDistance} km
                      </span>
                    </div>
                    <Slider
                      disabled={!userLocation}
                      defaultValue={[50]}
                      value={[maxDistance]}
                      max={100}
                      step={5}
                      onValueChange={(vals) => setMaxDistance(vals[0])}
                      className={!userLocation ? "opacity-50" : ""}
                    />
                    {!userLocation && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Set location to filter by distance
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {error ? (
              <div className="text-center py-20 bg-destructive/5 rounded-2xl border border-destructive/20">
                <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Something went wrong</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">{error}</p>
                <Button onClick={fetchFacilities} variant="outline" className="border-destructive/30 hover:bg-destructive/10">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try Again
                </Button>
              </div>
            ) : loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex flex-col space-y-3">
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : displayedFacilities.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed"
              >
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No facilities found nearby</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {userLocation 
                    ? `We couldn't find any facilities within ${maxDistance}km of your location. Try increasing the search radius or choosing a different city.` 
                    : "No facilities are currently available. Check back later!"}
                </p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                {userLocation && (
                  <div className="flex items-center justify-between border-b pb-4">
                    <h2 className="font-semibold text-lg">
                      Showing {displayedFacilities.length} facilities
                    </h2>
                  </div>
                )}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {displayedFacilities.map((facility, index) => (
                    <motion.div
                      key={facility.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.5) }}
                    >
                      <FacilityCard facility={facility} />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FacilitiesPage;