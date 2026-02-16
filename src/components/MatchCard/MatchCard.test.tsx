import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { MatchCard } from '@/components';
import { Match } from '@/types/match';
import { MATCH_STATUS } from '@/constants/match';
import { theme } from '@/styles/theme';

describe('MatchCard', () => {
  const createMockMatch = (overrides?: Partial<Match>): Match => ({
    id: '1',
    name: 'Test Match',
    competitionId: 'test-comp',
    competition: 'Test Competition',
    countryId: 'test-country',
    country: 'Test Country',
    timestamp: 1470484800,
    date: '06.08.2016.',
    time: '12:00',
    status: {
      code: 100,
      type: MATCH_STATUS.FINISHED,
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
    homeScore: { current: 2 },
    awayScore: { current: 1 },
    liveStatus: 'FT',
    ...overrides,
  });

  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
  };

  it('should render team names', () => {
    const match = createMockMatch();
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('Home Team')).toBeInTheDocument();
    expect(screen.getByText('Away Team')).toBeInTheDocument();
  });

  it('should render scores', () => {
    const match = createMockMatch();
    renderWithTheme(<MatchCard match={match} />);

    const scores = screen.getAllByText(/^[0-2]$/);
    expect(scores).toHaveLength(2);
  });

  it('should render country', () => {
    const match = createMockMatch();
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('Test Country')).toBeInTheDocument();
  });

  it('should render competition', () => {
    const match = createMockMatch();
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('Test Competition')).toBeInTheDocument();
  });

  it('should render status label for finished match', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.FINISHED },
      liveStatus: 'FT',
    });
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('ENDED')).toBeInTheDocument();
  });

  it('should render status label for live match', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.IN_PROGRESS },
      liveStatus: '45',
    });
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('LIVE')).toBeInTheDocument();
  });

  it('should render status label for upcoming match', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.NOT_STARTED },
      liveStatus: '-',
      timestamp: 1470484800,
    });
    renderWithTheme(<MatchCard match={match} />);

    // Should display formatted date
    expect(screen.getByText(/^[A-Z]{3} \d+[A-Z]{2} \d+:\d+$/)).toBeInTheDocument();
  });

  it('should render cancelled status', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.CANCELED },
      liveStatus: 'Canceled',
    });
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('CANCELLED')).toBeInTheDocument();
  });

  it('should display zero scores for matches without scores', () => {
    const match = createMockMatch({
      homeScore: { current: 0 },
      awayScore: { current: 0 },
    });
    renderWithTheme(<MatchCard match={match} />);

    const scores = screen.getAllByText('0');
    expect(scores.length).toBeGreaterThanOrEqual(2);
  });

  it('should have proper accessibility attributes', () => {
    const match = createMockMatch();
    renderWithTheme(<MatchCard match={match} />);

    // Check for status role
    expect(screen.getByRole('status')).toBeInTheDocument();

    // Check for group role on score container
    expect(screen.getByRole('group', { name: /match score/i })).toBeInTheDocument();
  });

  it('should render progress circle for live matches', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.IN_PROGRESS },
      liveStatus: '45',
    });
    const { container } = renderWithTheme(<MatchCard match={match} />);

    // Check for SVG progress circle
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should display minute indicator for live match', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.IN_PROGRESS },
      liveStatus: '30',
    });
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText("30'")).toBeInTheDocument();
  });

  it('should display FT indicator for finished match', () => {
    const match = createMockMatch({
      status: { code: 100, type: MATCH_STATUS.FINISHED },
      liveStatus: 'FT',
    });
    renderWithTheme(<MatchCard match={match} />);

    expect(screen.getByText('FT')).toBeInTheDocument();
  });
});
