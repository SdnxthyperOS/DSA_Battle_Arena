import { describe, it, expect } from 'vitest';
import { calculateSolvePoints, getPointsForDifficulty, isProblemAlreadySolvedByPlayer, DEFAULT_SETTINGS } from '../lib/scoring';
import { Solve } from '../types';

describe('Scoring Engine Tests', () => {
  it('awards correct points for default difficulty settings', () => {
    expect(getPointsForDifficulty('Easy', DEFAULT_SETTINGS)).toBe(1);
    expect(getPointsForDifficulty('Medium', DEFAULT_SETTINGS)).toBe(3);
    expect(getPointsForDifficulty('Hard', DEFAULT_SETTINGS)).toBe(5);
  });

  it('respects configurable points from settings', () => {
    const customSettings = {
      ...DEFAULT_SETTINGS,
      easyPoints: 2,
      mediumPoints: 5,
      hardPoints: 10,
    };
    expect(getPointsForDifficulty('Easy', customSettings)).toBe(2);
    expect(getPointsForDifficulty('Medium', customSettings)).toBe(5);
    expect(getPointsForDifficulty('Hard', customSettings)).toBe(10);
  });

  it('only awards points when status is Solved', () => {
    expect(calculateSolvePoints('Solved', 'Easy', DEFAULT_SETTINGS)).toBe(1);
    expect(calculateSolvePoints('Solved', 'Medium', DEFAULT_SETTINGS)).toBe(3);
    expect(calculateSolvePoints('Solved', 'Hard', DEFAULT_SETTINGS)).toBe(5);

    expect(calculateSolvePoints('Attempted', 'Hard', DEFAULT_SETTINGS)).toBe(0);
    expect(calculateSolvePoints('Revisit', 'Hard', DEFAULT_SETTINGS)).toBe(0);
    expect(calculateSolvePoints('Not Solved', 'Hard', DEFAULT_SETTINGS)).toBe(0);
  });

  it('prevents duplicate solve points for the same player and problem', () => {
    // Single solve yields points
    expect(calculateSolvePoints('Solved', 'Medium', DEFAULT_SETTINGS, false)).toBe(3);

    // Duplicate solve yields 0 points
    expect(calculateSolvePoints('Solved', 'Medium', DEFAULT_SETTINGS, true)).toBe(0);
  });

  it('correctly detects if player already solved a problem', () => {
    const existingSolves: Solve[] = [
      {
        id: 's1',
        playerId: 'dev',
        problemId: 'prob-1',
        language: 'C++',
        status: 'Solved',
        solvedAt: '2026-08-17T10:00:00Z',
        points: 1,
        createdAt: '2026-08-17T10:00:00Z',
      },
      {
        id: 's2',
        playerId: 'dev',
        problemId: 'prob-2',
        language: 'C++',
        status: 'Attempted',
        solvedAt: '2026-08-17T10:00:00Z',
        points: 0,
        createdAt: '2026-08-17T10:00:00Z',
      },
    ];

    expect(isProblemAlreadySolvedByPlayer('dev', 'prob-1', existingSolves)).toBe(true);
    expect(isProblemAlreadySolvedByPlayer('dev', 'prob-2', existingSolves)).toBe(false);
    expect(isProblemAlreadySolvedByPlayer('sd', 'prob-1', existingSolves)).toBe(false);
  });
});
