import { describe, it, expect } from 'vitest';
import { calculateStreak } from '../lib/streaks';
import { Solve } from '../types';

describe('Streak Calculation Engine Tests', () => {
  it('returns 0 streak when player has no solves', () => {
    const streakInfo = calculateStreak([], new Date('2026-08-17T12:00:00Z'));
    expect(streakInfo.currentStreak).toBe(0);
    expect(streakInfo.bestStreak).toBe(0);
  });

  it('calculates consecutive day streak correctly', () => {
    const refDate = new Date('2026-08-17T12:00:00Z');
    const solves: Solve[] = [
      { id: 's1', playerId: 'dev', problemId: 'p1', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T09:00:00Z', points: 1, createdAt: '' },
      { id: 's2', playerId: 'dev', problemId: 'p2', language: 'C++', status: 'Solved', solvedAt: '2026-08-16T09:00:00Z', points: 1, createdAt: '' },
      { id: 's3', playerId: 'dev', problemId: 'p3', language: 'C++', status: 'Solved', solvedAt: '2026-08-15T09:00:00Z', points: 1, createdAt: '' },
    ];

    const streakInfo = calculateStreak(solves, refDate);
    expect(streakInfo.currentStreak).toBe(3);
    expect(streakInfo.bestStreak).toBe(3);
  });

  it('counts multiple solves on same day as single streak day', () => {
    const refDate = new Date('2026-08-17T12:00:00Z');
    const solves: Solve[] = [
      { id: 's1', playerId: 'dev', problemId: 'p1', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T09:00:00Z', points: 1, createdAt: '' },
      { id: 's2', playerId: 'dev', problemId: 'p2', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T14:00:00Z', points: 1, createdAt: '' },
      { id: 's3', playerId: 'dev', problemId: 'p3', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T19:00:00Z', points: 1, createdAt: '' },
    ];

    const streakInfo = calculateStreak(solves, refDate);
    expect(streakInfo.currentStreak).toBe(1);
  });

  it('resets current streak when days are missed', () => {
    const refDate = new Date('2026-08-17T12:00:00Z');
    const solves: Solve[] = [
      // Solved on Aug 10, 11, 12 (3 days), but missed 13-17
      { id: 's1', playerId: 'dev', problemId: 'p1', language: 'C++', status: 'Solved', solvedAt: '2026-08-10T09:00:00Z', points: 1, createdAt: '' },
      { id: 's2', playerId: 'dev', problemId: 'p2', language: 'C++', status: 'Solved', solvedAt: '2026-08-11T09:00:00Z', points: 1, createdAt: '' },
      { id: 's3', playerId: 'dev', problemId: 'p3', language: 'C++', status: 'Solved', solvedAt: '2026-08-12T09:00:00Z', points: 1, createdAt: '' },
    ];

    const streakInfo = calculateStreak(solves, refDate);
    expect(streakInfo.currentStreak).toBe(0);
    expect(streakInfo.bestStreak).toBe(3);
  });
});
