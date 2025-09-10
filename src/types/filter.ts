export type FilterType = 'all' | 'high-priority' | 'due-today';
export type SortBy = 'dueDate' | 'priority' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  activeFilter: FilterType;
  searchQuery: string;
  sortBy: SortBy;
  sortOrder: SortOrder;
}
