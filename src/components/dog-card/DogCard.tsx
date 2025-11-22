import React, { useState } from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Skeleton, Alert } from '@mui/material';
import { Dog } from '../../types/dog';
import './dogCard.scss';

interface DogCardProps {
  dog: Dog;
  onClick: () => void;
}

const DogCard: React.FC<DogCardProps> = ({ dog, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoaded(true);
    setImageError(true);
  };

  return (
    <Card className="dog-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={onClick} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        {!imageLoaded && !imageError && (
          <Skeleton variant="rectangular" width="100%" height={160} />
        )}
        
        {imageError ? (
          <Alert severity="info" sx={{ height: 160, display: 'flex', alignItems: 'center' }}>
            Image not available
          </Alert>
        ) : (
          <CardMedia
            component="img"
            height="160"
            image={dog.url}
            alt={dog.name}
            onLoad={handleImageLoad}
            onError={handleImageError}
            sx={{ display: imageLoaded && !imageError ? 'block' : 'none' }}
          />
        )}
        
        <CardContent sx={{ flex: 1 }}>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {dog.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            Origin: {dog.origin || 'N/A'}
          </Typography>
          <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold', mt: 1 }}>
            ${dog.price.toLocaleString()}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default DogCard;
