import { Difficulty, SolveStatus, AppSettings, Solve } from '../types';

export const DEFAULT_SETTINGS: AppSettings = {
  easyPoints: 1,
  mediumPoints: 3,
  hardPoints: 5,
  weekStartDay: 1, // Monday
  tieBreakOrder: ['points', 'hard', 'medium', 'total'],
};

/**
 * Returns point value for a given difficulty based on active settings.
 */
export function getPointsForDifficulty(difficulty: Difficulty, settings: AppSettings = DEFAULT_SETTINGS): number {
  switch (difficulty) {
    case 'Easy':
      return settings.easyPoints;
    case 'Medium':
      return settings.mediumPoints;
    case 'Hard':
      return settings.hardPoints;
    default:
      return 0;
  }
}

/**
 * Calculates points awarded for a solve attempt.
 * RULES:
 * 1. Only 'Solved' status awards points.
 * 2. 'Attempted', 'Revisit', 'Not Solved' award 0 points.
 * 3. Duplicate solves for the same problem by the same player award 0 new points.
 */
export function calculateSolvePoints(
  status: SolveStatus,
  difficulty: Difficulty,
  settings: AppSettings = DEFAULT_SETTINGS,
  isDuplicate: boolean = false
): number {
  if (status !== 'Solved') {
    return 0;
  }
  if (isDuplicate) {
    return 0;
  }
  return getPointsForDifficulty(difficulty, settings);
}

/**
 * Checks if a player has already marked a problem as 'Solved'.
 */
export function isProblemAlreadySolvedByPlayer(
  playerId: string,
  problemId: string,
  existingSolves: Solve[],
  excludeSolveId?: string
): boolean {
  return existingSolves.some(
    (s) =>
      s.playerId === playerId &&
      s.problemId === problemId &&
      s.status === 'Solved' &&
      s.id !== excludeSolveId
  );
}

/**
 * Recalculates total points for a list of solves using current settings,
 * ensuring each unique solved problem is only counted once.
 */
export function calculatePlayerTotalPoints(
  solves: Solve[],
  problemDifficultyMap: Map<string, Difficulty>,
  settings: AppSettings = DEFAULT_SETTINGS
): number {
  const solvedProblemIds = new Set<string>();
  let totalPoints = 0;

  for (const solve of solves) {
    if (solve.status === 'Solved' && !solvedProblemIds.has(solve.problemId)) {
      solvedProblemIds.add(solve.problemId);
      const difficulty = problemDifficultyMap.get(solve.problemId) || 'Easy';
      totalPoints += getPointsForDifficulty(difficulty, settings);
    }
  }

  return totalPoints;
}
