import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { FilterTabs } from '@/components';
import { FilterType, FilterCounts } from '@/types/match';
import { theme } from '@/styles/theme';

describe('FilterTabs', () => {
  const mockCounts: FilterCounts = {
    all: 179,
    result: 93,
    live: 18,
    upcoming: 65,
  };

  const mockOnFilterChange = jest.fn();

  const renderWithTheme = (activeFilter: FilterType) => {
    return render(
      <ThemeProvider theme={theme}>
        <FilterTabs
          activeFilter={activeFilter}
          counts={mockCounts}
          onFilterChange={mockOnFilterChange}
        />
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    mockOnFilterChange.mockClear();
  });

  it('should render all filter tabs', () => {
    renderWithTheme('all');
    expect(screen.getByText('ALL')).toBeInTheDocument();
    expect(screen.getByText('RESULT')).toBeInTheDocument();
    expect(screen.getByText('LIVE')).toBeInTheDocument();
    expect(screen.getByText('UPCOMING')).toBeInTheDocument();
  });

  it('should display correct counts for each filter', () => {
    renderWithTheme('all');
    expect(screen.getByText('179')).toBeInTheDocument();
    expect(screen.getByText('93')).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('65')).toBeInTheDocument();
  });

  it('should call onFilterChange when a tab is clicked', () => {
    renderWithTheme('all');
    const liveButton = screen.getByRole('tab', { name: /LIVE: 18 matches/i });
    fireEvent.click(liveButton);
    expect(mockOnFilterChange).toHaveBeenCalledWith('live');
    expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
  });

  it('should mark the active filter correctly', () => {
    renderWithTheme('live');
    const liveButton = screen.getByRole('tab', { name: /LIVE: 18 matches/i });
    expect(liveButton).toHaveAttribute('aria-selected', 'true');
  });

  it('should mark inactive filters correctly', () => {
    renderWithTheme('live');
    const allButton = screen.getByRole('tab', { name: /ALL: 179 matches/i });
    expect(allButton).toHaveAttribute('aria-selected', 'false');
  });

  it('should have proper accessibility attributes', () => {
    renderWithTheme('all');
    const allButton = screen.getByRole('tab', { name: /ALL: 179 matches/i });
    expect(allButton).toHaveAttribute('aria-controls', 'match-list');
  });

  it('should allow switching between different filters', () => {
    renderWithTheme('all');

    const resultButton = screen.getByRole('tab', { name: /RESULT: 93 matches/i });
    fireEvent.click(resultButton);
    expect(mockOnFilterChange).toHaveBeenCalledWith('result');

    const upcomingButton = screen.getByRole('tab', { name: /UPCOMING: 65 matches/i });
    fireEvent.click(upcomingButton);
    expect(mockOnFilterChange).toHaveBeenCalledWith('upcoming');

    expect(mockOnFilterChange).toHaveBeenCalledTimes(2);
  });

  it('should handle zero counts correctly', () => {
    const zeroCounts: FilterCounts = {
      all: 0,
      result: 0,
      live: 0,
      upcoming: 0,
    };

    render(
      <ThemeProvider theme={theme}>
        <FilterTabs
          activeFilter="all"
          counts={zeroCounts}
          onFilterChange={mockOnFilterChange}
        />
      </ThemeProvider>
    );

    expect(screen.getAllByText('0')).toHaveLength(4);
  });

  it('should render as a navigation element', () => {
    renderWithTheme('all');
    const nav = screen.getByRole('tablist');
    expect(nav).toHaveAttribute('aria-label', 'Match filters');
  });
});
