import React from 'react';
import { Activity, Player } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { formatRelativeTime } from '../../lib/dateUtils';
import { Flame, Trophy, Award, Zap, ArrowRight } from 'lucide-react';

interface ActivityStreamProps {
  activities: Activity[];
  players: Player[];
  onNavigateToActivity: () => void;
}

export const ActivityStream: React.FC<ActivityStreamProps> = ({
  activities,
  players,
  onNavigateToActivity,
}) => {
  const playerMap = new Map<string, Player>(players.map((p) => [p.id, p]));

  const renderActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'solve':
        return <Zap className="w-3.5 h-3.5 text-emerald-400" />;
      case 'streak_milestone':
        return <Flame className="w-3.5 h-3.5 text-amber-400" />;
      case 'rank_up':
        return <Trophy className="w-3.5 h-3.5 text-cyan-400" />;
      case 'achievement_unlock':
        return <Award className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <Zap className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const renderActivityDescription = (act: Activity, player?: Player) => {
    const playerName = player?.name || act.playerId.toUpperCase();
    if (act.type === 'solve') {
      return (
        <span className="text-slate-200">
          <strong className="text-white">{playerName}</strong> solved{' '}
          <span className="text-cyan-300 font-medium">{act.metadata?.problemTitle || 'a problem'}</span>
        </span>
      );
    }
    if (act.type === 'streak_milestone') {
      return (
        <span className="text-slate-200">
          <strong className="text-white">{playerName}</strong> hit a{' '}
          <span className="text-amber-400 font-bold">{act.metadata?.streakDays}-day streak</span> 🔥
        </span>
      );
    }
    if (act.type === 'rank_up') {
      return (
        <span className="text-slate-200">
          <strong className="text-white">{playerName}</strong> moved to{' '}
          <span className="text-cyan-400 font-bold">Rank #{act.metadata?.newRank || 1}</span> 🚀
        </span>
      );
    }
    return (
      <span className="text-slate-200">
        <strong className="text-white">{playerName}</strong> achieved a milestone
      </span>
    );
  };

  return (
    <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Live Battle Feed
            </h3>
            <p className="text-xs text-slate-400">Real-time solve activity</p>
          </div>
        </div>

        <button
          onClick={onNavigateToActivity}
          className="flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Activity List */}
      <div className="space-y-3">
        {activities.length === 0 ? (
          <div className="py-8 px-4 text-center rounded-xl bg-slate-950/40 border border-slate-800/80 text-slate-400 text-xs font-mono space-y-1">
            <div className="text-slate-300 font-bold">No activity yet.</div>
            <div className="text-slate-500 text-[11px]">The first solve will appear here.</div>
          </div>
        ) : (
          activities.slice(0, 5).map((act) => {
            const player = playerMap.get(act.playerId);
            return (
              <div
                key={act.id}
                className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {player ? <PlayerAvatar player={player} size="sm" /> : null}
                  <div className="min-w-0 text-xs truncate">
                    <div className="truncate">{renderActivityDescription(act, player)}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {formatRelativeTime(act.createdAt)}
                    </div>
                  </div>
                </div>

                {act.points !== undefined && act.points > 0 && (
                  <div className="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold font-mono">
                    +{act.points} pts
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
