import { describe, it, expect, vi } from 'vitest';
import { getSupabaseClient, isSupabaseConfigured } from '../db/supabaseClient';
import { arenaDB } from '../db/db';
import { SEED_PLAYERS, SEED_PROBLEMS, SEED_STRIVER_TOPICS, SEED_STRIVER_PROBLEMS } from '../db/seedData';
import { calculateSolvePoints, isProblemAlreadySolvedByPlayer, DEFAULT_SETTINGS } from '../lib/scoring';
import { calculateOverallLeaderboard, calculateWeeklyLeaderboard } from '../lib/leaderboard';
import { Solve } from '../types';

describe('Supabase Integration & Architecture Verification', () => {
  it('handles missing or placeholder environment variables gracefully without throwing', () => {
    // Missing credentials return null client safely
    const client = getSupabaseClient('https://your-project-ref.supabase.co', 'placeholder');
    expect(client).toBeNull();
  });

  it('preserves the complete 18-step topics and 474 problems in the data layer', () => {
    const topics = arenaDB.getStriverTopics();
    const problems = arenaDB.getProblems();
    const striverProblems = arenaDB.getStriverProblems();

    expect(topics.length).toBe(18);
    expect(problems.length).toBe(474);
    expect(striverProblems.length).toBe(474);
  });

  it('guarantees strict duplicate solve prevention and zero duplicate points', () => {
    const solves: Solve[] = [
      {
        id: 'solve-1',
        playerId: 'dev',
        problemId: 'prob-1',
        language: 'C++',
        status: 'Solved',
        solvedAt: new Date().toISOString(),
        points: 1,
      },
    ];

    // Dev tries to solve prob-1 again
    const isDuplicate = isProblemAlreadySolvedByPlayer('dev', 'prob-1', solves);
    expect(isDuplicate).toBe(true);

    const points = calculateSolvePoints('Solved', 'Easy', DEFAULT_SETTINGS, isDuplicate);
    expect(points).toBe(0); // Zero duplicate points awarded!
  });

  it('calculates 0% Striver progress and 0 points for all 4 players on Day 0', () => {
    const striverIdSet = new Set(SEED_STRIVER_PROBLEMS.map((sp) => sp.problemId));
    const leaderboard = calculateOverallLeaderboard(
      SEED_PLAYERS,
      SEED_PROBLEMS,
      [], // Empty solves
      SEED_STRIVER_PROBLEMS.length,
      striverIdSet,
      DEFAULT_SETTINGS
    );

    expect(leaderboard.length).toBe(4);
    for (const player of leaderboard) {
      expect(player.points).toBe(0);
      expect(player.solvedCount).toBe(0);
      expect(player.striverProgressPct).toBe(0);
      expect(player.currentStreak).toBe(0);
    }
  });

  it('keeps solve statuses independent across all 4 players', () => {
    const solves: Solve[] = [
      {
        id: 'solve-sd-1',
        playerId: 'sd',
        problemId: 'prob-1',
        language: 'Python',
        status: 'Solved',
        solvedAt: new Date().toISOString(),
        points: 1,
      },
    ];

    // SD has solved prob-1
    expect(isProblemAlreadySolvedByPlayer('sd', 'prob-1', solves)).toBe(true);
    // DEV has NOT solved prob-1
    expect(isProblemAlreadySolvedByPlayer('dev', 'prob-1', solves)).toBe(false);
    // PRITHI has NOT solved prob-1
    expect(isProblemAlreadySolvedByPlayer('prithi', 'prob-1', solves)).toBe(false);
    // SAGGY has NOT solved prob-1
    expect(isProblemAlreadySolvedByPlayer('saggy', 'prob-1', solves)).toBe(false);
  });
});
