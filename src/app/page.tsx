import dynamic from 'next/dynamic';
import { Match } from '@/types/match';
import sportsData from '@data/sports.json';
import { MatchesArraySchema } from '@/schemas/match.schema';
import { ErrorBoundary } from '@/components';

/**
 * Dynamic import of MatchList component with client-side only rendering
 * This prevents hydration issues with styled-components
 */
const MatchList = dynamic(
  () => import('@/components').then((mod) => ({ default: mod.MatchList })),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#1A1A1A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontSize: '16px',
        }}
      >
        Loading matches...
      </div>
    ),
  }
);

/**
 * Home page component
 * Loads match data and displays the match list with filtering capabilities
 * Validates data with Zod schema before rendering
 */
export default function Home() {
  // Validate match data with Zod schema
  // This ensures type safety and catches malformed data at runtime
  let matches: Match[];

  try {
    matches = MatchesArraySchema.parse(sportsData) as Match[];
  } catch (error) {
    console.error('Invalid match data:', error);
    // In production, you might want to show an error UI
    matches = [];
  }

  return (
    <ErrorBoundary>
      <MatchList matches={matches} />
    </ErrorBoundary>
  );
}
