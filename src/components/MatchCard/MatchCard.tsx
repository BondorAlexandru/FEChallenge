import React from 'react';
import { Match } from '@/types/match';
import { getMatchStatusInfo } from '@/utils/matchHelpers';
import { CIRCLE_RADIUS, CIRCLE_STROKE_WIDTH, calculateCircleCircumference } from '@/constants/match';
import * as S from './MatchCard.styles';

/**
 * Props for the MatchCard component
 */
interface MatchCardProps {
  /** Match data object containing teams, scores, and status information */
  match: Match;
}

/**
 * MatchCard component displays a single sports match with detailed information
 *
 * Features:
 * - Team names and scores with accessibility labels
 * - Competition and country information
 * - Live match progress indicator with circular SVG animation
 * - Status labels (LIVE, ENDED, CANCELLED, or scheduled time)
 * - Responsive design for mobile and desktop
 *
 * @component
 * @example
 * ```tsx
 * <MatchCard match={matchData} />
 * ```
 *
 * @param props - Component props
 * @param props.match - Match object with team, score, and status data
 */
export const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const statusInfo = getMatchStatusInfo(match);
  const circumference = calculateCircleCircumference(CIRCLE_RADIUS);
  const strokeDashoffset = circumference * (1 - statusInfo.progress / 100);

  return (
    <S.Card>
      <S.Country>{match.country}</S.Country>
      <S.Competition>{match.competition}</S.Competition>
      <S.StatusLabel $status={statusInfo.statusType} role="status" aria-live="polite">
        {statusInfo.label}
      </S.StatusLabel>

      <S.ScoreContainer role="group" aria-label="Match score">
        <S.Score aria-label={`Home team score: ${match.homeScore?.current ?? 0}`}>
          {match.homeScore?.current ?? 0}
        </S.Score>
        <S.ScoreSeparator aria-hidden="true">–</S.ScoreSeparator>
        <S.Score aria-label={`Away team score: ${match.awayScore?.current ?? 0}`}>
          {match.awayScore?.current ?? 0}
        </S.Score>
      </S.ScoreContainer>

      <S.TeamsContainer>
        <S.TeamName>{match.homeTeam.name}</S.TeamName>
        <S.StatusCircleContainer aria-label={`Match progress: ${Math.round(statusInfo.progress)}%`}>
          <S.CircleSVG viewBox="0 0 100 100" aria-hidden="true">
            {/* Background circle */}
            <S.BackgroundCircle
              cx="50"
              cy="50"
              r={CIRCLE_RADIUS}
              strokeWidth={CIRCLE_STROKE_WIDTH}
            />
            {/* Progress circle */}
            {statusInfo.progress > 0 && (
              <S.ProgressCircle
                cx="50"
                cy="50"
                r={CIRCLE_RADIUS}
                strokeWidth={CIRCLE_STROKE_WIDTH}
                $circumference={circumference}
                $offset={strokeDashoffset}
              />
            )}
          </S.CircleSVG>
          <S.StatusCircleContent
            $isHalftime={statusInfo.circleContent === 'HT'}
            aria-hidden="true"
          >
            {statusInfo.circleContent}
          </S.StatusCircleContent>
        </S.StatusCircleContainer>
        <S.TeamName>{match.awayTeam.name}</S.TeamName>
      </S.TeamsContainer>
    </S.Card>
  );
};
