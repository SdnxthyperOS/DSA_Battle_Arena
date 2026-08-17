import React from 'react';
import { LeaderboardEntry } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { RankBadge } from '../ui/RankBadge';
import { Flame, ChevronRight } from 'lucide-react';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  onSelectPlayer: (playerId: string) => void;
  isWeekly?: boolean;
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  entries,
  onSelectPlayer,
  isWeekly = false,
}) => {
  return (
    <div className="overflow-x-auto rounded-2xl glass-panel border border-slate-800 shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800/80 bg-slate-950/70 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
            <th className="py-4 px-4 sm:px-6">Rank</th>
            <th className="py-4 px-4 sm:px-6">Player</th>
            <th className="py-4 px-4 text-right">Points</th>
            <th className="py-4 px-4 text-center">Solved</th>
            <th className="py-4 px-4 text-center hidden md:table-cell">
              <span className="text-emerald-400">E</span> / <span className="text-amber-400">M</span> /{' '}
              <span className="text-rose-400">H</span>
            </th>
            <th className="py-4 px-4 text-center hidden sm:table-cell">Streak</th>
            <th className="py-4 px-4 sm:px-6 text-center">Striver A2Z</th>
            <th className="py-4 px-4 text-right"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60 text-sm">
          {entries.map((entry) => {
            const isTop1 = entry.rank === 1;
            return (
              <tr
                key={entry.player.id}
                onClick={() => onSelectPlayer(entry.player.id)}
                className={`group cursor-pointer transition-colors duration-150 ${
                  isTop1
                    ? 'bg-amber-500/[0.03] hover:bg-amber-500/[0.08]'
                    : 'hover:bg-slate-850 hover:bg-slate-800/40'
                }`}
              >
                {/* Rank & Change */}
                <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                  <RankBadge rank={entry.rank} rankChange={entry.rankChange} size="md" />
                </td>

                {/* Player Profile */}
                <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <PlayerAvatar player={entry.player} size="sm" />
                    <div>
                      <div className="font-extrabold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        <span>{entry.player.name}</span>
                        <span className="text-[10px] font-normal text-slate-400 font-mono hidden sm:inline">
                          ({entry.player.nickname})
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">{entry.player.role}</div>
                    </div>
                  </div>
                </td>

                {/* Points */}
                <td className="py-4 px-4 text-right whitespace-nowrap">
                  <div className="font-black font-mono text-base sm:text-lg text-white">
                    {entry.points}
                    <span className="text-xs text-slate-400 font-normal ml-1">PTS</span>
                  </div>
                </td>

                {/* Solved Count */}
                <td className="py-4 px-4 text-center whitespace-nowrap font-mono font-bold text-slate-200">
                  {entry.solvedCount}
                </td>

                {/* E / M / H Breakdown */}
                <td className="py-4 px-4 text-center whitespace-nowrap hidden md:table-cell">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono">
                    <span className="text-emerald-400 font-bold">{entry.easyCount}</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-amber-400 font-bold">{entry.mediumCount}</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-rose-400 font-bold">{entry.hardCount}</span>
                  </div>
                </td>

                {/* Streak */}
                <td className="py-4 px-4 text-center whitespace-nowrap hidden sm:table-cell">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-bold text-amber-400 font-mono">
                    <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{entry.currentStreak}d</span>
                  </div>
                </td>

                {/* Striver Progress % */}
                <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                  <div className="flex flex-col items-center gap-1 w-24 sm:w-28 mx-auto">
                    <div className="flex items-center justify-between w-full text-[11px] font-mono text-slate-400">
                      <span>Progress</span>
                      <span className="font-bold text-cyan-300">{entry.striverProgressPct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${entry.striverProgressPct}%` }}
                      />
                    </div>
                  </div>
                </td>

                {/* Action arrow */}
                <td className="py-4 px-4 text-right whitespace-nowrap">
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
