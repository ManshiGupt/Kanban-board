// src/store/slices/uiSlice.ts
import {createSlice} from '@reduxjs/toolkit';
import type {  PayloadAction } from '@reduxjs/toolkit';
import type { UIState } from '../../types';
// Define UIState type locally if not exported from '../../types'
// type UIState = {
//   isDarkMode: boolean;
//   isTaskModalOpen: boolean;
//   editingTaskId: string | null;
//   isLoading: boolean;
//   error: string | null;
// };

const initialState: UIState = {
  isDarkMode: false,
  isTaskModalOpen: false,
  editingTaskId: null,
  isLoading: false,
  error: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Dark mode toggle
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },

    // Set dark mode explicitly
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },

    // Task modal management
    openTaskModal: (state, action: PayloadAction<string | null>) => {
      state.isTaskModalOpen = true;
      state.editingTaskId = action.payload; // null for new task, taskId for editing
    },

    closeTaskModal: (state) => {
      state.isTaskModalOpen = false;
      state.editingTaskId = null;
    },

    // Loading state management
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.error = null; // Clear error when starting to load
      }
    },

    // Error management
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },

    clearError: (state) => {
      state.error = null;
    },

    // Set multiple UI states at once
    setUIState: (state, action: PayloadAction<Partial<UIState>>) => {
      return {
        ...state,
        ...action.payload,
      };
    },

    // Load UI preferences from localStorage
    loadUIPreferences: (state, action: PayloadAction<Partial<UIState>>) => {
      // Only load persistent preferences (like dark mode)
      if (action.payload.isDarkMode !== undefined) {
        state.isDarkMode = action.payload.isDarkMode;
      }
    },

    // Reset UI state (except persistent preferences)
    resetUIState: (state) => {
      const { isDarkMode } = state; // Preserve dark mode preference
      return {
        ...initialState,
        isDarkMode,
      };
    },
  },
});

export const {
  toggleDarkMode,
  setDarkMode,
  openTaskModal,
  closeTaskModal,
  setLoading,
  setError,
  clearError,
  setUIState,
  loadUIPreferences,
  resetUIState,
} = uiSlice.actions;

export default uiSlice.reducer;