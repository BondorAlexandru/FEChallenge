import styled from 'styled-components';

export const Card = styled.article`
  background: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing.md};
  min-height: 280px;
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.md}`};
    min-height: 240px;
  }
`;

export const Country = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

export const Competition = styled.h2`
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  margin-top: -8px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 16px;
  }
`;

export const StatusLabel = styled.div<{ $status: string }>`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-top: -4px;
  color: ${({ $status, theme }) => {
    switch ($status) {
      case 'inprogress':
        return theme.colors.statusLive;
      case 'finished':
        return theme.colors.statusEnded;
      case 'cancelled':
        return theme.colors.statusCancelled;
      default:
        return theme.colors.statusUpcoming;
    }
  }};
`;

export const ScoreContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin: ${({ theme }) => `${theme.spacing.sm} 0`};
`;

export const Score = styled.div`
  font-size: 64px;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 48px;
  }
`;

export const ScoreSeparator = styled.div`
  font-size: 64px;
  font-weight: 300;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 48px;
  }
`;

export const TeamsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 500px;
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const TeamName = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  flex: 1;

  &:first-child {
    text-align: right;
    padding-right: ${({ theme }) => theme.spacing.lg};
  }

  &:last-child {
    text-align: left;
    padding-left: ${({ theme }) => theme.spacing.lg};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 14px;

    &:first-child {
      padding-right: ${({ theme }) => theme.spacing.sm};
    }

    &:last-child {
      padding-left: ${({ theme }) => theme.spacing.sm};
    }
  }
`;

export const StatusCircleContainer = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  flex-shrink: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 64px;
    height: 64px;
  }
`;

export const CircleSVG = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
`;

export const BackgroundCircle = styled.circle`
  fill: none;
  stroke: ${({ theme }) => theme.colors.circleBackground};
`;

export const ProgressCircle = styled.circle<{ $circumference: number; $offset: number }>`
  fill: none;
  stroke: ${({ theme }) => theme.colors.circleProgress};
  stroke-linecap: round;
  stroke-dasharray: ${({ $circumference }) => $circumference};
  stroke-dashoffset: ${({ $offset }) => $offset};
  transition: stroke-dashoffset 0.3s ease;
`;

export const StatusCircleContent = styled.div<{ $isHalftime?: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  color: ${({ $isHalftime, theme }) =>
    $isHalftime ? theme.colors.primary : theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 16px;
  }
`;
