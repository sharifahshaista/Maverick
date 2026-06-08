import { useState } from 'react';

export const useLocationServices = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        }
      );
    });
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getNearbyFacilities = async (facilities, userLat, userLng) => {
    setLoading(true);
    setError(null);

    try {
      const facilitiesWithDistance = facilities.map(facility => {
        if (facility.coordinates) {
          const [lat, lng] = facility.coordinates.split(',').map(Number);
          const distance = calculateDistance(userLat, userLng, lat, lng);
          return { ...facility, distance_km: distance };
        }
        return facility;
      });

      const sorted = facilitiesWithDistance.sort((a, b) => 
        (a.distance_km || Infinity) - (b.distance_km || Infinity)
      );

      setLoading(false);
      return sorted;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return facilities;
    }
  };

  return {
    getCurrentLocation,
    getNearbyFacilities,
    calculateDistance,
    loading,
    error,
  };
};