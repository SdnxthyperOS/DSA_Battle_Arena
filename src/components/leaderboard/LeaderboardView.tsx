import React, { useState } from 'react';
import { LeaderboardEntry, WeeklyResult, Player } from '../../types';
import { LeaderboardTable } from './LeaderboardTable';
import { WeeklyHistoryArchive } from './WeeklyHistoryArchive';
import { TieBreakModal } from './TieBreakModal';
import { Trophy, Globe, History, HelpCircle } from 'lucide-react';

interface LeaderboardViewProps {
  weeklyLeaderboard: LeaderboardEntry[];
  overallLeaderboard: LeaderboardEntry[];
  weeklyHistory: WeeklyResult[];
  players: Player[];
  onSelectPlayer: (playerId: string) => void;
  currentWeekNumber: number;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  weeklyLeaderboard,
  overallLeaderboard,
  weeklyHistory,
  players,
  onSelectPlayer,
  currentWeekNumber,
}) => {
  const [subTab, setSubTab] = useState<'weekly' | 'overall' | 'history'>('weekly');
  const [tieBreakModalOpen, setTieBreakModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Header with Switcher & Tie-break info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-amber-400" />
            <span>ARENA LEADERBOARDS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time standings for DEV, PRITHI, SAGGY, and SD
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTieBreakModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Tie-Break Rules</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 w-fit">
        <button
          onClick={() => setSubTab('weekly')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            subTab === 'weekly'
              ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-amber-300 border border-amber-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Week {currentWeekNumber} Season</span>
        </button>

        <button
          onClick={() => setSubTab('overall')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            subTab === 'overall'
              ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>All-Time Overall</span>
        </button>

        <button
          onClick={() => setSubTab('history')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            subTab === 'history'
              ? 'bg-gradient-to-r from-purple-500/20 to-indigo-500/10 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Weekly Archive</span>
        </button>
      </div>

      {/* Content depending on subTab */}
      {subTab === 'weekly' && (
        <LeaderboardTable
          entries={weeklyLeaderboard}
          onSelectPlayer={onSelectPlayer}
          isWeekly={true}
        />
      )}

      {subTab === 'overall' && (
        <LeaderboardTable
          entries={overallLeaderboard}
          onSelectPlayer={onSelectPlayer}
          isWeekly={false}
        />
      )}

      {subTab === 'history' && (
        <WeeklyHistoryArchive
          history={weeklyHistory}
          players={players}
          onSelectPlayer={onSelectPlayer}
        />
      )}

      {/* Tie Break Info Modal */}
      <TieBreakModal
        isOpen={tieBreakModalOpen}
        onClose={() => setTieBreakModalOpen(false)}
      />
    </div>
  );
};
