import { Match, FilterType, FilterCounts } from '@/types/match';
import { MATCH_STATUS, FILTER_TYPE } from '@/constants/match';

/**
 * Filters matches based on the selected filter type
 * @param matches - Array of all matches
 * @param filter - Filter type to apply
 * @returns Filtered array of matches
 */
export const filterMatches = (matches: Match[], filter: FilterType): Match[] => {
  switch (filter) {
    case FILTER_TYPE.RESULT:
      return matches.filter(
        (match) =>
          match.status.type === MATCH_STATUS.FINISHED ||
          match.status.type === MATCH_STATUS.CANCELED
      );
    case FILTER_TYPE.LIVE:
      return matches.filter((match) => match.status.type === MATCH_STATUS.IN_PROGRESS);
    case FILTER_TYPE.UPCOMING:
      return matches.filter((match) => match.status.type === MATCH_STATUS.NOT_STARTED);
    case FILTER_TYPE.ALL:
    default:
      return matches;
  }
};

/**
 * Calculates the count of matches for each filter type using a single pass
 * @param matches - Array of all matches
 * @returns Object containing counts for each filter type
 */
export const getFilterCounts = (matches: Match[]): FilterCounts => {
  return matches.reduce(
    (counts, match) => {
      counts.all++;
      if (
        match.status.type === MATCH_STATUS.FINISHED ||
        match.status.type === MATCH_STATUS.CANCELED
      ) {
        counts.result++;
      } else if (match.status.type === MATCH_STATUS.IN_PROGRESS) {
        counts.live++;
      } else if (match.status.type === MATCH_STATUS.NOT_STARTED) {
        counts.upcoming++;
      }
      return counts;
    },
    { all: 0, result: 0, live: 0, upcoming: 0 } as FilterCounts
  );
};
