import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation } from 'lucide-react';

const FacilityCard = ({ facility }) => {
  const typeLabels = {
    gym: 'Gym',
    park: 'Park',
    water_center: 'Water Center',
    climbing_wall: 'Climbing Wall',
    adventure_center: 'Adventure Center',
    other: 'Other',
  };

  const amenitiesList = facility.amenities ? facility.amenities.split(',').map(a => a.trim()) : [];
  const sportsList = facility.sports_available ? facility.sports_available.split(',').map(s => s.trim()) : [];

  return (
    <Card className="transition-all duration-200 hover:shadow-lg overflow-hidden">
      {facility.image && (
        <div className="relative h-40 overflow-hidden">
          <img 
            src={facility.image} 
            alt={facility.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}
      
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{facility.name}</CardTitle>
            <Badge variant="secondary">{typeLabels[facility.type] || facility.type}</Badge>
          </div>
          {facility.distance_km && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Navigation className="h-4 w-4" />
              <span>{facility.distance_km.toFixed(1)} km</span>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-start gap-2 mb-4">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted-foreground">{facility.location}</p>
        </div>
        
        {amenitiesList.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {amenitiesList.map((amenity, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        )}
        
        {sportsList.length > 0 && (
          <div>
            <p className="text-sm font-medium mb-2">Available Sports</p>
            <div className="flex flex-wrap gap-2">
              {sportsList.map((sport, idx) => (
                <Badge key={idx} className="text-xs bg-primary/10 text-primary hover:bg-primary/20">
                  {sport}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FacilityCard;