'use client';

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { Match } from '@/types/match';
import { MatchCard, FilterTabs } from '@/components';
import { useMatchFilters } from '@/hooks/useMatchFilters';
import { theme } from '@/styles/theme';
import * as S from './MatchList.styles';

/**
 * Props for the MatchList component
 */
interface MatchListProps {
  /** Array of match objects to display and filter */
  matches: Match[];
}

/**
 * MatchList component displays a filterable list of football matches
 *
 * Features:
 * - Real-time filtering by match status (ALL, RESULT, LIVE, UPCOMING)
 * - Dynamic match count tracking for each filter category
 * - Responsive grid layout for match cards
 * - Empty state messaging when no matches match the filter
 * - Theme provider integration for consistent styling
 * - Accessibility support with ARIA labels and live regions
 *
 * @component
 * @example
 * ```tsx
 * <MatchList matches={matchesData} />
 * ```
 *
 * @param props - Component props
 * @param props.matches - Array of match data to display
 */
export const MatchList: React.FC<MatchListProps> = ({ matches }) => {
  const { activeFilter, setActiveFilter, filterCounts, filteredMatches } =
    useMatchFilters(matches);

  return (
    <ThemeProvider theme={theme}>
      <S.Container>
        <S.Content>
          <S.FilterSection>
            <FilterTabs
              activeFilter={activeFilter}
              counts={filterCounts}
              onFilterChange={setActiveFilter}
            />
          </S.FilterSection>

          {filteredMatches.length > 0 ? (
            <S.Grid id="match-list" role="region" aria-live="polite">
              {filteredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </S.Grid>
          ) : (
            <S.EmptyState role="status">
              No matches found for the selected filter.
            </S.EmptyState>
          )}
        </S.Content>
      </S.Container>
    </ThemeProvider>
  );
};
