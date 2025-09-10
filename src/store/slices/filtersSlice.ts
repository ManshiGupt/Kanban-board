// src/store/slices/filtersSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type {  PayloadAction } from '@reduxjs/toolkit';
import type { FilterType, SortBy, SortOrder, FilterState } from '../../types';

const initialState: FilterState = {
  activeFilter: 'all',
  searchQuery: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    // Set active filter
    setActiveFilter: (state, action: PayloadAction<FilterType>) => {
      state.activeFilter = action.payload;
    },

    // Set search query
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },

    // Set sort criteria
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      state.sortBy = action.payload;
    },

    // Set sort order
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },

    // Toggle sort order
    toggleSortOrder: (state) => {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
    },

    // Set sort criteria and toggle order if same criteria
    setSortCriteria: (state, action: PayloadAction<{
      sortBy: SortBy;
      sortOrder?: SortOrder;
    }>) => {
      const { sortBy, sortOrder } = action.payload;
      
      // If clicking the same sort criteria, toggle order
      if (state.sortBy === sortBy && !sortOrder) {
        state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = sortBy;
        if (sortOrder) {
          state.sortOrder = sortOrder;
        }
      }
    },

    // Reset all filters to default
    resetFilters: (state) => {
      state.activeFilter = 'all';
      state.searchQuery = '';
      state.sortBy = 'createdAt';
      state.sortOrder = 'desc';
    },

    // Load filter preferences from localStorage
    loadFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const {
  setActiveFilter,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  toggleSortOrder,
  setSortCriteria,
  resetFilters,
  loadFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;