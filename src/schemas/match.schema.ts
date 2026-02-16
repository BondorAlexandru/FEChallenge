import { z } from 'zod';
import { MATCH_STATUS, LIVE_STATUS } from '@/constants/match';

/**
 * Zod schema for SubTeam data validation
 */
const SubTeamSchema = z.object({
  id: z.number().optional(),
  name: z.string().optional(),
}).passthrough(); // Allow additional properties

/**
 * Zod schema for Team data validation
 * Gender can be any string or null in the data (typically 'M' or 'F')
 */
const TeamSchema = z.object({
  id: z.number(),
  name: z.string().min(1, 'Team name cannot be empty'),
  slug: z.string(),
  gender: z.string().nullable(),
  subTeams: z.array(SubTeamSchema),
});

/**
 * Zod schema for Score data validation
 * Some scores may be undefined in the data, default to 0
 */
const ScoreSchema = z.object({
  current: z.number().optional().default(0),
  period1: z.number().optional(),
  normaltime: z.number().optional(),
});

/**
 * Zod schema for Status data validation
 */
const StatusSchema = z.object({
  code: z.number(),
  type: z.enum([
    MATCH_STATUS.FINISHED,
    MATCH_STATUS.IN_PROGRESS,
    MATCH_STATUS.NOT_STARTED,
    MATCH_STATUS.CANCELED,
  ] as const),
});

/**
 * Zod schema for Round data validation
 * Round can be undefined in some matches
 */
const RoundSchema = z.object({
  round: z.number().optional().default(0),
});

/**
 * Zod schema for Match data validation
 * Validates the complete match data structure from the sports.json file
 */
export const MatchSchema = z.object({
  id: z.string(),
  name: z.string(),
  competitionId: z.string(),
  competition: z.string(),
  countryId: z.string(),
  country: z.string(),
  timestamp: z.number(),
  date: z.string(),
  time: z.string(),
  status: StatusSchema,
  round: RoundSchema.optional().default({ round: 0 }),
  homeTeam: TeamSchema,
  awayTeam: TeamSchema,
  homeScore: ScoreSchema,
  awayScore: ScoreSchema,
  liveStatus: z.string(),
});

/**
 * Schema for validating an array of matches
 */
export const MatchesArraySchema = z.array(MatchSchema);

/**
 * Type inference from Zod schema
 * This ensures the Zod schema and TypeScript types stay in sync
 */
export type MatchSchemaType = z.infer<typeof MatchSchema>;
