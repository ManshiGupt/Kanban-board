// src/store/middleware/localStorageMiddleware.ts
import type{ Middleware } from '@reduxjs/toolkit';
import type{ RootState } from '../store';

// Keys for localStorage
export const STORAGE_KEYS = {
  TASKS: 'kanban_tasks',
  FILTERS: 'kanban_filters',
  UI_PREFERENCES: 'kanban_ui_preferences',
} as const;

// Debounce function to prevent excessive localStorage writes
function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
}

// Helper functions for localStorage operations
export const localStorageHelpers = {
  // Save data to localStorage with error handling
  saveToStorage: (key: string, data: unknown): void => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage:`, error);
    }
  },

  // Load data from localStorage with error handling
  loadFromStorage: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Failed to load ${key} from localStorage:`, error);
      return defaultValue;
    }
  },

  // Remove data from localStorage
  removeFromStorage: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Failed to remove ${key} from localStorage:`, error);
    }
  },

  // Clear all kanban-related data
  clearAllStorage: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorageHelpers.removeFromStorage(key);
    });
  },
};

// Debounced save functions
const debouncedSaveTasks = debounce((tasks: unknown[]) => {
  localStorageHelpers.saveToStorage(STORAGE_KEYS.TASKS, tasks);
}, 300);

const debouncedSaveFilters = debounce((filters: unknown) => {
  localStorageHelpers.saveToStorage(STORAGE_KEYS.FILTERS, filters);
}, 500);

const debouncedSaveUIPreferences = debounce((preferences: unknown) => {
  localStorageHelpers.saveToStorage(STORAGE_KEYS.UI_PREFERENCES, preferences);
}, 200);

// Actions that should trigger localStorage saves
const TASK_ACTIONS = [
  'tasks/addTask',
  'tasks/updateTask',
  'tasks/deleteTask',
  'tasks/moveTask',
  'tasks/reorderTasks',
  'tasks/clearTasks',
];

const FILTER_ACTIONS = [
  'filters/setActiveFilter',
  'filters/setSearchQuery',
  'filters/setSortBy',
  'filters/setSortOrder',
  'filters/setSortCriteria',
];

const UI_PREFERENCE_ACTIONS = [
  'ui/toggleDarkMode',
  'ui/setDarkMode',
];

// LocalStorage middleware
export const localStorageMiddleware: Middleware<{}, RootState> = 
  (store) => (next) => (action) => {
    // Call the next middleware/reducer
    const result = next(action);
    
    // Get the updated state
    const state = store.getState();
    const actionType = action.type;

    // Save tasks to localStorage
    if (TASK_ACTIONS.includes(actionType)) {
      debouncedSaveTasks(state.tasks.tasks);
    }

    // Save filters to localStorage (excluding search query for privacy)
    if (FILTER_ACTIONS.includes(actionType)) {
      const filtersToSave = {
        activeFilter: state.filters.activeFilter,
        sortBy: state.filters.sortBy,
        sortOrder: state.filters.sortOrder,
        // Note: We don't save searchQuery for privacy reasons
      };
      debouncedSaveFilters(filtersToSave);
    }

    // Save UI preferences to localStorage
    if (UI_PREFERENCE_ACTIONS.includes(actionType)) {
      const preferencesToSave = {
        isDarkMode: state.ui.isDarkMode,
      };
      debouncedSaveUIPreferences(preferencesToSave);
    }

    return result;
  };

// Function to load initial state from localStorage
export const loadInitialState = () => {
  return {
    tasks: localStorageHelpers.loadFromStorage(STORAGE_KEYS.TASKS, []),
    filters: localStorageHelpers.loadFromStorage(STORAGE_KEYS.FILTERS, {
      activeFilter: 'all',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    }),
    uiPreferences: localStorageHelpers.loadFromStorage(STORAGE_KEYS.UI_PREFERENCES, {
      isDarkMode: false,
    }),
  };
};