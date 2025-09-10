// src/store/slices/index.ts
export { default as tasksReducer } from './tasksSlice';
export { default as filtersReducer } from './filtersSlice';
export { default as uiReducer } from './uiSlice';

// Export all actions
export * from './tasksSlice';
export * from './filtersSlice';
export * from './uiSlice';