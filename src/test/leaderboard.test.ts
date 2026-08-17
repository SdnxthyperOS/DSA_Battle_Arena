import { describe, it, expect } from 'vitest';
import { compareLeaderboardEntries, calculateWeeklyLeaderboard } from '../lib/leaderboard';
import { Player, Problem, Solve } from '../types';
import { DEFAULT_SETTINGS } from '../lib/scoring';

describe('Leaderboard & Tie-Breaking Engine Tests', () => {
  it('ranks higher points first', () => {
    const entryA = { points: 25, hardCount: 2, mediumCount: 4, solvedCount: 10, name: 'DEV' };
    const entryB = { points: 30, hardCount: 1, mediumCount: 3, solvedCount: 8, name: 'SD' };
    expect(compareLeaderboardEntries(entryA, entryB)).toBeGreaterThan(0); // entryB is first
  });

  it('breaks point ties using Hard problems solved count', () => {
    const dev = { points: 20, hardCount: 3, mediumCount: 1, solvedCount: 6, name: 'DEV' };
    const sd = { points: 20, hardCount: 2, mediumCount: 3, solvedCount: 7, name: 'SD' };
    // DEV has 3 hards vs SD 2 hards => DEV wins
    expect(compareLeaderboardEntries(dev, sd)).toBeLessThan(0);
  });

  it('breaks hard ties using Medium problems solved count', () => {
    const dev = { points: 15, hardCount: 1, mediumCount: 3, solvedCount: 5, name: 'DEV' };
    const prithi = { points: 15, hardCount: 1, mediumCount: 2, solvedCount: 6, name: 'PRITHI' };
    // DEV has 3 mediums vs PRITHI 2 mediums => DEV wins
    expect(compareLeaderboardEntries(dev, prithi)).toBeLessThan(0);
  });

  it('breaks medium ties using total solved count', () => {
    const saggy = { points: 10, hardCount: 0, mediumCount: 2, solvedCount: 6, name: 'SAGGY' };
    const prithi = { points: 10, hardCount: 0, mediumCount: 2, solvedCount: 4, name: 'PRITHI' };
    // SAGGY has 6 solved vs PRITHI 4 => SAGGY wins
    expect(compareLeaderboardEntries(saggy, prithi)).toBeLessThan(0);
  });

  it('calculates weekly leaderboard within exact Monday-Sunday boundary', () => {
    const mockPlayers: Player[] = [
      { id: 'dev', name: 'DEV', nickname: 'Apex', avatar: '', color: '#3B82F6', accentBg: '', badge: '', role: '', bio: '', preferredLanguages: ['C++'] },
      { id: 'sd', name: 'SD', nickname: 'Titan', avatar: '', color: '#8B5CF6', accentBg: '', badge: '', role: '', bio: '', preferredLanguages: ['Python'] },
    ];

    const mockProblems: Problem[] = [
      { id: 'p-easy', title: 'Easy P', platform: 'LeetCode', difficulty: 'Easy', leetcodeUrl: '', tags: [] },
      { id: 'p-hard', title: 'Hard P', platform: 'LeetCode', difficulty: 'Hard', leetcodeUrl: '', tags: [] },
    ];

    const weekStart = new Date('2026-08-17T00:00:00Z');
    const weekEnd = new Date('2026-08-23T23:59:59Z');
    const prevStart = new Date('2026-08-10T00:00:00Z');
    const prevEnd = new Date('2026-08-16T23:59:59Z');

    const solves: Solve[] = [
      // DEV solves in active week (Easy: 1pt)
      { id: 's1', playerId: 'dev', problemId: 'p-easy', language: 'C++', status: 'Solved', solvedAt: '2026-08-17T10:00:00Z', points: 1, createdAt: '2026-08-17T10:00:00Z' },
      // SD solves in active week (Hard: 5pts)
      { id: 's2', playerId: 'sd', problemId: 'p-hard', language: 'Python', status: 'Solved', solvedAt: '2026-08-18T15:00:00Z', points: 5, createdAt: '2026-08-18T15:00:00Z' },
      // Old solve from previous week (should not count in active week points)
      { id: 's3', playerId: 'dev', problemId: 'p-hard', language: 'C++', status: 'Solved', solvedAt: '2026-08-12T10:00:00Z', points: 5, createdAt: '2026-08-12T10:00:00Z' },
    ];

    const results = calculateWeeklyLeaderboard(
      mockPlayers,
      mockProblems,
      solves,
      weekStart,
      weekEnd,
      prevStart,
      prevEnd,
      2,
      new Set(['p-easy', 'p-hard']),
      DEFAULT_SETTINGS
    );

    expect(results[0].player.id).toBe('sd');
    expect(results[0].points).toBe(5);
    expect(results[1].player.id).toBe('dev');
    expect(results[1].points).toBe(1);
  });
});
