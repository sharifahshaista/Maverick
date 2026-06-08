import React from 'react';
import { Badge } from '@/components/ui/badge';

const DifficultyBadge = ({ difficulty }) => {
  const variants = {
    beginner: 'bg-green-500/10 text-green-600 hover:bg-green-500/20',
    intermediate: 'bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20',
    advanced: 'bg-red-500/10 text-red-600 hover:bg-red-500/20',
  };

  const labels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };

  return (
    <Badge className={variants[difficulty] || variants.beginner}>
      {labels[difficulty] || difficulty}
    </Badge>
  );
};

export default DifficultyBadge;