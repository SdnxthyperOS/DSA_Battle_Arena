import { Achievement, PlayerId, Solve, Difficulty } from '../types';
import { calculateStreak } from './streaks';

export const SYSTEM_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_solve',
    name: '🏁 FIRST SOLVE',
    description: 'Solve your very first DSA problem in the arena.',
    icon: 'Flag',
    category: 'solves',
    rarity: 'common',
    requirement: { type: 'first_solve', count: 1 },
  },
  {
    id: 'speed_demon',
    name: '⚡ SPEED DEMON',
    description: 'Solve 3 or more problems in a single calendar day.',
    icon: 'Zap',
    category: 'solves',
    rarity: 'rare',
    requirement: { type: 'speed_solves', count: 3 },
  },
  {
    id: 'streak_7',
    name: '🔥 ON FIRE',
    description: 'Maintain a consecutive 7-day solving streak.',
    icon: 'Flame',
    category: 'streak',
    rarity: 'rare',
    requirement: { type: 'streak_days', count: 7 },
  },
  {
    id: 'streak_14',
    name: '⚡ UNSTOPPABLE',
    description: 'Reach a 14-day consecutive solving streak.',
    icon: 'Activity',
    category: 'streak',
    rarity: 'epic',
    requirement: { type: 'streak_days', count: 14 },
  },
  {
    id: 'first_hard',
    name: '🧠 FIRST HARD',
    description: 'Conquer your first Hard difficulty problem.',
    icon: 'Brain',
    category: 'difficulty',
    rarity: 'rare',
    requirement: { type: 'first_hard', count: 1 },
  },
  {
    id: 'medium_master',
    name: '💪 MEDIUM MASTER',
    description: 'Solve 25 Medium difficulty problems.',
    icon: 'Shield',
    category: 'difficulty',
    rarity: 'rare',
    requirement: { type: 'medium_solved', count: 25 },
  },
  {
    id: 'hard_titan',
    name: '🏆 HARDCORE TITAN',
    description: 'Solve 10 Hard difficulty problems.',
    icon: 'Crown',
    category: 'difficulty',
    rarity: 'epic',
    requirement: { type: 'hard_solved', count: 10 },
  },
  {
    id: 'century_points',
    name: '💯 CENTURY',
    description: 'Accumulate 100 total difficulty points.',
    icon: 'Award',
    category: 'solves',
    rarity: 'rare',
    requirement: { type: 'points', count: 100 },
  },
  {
    id: 'half_century_problems',
    name: '🚀 50 PROBLEMS',
    description: 'Solve 50 unique DSA problems.',
    icon: 'Rocket',
    category: 'solves',
    rarity: 'rare',
    requirement: { type: 'total_solved', count: 50 },
  },
  {
    id: 'century_problems',
    name: '🌌 100 PROBLEMS',
    description: 'Solve 100 unique DSA problems.',
    icon: 'Star',
    category: 'solves',
    rarity: 'legendary',
    requirement: { type: 'total_solved', count: 100 },
  },
  {
    id: 'weekly_champion',
    name: '👑 WEEKLY CHAMPION',
    description: 'Win 1st place in a Weekly Season Leaderboard.',
    icon: 'Trophy',
    category: 'weekly',
    rarity: 'epic',
    requirement: { type: 'weekly_wins', count: 1 },
  },
  {
    id: 'a2z_25',
    name: '📚 A2Z 25%',
    description: 'Complete 25% of the Striver A2Z DSA Roadmap.',
    icon: 'BookOpen',
    category: 'striver',
    rarity: 'common',
    requirement: { type: 'striver_pct', count: 25 },
  },
  {
    id: 'a2z_50',
    name: '📚 A2Z 50%',
    description: 'Complete 50% of the Striver A2Z DSA Roadmap.',
    icon: 'BookOpen',
    category: 'striver',
    rarity: 'rare',
    requirement: { type: 'striver_pct', count: 50 },
  },
  {
    id: 'a2z_75',
    name: '📚 A2Z 75%',
    description: 'Complete 75% of the Striver A2Z DSA Roadmap.',
    icon: 'BookOpen',
    category: 'striver',
    rarity: 'epic',
    requirement: { type: 'striver_pct', count: 75 },
  },
  {
    id: 'a2z_complete',
    name: '🏆 A2Z COMPLETE',
    description: 'Complete 100% of the Striver A2Z DSA Roadmap.',
    icon: 'Sparkles',
    category: 'striver',
    rarity: 'legendary',
    requirement: { type: 'striver_pct', count: 100 },
  },
  {
    id: 'polyglot',
    name: '🌐 POLYGLOT CODER',
    description: 'Solve problems using at least 3 distinct programming languages.',
    icon: 'Globe',
    category: 'polyglot',
    rarity: 'rare',
    requirement: { type: 'languages_used', count: 3 },
  },
];

