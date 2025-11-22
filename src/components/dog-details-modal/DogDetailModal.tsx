import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Chip,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Dog } from '../../types/dog';
import './dogDetailsModal.scss'; // Fixed filename

interface DogDetailModalProps {
  dog: Dog | null;
  open: boolean;
  onClose: () => void;
}

const DetailRow: React.FC<{ label: string; value?: string }> = ({ label, value }) => (
  <div className="dog-detail-modal__detail-row">
    <Typography variant="body1" className="dog-detail-modal__detail-label">
      {label}:
    </Typography>
    <Typography variant="body1" className="dog-detail-modal__detail-value">
      {value || 'N/A'}
    </Typography>
  </div>
);

const DogDetailModal: React.FC<DogDetailModalProps> = ({ dog, open, onClose }) => {
  if (!dog) {
    return null;
  }

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        className: 'dog-detail-modal'
      }}
    >
      <DialogTitle className="dog-detail-modal__title">
        <Typography variant="h4" component="h2">
          {dog.name}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          className="dog-detail-modal__close-button"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers className="dog-detail-modal__content">
        <div className="dog-detail-modal__layout">
          
          {/* Image Column */}
          <div className="dog-detail-modal__image-column">
            <img
              className="dog-detail-modal__image"
              src={dog.url}
              alt={dog.name}
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.src = 'https://via.placeholder.com/350x300?text=Image+Not+Available';
              }}
            />
          </div>

          {/* Details Column */}
          <div className="dog-detail-modal__details-column">
            
            {/* Basic Information */}
            <div className="dog-detail-modal__section">
              <Typography variant="h5" className="dog-detail-modal__section-title">
                Basic Information
              </Typography>
              <DetailRow label="Name" value={dog.name} />
              <DetailRow label="Origin" value={dog.origin} />
              <DetailRow label="Life Span" value={dog.life_span} />
              <DetailRow label="Bred For" value={dog.bred_for} />
            </div>

            {/* Price Information */}
            <div className="dog-detail-modal__section">
              <Typography variant="h5" className="dog-detail-modal__section-title">
                Price
              </Typography>
              <div className="dog-detail-modal__price-container">
                <Typography variant="h3" className="dog-detail-modal__price">
                  ${dog.price.toLocaleString()}
                </Typography>
                <Chip label="USD" size="medium" color="success" variant="filled" />
              </div>
            </div>

            {/* Temperament Information */}
            <div className="dog-detail-modal__section">
              <Typography variant="h5" className="dog-detail-modal__section-title">
                Temperament
              </Typography>
              <div className="dog-detail-modal__temperament-chips">
                {dog.temperament ? (
                  dog.temperament.split(', ').map((trait, index) => (
                    <Chip 
                      key={`${trait}-${index}`} 
                      label={trait.trim()} 
                      size="medium" 
                      variant="outlined"
                      color="secondary"
                    />
                  ))
                ) : (
                  <Typography variant="body1" className="dog-detail-modal__no-temperament">
                    No temperament information available
                  </Typography>
                )}
              </div>
            </div>

          </div>
        </div>
      </DialogContent>

      <DialogActions className="dog-detail-modal__actions">
        <Button onClick={onClose} variant="outlined" size="large">
          Close
        </Button>
        <Button 
          variant="contained" 
          color="primary"
          size="large"
          onClick={() => {
            console.log(`Interested in ${dog.name}`);
          }}
        >
          Interested
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DogDetailModal;