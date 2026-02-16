/**
 * Constants for match-related calculations and configurations
 */

/** Match status type constants */
export const MATCH_STATUS = {
  FINISHED: 'finished',
  IN_PROGRESS: 'inprogress',
  NOT_STARTED: 'notstarted',
  CANCELED: 'canceled',
} as const;

/** Live status constants */
export const LIVE_STATUS = {
  FULL_TIME: 'FT',
  HALF_TIME: 'HT',
  NOT_STARTED: '-',
  CANCELLED: 'Cancelled',
  CANCELED: 'Canceled',
} as const;

/** Filter type constants */
export const FILTER_TYPE = {
  ALL: 'all',
  RESULT: 'result',
  LIVE: 'live',
  UPCOMING: 'upcoming',
} as const;

/** Standard football match duration in minutes */
export const MATCH_DURATION_MINUTES = 90;

/** SVG circle radius for progress indicator */
export const CIRCLE_RADIUS = 46;

/** Circle stroke width */
export const CIRCLE_STROKE_WIDTH = 3;

/** Progress indicator calculation */
export const calculateCircleCircumference = (radius: number): number => {
  return 2 * Math.PI * radius;
};
