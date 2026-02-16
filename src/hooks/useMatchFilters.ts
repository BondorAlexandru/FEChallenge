import { useState, useMemo } from 'react';
import { Match, FilterType } from '@/types/match';
import { filterMatches, getFilterCounts } from '@/utils/filters';

/**
 * Custom hook for managing match filtering state and logic
 *
 * Provides centralized state management for match filtering with performance optimizations.
 * Uses memoization to prevent unnecessary recalculations of filter counts and filtered results.
 *
 * Features:
 * - Active filter state management
 * - Automatic computation of match counts for all filter categories
 * - Memoized filtered match results for performance
 * - Type-safe filter operations
 *
 * @param matches - Array of all matches to filter
 * @returns Object containing:
 *   - activeFilter: Currently selected filter type
 *   - setActiveFilter: Function to update the active filter
 *   - filterCounts: Object with match counts for each filter category
 *   - filteredMatches: Array of matches matching the active filter
 *
 * @example
 * ```tsx
 * const { activeFilter, setActiveFilter, filterCounts, filteredMatches } = useMatchFilters(matches);
 *
 * // Use in component
 * <FilterTabs
 *   activeFilter={activeFilter}
 *   counts={filterCounts}
 *   onFilterChange={setActiveFilter}
 * />
 * ```
 */
export const useMatchFilters = (matches: Match[]) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  // Memoize filter counts to avoid recalculation on every render
  const filterCounts = useMemo(() => getFilterCounts(matches), [matches]);

  // Memoize filtered matches to avoid re-filtering on every render
  const filteredMatches = useMemo(
    () => filterMatches(matches, activeFilter),
    [matches, activeFilter]
  );

  return {
    activeFilter,
    setActiveFilter,
    filterCounts,
    filteredMatches,
  };
};
