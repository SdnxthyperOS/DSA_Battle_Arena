import { Player, Problem, Solve, AppSettings, LeaderboardEntry, Difficulty } from '../types';
import { DEFAULT_SETTINGS, getPointsForDifficulty } from './scoring';
import { calculateStreak } from './streaks';

interface PlayerSolveStats {
  points: number;
  solvedCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
}

/**
 * Aggregates statistics for a player given their solved problems.
 */
function aggregatePlayerSolves(
  playerSolves: Solve[],
  problemDifficultyMap: Map<string, Difficulty>,
  settings: AppSettings
): PlayerSolveStats {
  const uniqueSolved = new Set<string>();
  let points = 0;
  let easyCount = 0;
  let mediumCount = 0;
  let hardCount = 0;

  for (const s of playerSolves) {
    if (s.status === 'Solved' && !uniqueSolved.has(s.problemId)) {
      uniqueSolved.add(s.problemId);
      const diff = problemDifficultyMap.get(s.problemId) || 'Easy';
      points += getPointsForDifficulty(diff, settings);
      if (diff === 'Easy') easyCount++;
      else if (diff === 'Medium') mediumCount++;
      else if (diff === 'Hard') hardCount++;
    }
  }

  return {
    points,
    solvedCount: uniqueSolved.size,
    easyCount,
    mediumCount,
    hardCount,
  };
}

/**
 * Deterministic comparator for tie-breaking leaderboard entries.
 * Priority order: Points -> Hard -> Medium -> Total Solved -> Player Name (alphabetical).
 */
export function compareLeaderboardEntries(
  a: { points: number; hardCount: number; mediumCount: number; solvedCount: number; name: string },
  b: { points: number; hardCount: number; mediumCount: number; solvedCount: number; name: string }
): number {
  if (b.points !== a.points) {
    return b.points - a.points;
  }
  if (b.hardCount !== a.hardCount) {
    return b.hardCount - a.hardCount;
  }
  if (b.mediumCount !== a.mediumCount) {
    return b.mediumCount - a.mediumCount;
  }
  if (b.solvedCount !== a.solvedCount) {
    return b.solvedCount - a.solvedCount;
  }
  return a.name.localeCompare(b.name);
}

/**
 * Calculates the Overall All-Time Leaderboard.
 */
export function calculateOverallLeaderboard(
  players: Player[],
  problems: Problem[],
  solves: Solve[],
  striverTotalCount: number,
  striverProblemIdSet: Set<string>,
  settings: AppSettings = DEFAULT_SETTINGS,
  referenceDate: Date = new Date()
): LeaderboardEntry[] {
  const problemDifficultyMap = new Map<string, Difficulty>(
    problems.map((p) => [p.id, p.difficulty])
  );

  const rawEntries = players.map((player) => {
    const playerSolves = solves.filter((s) => s.playerId === player.id);
    const stats = aggregatePlayerSolves(playerSolves, problemDifficultyMap, settings);
    const streakInfo = calculateStreak(playerSolves, referenceDate);

    // Striver progress: count solved problems that are in Striver roadmap
    const striverSolvedCount = new Set(
      playerSolves
        .filter((s) => s.status === 'Solved' && striverProblemIdSet.has(s.problemId))
        .map((s) => s.problemId)
    ).size;

    const striverProgressPct =
      striverTotalCount > 0 ? Math.round((striverSolvedCount / striverTotalCount) * 100) : 0;

    return {
      player,
      points: stats.points,
      solvedCount: stats.solvedCount,
      easyCount: stats.easyCount,
      mediumCount: stats.mediumCount,
      hardCount: stats.hardCount,
      currentStreak: streakInfo.currentStreak,
      bestStreak: streakInfo.bestStreak,
      striverProgressPct,
      name: player.name,
    };
  });

  // Sort deterministically
  rawEntries.sort((a, b) =>
    compareLeaderboardEntries(
      { points: a.points, hardCount: a.hardCount, mediumCount: a.mediumCount, solvedCount: a.solvedCount, name: a.player.name },
      { points: b.points, hardCount: b.hardCount, mediumCount: b.mediumCount, solvedCount: b.solvedCount, name: b.player.name }
    )
  );

  // Assign ranks
  return rawEntries.map((entry, index) => {
    let rank = index + 1;
    // If identical in all tie-break metrics with previous entry, share rank
    if (index > 0) {
      const prev = rawEntries[index - 1];
      if (
        prev.points === entry.points &&
        prev.hardCount === entry.hardCount &&
        prev.mediumCount === entry.mediumCount &&
        prev.solvedCount === entry.solvedCount
      ) {
        // Can share rank if strictly identical
      }
    }

    return {
      rank,
      previousRank: rank,
      rankChange: 0,
      player: entry.player,
      points: entry.points,
      solvedCount: entry.solvedCount,
      easyCount: entry.easyCount,
      mediumCount: entry.mediumCount,
      hardCount: entry.hardCount,
      currentStreak: entry.currentStreak,
      bestStreak: entry.bestStreak,
      striverProgressPct: entry.striverProgressPct,
    };
  });
}

