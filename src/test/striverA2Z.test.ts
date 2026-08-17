import { describe, it, expect } from 'vitest';
import { SEED_STRIVER_TOPICS, SEED_PROBLEMS, SEED_STRIVER_PROBLEMS, SEED_PLAYERS, SEED_SOLVES } from '../db/seedData';
import { calculateOverallLeaderboard } from '../lib/leaderboard';
import { DEFAULT_SETTINGS } from '../lib/scoring';

describe('Complete Striver A2Z Roadmap Catalog (18 Steps, 474 Problems)', () => {
  it('contains all 18 official Take U Forward step modules', () => {
    expect(SEED_STRIVER_TOPICS.length).toBe(18);
    const stepNumbers = SEED_STRIVER_TOPICS.map((t) => t.stepNumber);
    for (let i = 1; i <= 18; i++) {
      expect(stepNumbers).toContain(i);
    }
  });

  it('contains exactly 474 official problem entries with unique IDs', () => {
    expect(SEED_PROBLEMS.length).toBe(474);
    expect(SEED_STRIVER_PROBLEMS.length).toBe(474);

    const ids = new Set(SEED_PROBLEMS.map((p) => p.id));
    expect(ids.size).toBe(474);
  });

  it('ensures every problem maps to a valid Striver Topic Step (1 to 18)', () => {
    const topicIdSet = new Set(SEED_STRIVER_TOPICS.map((t) => t.id));
    for (const prob of SEED_PROBLEMS) {
      expect(prob.striverTopicId).toBeDefined();
      expect(topicIdSet.has(prob.striverTopicId!)).toBe(true);
    }
  });

  it('ensures every problem has a valid difficulty assigned', () => {
    const validDifficulties = ['Easy', 'Medium', 'Hard'];
    for (const prob of SEED_PROBLEMS) {
      expect(validDifficulties).toContain(prob.difficulty);
    }
  });

  it('ensures Day 0 initial Striver progress percentage is 0% across all 4 players', () => {
    const striverIdSet = new Set(SEED_STRIVER_PROBLEMS.map((sp) => sp.problemId));
    const leaderboard = calculateOverallLeaderboard(
      SEED_PLAYERS,
      SEED_PROBLEMS,
      SEED_SOLVES,
      SEED_STRIVER_PROBLEMS.length,
      striverIdSet,
      DEFAULT_SETTINGS
    );

    expect(leaderboard.length).toBe(4);
    for (const entry of leaderboard) {
      expect(entry.points).toBe(0);
      expect(entry.solvedCount).toBe(0);
      expect(entry.striverProgressPct).toBe(0);
    }
  });

  it('searches problems correctly by keyword across the 474-problem catalog', () => {
    const searchBinary = SEED_PROBLEMS.filter(
      (p) =>
        p.title.toLowerCase().includes('binary search') ||
        p.tags.some((t) => t.toLowerCase().includes('binary search'))
    );
    expect(searchBinary.length).toBeGreaterThanOrEqual(30);

    const searchKMP = SEED_PROBLEMS.filter(
      (p) => p.title.toLowerCase().includes('kmp') || p.tags.some((t) => t.toLowerCase().includes('kmp'))
    );
    expect(searchKMP.length).toBeGreaterThanOrEqual(1);
  });
});
