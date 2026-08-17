import React from 'react';
import {
  Player,
  Problem,
  Solve,
  StriverTopic,
  StriverProblem,
  LeaderboardEntry,
  Activity,
} from '../../types';
import { WeeklyPodium } from './WeeklyPodium';
import { RecommendationCard } from './RecommendationCard';
import { QuickStats } from './QuickStats';
import { WeeklyTrendChart } from './WeeklyTrendChart';
import { ActivityStream } from './ActivityStream';
import { formatWeekRangeDisplay, formatTimeRemaining } from '../../lib/dateUtils';
import { Trophy, Calendar, Sparkles, Zap, Flame } from 'lucide-react';

interface DashboardViewProps {
  players: Player[];
  activePlayer: Player;
  problems: Problem[];
  solves: Solve[];
  striverTopics: StriverTopic[];
  striverProblems: StriverProblem[];
  striverTotalCount: number;
  weeklyLeaderboard: LeaderboardEntry[];
  activities: Activity[];
  currentWeek: { start: Date; end: Date; weekNumber: number; year: number };
  weekStartDay: 1 | 0;
  onOpenLogModal: (problemId?: string) => void;
  onSelectPlayer: (playerId: string) => void;
  onNavigateToStriver: () => void;
  onNavigateToLeaderboard: () => void;
  onNavigateToActivity: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  players,
  activePlayer,
  problems,
  solves,
  striverTopics,
  striverProblems,
  striverTotalCount,
  weeklyLeaderboard,
  activities,
  currentWeek,
  weekStartDay,
  onOpenLogModal,
  onSelectPlayer,
  onNavigateToStriver,
  onNavigateToLeaderboard,
  onNavigateToActivity,
}) => {
  const timeRemaining = formatTimeRemaining(new Date(), weekStartDay);
  const weekWinnerCandidate = weeklyLeaderboard[0];

  return (
    <div className="space-y-6">
      {/* 1. Top Hero / Season Countdown Banner */}
      <div className="relative rounded-3xl p-6 sm:p-7 glass-panel border border-slate-800/80 overflow-hidden shadow-2xl">
        {/* Background glow lines */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-60 h-60 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <Flame className="w-3.5 h-3.5 fill-cyan-400" />
                <span>Season 2026 • Week {currentWeek.weekNumber}</span>
              </span>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                {formatWeekRangeDisplay(currentWeek.start, currentWeek.end)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              🧠 DSA BATTLE ARENA
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Competitive DSA tracking for <strong className="text-white">DEV, PRITHI, SAGGY, & SD</strong>.
              Rankings update automatically based on difficulty points.
            </p>
          </div>

          {/* Countdown & Quick Action Box */}
          <div className="flex items-center gap-3 sm:gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shadow-inner flex-shrink-0">
            <div className="text-center px-3">
              <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                Time Remaining
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-400 text-glow-cyan mt-0.5">
                {timeRemaining}
              </div>
              <div className="text-[10px] text-slate-400">Ends Sunday 23:59</div>
            </div>

            <div className="w-[1px] h-12 bg-slate-800" />

            <button
              onClick={() => onOpenLogModal()}
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:scale-105 transition-all"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Log Solve</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Grand 4-Player Weekly Podium Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-black text-white tracking-wide uppercase font-mono">
              Weekly Season Standings
            </h2>
          </div>
          <button
            onClick={onNavigateToLeaderboard}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            View Full Leaderboard →
          </button>
        </div>

        <WeeklyPodium
          entries={weeklyLeaderboard}
          onSelectPlayer={onSelectPlayer}
          onOpenLogModal={() => onOpenLogModal()}
        />
      </div>

      {/* 3. Quick Stats Metric Row */}
      <QuickStats
        solves={solves}
        leaderboardEntries={weeklyLeaderboard}
        striverTotalCount={striverTotalCount}
      />

      {/* 4. "What Should I Solve Next?" Smart Recommendation */}
      <RecommendationCard
        activePlayer={activePlayer}
        players={players}
        problems={problems}
        solves={solves}
        striverTopics={striverTopics}
        striverProblems={striverProblems}
        onOpenLogModalWithProblem={(problemId) => onOpenLogModal(problemId)}
        onNavigateToStriver={onNavigateToStriver}
      />

      {/* 5. Competitive Chart + Live Battle Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyTrendChart entries={weeklyLeaderboard} />
        <ActivityStream
          activities={activities}
          players={players}
          onNavigateToActivity={onNavigateToActivity}
        />
      </div>
    </div>
  );
};
