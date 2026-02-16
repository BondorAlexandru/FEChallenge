import { filterMatches, getFilterCounts } from '../filters';
import { Match, FilterType } from '@/types/match';
import { MATCH_STATUS } from '@/constants/match';

// Mock match data for testing
const createMockMatch = (statusType: string, id: string): Match => ({
  id,
  name: `Test Match ${id}`,
  competitionId: 'test-comp',
  competition: 'Test Competition',
  countryId: 'test-country',
  country: 'Test Country',
  timestamp: 1470484800,
  date: '06.08.2016.',
  time: '12:00',
  status: {
    code: 100,
    type: statusType as any,
  },
  round: { round: 1 },
  homeTeam: {
    id: 1,
    name: 'Home Team',
    slug: 'home-team',
    gender: 'M',
    subTeams: [],
  },
  awayTeam: {
    id: 2,
    name: 'Away Team',
    slug: 'away-team',
    gender: 'M',
    subTeams: [],
  },
  homeScore: {
    current: 0,
    period1: 0,
    normaltime: 0,
  },
  awayScore: {
    current: 0,
    period1: 0,
    normaltime: 0,
  },
  liveStatus: 'FT',
});

describe('filterMatches', () => {
  const finishedMatch = createMockMatch(MATCH_STATUS.FINISHED, '1');
  const liveMatch = createMockMatch(MATCH_STATUS.IN_PROGRESS, '2');
  const upcomingMatch = createMockMatch(MATCH_STATUS.NOT_STARTED, '3');
  const canceledMatch = createMockMatch(MATCH_STATUS.CANCELED, '4');
  const matches: Match[] = [finishedMatch, liveMatch, upcomingMatch, canceledMatch];

  it('should return all matches when filter is "all"', () => {
    const result = filterMatches(matches, 'all');
    expect(result).toHaveLength(4);
    expect(result).toEqual(matches);
  });

  it('should return finished and canceled matches when filter is "result"', () => {
    const result = filterMatches(matches, 'result');
    expect(result).toHaveLength(2);
    expect(result[0].status.type).toBe(MATCH_STATUS.FINISHED);
    expect(result[1].status.type).toBe(MATCH_STATUS.CANCELED);
  });

  it('should include canceled matches in result filter', () => {
    const onlyCanceled: Match[] = [canceledMatch];
    const result = filterMatches(onlyCanceled, 'result');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe(MATCH_STATUS.CANCELED);
  });

  it('should return only live matches when filter is "live"', () => {
    const result = filterMatches(matches, 'live');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
    expect(result[0].status.type).toBe(MATCH_STATUS.IN_PROGRESS);
  });

  it('should return only upcoming matches when filter is "upcoming"', () => {
    const result = filterMatches(matches, 'upcoming');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
    expect(result[0].status.type).toBe(MATCH_STATUS.NOT_STARTED);
  });

  it('should return empty array when no matches match the filter', () => {
    const onlyFinished: Match[] = [finishedMatch];
    const result = filterMatches(onlyFinished, 'live');
    expect(result).toHaveLength(0);
  });

  it('should handle empty matches array', () => {
    const result = filterMatches([], 'all');
    expect(result).toHaveLength(0);
  });
});

describe('getFilterCounts', () => {
  const finishedMatch1 = createMockMatch(MATCH_STATUS.FINISHED, '1');
  const finishedMatch2 = createMockMatch(MATCH_STATUS.FINISHED, '2');
  const liveMatch1 = createMockMatch(MATCH_STATUS.IN_PROGRESS, '3');
  const liveMatch2 = createMockMatch(MATCH_STATUS.IN_PROGRESS, '4');
  const upcomingMatch = createMockMatch(MATCH_STATUS.NOT_STARTED, '5');
  const canceledMatch = createMockMatch(MATCH_STATUS.CANCELED, '6');

  const matches: Match[] = [
    finishedMatch1,
    finishedMatch2,
    liveMatch1,
    liveMatch2,
    upcomingMatch,
    canceledMatch,
  ];

  it('should count all matches correctly', () => {
    const counts = getFilterCounts(matches);
    expect(counts.all).toBe(6);
  });

  it('should count finished and canceled matches in result', () => {
    const counts = getFilterCounts(matches);
    expect(counts.result).toBe(3); // 2 finished + 1 canceled
  });

  it('should include canceled matches in result count', () => {
    const onlyCanceled = [canceledMatch];
    const counts = getFilterCounts(onlyCanceled);
    expect(counts.result).toBe(1);
    expect(counts.all).toBe(1);
  });

  it('should count live matches correctly', () => {
    const counts = getFilterCounts(matches);
    expect(counts.live).toBe(2);
  });

  it('should count upcoming matches correctly', () => {
    const counts = getFilterCounts(matches);
    expect(counts.upcoming).toBe(1);
  });

  it('should return zero counts for empty array', () => {
    const counts = getFilterCounts([]);
    expect(counts).toEqual({
      all: 0,
      result: 0,
      live: 0,
      upcoming: 0,
    });
  });

  it('should handle array with only one type of match', () => {
    const onlyLive = [liveMatch1, liveMatch2];
    const counts = getFilterCounts(onlyLive);
    expect(counts).toEqual({
      all: 2,
      result: 0,
      live: 2,
      upcoming: 0,
    });
  });

  it('should process large arrays efficiently (single pass)', () => {
    // Create a large array of matches
    const largeArray = Array.from({ length: 1000 }, (_, i) => {
      const statusTypes = [
        MATCH_STATUS.FINISHED,
        MATCH_STATUS.IN_PROGRESS,
        MATCH_STATUS.NOT_STARTED,
        MATCH_STATUS.CANCELED,
      ];
      return createMockMatch(statusTypes[i % 4], `${i}`);
    });

    const counts = getFilterCounts(largeArray);
    expect(counts.all).toBe(1000);
    // Should have roughly equal distribution
    // Result includes both finished and canceled
    expect(counts.result).toBeGreaterThan(450); // ~500 (250 finished + 250 canceled)
    expect(counts.live).toBeGreaterThan(200);
    expect(counts.upcoming).toBeGreaterThan(200);
  });
});
