import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, Loader2, Navigation, Search } from 'lucide-react';
import { useLocationServices } from '@/hooks/useLocationServices.js';
import { toast } from 'sonner';

const LocationInput = ({ onLocationChange }) => {
  const [location, setLocation] = useState('');
  const [loadingGeocode, setLoadingGeocode] = useState(false);
  const [loadingDetect, setLoadingDetect] = useState(false);
  const { getCurrentLocation } = useLocationServices();

  const handleAutoDetect = async () => {
    setLoadingDetect(true);
    try {
      const coords = await getCurrentLocation();
      onLocationChange(coords);
      setLocation(`${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
      toast('Location detected successfully');
    } catch (error) {
      console.error('Error getting location:', error);
      toast.error('Failed to detect location. Please check your browser permissions.');
    } finally {
      setLoadingDetect(false);
    }
  };

  const handleManualSearch = async (e) => {
    e.preventDefault();
    if (!location.trim()) return;
    
    setLoadingGeocode(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`);
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      
      if (data && data.length > 0) {
        const coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
        onLocationChange(coords);
        toast('Location updated');
      } else {
        toast.error('Location not found. Try a different city or address.');
      }
    } catch (err) {
      console.error('Geocoding error:', err);
      toast.error('Error searching for location');
    } finally {
      setLoadingGeocode(false);
    }
  };

  return (
    <form onSubmit={handleManualSearch} className="flex flex-col sm:flex-row gap-3 w-full">
      <div className="flex-1 relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Enter city, address, or zip code"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="pl-10 h-12 text-foreground"
        />
      </div>
      <div className="flex gap-2">
        <Button 
          type="submit"
          disabled={loadingGeocode || !location.trim()}
          className="h-12 flex-1 sm:flex-none"
        >
          {loadingGeocode ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Search className="h-4 w-4 mr-2" />
          )}
          Search
        </Button>
        <Button 
          type="button"
          onClick={handleAutoDetect} 
          disabled={loadingDetect}
          variant="secondary"
          className="h-12 flex-1 sm:flex-none"
          title="Use my current location"
        >
          {loadingDetect ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Navigation className="h-4 w-4 mr-2" />
          )}
          Detect
        </Button>
      </div>
    </form>
  );
};

export default LocationInput;