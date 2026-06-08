import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import pb from '@/lib/pocketbaseClient';

const ReviewCard = ({ review }) => {
  const user = review.expand?.user_id;
  const userName = user?.name || 'Anonymous User';
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase();
  const avatarUrl = user?.avatar ? pb.files.getUrl(user, user.avatar) : null;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              {avatarUrl && <AvatarImage src={avatarUrl} alt={userName} />}
              <AvatarFallback className="bg-primary/10 text-primary">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{userName}</p>
              <div className="flex items-center gap-1 mt-1">
                {renderStars(review.rating)}
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {new Date(review.date_created).toLocaleDateString()}
          </p>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm leading-relaxed mb-4">{review.review_text}</p>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <ThumbsUp className="h-4 w-4 mr-1" />
            Helpful ({review.helpful_count || 0})
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReviewCard;