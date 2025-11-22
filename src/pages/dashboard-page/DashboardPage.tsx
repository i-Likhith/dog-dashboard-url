import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, 
  CircularProgress, 
  Container, 
  Typography, 
  Alert,
  Button,
  Fade,
  Paper,
  Divider,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import PetsIcon from '@mui/icons-material/Pets';

import { AppDispatch, RootState } from '../../app/store';
import { Dog } from '../../types/dog';
import { 
  fetchDogs, 
  selectFilteredDogs, 
  selectUniqueOrigins, 
  selectFilteredDogsCount,
  clearError,
  resetFilters
} from '../../features/dogSlice';
import FilterPanel from '../../components/filter-panel/FilterPanel';
import DogCard from '../../components/dog-card/DogCard';
import DogDetailModal from '../../components/dog-details-modal/DogDetailModal';
import './dashboardPage.scss';

const DashboardPage: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  
  // Redux state
  const { status, error, allDogs } = useSelector((state: RootState) => state.dogs);
  const filteredDogs = useSelector(selectFilteredDogs);
  const uniqueOrigins = useSelector(selectUniqueOrigins);
  const filteredCount = useSelector(selectFilteredDogsCount);

  // Local state
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

  // Fetch dogs on mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchDogs());
    }
  }, [status, dispatch]);

  const handleCardClick = useCallback((dog: Dog) => {
    setSelectedDog(dog);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedDog(null);
  }, []);

  const handleRetry = useCallback(() => {
    dispatch(clearError());
    dispatch(fetchDogs());
  }, [dispatch]);

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  const renderContent = () => {
    if (status === 'loading') {
      return (
        <Paper elevation={2} className="dashboard-page__loading">
          <CircularProgress size={60} color="primary" />
          <Typography variant="h6" className="dashboard-page__loading-title">
            Loading adorable dogs...
          </Typography>
          <Typography variant="body2" className="dashboard-page__loading-subtitle">
            Fetching the best dog breeds for you
          </Typography>
        </Paper>
      );
    }

    if (status === 'failed') {
      return (
        <Alert 
          severity="error" 
          className="dashboard-page__error"
          action={
            <Button 
              color="inherit" 
              size="small" 
              onClick={handleRetry} 
              startIcon={<RefreshIcon />}
              variant="outlined"
            >
              Retry
            </Button>
          }
        >
          <Typography variant="h6" gutterBottom>
            Oops! Something went wrong
          </Typography>
          <Typography variant="body2">
            {error || 'Unable to load dog data. Please try again.'}
          </Typography>
        </Alert>
      );
    }

    if (status === 'succeeded' && filteredCount === 0) {
      return (
        <Paper elevation={1} className="dashboard-page__no-results">
          <PetsIcon className="dashboard-page__no-results-icon" />
          <Typography variant="h4" className="dashboard-page__no-results-title">
            No dogs found
          </Typography>
          <Typography variant="body1" className="dashboard-page__no-results-subtitle">
            Try adjusting your filters to see more adorable dogs!
          </Typography>
          <Button 
            variant="outlined" 
            onClick={handleResetFilters}
          >
            Reset Filters
          </Button>
        </Paper>
      );
    }

    return (
      <Fade in={status === 'succeeded'} timeout={500}>
        <div>
          <div className="dashboard-page__grid">
            {filteredDogs.map((dog) => (
              <div key={dog.id} className="dashboard-page__grid-item">
                <DogCard dog={dog} onClick={() => handleCardClick(dog)} />
              </div>
            ))}
          </div>
        </div>
      </Fade>
    );
  };

  return (
    <Box className="dashboard-page">
      
      {/* Filter Panel */}
      <Paper elevation={2} className="dashboard-page__filter-panel">
        <div className="dashboard-page__filter-content">
          <FilterPanel uniqueOrigins={uniqueOrigins} />
        </div>
      </Paper>

      {/* Main Content Area */}
      <Box className="dashboard-page__main-content">
        <Container maxWidth={false} className="dashboard-page__container">
          
          {/* Header Section */}
          <Paper elevation={1} className="dashboard-page__header">
            <div className="dashboard-page__header-top">
              <div className="dashboard-page__header-info">
                <Typography variant="h4" component="h1" className="dashboard-page__title">
                  <PetsIcon className="dashboard-page__title-icon" />
                  Dog Breeds Dashboard
                </Typography>
                <Typography variant="body1" className="dashboard-page__subtitle">
                  Discover and explore amazing dog breeds from around the world
                </Typography>
              </div>
              
              {status === 'succeeded' && (
                <Button 
                  onClick={handleRetry} 
                  startIcon={<RefreshIcon />}
                  variant="outlined"
                  color="primary"
                >
                  Refresh Data
                </Button>
              )}
            </div>
            
            <Divider className="dashboard-page__divider" />
            
            <div className="dashboard-page__stats">
              <Typography variant="h6" className="dashboard-page__stats-count">
                {filteredCount}
              </Typography>
              <Typography variant="body1" className="dashboard-page__stats-text">
                of {allDogs.length} dogs showing
              </Typography>
              
              {filteredCount !== allDogs.length && (
                <Typography variant="body2" className="dashboard-page__stats-filter">
                  • Filters applied
                </Typography>
              )}
            </div>
          </Paper>

          {/* Content */}
          {renderContent()}
          
        </Container>
      </Box>

      {/* Detail Modal */}
      {selectedDog && (
        <DogDetailModal 
          dog={selectedDog} 
          open={!!selectedDog} 
          onClose={handleCloseModal} 
        />
      )}
    </Box>
  );
};

export default DashboardPage;