import { createSlice, createAsyncThunk, PayloadAction, createSelector } from '@reduxjs/toolkit';
import axios from 'axios';
import { Dog } from '../types/dog';
import { RootState } from '../app/store';

// API Response type
interface DogApiResponse {
  id: string;
  name: string;
  origin?: string;
  temperament?: string;
  bred_for?: string;
  life_span?: string;
  image?: {
    url: string;
  };
}

interface Filters {
  name: string;
  origin: string;
  temperament: 'All' | 'Friendly' | 'Protective' | 'Both';
  priceRange: [number, number];
}

interface DogsState {
  allDogs: Dog[];
  filters: Filters;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: DogsState = {
  allDogs: [],
  filters: {
    name: '',
    origin: 'All',
    temperament: 'All',
    priceRange: [0, 5000],
  },
  status: 'idle',
  error: null,
};

// Move API key to environment variable for security
const API_KEY = process.env.REACT_APP_DOG_API_KEY || 'live_3b37psPmnR346ltI8GalkVxvrRkX4zWarbKCmJYAvdA51gFBWwYTnBH5gyoYsb46';

export const fetchDogs = createAsyncThunk(
  'dogs/fetchDogs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<DogApiResponse[]>('https://api.thedogapi.com/v1/breeds', {
        headers: { 'x-api-key': API_KEY },
        timeout: 10000, // 10 second timeout
      });
      
      // Better data transformation with error handling
      const dogsWithPrices: Dog[] = response.data
        .filter((dog: DogApiResponse) => dog.image?.url) // Only include dogs with images
        .map((dog: DogApiResponse) => ({
          id: dog.id,
          name: dog.name,
          origin: dog.origin || 'Unknown',
          temperament: dog.temperament || '',
          url: dog.image!.url,
          bred_for: dog.bred_for || '',
          life_span: dog.life_span || '',
          price: Math.floor(Math.random() * (5000 - 500 + 1)) + 500,
        }));

      return dogsWithPrices;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch dogs');
      }
      return rejectWithValue('An unexpected error occurred');
    }
  }
);

const dogsSlice = createSlice({
  name: 'dogs',
  initialState,
  reducers: {
    setNameFilter(state, action: PayloadAction<string>) {
      state.filters.name = action.payload;
    },
    setOriginFilter(state, action: PayloadAction<string>) {
      state.filters.origin = action.payload;
    },
    setTemperamentFilter(state, action: PayloadAction<'All' | 'Friendly' | 'Protective' | 'Both'>) {
      state.filters.temperament = action.payload;
    },
    setPriceRangeFilter(state, action: PayloadAction<[number, number]>) {
      state.filters.priceRange = action.payload;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDogs.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDogs.fulfilled, (state, action: PayloadAction<Dog[]>) => {
        state.status = 'succeeded';
        state.allDogs = action.payload;
        state.error = null;
      })
      .addCase(fetchDogs.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string || 'Failed to fetch dogs';
      });
  },
});

export const {
  setNameFilter,
  setOriginFilter,
  setTemperamentFilter,
  setPriceRangeFilter,
  resetFilters,
  clearError,
} = dogsSlice.actions;

// Selectors
const selectAllDogs = (state: RootState) => state.dogs.allDogs;
const selectFilters = (state: RootState) => state.dogs.filters;

export const selectFilteredDogs = createSelector(
  [selectAllDogs, selectFilters],
  (dogs, filters) => {
    return dogs.filter(dog => {
      // Name filter (case-insensitive)
      const nameMatch = dog.name.toLowerCase().includes(filters.name.toLowerCase());
      
      // Origin filter
      const originMatch = filters.origin === 'All' || dog.origin === filters.origin;
      
      // Price range filter
      const priceMatch = dog.price >= filters.priceRange[0] && dog.price <= filters.priceRange[1];
      
      // Temperament filter with better logic
      const temperament = dog.temperament?.toLowerCase() || '';
      let temperamentMatch = true;
      
      if (filters.temperament === 'Friendly') {
        temperamentMatch = temperament.includes('friendly') || temperament.includes('gentle') || temperament.includes('calm');
      } else if (filters.temperament === 'Protective') {
        temperamentMatch = temperament.includes('protective') || temperament.includes('guardian') || temperament.includes('alert');
      } else if (filters.temperament === 'Both') {
        const isFriendly = temperament.includes('friendly') || temperament.includes('gentle');
        const isProtective = temperament.includes('protective') || temperament.includes('guardian') || temperament.includes('alert');
        temperamentMatch = isFriendly && isProtective;
      }

      return nameMatch && originMatch && priceMatch && temperamentMatch;
    });
  }
);

export const selectUniqueOrigins = createSelector(
  [selectAllDogs],
  (dogs) => {
    const origins = new Set(dogs.map(dog => dog.origin).filter(Boolean));
    return ['All', ...Array.from(origins).sort()];
  }
);

// New selector for filtered dog count
export const selectFilteredDogsCount = createSelector(
  [selectFilteredDogs],
  (filteredDogs) => filteredDogs.length
);

export default dogsSlice.reducer;
