import React from 'react';
import { Solve, LeaderboardEntry } from '../../types';
import { Code2, Trophy, Flame, Target } from 'lucide-react';

interface QuickStatsProps {
  solves: Solve[];
  leaderboardEntries: LeaderboardEntry[];
  striverTotalCount: number;
}

export const QuickStats: React.FC<QuickStatsProps> = ({
  solves,
  leaderboardEntries,
  striverTotalCount,
}) => {
  const solvedCount = solves.filter((s) => s.status === 'Solved').length;
  const totalPoints = leaderboardEntries.reduce((acc, curr) => acc + curr.points, 0);
  const bestStreak = Math.max(0, ...leaderboardEntries.map((e) => e.currentStreak));
  const avgStriver = Math.round(
    leaderboardEntries.reduce((acc, curr) => acc + curr.striverProgressPct, 0) /
      Math.max(1, leaderboardEntries.length)
  );

  const stats = [
    {
      label: 'Arena Solves Logged',
      value: solvedCount,
      sub: 'Across all 4 players',
      icon: Code2,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      label: 'Weekly Score Pool',
      value: `${totalPoints} pts`,
      sub: 'Difficulty weighted',
      icon: Trophy,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Peak Active Streak',
      value: `${bestStreak} Days`,
      sub: 'Consecutive daily grind',
      icon: Flame,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/20',
    },
    {
      label: 'Avg Striver A2Z',
      value: `${avgStriver}%`,
      sub: `Of ${striverTotalCount} roadmap targets`,
      icon: Target,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className="p-4 rounded-2xl glass-panel border border-slate-800 flex items-center justify-between"
          >
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                {stat.value}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
            <div className={`p-2.5 rounded-xl border ${stat.bg} ${stat.color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