export interface EvaluatedAchievement {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}

/**
 * Evaluates all achievements for a player based on their solves and stats.
 */
export function evaluatePlayerAchievements(
  playerId: PlayerId,
  solves: Solve[],
  problemDifficultyMap: Map<string, Difficulty>,
  striverTotalCount: number,
  striverSolvedCount: number,
  weeklyWins: number,
  totalPoints: number,
  referenceDate: Date = new Date()
): EvaluatedAchievement[] {
  const playerSolves = solves.filter((s) => s.playerId === playerId && s.status === 'Solved');

  // Unique problems solved
  const uniqueSolvedProblemIds = new Set<string>();
  let easyCount = 0;
  let mediumCount = 0;
  let hardCount = 0;
  const languagesUsed = new Set<string>();
  const dateCounts = new Map<string, number>();

  for (const s of playerSolves) {
    languagesUsed.add(s.language);
    const dayStr = s.solvedAt.split('T')[0];
    dateCounts.set(dayStr, (dateCounts.get(dayStr) || 0) + 1);

    if (!uniqueSolvedProblemIds.has(s.problemId)) {
      uniqueSolvedProblemIds.add(s.problemId);
      const diff = problemDifficultyMap.get(s.problemId) || 'Easy';
      if (diff === 'Easy') easyCount++;
      else if (diff === 'Medium') mediumCount++;
      else if (diff === 'Hard') hardCount++;
    }
  }

  const streakInfo = calculateStreak(playerSolves, referenceDate);
  const maxSolvesInADay = Math.max(0, ...Array.from(dateCounts.values()));
  const striverPct = striverTotalCount > 0 ? Math.round((striverSolvedCount / striverTotalCount) * 100) : 0;

  return SYSTEM_ACHIEVEMENTS.map((ach) => {
    let unlocked = false;
    let progress = 0;
    const maxProgress = ach.requirement.count;

    switch (ach.requirement.type) {
      case 'first_solve':
        progress = uniqueSolvedProblemIds.size > 0 ? 1 : 0;
        unlocked = progress >= 1;
        break;
      case 'speed_solves':
        progress = maxSolvesInADay;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'streak_days':
        progress = streakInfo.bestStreak;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'first_hard':
        progress = hardCount > 0 ? 1 : 0;
        unlocked = hardCount >= 1;
        break;
      case 'medium_solved':
        progress = mediumCount;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'hard_solved':
        progress = hardCount;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'points':
        progress = totalPoints;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'total_solved':
        progress = uniqueSolvedProblemIds.size;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'weekly_wins':
        progress = weeklyWins;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'striver_pct':
        progress = striverPct;
        unlocked = progress >= ach.requirement.count;
        break;
      case 'languages_used':
        progress = languagesUsed.size;
        unlocked = progress >= ach.requirement.count;
        break;
      default:
        break;
    }

    return {
      achievement: ach,
      unlocked,
      progress: Math.min(progress, maxProgress),
      maxProgress,
      unlockedAt: unlocked ? playerSolves[playerSolves.length - 1]?.solvedAt : undefined,
    };
  });
}
