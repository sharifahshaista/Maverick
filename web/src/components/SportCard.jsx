import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, ArrowRight } from 'lucide-react';
import DifficultyBadge from './DifficultyBadge.jsx';
import pb from '@/lib/pocketbaseClient';

const SportCard = ({ sport, isFavorited, onToggleFavorite }) => {
  const imageUrl = sport.image || 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop';

  const categoryColors = {
    urban: 'bg-blue-500/10 text-blue-600',
    water: 'bg-cyan-500/10 text-cyan-600',
    outdoor: 'bg-green-500/10 text-green-600',
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={sport.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.(sport.id);
          }}
        >
          <Heart className={`h-5 w-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
        </Button>
      </div>
      
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge className={categoryColors[sport.category] || categoryColors.urban}>
            {sport.category}
          </Badge>
          <DifficultyBadge difficulty={sport.difficulty} />
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-balance">{sport.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {sport.description || 'Discover this exciting sport and push your limits.'}
        </p>
      </CardContent>
      
      <CardFooter className="p-5 pt-0">
        <Link to={`/sports/${sport.id}`} className="w-full">
          <Button className="w-full group/btn transition-all duration-200">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default SportCard;