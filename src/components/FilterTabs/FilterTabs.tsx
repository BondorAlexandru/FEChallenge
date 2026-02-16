import React from 'react';
import { FilterType, FilterCounts } from '@/types/match';
import * as S from './FilterTabs.styles';

/**
 * Props for the FilterTabs component
 */
interface FilterTabsProps {
  /** Currently active filter type */
  activeFilter: FilterType;
  /** Object containing match counts for each filter category */
  counts: FilterCounts;
  /** Callback function invoked when a filter is selected */
  onFilterChange: (filter: FilterType) => void;
}

/**
 * Filter label mapping for display text
 */
const filterLabels: Record<FilterType, string> = {
  all: 'ALL',
  result: 'RESULT',
  live: 'LIVE',
  upcoming: 'UPCOMING',
};

/**
 * FilterTabs component provides navigation to filter matches by status
 *
 * Features:
 * - Four filter options: ALL, RESULT (finished/cancelled), LIVE, UPCOMING
 * - Dynamic match counts displayed for each filter
 * - Active filter highlighting with visual feedback
 * - Keyboard accessible with proper ARIA attributes
 * - Mobile-responsive with horizontal scrolling
 *
 * @component
 * @example
 * ```tsx
 * <FilterTabs
 *   activeFilter="all"
 *   counts={{ all: 100, result: 50, live: 20, upcoming: 30 }}
 *   onFilterChange={(filter) => setActiveFilter(filter)}
 * />
 * ```
 *
 * @param props - Component props
 * @param props.activeFilter - Currently selected filter type
 * @param props.counts - Match counts for each filter category
 * @param props.onFilterChange - Callback when filter selection changes
 */
export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  counts,
  onFilterChange,
}) => {
  const filters: FilterType[] = ['all', 'result', 'live', 'upcoming'];

  return (
    <S.Container role="tablist" aria-label="Match filters">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        const label = filterLabels[filter];
        const count = counts[filter];

        return (
          <S.Tab
            key={filter}
            role="tab"
            aria-selected={isActive}
            aria-controls="match-list"
            $active={isActive}
            onClick={() => onFilterChange(filter)}
            aria-label={`${label}: ${count} matches`}
          >
            {label}
            <S.Count $active={isActive} aria-hidden="true">
              {count}
            </S.Count>
          </S.Tab>
        );
      })}
    </S.Container>
  );
};
