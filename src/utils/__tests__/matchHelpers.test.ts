import {
  formatMatchDateTime,
  calculateMatchProgress,
  formatMinuteDisplay,
  getMatchStatusInfo,
} from '../matchHelpers';
import { Match } from '@/types/match';
import { MATCH_STATUS, LIVE_STATUS } from '@/constants/match';

describe('formatMatchDateTime', () => {
  it('should format timestamp correctly', () => {
    // August 6, 2016, 12:00 PM UTC
    const timestamp = 1470484800;
    const result = formatMatchDateTime(timestamp);
    // Result format: "AUG 6TH 12:00" or similar depending on timezone
    expect(result).toMatch(/^[A-Z]{3} \d+[A-Z]{2} \d+:\d{2}$/);
  });

  it('should include ordinal suffix for day', () => {
    const timestamp = 1470484800; // 6th
    const result = formatMatchDateTime(timestamp);
    expect(result).toContain('TH');
  });

  it('should handle different dates correctly', () => {
    // January 1, 2020
    const timestamp = 1577836800;
    const result = formatMatchDateTime(timestamp);
    expect(result).toMatch(/^JAN \d+[A-Z]{2}/);
  });
});

describe('calculateMatchProgress', () => {
  it('should return 50% for halftime', () => {
    const progress = calculateMatchProgress(LIVE_STATUS.HALF_TIME);
    expect(progress).toBe(50);
  });

  it('should return 100% for full time', () => {
    const progress = calculateMatchProgress(LIVE_STATUS.FULL_TIME);
    expect(progress).toBe(100);
  });

  it('should calculate progress from minute string', () => {
    const progress = calculateMatchProgress('45');
    expect(progress).toBe(50); // 45/90 * 100 = 50
  });

  it('should handle injury time correctly', () => {
    const progress = calculateMatchProgress('45+');
    expect(progress).toBe(50); // Still 50% as base is 45
  });

  it('should not exceed 100%', () => {
    const progress = calculateMatchProgress('120'); // Extra time
    expect(progress).toBe(100);
  });

  it('should return 0 for invalid status', () => {
    const progress = calculateMatchProgress('-');
    expect(progress).toBe(0);
  });

  it('should handle various minute formats', () => {
    expect(calculateMatchProgress('30')).toBeCloseTo((30 / 90) * 100, 1);
    expect(calculateMatchProgress('60')).toBeCloseTo((60 / 90) * 100, 1);
    expect(calculateMatchProgress('90')).toBe(100);
  });
});

describe('formatMinuteDisplay', () => {
  it('should add apostrophe to minute without one', () => {
    const result = formatMinuteDisplay('45');
    expect(result).toBe("45'");
  });

  it('should keep apostrophe if already present', () => {
    const result = formatMinuteDisplay("45'");
    expect(result).toBe("45'");
  });

  it('should handle injury time correctly', () => {
    const result = formatMinuteDisplay('45+');
    expect(result).toBe("45'+");
  });

  it('should handle already formatted injury time', () => {
    const result = formatMinuteDisplay("90'+");
    expect(result).toBe("90'+");
  });
});

describe('getMatchStatusInfo', () => {
  const createMockMatch = (
    statusType: string,
    liveStatus: string
  ): Match => ({
    id: '1',
    name: 'Test Match',
    competitionId: 'test',
    competition: 'Test Competition',
    countryId: 'test',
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
      name: 'Home',
      slug: 'home',
      gender: 'M',
      subTeams: [],
    },
    awayTeam: {
      id: 2,
      name: 'Away',
      slug: 'away',
      gender: 'M',
      subTeams: [],
    },
    homeScore: { current: 0 },
    awayScore: { current: 0 },
    liveStatus,
  });

  describe('cancelled matches', () => {
    it('should detect cancelled status (Cancelled spelling)', () => {
      const match = createMockMatch(MATCH_STATUS.FINISHED, LIVE_STATUS.CANCELLED);
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('cancelled');
      expect(info.label).toBe('CANCELLED');
      expect(info.isLive).toBe(false);
      expect(info.progress).toBe(0);
    });

    it('should detect cancelled status (Canceled spelling)', () => {
      const match = createMockMatch(MATCH_STATUS.FINISHED, LIVE_STATUS.CANCELED);
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('cancelled');
      expect(info.label).toBe('CANCELLED');
    });

    it('should detect cancelled from match status type', () => {
      const match = createMockMatch(MATCH_STATUS.CANCELED, 'FT');
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('cancelled');
    });
  });

  describe('live matches', () => {
    it('should show LIVE status with minute display', () => {
      const match = createMockMatch(MATCH_STATUS.IN_PROGRESS, '45');
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('inprogress');
      expect(info.label).toBe('LIVE');
      expect(info.circleContent).toBe("45'");
      expect(info.isLive).toBe(true);
      expect(info.progress).toBe(50);
    });

    it('should show generic LIVE when no specific minute', () => {
      const match = createMockMatch(MATCH_STATUS.IN_PROGRESS, '-');
      const info = getMatchStatusInfo(match);
      expect(info.circleContent).toBe('LIVE');
      expect(info.progress).toBe(0);
    });

    it('should handle injury time in live matches', () => {
      const match = createMockMatch(MATCH_STATUS.IN_PROGRESS, '45+');
      const info = getMatchStatusInfo(match);
      expect(info.circleContent).toBe("45'+");
      expect(info.isLive).toBe(true);
    });
  });

  describe('finished matches', () => {
    it('should show ENDED status with FT circle content', () => {
      const match = createMockMatch(MATCH_STATUS.FINISHED, 'FT');
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('finished');
      expect(info.label).toBe('ENDED');
      expect(info.circleContent).toBe(LIVE_STATUS.FULL_TIME);
      expect(info.isLive).toBe(false);
      expect(info.progress).toBe(100);
    });
  });

  describe('upcoming matches', () => {
    it('should show formatted date/time for upcoming matches', () => {
      const match = createMockMatch(MATCH_STATUS.NOT_STARTED, '-');
      const info = getMatchStatusInfo(match);
      expect(info.statusType).toBe('notstarted');
      expect(info.label).toMatch(/^[A-Z]{3} \d+[A-Z]{2}/);
      expect(info.circleContent).toBe('');
      expect(info.isLive).toBe(false);
      expect(info.progress).toBe(0);
    });
  });
});