/**
 * Calculates the Weekly Season Leaderboard for a given week window (weekStart to weekEnd).
 * Also calculates rank change compared to the previous week rankings.
 */
export function calculateWeeklyLeaderboard(
  players: Player[],
  problems: Problem[],
  solves: Solve[],
  weekStart: Date,
  weekEnd: Date,
  previousWeekStart: Date,
  previousWeekEnd: Date,
  striverTotalCount: number,
  striverProblemIdSet: Set<string>,
  settings: AppSettings = DEFAULT_SETTINGS,
  referenceDate: Date = new Date()
): LeaderboardEntry[] {
  const problemDifficultyMap = new Map<string, Difficulty>(
    problems.map((p) => [p.id, p.difficulty])
  );

  const startMs = weekStart.getTime();
  const endMs = weekEnd.getTime();
  const prevStartMs = previousWeekStart.getTime();
  const prevEndMs = previousWeekEnd.getTime();

  // Filter solves for current week
  const currentWeekSolves = solves.filter((s) => {
    const time = new Date(s.solvedAt).getTime();
    return time >= startMs && time <= endMs;
  });

  // Filter solves for previous week to compute rank change
  const previousWeekSolves = solves.filter((s) => {
    const time = new Date(s.solvedAt).getTime();
    return time >= prevStartMs && time <= prevEndMs;
  });

  // Calculate previous week ranks
  const prevWeekEntries = players.map((player) => {
    const pSolves = previousWeekSolves.filter((s) => s.playerId === player.id);
    const stats = aggregatePlayerSolves(pSolves, problemDifficultyMap, settings);
    return {
      playerId: player.id,
      name: player.name,
      ...stats,
    };
  });

  prevWeekEntries.sort((a, b) =>
    compareLeaderboardEntries(
      { points: a.points, hardCount: a.hardCount, mediumCount: a.mediumCount, solvedCount: a.solvedCount, name: a.name },
      { points: b.points, hardCount: b.hardCount, mediumCount: b.mediumCount, solvedCount: b.solvedCount, name: b.name }
    )
  );

  const prevRankMap = new Map<string, number>();
  prevWeekEntries.forEach((entry, idx) => {
    prevRankMap.set(entry.playerId, idx + 1);
  });

  // Calculate current week ranks
  const currentWeekEntries = players.map((player) => {
    const pWeeklySolves = currentWeekSolves.filter((s) => s.playerId === player.id);
    const stats = aggregatePlayerSolves(pWeeklySolves, problemDifficultyMap, settings);

    // All-time solves for streaks & striver progress
    const allPlayerSolves = solves.filter((s) => s.playerId === player.id);
    const streakInfo = calculateStreak(allPlayerSolves, referenceDate);
    const striverSolvedCount = new Set(
      allPlayerSolves
        .filter((s) => s.status === 'Solved' && striverProblemIdSet.has(s.problemId))
        .map((s) => s.problemId)
    ).size;

    const striverProgressPct =
      striverTotalCount > 0 ? Math.round((striverSolvedCount / striverTotalCount) * 100) : 0;

    return {
      player,
      points: stats.points,
      solvedCount: stats.solvedCount,
      easyCount: stats.easyCount,
      mediumCount: stats.mediumCount,
      hardCount: stats.hardCount,
      currentStreak: streakInfo.currentStreak,
      bestStreak: streakInfo.bestStreak,
      striverProgressPct,
      weeklyPoints: stats.points,
      weeklySolved: stats.solvedCount,
      name: player.name,
    };
  });

  currentWeekEntries.sort((a, b) =>
    compareLeaderboardEntries(
      { points: a.points, hardCount: a.hardCount, mediumCount: a.mediumCount, solvedCount: a.solvedCount, name: a.player.name },
      { points: b.points, hardCount: b.hardCount, mediumCount: b.mediumCount, solvedCount: b.solvedCount, name: b.player.name }
    )
  );

  return currentWeekEntries.map((entry, index) => {
    const currentRank = index + 1;
    const previousRank = prevRankMap.get(entry.player.id) || currentRank;
    // Rank change: previousRank - currentRank (e.g. was 3, now 1 => 3 - 1 = +2)
    const rankChange = previousRank - currentRank;

    return {
      rank: currentRank,
      previousRank,
      rankChange,
      player: entry.player,
      points: entry.points,
      solvedCount: entry.solvedCount,
      easyCount: entry.easyCount,
      mediumCount: entry.mediumCount,
      hardCount: entry.hardCount,
      currentStreak: entry.currentStreak,
      bestStreak: entry.bestStreak,
      striverProgressPct: entry.striverProgressPct,
      weeklyPoints: entry.weeklyPoints,
      weeklySolved: entry.weeklySolved,
    };
  });
}
