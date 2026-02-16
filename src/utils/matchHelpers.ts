import { Match } from '@/types/match';
import { MATCH_DURATION_MINUTES, MATCH_STATUS, LIVE_STATUS } from '@/constants/match';

/**
 * Formats a timestamp into a human-readable date/time string
 * @param timestamp - Unix timestamp in seconds
 * @returns Formatted date string (e.g., "AUG 7TH 5:30")
 */
export const formatMatchDateTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');

  // Convert to 12-hour format
  const hour12 = hours % 12 || 12;

  return `${month} ${day}${getDaySuffix(day)} ${hour12}:${minutes}`;
};

/**
 * Gets the ordinal suffix for a day number
 * @param day - Day of the month (1-31)
 * @returns Ordinal suffix (ST, ND, RD, TH)
 */
const getDaySuffix = (day: number): string => {
  if (day > 3 && day < 21) return 'TH';
  switch (day % 10) {
    case 1: return 'ST';
    case 2: return 'ND';
    case 3: return 'RD';
    default: return 'TH';
  }
};

/**
 * Calculates the progress percentage of a football match
 * @param liveStatus - Current live status of the match
 * @returns Progress percentage (0-100)
 */
export const calculateMatchProgress = (liveStatus: string): number => {
  // HT = 50%, FT = 100%
  if (liveStatus === LIVE_STATUS.HALF_TIME) return 50;
  if (liveStatus === LIVE_STATUS.FULL_TIME) return 100;

  // Parse minute from liveStatus (e.g., "32", "45+", "90+")
  const minuteMatch = liveStatus.match(/(\d+)/);
  if (minuteMatch) {
    const minute = parseInt(minuteMatch[1], 10);
    // Calculate percentage based on 90-minute match duration
    return Math.min((minute / MATCH_DURATION_MINUTES) * 100, 100);
  }

  return 0;
};

/**
 * Formats a minute string with an apostrophe
 * @param liveStatus - Raw live status from match data
 * @returns Formatted minute with apostrophe (e.g., "32'", "45'+")
 */
export const formatMinuteDisplay = (liveStatus: string): string => {
  if (liveStatus.includes("'")) {
    return liveStatus;
  }
  return liveStatus.replace(/(\d+)(\+?)/, "$1'$2");
};

export interface MatchStatusInfo {
  label: string;
  circleContent: string;
  statusType: 'inprogress' | 'finished' | 'cancelled' | 'notstarted';
  isLive: boolean;
  progress: number;
}

/**
 * Determines the display information for a match based on its status
 * @param match - Match object
 * @returns Status information for rendering
 */
export const getMatchStatusInfo = (match: Match): MatchStatusInfo => {
  const isCancelled =
    match.liveStatus === LIVE_STATUS.CANCELLED ||
    match.liveStatus === LIVE_STATUS.CANCELED ||
    match.status.type === MATCH_STATUS.CANCELED;
  const isLive = match.status.type === MATCH_STATUS.IN_PROGRESS;
  const isFinished = match.status.type === MATCH_STATUS.FINISHED;

  if (isCancelled) {
    return {
      label: 'CANCELLED',
      circleContent: '',
      statusType: 'cancelled',
      isLive: false,
      progress: 0,
    };
  }

  if (isLive) {
    if (
      match.liveStatus &&
      match.liveStatus !== LIVE_STATUS.NOT_STARTED &&
      match.liveStatus !== LIVE_STATUS.FULL_TIME
    ) {
      return {
        label: 'LIVE',
        circleContent: formatMinuteDisplay(match.liveStatus),
        statusType: 'inprogress',
        isLive: true,
        progress: calculateMatchProgress(match.liveStatus),
      };
    }
    return {
      label: 'LIVE',
      circleContent: 'LIVE',
      statusType: 'inprogress',
      isLive: true,
      progress: 0,
    };
  }

  if (isFinished) {
    return {
      label: 'ENDED',
      circleContent: LIVE_STATUS.FULL_TIME,
      statusType: 'finished',
      isLive: false,
      progress: 100,
    };
  }

  // Upcoming match
  return {
    label: formatMatchDateTime(match.timestamp),
    circleContent: '',
    statusType: 'notstarted',
    isLive: false,
    progress: 0,
  };
};
