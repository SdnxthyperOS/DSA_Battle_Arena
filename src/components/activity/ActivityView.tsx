import React, { useState, useMemo } from 'react';
import { Activity, Player } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { formatRelativeTime, formatShortDate } from '../../lib/dateUtils';
import { Flame, Trophy, Award, Zap, Filter, Calendar } from 'lucide-react';

interface ActivityViewProps {
  activities: Activity[];
  players: Player[];
}

export const ActivityView: React.FC<ActivityViewProps> = ({ activities, players }) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const playerMap = useMemo(() => new Map(players.map((p) => [p.id, p])), [players]);

  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      if (selectedPlayer !== 'all' && act.playerId !== selectedPlayer) return false;
      if (selectedType !== 'all' && act.type !== selectedType) return false;
      return true;
    });
  }, [activities, selectedPlayer, selectedType]);

  const renderIcon = (type: Activity['type']) => {
    switch (type) {
      case 'solve':
        return <Zap className="w-4 h-4 text-emerald-400" />;
      case 'streak_milestone':
        return <Flame className="w-4 h-4 text-amber-400" />;
      case 'rank_up':
        return <Trophy className="w-4 h-4 text-cyan-400" />;
      case 'achievement_unlock':
        return <Award className="w-4 h-4 text-purple-400" />;
      default:
        return <Zap className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Flame className="w-6 h-6 text-emerald-400" />
            <span>ARENA ACTIVITY FEED</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Live stream of problem solves, score updates, and milestone unlocks
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2.5">
          <select
            value={selectedPlayer}
            onChange={(e) => setSelectedPlayer(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
          >
            <option value="all">All Players (4-Way)</option>
            {players.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
          >
            <option value="all">All Events</option>
            <option value="solve">Problem Solves</option>
            <option value="streak_milestone">Streak Milestones</option>
            <option value="rank_up">Rank Ups</option>
          </select>
        </div>
      </div>

      {/* Activity Timeline List */}
      <div className="space-y-3">
        {filteredActivities.length === 0 ? (
          <div className="p-12 text-center rounded-2xl glass-panel border border-slate-800 text-slate-500 text-xs font-mono">
            No activity records matching filter.
          </div>
        ) : (
          filteredActivities.map((act) => {
            const player = playerMap.get(act.playerId);
            return (
              <div
                key={act.id}
                className="p-4 rounded-2xl glass-panel border border-slate-800/80 hover:border-slate-700/80 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                    {renderIcon(act.type)}
                  </div>

                  {player && <PlayerAvatar player={player} size="sm" />}

                  <div className="min-w-0">
                    <div className="text-sm text-slate-200">
                      <strong className="text-white font-bold">{player?.name || act.playerId.toUpperCase()}</strong>{' '}
                      {act.type === 'solve' && (
                        <span>
                          conquered <strong className="text-cyan-300">{act.metadata?.problemTitle}</strong> ({act.metadata?.difficulty})
                        </span>
                      )}
                      {act.type === 'streak_milestone' && (
                        <span>
                          ignited a <strong className="text-amber-400">{act.metadata?.streakDays}-day streak milestone</strong> 🔥
                        </span>
                      )}
                      {act.type === 'rank_up' && (
                        <span>
                          surged to <strong className="text-cyan-400">Rank #{act.metadata?.newRank || 1}</strong> on the leaderboard 🚀
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{formatRelativeTime(act.createdAt)}</span>
                      <span>•</span>
                      <span>{formatShortDate(act.createdAt)}</span>
                    </div>
                  </div>
                </div>

                {act.points !== undefined && act.points > 0 && (
                  <div className="flex-shrink-0 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono font-black text-xs">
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
