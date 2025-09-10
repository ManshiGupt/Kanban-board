export interface UIState {
  isDarkMode: boolean;
  isTaskModalOpen: boolean;
  editingTaskId: string | null;
  isLoading: boolean;
  error: string | null;
}