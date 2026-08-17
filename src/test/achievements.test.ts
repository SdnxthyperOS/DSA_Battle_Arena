import { describe, it, expect } from 'vitest';
import { evaluatePlayerAchievements } from '../lib/achievements';
import { Difficulty, Solve } from '../types';

describe('Achievements Evaluation Engine Tests', () => {
  it('unlocks first_solve achievement after 1 solve', () => {
    const solves: Solve[] = [
      { id: 's1', playerId: 'dev', problemId: 'p1', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T10:00:00Z', points: 1, createdAt: '' },
    ];
    const diffMap = new Map<string, Difficulty>([['p1', 'Easy']]);

    const results = evaluatePlayerAchievements('dev', solves, diffMap, 50, 1, 0, 1);
    const firstSolve = results.find((r) => r.achievement.id === 'first_solve');
    expect(firstSolve?.unlocked).toBe(true);
  });

  it('unlocks first_hard achievement when a Hard problem is conquered', () => {
    const solves: Solve[] = [
      { id: 's1', playerId: 'sd', problemId: 'p-hard', language: 'Python', status: 'Solved', solvedAt: '2026-08-17T10:00:00Z', points: 5, createdAt: '' },
    ];
    const diffMap = new Map<string, Difficulty>([['p-hard', 'Hard']]);

    const results = evaluatePlayerAchievements('sd', solves, diffMap, 50, 1, 0, 5);
    const firstHard = results.find((r) => r.achievement.id === 'first_hard');
    expect(firstHard?.unlocked).toBe(true);
  });

  it('unlocks polyglot achievement when 3 distinct languages are used', () => {
    const solves: Solve[] = [
      { id: 's1', playerId: 'saggy', problemId: 'p1', language: 'Go', status: 'Solved', solvedAt: '2026-08-17T10:00:00Z', points: 1, createdAt: '' },
      { id: 's2', playerId: 'saggy', problemId: 'p2', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T11:00:00Z', points: 1, createdAt: '' },
      { id: 's3', playerId: 'saggy', problemId: 'p3', language: 'JavaScript', status: 'Solved', solvedAt: '2026-08-17T12:00:00Z', points: 1, createdAt: '' },
    ];
    const diffMap = new Map<string, Difficulty>([['p1', 'Easy'], ['p2', 'Easy'], ['p3', 'Easy']]);

    const results = evaluatePlayerAchievements('saggy', solves, diffMap, 50, 3, 0, 3);
    const polyglot = results.find((r) => r.achievement.id === 'polyglot');
    expect(polyglot?.unlocked).toBe(true);
  });
});
