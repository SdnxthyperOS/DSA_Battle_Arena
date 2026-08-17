export type PlayerId = 'dev' | 'prithi' | 'saggy' | 'sd';

export interface Player {
  id: PlayerId;
  name: string;
  nickname: string;
  avatar?: string;
  color: string; // Tailwind color class or hex
  accentBg: string;
  badge: string;
  role: string;
  bio: string;
  preferredLanguages: (ProgrammingLanguage | string)[];
  githubUsername?: string;
  leetcodeUsername?: string;
  codechefUsername?: string;
  codeforcesUsername?: string;
  hackerrankUsername?: string;
  college?: string;
  branch?: string;
  yearOfStudy?: string;
  location?: string;
  favoriteLanguage?: string;
  experienceLevel?: string;
  favoriteTopic?: string;
  dsaGoal?: string;
  authUserId?: string;
}

export interface AuthSessionUser {
  id: string;
  email?: string;
  playerId?: PlayerId;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Platform = 'LeetCode' | 'Take U Forward' | 'Codeforces' | 'GeeksforGeeks' | 'Other';

export type SolveStatus = 'Solved' | 'Attempted' | 'Revisit' | 'Not Solved';

export type ProgrammingLanguage =
  | 'C'
  | 'C++'
  | 'Java'
  | 'Python'
  | 'JavaScript'
  | 'TypeScript'
  | 'Go'
  | 'Rust'
  | 'Kotlin'
  | 'Swift'
  | 'C#'
  | 'SQL'
  | 'HTML'
  | 'CSS'
  | 'Other'
  | string;

export interface Problem {
  id: string;
  title: string;
  platform: Platform;
  difficulty: Difficulty;
  leetcodeUrl?: string;
  striverUrl?: string;
  striverTopicId?: string;
  tags: string[];
  acceptanceRate?: string;
}

export interface Solve {
  id: string;
  playerId: PlayerId;
  problemId: string;
  language: ProgrammingLanguage;
  status: SolveStatus;
  solvedAt: string; // ISO date string YYYY-MM-DDTHH:mm:ss.sssZ
  points: number;
  notes?: string;
  createdAt?: string;
}

export interface StriverTopic {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  orderIndex: number;
  icon?: string;
}

export interface StriverProblem {
  id: string;
  topicId: string;
  problemId: string;
  subTopic: string;
  orderIndex: number;
}

export interface WeeklyRankingPlayer {
  playerId: PlayerId;
  rank: number;
  points: number;
  solvedCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
}

export interface WeeklyResult {
  id: string;
  weekNumber: number;
  year: number;
  weekStart: string; // ISO string
  weekEnd: string;   // ISO string
  winnerId: PlayerId;
  rankings: WeeklyRankingPlayer[];
}

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'solves' | 'streak' | 'striver' | 'weekly' | 'difficulty' | 'polyglot';
  rarity: AchievementRarity;
  requirement: {
    type: 'points' | 'total_solved' | 'easy_solved' | 'medium_solved' | 'hard_solved' | 'streak_days' | 'striver_pct' | 'weekly_wins' | 'languages_used' | 'first_hard' | 'first_solve' | 'speed_solves';
    count: number;
  };
}

export interface PlayerAchievement {
  playerId: PlayerId;
  achievementId: string;
  unlockedAt: string;
}

export interface Activity {
  id: string;
  playerId: PlayerId;
  type: 'solve' | 'rank_up' | 'streak_milestone' | 'achievement_unlock' | 'weekly_win';
  problemId?: string;
  points?: number;
  metadata?: {
    problemTitle?: string;
    difficulty?: Difficulty;
    achievementName?: string;
    achievementIcon?: string;
    streakDays?: number;
    newRank?: number;
    weekNumber?: number;
  };
  createdAt: string;
}

export interface AppSettings {
  easyPoints: number;
  mediumPoints: number;
  hardPoints: number;
  weekStartDay: 1 | 0; // 1 = Monday, 0 = Sunday
  tieBreakOrder: ('points' | 'hard' | 'medium' | 'total')[];
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

export interface LeaderboardEntry {
  rank: number;
  previousRank: number;
  rankChange: number; // positive = moved up, negative = moved down, 0 = unchanged
  player: Player;
  points: number;
  solvedCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  currentStreak: number;
  bestStreak: number;
  striverProgressPct: number;
  weeklyPoints?: number;
  weeklySolved?: number;
}
