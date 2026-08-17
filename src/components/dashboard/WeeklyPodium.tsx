import React from 'react';
import { LeaderboardEntry } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { RankBadge } from '../ui/RankBadge';
import { Flame, CheckCircle2, ChevronRight, Zap, Sparkles } from 'lucide-react';

interface WeeklyPodiumProps {
  entries: LeaderboardEntry[];
  onSelectPlayer: (playerId: string) => void;
  onOpenLogModal?: () => void;
}

export const WeeklyPodium: React.FC<WeeklyPodiumProps> = ({
  entries,
  onSelectPlayer,
  onOpenLogModal,
}) => {
  const allZero = entries.every((e) => e.points === 0);

  return (
    <div className="space-y-4">
      {/* Zero state banner if nobody has scored yet */}
      {allZero && (
        <div className="p-4 sm:p-5 rounded-2xl glass-panel border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-slate-900/80 to-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold uppercase border border-cyan-500/30">
                Day 0 • Season Ready
              </span>
              <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> All Tied at 0 pts
              </span>
            </div>
            <div className="text-base font-extrabold text-white">
              THE BATTLE HASN'T STARTED
            </div>
            <p className="text-xs text-slate-300">
              No solves logged yet this week. Be the first player to conquer a problem and take 1st place!
            </p>
          </div>

          {onOpenLogModal && (
            <button
              onClick={onOpenLogModal}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:scale-105 transition-all flex-shrink-0"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Log Your First Solve</span>
            </button>
          )}
        </div>
      )}

      {/* 4 Player Ranking Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {entries.map((entry) => {
          const isFirst = !allZero && entry.rank === 1;
          const isSecond = !allZero && entry.rank === 2;
          const isThird = !allZero && entry.rank === 3;

          let cardBorder = 'border-slate-800 hover:border-slate-700';
          let cardBg = 'bg-slate-900/60';
          let pointGlow = 'text-white';

          if (isFirst) {
            cardBorder = 'border-amber-500/40 shadow-glow-gold hover:border-amber-500/60';
            cardBg = 'bg-gradient-to-b from-amber-500/10 via-slate-900/90 to-slate-900/90';
            pointGlow = 'text-amber-400 text-glow-gold';
          } else if (isSecond) {
            cardBorder = 'border-slate-400/40 hover:border-slate-400/60';
            cardBg = 'bg-gradient-to-b from-slate-400/10 via-slate-900/90 to-slate-900/90';
            pointGlow = 'text-slate-200';
          } else if (isThird) {
            cardBorder = 'border-amber-700/40 hover:border-amber-700/60';
            cardBg = 'bg-gradient-to-b from-amber-700/10 via-slate-900/90 to-slate-900/90';
            pointGlow = 'text-amber-500';
          } else if (allZero) {
            cardBg = 'bg-slate-950/60 hover:bg-slate-900/80';
            pointGlow = 'text-slate-300';
          }

          return (
            <div
              key={entry.player.id}
              onClick={() => onSelectPlayer(entry.player.id)}
              className={`relative rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${cardBg} ${cardBorder}`}
            >
              {/* Top Bar: Rank Badge + Streak */}
              <div className="flex items-center justify-between mb-4">
                {allZero ? (
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 border border-slate-700">
                    TIED #1
                  </span>
                ) : (
                  <RankBadge rank={entry.rank} rankChange={entry.rankChange} size="md" />
                )}

                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-bold text-slate-400">
                  <Flame className={`w-3.5 h-3.5 ${entry.currentStreak > 0 ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                  <span className="font-mono">{entry.currentStreak}d streak</span>
                </div>
              </div>

              {/* Middle: Player Profile Info */}
              <div className="flex items-center gap-3.5 mb-4">
                <PlayerAvatar player={entry.player} size="lg" />
                <div className="min-w-0">
                  <div className="text-base font-extrabold text-white truncate flex items-center gap-1.5">
                    <span>{entry.player.name}</span>
                  </div>
                  <div className="text-xs text-slate-400 truncate">{entry.player.nickname}</div>
                  <div className="text-[11px] font-mono text-cyan-400 mt-0.5">{entry.player.badge}</div>
                </div>
              </div>

              {/* Points & Stats Display */}
              <div className="pt-3 border-t border-slate-800/80">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    Weekly Score
                  </span>
                  <span className={`text-2xl font-black font-mono tracking-tight ${pointGlow}`}>
                    {entry.points} <span className="text-xs font-medium text-slate-400">PTS</span>
                  </span>
                </div>

                {/* Difficulty Solved Breakdown */}
                <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-center text-xs font-mono">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-emerald-400 font-bold uppercase">Easy</span>
                    <span className="font-bold text-slate-200">{entry.easyCount}</span>
                  </div>
                  <div className="flex flex-col border-x border-slate-800">
                    <span className="text-[10px] text-amber-400 font-bold uppercase">Med</span>
                    <span className="font-bold text-slate-200">{entry.mediumCount}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-rose-400 font-bold uppercase">Hard</span>
                    <span className="font-bold text-slate-200">{entry.hardCount}</span>
                  </div>
                </div>

                {/* Bottom Solved & Striver Link */}
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${entry.solvedCount > 0 ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span>{entry.solvedCount} solved</span>
                  </span>
                  <span className="flex items-center gap-0.5 text-cyan-400 hover:text-cyan-300 font-semibold group">
                    <span>Profile</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
