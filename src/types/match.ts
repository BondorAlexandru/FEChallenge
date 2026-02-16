/**
 * Type definitions for match data
 * Based on the sports.json data structure from the third-party provider
 */

/** Possible match status types */
export type MatchStatus = 'finished' | 'inprogress' | 'notstarted' | 'canceled';

/** Live status can be FT, HT, minute indicators, Cancelled or Canceled */
export type LiveStatus = 'FT' | 'HT' | '-' | 'Cancelled' | 'Canceled' | string;

/** Filter types for match list */
export type FilterType = 'all' | 'result' | 'live' | 'upcoming';

/**
 * SubTeam interface (for future expansion)
 * Currently empty in the data but typed for extensibility
 */
export interface SubTeam {
  id?: number;
  name?: string;
  [key: string]: any; // Allow additional properties
}

/**
 * Team information
 */
export interface Team {
  id: number;
  name: string;
  slug: string;
  gender: string | null;
  subTeams: SubTeam[];
}

/**
 * Score information for a team
 */
export interface Score {
  current: number;
  period1?: number;
  normaltime?: number;
}

/**
 * Match status information
 */
export interface Status {
  code: number;
  type: MatchStatus;
}

/**
 * Match round information
 */
export interface Round {
  round: number;
}

/**
 * Complete match data structure
 */
export interface Match {
  id: string;
  name: string;
  competitionId: string;
  competition: string;
  countryId: string;
  country: string;
  timestamp: number;
  date: string;
  time: string;
  status: Status;
  round: Round;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: Score;
  awayScore: Score;
  liveStatus: LiveStatus;
}

/**
 * Filter counts for each filter type
 */
export interface FilterCounts {
  all: number;
  result: number;
  live: number;
  upcoming: number;
}
