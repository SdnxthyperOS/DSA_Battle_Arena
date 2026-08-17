import React, { useState } from 'react';
import { WeeklyResult, Player } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { formatWeekRangeDisplay } from '../../lib/dateUtils';
import { Trophy, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

interface WeeklyHistoryArchiveProps {
  history: WeeklyResult[];
  players: Player[];
  onSelectPlayer: (playerId: string) => void;
}

export const WeeklyHistoryArchive: React.FC<WeeklyHistoryArchiveProps> = ({
  history,
  players,
  onSelectPlayer,
}) => {
  const [expandedWeekId, setExpandedWeekId] = useState<string | null>(history[0]?.id || null);
  const playerMap = new Map<string, Player>(players.map((p) => [p.id, p]));

  const toggleExpand = (id: string) => {
    setExpandedWeekId(expandedWeekId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2">
        <div>
          <h3 className="text-base font-bold text-white tracking-wide uppercase font-mono">
            Historical Weekly Seasons
          </h3>
          <p className="text-xs text-slate-400">
            Immutable season archives with permanent champion records
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="p-8 sm:p-12 text-center rounded-2xl glass-panel border border-slate-800 space-y-2">
          <div className="text-3xl mb-1">📅</div>
          <div className="text-sm font-bold text-white font-mono uppercase">No completed weeks yet</div>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Your first weekly battle will appear here after the first competition week ends on Sunday 23:59.
          </p>
        </div>
      ) : (
        history.map((season) => {
          const winner = playerMap.get(season.winnerId);
          const isExpanded = expandedWeekId === season.id;
          const weekStart = new Date(season.weekStart);
          const weekEnd = new Date(season.weekEnd);

          return (
            <div
              key={season.id}
              className="rounded-2xl glass-panel border border-slate-800 overflow-hidden transition-all"
            >
              {/* Season Summary Header Bar */}
              <div
                onClick={() => toggleExpand(season.id)}
                className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white text-base font-mono">
                        Week {season.weekNumber}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
                        {season.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{formatWeekRangeDisplay(weekStart, weekEnd)}</span>
                    </div>
                  </div>
                </div>

                {/* Winner pill & expand button */}
                <div className="flex items-center gap-3">
                  {winner && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
                      <PlayerAvatar player={winner} size="xs" />
                      <span className="font-bold text-amber-300 hidden sm:inline">
                        Champion: {winner.name}
                      </span>
                    </div>
                  )}
                  <div className="p-1 text-slate-400 hover:text-white">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Expanded Roster Breakdown */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 bg-slate-950/60 p-4 sm:p-5 animate-fade-in">
                  <div className="text-[11px] font-mono uppercase font-bold text-slate-400 mb-3 tracking-wider">
                    Final Week Standings
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {season.rankings.map((rankPlayer) => {
                      const player = playerMap.get(rankPlayer.playerId);
                      if (!player) return null;
                      const isRank1 = rankPlayer.rank === 1;

                      return (
                        <div
                          key={rankPlayer.playerId}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPlayer(player.id);
                          }}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                            isRank1
                              ? 'bg-amber-500/10 border-amber-500/40'
                              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold font-mono text-white">
                              {isRank1 ? '🥇 1st' : rankPlayer.rank === 2 ? '🥈 2nd' : rankPlayer.rank === 3 ? '🥉 3rd' : '4th'}
                            </span>
                            <span className="text-sm font-black font-mono text-cyan-300">
                              {rankPlayer.points} pts
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <PlayerAvatar player={player} size="xs" />
                            <div className="min-w-0">
                              <div className="font-bold text-white text-xs truncate">{player.name}</div>
                              <div className="text-[10px] text-slate-400 truncate font-mono">
                                {rankPlayer.solvedCount} Solved ({rankPlayer.easyCount}E/{rankPlayer.mediumCount}M/{rankPlayer.hardCount}H)
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
