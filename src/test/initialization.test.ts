import { describe, it, expect } from 'vitest';
import { getPlayerInitials } from '../components/ui/PlayerAvatar';
import { calculateOverallLeaderboard, calculateWeeklyLeaderboard } from '../lib/leaderboard';
import { calculateStreak } from '../lib/streaks';
import { evaluatePlayerAchievements } from '../lib/achievements';
import { SEED_PLAYERS, SEED_PROBLEMS, SEED_SOLVES, SEED_STRIVER_PROBLEMS } from '../db/seedData';
import { DEFAULT_SETTINGS, calculateSolvePoints } from '../lib/scoring';
import { Player, Difficulty } from '../types';

describe('Day 0 Clean Initialization Tests', () => {
  it('generates correct clean initials for all four players', () => {
    expect(getPlayerInitials('DEV')).toBe('D');
    expect(getPlayerInitials('PRITHI')).toBe('P');
    expect(getPlayerInitials('SAGGY')).toBe('S');
    expect(getPlayerInitials('SD')).toBe('SD');
  });

  it('ensures seed data starts completely at zero progress for all four players', () => {
    expect(SEED_SOLVES.length).toBe(0);

    const striverIdSet = new Set(SEED_STRIVER_PROBLEMS.map((sp) => sp.problemId));
    const overall = calculateOverallLeaderboard(
      SEED_PLAYERS,
      SEED_PROBLEMS,
      SEED_SOLVES,
      SEED_STRIVER_PROBLEMS.length,
      striverIdSet,
      DEFAULT_SETTINGS
    );

    // Verify all 4 players have exactly 0 points, 0 solved, 0 streaks, 0% striver
    for (const entry of overall) {
      expect(entry.points).toBe(0);
      expect(entry.solvedCount).toBe(0);
      expect(entry.easyCount).toBe(0);
      expect(entry.mediumCount).toBe(0);
      expect(entry.hardCount).toBe(0);
      expect(entry.currentStreak).toBe(0);
      expect(entry.bestStreak).toBe(0);
      expect(entry.striverProgressPct).toBe(0);
    }
  });

  it('ensures all achievements are locked at launch with 0 progress', () => {
    const diffMap = new Map<string, Difficulty>(SEED_PROBLEMS.map((p) => [p.id, p.difficulty]));
    const devAchievements = evaluatePlayerAchievements(
      'dev',
      [],
      diffMap,
      SEED_STRIVER_PROBLEMS.length,
      0,
      0,
      0
    );

    for (const ach of devAchievements) {
      expect(ach.unlocked).toBe(false);
      expect(ach.progress).toBe(0);
    }
  });

  it('correctly handles First Solve transition from 0 to 1 point', () => {
    // Player SD solves Two Sum (Easy)
    const points = calculateSolvePoints('Solved', 'Easy', DEFAULT_SETTINGS, false);
    expect(points).toBe(1);

    const firstSolve = [
      {
        id: 's-sd-1',
        playerId: 'sd' as const,
        problemId: 'prob-16', // Two Sum
        language: 'C++' as const,
        status: 'Solved' as const,
        solvedAt: '2026-08-17T12:00:00Z',
        points: 1,
        createdAt: '2026-08-17T12:00:00Z',
      },
    ];

    const streak = calculateStreak(firstSolve, new Date('2026-08-17T12:00:00Z'));
    expect(streak.currentStreak).toBe(1);

    const striverIdSet = new Set(SEED_STRIVER_PROBLEMS.map((sp) => sp.problemId));
    const leaderboard = calculateOverallLeaderboard(
      SEED_PLAYERS,
      SEED_PROBLEMS,
      firstSolve,
      SEED_STRIVER_PROBLEMS.length,
      striverIdSet,
      DEFAULT_SETTINGS,
      new Date('2026-08-17T12:00:00Z')
    );

    const sdEntry = leaderboard.find((e) => e.player.id === 'sd');
    expect(sdEntry?.points).toBe(1);
    expect(sdEntry?.solvedCount).toBe(1);
    expect(sdEntry?.easyCount).toBe(1);
    expect(sdEntry?.rank).toBe(1);

    const otherPlayers = leaderboard.filter((e) => e.player.id !== 'sd');
    for (const other of otherPlayers) {
      expect(other.points).toBe(0);
      expect(other.solvedCount).toBe(0);
    }
  });

  it('rejects duplicate point awards when a problem is solved a second time', () => {
    const isDuplicate = true;
    const points = calculateSolvePoints('Solved', 'Easy', DEFAULT_SETTINGS, isDuplicate);
    expect(points).toBe(0);
  });
});
