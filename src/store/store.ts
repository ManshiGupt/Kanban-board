// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { tasksReducer, filtersReducer, uiReducer } from './slices';
import { localStorageMiddleware, loadInitialState } from './middleware';

// Load initial state from localStorage
const initialState = loadInitialState();

// Configure the Redux store
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(localStorageMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});

// Initialize store with data from localStorage
if (initialState.tasks.length > 0) {
  store.dispatch({ type: 'tasks/loadTasks', payload: initialState.tasks });
}

if (Object.keys(initialState.filters).length > 0) {
  store.dispatch({ type: 'filters/loadFilters', payload: initialState.filters });
}

if (Object.keys(initialState.uiPreferences).length > 0) {
  store.dispatch({ type: 'ui/loadUIPreferences', payload: initialState.uiPreferences });
}

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;