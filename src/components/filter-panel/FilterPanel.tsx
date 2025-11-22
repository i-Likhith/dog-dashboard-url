import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  SelectChangeEvent,
  Autocomplete,
  Button,
  Divider,
  Paper,
  Chip,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';

import { AppDispatch, RootState } from '../../app/store';
import {
  setNameFilter,
  setOriginFilter,
  setTemperamentFilter,
  setPriceRangeFilter,
  resetFilters,
} from '../../features/dogSlice';
import './filterPanel.scss';

interface FilterPanelProps {
  uniqueOrigins: string[];
}

const FilterPanel: React.FC<FilterPanelProps> = ({ uniqueOrigins }) => {
  const dispatch: AppDispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.dogs.filters);
  const dogNames = useSelector((state: RootState) => state.dogs.allDogs.map(dog => dog.name));

  const handleNameChange = useCallback((event: React.SyntheticEvent, value: string | null) => {
    dispatch(setNameFilter(value || ''));
  }, [dispatch]);

  const handleOriginChange = useCallback((event: SelectChangeEvent<string>) => {
    dispatch(setOriginFilter(event.target.value));
  }, [dispatch]);
  
  const handleTemperamentChange = useCallback((event: SelectChangeEvent<string>) => {
    dispatch(setTemperamentFilter(event.target.value as 'All' | 'Friendly' | 'Protective' | 'Both'));
  }, [dispatch]);

  const handlePriceChange = useCallback((event: Event, newValue: number | number[]) => {
    dispatch(setPriceRangeFilter(newValue as [number, number]));
  }, [dispatch]);

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  // Check if any filters are active
  const hasActiveFilters = filters.name !== '' || 
                          filters.origin !== 'All' || 
                          filters.temperament !== 'All' || 
                          filters.priceRange[0] !== 0 || 
                          filters.priceRange[1] !== 5000;

  return (
    <div className="filter-panel">
      {/* Header */}
      <div className="filter-panel__header">
        <div className="filter-panel__title-container">
          <FilterListIcon className="filter-panel__title-icon" />
          <Typography variant="h6">
            Filters
          </Typography>
        </div>
        {hasActiveFilters && (
          <Button 
            size="small" 
            onClick={handleResetFilters}
            startIcon={<ClearIcon />}
            color="secondary"
          >
            Reset
          </Button>
        )}
      </div>
      
      <Divider className="filter-panel__divider" />

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <Paper variant="outlined" className="filter-panel__active-filters">
          <Typography variant="caption" className="filter-panel__active-filters-label">
            ACTIVE FILTERS
          </Typography>
          <div className="filter-panel__active-filters-chips">
            {filters.name && <Chip label={`Name: ${filters.name}`} size="small" onDelete={() => dispatch(setNameFilter(''))} />}
            {filters.origin !== 'All' && <Chip label={`Origin: ${filters.origin}`} size="small" onDelete={() => dispatch(setOriginFilter('All'))} />}
            {filters.temperament !== 'All' && <Chip label={`Temperament: ${filters.temperament}`} size="small" onDelete={() => dispatch(setTemperamentFilter('All'))} />}
            {(filters.priceRange[0] !== 0 || filters.priceRange[1] !== 5000) && 
              <Chip label={`Price: $${filters.priceRange[0]}-$${filters.priceRange[1]}`} size="small" onDelete={() => dispatch(setPriceRangeFilter([0, 5000]))} />
            }
          </div>
        </Paper>
      )}

      {/* Dog Name Search */}
      <div className="filter-panel__section">
        <Typography variant="subtitle2" className="filter-panel__section-title">
          Search by Name
        </Typography>
        <Autocomplete
          freeSolo
          options={dogNames.sort()}
          inputValue={filters.name}
          onInputChange={handleNameChange}
          renderInput={(params) => (
            <TextField 
              {...params} 
              label="Dog Name" 
              variant="outlined" 
              fullWidth 
              size="small"
              placeholder="e.g., Golden Retriever"
            />
          )}
        />
      </div>

      {/* Origin Filter */}
      <div className="filter-panel__section">
        <Typography variant="subtitle2" className="filter-panel__section-title">
          Filter by Origin
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="origin-select-label">Origin</InputLabel>
          <Select
            labelId="origin-select-label"
            value={filters.origin}
            label="Origin"
            onChange={handleOriginChange}
          >
            {uniqueOrigins.map((origin) => (
              <MenuItem key={origin} value={origin}>
                {origin} {origin !== 'All' && `(${origin})`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      {/* Temperament Filter */}
      <div className="filter-panel__section">
        <Typography variant="subtitle2" className="filter-panel__section-title">
          Filter by Temperament
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="temperament-select-label">Temperament</InputLabel>
          <Select
            labelId="temperament-select-label"
            value={filters.temperament}
            label="Temperament"
            onChange={handleTemperamentChange}
          >
            <MenuItem value="All">All Temperaments</MenuItem>
            <MenuItem value="Friendly">Friendly Dogs</MenuItem>
            <MenuItem value="Protective">Protective Dogs</MenuItem>
            <MenuItem value="Both">Friendly & Protective</MenuItem>
          </Select>
        </FormControl>
      </div>

      {/* Price Range Filter */}
      <div className="filter-panel__price-section">
        <Typography variant="subtitle2" className="filter-panel__section-title">
          Price Range
        </Typography>
        <div className="filter-panel__price-display">
          <Typography variant="body2" className="filter-panel__price-value">
            ${filters.priceRange[0].toLocaleString()} - ${filters.priceRange[1].toLocaleString()}
          </Typography>
        </div>
        <Slider
          value={filters.priceRange}
          onChange={handlePriceChange}
          valueLabelDisplay="auto"
          min={0}
          max={5000}
          step={100}
          disableSwap
          marks={[
            { value: 0, label: '$0' },
            { value: 1250, label: '$1.25K' },
            { value: 2500, label: '$2.5K' },
            { value: 3750, label: '$3.75K' },
            { value: 5000, label: '$5K' },
          ]}
          className="filter-panel__slider"
        />
      </div>
    </div>
  );
};

export default FilterPanel;